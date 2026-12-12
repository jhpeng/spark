"""Run with python3 -m unittest discover -s web."""
import json
import shutil
import tempfile
import unittest
from pathlib import Path

import build
import preview_scene
import scenes


class RadiatorPreviewTests(unittest.TestCase):
    def setUp(self):
        self.spec = scenes.read(scenes.WEB / "fixtures/radiator.en.json")
        self.meta = scenes.check_model(scenes.MODELS / "spacecraft-radiator.js")
        self.params = self.spec["params"]

    def compile(self):
        return scenes.compile_scene(self.spec, {self.meta["id"]: self.meta}, "radiator.en.json")

    def test_fallback_is_static_in_both_editions(self):
        version, editions = scenes.preview_data()
        for lang, scene in editions.items():
            page = preview_scene.render_preview(lang, version, scene)
            self.assertNotIn("{{", page)
            static = page.split('<script type="application/json"')[0]
            self.assertIn(scene["title"], static)
            self.assertIn(scene["caption"].split("?" if lang == "en" else "？")[0], static)
            for note in scene["annotations"]:
                self.assertIn(note["note"], static)
            self.assertIn('class="sp-visual-controls" hidden', static)
            self.assertLess(page.index('type="importmap"'), page.index('type="module"'))

    def test_user_text_is_escaped_in_html_and_json(self):
        self.spec["title"] = "</script><script>oops</script>"
        page = preview_scene.render_preview("en", "r180", self.compile()[0])
        self.assertNotIn(self.spec["title"], page)
        self.assertIn("&lt;script&gt;oops", page)
        self.assertIn(r"\u003cscript>oops", page)

    def test_annotations_must_match_metadata(self):
        self.params["annotations"][0]["anchor"] = "unregistered"
        with self.assertRaisesRegex(ValueError, r"radiator.en.json \(radiator-orientation\).*annotations\[0\].anchor"):
            self.compile()

    def test_authored_views_and_order_matter_across_languages(self):
        key = self.compile()[1]
        self.params["views"][0]["label"] = "全貌"
        self.assertEqual(key, self.compile()[1])
        self.params["views"].reverse()
        self.assertNotEqual(key, self.compile()[1])
        self.params["views"].reverse()
        self.params["annotations"].reverse()
        self.assertNotEqual(key, self.compile()[1])

    def test_invalid_preview_input(self):
        for name, value in (("model", "../stage"), ("model_params", {"height": False}),
                            ("views", [{}]), ("views", [{"label": "X", "camera": "bogus"}] * 2),
                            ("annotations", self.params["annotations"] * 5)):
            with self.subTest(field=name), self.assertRaisesRegex(ValueError, "params"):
                self.spec["params"] = {**self.params, name: value}
                self.compile()

    def test_model_restrictions_and_vendor_integrity(self):
        with tempfile.TemporaryDirectory() as directory:
            base = Path(directory)
            model = base / "bad.js"
            for line in ('import "three";', "new THREE.MeshBasicMaterial()", "window.alert()"):
                model.write_text('import { kit } from "../kit.js";\n' + line)
                with self.assertRaisesRegex(ValueError, "only import kit|forbidden model"):
                    scenes.check_model(model)
            vendor = base / "three"
            shutil.copytree(scenes.VENDOR, vendor)
            version = scenes.check_vendor(vendor)
            (vendor / version / "three.core.min.js").write_text("changed")
            with self.assertRaisesRegex(ValueError, "SHA-256"):
                scenes.check_vendor(vendor)

    def test_public_build_still_rejects_scenes(self):
        with self.assertRaisesRegex(ValueError, "Unapproved"):
            build.render_spark_visual_block(json.dumps(self.spec), "article.md", {})


if __name__ == "__main__":
    unittest.main()
