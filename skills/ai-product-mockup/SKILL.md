---
name: ai-product-mockup
description: "Create photorealistic 3D/studio product mockups for apparel, tech, cosmetics, and print. / Tạo phối cảnh mockup sản phẩm chân thực trên bao bì, áo thun, thiết bị và ấn phẩm."
metadata:
  title: "AI Product Mockup"
  group: "Global Bilingual"
  target_users: "Brand Designers, Sellers / Thiết kế thương hiệu, Chủ shop"
  menu_categories:
    - "Design"
    - "E-commerce"
  version: "1.0.0"
---

# AI Product Mockup

**EN:** This skill guides photorealistic product mockup generation and compositing for apparel, cosmetics, tech devices, and print goods - covering surface warping, specular highlights, contact shadows, and scene direction.
**VI:** Kỹ năng này hướng dẫn tạo phối cảnh mockup sản phẩm chân thực cho thời trang, mỹ phẩm, thiết bị công nghệ và ấn phẩm in ấn - tối ưu độ cong bề mặt, phản chiếu ánh sáng, bóng tiếp xúc và bối cảnh chụp.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **EN:** Activate when a user has a flat logo, label, or artwork and wants to place it onto a realistic t-shirt, bottle, box, phone screen, or tote bag.
- **EN:** Activate when an e-commerce seller wants to transform a plain product cutout into a studio hero shot or lifestyle scene.
- **VI:** Kích hoạt khi người dùng có file thiết kế phẳng (logo, nhãn chai, hình in) và muốn ghép lên áo thun, chai mỹ phẩm, hộp giấy, màn hình thiết bị hoặc túi vải.
- **VI:** Kích hoạt khi chủ shop muốn đưa ảnh sản phẩm tách nền vào bối cảnh studio hoặc lifestyle tự nhiên để chạy quảng cáo.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer these inputs before generating the mockup blueprint:

1. **Product Category & Material (Ngành hàng & chất liệu bề mặt):**
   - Apparel (cotton, linen, fleece), Cosmetics (frosted glass, matte plastic, metallic cap), Tech (OLED glass, anodized aluminum), or Print (textured paper, cardboard).
   - *Smart Default:* Matte ceramic/glass bottle or heavyweight cotton apparel.
2. **Design Asset & Placement (File thiết kế & vị trí đặt):**
   - Flat PNG/SVG logo, full-wrap label, or UI screen; placement zone (center chest, front label, full bleed).
   - *Smart Default:* Centered front placement with 15-20% margin from edges.
3. **Scene Style (Phong cách bối cảnh):**
   - **Clean Studio:** Solid/gradient cyclorama, podiums, hard or soft architectural shadows (best for marketplaces).
   - **Lifestyle Scene:** Natural environment with human hands, bathroom counter, desk setup, or cafe table (best for social ads).
   - *Smart Default:* Clean minimalist studio podium with soft directional daylight.
4. **Workflow Mode (Phương thức thực hiện):**
   - AI Scene Generation (Flux/Midjourney/Photoshop GenFill around real product) vs. AI Texture/Garment Try-On vs. 2D Smart-Object + AI Lighting blend.
   - *Smart Default:* Protect exact product/logo pixels via mask or ControlNet, and generate only the surrounding scene or lighting.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Step 1: Surface Warping & Label Placement Specs (Độ cong bề mặt & định vị nhãn)
- Flat logos pasted onto curved bottles, mugs, or folded fabric look fake without **cylindrical/mesh warping**.
- Specify exact placement rules:
  - *Apparel:* Follow chest/shoulder drape, apply slight displacement map from fabric folds, and set blend mode (`Multiply` for light fabric, `Screen`/opacity-tuned ink for dark fabric).
  - *Bottles/Cans:* Wrap label along cylinder curvature; keep logo width within the front 40-50% arc so edges do not distort unnaturally.
  - *Tech Screens:* Match 4-corner perspective exactly and add subtle anti-glare reflection over the UI.

### Step 2: Material Specular Highlights & Texture Interaction (Phản chiếu & chất liệu)
- Real surfaces interact with light:
  - **Glass/Glossy Plastic:** Preserve bright vertical specular highlights *over* the label area so the print looks adhered to the surface.
  - **Matte Paper/Cotton:** Let micro-grain or weave show through the ink at 88-95% opacity rather than solid 100% digital flat color.
  - **Metallic Foil:** Specify anisotropic sheen and sharp contrast reflections for gold/silver stamping.

