#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
考研英语二真题 docx → JS 数据导入器
用法：
    python tools/import_exams.py 2022                # 单篇（校准用）
    python tools/import_exams.py --all               # 全部可解析年份
    python tools/import_exams.py --all --dry         # 只出报告，不写文件
说明：
    - 只取「试卷部分」，忽略文末答案/解析区（按首个“答案/参考答案”标题切断）
    - 阅读题号缺失时按 Text1=21-25、Text2=26-30… 顺序补齐
    - 完形空格统一转换为 ___N___ 占位符，供页面交互
    - 译文/解析留空（这些需人工或 AI 逐句生成，脚本不臆造）
"""
import sys, os, re, json, zipfile
import xml.etree.ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(ROOT, 'material', '真题')
OUT_DIR = os.path.join(ROOT, 'js')

# 年份 → 文件名（无答案的年份先不导入）
PAPERS = {
    '2010': '2010英语二考研英语真题.docx',
    '2011': '2011英语二考研英语真题.docx',
    '2012': '2012英语二考研英语真题.docx',
    '2013': '2013英语二考研英语真题.docx',
    '2014': '2014英语二考研英语真题.docx',
    '2015': '2015英语二考研英语真题.docx',
    '2016': '2016英语二考研英语真题.docx',
    '2017': '2017英语二考研英语真题.docx',
    '2018': '2018英语二考研英语真题.docx',
    '2019': '2019年考研英语二真题.docx',
    '2020': '2020年考研英语二真题.docx',
    '2022': '2022年考研英语(二)真题与答案.docx',
    '2023': '2023年考研英语(二)真题与答案.docx',
    '2024': '2024年考研英语(二)真题与答案.docx',
    '2025': '2025年考研英语(二)真题与答案.docx',
    '2026': '2026年考研英语(二)真题与答案.docx',
}


def paras(path):
    root = ET.fromstring(zipfile.ZipFile(path).read('word/document.xml'))
    out = []
    for p in root.iter(W + 'p'):
        t = ''.join(n.text or '' for n in p.iter(W + 't')).strip()
        if t:
            t = t.replace('［', '[').replace('］', ']')
            # 早期卷面用 ①②③ 标句序，去掉后再入正文
            t = re.sub(r'[①②③④⑤⑥⑦⑧⑨⑩]', ' ', t)
            t = re.sub(r'\s{2,}', ' ', t).strip()
            out.append(t)
    return out


def cut_paper(ps):
    """截掉文末答案区：取第一个“答案/参考答案”标题之前的内容"""
    for i, p in enumerate(ps):
        if i > 80 and re.search(r'(参考答案|答案与解析|真题答案|★答案)', p):
            return ps[:i]
    # 退化：若 Section I 出现两次，取第二次之前
    idx = [i for i, p in enumerate(ps) if re.match(r'^Section\s*(I|Ⅰ)\b', p)]
    if len(idx) >= 2:
        return ps[:idx[1]]
    return ps


def find(ps, pattern, start=0):
    for i in range(start, len(ps)):
        if re.search(pattern, ps[i]):
            return i
    return -1


def split_sections(ps):
    i_sec1 = find(ps, r'^Section\s*(I|Ⅰ)\s*\W?\s*(Use of English)?')
    i_sec2 = find(ps, r'^Section\s*(II|Ⅱ)', i_sec1 + 1)
    i_partb = find(ps, r'^Part\s*B', i_sec2 + 1)
    i_sec3 = find(ps, r'^Section\s*(III|Ⅲ)', i_sec2 + 1)
    i_sec4 = find(ps, r'^Section\s*(IV|Ⅳ)', i_sec3 + 1)
    texts = []
    for n in range(1, 5):
        k = find(ps, r'^Text\s*%d\b' % n, i_sec2 + 1)
        if k != -1:
            texts.append((n, k))
    return dict(sec1=i_sec1, sec2=i_sec2, partb=i_partb, sec3=i_sec3, sec4=i_sec4, texts=texts)


def parse_cloze(ps, a, b, year):
    seg = ps[a:b]
    # 题干起点：第一处 “N. [A] xxx”
    q_start = -1
    for i, p in enumerate(seg):
        if re.match(r'^\d{1,2}\s*\.\s*\[?[A-D][\]）.、]', p):
            q_start = i
            break
    body = seg[:q_start] if q_start > 0 else seg
    # 去掉 Directions / 答题说明段：定位 ANSWER SHEET 或 Directions 之后
    drop = 0
    for k, p in enumerate(body):
        if re.search(r'ANSWER SHEET|Directions?[:：]', p, re.I):
            drop = k + 1
    body = body[drop:]
    text = ' '.join(body)

    # 顺序替换独立数字为 ___N___：严格按 1..20 递增，多出的数字原样保留
    counter = [0]
    def repl(m):
        n = counter[0] + 1
        if n > 20:
            return m.group(0)
        counter[0] = n
        return ' ___%d___ ' % n
    text = re.sub(r'(?<![A-Za-z0-9])\d{1,2}(?![A-Za-z0-9])',
                  lambda m: repl(m) if int(m.group(0)) == counter[0] + 1 else m.group(0), text)
    text = re.sub(r'\s+', ' ', text).strip()

    def opts_from_text(t):
        got = [(k, v.strip()) for k, v in
               re.findall(r'\[\s*([A-D])\s*\]\s*(.*?)(?=\[\s*[A-D]\s*\]|$)', t)]
        if not got:
            m = re.match(r'^([A-D])\s*[.．、)]\s*(.+)$', t.strip())
            if m and len(t) < 160:
                got = [(m.group(1), m.group(2).strip())]
        return got

    questions = []
    i = q_start
    auto = 0
    while i < len(seg):
        p = seg[i]
        m = re.match(r'^(\d{1,2})\s*[.．]\s*', p)
        num = int(m.group(1)) if m else None
        body = p[m.end():] if m else p
        got = opts_from_text(body)
        j = i + 1
        while len(got) < 4 and j < len(seg) and not re.match(r'^\d{1,2}\s*[.．]\s*', seg[j]):
            got += opts_from_text(seg[j])
            j += 1
        if len(got) >= 4:
            auto += 1
            qnum = num if num else auto
            questions.append({'num': qnum, 'stem': '选择最合适的词填入空格：',
                              'options': [{'key': k, 'text': v} for k, v in got[:4]],
                              'answer': '', 'explanation': ''})
            i = j
        else:
            i += 1
    questions.sort(key=lambda q: q['num'])

    paragraphs = [{'id': 'y%d-c-p1' % year, 'role': 'P1', 'gist': '',
                   'sentences': [{'id': 'y%d-c-p1-s1' % year, 'en': text, 'zh': ''}]}]
    return {
        'id': 'cloze', 'name': '完形填空', 'type': 'cloze',
        'title': '%d年英语二 · Section I Use of English（完形填空）' % year,
        'subtitle': '',
        'paragraphs': paragraphs, 'questions': questions,
        'longSentences': [], 'vocabList': []
    }


def looks_like_stem(p):
    """题干特征：以空格+句号/问号结尾，或含明显空白占位"""
    return bool(re.search(r'[\s\u3000][.．?？]\s*$', p)) or p.endswith('?')


def parse_reading(ps, a, b, year, idx, qnums):
    seg = ps[a:b]
    seg = [p for p in seg if not re.match(r'^Text\s*%d\b' % idx, p)]
    seg = [p for p in seg if not re.match(r'^Directions?[:：]?$', p.strip())]

    def opts_of(t):
        got = [(k, v.strip()) for k, v in
               re.findall(r'\[\s*([A-D])\s*\]\s*(.*?)(?=\[\s*[A-D]\s*\]|$)', t)]
        if not got:
            m = re.match(r'^([A-D])\s*[.．、)]\s*(.+)$', t.strip())
            if m and len(t) < 160:
                got = [(m.group(1), m.group(2).strip())]
        return got

    # —— 版式 A：题干带题号（2010–2018 等）——
    stems = [(i, int(re.match(r'^(\d{1,2})', p).group(1)), p)
             for i, p in enumerate(seg)
             if re.match(r'^(\d{1,2})\s*[.．]\s+', p) and int(re.match(r'^(\d{1,2})', p).group(1)) in qnums]
    if len(stems) >= 3:
        q_start = stems[0][0]
        questions = []
        for k, (i, num, stem) in enumerate(stems):
            end_i = stems[k + 1][0] if k + 1 < len(stems) else len(seg)
            opts = []
            for p in seg[i:end_i]:
                body = re.sub(r'^\d{1,2}\s*[.．]\s+', '', p, count=1)
                opts += opts_of(body)
            if len(opts) < 4:
                continue
            stem = re.sub(r'^\d{1,2}\s*[.．]\s+', '', stem.strip())
            questions.append({
                'num': num,
                'stem': re.sub(r'\s*[.．]?_{2,}\s*[.．]?\s*$', ' ______.', stem),
                'options': [{'key': kk, 'text': vv} for kk, vv in opts[:4]],
                'answer': '', 'explanation': ''
            })
        passage = seg[:q_start]
    else:
        # —— 版式 B：无题号，末尾 5 段一组 ——
        q_start = -1
        for i, p in enumerate(seg):
            if looks_like_stem(p) and i + 4 < len(seg):
                q_start = i
                break
        if q_start == -1 or (len(seg) - q_start) % 5 != 0:
            n = len(qnums)
            q_start = len(seg) - n * 5 if len(seg) - n * 5 > 0 else q_start
        passage = seg[:q_start] if q_start > 0 else seg
        questions = []
        i = q_start
        qi = 0
        keys = ['A', 'B', 'C', 'D']
        while i < len(seg) and qi < len(qnums):
            stem = seg[i]
            opts = seg[i + 1:i + 5]
            if len(opts) < 4:
                break
            stem = re.sub(r'[\s\u3000]+[.．]\s*$', ' ______.', stem.strip())
            questions.append({
                'num': qnums[qi], 'stem': stem,
                'options': [{'key': keys[k], 'text': opts[k]} for k in range(4)],
                'answer': '', 'explanation': ''
            })
            i += 5
            qi += 1

    paras_out = []
    for k, p in enumerate(passage):
        paras_out.append({
            'id': 'y%d-r%d-p%d' % (year, idx, k + 1),
            'role': 'P%d' % (k + 1), 'gist': '',
            'sentences': [{'id': 'y%d-r%d-p%d-s1' % (year, idx, k + 1), 'en': p, 'zh': ''}]
        })

    return {
        'id': 'reading%d' % idx, 'name': '第%s篇阅读' % '一二三四'[idx - 1], 'type': 'reading',
        'title': '%d年英语二 · Reading Comprehension Text %d' % (year, idx),
        'subtitle': '',
        'paragraphs': paras_out, 'questions': questions,
        'longSentences': [], 'vocabList': []
    }


def parse_newtype(ps, a, b, year, answers):
    """新题型：① 小标题匹配（7 选项无标记）② 人物观点匹配（[A]-[G] 标记 + 41-45 人名）"""
    if a == -1 or b == -1 or b <= a:
        return None
    seg = ps[a:b]

    # 去掉 Directions 段：以含 ANSWER SHEET / Directions 的段为界
    drop = 0
    for k, p in enumerate(seg):
        if re.search(r'ANSWER SHEET|Directions?[:：]', p, re.I):
            drop = k + 1
    body = seg[drop:]

    # —— 版式②：带 [A]-[G] 标记的匹配题 ——
    opt_marked = []
    q_marked = []
    for p in body:
        mo = re.match(r'^\[\s*([A-G])\s*\]\s*(.+)$', p)
        if mo:
            opt_marked.append({'key': mo.group(1), 'text': mo.group(2).strip()})
            continue
        mq = re.match(r'^(\d{1,2})\s*[.．]\s*(.+)$', p)
        if mq and 41 <= int(mq.group(1)) <= 45:
            q_marked.append((int(mq.group(1)), mq.group(2).strip()))

    if len(opt_marked) >= 5 and len(q_marked) >= 3:
        passage = [p for p in body
                   if not re.match(r'^\[\s*[A-G]\s*\]', p)
                   and not (re.match(r'^\d{1,2}\s*[.．]', p) and 41 <= int(re.match(r'^(\d{1,2})', p).group(1)) <= 45)]
        questions = [{'num': n, 'stem': '为「%s」匹配最贴切的观点：' % name,
                      'options': opt_marked, 'answer': answers.get(n, ''), 'explanation': ''}
                     for n, name in q_marked]
        return _wrap_newtype(year, passage, questions, '匹配')

    # —— 版式①：小标题匹配（选项是 7 个短句，题是最后 5 段）——
    options = []
    passage = []
    if len(body) >= 12:
        options = [{'key': chr(65 + i), 'text': body[i].strip()} for i in range(7)]
        rest = body[7:]
        stems = rest[-5:]
        head = rest[:-5] if len(rest) > 5 else []
        passage = list(head)
        for i, st in enumerate(stems):
            passage.append(st)
        questions = []
        for i, stem in enumerate(stems):
            n = 41 + i
            questions.append({'num': n, 'stem': '为上方对应段落选择最合适的小标题：',
                              'options': options, 'answer': answers.get(n, ''), 'explanation': ''})
        return _wrap_newtype(year, passage, questions, '小标题')
    return None


def _wrap_newtype(year, passage, questions, kind):
    paras_out = []
    for k, p in enumerate(passage):
        paras_out.append({
            'id': 'y%d-nt-p%d' % (year, k + 1),
            'role': 'P%d' % (k + 1), 'gist': '',
            'sentences': [{'id': 'y%d-nt-p%d-s1' % (year, k + 1), 'en': p, 'zh': ''}]
        })
    return {
        'id': 'newtype', 'name': '新题型', 'type': 'newtype',
        'title': '%d年英语二 · Section II Part B（%s）' % (year, kind),
        'subtitle': '',
        'paragraphs': paras_out, 'questions': questions,
        'longSentences': [], 'vocabList': []
    }



def parse_translation(ps, a, b, year):
    if a == -1 or b == -1 or b <= a:
        return None
    seg = ps[a:b]
    drop = 0
    for k, p in enumerate(seg):
        if re.search(r'ANSWER SHEET|Directions?[:：]|Translate the following', p, re.I):
            drop = k + 1
    body = [p for p in seg[drop:] if len(p) > 40]
    if not body:
        return None
    paras_out = []
    for k, p in enumerate(body):
        paras_out.append({
            'id': 'y%d-tr-p%d' % (year, k + 1),
            'role': '第 %d 段' % (k + 1), 'gist': '',
            'sentences': [{'id': 'y%d-tr-p%d-s1' % (year, k + 1), 'en': p, 'zh': ''}]
        })
    return {
        'id': 'translation', 'name': '翻译', 'type': 'translation',
        'title': '%d年英语二 · Section III Translation（英译汉）' % year,
        'subtitle': '', 'paragraphs': paras_out, 'questions': [],
        'longSentences': [], 'vocabList': []
    }


def parse_writing(ps, a, year):
    if a == -1 or a >= len(ps):
        return None
    seg = ps[a:]
    body = [p for p in seg if not re.match(r'^Section\s*(IV|Ⅳ)', p)]
    body = [p for p in body if not re.match(r'^Directions?[:：]?$', p.strip())]
    if not body:
        return None

    parts = {'A': [], 'B': []}
    cur = 'A'
    for p in body:
        m = re.match(r'^Part\s*([AB])\b', p)
        if m:
            cur = m.group(1)
            continue
        parts[cur].append(p)

    paras_out = []
    for tag in ('A', 'B'):
        if not parts[tag]:
            continue
        text = ' '.join(parts[tag]).strip()
        k = len(paras_out) + 1
        paras_out.append({
            'id': 'y%d-wr-p%d' % (year, k),
            'role': 'Part %s · %s' % (tag, '应用文（10分）' if tag == 'A' else '图表/图画作文（15分）'),
            'gist': '', 'sentences': [{'id': 'y%d-wr-p%d-s1' % (year, k), 'en': text, 'zh': ''}]
        })
    if not paras_out:
        return None
    return {
        'id': 'writing', 'name': '写作', 'type': 'writing',
        'title': '%d年英语二 · Section IV Writing（小作文 + 大作文）' % year,
        'subtitle': '', 'paragraphs': paras_out, 'questions': [],
        'longSentences': [], 'vocabList': []
    }


def parse_answers(ps):
    """答案支持两种版式：① “21. D” 逐题；② “21~25” 后跟一行 “C B D B D”"""
    ans = {}
    for p in ps:
        for m in re.finditer(r'(?<!\d)(\d{1,2})\s*[.．、]\s*([A-G])(?!\w)', p):
            n, k = int(m.group(1)), m.group(2)
            if not (1 <= n <= 45):
                continue
            if n <= 40 and k not in 'ABCD':
                continue
            if n not in ans:
                ans[n] = k
    for i, p in enumerate(ps):
        m = re.match(r'^(\d{1,2})\s*[~～\-—]\s*(\d{1,2})\s*$', p.strip())
        if m and i + 1 < len(ps):
            a, b = int(m.group(1)), int(m.group(2))
            letters = re.findall(r'\b([A-D])\b', ps[i + 1])
            for k, ch in enumerate(letters[:b - a + 1]):
                ans.setdefault(a + k, ch)
    return ans


def build(year, path):
    year = int(year)
    ps = cut_paper(paras(path))
    sec = split_sections(ps)
    answers = parse_answers(paras(path))

    sections = {}
    if sec['sec1'] != -1 and sec['sec2'] != -1:
        cloze = parse_cloze(ps, sec['sec1'] + 1, sec['sec2'], year)
        for q in cloze['questions']:
            q['answer'] = answers.get(q['num'], '')
        sections['cloze'] = cloze

    tr = parse_translation(ps, sec['sec3'], sec['sec4'], year)
    if tr:
        sections['translation'] = tr
    wr = parse_writing(ps, sec['sec4'], year)
    if wr:
        sections['writing'] = wr

    nt = parse_newtype(ps, sec['partb'], sec['sec3'], year, answers)
    if nt and nt['questions']:
        sections['newtype'] = nt

    texts = sec['texts']
    for pos, (n, k) in enumerate(texts):
        end = texts[pos + 1][1] if pos + 1 < len(texts) else (sec['partb'] if sec['partb'] > k else sec['sec3'])
        qnums = list(range(21 + (n - 1) * 5, 21 + (n - 1) * 5 + 5))
        sec_dict = parse_reading(ps, k + 1, end, year, n, qnums)
        for q in sec_dict['questions']:
            q['answer'] = answers.get(q['num'], '')
        sections['reading%d' % n] = sec_dict

    return {'label': '%d年真题' % year, 'sections': sections}


def report(year, exam):
    out = ['%s: ' % year]
    total_q = 0
    miss_ans = 0
    for sid, s in exam['sections'].items():
        qs = s['questions']
        total_q += len(qs)
        miss = [q['num'] for q in qs if not q['answer']]
        miss_ans += len(miss)
        out.append('  %-9s 段落%2d 题%2d 缺答案%s' % (sid, len(s['paragraphs']), len(qs), miss if miss else '无'))
    out.append('  合计 %d 题，缺答案 %d 题' % (total_q, miss_ans))
    return '\n'.join(out)


def emit_js(year, exam):
    body = json.dumps(exam, ensure_ascii=False, indent=1)
    yi = int(year)
    js = ('/* %s 年考研英语二真题（由 tools/import_exams.py 自动导入；译文/解析待补） */\n'
          'window.KAOYAN_EXAMS = window.KAOYAN_EXAMS || {};\n'
          'window.KAOYAN_EXAMS["%s"] = %s;\n') % (year, year, body)
    path = os.path.join(OUT_DIR, 'data-exam-%d.js' % yi)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(js)
    return path, len(js)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry' in sys.argv
    targets = list(PAPERS) if ('--all' in sys.argv or not args) else args

    for year in targets:
        fn = PAPERS.get(year)
        if not fn:
            print('跳过未知年份', year)
            continue
        path = os.path.join(SRC_DIR, fn)
        if not os.path.exists(path):
            print('文件缺失', fn)
            continue
        exam = build(year, path)
        print(report(year, exam))
        if not dry:
            p, size = emit_js(year, exam)
            print('  → 写出 %s (%.1f KB)' % (os.path.basename(p), size / 1024))
        print()


if __name__ == '__main__':
    main()
