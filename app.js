// Automated checkout configuration.
// Set `workerBaseUrl` once your Cloudflare Worker (`license-worker/`) is deployed.
// Checkout URLs and VietQR bank details are loaded dynamically from `${workerBaseUrl}/api/config`
// or can be provided directly below as static overrides.
const PAYMENT_CONFIG = {
  workerBaseUrl: "https://hvh-license-worker.3--park.workers.dev",
  checkoutUrls: {
    pro: "",    // e.g. "https://hvhstudio.lemonsqueezy.com/buy/..."
    studio: "", // e.g. "https://hvhstudio.lemonsqueezy.com/buy/..."
  },
  vietqr: {
    bankId: "",      // e.g. "MB", "VCB", "TCB"
    accountNo: "",   // bank account number
    accountName: "", // uppercase account holder name
  },
};

const PLANS = {
  pro: {
    tier: "pro",
    vnd: 149000,
    usd: 10,
    seats: 1,
    enName: "Pro Lifetime",
    viName: "Pro Trọn Đời",
  },
  studio: {
    tier: "studio",
    vnd: 299000,
    usd: 30,
    seats: 5,
    enName: "Studio Team",
    viName: "Studio / Team",
  },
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
  hero_cta_buy: "Mua Pro Trọn Đời — 149K Founder",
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
  cmp_hvh_price: "Mua đứt (149K Founder / $10)",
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
  p_pro_amt: "149K₫",
  p_pro_n: "$10 Quốc tế · 1 máy · Mua 1 lần",
  p_pro_1: "Mọi tính năng Free + Toàn bộ AI",
  p_pro_2: "Tóc AI & Xóa nhăn quần áo vô hạn",
  p_pro_3: "Chân dung hàng loạt & Tethering Pro",
  p_pro_4: "Boolean Masks, HDR & DirectML GPU",
  p_pro_btn: "Mua Pro Trọn Đời",
  p_st_t: "Studio / Team",
  p_st_amt: "299K₫",
  p_st_n: "$30 Quốc tế · Tối đa 5 máy",
  p_st_1: "Toàn bộ tính năng Pro cho 5 máy tính",
  p_st_2: "Bản quyền thương mại cho tiệm ảnh cưới",
  p_st_3: "Hỗ trợ cài đặt & preset thương hiệu",
  p_st_4: "Tư vấn đóng gói .hvhpack riêng",
  p_st_btn: "Đặt Gói Studio",
  dl_title: "Tải Về & Xác Thực Toàn Vẹn",
  dl_btn: "Tải Gói ZIP",
  dl_rel: "Ghi chú phát hành",
  foot_support: "Hỗ trợ & Báo lỗi",
  chk_email_lbl: "Email nhận khóa bản quyền",
  chk_name_lbl: "Họ tên / Tên Studio",
  chk_tab_vn: "VietQR (Chuyển khoản VN)",
  chk_tab_intl: "Thẻ quốc tế / PayPal ($)",
  chk_vn_desc: "Quét mã QR bằng bất kỳ ứng dụng ngân hàng nào (Vietcombank, MB, Techcombank, MoMo, ZaloPay…). Hệ thống tự động cấp khóa bản quyền Ed25519 ngay khi giao dịch hoàn tất.",
  chk_vn_btn: "Tạo mã VietQR thanh toán",
  chk_bank: "Ngân hàng",
  chk_acc: "Số tài khoản",
  chk_holder: "Chủ tài khoản",
  chk_amount: "Số tiền",
  chk_code: "Nội dung CK",
  chk_copy: "Sao chép",
  chk_payos_open: "Mở trang thanh toán PayOS ↗",
  chk_waiting: "Đang chờ ngân hàng xác nhận giao dịch…",
  chk_vn_fallback: "Hệ thống VietQR tự động chưa được kết nối webhook ngân hàng. Vui lòng gửi email kèm gói đã chọn để nhận khóa bản quyền ngoại tuyến <code>HVH1-...</code> ngay.",
  chk_paid_title: "✓ Đã xác nhận thanh toán — Khóa bản quyền đã sẵn sàng!",
  chk_paid_desc: "Mở HvH Photo Studio → Trợ giúp → Bản quyền & Kích hoạt Pro…, dán mã bên dưới và nhấn Kích hoạt.",
  chk_copy_key: "Sao chép khóa bản quyền",
  chk_intl_desc: "Thanh toán quốc tế bảo mật qua Visa / Mastercard / Apple Pay / PayPal (Lemon Squeezy). Khóa bản quyền Ed25519 sẽ được gửi tự động tới email của bạn.",
  chk_intl_btn: "Chuyển tới trang thanh toán bảo mật",
  chk_intl_fallback: "Link thanh toán quốc tế chưa được cấu hình. Vui lòng liên hệ email để hoàn tất thanh toán và nhận khóa ngoại tuyến <code>HVH1-...</code> ngay.",
  dlg_email: "Nhận khóa qua Email",
  dlg_close: "Đóng",
};

