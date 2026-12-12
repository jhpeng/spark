"""Serve the bilingual radiator design on loopback. Never writes to dist/."""

from argparse import ArgumentParser
from functools import partial
from html import escape
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory

from build import render_template
from scenes import WEB, preview_data, read


def as_script(data):
    return json.dumps(data, ensure_ascii=False).replace("<", r"\u003c")


def render_preview(lang, version, scene):
    ui = read(WEB / "i18n" / f"{lang}.json")
    labels = ui["scene"]
    scale = ui["visual"]["scale_schematic"]
    caption = scene["caption"]
    # The scale disclosure has its own slot, even if the author repeats it in the caption.
    if caption.rstrip(".。").endswith(scale):
        caption = caption.rstrip(".。")[:-len(scale)].rstrip()
    views = "".join(
        f'<button type="button" data-view="{i}">{escape(view["label"])}</button>'
        for i, view in enumerate(scene["views"])
    )
    notes = "".join(
        f'<li><button type="button" data-note="{i}" disabled>'
        f'<span class="scene-number">{i+1}</span><span><strong>{escape(note["label"])}</strong>'
        f'<span>{escape(note.get("note", ""))}</span></span></button></li>'
        for i, note in enumerate(scene["annotations"])
    )
    base = f"./vendor/three/{version}/"
    imports = {"three": base + "three.module.min.js", "three/addons/": base + "addons/"}
    return render_template("preview-scene.html", {
        "lang": lang, "other": "zh-tw.html" if lang == "en" else "index.html",
        "switch": escape(ui["site"]["switch_language"]), "brand": escape(ui["site"]["name"]),
        "theme": escape(ui["site"]["theme_toggle"]), "map": as_script({"imports": imports}),
        "title": escape(scene["title"]), "scale": escape(scale), "caption": escape(caption),
        "view_buttons": views, "notes": notes, "payload": as_script(scene),
        "zoom_in": escape(ui["forecast"]["zoom_in"]), "zoom_out": escape(ui["forecast"]["zoom_out"]),
        **{key: escape(value) for key, value in labels.items()},
    })


def generate(directory):
    version, scenes = preview_data()
    for file in ("tokens.css", "styles/base.css", "styles/scene.css"):
        dest = directory / file
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(WEB / file, dest)
    for path in ("js/three", f"vendor/three/{version}"):
        shutil.copytree(WEB / path, directory / path)
    for lang, scene in scenes.items():
        page = directory / ("index.html" if lang == "en" else "zh-tw.html")
        page.write_text(render_preview(lang, version, scene), encoding="utf-8")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8002)
    args = parser.parse_args()
    with TemporaryDirectory() as directory:
        generate(Path(directory))
        handler = partial(SimpleHTTPRequestHandler, directory=directory)
        with ThreadingHTTPServer(("127.0.0.1", args.port), handler) as server:
            print(f"Preview at http://127.0.0.1:{server.server_port}/", flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
