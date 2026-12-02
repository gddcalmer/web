#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
把 .workbuddy/intensive/out/<year>-<section>.json 编译成页面数据：
  js/data-lab-YYYY.js   → window.KAOYAN_LAB_YYYY[sectionId] = { paragraphs, sentences }
  js/data-verb-YYYY.js  → window.KAOYAN_VERB_YYYY[sectionId] = { sentenceId: {...} }

并在 index.html 的标记区间内自动补齐 <script> 引入。

用法：
  python tools/build_intensive_data.py 2026
  python tools/build_intensive_data.py --all
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, ".workbuddy", "intensive", "out")
TASK_DIR = os.path.join(ROOT, ".workbuddy", "intensive", "tasks")
JS_DIR = os.path.join(ROOT, "js")
INDEX = os.path.join(ROOT, "index.html")

START = "<!-- intensive-data:start -->"
END = "<!-- intensive-data:end -->"


def j(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2)


def build_year(year):
    files = sorted(glob.glob(os.path.join(OUT_DIR, "%s-reading*.json" % year)))
    if not files:
        print("skip", year, "(no output)")
        return None
    lab_sections = []
    verb_sections = []
    for f in files:
        d = json.load(open(f, encoding="utf-8"))
        sid = d["sectionId"]
        task = json.load(open(os.path.join(TASK_DIR, os.path.basename(f)), encoding="utf-8"))
        order = [s["id"] for p in task["paragraphs"] for s in p["sentences"]]
        got = d.get("sentences") or {}
        if any(k not in got for k in order):
            print("  ! %s 缺句，跳过" % os.path.basename(f))
            continue
        lab_sent = {}
        verb_sent = {}
        for k in order:
            lab_sent[k] = got[k]["lab"]
            verb_sent[k] = got[k]["verb"]
        lab_sections.append((sid, {"paragraphs": d.get("paragraphs") or {}, "sentences": lab_sent}))
        verb_sections.append((sid, verb_sent))

    if not lab_sections:
        return None

    lab_path = os.path.join(JS_DIR, "data-lab-%s.js" % year)
    verb_path = os.path.join(JS_DIR, "data-verb-%s.js" % year)

    lines = [
        "/* %s 年阅读 · 逐句手术台（docs/精读教练规格.md）" % year,
        "   由 tools/build_intensive_data.py 生成，请勿手改。 */",
        "",
        "window.KAOYAN_LAB_%s = window.KAOYAN_LAB_%s || {};" % (year, year),
        "",
    ]
    for sid, pack in lab_sections:
        lines.append("window.KAOYAN_LAB_%s.%s = %s;" % (year, sid, j(pack)))
        lines.append("")
    open(lab_path, "w", encoding="utf-8", newline="\n").write("\n".join(lines))

    lines = [
        "/* %s 年阅读 · 动词方向分析（docs/动词方向分析规格.md）" % year,
        "   由 tools/build_intensive_data.py 生成，请勿手改。 */",
        "",
        "window.KAOYAN_VERB_%s = window.KAOYAN_VERB_%s || {};" % (year, year),
        "",
    ]
    for sid, pack in verb_sections:
        lines.append("window.KAOYAN_VERB_%s.%s = %s;" % (year, sid, j(pack)))
        lines.append("")
    open(verb_path, "w", encoding="utf-8", newline="\n").write("\n".join(lines))
    print("built", year, "sections:", [s for s, _ in lab_sections])
    return year


def refresh_index(years):
    html = open(INDEX, encoding="utf-8").read()
    block = [START]
    for y in sorted(years):
        if y == "2021":
            continue  # 2021 的四个 lab 文件与 verb 文件已在模板中单独引入
        block.append('  <script src="js/data-lab-%s.js"></script>' % y)
        block.append('  <script src="js/data-verb-%s.js"></script>' % y)
    block.append("  " + END)
    new = "\n".join(block)
    if START in html and END in html:
        html = re.sub(re.escape(START) + r".*?" + re.escape(END), new, html, flags=re.S)
    else:
        html = html.replace('  <script src="js/data.js"></script>', new + '\n  <script src="js/data.js"></script>')
    open(INDEX, "w", encoding="utf-8", newline="\n").write(html)


def main():
    args = sys.argv[1:]
    years = []
    if not args or "--all" in args:
        years = sorted(
            re.search(r"data-lab-(\d{4})\.js", p).group(1)
            for p in glob.glob(os.path.join(JS_DIR, "data-lab-2*.js"))
            if re.search(r"data-lab-(\d{4})\.js", p)
        )
        # 加上已有输出但尚未编译的年份
        for p in glob.glob(os.path.join(OUT_DIR, "*-reading*.json")):
            y = os.path.basename(p).split("-")[0]
            if y not in years:
                years.append(y)
        years = sorted(set(years))
    else:
        years = [a for a in args if a.isdigit()]
    done = [y for y in years if build_year(y)]
    if done:
        all_years = sorted(
            re.search(r"data-lab-(\d{4})\.js", p).group(1)
            for p in glob.glob(os.path.join(JS_DIR, "data-lab-*.js"))
            if re.search(r"data-lab-(\d{4})\.js", p)
        )
        refresh_index(all_years)


if __name__ == "__main__":
    main()
