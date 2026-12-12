"""Forecast inspector regression tests. Run with python3 -m unittest discover -s web."""
import json
import re
import unittest

import build


# Small forks in the two forecast template formats.
EN = """### 2031 — A landing

- **Inherited path**: `index`
- **Question**: Does it land?
- **Deadline**: `2031-12-31` · **Evidence cutoff**: `2026-11-23`

| Outcome ID | Outcome | Cond. prob. | Path prob. | Confidence | Resolution | Lifecycle |
|---|---|---:|---:|---|---|---|
| `land` | Landing | 65% | 65% | `low` | `pending` | `active` |
| `miss` | No landing | 35% | 35% | `low` | `pending` | `active` |

"""
TW = """### 2031 — 著陸

- **前置路徑**：`index`
- **問題**：能否著陸？
- **期限**：`2031-12-31` · **證據截點**：`2026-11-23`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `land` | 著陸 | 65% | 65% | `low` | `pending` | `active` |
| `miss` | 未著陸 | 35% | 35% | `low` | `pending` | `active` |

"""


class ForkDetailsTests(unittest.TestCase):
    def assert_empty(self, node):
        self.assertEqual(node["shared_rationale"], [])
        self.assertIsNone(node["shared_reference"])
        self.assertEqual(node["rationale"], "")
        self.assertEqual(node["signals"], "")

    def test_direct_and_nested_bullets(self):
        for sep in ":：.。":
            for md, heading, pct, reason, signal, check in [
                (EN, "Rationale & scenarios", " (65%)", "On time.", "Validation & revision signals", "Check logs."),
                (TW, "推論與情境", "（65%）", "如期。", "驗證與修訂訊號", "查核紀錄。"),
            ]:
                for nested in (False, True):
                    with self.subTest(sep=sep, heading=heading, nested=nested):
                        prefix = f"- **{heading}**{sep}\n  " if nested else ""
                        nodes = build._parse_fork_details(
                            md + f"{prefix}- **`land`{pct}**{sep} {reason}\n"
                            f"- **{signal}**{sep}{check}"
                        )
                        self.assertEqual(nodes["land"]["rationale"], reason)
                        self.assertEqual(nodes["miss"]["rationale"], "")
                        for node in nodes.values():
                            self.assertEqual(node["signals"], check)
                            self.assertEqual(node["shared_rationale"], [])

    def test_mixed_details(self):
        nodes = build._parse_fork_details(EN + """Shared **observations**
from [records](../wiki/tech/data.md).

Check again in 2030. See [logs](#logs).

- **`miss`**: Slip.
- **`land`**: Good [weather](#weather).
  Enough fuel.

## Logs
""")
        for node in nodes.values():
            self.assertEqual(node["shared_rationale"], [
                "Shared observations from records.", "Check again in 2030. See logs."
            ])
            self.assertEqual(node["signals"], "")
            self.assertIsNone(node["shared_reference"])
        self.assertEqual(nodes["land"]["rationale"], "Good weather. Enough fuel.")
        self.assertEqual(nodes["miss"]["rationale"], "Slip.")

    def test_approximation_marks_in_explanations(self):
        for md, delay in [(EN, "~2 years"), (EN, "~2.56 seconds"), (TW, "~2.56 秒")]:
            with self.subTest(delay=delay):
                nodes = build._parse_fork_details(md + f"- **`land`**: {delay}")
                self.assertEqual(nodes["land"]["rationale"], delay)

    def test_forks_are_local_to_one_table_and_heading(self):
        earlier = EN.replace("`land`", "`earlier`").replace("`miss`", "`other`")
        current = EN.replace("| Outcome ID", "- **`miss`**: Before.\n\n| Outcome ID")
        nodes = build._parse_fork_details(earlier + "- **`earlier`**: First.\n" + current + """
- **`unknown`**: Ignore.
- **`earlier`**: Wrong fork.
- **Question**: Late metadata.

| Evidence | Date | Notes | Other | Status | Value |
|---|---|---|---|---|---|
| `extra` | X | Y | Z | W | V |

- **`miss`**: After another table.
- **Validation & revision signals**: Ignore.
""")
        self.assertEqual(set(nodes), {"land", "miss", "earlier", "other"})
        self.assertEqual(nodes["earlier"]["rationale"], "First.")
        self.assertEqual(nodes["land"]["fork_anchor"], "2031-a-landing-2")
        self.assertEqual(nodes["land"]["question"], "Does it land?")
        self.assert_empty(nodes["land"])
        self.assert_empty(nodes["miss"])

    def test_bare_table_and_section_boundaries(self):
        for heading in ("", "## Medium term", "### Other evidence", "#### Notes", "## Revision history"):
            with self.subTest(heading=heading):
                tail = f"{heading}\nOutside.\n- **`land`**: Later." if heading else ""
                for node in build._parse_fork_details(EN + tail).values():
                    self.assert_empty(node)

    def test_only_one_standalone_link_to_a_rendered_heading(self):
        for text in [
            "[Bad](#missing)", "[Elsewhere](other.md#logs)", "[Remote](https://example.org)",
            "[Unsafe](javascript:alert)", "[No heading](#title)", "[Code](#example)", "[Empty]()", "[](#logs)",
            "[One](#logs)\n\n[Two](#logs)",
        ]:
            with self.subTest(text=text):
                md = "# Title\n```\n## Example\n```\n## Logs\n" + EN + text
                for node in build._parse_fork_details(md).values():
                    self.assert_empty(node)

    def test_bilingual_payload_and_static_link(self):
        for lang, md, label, href, question in [
            ("en", EN, "Assessing Earth return", "#assessing-earth-return", "Does it land?"),
            ("zh-tw", TW, "返航機率的共同依據", "#返航機率的共同依據", "能否著陸？"),
        ]:
            with self.subTest(lang=lang):
                page, tree, labels = self.render(lang, md + f"[{label}]({href})\n\n## {label}")
                self.assertIn(f'<a href="{href}">{label}</a>', page)
                root, land, miss = tree["nodes"]
                self.assert_empty(root)
                self.assertEqual(tree["leaf_sum"], 100)
                self.assertEqual([land["id"], miss["id"]], ["land", "miss"])
                for node in land, miss:
                    self.assertEqual(node["shared_reference"], {"label": label, "href": href})
                    self.assertEqual(node["shared_rationale"], [])
                    self.assertEqual(node["question"], question)
                    self.assertEqual(node["deadline"], "2031-12-31")
                for key in ("shared_rationale_label", "rationale_label", "signals_label", "jump_to_fork", "branch_hint"):
                    self.assertEqual(tree["labels"][key], labels[key])

    def test_public_text_and_json_escaping(self):
        page, tree, _ = self.render("en", EN + """One observation. See [private](../sessions/demo.md).

- **`land`**: Text with </script> in it.
- **Validation & revision signals**: Read [logs](#logs).

## Logs""")
        self.assertNotIn("private", page)
        self.assertNotIn("sessions/", page)
        self.assertIn(r"<\/script>", page)
        self.assertIn('<a href="#logs">logs</a>', page)
        _, land, miss = tree["nodes"]
        for node in land, miss:
            self.assertEqual(node["shared_rationale"], ["One observation."])
            self.assertEqual(node["signals"], "Read logs.")
        self.assertEqual(land["rationale"], "Text with </script> in it.")
        self.assertEqual(miss["rationale"], "")

    def render(self, lang, fork):
        i18n = json.loads((build.I18N_DIR / f"{lang}.json").read_text(encoding="utf-8"))
        overview = """```text
2026 baseline (index)
├── 2031 · Landing: land (65% | path 65%) [pending] *
└── 2031 · No landing: miss (35% | path 35%) [pending] *
```
"""
        if lang == "zh-tw":
            overview = overview.replace("path", "路徑").replace(":", "：")
        folder = "forecasts" if lang == "en" else "forecasts-tw"
        src = f"{folder}/sample.md"
        md = build.strip_session_references(overview + fork, src)
        doc = build.DocPage(src, f"{folder}/sample.html", lang, "forecast-tree", "forecasts", "", "Topic", {}, md)
        page, *_ = build.render_markdown(md, doc, {}, i18n)
        data = re.search(r'class="sp-forecast-data">(.*?)</script>', page, re.S)
        return page, json.loads(data[1]), i18n["forecast"]
