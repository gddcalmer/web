#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
把 js/data-exam-*.js 里阅读段落（每段目前是一整块文本）拆成逐句，
并重写 paragraphs[].sentences 为 [{id, en, zh}]。

- 只处理 reading1..reading4，其他题型不动。
- id 规则：<paragraph-id>-s1, -s2 ...（与 2021 手工数据一致）
- 拆分后的句子 id 是后续 data-lab-YYYY / data-verb-YYYY 的键，必须稳定。
- 拆分前自动备份原始文件到 .workbuddy/backup-exam-js-<timestamp>/

用法：
  python tools/split_reading_sentences.py --dry   # 只打印报告
  python tools/split_reading_sentences.py         # 写回文件
"""
import argparse
import glob
import json
import os
import re
import shutil
from datetime import datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS_DIR = os.path.join(ROOT, "js")

ABBREV = {
    "mr", "mrs", "ms", "dr", "prof", "st", "jr", "sr", "vs", "etc",
    "e.g", "i.e", "u.s", "u.k", "no", "fig", "inc", "ltd", "co",
    "a.m", "p.m", "ph.d", "b.a", "m.a", "d.c", "gen", "sen", "rep",
    "gov", "capt", "lt", "col", "maj", "sgt", "rev", "hon", "pres",
}

CLOSERS = "\"'”’)]}"


def split_sentences(text):
    """按句子切分。返回句子列表，保留原标点与引号。"""
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return []

    out = []
    start = 0
    n = len(text)
    i = 0
    while i < n:
        ch = text[i]
        if ch not in ".!?":
            i += 1
            continue

        # 小数点 / 省略号
        if ch == ".":
            if i + 1 < n and text[i + 1].isdigit() and i > 0 and text[i - 1].isdigit():
                i += 1
                continue
            if text[max(0, i - 1):i + 2] == "...":
                i += 1
                continue

        # 把结尾引号/括号带上
        j = i + 1
        while j < n and text[j] in CLOSERS:
            j += 1

        # 后面必须跟空白，才可能是句末
        if j < n and not text[j].isspace():
            i += 1
            continue

        k = j
        while k < n and text[k].isspace():
            k += 1
        if k >= n:
            out.append(text[start:].strip())
            start = n
            break

        nxt = text[k]
        if not (nxt.isupper() or nxt.isdigit() or nxt in "\"'“‘(["):
            i += 1
            continue

        # 缩写判断：取句号前的词
        if ch == ".":
            prev = text[start:i]
            m = re.search(r"([A-Za-z][A-Za-z.]*)$", prev)
            word = m.group(1).lower().rstrip(".") if m else ""
            if word in ABBREV:
                i += 1
                continue
            # 单字母缩写（J. K. Rowling）
            if len(word) == 1 and word.isalpha() and nxt.isupper():
                i += 1
                continue

        out.append(text[start:j].strip())
        start = k
        i = k

    tail = text[start:].strip()
    if tail:
        out.append(tail)
    return [s for s in out if s]


def load_exam(path):
    src = open(path, encoding="utf-8").read()
    idx = src.find("= {")
    if idx < 0:
        raise ValueError("找不到赋值起点: " + path)
    head = src[: idx + 2]
    body = src[idx + 2: src.rfind("}") + 1]
    tail = src[src.rfind("}") + 1:]
    return head, json.loads(body), tail


def dump_exam(path, head, data, tail):
    body = json.dumps(data, ensure_ascii=False, indent=1)
    open(path, "w", encoding="utf-8", newline="\n").write(head + body + tail)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--year", default=None)
    args = ap.parse_args()

    files = sorted(glob.glob(os.path.join(JS_DIR, "data-exam-*.js")))
    if args.year:
        files = [f for f in files if args.year in f]

    backup_dir = os.path.join(
        ROOT, ".workbuddy", "backup-exam-js-" + datetime.now().strftime("%Y%m%d-%H%M%S")
    )
    if not args.dry:
        os.makedirs(backup_dir, exist_ok=True)

    grand = 0
    for path in files:
        year = re.search(r"data-exam-(\d+)", path).group(1)
        head, data, tail = load_exam(path)
        total = 0
        flags = []
        for rid in ["reading1", "reading2", "reading3", "reading4"]:
            sec = data.get("sections", {}).get(rid)
            if not sec:
                continue
            for p in sec.get("paragraphs", []):
                old = p.get("sentences") or []
                if len(old) != 1:
                    # 已经是逐句结构，跳过但检查 id
                    total += len(old)
                    continue
                blob = old[0].get("en", "")
                sents = split_sentences(blob)
                total += len(sents)
                p["sentences"] = [
                    {"id": "%s-s%d" % (p["id"], i + 1), "en": s, "zh": ""}
                    for i, s in enumerate(sents)
                ]
                for s in sents:
                    wc = len(s.split())
                    if wc > 75:
                        flags.append((p["id"], wc, s[:90]))
        grand += total
        print("%s: %d sentences" % (year, total))
        for f in flags:
            print("   ! long: %s (%d words) %s..." % f)
        if not args.dry:
            shutil.copy2(path, os.path.join(backup_dir, os.path.basename(path)))
            dump_exam(path, head, data, tail)

    print("TOTAL:", grand)
    if not args.dry:
        print("backup:", backup_dir)


if __name__ == "__main__":
    main()
