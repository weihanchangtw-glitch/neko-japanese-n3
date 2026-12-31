#!/usr/bin/env python3
"""
Automated verification gate for neko-japanese-n3.
Checks:
  1. JS syntax across all js/*.js and data/**/*.js files
  2. Strict Track A decodable-kana purity (zero unlearned Hiragana in decodableWords & L13 storybook)
  3. Asset integrity (all cover images, story scene images, storybook images, extras images, and all 104 audio MP3s exist)
  4. Quiz & lesson structural sanity (3 scenes/lesson, >=5 quiz questions, valid answer indices)
  5. Offline CSS utility coverage (100% of Tailwind utility classes used in index.html & js/*.js exist in css/utilities.css + css/styles.css)
  6. Zero literal '**' markdown asterisks leaked inside data/**/*.js text fields
"""
import argparse
import glob
import json
import os
import subprocess
import sys

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_utilities_css import check_existing_css  # noqa: E402


def check_js_syntax():
    files = sorted(
        glob.glob(os.path.join(REPO_ROOT, "js", "*.js"))
        + glob.glob(os.path.join(REPO_ROOT, "data", "*.js"))
        + glob.glob(os.path.join(REPO_ROOT, "data", "lessons", "*.js"))
    )
    errors = []
    for f in files:
        res = subprocess.run(["node", "--check", f], capture_output=True, text=True)
        if res.returncode != 0:
            errors.append(f"JS syntax error in {os.path.relpath(f, REPO_ROOT)}: {res.stderr.strip()}")
    return len(files), errors


def check_raw_markdown():
    errors = []
    data_files = sorted(
        glob.glob(os.path.join(REPO_ROOT, "data", "*.js"))
        + glob.glob(os.path.join(REPO_ROOT, "data", "lessons", "*.js"))
    )
    for f in data_files:
        for lineno, line in enumerate(open(f, encoding="utf-8"), 1):
            stripped = line.lstrip()
            if stripped.startswith(("*", "/*", "//")):
                continue
            if "**" in line:
                errors.append(
                    f"Raw markdown '**' found in {os.path.relpath(f, REPO_ROOT)}:{lineno} — use <b> or 「」 instead"
                )
    return errors


