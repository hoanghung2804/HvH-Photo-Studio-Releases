// Configure live checkout URLs here (Lemon Squeezy / Paddle / PayOS VietQR).
const CHECKOUT_URLS = {
  pro: "",    // e.g. "https://hvhstudio.lemonsqueezy.com/buy/..."
  studio: "", // e.g. "https://hvhstudio.lemonsqueezy.com/buy/..."
};

const VI_TEXT = {
  nav_features: "Tính năng",
  nav_compare: "So sánh",
  nav_pricing: "Bảng giá",
  nav_download: "Tải về",
  hero_pill: "Windows 10/11 64-bit · 100% Offline · Không tốn credit",
  hero_title: "Chỉnh Ảnh RAW & Chân Dung AI.<br />Mua 1 Lần. Dùng Mãi Mãi.",
  hero_lead: "Không thuê bao hàng tháng, không tính tiền từng tấm ảnh xuất. HvH Photo Studio tích hợp GPU OpenCL, AI Offline DirectML, xóa nhăn quần áo & tóc AI, hậu kỳ hàng loạt và tương thích Lightroom .xmp.",
  hero_cta_dl: "Tải Bản Miễn Phí v4.5.1 (249 MB)",
  hero_cta_buy: "Mua Pro Trọn Đời — 299K Founder",
  hero_meta: "✓ 1.122/1.122 Kiểm thử tự động đạt &nbsp;·&nbsp; ✓ Chạy ngoại tuyến &nbsp;·&nbsp; ✓ Kiểm chứng SHA-256",
  stat_gpu: "Tăng tốc màu GPU OpenCL",
  stat_credits: "Phí credit mỗi ảnh xuất",
  stat_looks: "Bộ lọc màu Film & Studio",
  stat_offline: "Riêng tư & Offline 100%",
  feat_title: "Thiết Kế Cho Nhiếp Ảnh Gia & Studio Thực Chiến",
  feat_sub: "Trọn bộ quy trình từ đọc ảnh RAW đến bàn giao khách hàng — mượt mà trên cả máy tính tầm trung.",
  f1_t: "Pipeline Màu GPU OpenCL",
  f1_d: "Hợp nhất Exposure, WB, Highlights/Shadows, Contrast, Vibrance & Calibration trên GPU với sai lệch ≤ 3.1e-6 float32 và tự fallback CPU.",
  f2_t: "AI Offline DirectML (GPU Thật)",
  f2_d: "Tăng tốc khử nhiễu RAW, tách chủ thể/tóc và xóa vật thể lớn (LaMa inpaint) ngay trên card NVIDIA/AMD/Intel — bảo mật tuyệt đối ảnh khách.",
  f3_t: "Studio Chân Dung: Tóc & Quần Áo AI",
  f3_d: "Studio 6 tab: Khuôn mặt, Trang điểm, Nền, Xóa nhăn quần áo AI (giữ nguyên chữ in & thớ vải), Cơ thể/Liquify và Phục hồi tóc xơ/lỉa chỉa AI.",
  f4_t: "Hậu Kỳ Hàng Loạt, Lọc AI & Tethering",
  f4_d: "Chấm điểm nét/nụ cười/burst, cân màu da Oklab, áp công thức chân dung hàng loạt và chụp nối máy tính trực tiếp.",
  f5_t: "Layer Masking Boolean Nâng Cao",
  f5_d: "Xếp tới 16 lớp chỉnh cục bộ với phép toán Cộng, Hợp, Trừ, Giao; kéo thả sắp xếp lớp và giới hạn Luma / Color / Point Color.",
  f6_t: "Hệ Sinh Thái .xmp, .cube & .hvhpack",
  f6_d: "Nhập/xuất hai chiều Lightroom .xmp, nạp/xuất LUT 3D .cube và đóng gói preset + LUT + công thức chân dung v2.",
  cmp_title: "Vì Sao Studio Chuyển Sang HvH Photo Studio",
  cmp_col_feat: "Tiêu chí",
  cmp_price: "Mô hình giá",
  cmp_hvh_price: "Mua đứt (299K Founder / $19)",
  cmp_lr_price: "Thuê bao ~3 triệu/năm",
  cmp_ev_price: "Trả phí từng ảnh xuất",
  cmp_offline: "Chạy 100% Offline",
  cmp_wrinkle: "Xóa nhăn quần áo & Tóc AI",
  cmp_xmp: "Lightroom .xmp & .cube LUT",
  cmp_gpu: "DirectML GPU + OpenCL",
  price_title: "Bảng Giá Rõ Ràng, Không Phí Ẩn",
  price_sub: "Kích hoạt ngoại tuyến bằng khóa chữ ký số Ed25519 (HVH1-...). Không cần đăng nhập tài khoản.",
  p_free_t: "Bản Miễn Phí",
  p_free_n: "Miễn phí trọn đời",
  p_free_1: "Giải mã & chỉnh RAW không phá hủy",
  p_free_2: "Ánh sáng, Màu, HSL, Curves & 60 Looks",
  p_free_3: "Lọc ảnh thông minh AI & hỗ trợ .xmp/.cube",
  p_free_4: "Xuất ảnh JPEG / PNG / WebP",
  p_free_btn: "Tải Miễn Phí",
  p_pro_badge: "Mở Bán Founder · -50%",
  p_pro_t: "Pro Trọn Đời",
  p_pro_amt: "299K₫",
  p_pro_n: "$19 Quốc tế · 1 máy · Mua 1 lần",
  p_pro_1: "Mọi tính năng Free + Toàn bộ AI",
  p_pro_2: "Tóc AI & Xóa nhăn quần áo vô hạn",
  p_pro_3: "Chân dung hàng loạt & Tethering Pro",
  p_pro_4: "Boolean Masks, HDR & DirectML GPU",
  p_pro_btn: "Mua Pro Trọn Đời",
  p_st_t: "Studio / Team",
  p_st_amt: "1.990K₫",
  p_st_n: "$79 Quốc tế · Tối đa 5 máy",
  p_st_1: "Toàn bộ tính năng Pro cho 5 máy tính",
  p_st_2: "Bản quyền thương mại cho tiệm ảnh cưới",
  p_st_3: "Hỗ trợ cài đặt & preset thương hiệu",
  p_st_4: "Tư vấn đóng gói .hvhpack riêng",
  p_st_btn: "Đặt Gói Studio",
  dl_title: "Tải Về & Xác Thực Toàn Vẹn",
  dl_btn: "Tải Gói ZIP",
  dl_rel: "Ghi chú phát hành",
  foot_support: "Hỗ trợ & Báo lỗi",
  dlg_desc: "Có thể gắn link thanh toán tự động (Lemon Squeezy / VietQR PayOS) ngay trong app.js. Hoặc liên hệ email để nhận khóa bản quyền ngoại tuyến HVH1-... ngay sau khi thanh toán.",
  dlg_email: "Nhận khóa qua Email",
  dlg_close: "Đóng",
};

