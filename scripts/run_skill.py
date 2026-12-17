#!/usr/bin/env python3
"""Python CLI runner for ai-product-mockup."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "slug": "ai-product-mockup",
  "title": "AI Product Mockup - Create photorealistic 3D/studio product mockups for apparel, tech, cosmetics, and print | Tạo phối cảnh mockup sản phẩm chân thực trên bao bì, áo thun, thiết bị và ấn phẩm",
  "description": "Create photorealistic 3D/studio product mockups for apparel, tech, cosmetics, and print. Tạo phối cảnh mockup sản phẩm chân thực trên bao bì, áo thun, thiết bị và ấn phẩm. Target: Brand Designers, Sellers / Thiết kế thương hiệu, Chủ shop.",
  "prompts": [
    "EN: Activate when a user has a flat logo, label, or artwork and wants to place it onto a realistic t-shirt, bottle, box, phone screen, or tote bag",
    "EN: Activate when an e-commerce seller wants to transform a plain product cutout into a studio hero shot or lifestyle scene",
    "VI: Kích hoạt khi người dùng có file thiết kế phẳng (logo, nhãn chai, hình in) và muốn ghép lên áo thun, chai mỹ phẩm, hộp giấy, màn hình thiết bị hoặc túi vải"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}

def build_markdown_brief(payload: Dict[str, Any]) -> str:
    """Generate a structured Markdown brief from validated fields."""
    lines = [f"# {SKILL_SPEC['title']}", "", "## Inputs"]
    for f in SKILL_SPEC["requiredFields"]:
        lines.append(f"- **{f}**: {payload.get(f, '<missing>')}")
    lines.append("")
    lines.append("## Suggested Prompts")
    for p in SKILL_SPEC["prompts"]:
        lines.append(f"- {p}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