def load_data_via_node():
    node_code = r"""
    const fs = require('fs');
    const path = require('path');
    const vm = require('vm');
    const root = process.argv[1];
    const sandbox = { window: {} };
    sandbox.window = sandbox;
    const files = [
      'data/kana-strokes.js',
      'data/kana-master.js',
      'data/stages.js',
      ...(fs.existsSync(path.join(root, 'data/extras.js')) ? ['data/extras.js'] : []),
      ...fs.readdirSync(path.join(root, 'data/lessons'))
           .filter(f => f.endsWith('.js'))
           .sort()
           .map(f => path.join('data/lessons', f))
    ];
    for (const rel of files) {
      vm.runInNewContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
    }
    const km = sandbox.KANA_MASTER;
    const lessons = (sandbox.NEKO_LESSONS || []).sort((a, b) => a.id - b.id);
    const cumulative = {};
    for (const l of lessons) {
      cumulative[l.id] = Array.from(km.getCumulativeKanaUpTo(l.id));
    }
    const extrasImgs = [];
    if (sandbox.NEKO_EXTRAS) {
      const scan = obj => {
        if (!obj || typeof obj !== 'object') return;
        if (Array.isArray(obj)) return obj.forEach(scan);
        for (const [k, v] of Object.entries(obj)) {
          if (typeof v === 'string' && /^assets\/.+\.(jpg|jpeg|png|webp|svg)$/i.test(v)) extrasImgs.push(v);
          else scan(v);
        }
      };
      scan(sandbox.NEKO_EXTRAS);
    }
    console.log(JSON.stringify({
      seionCount: km.seion.length,
      dakutenCount: km.dakuten.length,
      yoonCount: km.yoon.length,
      audioFiles: Object.values(km.map).map(k => k.audio).filter(Boolean),
      strokeChars: Object.keys(sandbox.KANA_STROKES || {}),
      extrasImgs: Array.from(new Set(extrasImgs)),
      lessons,
      cumulative
    }));
    """
    res = subprocess.run(["node", "-e", node_code, REPO_ROOT], capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Failed loading lesson data in Node: {res.stderr}")
    return json.loads(res.stdout)


def is_hiragana(ch):
    code = ord(ch)
    return 0x3041 <= code <= 0x3096


def verify_all():
    errors = []
    warnings = []
    js_count, syntax_errs = check_js_syntax()
    errors.extend(syntax_errs)

    # Offline CSS coverage gate
    css_total, css_missing = check_existing_css()
    if css_missing:
        errors.append(
            f"Missing {len(css_missing)} offline CSS utility class(es) in css/utilities.css: {css_missing}. "
            f"Run `python3 scripts/build_utilities_css.py` to rebuild."
        )

    # Raw markdown check
    errors.extend(check_raw_markdown())

    if syntax_errs:
        return {"ok": False, "errors": errors, "warnings": warnings, "stats": {}}

    data = load_data_via_node()
    lessons = data["lessons"]
    cumulative = {int(k): set(v) for k, v in data["cumulative"].items()}

    # 1. Verify all 104 audio MP3s exist
    unique_audio = sorted(set(data["audioFiles"]))
    missing_audio = []
    for a in unique_audio:
        p = os.path.join(REPO_ROOT, "assets", "audio", f"{a}.mp3")
        if not os.path.isfile(p) or os.path.getsize(p) < 500:
            missing_audio.append(f"assets/audio/{a}.mp3")
    if missing_audio:
        errors.append(f"Missing or empty audio MP3s ({len(missing_audio)}): {missing_audio[:8]}")

    # 2. Verify common & extras assets exist
    for rel in ["assets/common/veranda.jpg", "assets/common/avatar.jpg"] + data.get("extrasImgs", []):
        if not os.path.isfile(os.path.join(REPO_ROOT, rel)):
            errors.append(f"Missing asset: {rel}")

    # 3. Verify each lesson
    total_words = 0
    total_scenes = 0
    total_quizzes = 0
    lesson_summaries = []

    for lesson in lessons:
        lid = lesson["id"]
        code = lesson["code"]
        allowed = cumulative.get(lid, set())

        cover = lesson.get("coverImg", "")
        if not cover or not os.path.isfile(os.path.join(REPO_ROOT, cover)):
            errors.append(f"[{code}] Missing coverImg: {cover}")

        words = lesson.get("decodableWords", [])
        total_words += len(words)
        if len(words) < 5:
            warnings.append(f"[{code}] Only {len(words)} decodableWords (recommended >= 5)")
        for w in words:
            jp = w.get("jp", "")
            unlearned = [ch for ch in jp if is_hiragana(ch) and ch not in allowed]
            if unlearned:
                errors.append(
                    f"[{code}] Track A decodable word '{jp}' contains unlearned Hiragana: {unlearned}"
                )

        lab = lesson.get("specialLab") or {}
        if lab.get("kind") == "storybook":
            for pg in lab.get("pages", []):
                img = pg.get("img", "")
                if not os.path.isfile(os.path.join(REPO_ROOT, img)):
                    errors.append(f"[{code}] Missing storybook page image: {img}")
                unlearned = [ch for ch in pg.get("jp", "") if is_hiragana(ch) and ch not in allowed]
                if unlearned:
                    errors.append(f"[{code}] Storybook page {pg.get('page')} has unlearned Hiragana: {unlearned}")

        scenes = lesson.get("storyScenes", [])
        total_scenes += len(scenes)
        if len(scenes) < 3:
            errors.append(f"[{code}] Expected 3 storyScenes, found {len(scenes)}")
        for s_idx, sc in enumerate(scenes):
            img = sc.get("img", "")
            if not img or not os.path.isfile(os.path.join(REPO_ROOT, img)):
                errors.append(f"[{code}] Scene {s_idx + 1} missing image: {img}")
            choices = sc.get("choices", [])
            cidx = sc.get("correctIdx", -1)
            if not (0 <= cidx < len(choices)):
                errors.append(f"[{code}] Scene {s_idx + 1} invalid correctIdx {cidx}")

        quiz = lesson.get("quiz", [])
        total_quizzes += len(quiz)
        if len(quiz) < 5:
            errors.append(f"[{code}] Expected >= 5 quiz questions, found {len(quiz)}")
        for q_idx, q in enumerate(quiz):
            opts = q.get("options", [])
            ans = q.get("answer", -1)
            if not (0 <= ans < len(opts)):
                errors.append(f"[{code}] Quiz Q{q_idx + 1} invalid answer index {ans}")

        lesson_summaries.append({
            "code": code,
            "title": lesson["title"],
            "words": len(words),
            "scenes": len(scenes),
            "quiz": len(quiz)
        })

    stats = {
        "js_files": js_count,
        "css_classes": css_total,
        "css_missing": len(css_missing),
        "lessons": len(lessons),
        "seion": data["seionCount"],
        "dakuten": data["dakutenCount"],
        "yoon": data["yoonCount"],
        "audio_mp3s": len(unique_audio) - len(missing_audio),
        "stroke_chars": len(data["strokeChars"]),
        "extras_imgs": len(data.get("extrasImgs", [])),
        "decodable_words": total_words,
        "story_scenes": total_scenes,
        "quiz_questions": total_quizzes,
        "lesson_summaries": lesson_summaries
    }
    return {"ok": len(errors) == 0, "errors": errors, "warnings": warnings, "stats": stats}


def format_markdown(result):
    st = result["stats"]
    lines = []
    icon = "✅" if result["ok"] else "❌"
    lines.append(f"## {icon} 貓咪日文小屋 自動品質檢核報告")
    lines.append("")
    if st:
        lines.append("| 檢核項目 | 數值／結果 |")
        lines.append("| :--- | :--- |")
        lines.append(f"| JS 語法檢核 | {st['js_files']} 支檔案全數通過 |")
        css_status = f"{st['css_classes']} 個離線樣式 class 全數覆蓋" if st["css_missing"] == 0 else f"❌ 缺少 {st['css_missing']} 個 class"
        lines.append(f"| 離線 CSS 覆蓋率 | {css_status} |")
        lines.append(f"| 已完成平假名課次 | {st['lessons']} 課（L01–L{st['lessons']:02d}） |")
        lines.append(f"| 平假名單音 MP3 | {st['audio_mp3s']} / 104 檔完整 |")
        lines.append(f"| AnimCJK 標準筆順 | {st['stroke_chars']} 字完整 |")
        lines.append(f"| Track A 純已學拼讀單字 | {st['decodable_words']} 筆（100% 零未學假名混入） |")
        lines.append(f"| Track B 水彩分鏡劇場 | {st['story_scenes']} 幕插畫全數存在（＋番外篇 {st['extras_imgs']} 張） |")
        lines.append(f"| 通關測驗題庫 | {st['quiz_questions']} 題 |")
        lines.append("")
    if result["errors"]:
        lines.append("### ❌ 發現錯誤")
        for e in result["errors"]:
            lines.append(f"- {e}")
    if result["warnings"]:
        lines.append("### ⚠️ 提醒")
        for w in result["warnings"]:
            lines.append(f"- {w}")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--markdown", action="store_true", help="Output Markdown summary")
    args = parser.parse_args()

    result = verify_all()
    if args.markdown:
        print(format_markdown(result))
    else:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    sys.exit(0 if result["ok"] else 1)


if __name__ == "__main__":
    main()
