#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
修复 docx 分栏/分页造成的「一句话被拆到两个段落」：
若某段最后一句没有句末标点（. ! ? … 或引号收尾），而下一段以残片开头，
则把残片移到下一段开头，与下一段第一句合并；上一段若被搬空则删除。

- 只处理 reading1..reading4。
- 保留下一段第一句的 id（后续 lab 数据以它为准）。
- 拆分/写回前自动备份到 .workbuddy/backup-exam-js-<ts>/

用法：python tools/repair_cross_paragraph_sentences.py [--dry]
"""
import glob
import json
import os
import re
import shutil
import sys
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS_DIR = os.path.join(ROOT, "js")
END_OK = re.compile(r'[.!?…:;]["”’)]?$')


def load(path):
    src = open(path, encoding="utf-8").read()
    i = src.find("= {")
    return src[: i + 2], json.loads(src[i + 2: src.rfind("}") + 1]), src[src.rfind("}") + 1:]


def dump(path, head, data, tail):
    open(path, "w", encoding="utf-8", newline="\n").write(
        head + json.dumps(data, ensure_ascii=False, indent=1) + tail
    )


def repair_section(sec):
    paras = sec.get("paragraphs", [])
    moved = []
    changed = True
    while changed:
        changed = False
        for i in range(len(paras) - 1):
            cur, nxt = paras[i], paras[i + 1]
            if not cur.get("sentences") or not nxt.get("sentences"):
                continue
            last = cur["sentences"][-1]["en"].strip()
            if END_OK.search(last):
                continue
            frag = cur["sentences"].pop()
            first = nxt["sentences"][0]
            first["en"] = frag["en"].strip() + " " + first["en"].lstrip()
            moved.append((frag["id"], first["id"], frag["en"][-50:]))
            changed = True

    before = len(paras)
    paras[:] = [p for p in paras if p.get("sentences")]
    removed = before - len(paras)
    return moved, removed


def main():
    dry = "--dry" in sys.argv
    files = sorted(glob.glob(os.path.join(JS_DIR, "data-exam-*.js")))
    backup = os.path.join(
        ROOT, ".workbuddy", "backup-exam-js-repair-" + datetime.now().strftime("%Y%m%d-%H%M%S")
    )
    if not dry:
        os.makedirs(backup, exist_ok=True)
    total = 0
    for path in files:
        year = re.search(r"data-exam-(\d+)", path).group(1)
        head, data, tail = load(path)
        logs = []
        for rid in ["reading1", "reading2", "reading3", "reading4"]:
            sec = data.get("sections", {}).get(rid)
            if not sec:
                continue
            moved, removed = repair_section(sec)
            for m in moved:
                logs.append("%s: %s + %s  (%s)" % (rid, m[0], m[1], m[2]))
            if removed:
                logs.append("%s: 删除空段落 %d 个" % (rid, removed))
            total += len(moved)
        if logs:
            print("==", year)
            for l in logs:
                print("  ", l)
            if not dry:
                shutil.copy2(path, os.path.join(backup, os.path.basename(path)))
                dump(path, head, data, tail)
    print("merged:", total)
    if not dry:
        print("backup:", backup)


if __name__ == "__main__":
    main()
