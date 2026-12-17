# AI Product Mockup - Templates & Examples

## 1. English Template: Frosted Glass Cosmetic Serum Bottle (Studio Podium)

### Placement & Surface Spec
- **Product:** 30ml Frosted Amber Glass Dropper Bottle (`[USER_LABEL_PNG]`)
- **Label Warping:** Apply cylindrical warp matching 35mm bottle diameter; keep core typography within central `45%` front arc so edge text stays readable.
- **Blend & Speculars:** Preserve a soft vertical white specular highlight along the left shoulder of the bottle *over* the label layer (`Screen` blend at `25%` opacity) so the label feels printed onto curved glass.
- **Shadow Spec:**
  1. Tight `2-4 px` dark contact shadow directly under the bottle base.
  2. Soft `45-degree` cast shadow extending to the right on the stone podium.

### Scene Generation Prompt (Keep Product Masked/Locked)
```text
Commercial studio product photography of a frosted amber glass serum bottle standing on a light travertine stone podium, soft morning sunlight casting gentle diagonal botanical leaf shadows across a warm cream plaster wall, 85mm macro lens, f/4.5, crisp product edges, subtle warm bounce light on bottle base, minimalist luxury skincare aesthetic
```

### Negative Prompt
```text
floating product, missing shadow, distorted label text, warped cap, harsh neon lighting, cluttered props, low resolution, plastic CGI look
```

---

## 2. Mẫu Tiếng Việt: Mockup Áo Thun Cotton Local Brand (Bối cảnh Lifestyle)

### Thông số ghép hình in & chất liệu vải
- **Sản phẩm:** Áo thun form boxy cotton 250gsm màu kem (`[FILE_HINH_IN_PNG]`)
- **Định vị & độ cong (Warping):**
  - Đặt hình in ở giữa ngực, cách cổ áo `7-9 cm`, chiều ngang hình in khoảng `24-26 cm`.
  - Dùng `Displacement Map` nhẹ theo nếp gấp vải tự nhiên để đường nét hình in lượn theo thân áo.
  - Chuyển chế độ hòa trộn sang `Multiply` (với áo sáng màu) hoặc giảm `Opacity` còn `92%` để thớ vải cotton thấm nhẹ qua lớp mực in, tránh cảm giác dán sticker phẳng lì.

### Thông số ánh sáng & Prompt bối cảnh
- **Ánh sáng:** Ánh sáng tự nhiên ban ngày dịu nhẹ chiếu từ cửa sổ bên trái, giữ độ tương phản vừa phải để không làm cháy chi tiết hình in.
- **Prompt tạo bối cảnh (giữ nguyên vùng áo & hình in bằng Mask):**
```text
Editorial streetwear lookbook photo of a model wearing a heavyweight cream cotton boxy t-shirt, standing near a sunlit concrete wall with soft indoor plants in background, natural fabric drape and cotton weave texture, 50mm lens, f/2.8, soft natural shadows, authentic skin tone, no distortion on chest graphic
```

### Điểm kiểm tra độ chân thực (QA)
- Hình in trên ngực có bị biến dạng chữ khi AI dựng lại bối cảnh không?
- Bóng đổ của nếp gấp áo có đè tự nhiên lên phần mực in không?
- Màu sắc vải áo có giữ đúng mã màu thực tế của sản phẩm đang bán không?

---

## 3. Mockup Lighting & Camera Preset Matrix (Bảng thông số ánh sáng & góc máy)

| Category | Recommended Lens | Key Light Setup | Shadow Treatment |
| :--- | :--- | :--- | :--- |
| Skincare / Glass Bottle | `85mm, f/4.5` | Softbox 45 deg + rim light | Tight `3 px` contact + soft cast |
| Apparel / Tote Bag | `50mm, f/2.8` | Diffused window daylight | Follow fabric drape & folds |
| Tech / Phone / Laptop | `70mm, f/4.0` | Overhead soft strip light | Crisp desk contact shadow |
| Print / Packaging Box | `85mm, f/5.6` | Studio key + warm bounce card | Clean architectural shadow |

## 4. Quick Blend Mode Guide (Chế độ hòa trộn nhanh)
- **Light Fabric / White Paper:** `Multiply` at `90-95%` opacity.
- **Dark Fabric / Black Box:** `Normal` or `Screen` at `88-93%` opacity with subtle texture mask.
- **Glass / Glossy Plastic:** Keep label `Normal` (`100%`) and overlay a `25% Screen` specular highlight strip above it.