const EN_TEXT = {};
let lang = "en";
let selectedTier = "pro";
let activeTab = "vietqr";
let pollTimer = null;
let remoteConfigLoaded = false;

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
  updatePlanHeader();
}

function updatePlanHeader() {
  const plan = PLANS[selectedTier] || PLANS.pro;
  const orderTitle = document.getElementById("orderTitle");
  const orderPlanMeta = document.getElementById("orderPlanMeta");
  const intlBtn = document.getElementById("intlPayBtn");
  const formattedVnd = plan.vnd.toLocaleString("vi-VN") + "₫";
  if (orderTitle) {
    orderTitle.textContent =
      lang === "vi"
        ? `Thanh toán gói ${plan.viName}`
        : `Checkout — ${plan.enName}`;
  }
  if (orderPlanMeta) {
    orderPlanMeta.textContent =
      lang === "vi"
        ? `${plan.viName} · ${formattedVnd} / $${plan.usd} USD · ${plan.seats} máy`
        : `${plan.enName} · ${formattedVnd} / $${plan.usd} USD · ${plan.seats} seat${plan.seats > 1 ? "s" : ""}`;
  }
  if (intlBtn) {
    intlBtn.textContent =
      lang === "vi"
        ? `Thanh toán bảo mật ($${plan.usd} USD)`
        : `Proceed to Secure Checkout ($${plan.usd} USD)`;
  }
}

function stopPolling() {
  if (pollTimer !== null) {
    clearInterval(pollTimer);
    pollTimer = null;
  }
}

function setTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });
  const vnPane = document.getElementById("paneVietqr");
  const intlPane = document.getElementById("paneIntl");
  if (vnPane) vnPane.hidden = tabName !== "vietqr";
  if (intlPane) intlPane.hidden = tabName !== "intl";
}

function validateBuyerForm() {
  const emailEl = document.getElementById("buyerEmail");
  const nameEl = document.getElementById("buyerName");
  const errEl = document.getElementById("formError");
  const email = (emailEl?.value || "").trim();
  const name = (nameEl?.value || "").trim() || email.split("@")[0] || "Customer";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (errEl) {
      errEl.textContent =
        lang === "vi"
          ? "Vui lòng nhập đúng email để nhận khóa bản quyền."
          : "Please enter a valid email address to receive your license key.";
      errEl.hidden = false;
    }
    emailEl?.focus();
    return null;
  }
  if (errEl) errEl.hidden = true;
  return { email, name };
}

async function loadRemoteConfig() {
  if (remoteConfigLoaded || !PAYMENT_CONFIG.workerBaseUrl) return;
  try {
    const base = PAYMENT_CONFIG.workerBaseUrl.replace(/\/+$/, "");
    const res = await fetch(`${base}/api/config`);
    if (!res.ok) return;
    const cfg = await res.json();
    if (cfg?.vietqr) {
      PAYMENT_CONFIG.vietqr.bankId = cfg.vietqr.bank_id || PAYMENT_CONFIG.vietqr.bankId;
      PAYMENT_CONFIG.vietqr.accountNo = cfg.vietqr.account_no || PAYMENT_CONFIG.vietqr.accountNo;
      PAYMENT_CONFIG.vietqr.accountName = cfg.vietqr.account_name || PAYMENT_CONFIG.vietqr.accountName;
    }
    if (cfg?.international) {
      PAYMENT_CONFIG.checkoutUrls.pro = cfg.international.pro_url || PAYMENT_CONFIG.checkoutUrls.pro;
      PAYMENT_CONFIG.checkoutUrls.studio = cfg.international.studio_url || PAYMENT_CONFIG.checkoutUrls.studio;
    }
    remoteConfigLoaded = true;
  } catch {
    // Graceful offline fallback handled by UI state.
  }
}

function showLicenseKey(licenseKey) {
  stopPolling();
  const box = document.getElementById("licenseBox");
  const result = document.getElementById("vietqrResult");
  const keyArea = document.getElementById("issuedKeyText");
  if (result) result.hidden = true;
  if (keyArea) keyArea.value = licenseKey;
  if (box) box.hidden = false;
}

