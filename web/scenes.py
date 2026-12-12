"""Checks shared by the private 3D preview and web/check.py."""

import hashlib
import json
import re
from pathlib import Path

WEB = Path(__file__).resolve().parent
MODELS = WEB / "js/three/models"
VENDOR = WEB / "vendor/three"
FILES = {"LICENSE", "three.module.min.js", "three.core.min.js", "addons/controls/OrbitControls.js"}
ID = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
FORBIDDEN = re.compile(
    r"\bnew\s+(?:THREE\.)?(?:Mesh|InstancedMesh)\s*\(|(?:Material|Light|Camera|Scene|Color)\s*\("
    r"|\b(?:WebGLRenderer|document|window|localStorage|requestAnimationFrame|setTimeout|setInterval)\b"
    r"|\b(?:fetch|import|rgba?|hsla?)\s*\(|0x[0-9a-fA-F]+|#[0-9a-fA-F]{3,8}\b"
)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def check_vendor(directory=VENDOR):
    manifest = read(directory / "manifest.json")
    if not isinstance(manifest, dict) or not isinstance(manifest.get("files"), dict):
        raise ValueError("Invalid three.js manifest")
    version = manifest.get("version")
    if not isinstance(version, str) or not re.fullmatch(r"r[0-9]+", version):
        raise ValueError("Invalid three.js version")
    base = directory / version
    files = {p.relative_to(base).as_posix() for p in base.rglob("*") if p.is_file()}
    if files != FILES or set(manifest.get("files", {})) != files:
        raise ValueError(f"{base}: incomplete or unexpected three.js files")
    for path, expected in manifest["files"].items():
        actual = hashlib.sha256((base / path).read_bytes()).hexdigest()
        if expected != "sha256-" + actual:
            raise ValueError(f"{base / path}: SHA-256 mismatch")
    return version


def check_model(path):
    source = path.read_text(encoding="utf-8")
    imports = re.findall(r"\bimport\b", source)
    bad = FORBIDDEN.search(source)
    if len(imports) != 1 or not re.search(
        r"""^import\s*\{\s*kit\s*\}\s*from\s*["']\.\./kit\.js["'];?\s*$""", source, re.M
    ) or re.search(r"\bexport\b[^;]*?\bfrom\s*['\"]", source):
        raise ValueError(f"{path}: models may only import kit from ../kit.js")
    if bad or len(source.splitlines()) >= 500:
        raise ValueError(f"{path}: forbidden model expression {bad[0]!r}" if bad else f"{path}: model too long")
    meta = read(path.with_suffix(".meta.json"))
    if not isinstance(meta, dict):
        raise ValueError(f"{path}: expected a metadata object")
    anchors = meta.get("anchors")
    if (meta.get("id") != path.stem or not ID.fullmatch(path.stem)
            or not isinstance(meta.get("summary"), str) or not meta["summary"].strip()
            or meta.get("environment") != "space" or meta.get("params") != {}
            or not isinstance(anchors, list)
            or not all(isinstance(a, str) and ID.fullmatch(a) for a in anchors)
            or len(set(anchors)) != len(anchors)):
        raise ValueError(f"{path}: invalid metadata for a static space model")
    return meta


def compile_scene(spec, catalog, source):
    """Compile the static, schematic subset exercised by the first preview."""
    scene_id = spec.get("id") if isinstance(spec, dict) else None

    def require(condition, field):
        if not condition:
            raise ValueError(f"{source} ({scene_id}): invalid {field}")

    def words(value):
        return isinstance(value, str) and value.strip()

    require(isinstance(scene_id, str) and ID.fullmatch(scene_id), "id")
    require(spec.get("type") == "scene-3d", "type")
    require(spec.get("scale_mode") == "schematic", "scale_mode")
    for field in ("title", "caption"):
        require(words(spec.get(field)), field)
    require(set(spec) <= {"type", "id", "title", "caption", "scale_mode", "params"}, "scene fields")
    params = spec.get("params")
    require(isinstance(params, dict) and set(params) <= {"model", "annotations", "views"}, "params")
    model = params.get("model")
    require(isinstance(model, str) and model in catalog, "params.model")
    meta = catalog[model]
    views = params.get("views")
    require(isinstance(views, list) and 2 <= len(views) <= 6, "params.views")
    for i, view in enumerate(views):
        key = f"params.views[{i}]"
        require(isinstance(view, dict) and set(view) <= {"label", "camera"}, key)
        require(words(view.get("label")), key + ".label")
        require(view.get("camera") in ("three-quarter", "side", "front", "top"), key + ".camera")
    notes = params.get("annotations", [])
    require(isinstance(notes, list) and len(notes) <= 8, "params.annotations")
    for i, note in enumerate(notes):
        key = f"params.annotations[{i}]"
        require(isinstance(note, dict) and set(note) <= {"anchor", "label", "note"}, key)
        require(note.get("anchor") in meta["anchors"], key + ".anchor")
        require(words(note.get("label")), key + ".label")
        require("note" not in note or words(note["note"]), key + ".note")
    parity = (scene_id, model, [v["camera"] for v in views], [n["anchor"] for n in notes])
    return {"id": scene_id, "title": spec["title"], "caption": spec["caption"],
            "environment": meta["environment"], "views": views, "annotations": notes}, parity


def preview_data():
    version = check_vendor()
    meta = check_model(MODELS / "spacecraft-radiator.js")
    scenes = {}
    reference = None
    for lang in ("en", "zh-tw"):
        fixture = WEB / f"fixtures/radiator.{lang}.json"
        scenes[lang], key = compile_scene(read(fixture), {meta["id"]: meta}, fixture.name)
        if reference and reference != key:
            raise ValueError(f"{fixture.name} ({key[0]}): model, camera or anchor mismatch between languages")
        reference = key
    return version, scenes
