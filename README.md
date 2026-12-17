# AI Product Mockup

> **EN:** Create photorealistic 3D/studio product mockups for apparel, tech, cosmetics, and print | **VI:** Tạo phối cảnh mockup sản phẩm chân thực trên bao bì, áo thun, thiết bị và ấn phẩm
> **Target Users / Đối tượng:** Brand Designers, Sellers / Thiết kế thương hiệu, Chủ shop | **Group:** Global Bilingual | **Categories:** `Design, E-commerce`

Create photorealistic 3D/studio product mockups for apparel, tech, cosmetics, and print. Tạo phối cảnh mockup sản phẩm chân thực trên bao bì, áo thun, thiết bị và ấn phẩm.

---

## When to Use / Khi nào sử dụng

- **EN:** Activate when a user has a flat logo, label, or artwork and wants to place it onto a realistic t-shirt, bottle, box, phone screen, or tote bag.
- **EN:** Activate when an e-commerce seller wants to transform a plain product cutout into a studio hero shot or lifestyle scene.
- **VI:** Kích hoạt khi người dùng có file thiết kế phẳng (logo, nhãn chai, hình in) và muốn ghép lên áo thun, chai mỹ phẩm, hộp giấy, màn hình thiết bị hoặc túi vải.
- **VI:** Kích hoạt khi chủ shop muốn đưa ảnh sản phẩm tách nền vào bối cảnh studio hoặc lifestyle tự nhiên để chạy quảng cáo.

## Workflow / Quy trình thực hiện

1. Surface Warping & Label Placement Specs (Độ cong bề mặt & định vị nhãn)
2. Material Specular Highlights & Texture Interaction (Phản chiếu & chất liệu)
3. Contact Shadows & Lighting Direction (Bóng tiếp xúc & hướng sáng)
4. Scene Composition & Camera Specs (Bố cục & thông số máy ảnh)
5. Protecting Brand Integrity in Generative Mockups (Bảo vệ nhận diện thương hiệu)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-product-mockup/SKILL.md](./skills/ai-product-mockup/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-product-mockup/references/templates.md](./skills/ai-product-mockup/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-product-mockup.git
```

### Antigravity (Plugin)
Copy `ai-product-mockup/` into your plugins directory / Chép thư mục `ai-product-mockup/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-product-mockup\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-product-mockup/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-product-mockup/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-product-mockup/SKILL.md` and bilingual templates in `skills/ai-product-mockup/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"EN: Activate when a user has a flat logo, label, or artwork and wants to place it onto a realistic t-shirt, bottle, box, phone screen, or tote bag"*
- *"EN: Activate when an e-commerce seller wants to transform a plain product cutout into a studio hero shot or lifestyle scene"*
- *"VI: Kích hoạt khi người dùng có file thiết kế phẳng (logo, nhãn chai, hình in) và muốn ghép lên áo thun, chai mỹ phẩm, hộp giấy, màn hình thiết bị hoặc túi vải"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