function startOrderPolling(baseUrl, orderCode, orderToken) {
  stopPolling();
  const statusEl = document.getElementById("qrStatus");
  pollTimer = setInterval(async () => {
    try {
      const res = await fetch(
        `${baseUrl}/api/orders/${encodeURIComponent(orderCode)}?token=${encodeURIComponent(orderToken)}`,
      );
      if (!res.ok) return;
      const data = await res.json();
      if (data?.status === "paid" && data.license_key) {
        showLicenseKey(data.license_key);
      } else if (statusEl) {
        statusEl.className = "status-pill waiting";
        statusEl.textContent =
          lang === "vi"
            ? `Đang chờ xác nhận đơn ${orderCode}…`
            : `Waiting for confirmation on order ${orderCode}…`;
      }
    } catch {
      // Retry on next tick.
    }
  }, 3000);
}

async function handleGenerateVietQr() {
  const buyer = validateBuyerForm();
  if (!buyer) return;
  const plan = PLANS[selectedTier] || PLANS.pro;
  const intro = document.getElementById("vietqrIntro");
  const result = document.getElementById("vietqrResult");
  const fallback = document.getElementById("vietqrFallback");
  const statusEl = document.getElementById("qrStatus");
  const fallbackMail = document.getElementById("vnFallbackMail");

  if (fallbackMail) {
    const subject = encodeURIComponent(`HvH Photo Studio ${plan.enName} (${plan.vnd.toLocaleString("vi-VN")} VND)`);
    const body = encodeURIComponent(`Email: ${buyer.email}\nName: ${buyer.name}\nPlan: ${plan.tier}`);
    fallbackMail.href = `mailto:hoanghungfcb28@gmail.com?subject=${subject}&body=${body}`;
  }

  await loadRemoteConfig();
  const baseUrl = (PAYMENT_CONFIG.workerBaseUrl || "").replace(/\/+$/, "");

  if (baseUrl) {
    try {
      const res = await fetch(`${baseUrl}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier: plan.tier, email: buyer.email, name: buyer.name }),
      });
      if (res.ok) {
        const order = await res.json();
        if (order.qr_url) {
          document.getElementById("qrImage").src = order.qr_url;
          document.getElementById("qrBank").textContent = order.bank_id || "—";
          document.getElementById("qrAccount").textContent = order.account_no || "—";
          document.getElementById("qrHolder").textContent = order.account_name || "—";
          document.getElementById("qrAmount").textContent = `${Number(order.amount_vnd).toLocaleString("vi-VN")}₫`;
          document.getElementById("qrAmountRaw").textContent = String(order.amount_vnd);
          document.getElementById("qrNote").textContent = order.transfer_content;
          const payosLink = document.getElementById("payosCheckoutLink");
          if (payosLink) {
            if (order.checkout_url) {
              payosLink.href = order.checkout_url;
              payosLink.hidden = false;
            } else {
              payosLink.hidden = true;
            }
          }
          if (intro) intro.hidden = true;
          if (fallback) fallback.hidden = true;
          if (result) result.hidden = false;
          if (order.polling_enabled) {
            startOrderPolling(baseUrl, order.order_code, order.order_token);
          } else if (statusEl) {
            statusEl.className = "status-pill waiting";
            statusEl.textContent =
              lang === "vi"
                ? "Sau khi chuyển khoản, khóa bản quyền sẽ được gửi tới email của bạn."
                : "After transfer completes, your license key will be emailed to you.";
          }
          return;
        }
      }
    } catch {
      // Fall through to static QR or fallback message.
    }
  }

  // Static client-side VietQR if bank details are configured directly in PAYMENT_CONFIG.vietqr
  const { bankId, accountNo, accountName } = PAYMENT_CONFIG.vietqr;
  if (bankId && accountNo) {
    const note = `HVH ${plan.tier.toUpperCase()} ${buyer.email}`;
    const params = new URLSearchParams({ amount: String(plan.vnd), addInfo: note });
    if (accountName) params.set("accountName", accountName);
    document.getElementById("qrImage").src =
      `https://img.vietqr.io/image/${encodeURIComponent(bankId)}-${encodeURIComponent(accountNo)}-compact2.png?${params.toString()}`;
    document.getElementById("qrBank").textContent = bankId;
    document.getElementById("qrAccount").textContent = accountNo;
    document.getElementById("qrHolder").textContent = accountName || "—";
    document.getElementById("qrAmount").textContent = `${plan.vnd.toLocaleString("vi-VN")}₫`;
    document.getElementById("qrAmountRaw").textContent = String(plan.vnd);
    document.getElementById("qrNote").textContent = note;
    if (statusEl) {
      statusEl.className = "status-pill waiting";
      statusEl.textContent =
        lang === "vi"
          ? "Chuyển khoản đúng nội dung để nhận khóa bản quyền qua email."
          : "Transfer with the exact note to receive your license key via email.";
    }
    if (intro) intro.hidden = true;
    if (fallback) fallback.hidden = true;
    if (result) result.hidden = false;
    return;
  }

  if (result) result.hidden = true;
  if (fallback) fallback.hidden = false;
}

async function handleInternationalPay() {
  const buyer = validateBuyerForm();
  if (!buyer) return;
  const plan = PLANS[selectedTier] || PLANS.pro;
  const fallback = document.getElementById("intlFallback");
  const fallbackMail = document.getElementById("intlFallbackMail");

  if (fallbackMail) {
    const subject = encodeURIComponent(`HvH Photo Studio ${plan.enName} ($${plan.usd} USD)`);
    const body = encodeURIComponent(`Email: ${buyer.email}\nName: ${buyer.name}\nPlan: ${plan.tier}`);
    fallbackMail.href = `mailto:hoanghungfcb28@gmail.com?subject=${subject}&body=${body}`;
  }

  await loadRemoteConfig();
  const baseCheckout = PAYMENT_CONFIG.checkoutUrls[plan.tier];
  if (baseCheckout) {
    try {
      const target = new URL(baseCheckout);
      target.searchParams.set("checkout[email]", buyer.email);
      target.searchParams.set("checkout[name]", buyer.name);
      window.open(target.toString(), "_blank", "noopener,noreferrer");
      if (fallback) fallback.hidden = true;
      return;
    } catch {
      window.open(baseCheckout, "_blank", "noopener,noreferrer");
      return;
    }
  }
  if (fallback) fallback.hidden = false;
}

function resetCheckoutDialog() {
  stopPolling();
  const intro = document.getElementById("vietqrIntro");
  const result = document.getElementById("vietqrResult");
  const fallbackVn = document.getElementById("vietqrFallback");
  const fallbackIntl = document.getElementById("intlFallback");
  const licenseBox = document.getElementById("licenseBox");
  const errEl = document.getElementById("formError");
  const payosLink = document.getElementById("payosCheckoutLink");
  if (intro) intro.hidden = false;
  if (result) result.hidden = true;
  if (fallbackVn) fallbackVn.hidden = true;
  if (fallbackIntl) fallbackIntl.hidden = true;
  if (licenseBox) licenseBox.hidden = true;
  if (payosLink) payosLink.hidden = true;
  if (errEl) errEl.hidden = true;
}

async function copyText(text, btn) {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    if (btn) {
      const old = btn.textContent;
      btn.textContent = lang === "vi" ? "Đã chép!" : "Copied!";
      setTimeout(() => { btn.textContent = old; }, 1400);
    }
  } catch {
    // Ignore clipboard API failure.
  }
}

document.getElementById("langToggle").addEventListener("click", () => {
  setLang(lang === "en" ? "vi" : "en");
});

const orderDialog = document.getElementById("orderDialog");
document.querySelectorAll("[data-buy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedTier = btn.getAttribute("data-buy") === "studio" ? "studio" : "pro";
    resetCheckoutDialog();
    updatePlanHeader();
    setTab(lang === "vi" ? "vietqr" : "intl");
    orderDialog.showModal();
  });
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => setTab(btn.getAttribute("data-tab") || "vietqr"));
});

document.getElementById("genQrBtn")?.addEventListener("click", handleGenerateVietQr);
document.getElementById("intlPayBtn")?.addEventListener("click", handleInternationalPay);
document.getElementById("copyKeyBtn")?.addEventListener("click", (ev) => {
  copyText(document.getElementById("issuedKeyText")?.value || "", ev.currentTarget);
});

document.querySelectorAll("[data-copy-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-copy-target");
    copyText(document.getElementById(id)?.textContent || "", btn);
  });
});

const closeOrderModal = () => {
  stopPolling();
  orderDialog.close();
};
document.getElementById("closeDialog").addEventListener("click", closeOrderModal);
document.getElementById("closeDialogX")?.addEventListener("click", closeOrderModal);
orderDialog.addEventListener("close", stopPolling);

// Auto-switch to Vietnamese for Vietnamese browser locales.
if ((navigator.language || "").toLowerCase().startsWith("vi")) {
  setLang("vi");
}
