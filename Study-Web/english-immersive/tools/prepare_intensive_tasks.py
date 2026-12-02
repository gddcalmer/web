#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
生成「逐句精读 + 动词方向」批量任务包。

输出：.workbuddy/intensive/tasks/<year>-<section>.json
每个任务包含：年份、篇目、段落（id/role/gist）、逐句（id/en）、本篇题目（题干/选项/答案）、
以及该篇需要产出的字段（lab / verb）。

用法：
  python tools/prepare_intensive_tasks.py            # 全部
  python tools/prepare_intensive_tasks.py 2026       # 指定年份
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS_DIR = os.path.join(ROOT, "js")
OUT_DIR = os.path.join(ROOT, ".workbuddy", "intensive", "tasks")


def load_assigned(path):
    src = open(path, encoding="utf-8").read()
    i = src.find("= {") + 2
    return json.loads(src[i: src.rfind("}") + 1])


def collect_year(year):
    if year == "2021":
        data = load_assigned(os.path.join(JS_DIR, "data-2021.js"))
    else:
        data = load_assigned(os.path.join(JS_DIR, "data-exam-%s.js" % year))
    out = []
    for rid in ["reading1", "reading2", "reading3", "reading4"]:
        sec = data.get("sections", {}).get(rid)
        if not sec:
            continue
        paragraphs = []
        for p in sec.get("paragraphs", []):
            paragraphs.append(
                {
                    "id": p.get("id"),
                    "role": p.get("role", ""),
                    "gist": p.get("gist", ""),
                    "sentences": [
                        {"id": s.get("id"), "en": s.get("en", "")}
                        for s in p.get("sentences", [])
                    ],
                }
            )
        questions = []
        for q in sec.get("questions", []):
            questions.append(
                {
                    "num": q.get("num"),
                    "stem": q.get("stem", ""),
                    "options": q.get("options", []),
                    "answer": q.get("answer", ""),
                }
            )
        out.append(
            {
                "year": year,
                "sectionId": rid,
                "title": sec.get("title", ""),
                "subtitle": sec.get("subtitle", ""),
                "paragraphs": paragraphs,
                "questions": questions,
                "sentenceCount": sum(len(p["sentences"]) for p in paragraphs),
            }
        )
    return out


def main():
    only = sys.argv[1] if len(sys.argv) > 1 else None
    os.makedirs(OUT_DIR, exist_ok=True)
    years = [only] if only else sorted(
        re.search(r"data-exam-(\d+)", p).group(1)
        for p in glob.glob(os.path.join(JS_DIR, "data-exam-*.js"))
    ) + ["2021"]
    total = 0
    for year in years:
        for task in collect_year(year):
            if year == "2021" and task["sectionId"] == "reading1":
                continue  # 2021 Text1 已有完整 lab + verb
            name = "%s-%s.json" % (year, task["sectionId"])
            with open(os.path.join(OUT_DIR, name), "w", encoding="utf-8") as f:
                json.dump(task, f, ensure_ascii=False, indent=1)
            total += task["sentenceCount"]
            print("%s  %-9s %2d sentences" % (year, task["sectionId"], task["sentenceCount"]))
    print("tasks:", len(os.listdir(OUT_DIR)), "sentences:", total)


if __name__ == "__main__":
    main()
