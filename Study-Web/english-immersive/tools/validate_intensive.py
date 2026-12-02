#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""校验 .workbuddy/intensive/out 下的批量精读 JSON。"""
import glob
import json
import os
import re
import sys
import difflib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TASK_DIR = os.path.join(ROOT, ".workbuddy", "intensive", "tasks")
OUT_DIR = os.path.join(ROOT, ".workbuddy", "intensive", "out")

CJK = re.compile(r"[\u4e00-\u9fff]")
PAIRS = {"(": ")", "<": ">", "[": "]", "{": "}"}
CLOSE = {v: k for k, v in PAIRS.items()}
DIRS = {"out", "in", "flat"}


def norm(s):
    s = (s or "").replace("“", '"').replace("”", '"').replace("‘", "'").replace("’", "'")
    s = s.replace("（", "(").replace("）", ")")
    s = re.sub(r"[\(\)<>\[\]{}]", "", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip().lower()


def balance(trim):
    stack = []
    for ch in trim:
        if ch in PAIRS:
            stack.append(ch)
        elif ch in CLOSE:
            if not stack or stack[-1] != CLOSE[ch]:
                return False
            stack.pop()
    return not stack


def check_file(path, task):
    errs = []
    warns = []
    try:
        d = json.load(open(path, encoding="utf-8"))
    except Exception as e:
        return ["JSON 解析失败: %s" % e], []

    if d.get("year") != task["year"] or d.get("sectionId") != task["sectionId"]:
        errs.append("year/sectionId 不匹配")

    want = {}
    for p in task["paragraphs"]:
        for s in p["sentences"]:
            want[s["id"]] = s["en"]
        if p["id"] not in (d.get("paragraphs") or {}):
            errs.append("缺段落: %s" % p["id"])
    got = d.get("sentences") or {}
    missing = [k for k in want if k not in got]
    extra = [k for k in got if k not in want]
    if missing:
        errs.append("缺句子 %d: %s" % (len(missing), ", ".join(missing[:5])))
    if extra:
        errs.append("多句子 %d: %s" % (len(extra), ", ".join(extra[:5])))

    for sid, en in want.items():
        x = got.get(sid)
        if not x:
            continue
        lab = x.get("lab") or {}
        vb = x.get("verb") or {}
        for k in ["trim", "trunk", "trunkZh", "translation", "grammar", "pitfall", "pairs", "quiz"]:
            if not lab.get(k):
                errs.append("%s lab.%s 为空" % (sid, k))
        if len(lab.get("grammar") or []) < 3:
            errs.append("%s grammar <3" % sid)
        if len(lab.get("pairs") or []) < 2:
            errs.append("%s pairs <2" % sid)
        trim = lab.get("trim", "")
        if not balance(trim):
            errs.append("%s trim 括号不配对" % sid)
        a, b = norm(trim), norm(en)
        if a != b:
            # 允许标点/拼写微调，按长度差与字符差异粗判
            ratio = difflib.SequenceMatcher(None, a, b).ratio()
            if ratio < 0.96:
                errs.append("%s trim 与原文差异过大 (%.2f)" % (sid, ratio))
            else:
                warns.append("%s trim 有轻微改动 (%.2f)" % (sid, ratio))

        for k in ["clauses", "verbs", "connectors", "reading", "predict", "gist10", "traps"]:
            if not vb.get(k):
                errs.append("%s verb.%s 为空" % (sid, k))
        if len(vb.get("clauses") or []) < 2:
            errs.append("%s clauses <2" % sid)
        if len(vb.get("verbs") or []) < 3:
            errs.append("%s verbs <3" % sid)
        for v in vb.get("verbs") or []:
            if v.get("dir") not in DIRS:
                errs.append("%s dir 非法: %r" % (sid, v.get("dir")))
        traps = vb.get("traps") or []
        if len(traps) != 3:
            errs.append("%s traps != 3 (%d)" % (sid, len(traps)))
        if len({t.get("type") for t in traps}) != len(traps):
            warns.append("%s traps 类型重复" % sid)
        g = vb.get("gist10", "")
        if len(CJK.findall(g)) > 10:
            errs.append("%s gist10 超 10 字: %s" % (sid, g))
        if re.search(r"[A-Za-z]", g):
            warns.append("%s gist10 夹英文: %s" % (sid, g))
    return errs, warns


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    files = sorted(glob.glob(os.path.join(OUT_DIR, "*.json")))
    if only:
        files = [f for f in files if only in os.path.basename(f)]
    bad = 0
    for f in files:
        base = os.path.basename(f)
        task_path = os.path.join(TASK_DIR, base)
        if not os.path.exists(task_path):
            print("[SKIP] no task", base)
            continue
        task = json.load(open(task_path, encoding="utf-8"))
        errs, warns = check_file(f, task)
        if errs:
            bad += 1
            print("[FAIL] %s (%d)" % (base, len(errs)))
            for e in errs[:12]:
                print("   -", e)
        else:
            print("[OK] %s  (%d sentences, %d warns)" % (base, task["sentenceCount"], len(warns)))
        for w in warns[:5]:
            print("   ~", w)
    print("files:", len(files), "failed:", bad)


if __name__ == "__main__":
    main()
