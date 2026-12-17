import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
