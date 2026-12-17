#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