const EN_TEXT = {};
let lang = "en";

document.querySelectorAll("[data-i18n]").forEach((el) => {
  const key = el.getAttribute("data-i18n");
  EN_TEXT[key] = el.innerHTML;
});

function setLang(next) {
  lang = next;
  document.documentElement.lang = next;
  const dict = next === "vi" ? VI_TEXT : EN_TEXT;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
}

document.getElementById("langToggle").addEventListener("click", () => {
  setLang(lang === "en" ? "vi" : "en");
});

const orderDialog = document.getElementById("orderDialog");
const orderTitle = document.getElementById("orderTitle");
document.querySelectorAll("[data-buy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tier = btn.getAttribute("data-buy");
    const url = CHECKOUT_URLS[tier];
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    orderTitle.textContent =
      tier === "studio"
        ? (lang === "vi" ? "Đặt gói Studio Team (5 máy)" : "Order Studio Team (5 Seats)")
        : (lang === "vi" ? "Mua gói Pro Trọn Đời (Founder)" : "Buy Pro Lifetime (Founder)");
    orderDialog.showModal();
  });
});

document.getElementById("closeDialog").addEventListener("click", () => orderDialog.close());

// Auto-switch to Vietnamese for Vietnamese browser locales.
if ((navigator.language || "").toLowerCase().startsWith("vi")) {
  setLang("vi");
}
