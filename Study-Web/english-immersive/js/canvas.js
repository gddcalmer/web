/* ==========================================================================
   v2 随滚动锁定矢量批注引擎 —— 「选择 + 画笔」合二为一智能交互
   核心特性：
   1. 默认处于「智能笔/选 (smart)」模式（绿色鼠标箭头图标）：
      - 轻点（位移 < 6px）：完全透传为原生点击选择（选选项、双击查词、右键排除、点完形空格）
      - 按住拖动（位移 >= 6px）：自动丝滑切换为矢量画笔，直接画下划线/斜杠/对勾，且自动拦截松手误触点击！
   2. 归一化矢量坐标 + localStorage 持久化 + ResizeObserver 自动重绘，批注永不消失。
   3. 支持桌面鼠标 + iPad Apple Pencil（Pointer Events）。
   ========================================================================== */

window.AnnotationEngine = (function () {
  const STORAGE_KEY = "kaoyan_vector_annotations_v3";
  const DRAG_THRESHOLD_PX = 6;

  const state = {
    tool: "smart", // smart (点击选择+拖动绘画) | highlighter | line | eraser
    color: "#2563eb",
    width: 3,
    penDetected: false,
    collapsed: false
  };

  let scopeStore = {};
  let undoStack = [];
  let redoStack = [];
  const surfaces = new Map();

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      scopeStore = raw ? JSON.parse(raw) : {};
    } catch (e) {
      scopeStore = {};
    }
  }

  let saveTimer = null;
  function persistStore() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(scopeStore));
      } catch (e) {}
    }, 100);
  }

  function getStrokes(scopeKey) {
    if (!scopeKey) return [];
    if (!Array.isArray(scopeStore[scopeKey])) {
      scopeStore[scopeKey] = [];
    }
    return scopeStore[scopeKey];
  }

  function updateToolbarBadges() {
    const undoBtn = document.getElementById("annoUndoBtn");
    const redoBtn = document.getElementById("annoRedoBtn");
    const badge = document.getElementById("annoUndoBadge");

    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
    if (badge) {
      badge.textContent = String(undoStack.length);
      badge.classList.toggle("is-zero", undoStack.length === 0);
    }
  }

  function pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    if (dx === 0 && dy === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  function isNonDrawableControl(target) {
    if (!target || !target.closest) return false;
    return Boolean(
      target.closest(
        ".q-nav-row, .submit-actions-row, .collapse-trigger-btn, .locate-evidence-btn, .passage-meta-header, .cloze-blank, input, textarea, select, a"
      )
    );
  }

  class VectorSurface {
    constructor(surfaceId, canvasEl, hostEl) {
      this.id = surfaceId;
      this.canvas = canvasEl;
      this.host = hostEl;
      this.ctx = canvasEl.getContext("2d");
      this.scopeKey = "";
      this.cssWidth = 0;
      this.cssHeight = 0;
      this.dpr = window.devicePixelRatio || 1;
      this.activeStroke = null;
      this.isDrawing = false;
      this.activePointerId = null;
      this.smartPending = null;
      this.suppressClickUntil = 0;
      this.rafId = null;

      this.bindEvents();
      this.observeResize();
    }

    setScope(scopeKey) {
      this.scopeKey = scopeKey;
      this.syncSize(true);
    }

    observeResize() {
      if (typeof ResizeObserver !== "undefined") {
        this.resizeObserver = new ResizeObserver(() => this.scheduleSync());
        this.resizeObserver.observe(this.host);
      }
      window.addEventListener("resize", () => this.scheduleSync());
    }

    scheduleSync() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = requestAnimationFrame(() => {
        this.rafId = null;
        this.syncSize(false);
      });
    }

    syncSize(forceRedraw) {
      const w = Math.max(1, Math.round(this.host.scrollWidth || this.host.clientWidth));
      const h = Math.max(1, Math.round(this.host.scrollHeight || this.host.clientHeight));
      const dpr = Math.min(2, window.devicePixelRatio || 1);

      const dimsChanged = w !== this.cssWidth || h !== this.cssHeight || dpr !== this.dpr;
      if (dimsChanged) {
        this.cssWidth = w;
        this.cssHeight = h;
        this.dpr = dpr;
        this.canvas.width = Math.round(w * dpr);
        this.canvas.height = Math.round(h * dpr);
        this.canvas.style.width = `${w}px`;
        this.canvas.style.height = `${h}px`;
      }
      if (dimsChanged || forceRedraw) {
        this.redraw();
      }
    }

    updatePointerClass() {
      const isSmart = state.tool === "smart";
      const isDedicatedDraw = state.tool === "highlighter" || state.tool === "line";
      const isEraser = state.tool === "eraser";

      this.canvas.classList.toggle("is-drawing-active", isDedicatedDraw);
      this.canvas.classList.toggle("is-eraser-active", isEraser);
      this.host.classList.toggle("is-smart-cursor-surface", isSmart);
    }

    getLocalCoords(e) {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = Math.max(1, rect.width || this.cssWidth);
      const h = Math.max(1, rect.height || this.cssHeight);
      return { x, y, rx: x / w, ry: y / h };
    }

    bindEvents() {
      // 捕获阶段拦截拖动结束后的合成 click，避免画斜杠/对勾时误选 A/B/C/D 选项
      this.host.addEventListener(
        "click",
        (e) => {
          if (Date.now() < this.suppressClickUntil) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );

      // 1) 智能模式（点击选择 + 拖动绘画）监听宿主容器
      this.host.addEventListener("pointerdown", (e) => {
        if (state.tool !== "smart") return;
        if (e.button !== 0) return; // 保留右键排除选项
        if (isNonDrawableControl(e.target)) return;
        if (e.pointerType === "pen") state.penDetected = true;
        // iPad 若检测到已使用 Apple Pencil，手指触控优先用于平滑滚动阅读区
        if (state.penDetected && e.pointerType === "touch") return;
        // 左侧长阅读区若纯手指触控，默认保留给滚动（鼠标或 Apple Pencil 随时拖动绘画）
        if (e.pointerType === "touch" && this.id === "passage") return;

        this.syncSize(false);
        this.smartPending = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          startPt: this.getLocalCoords(e),
          pointerType: e.pointerType,
          pressure: e.pressure || 0.5
        };
      });

      // 2) 专用工具（荧光笔 / 直线 / 橡皮擦）直接监听 Canvas
      this.canvas.addEventListener("pointerdown", (e) => {
        if (state.tool === "smart") return;
        if (e.button === 2) return;
        if (e.pointerType === "pen") state.penDetected = true;
        if (state.penDetected && e.pointerType === "touch") return;
        this.startDedicatedPointer(e, state.tool);
      });

      window.addEventListener("pointermove", (e) => {
        // 智能模式：检测是否超过拖动阈值（6px）
        if (this.smartPending && e.pointerId === this.smartPending.pointerId) {
          const dist = Math.hypot(e.clientX - this.smartPending.startX, e.clientY - this.smartPending.startY);
          if (dist >= DRAG_THRESHOLD_PX) {
            const pending = this.smartPending;
            this.smartPending = null;
            this.promoteSmartDragToStroke(pending, e);
          }
          return;
        }

        if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
        e.preventDefault();
        const pt = this.getLocalCoords(e);
        const toolUsed = state.tool === "smart" ? "pen" : state.tool;

        if (toolUsed === "eraser") {
          this.eraseAt(pt.x, pt.y);
          return;
        }

        if (!this.activeStroke) return;
        if (state.tool === "smart") {
          this.suppressClickUntil = Date.now() + 300;
        }

        if (toolUsed === "line") {
          if (this.activeStroke.points.length === 1) {
            this.activeStroke.points.push({ rx: pt.rx, ry: pt.ry });
          } else {
            this.activeStroke.points[1] = { rx: pt.rx, ry: pt.ry };
          }
        } else {
          const prev = this.activeStroke.points[this.activeStroke.points.length - 1];
          const stepDist = Math.hypot((pt.rx - prev.rx) * this.cssWidth, (pt.ry - prev.ry) * this.cssHeight);
          if (stepDist >= 1.4) {
            this.activeStroke.points.push({ rx: pt.rx, ry: pt.ry });
          }
        }
        this.redraw();
      });

      const finish = (e) => {
        // 若仍处于 smartPending（移动 < 6px），说明是纯点击 -> 直接取消，让原生点击/选择生效！
        if (this.smartPending && (!e || e.pointerId === this.smartPending.pointerId)) {
          this.smartPending = null;
          return;
        }

        if (!this.isDrawing || (e && e.pointerId !== this.activePointerId)) return;
        this.isDrawing = false;
        this.activePointerId = null;
        document.body.classList.remove("is-smart-dragging");

        if (this.activeStroke) {
          const stroke = this.activeStroke;
          this.activeStroke = null;
          if (stroke.points.length >= 1) {
            getStrokes(this.scopeKey).push(stroke);
            undoStack.push({ type: "add", scopeKey: this.scopeKey, stroke });
            redoStack = [];
            persistStore();
            updateToolbarBadges();
          }
          if (state.tool === "smart") {
            this.suppressClickUntil = Date.now() + 260;
          }
          this.redraw();
        }
      };

      window.addEventListener("pointerup", finish);
      window.addEventListener("pointercancel", finish);
    }

    promoteSmartDragToStroke(pending, moveEvent) {
      // 清除拖动瞬间可能触发的文字蓝选
      try {
        const sel = window.getSelection && window.getSelection();
        if (sel && sel.rangeCount) sel.removeAllRanges();
      } catch (_) {}

      document.body.classList.add("is-smart-dragging");
      this.isDrawing = true;
      this.activePointerId = pending.pointerId;
      this.suppressClickUntil = Date.now() + 350;

      const curPt = this.getLocalCoords(moveEvent);
      const pressureFactor = pending.pointerType === "pen" && pending.pressure > 0 ? 0.7 + pending.pressure * 0.6 : 1;

      this.activeStroke = {
        id: `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        tool: "pen",
        color: state.color,
        width: Number((state.width * pressureFactor).toFixed(2)),
        points: [
          { rx: pending.startPt.rx, ry: pending.startPt.ry },
          { rx: curPt.rx, ry: curPt.ry }
        ]
      };
      this.redraw();
    }

    startDedicatedPointer(e, toolUsed) {
      this.syncSize(false);
      e.preventDefault();
      this.isDrawing = true;
      this.activePointerId = e.pointerId;
      try {
        this.canvas.setPointerCapture(e.pointerId);
      } catch (_) {}

      const pt = this.getLocalCoords(e);
      if (toolUsed === "eraser") {
        this.eraseAt(pt.x, pt.y);
        return;
      }

      const baseWidth = toolUsed === "highlighter" ? Math.max(15, state.width * 5) : state.width;
      this.activeStroke = {
        id: `s_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        tool: toolUsed,
        color: toolUsed === "highlighter" ? hexToRgba(state.color, 0.28) : state.color,
        width: Number(baseWidth.toFixed(2)),
        points: [{ rx: pt.rx, ry: pt.ry }]
      };
      this.redraw();
    }

    eraseAt(px, py) {
      const list = getStrokes(this.scopeKey);
      if (!list.length) return;
      const threshold = 15;
      let removedIdx = -1;

      for (let i = list.length - 1; i >= 0; i--) {
        const s = list[i];
        const pts = s.points;
        if (!pts || !pts.length) continue;
        if (pts.length === 1) {
          const x1 = pts[0].rx * this.cssWidth;
          const y1 = pts[0].ry * this.cssHeight;
          if (Math.hypot(px - x1, py - y1) <= threshold) {
            removedIdx = i;
            break;
          }
        } else {
          for (let j = 1; j < pts.length; j++) {
            const x1 = pts[j - 1].rx * this.cssWidth;
            const y1 = pts[j - 1].ry * this.cssHeight;
            const x2 = pts[j].rx * this.cssWidth;
            const y2 = pts[j].ry * this.cssHeight;
            if (pointToSegmentDist(px, py, x1, y1, x2, y2) <= threshold + (s.width || 3) / 2) {
              removedIdx = i;
              break;
            }
          }
        }
        if (removedIdx !== -1) break;
      }

      if (removedIdx !== -1) {
        const [removed] = list.splice(removedIdx, 1);
        undoStack.push({ type: "erase", scopeKey: this.scopeKey, stroke: removed, index: removedIdx });
        redoStack = [];
        persistStore();
        updateToolbarBadges();
        this.redraw();
      }
    }

    drawStroke(stroke) {
      const ctx = this.ctx;
      const pts = stroke.points;
      if (!pts || !pts.length) return;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
      ctx.lineWidth = stroke.width || 3;

      if (stroke.tool === "highlighter") {
        ctx.globalCompositeOperation = "multiply";
      }

      const x0 = pts[0].rx * this.cssWidth;
      const y0 = pts[0].ry * this.cssHeight;

      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(x0, y0, (stroke.width || 3) / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      ctx.beginPath();
      ctx.moveTo(x0, y0);

      if (stroke.tool === "line") {
        const last = pts[pts.length - 1];
        ctx.lineTo(last.rx * this.cssWidth, last.ry * this.cssHeight);
      } else {
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = ((pts[i].rx + pts[i + 1].rx) * 0.5) * this.cssWidth;
          const yc = ((pts[i].ry + pts[i + 1].ry) * 0.5) * this.cssHeight;
          ctx.quadraticCurveTo(pts[i].rx * this.cssWidth, pts[i].ry * this.cssHeight, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.rx * this.cssWidth, last.ry * this.cssHeight);
      }

      ctx.stroke();
      ctx.restore();
    }

    redraw() {
      const ctx = this.ctx;
      ctx.save();
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.cssWidth, this.cssHeight);

      const list = getStrokes(this.scopeKey);
      for (let i = 0; i < list.length; i++) {
        this.drawStroke(list[i]);
      }
      if (this.activeStroke) {
        this.drawStroke(this.activeStroke);
      }
      ctx.restore();
    }
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || "#2563eb").replace("#", "");
    const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function registerSurface(id, canvasEl, hostEl) {
    if (!canvasEl || !hostEl) return null;
    const s = new VectorSurface(id, canvasEl, hostEl);
    surfaces.set(id, s);
    s.updatePointerClass();
    return s;
  }

  function setSurfaceScope(id, scopeKey) {
    const s = surfaces.get(id);
    if (s) s.setScope(scopeKey);
  }

  function refreshAllSurfaces() {
    surfaces.forEach((s) => s.syncSize(true));
  }

  function setTool(toolName) {
    state.tool = toolName;
    surfaces.forEach((s) => s.updatePointerClass());
    document.querySelectorAll("[data-anno-tool]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-anno-tool") === toolName);
    });
  }

  function setColor(hex) {
    state.color = hex;
    document.querySelectorAll("[data-pen-color]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-pen-color") === hex);
    });
  }

  function setWidth(w) {
    state.width = w;
    document.querySelectorAll("[data-pen-width]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-pen-width")) === w);
    });
  }

  function undo() {
    const op = undoStack.pop();
    if (!op) return;
    if (op.type === "add") {
      const list = getStrokes(op.scopeKey);
      const idx = list.findIndex((s) => s.id === op.stroke.id);
      if (idx !== -1) list.splice(idx, 1);
    } else if (op.type === "erase") {
      getStrokes(op.scopeKey).splice(op.index, 0, op.stroke);
    } else if (op.type === "clear") {
      Object.keys(op.snapshot).forEach((k) => {
        scopeStore[k] = op.snapshot[k].slice();
      });
    }
    redoStack.push(op);
    persistStore();
    refreshAllSurfaces();
    updateToolbarBadges();
  }

  function redo() {
    const op = redoStack.pop();
    if (!op) return;
    if (op.type === "add") {
      getStrokes(op.scopeKey).push(op.stroke);
    } else if (op.type === "erase") {
      const list = getStrokes(op.scopeKey);
      const idx = list.findIndex((s) => s.id === op.stroke.id);
      if (idx !== -1) list.splice(idx, 1);
    } else if (op.type === "clear") {
      Object.keys(op.snapshot).forEach((k) => {
        scopeStore[k] = [];
      });
    }
    undoStack.push(op);
    persistStore();
    refreshAllSurfaces();
    updateToolbarBadges();
  }

  function clearCurrentScopes() {
    const snapshot = {};
    let hasAny = false;
    surfaces.forEach((s) => {
      if (s.scopeKey && getStrokes(s.scopeKey).length > 0) {
        snapshot[s.scopeKey] = getStrokes(s.scopeKey).slice();
        scopeStore[s.scopeKey] = [];
        hasAny = true;
      }
    });
    if (!hasAny) {
      window.AppToast && window.AppToast("当前页面没有可清除的批注");
      return;
    }
    undoStack.push({ type: "clear", snapshot });
    redoStack = [];
    persistStore();
    refreshAllSurfaces();
    updateToolbarBadges();
    window.AppToast && window.AppToast("已清空当前题面批注（支持撤销恢复）");
  }

  function addProgrammaticStroke(surfaceId, stroke) {
    const s = surfaces.get(surfaceId);
    if (!s || !s.scopeKey) return false;
    getStrokes(s.scopeKey).push(stroke);
    undoStack.push({ type: "add", scopeKey: s.scopeKey, stroke });
    redoStack = [];
    persistStore();
    s.syncSize(true);
    updateToolbarBadges();
    return true;
  }

  function getStrokeCount(surfaceId) {
    const s = surfaces.get(surfaceId);
    if (!s || !s.scopeKey) return 0;
    return getStrokes(s.scopeKey).length;
  }

  // 立即清除「拖动结束后的防误点抑制期」
  // 用途：批量/程序化点击（含自动化回归测试）紧跟画笔操作时，避免点击被当作用户误触吞掉
  function resetClickSuppression() {
    surfaces.forEach((s) => {
      s.suppressClickUntil = 0;
      s.smartPending = null;
    });
  }

  function bindToolbarUI() {
    const penStylePopover = document.getElementById("penStylePopover");
    const dockCapsule = document.getElementById("annotationDockCapsule");
    const collapseBtn = document.getElementById("annoCollapseBtn");
    const expandBtn = document.getElementById("annoExpandBtn");
    const toolsInner = document.getElementById("annoToolsInner");

    document.querySelectorAll("[data-anno-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tool = btn.getAttribute("data-anno-tool");
        const isSameDrawTool = tool === state.tool && (tool === "smart" || tool === "highlighter" || tool === "line");
        setTool(tool);
        if (penStylePopover) {
          if (isSameDrawTool) {
            penStylePopover.classList.toggle("is-open");
          } else if (tool === "highlighter" || tool === "line") {
            penStylePopover.classList.add("is-open");
          } else {
            penStylePopover.classList.remove("is-open");
          }
        }
      });
    });

    document.querySelectorAll("[data-pen-color]").forEach((btn) => {
      btn.addEventListener("click", () => setColor(btn.getAttribute("data-pen-color")));
    });

    document.querySelectorAll("[data-pen-width]").forEach((btn) => {
      btn.addEventListener("click", () => setWidth(Number(btn.getAttribute("data-pen-width"))));
    });

    const undoBtn = document.getElementById("annoUndoBtn");
    const redoBtn = document.getElementById("annoRedoBtn");
    const clearBtn = document.getElementById("annoClearBtn");

    if (undoBtn) undoBtn.addEventListener("click", undo);
    if (redoBtn) redoBtn.addEventListener("click", redo);
    if (clearBtn) clearBtn.addEventListener("click", clearCurrentScopes);

    if (collapseBtn && dockCapsule && toolsInner && expandBtn) {
      collapseBtn.addEventListener("click", () => {
        state.collapsed = true;
        dockCapsule.classList.add("is-collapsed");
        toolsInner.style.display = "none";
        expandBtn.style.display = "inline-flex";
        if (penStylePopover) penStylePopover.classList.remove("is-open");
      });
      expandBtn.addEventListener("click", () => {
        state.collapsed = false;
        dockCapsule.classList.remove("is-collapsed");
        toolsInner.style.display = "inline-flex";
        expandBtn.style.display = "none";
      });
    }

    document.addEventListener("click", (e) => {
      if (penStylePopover && !e.target.closest("#annotationDockCapsule")) {
        penStylePopover.classList.remove("is-open");
      }
    });
  }

  function init() {
    loadStore();
    bindToolbarUI();
    setTool("smart");
    setColor("#2563eb");
    setWidth(3);
    updateToolbarBadges();
  }

  return {
    init,
    registerSurface,
    setSurfaceScope,
    refreshAllSurfaces,
    setTool,
    setColor,
    setWidth,
    undo,
    redo,
    clearCurrentScopes,
    addProgrammaticStroke,
    getStrokeCount,
    resetClickSuppression,
    getState: () => ({ ...state, undoCount: undoStack.length, redoCount: redoStack.length })
  };
})();