### Step 3: Contact Shadows & Lighting Direction (Bóng tiếp xúc & hướng sáng)
- Every grounded product needs **two shadow layers**:
  1. **Ambient Occlusion / Contact Shadow:** Tight, dark, soft-edged shadow directly where the base touches the surface (prevents the "floating cutout" look).
  2. **Cast Shadow:** Longer directional shadow matching the key light angle (e.g., 45-degree upper-left daylight) and softness (hard shadow for harsh sun, diffused for softbox).
- Match color bounce: if the product sits on a warm wood or terracotta podium, add subtle warm bounce light on the lower edges of the product.

### Step 4: Scene Composition & Camera Specs (Bố cục & thông số máy ảnh)
- Use realistic commercial lens cues: `85mm macro/portrait lens, f/4 to f/5.6` for crisp product edges with gentle background falloff, avoiding wide-angle distortion.
- Keep props secondary (1-2 complementary props max, such as water droplets, botanical leaf, or stone slab) so the SKU remains the unmistakable focal point.

### Protecting Brand Integrity in Generative Mockups (Bảo vệ nhận diện thương hiệu)
- **Lock Original Pixels:** Never let a text-to-image model regenerate your brand logo or ingredient label from scratch; use an inverted mask, `ControlNet Inpaint/Canny`, or composite the original sharp vector label back in post.
- **Color Accuracy:** Check that hero packaging or fabric colors match official brand hex/Pantone values after AI relighting (use a `Hue/Saturation` or `Color` adjustment layer if warm scene lighting shifts whites too yellow).
- **Scale Realism:** Verify real-world proportions against props (e.g., a 30ml serum bottle should not look the size of a 1L pitcher next to a hand or coffee cup).
- **Multi-Angle SKU Consistency:** When generating a 3-shot e-commerce carousel (front hero, 45-degree angle, lifestyle in-hand), reuse the exact same lighting color temperature and background palette across all prompts.
- **Marketplace Compliance:** Keep clean studio hero mockups on pure white (`#FFFFFF`) or light neutral podiums without distracting badges if targeting Amazon/Shopee main-image rules.
- **Shadow Opacity Tuning:** Keep cast shadows between `20-35%` opacity in studio scenes so the product feels grounded without looking muddy on mobile screens.
- **Export Sizing:** Deliver `2000 x 2000 px` (`1:1`) for marketplaces and `1080 x 1350 px` (`4:5`) for social feed ads.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver a production-ready mockup specification:
1. **Mockup Setup & Placement (Thông số đặt mẫu & độ cong):** Product angle, label/logo dimensions, warp/blend instructions.
2. **Lighting & Material Spec (Ánh sáng & chất liệu):** Key/fill light direction, specular highlight treatment, and contact shadow rules.
3. **Ready-to-Use Scene Prompt (Prompt tạo bối cảnh):** Detailed studio or lifestyle prompt + negative prompt to protect product geometry.
4. **Realism QA Checks (Kiểm tra độ chân thực):** Checklist covering edge haloing, perspective alignment, and brand-color accuracy.

### Material & Surface Cheat Sheet (Bảng xử lý nhanh theo chất liệu)
- **Cotton / Linen Apparel:** Use `Displacement Map` from fabric folds + `Multiply` (light cloth) or `90-94%` ink opacity so weave shows through.
- **Glass / Glossy Bottles:** Cylindrical warp + preserve vertical specular reflection over the label at `20-30% Screen` blend.
- **Matte Paper / Kraft Box:** Subtle paper grain overlay + soft ambient occlusion in box creases; avoid harsh plastic shine.
- **Tech Screens (Phone/Laptop):** Exact 4-corner perspective transform + `10-15%` diagonal glass glare reflection layer.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify all points before finalizing:
- [ ] Logo/label follows surface curvature or fabric drape rather than sitting flat.
- [ ] Both tight contact shadow and directional cast shadow are specified.
- [ ] Specular highlights or fabric grain interact naturally with the applied artwork.
- [ ] Brand colors and typography are protected from AI distortion (masked/locked when using generative tools).
- [ ] Studio and lifestyle templates match [references/templates.md](./references/templates.md).
- [ ] Camera focal length (50-85mm) and secondary prop limits (max 1-2 props) keep the SKU as the clear hero.
