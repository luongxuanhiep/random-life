// ============================================================================
// CUỘC ĐỜI NGẪU NHIÊN - BỘ MÁY XỬ LÝ CHÍNH (TÁCH BIỆT VỚI KỊCH BẢN)
// ============================================================================

const TEN_NAM = [
  "Nguyễn Minh Khang", "Trần Hoàng Nam", "Lê Đức Anh", "Phạm Gia Huy",
  "Hoàng Quốc Bảo", "Vũ Tuấn Kiệt", "Đặng Quang Vinh", "Bùi Thanh Tùng",
  "Đỗ Hải Đăng", "Ngô Nhật Minh"
];

const TEN_NU = [
  "Nguyễn Bảo Ngọc", "Trần Khánh Linh", "Lê Thảo Vy", "Phạm Minh Anh",
  "Hoàng Thùy Chi", "Vũ Hà My", "Đặng Phương Thảo", "Bùi Ngọc Diệp",
  "Đỗ Thanh Trúc", "Ngô Mai Phương"
];

const TEN_NGUOI_YEU_NAM = [
  "Hoàng Minh Tuấn", "Nguyễn Đức Duy", "Trần Bảo Long", "Lê Quang Huy", "Phạm Gia Bảo"
];

const TEN_NGUOI_YEU_NU = [
  "Trần Thu Hà", "Nguyễn Lan Anh", "Lê Ngọc Ánh", "Phạm Thanh Tâm", "Vũ Bảo Trân"
];

const TEN_CON_TRAI = ["Bé Bin", "Bé Bo", "Bé Tít", "Bé Sóc", "Bé Bắp"];
const TEN_CON_GAI = ["Bé Bông", "Bé Miu", "Bé Na", "Bé Chip", "Bé Dâu"];

const GIA_CANH_LIST = [
  { ten: "Nghèo khó", bonusSucKhoe: -5, bonusTriTue: -5, bonusHanhPhuc: -5, tienKhoiDau: 2000000 },
  { ten: "Bình dân", bonusSucKhoe: 0, bonusTriTue: 0, bonusHanhPhuc: 0, tienKhoiDau: 10000000 },
  { ten: "Khá giả", bonusSucKhoe: 5, bonusTriTue: 5, bonusHanhPhuc: 5, tienKhoiDau: 50000000 },
  { ten: "Giàu có", bonusSucKhoe: 8, bonusTriTue: 10, bonusHanhPhuc: 8, tienKhoiDau: 200000000 }
];

const STORAGE_KEY = "cuoc_doi_ngau_nhien_achievements_v1";
const THEME_KEY = "cuoc_doi_ngau_nhien_theme";

const V = (n) => {
  const dau = n < 0 ? "-" : "";
  const abs = Math.abs(Math.round(n));
  if (abs >= 1e9) return dau + (abs / 1e9).toFixed(1) + " Tỷ";
  if (abs >= 1e6) return dau + (abs / 1e6).toFixed(1) + " Triệu";
  if (abs >= 1e3) return dau + (abs / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
  return dau + abs + " đ";
};
const V_SO = (n) => Math.round(n).toLocaleString("vi-VN");
const TRIEU = (n) => V(n);
const P = (n) => (n >= 0 ? "+" : "") + Math.round(n * 100) + "%";

const ngheId = (nghe) => (nghe && typeof nghe === "object" ? nghe.id : nghe);
const ngheTen = (nghe) => {
  if (!nghe) return "Chưa có";
  if (typeof nghe === "string") return nghe;
  return nghe.ten + (nghe.cap > 0 ? " (" + CAP_BAC[nghe.cap] + ")" : "");
};

const CAP_BAC = ["Tập sự", "Nhân viên", "Chuyên viên", "Trưởng nhóm", "Quản lý", "Chuyên gia"];
const HE_SO_CAP = [0.85, 1, 1.3, 1.65, 2.1, 2.7];

const NGHE = [
  { id: "shipper", ten: "Shipper công nghệ", icon: "🛵", luong: 110e6, thangTien: false, dk: {}, tac_dong: { suc_khoe: -3, hanh_phuc: -1 } },
  { id: "tho_sua_xe", ten: "Thợ sửa xe", icon: "🔧", luong: 130e6, thangTien: true, dk: { suc_khoe: 50 }, tac_dong: { suc_khoe: -2, tri_tue: 1 } },
  { id: "tiktoker", ten: "Nhà sáng tạo nội dung", icon: "📱", luong: 90e6, thangTien: false, bienDong: true, dk: { ngoai_hinh: 55 }, tac_dong: { hanh_phuc: 2, ngoai_hinh: 1 } },
  { id: "giao_vien", ten: "Giáo viên", icon: "📚", luong: 140e6, thangTien: true, onDinh: true, dk: { dau_an: "sinh_vien", tri_tue: 65 }, tac_dong: { tri_tue: 2, hanh_phuc: 2 } },
  { id: "dev", ten: "Lập trình viên", icon: "💻", luong: 280e6, thangTien: true, dk: { dau_an: "sinh_vien", tri_tue: 75 }, tac_dong: { tri_tue: 2, suc_khoe: -3, ngoai_hinh: -1 } },
  { id: "bac_si", ten: "Bác sĩ", icon: "🩺", luong: 360e6, thangTien: true, onDinh: true, dk: { dau_an: "sinh_vien", tri_tue: 85, suc_khoe: 60 }, tac_dong: { tri_tue: 2, suc_khoe: -4, hanh_phuc: 2 } }
];

const TAI_SAN = {
  xe_may: { id: "xe_may", ten: "Xe máy", icon: "🛵", gia: 35e6, duyTri: 4e6, dauAn: "co_xe_may", moTa: "Đi lại chủ động, giảm hao sức khỏe", tac_dong: { hanh_phuc: 2, suc_khoe: 1 } },
  dien_thoai: { id: "dien_thoai", ten: "Điện thoại flagship", icon: "📱", gia: 28e6, duyTri: 2e6, dauAn: "dung_dien_thoai_xin", moTa: "Tăng tự tin, kết nối & giải trí", tac_dong: { ngoai_hinh: 2, hanh_phuc: 2 } },
  chung_cu: { id: "chung_cu", ten: "Căn hộ chung cư", icon: "🏢", gia: 2e9, duyTri: 24e6, dauAn: "co_nha_rieng", mienThueNha: true, moTa: "An cư lạc nghiệp, không còn tốn tiền thuê trọ", tac_dong: { hanh_phuc: 4 } },
  o_to: { id: "o_to", ten: "Ô tô cá nhân", icon: "🚗", gia: 650e6, duyTri: 45e6, dauAn: "co_o_to", moTa: "Tiện nghi đẳng cấp, bảo vệ sức khỏe", tac_dong: { ngoai_hinh: 3, hanh_phuc: 3, suc_khoe: 2 } }
};

const KENH_DAU_TU = [
  { id: "trai_phieu", ten: "Trái phiếu doanh nghiệp", icon: "📜", loiNhuan: [-0.02, 0.11], moTa: "Rủi ro thấp • Lợi nhuận -2% đến +11%/năm" },
  { id: "co_phieu", ten: "Cổ phiếu VN30", icon: "📈", loiNhuan: [-0.28, 0.38], moTa: "Rủi ro trung bình • Lợi nhuận -28% đến +38%/năm" },
  { id: "tien_so", ten: "Tiền mã hóa (Crypto)", icon: "🪙", loiNhuan: [-0.70, 1.30], moTa: "Rủi ro rất cao • Lợi nhuận -70% đến +130%/năm" }
];

const HOAT_DONG = [
  // Mục 1: Sức khỏe
  { id: "chay_bo", danhMuc: "suc_khoe", ten: "Chạy bộ công viên", icon: "🏃", chiPhi: 0, tuoiMin: 6, moTa: "Rèn luyện thể lực miễn phí", tac_dong: { suc_khoe: 4, hanh_phuc: 2 } },
  { id: "tap_gym", danhMuc: "suc_khoe", ten: "Tập Gym & Bơi lội", icon: "🏋️", chiPhi: 4e6, tuoiMin: 15, moTa: "Nâng cao thể chất & vóc dáng", tac_dong: { suc_khoe: 7, ngoai_hinh: 4, hanh_phuc: 2 } },
  { id: "kham_tong_quat", danhMuc: "suc_khoe", ten: "Khám sức khỏe & điều trị", icon: "🏥", chiPhi: 8e6, tuoiMin: 0, moTa: "Phục hồi thể trạng toàn diện", tac_dong: { suc_khoe: 14, hanh_phuc: 2 } },
  { id: "an_uong_bo_duong", danhMuc: "suc_khoe", ten: "Bồi bổ dinh dưỡng", icon: "🍲", chiPhi: 3e6, tuoiMin: 0, moTa: "Ăn uống đủ chất giúp hồi sức nhanh", tac_dong: { suc_khoe: 8, hanh_phuc: 3 } },
  // Mục 2: Trí tuệ
  { id: "doc_sach", danhMuc: "tri_tue", ten: "Đọc sách tại thư viện", icon: "📖", chiPhi: 0, tuoiMin: 6, moTa: "Mở mang kiến thức miễn phí", tac_dong: { tri_tue: 4, hanh_phuc: 1 } },
  { id: "hoc_ky_nang", danhMuc: "tri_tue", ten: "Khóa học kỹ năng & ngoại ngữ", icon: "🎓", chiPhi: 6e6, tuoiMin: 12, moTa: "Nâng cao trình độ chuyên môn", tac_dong: { tri_tue: 8, hanh_phuc: 2 } },
  { id: "hoc_chuyen_sau", danhMuc: "tri_tue", ten: "Nghiên cứu & đào tạo chuyên sâu", icon: "🧠", chiPhi: 15e6, tuoiMin: 18, moTa: "Bứt phá tư duy & năng lực", tac_dong: { tri_tue: 13, suc_khoe: -2 } },
  // Mục 3: Ngoại hình
  { id: "cham_soc_da", danhMuc: "ngoai_hinh", ten: "Chăm sóc da & cắt tóc", icon: "💇", chiPhi: 15e5, tuoiMin: 12, moTa: "Gọn gàng, sáng sủa hơn", tac_dong: { ngoai_hinh: 5, hanh_phuc: 2 } },
  { id: "mua_quan_ao", danhMuc: "ngoai_hinh", ten: "Mua sắm thời trang mới", icon: "👔", chiPhi: 7e6, tuoiMin: 15, moTa: "Nâng tầm phong cách cá nhân", tac_dong: { ngoai_hinh: 8, hanh_phuc: 4 } },
  { id: "spa_tham_my", danhMuc: "ngoai_hinh", ten: "Liệu trình Spa & Nha khoa", icon: "✨", chiPhi: 22e6, tuoiMin: 18, moTa: "Cải thiện diện mạo rõ rệt", tac_dong: { ngoai_hinh: 14, hanh_phuc: 5 } },
  // Mục 4: Giải trí
  { id: "di_dao", danhMuc: "giai_tri", ten: "Đi dạo & nghe nhạc thư giãn", icon: "🎧", chiPhi: 0, tuoiMin: 4, moTa: "Xả stress nhẹ nhàng", tac_dong: { hanh_phuc: 5 } },
  { id: "xem_phim_cafe", danhMuc: "giai_tri", ten: "Cà phê & xem phim cuối tuần", icon: "🎬", chiPhi: 1e6, tuoiMin: 10, moTa: "Tận hưởng niềm vui cuộc sống", tac_dong: { hanh_phuc: 8 } },
  { id: "du_lich", danhMuc: "giai_tri", ten: "Du lịch nghỉ dưỡng", icon: "✈️", chiPhi: 25e6, tuoiMin: 18, moTa: "Nạp lại năng lượng tinh thần", tac_dong: { hanh_phuc: 18, suc_khoe: 4 } },
  { id: "du_idol", danhMuc: "giai_tri", ten: "Săn vé concert Idol", icon: "🎤", chiPhi: 12e6, tuoiMin: 13, dauAn: "fan_cung_idol", moTa: "Cháy hết mình cùng thần tượng", tac_dong: { hanh_phuc: 15, suc_khoe: -2 } }
];

const SU_CO_LAM_DUNG = {
  suc_khoe: [
    "Bạn tập luyện quá sức trong một năm khiến cơ bắp căng cứng và kiệt sức!",
    "Ăn uống nhồi nhét quá nhiều khiến dạ dày bạn quá tải, phải nằm nghỉ mất mấy ngày!"
  ],
  tri_tue: [
    "Bạn học nhồi nhét quá độ trong năm khiến đầu óc quay cuồng, mất ngủ triền miên!",
    "Thức đêm đọc tài liệu liên tục khiến mắt bạn mờ đi và tinh thần căng như dây đàn!"
  ],
  ngoai_hinh: [
    "Lạm dụng mỹ phẩm và thay đổi kiểu tóc liên tục khiến da bạn bị kích ứng nhẹ!",
    "Thử quá nhiều liệu trình làm đẹp trong năm khiến cơ thể bạn mệt mỏi!"
  ],
  giai_tri: [
    "Ăn chơi giải trí quá đà trong năm khiến nhịp sinh hoạt của bạn bị đảo lộn!",
    "Đi chơi liên miên không nghỉ ngơi khiến bạn cảm thấy trống rỗng và uể oải!"
  ]
};

// Trạng thái cuộc đời hiện tại
let state = {};
let popUpHienTai = null; // Lưu cấu hình Pop-up đang mở (nếu có)

// ============================================================================
// 1. KHỞI TẠO & TIỆN ÍCH CƠ BẢN
// ============================================================================

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function clampStat(val) {
  return Math.max(0, Math.min(100, Math.round(val)));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function xacDinhGiaiDoan(tuoi) {
  if (tuoi <= 5) return "Ấu thơ";
  if (tuoi <= 17) return "Thiếu niên";
  if (tuoi <= 39) return "Thanh niên";
  if (tuoi <= 59) return "Trung niên";
  return "Tuổi già";
}

function layThanhTuuDaMo() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function moKhoaThanhTuu(tenDanhHieu) {
  if (!tenDanhHieu) return;
  const list = layThanhTuuDaMo();
  if (!list.includes(tenDanhHieu)) {
    list.push(tenDanhHieu);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
    hienToast("🏆 Mở khóa danh hiệu: " + tenDanhHieu);
    capNhatSoThanhTuu();
  }
}

function capNhatSoThanhTuu() {
  const el = document.getElementById("unlocked-count");
  if (el) el.textContent = layThanhTuuDaMo().length;
}

function hienToast(text, loai) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast" + (loai === "pos" ? " toast-pos" : loai === "neg" ? " toast-neg" : "");
  toast.textContent = text;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ============================================================================
// 1B. VẼ NHÂN VẬT SVG 5 GIAI ĐOẠN TUỔI + BIỂU CẢM KHÓC KHI HẠNH PHÚC THẤP
// ============================================================================

function veNhanVat(gioiTinh, tuoi, hanhPhuc) {
  const laNu = gioiTinh === "Nữ";
  const da = "#fdd8b5";
  const daToi = "#f5be93";
  const tocNam = "#5c3317";
  const tocNu = "#6b3838";
  const tocBac = "#cfd6de";
  const mauToc = tuoi >= 60 ? tocBac : (laNu ? tocNu : tocNam);

  // Trang phục theo 5 giai đoạn tuổi
  let mauAo = "#7ec0ee";
  if (tuoi <= 5) mauAo = laNu ? "#f49ac1" : "#7ec0ee";
  else if (tuoi <= 17) mauAo = laNu ? "#7fc3b2" : "#f38b3c";
  else if (tuoi <= 39) mauAo = laNu ? "#ea8676" : "#f6b93b";
  else if (tuoi <= 59) mauAo = laNu ? "#9b8cc4" : "#577fa4";
  else mauAo = laNu ? "#b87c93" : "#7d9e7b";

  let tocSau = "";
  let tocTruoc = "";
  let phuKien = "";

  if (tuoi <= 5) {
    // Giai đoạn 1: Sơ sinh / Ấu thơ (0 - 5 tuổi)
    if (laNu) {
      // Mái tóc tơ + nơ hồng xinh xắn trên đỉnh đầu
      tocTruoc = `
        <path d="M23 32 Q31 21 40 25 Q49 21 57 32 Q49 27 40 28 Q31 27 23 32 Z" fill="${mauToc}"/>
        <path d="M40 16 L32 10 Q30 16 32 22 Z" fill="#e65c8a"/>
        <path d="M40 16 L48 10 Q50 16 48 22 Z" fill="#e65c8a"/>
        <circle cx="40" cy="16" r="3.2" fill="#c93b6b"/>
      `;
    } else {
      // Chỏm tóc xoăn ngộ nghĩnh trên đỉnh đầu bé trai
      tocTruoc = `
        <path d="M40 19 C36 10, 46 8, 44 16 C43 19, 39 19, 38 15" fill="none" stroke="${mauToc}" stroke-width="3.2" stroke-linecap="round"/>
      `;
    }
  } else if (tuoi <= 17) {
    // Giai đoạn 2: Thiếu niên (6 - 17 tuổi)
    if (laNu) {
      // Tóc mái gọn phủ đỉnh đầu + hai bím tóc buộc thấp hai bên
      tocSau = `
        <circle cx="16" cy="46" r="6.5" fill="${mauToc}"/>
        <circle cx="64" cy="46" r="6.5" fill="${mauToc}"/>
        <circle cx="19" cy="42" r="2.2" fill="#f49ac1"/>
        <circle cx="61" cy="42" r="2.2" fill="#f49ac1"/>
      `;
      tocTruoc = `
        <path d="M19 36 C18 16, 62 16, 61 36 C56 26, 46 25, 40 27 C34 25, 24 26, 19 36 Z" fill="${mauToc}"/>
      `;
    } else {
      // Tóc ngắn gọn gàng phủ kín đỉnh đầu bé trai
      tocTruoc = `
        <path d="M19 36 C18 15, 62 15, 61 36 C58 27, 48 24, 40 25 C32 24, 22 27, 19 36 Z" fill="${mauToc}"/>
      `;
    }
  } else if (tuoi <= 39) {
    // Giai đoạn 3: Thanh niên (18 - 39 tuổi)
    if (laNu) {
      // Tóc dài buông vai + búi cao trên đỉnh đầu
      tocSau = `
        <circle cx="40" cy="12" r="8.5" fill="${mauToc}"/>
        <path d="M18 35 Q16 56 24 62 L56 62 Q64 56 62 35 Z" fill="${mauToc}"/>
      `;
      tocTruoc = `
        <path d="M19 36 C18 17, 62 17, 61 36 C54 26, 45 25, 40 27 C35 25, 26 26, 19 36 Z" fill="${mauToc}"/>
      `;
    } else {
      // Tóc xoăn bồng bềnh thanh niên
      tocTruoc = `
        <path d="M19 37 C16 29, 21 20, 28 19 C32 14, 48 14, 52 19 C59 20, 64 29, 61 37 C56 28, 47 26, 40 27 C33 26, 24 28, 19 37 Z" fill="${mauToc}"/>
        <circle cx="27" cy="20" r="4.5" fill="${mauToc}"/>
        <circle cx="36" cy="17" r="5" fill="${mauToc}"/>
        <circle cx="45" cy="17" r="5" fill="${mauToc}"/>
        <circle cx="53" cy="20" r="4.5" fill="${mauToc}"/>
      `;
    }
  } else if (tuoi <= 59) {
    // Giai đoạn 4: Trung niên (40 - 59 tuổi)
    if (laNu) {
      // Tóc bob ngang vai thanh lịch
      tocSau = `
        <path d="M18 35 Q16 53 23 58 L57 58 Q64 53 62 35 Z" fill="${mauToc}"/>
      `;
      tocTruoc = `
        <path d="M19 36 C18 17, 62 17, 61 36 C53 25, 44 25, 40 27 C36 25, 27 25, 19 36 Z" fill="${mauToc}"/>
      `;
    } else {
      // Tóc rẽ ngôi đứng đắn + ria mép trung niên
      tocTruoc = `
        <path d="M19 36 C19 17, 61 17, 61 36 C58 26, 49 23, 41 25 L38 22 C31 23, 22 26, 19 36 Z" fill="${mauToc}"/>
      `;
      phuKien = `
        <path d="M34 45.5 Q40 43.5 46 45.5 Q43 47 40 46 Q37 47 34 45.5 Z" fill="${mauToc}"/>
      `;
    }
  } else {
    // Giai đoạn 5: Tuổi già (60+ tuổi)
    if (laNu) {
      // Tóc bạc búi cao + kính tròn + nếp nhăn nhẹ
      tocSau = `
        <circle cx="40" cy="12" r="8.5" fill="${mauToc}"/>
        <path d="M19 35 Q18 50 24 55 L56 55 Q62 50 61 35 Z" fill="${mauToc}"/>
      `;
      tocTruoc = `
        <path d="M19 36 C18 17, 62 17, 61 36 C53 25, 44 25, 40 27 C36 25, 27 25, 19 36 Z" fill="${mauToc}"/>
      `;
      phuKien = `
        <circle cx="31.5" cy="37.5" r="5.6" fill="none" stroke="#3d2b1f" stroke-width="1.6"/>
        <circle cx="48.5" cy="37.5" r="5.6" fill="none" stroke="#3d2b1f" stroke-width="1.6"/>
        <line x1="37.1" y1="37.5" x2="42.9" y2="37.5" stroke="#3d2b1f" stroke-width="1.6"/>
        <path d="M25 45 Q27 47 25 49 M55 45 Q53 47 55 49" fill="none" stroke="#c49a76" stroke-width="1.1" stroke-linecap="round"/>
      `;
    } else {
      // Tóc bạc hai bên thái dương + kính tròn + ria bạc
      tocTruoc = `
        <path d="M19 37 C18 28, 22 23, 26 24 C23 29, 22 33, 21 38 Z" fill="${mauToc}"/>
        <path d="M61 37 C62 28, 58 23, 54 24 C57 29, 58 33, 59 38 Z" fill="${mauToc}"/>
      `;
      phuKien = `
        <circle cx="31.5" cy="37.5" r="5.6" fill="none" stroke="#3d2b1f" stroke-width="1.6"/>
        <circle cx="48.5" cy="37.5" r="5.6" fill="none" stroke="#3d2b1f" stroke-width="1.6"/>
        <line x1="37.1" y1="37.5" x2="42.9" y2="37.5" stroke="#3d2b1f" stroke-width="1.6"/>
        <path d="M34 45.5 Q40 43.5 46 45.5 Q43 47 40 46 Q37 47 34 45.5 Z" fill="#9aa5b1"/>
        <path d="M34 25 Q40 24 46 25" fill="none" stroke="#c49a76" stroke-width="1.1" stroke-linecap="round"/>
      `;
    }
  }

  // Biểu cảm khuôn mặt dựa vào Hạnh phúc
  let longMay = "";
  let mieng = "";
  let nuocMat = "";

  if (hanhPhuc < 35) {
    // Khóc / buồn bã (hàng dưới cùng của mẫu)
    longMay = `
      <path d="M27 32 L35 30" stroke="#3d2b1f" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M53 32 L45 30" stroke="#3d2b1f" stroke-width="1.8" stroke-linecap="round"/>
    `;
    mieng = `
      <path d="M35 51.5 Q40 46.5 45 51.5" fill="none" stroke="#5a3825" stroke-width="2" stroke-linecap="round"/>
    `;
    nuocMat = `
      <path d="M28 41 C25.5 45, 25.5 48.5, 28 48.5 C30.5 48.5, 30.5 45, 28 41 Z" fill="#38bdf8"/>
      <circle cx="27.3" cy="46.2" r="0.8" fill="#ffffff"/>
    `;
  } else if (hanhPhuc >= 60) {
    // Rạng rỡ vui tươi
    longMay = `
      <path d="M27 30.5 Q31.5 28.5 35.5 30.5" fill="none" stroke="#3d2b1f" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M44.5 30.5 Q48.5 28.5 53 30.5" fill="none" stroke="#3d2b1f" stroke-width="1.8" stroke-linecap="round"/>
    `;
    mieng = laNu
      ? `<path d="M34.5 48 Q40 54.5 45.5 48 Z" fill="#e06377" stroke="#5a3825" stroke-width="1.4" stroke-linejoin="round"/>`
      : `<path d="M34.5 48 Q40 53.5 45.5 48" fill="none" stroke="#5a3825" stroke-width="2" stroke-linecap="round"/>`;
  } else {
    // Bình thường / mỉm cười nhẹ
    longMay = `
      <path d="M27 31 Q31.5 29.8 35.5 31" fill="none" stroke="#3d2b1f" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M44.5 31 Q48.5 29.8 53 31" fill="none" stroke="#3d2b1f" stroke-width="1.7" stroke-linecap="round"/>
    `;
    mieng = `<path d="M35.5 49 Q40 52 44.5 49" fill="none" stroke="#5a3825" stroke-width="1.9" stroke-linecap="round"/>`;
  }

  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
    ${tocSau}
    <!-- Vai & áo -->
    <path d="M16 80 C18 63, 62 63, 64 80 Z" fill="${mauAo}"/>
    <path d="M34 62 L40 69 L46 62 Z" fill="${daToi}"/>
    <!-- Cổ -->
    <rect x="35" y="56" width="10" height="8" rx="4" fill="${da}"/>
    <!-- Tai -->
    <circle cx="19" cy="40" r="4.5" fill="${daToi}"/>
    <circle cx="61" cy="40" r="4.5" fill="${daToi}"/>
    <!-- Khuôn mặt -->
    <circle cx="40" cy="39" r="21" fill="${da}"/>
    <!-- Má hồng -->
    <ellipse cx="26.5" cy="44" rx="3.4" ry="2" fill="#f49b94" opacity="0.55"/>
    <ellipse cx="53.5" cy="44" rx="3.4" ry="2" fill="#f49b94" opacity="0.55"/>
    <!-- Tóc trước -->
    ${tocTruoc}
    <!-- Lông mày & Mắt -->
    ${longMay}
    <circle cx="31.5" cy="37.5" r="2.5" fill="#231815"/>
    <circle cx="48.5" cy="37.5" r="2.5" fill="#231815"/>
    <circle cx="30.7" cy="36.6" r="0.85" fill="#ffffff"/>
    <circle cx="47.7" cy="36.6" r="0.85" fill="#ffffff"/>
    <!-- Mũi nhỏ -->
    <path d="M39.5 41.5 Q40.5 43 39.2 43.5" fill="none" stroke="#c49a76" stroke-width="1.4" stroke-linecap="round"/>
    <!-- Miệng, nước mắt & phụ kiện -->
    ${mieng}
    ${nuocMat}
    ${phuKien}
  </svg>`;
}

// ============================================================================
// 2. HỆ THỐNG POP-UP SỰ KIỆN HẰNG NĂM (CÓ HỖ TRỢ GIF / ICON)
// ============================================================================

function renderEventMedia(gif, icon) {
  const mediaBox = document.getElementById("event-modal-media");
  if (!mediaBox) return;
  mediaBox.innerHTML = "";

  const gifClean = typeof gif === "string" ? gif.trim() : "";
  const iconClean = typeof icon === "string" ? icon.trim() : "";

  if (!gifClean && !iconClean) {
    mediaBox.classList.add("hidden");
    return;
  }

  mediaBox.classList.remove("hidden");

  if (gifClean) {
    const img = document.createElement("img");
    img.className = "event-gif";
    img.src = gifClean;
    img.alt = "Minh họa sự kiện";
    img.onerror = () => {
      mediaBox.innerHTML = "";
      if (iconClean) {
        const fallback = document.createElement("div");
        fallback.className = "event-icon-big";
        fallback.textContent = iconClean;
        mediaBox.appendChild(fallback);
      } else {
        mediaBox.classList.add("hidden");
      }
    };
    mediaBox.appendChild(img);
  } else {
    const iconDiv = document.createElement("div");
    iconDiv.className = "event-icon-big";
    iconDiv.textContent = iconClean;
    mediaBox.appendChild(iconDiv);
  }
}

function renderDeltaBadges(changes) {
  if (!changes || !changes.length) return "";
  return `<div class="delta-badges">${changes
    .map((c) => {
      const cls = c.positive ? "delta-pos" : "delta-neg";
      const val = c.text || `${c.val > 0 ? "+" : ""}${c.val}`;
      return `<span class="delta-badge ${cls}">${c.label}: ${val}</span>`;
    })
    .join("")}</div>`;
}

function moPopUpSuKien(config) {
  popUpHienTai = config;
  state.dangChoChon = true;

  const modal = document.getElementById("modal-event");
  const banner = document.getElementById("event-modal-banner");
  const ageEl = document.getElementById("event-modal-age");
  const tagEl = document.getElementById("event-modal-tag");
  const textEl = document.getElementById("event-modal-text");
  const deltasEl = document.getElementById("event-modal-deltas");
  const actionsEl = document.getElementById("event-modal-actions");

  const loai = config.loai || "normal";
  banner.className = "event-modal-banner banner-" + loai;
  ageEl.textContent = `NĂM ${config.tuoi} TUỔI`;
  tagEl.textContent = config.nhan || "SỰ KIỆN";
  textEl.textContent = config.noiDung || "";

  renderEventMedia(config.gif, config.icon);

  if (config.changes && config.changes.length) {
    deltasEl.innerHTML = renderDeltaBadges(config.changes);
    deltasEl.classList.remove("hidden");
  } else {
    deltasEl.innerHTML = "";
    deltasEl.classList.add("hidden");
  }

  actionsEl.innerHTML = "";

  if (config.tinhHuong) {
    // Chế độ Tình huống có lựa chọn
    const th = config.tinhHuong;
    th.lua_chon.forEach((lc, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn choice-btn";
      const lyDoKhoa = kiemTraKhoaLuaChon(lc);
      if (lyDoKhoa) {
        btn.disabled = true;
        btn.textContent = `🔒 ${lc.nhan} (${lyDoKhoa})`;
      } else {
        btn.textContent = `${idx + 1}. ${lc.nhan}`;
        btn.onclick = () => {
          dongPopUpChiGiaoDien();
          xuLyLuaChon(th, idx);
        };
      }
      actionsEl.appendChild(btn);
    });

    if (state.tuoi >= 18) {
      const finBtn = document.createElement("button");
      finBtn.type = "button";
      finBtn.className = "btn btn-outline event-fin-btn";
      finBtn.textContent = "💰 Tài chính / Vay vốn";
      finBtn.onclick = () => moMenu("tai_chinh");
      actionsEl.appendChild(finBtn);
    }
  } else {
    // Chế độ Thông báo 1 nút OK
    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = "btn btn-primary event-ok-btn";
    okBtn.id = "btn-event-ok";
    okBtn.textContent = "OK";
    okBtn.onclick = () => xacNhanPopUpThongBao();
    actionsEl.appendChild(okBtn);
  }

  modal.classList.remove("hidden");
  hienNutSangTuoi();
}

function dongPopUpChiGiaoDien() {
  const modal = document.getElementById("modal-event");
  if (modal) modal.classList.add("hidden");
  popUpHienTai = null;
}

function xacNhanPopUpThongBao() {
  if (!popUpHienTai || popUpHienTai.tinhHuong) return;
  const cb = popUpHienTai.onAcknowledge;
  dongPopUpChiGiaoDien();
  state.dangChoChon = false;
  if (typeof cb === "function") {
    cb();
  }
  capNhatGiaoDien();
  hienNutSangTuoi();
}

function capNhatPopUpTinhHuong() {
  if (!popUpHienTai || !popUpHienTai.tinhHuong) return;
  moPopUpSuKien(popUpHienTai);
}

// ============================================================================
// 3. KHỞI TẠO CUỘC ĐỜI MỚI
// ============================================================================
function xacDinhGioiTinhTuTen(hoTen, gioiTinhGoiY) {
  const tenChuan = (hoTen || "").trim();
  if (!tenChuan) return Math.random() < 0.5 ? "Nam" : "Nữ";

  // 1. Khớp đúng với danh sách tên mẫu có sẵn
  if (TEN_NAM.includes(tenChuan)) return "Nam";
  if (TEN_NU.includes(tenChuan)) return "Nữ";

  // 2. Nếu vừa bấm nút Ngẫu nhiên và chưa sửa tay thì giữ đúng giới tính đã random
  if (gioiTinhGoiY === "Nam" || gioiTinhGoiY === "Nữ") return gioiTinhGoiY;

  // 3. Nhận diện theo tên đệm / tên chính tiếng Việt khi người chơi tự nhập
  const tu = tenChuan.toLowerCase().split(/\s+/);
  if (tu.includes("thị")) return "Nữ";
  if (tu.includes("văn")) return "Nam";

  const tenNuPhoBien = [
    "ngọc", "linh", "vy", "chi", "my", "thảo", "diệp", "trúc", "phương",
    "trang", "hương", "lan", "mai", "nhi", "uyên", "quỳnh", "ngân", "thúy",
    "tuyết", "yến", "nhung", "hạnh", "hiền", "nga", "oanh", "trinh", "vân",
    "hà", "thu", "ly", "thư", "ánh", "trâm", "huyền", "nữ", "diễm", "khuê"
  ];
  const tenNamPhoBien = [
    "đức", "quốc", "tuấn", "quang", "hải", "nhật", "hùng", "dũng", "khang",
    "nam", "huy", "kiệt", "vinh", "tùng", "đăng", "long", "duy", "sơn",
    "đạt", "phúc", "cường", "trung", "hiếu", "thắng", "thịnh", "hoàng",
    "bảo", "hiệp", "tiến", "tài", "lộc", "phong", "khoa", "khôi", "triết", "luân"
  ];

  const tenChinh = tu[tu.length - 1];
  if (tenNuPhoBien.includes(tenChinh)) return "Nữ";
  if (tenNamPhoBien.includes(tenChinh)) return "Nam";

  if (tu.some((w) => tenNuPhoBien.includes(w))) return "Nữ";
  if (tu.some((w) => tenNamPhoBien.includes(w))) return "Nam";

  return Math.random() < 0.5 ? "Nam" : "Nữ";
}

function batDauCuocDoi() {
  const inputEl = document.getElementById("input-name");
  const inputName = inputEl.value.trim();
  const gioiTinh = xacDinhGioiTinhTuTen(inputName, inputEl.dataset.gioiTinh);
  const hoTen = inputName || (gioiTinh === "Nam" ? randomFrom(TEN_NAM) : randomFrom(TEN_NU));
  const giaCanh = randomFrom(GIA_CANH_LIST);

  state = {
    ten: hoTen,
    gioiTinh,
    giaCanh: giaCanh.ten,
    tuoi: 0,
    sucKhoe: clampStat(randomInt(70, 90) + giaCanh.bonusSucKhoe),
    triTue: clampStat(randomInt(40, 65) + giaCanh.bonusTriTue),
    ngoaiHinh: clampStat(randomInt(40, 75)),
    hanhPhuc: clampStat(randomInt(65, 85) + giaCanh.bonusHanhPhuc),
    tien: giaCanh.tienKhoiDau,
    tietKiem: 0,
    no: 0,
    dauTu: { trai_phieu: 0, co_phieu: 0, tien_so: 0 },
    taiSan: [],
    traGopNha: 0,
    nghe: null,
    luongBonus: 0,
    thatNghiep: 0,
    chuQuan: false,
    quanHeBoMe: 80,
    nguoiYeu: null,
    daKetHon: false,
    conCai: [],
    luotHoatDong: 0,
    luotNghe: 0,
    luotTaiChinh: 0,
    luotGiaDinh: 0,
    demDanhMucHoatDong: { suc_khoe: 0, tri_tue: 0, ngoai_hinh: 0, giai_tri: 0 },
    dauAn: [],
    daXayRa: [],
    mauChuyenDaDung: [],
    hoiKy: [],
    dangChoChon: false,
    tinhHuongHienTai: null,
    daKetThuc: false,
    nguyenNhanChet: "",
    danhHieuChet: "",
    canhBaoTheoGiaiDoan: {},
    daTatCanhBaoNamNay: false
  };

  popUpHienTai = null;
  document.getElementById("modal-event").classList.add("hidden");
  document.getElementById("screen-start").classList.add("hidden");
  document.getElementById("screen-end").classList.add("hidden");
  document.getElementById("screen-game").classList.remove("hidden");
  document.getElementById("btn-activities").classList.remove("hidden");
  document.getElementById("life-log").innerHTML = "";
  document.getElementById("stat-alert-bar").classList.add("hidden");

  capNhatGiaoDien();

  const chaoDoiText = `Bạn cất tiếng khóc chào đời trong một gia đình ${giaCanh.ten.toLowerCase()}. Bố mẹ đặt tên cho bạn là ${hoTen}. (Tiền mừng đầy tháng & gia đình chuẩn bị: ${V(giaCanh.tienKhoiDau)})`;
  themNhatKy({
    tuoi: 0,
    nhan: "CHÀO ĐỜI",
    loai: "milestone",
    noiDung: chaoDoiText
  });
  state.hoiKy.push(`0 tuổi: Chào đời trong gia đình ${giaCanh.ten.toLowerCase()}.`);

  hienNutSangTuoi();
}

// ============================================================================
// 4. CẬP NHẬT GIAO DIỆN & NHẬT KÝ & CẢNH BÁO CHỈ SỐ THẤP
// ============================================================================

function capNhatCanhBaoChiSo() {
  const alertBar = document.getElementById("stat-alert-bar");
  const alertText = document.getElementById("stat-alert-text");
  const alertBtn = document.getElementById("btn-stat-alert-action");

  // Tô viền đỏ nhấp nháy cho từng thanh chỉ số chạm mức <= 25
  const mapItems = [
    ["stat-item-suckhoe", state.sucKhoe],
    ["stat-item-tritue", state.triTue],
    ["stat-item-ngoaihinh", state.ngoaiHinh],
    ["stat-item-hanhphuc", state.hanhPhuc]
  ];
  mapItems.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("stat-low", val <= 25);
  });

  if (!alertBar || state.daKetThuc) return;

  // Xác định thông điệp nhắc nhở (chỉ khi chỉ số <= 25 hoặc mốc thi ĐH tuổi 16-17)
  let canhBao = null;
  if (state.sucKhoe <= 25) {
    canhBao = {
      key: "low_sk",
      isInfo: false,
      text: "⚠️ Sức khỏe đang ở mức nguy hiểm! Hãy nghỉ ngơi hoặc khám bệnh ngay.",
      btnLabel: "🏥 Hồi phục",
      action: () => moMenu("hoat_dong", "suc_khoe")
    };
  } else if (state.hanhPhuc <= 25) {
    canhBao = {
      key: "low_hp",
      isInfo: false,
      text: "😔 Tinh thần đang xuống thấp! Hãy thư giãn hoặc trò chuyện với người thân.",
      btnLabel: "🎮 Giải trí",
      action: () => moMenu("hoat_dong", "giai_tri")
    };
  } else if (state.triTue <= 25) {
    canhBao = {
      key: "low_tt",
      isInfo: false,
      text: "📖 Trí tuệ đang thấp! Hãy đọc sách hoặc học thêm kỹ năng.",
      btnLabel: "📚 Học tập",
      action: () => moMenu("hoat_dong", "tri_tue")
    };
  } else if (state.ngoaiHinh <= 25) {
    canhBao = {
      key: "low_nh",
      isInfo: false,
      text: "🪞 Ngoại hình đang giảm sút! Hãy chăm sóc bản thân.",
      btnLabel: "✨ Làm đẹp",
      action: () => moMenu("hoat_dong", "ngoai_hinh")
    };
  } else if ((state.tuoi === 16 || state.tuoi === 17) && state.triTue < 65) {
    canhBao = {
      key: "uni_prep",
      isInfo: true,
      text: "🎓 Sắp thi Đại học năm 18 tuổi (cần Trí tuệ ≥ 65 để đỗ trường top).",
      btnLabel: "📚 Học ngay",
      action: () => moMenu("hoat_dong", "tri_tue")
    };
  }

  // Nếu mọi chỉ số đã hồi phục an toàn -> tự ẩn thanh cảnh báo
  if (!canhBao || state.daTatCanhBaoNamNay) {
    alertBar.classList.add("hidden");
    return;
  }

  const giaiDoan = xacDinhGiaiDoan(state.tuoi);
  const tracker = state.canhBaoTheoGiaiDoan[giaiDoan] || { count: 0, shownKeys: [] };

  // Chỉ tăng đếm tối đa 2 lần nhắc nhở trong mỗi giai đoạn cuộc đời
  if (!tracker.shownKeys.includes(canhBao.key)) {
    if (tracker.count >= 2) {
      alertBar.classList.add("hidden");
      return;
    }
    tracker.count += 1;
    tracker.shownKeys.push(canhBao.key);
    state.canhBaoTheoGiaiDoan[giaiDoan] = tracker;
  }

  alertBar.classList.toggle("is-info", Boolean(canhBao.isInfo));
  alertText.textContent = canhBao.text;
  alertBtn.textContent = canhBao.btnLabel;
  alertBtn.onclick = canhBao.action;
  alertBar.classList.remove("hidden");
}

function capNhatGiaoDien() {
  document.getElementById("ui-name").textContent = state.ten;

  let ngheHienThi = "";
  if (state.tuoi >= 18) {
    if (state.nghe) ngheHienThi = " • " + ngheTen(state.nghe);
    else if (state.dauAn.includes("sinh_vien") && state.tuoi < 22) ngheHienThi = " • Sinh viên ĐH";
    else if (state.tuoi >= 60) ngheHienThi = " • Nghỉ hưu";
  }
  document.getElementById("ui-meta").textContent = `${state.gioiTinh} • Gia cảnh: ${state.giaCanh}${ngheHienThi}`;
  document.getElementById("ui-stage").textContent = xacDinhGiaiDoan(state.tuoi);
  document.getElementById("ui-age").textContent = `${state.tuoi} tuổi`;
  document.getElementById("ui-avatar").innerHTML = veNhanVat(state.gioiTinh, state.tuoi, state.hanhPhuc);

  // Thẻ trạng thái gia đình & nhà ở
  const tags = [];
  if (state.daKetHon && state.nguoiYeu) {
    tags.push(`💍 Kết hôn với ${state.nguoiYeu.ten} (Tình cảm: ${state.nguoiYeu.tinhCam}%)`);
  } else if (state.nguoiYeu) {
    tags.push(`💕 Đang hẹn hò ${state.nguoiYeu.ten} (${state.nguoiYeu.tinhCam}%)`);
  }
  if (state.conCai && state.conCai.length > 0) {
    tags.push(`👶 ${state.conCai.length} con`);
  }
  if (state.taiSan.includes("chung_cu")) {
    tags.push("🏢 Có căn hộ riêng");
  } else if (state.tuoi >= 18) {
    tags.push("🏠 Đang ở trọ");
  }
  document.getElementById("ui-life-tags").innerHTML = tags.map((t) => `<span class="life-tag">${t}</span>`).join("");

  const danhSachChiSo = [
    ["suckhoe", state.sucKhoe],
    ["tritue", state.triTue],
    ["ngoaihinh", state.ngoaiHinh],
    ["hanhphuc", state.hanhPhuc]
  ];

  danhSachChiSo.forEach(([id, val]) => {
    document.getElementById("val-" + id).textContent = val;
    const bar = document.getElementById("bar-" + id);
    bar.style.width = val + "%";

    if (val <= 25) bar.style.backgroundColor = "var(--danger)";
    else if (val <= 50) bar.style.backgroundColor = "var(--milestone)";
    else bar.style.backgroundColor = "var(--primary)";
  });

  // Cập nhật tiền mặt / tiết kiệm / đầu tư / nợ
  const tongDauTu = Object.values(state.dauTu).reduce((a, b) => a + b, 0);
  const moneyBar = document.getElementById("money-bar");
  const debtBar = document.getElementById("debt-bar");

  if (state.tien >= 0) {
    moneyBar.className = "money-bar money-pos";
    document.getElementById("money-main").textContent = "💵 Tiền mặt: " + V(state.tien);
  } else {
    moneyBar.className = "money-bar money-neg";
    document.getElementById("money-main").textContent = "⚠️ Thấu chi tiền mặt: -" + V(Math.abs(state.tien));
  }

  const chiTiet = [];
  if (state.tietKiem > 0) chiTiet.push("Tiết kiệm: " + V(state.tietKiem));
  if (tongDauTu > 0) chiTiet.push("Đầu tư: " + V(tongDauTu));
  if (state.taiSan.length) chiTiet.push("Tài sản: " + state.taiSan.map((id) => TAI_SAN[id].ten).join(", "));
  document.getElementById("money-detail").textContent = chiTiet.join(" • ");

  if (state.no > 0) {
    debtBar.classList.remove("hidden");
    document.getElementById("debt-main").textContent = "🏦 Dư nợ ngân hàng: " + V(state.no);
    document.getElementById("debt-detail").textContent =
      "Lãi 10%/năm (~" + V(state.no * 0.1) + ")" +
      (state.traGopNha > 0 ? " • Góp chung cư: " + V(state.traGopNha) + "/năm" : "");
  } else {
    debtBar.classList.add("hidden");
  }

  const actBtn = document.getElementById("btn-activities");
  if (actBtn) actBtn.classList.toggle("has-badge", state.tuoi >= 18 && !state.nghe && state.tuoi < 60 && !(state.dauAn.includes("sinh_vien") && state.tuoi < 22));

  capNhatCanhBaoChiSo();
}

function themNhatKy({ tuoi, nhan, loai, noiDung, changes = [], chiTietDongTien = null }) {
  const feed = document.getElementById("life-log");
  const card = document.createElement("article");
  card.className = `log-card type-${loai || "normal"}`;

  let badgesHTML = "";
  if (changes && changes.length > 0) {
    badgesHTML = renderDeltaBadges(changes);
  }

  let cashflowHTML = "";
  if (chiTietDongTien && chiTietDongTien.dong.length > 0) {
    const rows = chiTietDongTien.dong
      .map((d) => {
        const cls = d.soTien >= 0 ? "text-pos" : "text-neg";
        const dau = d.soTien >= 0 ? "+" : "-";
        return `<div class="cashflow-row"><span>${d.ten}</span><strong class="${cls}">${dau}${V(Math.abs(d.soTien))}</strong></div>`;
      })
      .join("");
    const tongCls = chiTietDongTien.tong >= 0 ? "text-pos" : "text-neg";
    const tongDau = chiTietDongTien.tong >= 0 ? "+" : "-";
    cashflowHTML = `<div class="cashflow-list">${rows}<div class="cashflow-row cashflow-total"><span>Chênh lệch trong năm</span><strong class="${tongCls}">${tongDau}${V(Math.abs(chiTietDongTien.tong))}</strong></div></div>`;
  }

  card.innerHTML = `
    <div class="log-header">
      <span>NĂM ${tuoi} TUỔI</span>
      <span>${nhan}</span>
    </div>
    <div class="log-body">${escapeHtml(noiDung)}</div>
    ${cashflowHTML}
    ${badgesHTML}
  `;

  feed.appendChild(card);
  feed.scrollTop = feed.scrollHeight;
}

// ============================================================================
// 5. VẬN HÀNH TÀI CHÍNH, GIA ĐÌNH & TÀI SẢN HẰNG NĂM (CHỈ GHI NHẬT KÝ)
// ============================================================================

function thuNhapNam() {
  if (state.tuoi >= 60) {
    return state.nghe ? 60e6 : 24e6;
  }
  if (!state.nghe) return 0;
  let luong = state.nghe.luong * HE_SO_CAP[state.nghe.cap || 0] + (state.luongBonus || 0);
  if (state.nghe.bienDong) luong *= 0.4 + Math.random() * 1.6;
  return luong;
}

function xuLyVanHanhNam() {
  const tu18 = state.tuoi >= 18;
  const dongThuChi = [];

  // 1. Lãi tiết kiệm & lãi nợ ngân hàng
  if (state.tietKiem > 0) {
    const lai = Math.round(state.tietKiem * 0.05);
    state.tietKiem += lai;
    dongThuChi.push({ ten: "Lãi gửi tiết kiệm (+5% vào sổ)", soTien: lai });
  }
  if (state.no > 0) {
    const laiNo = Math.round(state.no * 0.10);
    state.no += laiNo;
    dongThuChi.push({ ten: "Lãi vay ngân hàng (+10% cộng vào nợ)", soTien: -laiNo });
  }

  // 2. Đầu tư biến động
  const ketQuaDauTu = [];
  KENH_DAU_TU.forEach((k) => {
    const von = state.dauTu[k.id];
    if (von <= 0) return;
    const tyLe = k.loiNhuan[0] + Math.random() * (k.loiNhuan[1] - k.loiNhuan[0]);
    const laiLo = Math.round(von * tyLe);
    state.dauTu[k.id] = Math.max(0, von + laiLo);
    ketQuaDauTu.push(`${k.ten} ${P(tyLe)} (${laiLo >= 0 ? "+" : "-"}${V(Math.abs(laiLo))})`);
  });
  if (ketQuaDauTu.length) {
    themNhatKy({
      tuoi: state.tuoi,
      nhan: "ĐẦU TƯ",
      loai: "normal",
      noiDung: "Kết quả danh mục đầu tư năm qua: " + ketQuaDauTu.join("; ") + "."
    });
  }

  // 3. Lương, sinh hoạt phí, tiền thuê nhà, duy trì tài sản, trả góp nhà
  let chenhLechTienMat = 0;

  if (tu18) {
    if (state.thatNghiep > 0) {
      state.thatNghiep -= 1;
      dongThuChi.push({ ten: "Thu nhập (Đang tạm thất nghiệp)", soTien: 0 });
    } else {
      const luong = Math.round(thuNhapNam());
      if (luong > 0) {
        chenhLechTienMat += luong;
        const tenNguon = state.tuoi >= 60 ? "Lương hưu & trợ cấp tuổi già" : `Lương (${ngheTen(state.nghe)})`;
        dongThuChi.push({ ten: tenNguon, soTien: luong });
      } else {
        const tieuVat = state.dauAn.includes("sinh_vien") ? 18e6 : 12e6;
        chenhLechTienMat += tieuVat;
        dongThuChi.push({ ten: "Gia đình chu cấp sinh hoạt", soTien: tieuVat });
      }
    }

    if (state.chuQuan) {
      const loiNhuanQuan = Math.round(80e6 + Math.random() * 140e6);
      chenhLechTienMat += loiNhuanQuan;
      dongThuChi.push({ ten: "Lợi nhuận kinh doanh quán riêng", soTien: loiNhuanQuan });
    }

    // Chi phí sinh hoạt cơ bản & nuôi con
    const phiSinhHoat = 42e6;
    chenhLechTienMat -= phiSinhHoat;
    dongThuChi.push({ ten: "Chi phí ăn uống & sinh hoạt cá nhân", soTien: -phiSinhHoat });

    if (state.conCai.length > 0) {
      const phiNuoiCon = state.conCai.length * 25e6;
      chenhLechTienMat -= phiNuoiCon;
      dongThuChi.push({ ten: `Chi phí nuôi dạy ${state.conCai.length} con`, soTien: -phiNuoiCon });
    }

    // Tiền thuê nhà nếu chưa mua chung cư
    if (!state.taiSan.includes("chung_cu")) {
      const tienThueNha = 24e6;
      chenhLechTienMat -= tienThueNha;
      dongThuChi.push({ ten: "Tiền thuê nhà trọ (2 triệu/tháng)", soTien: -tienThueNha });
    }

    // Phí duy trì tài sản
    state.taiSan.forEach((id) => {
      const ts = TAI_SAN[id];
      if (ts && ts.duyTri > 0) {
        chenhLechTienMat -= ts.duyTri;
        dongThuChi.push({ ten: `Bảo dưỡng & phí dịch vụ ${ts.ten}`, soTien: -ts.duyTri });
      }
    });

    // Trả góp căn hộ chung cư
    if (state.traGopNha > 0 && state.no > 0) {
      const tra = Math.min(state.no, state.traGopNha);
      chenhLechTienMat -= tra;
      state.no -= tra;
      dongThuChi.push({ ten: "Trả góp căn hộ chung cư định kỳ", soTien: -tra });
      if (state.no === 0) {
        state.traGopNha = 0;
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "TÀI SẢN",
          loai: "milestone",
          noiDung: "🎉 Bạn đã thanh toán xong toàn bộ khoản vay trả góp căn hộ chung cư!"
        });
      }
    }

    state.tien += chenhLechTienMat;

    // Tác động nghề nghiệp mỗi năm
    if (state.nghe && state.tuoi < 60 && state.nghe.tac_dong) {
      apDungTacDong(state.nghe.tac_dong, { khongToastTien: true });
    }
    // Tác động tiện nghi từ tài sản sở hữu
    state.taiSan.forEach((id) => {
      if (TAI_SAN[id] && TAI_SAN[id].tac_dong) {
        apDungTacDong(TAI_SAN[id].tac_dong, { khongToastTien: true });
      }
    });
  } else {
    // Dưới 18 tuổi: Bố mẹ nuôi ăn ở, chỉ tính lãi tiết kiệm nếu có
    if (dongThuChi.length > 0) {
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "TÀI CHÍNH NĂM",
        loai: "normal",
        noiDung: "Tổng kết sổ tiết kiệm năm qua (Chi phí sinh hoạt được bố mẹ chu cấp):",
        chiTietDongTien: { dong: dongThuChi, tong: dongThuChi.reduce((s, x) => s + x.soTien, 0) }
      });
    }
  }

  // Hiển thị bảng kê thu chi năm cho người từ 18 tuổi
  if (tu18 && dongThuChi.length > 0) {
    themNhatKy({
      tuoi: state.tuoi,
      nhan: "TÀI CHÍNH NĂM",
      loai: "normal",
      noiDung: "Tổng kết thu nhập & chi phí sinh hoạt trong năm:",
      chiTietDongTien: { dong: dongThuChi, tong: chenhLechTienMat }
    });
  }

  // 4. Tình cảm gia đình tự nhiên mỗi năm
  if (state.nguoiYeu) {
    state.nguoiYeu.tuoi += 1;
    state.nguoiYeu.tinhCam = clampStat(state.nguoiYeu.tinhCam - 3);
    if (state.nguoiYeu.tinhCam <= 10) {
      const tenCu = state.nguoiYeu.ten;
      if (state.daKetHon) {
        const chiaTaiSan = Math.max(0, Math.round(state.tien * 0.4));
        state.tien -= chiaTaiSan;
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "LY HÔN",
          loai: "death",
          noiDung: `Tình cảm rạn nứt không thể hàn gắn, bạn và ${tenCu} chính thức ly hôn. Bạn chia lại ${V(chiaTaiSan)} tài sản.`
        });
      } else {
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "CHIA TAY",
          loai: "family",
          noiDung: `Vì thiếu sự quan tâm lâu ngày, ${tenCu} đã nói lời chia tay với bạn.`
        });
      }
      state.nguoiYeu = null;
      state.daKetHon = false;
      state.hanhPhuc = clampStat(state.hanhPhuc - 18);
    } else if (state.daKetHon && state.nguoiYeu.tuoi >= 75 && Math.random() < (state.nguoiYeu.tuoi - 72) * 0.08) {
      const tenCu = state.nguoiYeu.ten;
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "MẤT MÁT",
        loai: "death",
        noiDung: `Người bạn đời ${tenCu} đã ra đi thanh thản ở tuổi ${state.nguoiYeu.tuoi}. Căn nhà bỗng trở nên trống trải lạ thường.`
      });
      state.nguoiYeu = null;
      state.daKetHon = false;
      state.hanhPhuc = clampStat(state.hanhPhuc - 22);
    }
  }

  // 5. Hao mòn tài sản (Tỉ lệ nhỏ & nhắc rõ chi phí)
  if (state.taiSan.includes("xe_may") && Math.random() < 0.03) {
    state.tien -= 15e6;
    themNhatKy({
      tuoi: state.tuoi,
      nhan: "TÀI SẢN",
      loai: "normal",
      noiDung: "Chiếc xe máy cũ hỏng nặng bộ máy giữa đường, bạn tốn 15.000.000 đ đại tu lại toàn bộ."
    });
  } else if (state.taiSan.includes("dien_thoai") && Math.random() < 0.04) {
    state.tien -= 8e6;
    themNhatKy({
      tuoi: state.tuoi,
      nhan: "TÀI SẢN",
      loai: "normal",
      noiDung: "Bạn lỡ làm rơi vỡ màn hình điện thoại flagship, tốn 8.000.000 đ thay màn hình chính hãng."
    });
  }

  // 6. Vỡ nợ / Phá sản khi nợ > 1,5 tỷ hoặc âm tiền mặt quá sâu > 300 triệu
  if (state.no > 1.5e9 || state.tien < -300e6) {
    const conTaiSan = state.taiSan.length > 0;
    if (conTaiSan) {
      const biTichThu = state.taiSan.shift();
      const ts = TAI_SAN[biTichThu];
      if (ts && ts.dauAn) state.dauAn = state.dauAn.filter((x) => x !== ts.dauAn);
      const giamNo = Math.round(ts.gia * 0.7);
      state.no = Math.max(0, state.no - giamNo);
      if (state.tien < 0) state.tien += Math.round(ts.gia * 0.3);
      state.traGopNha = 0;
      state.hanhPhuc = clampStat(state.hanhPhuc - 20);
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "SIẾT NỢ",
        loai: "death",
        noiDung: `Áp lực nợ nần quá lớn! Ngân hàng đã phát mãi ${ts.ten} của bạn để cấn trừ ${V(giamNo)} tiền nợ.`
      });
    } else {
      state.nguyenNhanChet = "Bạn kiệt sức và suy sụp hoàn toàn sau cú sốc phá sản vì nợ nần chồng chất.";
      state.danhHieuChet = "Con Nợ Bất Đắc Dĩ";
    }
  }
}

// ============================================================================
// 6. BƯỚC SANG TUỔI MỚI (MỖI NĂM CHỈ 1 POP-UP KỊCH BẢN)
// ============================================================================

function sangTuoiMoi() {
  if (state.dangChoChon || state.daKetThuc) return;

  state.tuoi += 1;
  state.luotHoatDong = 0;
  state.luotNghe = 0;
  state.luotTaiChinh = 0;
  state.luotGiaDinh = 0;
  state.daTatCanhBaoNamNay = false;
  state.demDanhMucHoatDong = { suc_khoe: 0, tri_tue: 0, ngoai_hinh: 0, giai_tri: 0 };

  // Lão hóa tự nhiên theo độ tuổi
  if (state.tuoi > 40 && state.tuoi <= 60) {
    state.sucKhoe = clampStat(state.sucKhoe - 1);
  } else if (state.tuoi > 60) {
    state.sucKhoe = clampStat(state.sucKhoe - randomInt(2, 4));
    state.ngoaiHinh = clampStat(state.ngoaiHinh - 1);
  }

  // Con cái lớn lên mỗi năm
  if (state.conCai && state.conCai.length > 0) {
    state.conCai.forEach((c) => {
      c.tuoi += 1;
    });
  }

  // Vận hành tài chính & đời sống trong năm (chỉ ghi nhật ký, không bật pop-up)
  xuLyVanHanhNam();
  capNhatGiaoDien();

  if (state.nguyenNhanChet) {
    ketThucCuocDoi(state.nguyenNhanChet, state.danhHieuChet);
    return;
  }

  // Kiểm tra cái chết do tuổi già hoặc suy kiệt sức khỏe
  if (state.sucKhoe <= 0) {
    ketThucCuocDoi("Sức khỏe suy kiệt hoàn toàn sau thời gian dài bào mòn cơ thể.", "Ngọn Nến Trước Gió");
    return;
  }

  if (state.tuoi >= 75) {
    const tyLeQuaDoi = (state.tuoi - 73) * 8 + (state.sucKhoe < 35 ? 20 : 0);
    if (randomInt(1, 100) <= tyLeQuaDoi) {
      ketThucCuocDoi(`Bạn ra đi thanh thản trong giấc ngủ ở tuổi ${state.tuoi}, khép lại một hành trình trọn vẹn.`, "Trường Thọ An Nhiên");
      return;
    }
  }

  // 1. Kiểm tra Cột mốc cố định theo tuổi -> Mở Pop-up OK
  const cotMoc = DANH_SACH_SU_KIEN.find(
    (sk) =>
      sk.loai === "cot_moc" &&
      sk.tuoi === state.tuoi &&
      !state.daXayRa.includes(sk.id) &&
      kiemTraDieuKien(sk.dieu_kien)
  );

  if (cotMoc) {
    state.daXayRa.push(cotMoc.id);
    const changes = apDungTacDong(cotMoc.tac_dong, { khongToastTien: true });
    if (cotMoc.id === "nghi_huu_60") state.nghe = null;
    state.hoiKy.push(`${state.tuoi} tuổi: ${cotMoc.noi_dung}`);
    capNhatGiaoDien();

    moPopUpSuKien({
      tuoi: state.tuoi,
      loai: "milestone",
      nhan: "CỘT MỐC",
      noiDung: cotMoc.noi_dung,
      gif: cotMoc.gif,
      icon: cotMoc.icon || "🌟",
      changes,
      onAcknowledge: () => {
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "CỘT MỐC",
          loai: "milestone",
          noiDung: cotMoc.noi_dung,
          changes
        });
        if (state.sucKhoe <= 0) {
          ketThucCuocDoi("Cơ thể không chịu nổi biến cố sức khỏe.", "Mong Manh Như Sương");
        }
      }
    });
    return;
  }

  // 2. Lọc các Tình huống có lựa chọn phù hợp độ tuổi & điều kiện -> Mở Pop-up Lựa chọn
  const ungVienTinhHuong = DANH_SACH_SU_KIEN.filter((sk) => {
    if (sk.loai !== "tinh_huong") return false;
    if (!sk.lap_lai && state.daXayRa.includes(sk.id)) return false;
    if (state.tuoi < sk.tuoi_tu || state.tuoi > sk.tuoi_den) return false;
    return kiemTraDieuKien(sk.dieu_kien);
  });

  if (ungVienTinhHuong.length > 0) {
    ungVienTinhHuong.sort((a, b) => (b.uu_tien || 10) - (a.uu_tien || 10));
    const uuTienCaoNhat = ungVienTinhHuong[0].uu_tien || 10;
    const nhomUuTien = ungVienTinhHuong.filter((sk) => (sk.uu_tien || 10) === uuTienCaoNhat);
    const th = randomFrom(nhomUuTien);

    const tyLe = th.ty_le_xuat_hien ?? 100;
    if (randomInt(1, 100) <= tyLe) {
      state.daXayRa.push(th.id);
      state.tinhHuongHienTai = th;

      const nhan =
        (th.uu_tien || 10) >= 100
          ? "NGÃ RẼ CUỘC ĐỜI"
          : (th.uu_tien || 10) >= 80
            ? "BIẾN CỐ ĐÁNH ĐỔI"
            : "TÌNH HUỐNG";

      moPopUpSuKien({
        tuoi: state.tuoi,
        loai: "situation",
        nhan,
        noiDung: th.noi_dung,
        gif: th.gif,
        icon: th.icon || "❓",
        tinhHuong: th
      });
      return;
    }
  }

  // 3. Sự kiện ngẫu nhiên tự động -> Mở Pop-up OK
  const suKienNgauNhien = DANH_SACH_SU_KIEN.filter((sk) => {
    if (sk.loai !== "ngau_nhien") return false;
    if (!sk.lap_lai && state.daXayRa.includes(sk.id)) return false;
    if (state.tuoi < sk.tuoi_tu || state.tuoi > sk.tuoi_den) return false;
    return kiemTraDieuKien(sk.dieu_kien);
  });

  if (suKienNgauNhien.length > 0) {
    const ev = randomFrom(suKienNgauNhien);
    if (randomInt(1, 100) <= (ev.ty_le_xuat_hien || 35)) {
      state.daXayRa.push(ev.id);
      const changes = apDungTacDong(ev.tac_dong, { khongToastTien: true });
      state.hoiKy.push(`${state.tuoi} tuổi: ${ev.noi_dung}`);
      capNhatGiaoDien();

      moPopUpSuKien({
        tuoi: state.tuoi,
        loai: "milestone",
        nhan: "BẤT NGỜ",
        noiDung: ev.noi_dung,
        gif: ev.gif,
        icon: ev.icon || "🎲",
        changes,
        onAcknowledge: () => {
          themNhatKy({
            tuoi: state.tuoi,
            nhan: "BẤT NGỜ",
            loai: "milestone",
            noiDung: ev.noi_dung,
            changes
          });
          if (state.sucKhoe <= 0) {
            ketThucCuocDoi("Bạn không qua khỏi sau biến cố bất ngờ.", "Số Phận Trớ Trêu");
          }
        }
      });
      return;
    }
  }

  // 4. Mẫu chuyện đời thường theo độ tuổi -> Mở Pop-up OK
  const mauChuyen = chonMauChuyenDoiThuong();
  const text = mauChuyen ? mauChuyen.noi_dung : "Một năm khá yên ả, mọi thứ xung quanh vẫn tiếp diễn theo quỹ đạo quen thuộc.";
  const changes = mauChuyen && mauChuyen.tac_dong ? apDungTacDong(mauChuyen.tac_dong, { khongToastTien: true }) : [];
  capNhatGiaoDien();

  moPopUpSuKien({
    tuoi: state.tuoi,
    loai: "normal",
    nhan: "ĐỜI THƯỜNG",
    noiDung: text,
    gif: mauChuyen ? mauChuyen.gif : "",
    icon: (mauChuyen && mauChuyen.icon) || "📅",
    changes,
    onAcknowledge: () => {
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "ĐỜI THƯỜNG",
        loai: "normal",
        noiDung: text,
        changes
      });
      if (state.sucKhoe <= 0) {
        ketThucCuocDoi("Cơ thể suy kiệt dần theo năm tháng.", "Ngọn Nến Trước Gió");
      }
    }
  });
}

function chonMauChuyenDoiThuong() {
  if (typeof MAU_CHUYEN_DOI_THUONG === "undefined") return null;
  let ds = MAU_CHUYEN_DOI_THUONG.filter(
    (m) => state.tuoi >= m.tuoi_tu && state.tuoi <= m.tuoi_den && !state.mauChuyenDaDung.includes(m.id)
  );
  if (ds.length === 0) {
    ds = MAU_CHUYEN_DOI_THUONG.filter((m) => state.tuoi >= m.tuoi_tu && state.tuoi <= m.tuoi_den);
  }
  if (ds.length === 0) return null;
  const chon = randomFrom(ds);
  state.mauChuyenDaDung.push(chon.id);
  return chon;
}

// ============================================================================
// 7. KIỂM TRA ĐIỀU KIỆN, LỰA CHỌN & ÁP DỤNG TÁC ĐỘNG
// ============================================================================

function kiemTraDieuKien(dk) {
  if (!dk) return true;
  if (dk.suc_khoe_min && state.sucKhoe < dk.suc_khoe_min) return false;
  if (dk.tri_tue_min && state.triTue < dk.tri_tue_min) return false;
  if (dk.ngoai_hinh_min && state.ngoaiHinh < dk.ngoai_hinh_min) return false;
  if (dk.hanh_phuc_min && state.hanhPhuc < dk.hanh_phuc_min) return false;
  if (dk.tien_min && state.tien < dk.tien_min) return false;
  if (dk.co_con && (!state.conCai || state.conCai.length === 0)) return false;
  if (dk.trang_thai_gd === "ket_hon" && !state.daKetHon) return false;

  if (dk.nghe_nghiep && Array.isArray(dk.nghe_nghiep)) {
    const idHienTai = ngheId(state.nghe);
    if (!dk.nghe_nghiep.includes(idHienTai)) return false;
  }

  if (dk.can_dau_an && Array.isArray(dk.can_dau_an)) {
    const duDauAn = dk.can_dau_an.every((da) => state.dauAn.includes(da));
    if (!duDauAn) return false;
  }

  if (dk.cam_dau_an && Array.isArray(dk.cam_dau_an)) {
    const biCam = dk.cam_dau_an.some((da) => state.dauAn.includes(da));
    if (biCam) return false;
  }

  return true;
}

function kiemTraKhoaLuaChon(lc) {
  if (!lc.dieu_kien) return null;
  const dk = lc.dieu_kien;
  if (dk.tri_tue_min && state.triTue < dk.tri_tue_min) {
    return `Cần Trí tuệ >= ${dk.tri_tue_min}`;
  }
  if (dk.ngoai_hinh_min && state.ngoaiHinh < dk.ngoai_hinh_min) {
    return `Cần Ngoại hình >= ${dk.ngoai_hinh_min}`;
  }
  if (dk.suc_khoe_min && state.sucKhoe < dk.suc_khoe_min) {
    return `Cần Sức khỏe >= ${dk.suc_khoe_min}`;
  }
  if (dk.tien_min && state.tien < dk.tien_min) {
    return `Cần ${TRIEU(dk.tien_min)} tiền mặt`;
  }
  return null;
}

function apDungTacDong(td, tuyChon = {}) {
  if (!td) return [];
  const changes = [];

  if (td.suc_khoe) {
    state.sucKhoe = clampStat(state.sucKhoe + td.suc_khoe);
    changes.push({ label: "Sức khỏe", val: td.suc_khoe, positive: td.suc_khoe > 0 });
  }
  if (td.tri_tue) {
    state.triTue = clampStat(state.triTue + td.tri_tue);
    changes.push({ label: "Trí tuệ", val: td.tri_tue, positive: td.tri_tue > 0 });
  }
  if (td.ngoai_hinh) {
    state.ngoaiHinh = clampStat(state.ngoaiHinh + td.ngoai_hinh);
    changes.push({ label: "Ngoại hình", val: td.ngoai_hinh, positive: td.ngoai_hinh > 0 });
  }
  if (td.hanh_phuc) {
    state.hanhPhuc = clampStat(state.hanhPhuc + td.hanh_phuc);
    changes.push({ label: "Hạnh phúc", val: td.hanh_phuc, positive: td.hanh_phuc > 0 });
  }
  if (td.tien) {
    const delta = Array.isArray(td.tien) ? randomInt(td.tien[0], td.tien[1]) : td.tien;
    state.tien += delta;
    const nhanTien = td.ly_do_tien || (delta > 0 ? "Thu nhập thêm" : "Chi tiêu");
    changes.push({ label: nhanTien, text: (delta > 0 ? "+" : "-") + V(Math.abs(delta)), positive: delta > 0 });
    if (!tuyChon.khongToastTien) {
      hienToast(
        (delta > 0 ? `💰 +${V(delta)}` : `💸 -${V(Math.abs(delta))}`) + (td.ly_do_tien ? ` (${td.ly_do_tien})` : ""),
        delta > 0 ? "pos" : "neg"
      );
    }
  }
  if (td.no) {
    state.no += td.no;
    changes.push({ label: "Dư nợ ngân hàng", text: (td.no > 0 ? "+" : "-") + V(Math.abs(td.no)), positive: td.no < 0 });
  }
  if (td.that_nghiep) state.thatNghiep += td.that_nghiep;
  if (td.tinh_cam && state.nguoiYeu) {
    state.nguoiYeu.tinhCam = clampStat(state.nguoiYeu.tinhCam + td.tinh_cam);
    changes.push({ label: "Tình cảm", val: td.tinh_cam, positive: td.tinh_cam > 0 });
  }
  if (td.quan_he_bo_me) {
    state.quanHeBoMe = clampStat(state.quanHeBoMe + td.quan_he_bo_me);
    changes.push({ label: "Gắn kết gia đình", val: td.quan_he_bo_me, positive: td.quan_he_bo_me > 0 });
  }
  return changes;
}

function xuLyLuaChon(tinhHuong, indexLuaChon) {
  const lc = tinhHuong.lua_chon[indexLuaChon];
  if (!lc) return;

  // Ghi lại bối cảnh tình huống vào dòng nhật ký sau khi người chơi chốt lựa chọn
  themNhatKy({
    tuoi: state.tuoi,
    nhan: "TÌNH HUỐNG",
    loai: "situation",
    noiDung: tinhHuong.noi_dung
  });

  if (lc.them_dau_an && !state.dauAn.includes(lc.them_dau_an)) {
    state.dauAn.push(lc.them_dau_an);
  }
  if (lc.xoa_dau_an) {
    state.dauAn = state.dauAn.filter((x) => x !== lc.xoa_dau_an);
  }
  if (lc.mua) {
    muaTaiSan(lc.mua, lc.tra_gop);
  } else if (lc.nhan_tai_san) {
    nhanTaiSan(lc.nhan_tai_san);
  }
  if (lc.mat_tai_san) {
    const ts = TAI_SAN[lc.mat_tai_san];
    state.taiSan = state.taiSan.filter((x) => x !== lc.mat_tai_san);
    if (ts && ts.dauAn) state.dauAn = state.dauAn.filter((x) => x !== ts.dauAn);
  }
  if (lc.thang_chuc && state.nghe) {
    state.nghe.cap = Math.min(5, (state.nghe.cap || 0) + 1);
  }
  if (lc.nhan_offer_sg) {
    state.luongBonus = (state.luongBonus || 0) + 180e6;
    if (!state.nghe) {
      state.nghe = { id: "quan_ly_sg", ten: "Chuyên viên cấp cao", icon: "🏢", luong: 220e6, thangTien: true, cap: 1, dk: {}, tac_dong: { suc_khoe: -3 } };
    }
  }
  if (lc.mo_quan) {
    state.chuQuan = true;
  }
  if (lc.ky_uc_npc && state.nguoiYeu) {
    state.nguoiYeu.kyUc.push(lc.ky_uc_npc);
  }
  if (lc.ky_uc_con && state.conCai.length > 0) {
    state.conCai[0].kyUc.push(lc.ky_uc_con);
  }

  const changes = apDungTacDong(lc.tac_dong, { khongToastTien: true });
  capNhatGiaoDien();

  const biChet = lc.ty_le_chet && randomInt(1, 100) <= lc.ty_le_chet;

  if (biChet) {
    const noiDungChet = lc.ket_qua_chet || lc.ket_qua;
    themNhatKy({
      tuoi: state.tuoi,
      nhan: "BIẾN CỐ NGHIÊM TRỌNG",
      loai: "death",
      noiDung: `Bạn chọn: "${lc.nhan}".\n${noiDungChet}`,
      changes
    });
    state.hoiKy.push(`${state.tuoi} tuổi: ${noiDungChet}`);
    ketThucCuocDoi(noiDungChet, lc.danh_hieu_chet || "Định Mệnh Nghiệt Ngã");
    return;
  }

  themNhatKy({
    tuoi: state.tuoi,
    nhan: "KẾT QUẢ",
    loai: "result",
    noiDung: `Bạn chọn: "${lc.nhan}".\n${lc.ket_qua}`,
    changes
  });

  state.hoiKy.push(`${state.tuoi} tuổi: ${lc.ket_qua}`);

  if (state.sucKhoe <= 0) {
    ketThucCuocDoi("Sức khỏe chạm đáy sau quyết định đầy rủi ro.", "Đánh Đổi Sinh Mệnh");
    return;
  }

  state.dangChoChon = false;
  state.tinhHuongHienTai = null;
  hienNutSangTuoi();
}

// ============================================================================
// 8. ĐIỀU KHIỂN HÀNH ĐỘNG GỌN GÀNG Ở THANH DƯỚI
// ============================================================================

function hienNutSangTuoi() {
  const controls = document.getElementById("controls-area");
  controls.innerHTML = "";

  // Khi đang mở Pop-up sự kiện (OK hoặc Tình huống), hiển thị thông báo chờ xử lý
  if (state.dangChoChon) {
    const waitNote = document.createElement("div");
    waitNote.className = "meta-line";
    waitNote.style.textAlign = "center";
    waitNote.style.padding = "4px 0";
    waitNote.textContent = "Đang có sự kiện trong năm — hãy hoàn tất cửa sổ thông báo trên màn hình.";
    controls.appendChild(waitNote);
    return;
  }

  const row = document.createElement("div");
  row.className = "btn-row";
  row.appendChild(taoNutMenu("🛍️ Hoạt động", () => moMenu("hoat_dong")));
  if (state.tuoi >= 16) row.appendChild(taoNutMenu("💕 Gia đình", () => moMenu("gia_dinh")));
  if (state.tuoi >= 18) {
    row.appendChild(taoNutMenu("💼 Nghề nghiệp", () => moMenu("nghe")));
    row.appendChild(taoNutMenu("💰 Tài chính", () => moMenu("tai_chinh")));
  }
  controls.appendChild(row);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-primary btn-large";
  btn.textContent = `Bước sang tuổi ${state.tuoi + 1} →`;
  btn.onclick = sangTuoiMoi;
  controls.appendChild(btn);
}

function taoNutMenu(nhan, fn) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-outline";
  btn.textContent = nhan;
  btn.onclick = fn;
  return btn;
}

// ============================================================================
// 9. TÀI SẢN, MENU HOẠT ĐỘNG PHÂN CẤP, GIA ĐÌNH, NGHỀ NGHIỆP & TÀI CHÍNH
// ============================================================================

function nhanTaiSan(id) {
  const ts = TAI_SAN[id];
  if (!ts || state.taiSan.includes(id)) return false;
  state.taiSan.push(id);
  if (ts.dauAn && !state.dauAn.includes(ts.dauAn)) state.dauAn.push(ts.dauAn);
  return true;
}

function muaTaiSan(id, traGop) {
  const ts = TAI_SAN[id];
  if (!ts || state.taiSan.includes(id)) return false;
  const traTruoc = traGop ? Math.round(ts.gia * 0.2) : ts.gia;
  if (state.tien < traTruoc) return false;
  state.tien -= traTruoc;
  if (traGop) {
    state.no += ts.gia - traTruoc;
    if (id === "chung_cu") state.traGopNha = 80e6;
  }
  return nhanTaiSan(id);
}
function banTaiSan(id) {
  const ts = TAI_SAN[id];
  if (!ts || !state.taiSan.includes(id)) return false;
  if (id === "chung_cu" && state.traGopNha > 0 && state.no > 0) return false;

  const tienThuVe = Math.round(ts.gia * 0.7);
  state.taiSan = state.taiSan.filter((x) => x !== id);
  if (ts.dauAn) state.dauAn = state.dauAn.filter((x) => x !== ts.dauAn);
  state.tien += tienThuVe;
  return tienThuVe;
}
function moMenu(loai, subTab) {
  const title = document.getElementById("menu-title");
  const body = document.getElementById("menu-body");
  body.innerHTML = "";
  if (loai === "hoat_dong") {
    title.textContent = "🛍️ Hoạt động & Mua sắm";
    renderMenuHoatDong(body, subTab || null);
  }
  if (loai === "gia_dinh") {
    title.textContent = "💕 Quan hệ & Gia đình";
    renderMenuGiaDinh(body);
  }
  if (loai === "nghe") {
    title.textContent = "💼 Sự nghiệp & Nghề nghiệp";
    renderMenuNghe(body);
  }
  if (loai === "tai_chinh") {
    title.textContent = "💰 Tài chính, Tiết kiệm & Đầu tư";
    renderMenuTaiChinh(body);
  }
  document.getElementById("modal-menu").classList.remove("hidden");
}

function dongMenu() {
  document.getElementById("modal-menu").classList.add("hidden");
}

function sauKhiThaoTac(loaiMenu, subTab) {
  capNhatGiaoDien();
  if (state.sucKhoe <= 0) {
    dongMenu();
    dongPopUpChiGiaoDien();
    ketThucCuocDoi("Sức khỏe suy kiệt do hoạt động quá sức.", "Ngọn Nến Trước Gió");
    return;
  }
  if (popUpHienTai && popUpHienTai.tinhHuong) {
    capNhatPopUpTinhHuong();
  } else {
    hienNutSangTuoi();
  }
  if (loaiMenu) moMenu(loaiMenu, subTab);
}

// --- MENU 1: HOẠT ĐỘNG & MUA SẮM PHÂN CẤP ---
function renderMenuHoatDong(body, danhMucChon) {
  body.innerHTML = "";
  const conLuot = Math.max(0, 3 - state.luotHoatDong);

  if (!danhMucChon) {
    body.innerHTML = `<p class="modal-desc">Bạn còn <strong>${conLuot}/3</strong> lượt hoạt động trong năm ${state.tuoi} tuổi. Hãy chọn một nhóm hoạt động:</p>`;
    const cacNhom = [
      { id: "suc_khoe", icon: "💪", ten: "Rèn luyện Sức khỏe", moTa: "Chạy bộ, tập Gym, khám bệnh, dinh dưỡng" },
      { id: "tri_tue", icon: "📚", ten: "Học tập & Trí tuệ", moTa: "Đọc sách, học ngoại ngữ, đào tạo chuyên sâu" },
      { id: "ngoai_hinh", icon: "✨", ten: "Chăm sóc Ngoại hình", moTa: "Cắt tóc, thời trang, liệu trình Spa" },
      { id: "giai_tri", icon: "🎮", ten: "Giải trí & Tinh thần", moTa: "Thư giãn, cà phê, du lịch, concert Idol" },
      { id: "mua_sam", icon: "🛒", ten: "Mua sắm Tài sản", moTa: "Xe máy, điện thoại flagship, chung cư, ô tô" },
      { id: "tai_san_cua_toi", icon: "💎", ten: "Tài sản của tôi", moTa: `Đang sở hữu ${state.taiSan.length + (state.chuQuan ? 1 : 0)} tài sản • Xem & thanh lý` }
    ];

    cacNhom.forEach((nhom) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-item";
      btn.innerHTML = `
        <span class="shop-icon">${nhom.icon}</span>
        <span class="shop-text">
          <strong>${nhom.ten}</strong>
          <small>${nhom.moTa}</small>
        </span>
        <span class="shop-arrow">›</span>
      `;
      btn.onclick = () => renderMenuHoatDong(body, nhom.id);
      body.appendChild(btn);
    });
    return;
  }

  // Thanh điều hướng quay lại
  const nav = document.createElement("div");
  nav.className = "menu-nav-bar";
  nav.innerHTML = `<button type="button" class="back-btn">← Quay lại danh mục</button><span class="breadcrumb-text">Còn ${conLuot}/3 lượt</span>`;
  nav.querySelector(".back-btn").onclick = () => renderMenuHoatDong(body, null);
  body.appendChild(nav);

  // --- MỤC MỚI: TÀI SẢN CỦA TÔI ---
  if (danhMucChon === "tai_san_cua_toi") {
    const tongGiaTri = state.taiSan.reduce((sum, id) => sum + (TAI_SAN[id]?.gia || 0), 0) + (state.chuQuan ? 300e6 : 0);
    const tongDuyTri = state.taiSan.reduce((sum, id) => sum + (TAI_SAN[id]?.duyTri || 0), 0);

    const summary = document.createElement("p");
    summary.className = "modal-desc";
    summary.innerHTML = `Tổng giá trị tài sản: <strong>${V(tongGiaTri)}</strong> • Phí duy trì: <strong>${V(tongDuyTri)}/năm</strong>`;
    body.appendChild(summary);

    if (state.taiSan.length === 0 && !state.chuQuan) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "shop-item";
      emptyBox.style.cursor = "default";
      emptyBox.innerHTML = `
        <span class="shop-icon">📭</span>
        <span class="shop-text">
          <strong>Chưa có tài sản nào</strong>
          <small>Hãy tích lũy thu nhập và ghé mục Mua sắm Tài sản để sắm sửa nhé.</small>
        </span>
      `;
      body.appendChild(emptyBox);

      const goShopBtn = document.createElement("button");
      goShopBtn.type = "button";
      goShopBtn.className = "btn btn-primary";
      goShopBtn.textContent = "🛒 Đi tới Mua sắm Tài sản";
      goShopBtn.onclick = () => renderMenuHoatDong(body, "mua_sam");
      body.appendChild(goShopBtn);
      return;
    }

    state.taiSan.forEach((id) => {
      const ts = TAI_SAN[id];
      if (!ts) return;
      const dangTraGop = id === "chung_cu" && state.traGopNha > 0 && state.no > 0;
      const giaThanhLy = Math.round(ts.gia * 0.7);

      const card = document.createElement("div");
      card.className = "shop-item is-owned";
      card.style.cursor = "default";
      card.innerHTML = `
        <span class="shop-icon">${ts.icon}</span>
        <span class="shop-text">
          <strong>${ts.ten} (Giá gốc: ${V(ts.gia)})</strong>
          <small>${ts.moTa} • Duy trì: ${V(ts.duyTri)}/năm</small>
          ${dangTraGop ? "<em>🔒 Đang trả góp ngân hàng (Chưa thể bán)</em>" : `<em>Giá bán thanh lý (70%): ${V(giaThanhLy)}</em>`}
        </span>
      `;

      const sellBtn = document.createElement("button");
      sellBtn.type = "button";
      sellBtn.className = "btn btn-outline btn-small";
      sellBtn.style.padding = "6px 10px";
      sellBtn.style.flexShrink = "0";
      sellBtn.textContent = "Bán";
      sellBtn.disabled = dangTraGop;
      sellBtn.onclick = () => {
        const nhanDuoc = banTaiSan(id);
        if (nhanDuoc) {
          themNhatKy({
            tuoi: state.tuoi,
            nhan: "THANH LÝ TÀI SẢN",
            loai: "normal",
            noiDung: `Bạn đã bán thanh lý ${ts.ten} và thu về ${V(nhanDuoc)}.`
          });
          hienToast(`💵 Đã bán ${ts.ten} (+${V(nhanDuoc)})`, "pos");
          sauKhiThaoTac("hoat_dong", "tai_san_cua_toi");
        }
      };

      card.appendChild(sellBtn);
      body.appendChild(card);
    });

    if (state.chuQuan) {
      const quanCard = document.createElement("div");
      quanCard.className = "shop-item is-owned";
      quanCard.style.cursor = "default";
      quanCard.innerHTML = `
        <span class="shop-icon">🏪</span>
        <span class="shop-text">
          <strong>Quán kinh doanh riêng (Vốn: ${V(300e6)})</strong>
          <small>Tạo lợi nhuận thụ động khoảng 80 – 220 Triệu/năm</small>
        </span>
      `;
      body.appendChild(quanCard);
    }
    return;
  }

if (danhMucChon === "mua_sam") {
    Object.values(TAI_SAN).forEach((ts) => {
      const daCo = state.taiSan.includes(ts.id);
      const duTuoi = state.tuoi >= 18;
      const duTien = state.tien >= ts.gia;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "shop-item" + (daCo ? " is-owned" : !duTuoi || !duTien || conLuot <= 0 ? " is-locked" : "");
      btn.disabled = daCo || !duTuoi || !duTien || conLuot <= 0;
      btn.innerHTML = `
        <span class="shop-icon">${ts.icon}</span>
        <span class="shop-text">
          <strong>${ts.ten} — ${daCo ? "Đã sở hữu" : V(ts.gia)}</strong>
          <small>${ts.moTa} • Phí duy trì: ${V(ts.duyTri)}/năm</small>
          ${!duTuoi ? "<em>Cần đủ 18 tuổi để đứng tên sở hữu</em>" : !daCo && !duTien ? "<em>Số dư tài khoản không đủ</em>" : ""}
        </span>
      `;
      btn.onclick = () => {
        if (muaTaiSan(ts.id, false)) {
          state.luotHoatDong += 1;
          themNhatKy({
            tuoi: state.tuoi,
            nhan: "MUA SẮM",
            loai: "normal",
            noiDung: `Bạn đã chi ${V(ts.gia)} mua sắm ${ts.ten}.`
          });
          sauKhiThaoTac("hoat_dong", "mua_sam");
        }
      };
      body.appendChild(btn);
    });
    return;
  }

  const dsMuc = HOAT_DONG.filter((hd) => hd.danhMuc === danhMucChon);
  dsMuc.forEach((hd) => {
    const duTuoi = state.tuoi >= hd.tuoiMin;
    const duTien = state.tien >= hd.chiPhi;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shop-item" + (!duTuoi || !duTien || conLuot <= 0 ? " is-locked" : "");
    btn.disabled = !duTuoi || !duTien || conLuot <= 0;
    const giaText = hd.chiPhi > 0 ? V(hd.chiPhi) : "Miễn phí";
    btn.innerHTML = `
      <span class="shop-icon">${hd.icon}</span>
      <span class="shop-text">
        <strong>${hd.ten} — ${giaText}</strong>
        <small>${hd.moTa}</small>
        ${!duTuoi ? `<em>Cần từ ${hd.tuoiMin} tuổi</em>` : !duTien ? "<em>Không đủ tiền mặt</em>" : ""}
      </span>
    `;
    btn.onclick = () => {
      if (state.luotHoatDong >= 3 || state.tien < hd.chiPhi) return;
      state.tien -= hd.chiPhi;
      state.luotHoatDong += 1;
      state.demDanhMucHoatDong[danhMucChon] = (state.demDanhMucHoatDong[danhMucChon] || 0) + 1;

      if (hd.dauAn && !state.dauAn.includes(hd.dauAn)) {
        state.dauAn.push(hd.dauAn);
      }

      // Kiểm tra lạm dụng (> 2 lần cùng 1 nhóm trong năm)
      if (state.demDanhMucHoatDong[danhMucChon] >= 3 && Math.random() < 0.65) {
        const loiSuCo = randomFrom(SU_CO_LAM_DUNG[danhMucChon]);
        const changes = apDungTacDong({ suc_khoe: -7, hanh_phuc: -5 }, { khongToastTien: true });
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "QUÁ SỨC",
          loai: "death",
          noiDung: `Bạn thực hiện "${hd.ten}" quá nhiều lần trong cùng một năm. ${loiSuCo}`,
          changes
        });
      } else {
        const changes = apDungTacDong(hd.tac_dong, { khongToastTien: true });
        if (hd.chiPhi > 0) {
          changes.push({ label: "Chi phí", text: "-" + V(hd.chiPhi), positive: false });
        }
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "HOẠT ĐỘNG",
          loai: "normal",
          noiDung: `Bạn dành thời gian ${hd.ten.toLowerCase()}.`,
          changes
        });
      }
      sauKhiThaoTac("hoat_dong", danhMucChon);
    };
    body.appendChild(btn);
  });
}

// --- MENU 2: QUAN HỆ & GIA ĐÌNH ---
function renderMenuGiaDinh(body) {
  const conLuot = Math.max(0, 1 - state.luotGiaDinh);
  body.innerHTML = `<p class="modal-desc">Gắn kết với bố mẹ: <strong>${state.quanHeBoMe}%</strong> • Lượt tương tác gia đình năm nay: <strong>${conLuot}/1</strong></p>`;

  // Nút thăm hỏi bố mẹ
  const btnBoMe = document.createElement("button");
  btnBoMe.type = "button";
  btnBoMe.className = "shop-item" + (conLuot <= 0 ? " is-locked" : "");
  btnBoMe.disabled = conLuot <= 0;
  btnBoMe.innerHTML = `
    <span class="shop-icon">🏡</span>
    <span class="shop-text">
      <strong>Về thăm & trò chuyện cùng bố mẹ</strong>
      <small>Bồi đắp tình cảm gia đình (+8% gắn kết, +4 Hạnh phúc)</small>
    </span>
  `;
  btnBoMe.onclick = () => {
    state.luotGiaDinh += 1;
    const changes = apDungTacDong({ quan_he_bo_me: 8, hanh_phuc: 4 });
    themNhatKy({
      tuoi: state.tuoi,
      nhan: "GIA ĐÌNH",
      loai: "family",
      noiDung: "Bạn dành thời gian ăn cơm và trò chuyện tâm tình cùng bố mẹ.",
      changes
    });
    sauKhiThaoTac("gia_dinh");
  };
  body.appendChild(btnBoMe);

  // Khu vực Tình yêu / Hôn nhân
  if (!state.nguoiYeu) {
    const btnTim = document.createElement("button");
    btnTim.type = "button";
    btnTim.className = "shop-item" + (conLuot <= 0 ? " is-locked" : "");
    btnTim.disabled = conLuot <= 0;
    btnTim.innerHTML = `
      <span class="shop-icon">💘</span>
      <span class="shop-text">
        <strong>Mở lòng tìm kiếm một nửa</strong>
        <small>Làm quen và bắt đầu hẹn hò (Cần từ 16 tuổi)</small>
      </span>
    `;
    btnTim.onclick = () => {
      state.luotGiaDinh += 1;
      const gioiTinhNy = state.gioiTinh === "Nam" ? "Nữ" : "Nam";
      const tenNy = gioiTinhNy === "Nam" ? randomFrom(TEN_NGUOI_YEU_NAM) : randomFrom(TEN_NGUOI_YEU_NU);
      state.nguoiYeu = {
        ten: tenNy,
        gioiTinh: gioiTinhNy,
        tuoi: Math.max(16, state.tuoi + randomInt(-2, 2)),
        tinhCam: randomInt(60, 75),
        kyUc: []
      };
      const changes = apDungTacDong({ hanh_phuc: 10 });
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "TÌNH YÊU",
        loai: "family",
        noiDung: `Bạn tình cờ quen biết ${tenNy} (${state.nguoiYeu.tuoi} tuổi). Hai người nhanh chóng nảy sinh tình cảm và chính thức hẹn hò!`,
        changes
      });
      state.hoiKy.push(`${state.tuoi} tuổi: Bắt đầu hẹn hò với ${tenNy}.`);
      sauKhiThaoTac("gia_dinh");
    };
    body.appendChild(btnTim);
  } else {
    const ny = state.nguoiYeu;
    const card = document.createElement("div");
    card.className = "npc-card";
    card.innerHTML = `
      <div class="npc-avatar">${veNhanVat(ny.gioiTinh, ny.tuoi, ny.tinhCam)}</div>
      <div class="npc-info">
        <strong>${ny.ten} (${ny.tuoi} tuổi)</strong>
        <small>${state.daKetHon ? "Vợ / Chồng" : "Người yêu"}</small>
        <div class="love-meter">
          <span>❤️ ${ny.tinhCam}%</span>
          <div class="love-track"><div class="love-fill" style="width:${ny.tinhCam}%"></div></div>
        </div>
      </div>
    `;
    body.appendChild(card);

    // Hẹn hò hâm nóng tình cảm
    const btnHenHo = document.createElement("button");
    btnHenHo.type = "button";
    btnHenHo.className = "shop-item" + (conLuot <= 0 || state.tien < 2e6 ? " is-locked" : "");
    btnHenHo.disabled = conLuot <= 0 || state.tien < 2e6;
    btnHenHo.innerHTML = `
      <span class="shop-icon">💐</span>
      <span class="shop-text">
        <strong>Hẹn hò lãng mạn cùng ${ny.ten} — ${V(2e6)}</strong>
        <small>Tăng +12% tình cảm & +6 Hạnh phúc</small>
      </span>
    `;
    btnHenHo.onclick = () => {
      state.luotGiaDinh += 1;
      state.tien -= 2e6;
      const changes = apDungTacDong({ tinh_cam: 12, hanh_phuc: 6 });
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "TÌNH CẢM",
        loai: "family",
        noiDung: `Bạn và ${ny.ten} có một buổi tối hẹn hò ấm áp bên nhau.`,
        changes
      });
      sauKhiThaoTac("gia_dinh");
    };
    body.appendChild(btnHenHo);

    // Cầu hôn & Kết hôn
    if (!state.daKetHon && state.tuoi >= 20) {
      const duDieuKienCuoi = ny.tinhCam >= 80 && state.tien >= 50e6;
      const btnCuoi = document.createElement("button");
      btnCuoi.type = "button";
      btnCuoi.className = "shop-item" + (conLuot <= 0 || !duDieuKienCuoi ? " is-locked" : "");
      btnCuoi.disabled = conLuot <= 0 || !duDieuKienCuoi;
      btnCuoi.innerHTML = `
        <span class="shop-icon">💍</span>
        <span class="shop-text">
          <strong>Cầu hôn & Tổ chức lễ cưới — ${V(50e6)}</strong>
          <small>Cần từ 20 tuổi & Tình cảm ≥ 80% (Hiện tại: ${ny.tinhCam}%)</small>
        </span>
      `;
      btnCuoi.onclick = () => {
        state.luotGiaDinh += 1;
        state.tien -= 50e6;
        state.daKetHon = true;
        ny.tinhCam = clampStat(ny.tinhCam + 15);
        const changes = apDungTacDong({ hanh_phuc: 20 });
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "KẾT HÔN",
          loai: "milestone",
          noiDung: `Trước sự chúc phúc của hai bên gia đình, bạn và ${ny.ten} chính thức về chung một nhà!`,
          changes
        });
        state.hoiKy.push(`${state.tuoi} tuổi: Kết hôn cùng ${ny.ten}.`);
        sauKhiThaoTac("gia_dinh");
      };
      body.appendChild(btnCuoi);
    }

    // Sinh con
    if (state.daKetHon && state.tuoi <= 48 && state.conCai.length < 3) {
      const duDieuKienCon = ny.tinhCam >= 75 && state.tien >= 30e6;
      const btnSinhCon = document.createElement("button");
      btnSinhCon.type = "button";
      btnSinhCon.className = "shop-item" + (conLuot <= 0 || !duDieuKienCon ? " is-locked" : "");
      btnSinhCon.disabled = conLuot <= 0 || !duDieuKienCon;
      btnSinhCon.innerHTML = `
        <span class="shop-icon">👶</span>
        <span class="shop-text">
          <strong>Sinh con đầu lòng / thêm con — ${V(30e6)}</strong>
          <small>Chi phí sinh nở & sắm sửa ban đầu (Tối đa 3 con, cần Tình cảm ≥ 75%)</small>
        </span>
      `;
      btnSinhCon.onclick = () => {
        state.luotGiaDinh += 1;
        state.tien -= 30e6;
        const gtCon = Math.random() < 0.5 ? "Nam" : "Nữ";
        const tenCon = gtCon === "Nam" ? randomFrom(TEN_CON_TRAI) : randomFrom(TEN_CON_GAI);
        state.conCai.push({ ten: tenCon, gioiTinh: gtCon, tuoi: 0, kyUc: [] });
        const changes = apDungTacDong({ hanh_phuc: 22, suc_khoe: -4 });
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "ĐÓN THÀNH VIÊN MỚI",
          loai: "milestone",
          noiDung: `Tiếng khóc chào đời của ${tenCon} vang lên! Bạn và ${ny.ten} chính thức lên chức bố mẹ.`,
          changes
        });
        state.hoiKy.push(`${state.tuoi} tuổi: Đón con (${tenCon}) chào đời.`);
        sauKhiThaoTac("gia_dinh");
      };
      body.appendChild(btnSinhCon);
    }
  }

  // Danh sách con cái
  if (state.conCai.length > 0) {
    const h = document.createElement("h4");
    h.className = "shop-group";
    h.textContent = "Con cái của bạn";
    body.appendChild(h);

    state.conCai.forEach((con) => {
      const cCard = document.createElement("div");
      cCard.className = "npc-card";
      cCard.innerHTML = `
        <div class="npc-avatar">${veNhanVat(con.gioiTinh, con.tuoi, 85)}</div>
        <div class="npc-info">
          <strong>${con.ten} (${con.tuoi} tuổi)</strong>
          <small>${con.gioiTinh === "Nam" ? "Con trai" : "Con gái"}</small>
        </div>
      `;
      body.appendChild(cCard);
    });
  }
}

// --- MENU 3: SỰ NGHIỆP & NGHỀ NGHIỆP ---
function renderMenuNghe(body) {
  const conLuot = Math.max(0, 1 - state.luotNghe);
  const dangHocDH = state.dauAn.includes("sinh_vien") && state.tuoi < 22;

  let trangThaiText = `Nghề hiện tại: <strong>${ngheTen(state.nghe)}</strong> • Lượt sự nghiệp năm nay: <strong>${conLuot}/1</strong>`;
  if (dangHocDH) {
    trangThaiText += `<br/><span style="color:var(--choice)">🎓 Bạn đang học Đại học (Tốt nghiệp năm 22 tuổi để mở khóa Giáo viên, Lập trình viên, Bác sĩ).</span>`;
  }
  body.innerHTML = `<p class="modal-desc">${trangThaiText}</p>`;

  if (state.tuoi >= 60) {
    body.innerHTML += `<p class="modal-desc">Bạn đã đến tuổi nghỉ hưu an nhàn và nhận lương hưu hằng năm.</p>`;
    return;
  }

  if (state.nghe) {
    const btnLamThem = document.createElement("button");
    btnLamThem.type = "button";
    btnLamThem.className = "shop-item" + (conLuot <= 0 ? " is-locked" : "");
    btnLamThem.disabled = conLuot <= 0;
    btnLamThem.innerHTML = `
      <span class="shop-icon">🔥</span>
      <span class="shop-text">
        <strong>Nỗ lực tăng ca & nhận dự án ngoài</strong>
        <small>Kiếm thêm thu nhập nóng năm nay (-4 Sức khỏe)</small>
      </span>
    `;
    btnLamThem.onclick = () => {
      state.luotNghe += 1;
      const thuong = Math.round((state.nghe.luong || 100e6) * 0.25);
      const changes = apDungTacDong({ tien: thuong, ly_do_tien: "Thưởng tăng ca & dự án ngoài", suc_khoe: -4 });
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "SỰ NGHIỆP",
        loai: "normal",
        noiDung: `Bạn chăm chỉ tăng ca và hoàn thành xuất sắc dự án ngoài giờ.`,
        changes
      });
      sauKhiThaoTac("nghe");
    };
    body.appendChild(btnLamThem);

    if (state.nghe.thangTien && (state.nghe.cap || 0) < 5) {
      const capTiep = (state.nghe.cap || 0) + 1;
      const triTueCan = 50 + capTiep * 8;
      const duDieuKien = state.triTue >= triTueCan;
      const btnThangChuc = document.createElement("button");
      btnThangChuc.type = "button";
      btnThangChuc.className = "shop-item" + (conLuot <= 0 || !duDieuKien ? " is-locked" : "");
      btnThangChuc.disabled = conLuot <= 0 || !duDieuKien;
      btnThangChuc.innerHTML = `
        <span class="shop-icon">🎖️</span>
        <span class="shop-text">
          <strong>Xin xét duyệt thăng cấp lên ${CAP_BAC[capTiep]}</strong>
          <small>Tăng hệ số lương lên ${HE_SO_CAP[capTiep]}x (Cần Trí tuệ ≥ ${triTueCan})</small>
        </span>
      `;
      btnThangChuc.onclick = () => {
        state.luotNghe += 1;
        state.nghe.cap = capTiep;
        const changes = apDungTacDong({ hanh_phuc: 8 });
        themNhatKy({
          tuoi: state.tuoi,
          nhan: "THĂNG TIẾN",
          loai: "milestone",
          noiDung: `Năng lực của bạn được công nhận! Bạn chính thức lên chức ${CAP_BAC[capTiep]}.`,
          changes
        });
        state.hoiKy.push(`${state.tuoi} tuổi: Thăng chức lên ${CAP_BAC[capTiep]}.`);
        sauKhiThaoTac("nghe");
      };
      body.appendChild(btnThangChuc);
    }
  }

  const h = document.createElement("h4");
  h.className = "shop-group";
  h.textContent = "Danh sách nghề nghiệp ứng tuyển";
  body.appendChild(h);

  NGHE.forEach((n) => {
    const dangLam = ngheId(state.nghe) === n.id;
    let lyDo = "";
    if (n.dk.dau_an === "sinh_vien") {
      if (!state.dauAn.includes("sinh_vien")) lyDo = "Cần đỗ Đại học năm 18 tuổi";
      else if (state.tuoi < 22) lyDo = `Đang học ĐH (Tốt nghiệp năm 22 tuổi)`;
    }
    if (!lyDo && n.dk.tri_tue && state.triTue < n.dk.tri_tue) lyDo = `Cần Trí tuệ ≥ ${n.dk.tri_tue}`;
    if (!lyDo && n.dk.suc_khoe && state.sucKhoe < n.dk.suc_khoe) lyDo = `Cần Sức khỏe ≥ ${n.dk.suc_khoe}`;
    if (!lyDo && n.dk.ngoai_hinh && state.ngoaiHinh < n.dk.ngoai_hinh) lyDo = `Cần Ngoại hình ≥ ${n.dk.ngoai_hinh}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shop-item" + (dangLam ? " is-owned" : lyDo || conLuot <= 0 ? " is-locked" : "");
    btn.disabled = dangLam || Boolean(lyDo) || conLuot <= 0;
    btn.innerHTML = `
      <span class="shop-icon">${n.icon}</span>
      <span class="shop-text">
        <strong>${n.ten} — ${V(n.luong)}/năm ${dangLam ? "(Đang làm)" : ""}</strong>
        <small>${n.thangTien ? "Có lộ trình thăng tiến" : "Thu nhập tự do"} ${n.bienDong ? "• Thu nhập biến động" : ""}</small>
        ${lyDo ? `<em>🔒 ${lyDo}</em>` : ""}
      </span>
    `;
    btn.onclick = () => {
      state.luotNghe += 1;
      state.nghe = { ...n, cap: 0 };
      state.thatNghiep = 0;
      themNhatKy({
        tuoi: state.tuoi,
        nhan: "NGHỀ NGHIỆP",
        loai: "milestone",
        noiDung: `Bạn trúng tuyển và bắt đầu công việc ${n.ten} với mức thu nhập khởi điểm ${V(n.luong)}/năm.`
      });
      state.hoiKy.push(`${state.tuoi} tuổi: Bắt đầu làm ${n.ten}.`);
      sauKhiThaoTac("nghe");
    };
    body.appendChild(btn);
  });
}

// --- MENU 4: TÀI CHÍNH, TIẾT KIỆM & ĐẦU TƯ ---
function renderMenuTaiChinh(body) {
  body.innerHTML = `<p class="modal-desc">Tiền mặt: <strong>${V(state.tien)}</strong> • Tiết kiệm: <strong>${V(state.tietKiem)}</strong> • Nợ: <strong>${V(state.no)}</strong></p>`;

  const h1 = document.createElement("h4");
  h1.className = "shop-group";
  h1.textContent = "Ngân hàng (Gửi tiết kiệm 5%/năm • Vay 10%/năm)";
  body.appendChild(h1);

  const rowBank = document.createElement("div");
  rowBank.className = "btn-row";

  const btnGui = document.createElement("button");
  btnGui.type = "button";
  btnGui.className = "btn btn-outline btn-small";
  btnGui.textContent = "Gửi 20tr";
  btnGui.disabled = state.tien < 20e6;
  btnGui.onclick = () => {
    state.tien -= 20e6;
    state.tietKiem += 20e6;
    hienToast("🏦 Đã gửi 20.000.000 đ vào sổ tiết kiệm", "pos");
    sauKhiThaoTac("tai_chinh");
  };

  const btnRut = document.createElement("button");
  btnRut.type = "button";
  btnRut.className = "btn btn-outline btn-small";
  btnRut.textContent = "Rút 20tr";
  btnRut.disabled = state.tietKiem <= 0;
  btnRut.onclick = () => {
    const rut = Math.min(state.tietKiem, 20e6);
    state.tietKiem -= rut;
    state.tien += rut;
    hienToast(`💵 Đã rút ${V(rut)} từ sổ tiết kiệm`, "pos");
    sauKhiThaoTac("tai_chinh");
  };

  const btnVay = document.createElement("button");
  btnVay.type = "button";
  btnVay.className = "btn btn-outline btn-small";
  btnVay.textContent = "Vay 50tr";
  btnVay.disabled = state.no >= 1e9;
  btnVay.onclick = () => {
    state.no += 50e6;
    state.tien += 50e6;
    hienToast("🏦 Đã giải ngân khoản vay 50.000.000 đ", "neg");
    sauKhiThaoTac("tai_chinh");
  };

  const btnTraNo = document.createElement("button");
  btnTraNo.type = "button";
  btnTraNo.className = "btn btn-outline btn-small";
  btnTraNo.textContent = "Trả nợ 20tr";
  btnTraNo.disabled = state.no <= 0 || state.tien <= 0;
  btnTraNo.onclick = () => {
    const tra = Math.min(state.no, state.tien, 20e6);
    state.no -= tra;
    state.tien -= tra;
    if (state.no === 0) state.traGopNha = 0;
    hienToast(`✅ Đã trả bớt ${V(tra)} nợ ngân hàng`, "pos");
    sauKhiThaoTac("tai_chinh");
  };

  rowBank.append(btnGui, btnRut, btnVay, btnTraNo);
  body.appendChild(rowBank);

  const h2 = document.createElement("h4");
  h2.className = "shop-group";
  h2.textContent = "Kênh đầu tư sinh lời";
  body.appendChild(h2);

  KENH_DAU_TU.forEach((k) => {
    const von = state.dauTu[k.id] || 0;
    const row = document.createElement("div");
    row.className = "invest-row";
    row.innerHTML = `<div class="invest-name">${k.icon} <strong>${k.ten}</strong> — Đang nắm giữ: <strong>${V(von)}</strong><br/><small>${k.moTa}</small></div>`;

    const b1 = document.createElement("button");
    b1.type = "button";
    b1.className = "btn btn-outline btn-small";
    b1.textContent = "Nạp 10tr";
    b1.disabled = state.tien < 10e6;
    b1.onclick = () => {
      state.tien -= 10e6;
      state.dauTu[k.id] += 10e6;
      hienToast(`📈 Đã đầu tư 10.000.000 đ vào ${k.ten}`, "pos");
      sauKhiThaoTac("tai_chinh");
    };

    const b2 = document.createElement("button");
    b2.type = "button";
    b2.className = "btn btn-outline btn-small";
    b2.textContent = "Nạp 50tr";
    b2.disabled = state.tien < 50e6;
    b2.onclick = () => {
      state.tien -= 50e6;
      state.dauTu[k.id] += 50e6;
      hienToast(`📈 Đã đầu tư 50.000.000 đ vào ${k.ten}`, "pos");
      sauKhiThaoTac("tai_chinh");
    };

    const b3 = document.createElement("button");
    b3.type = "button";
    b3.className = "btn btn-outline btn-small";
    b3.textContent = "Rút hết";
    b3.disabled = von <= 0;
    b3.onclick = () => {
      state.tien += von;
      state.dauTu[k.id] = 0;
      hienToast(`💵 Đã chốt lời/rút ${V(von)} từ ${k.ten}`, "pos");
      sauKhiThaoTac("tai_chinh");
    };

    row.append(b1, b2, b3);
    body.appendChild(row);
  });
}

// ============================================================================
// 10. KẾT THÚC CUỘC ĐỜI, CẢNH BÊN GIƯỜNG BỆNH & TỔNG KẾT
// ============================================================================

function xepHangDanhHieu() {
  if (state.danhHieuChet) return state.danhHieuChet;
  const tongTaiSan = state.tien + state.tietKiem + Object.values(state.dauTu).reduce((a, b) => a + b, 0) - state.no;
  if (tongTaiSan >= 5e9 && state.daKetHon && state.conCai.length > 0) return "Viên Mãn Trọn Đời";
  if (tongTaiSan >= 3e9) return "Tỷ Phú Tự Thân";
  if (state.triTue >= 90) return "Bậc Thầy Trí Tuệ";
  if (state.hanhPhuc >= 88) return "Tâm Hồn An Nhiên";
  if (state.tuoi >= 80) return "Cây Cao Bóng Cả";
  return "Người Bình Thường Giữa Dòng Đời";
}

function ketThucCuocDoi(nguyenNhan, danhHieuRieng) {
  state.daKetThuc = true;
  state.dangChoChon = false;
  state.nguyenNhanChet = nguyenNhan;
  if (danhHieuRieng) state.danhHieuChet = danhHieuRieng;

  dongPopUpChiGiaoDien();
  dongMenu();
  document.getElementById("stat-alert-bar").classList.add("hidden");

  const danhHieu = xepHangDanhHieu();
  moKhoaThanhTuu(danhHieu);

  // Nếu sống từ 18 tuổi trở lên -> hiện cảnh cuối đời bên giường bệnh trước khi sang tổng kết
  if (state.tuoi >= 18) {
    hienCanhBenGiuongBenh(nguyenNhan, danhHieu);
  } else {
    hienManHinhTongKet(nguyenNhan, danhHieu);
  }
}

function hienCanhBenGiuongBenh(nguyenNhan, danhHieu) {
  const avatarsEl = document.getElementById("deathbed-avatars");
  const storyEl = document.getElementById("deathbed-story");

  const nguoiBenCanh = [];
  nguoiBenCanh.push({ ten: state.ten + " (Bạn)", svg: veNhanVat(state.gioiTinh, state.tuoi, 25) });

  if (state.nguoiYeu) {
    nguoiBenCanh.push({ ten: state.nguoiYeu.ten, svg: veNhanVat(state.nguoiYeu.gioiTinh, state.nguoiYeu.tuoi, 25) });
  }
  state.conCai.forEach((con) => {
    nguoiBenCanh.push({ ten: con.ten, svg: veNhanVat(con.gioiTinh, con.tuoi, 25) });
  });

  avatarsEl.innerHTML = nguoiBenCanh
    .map((p) => `<div class="bed-person"><div class="bed-circle">${p.svg}</div><span>${p.ten}</span></div>`)
    .join("");

  const dongChuyen = [nguyenNhan, ""];
  if (state.nguoiYeu && state.daKetHon) {
    dongChuyen.push(`Bên giường bệnh, ${state.nguoiYeu.ten} nắm chặt bàn tay gầy guộc của bạn không rời.`);
  } else if (state.nguoiYeu) {
    dongChuyen.push(`${state.nguoiYeu.ten} lặng lẽ đứng bên khung cửa sổ, đôi mắt đỏ hoe nhìn bạn lần cuối.`);
  }
  if (state.conCai.length > 0) {
    const tenCacCon = state.conCai.map((c) => c.ten).join(", ");
    dongChuyen.push(`Các con của bạn (${tenCacCon}) quây quần bên cạnh, nhắc lại những kỷ niệm ấm áp suốt bao năm qua.`);
  }
  if (!state.nguoiYeu && state.conCai.length === 0) {
    dongChuyen.push("Căn phòng tĩnh lặng chỉ còn tiếng nhịp đồng hồ tích tắc khẽ khàng tiễn đưa bạn về cõi bình yên.");
  }

  storyEl.textContent = dongChuyen.join("\n");
  document.getElementById("modal-deathbed").classList.remove("hidden");
  document.getElementById("btn-to-summary").onclick = () => {
    document.getElementById("modal-deathbed").classList.add("hidden");
    hienManHinhTongKet(nguyenNhan, danhHieu);
  };
}

function hienManHinhTongKet(nguyenNhan, danhHieu) {
  document.getElementById("screen-game").classList.add("hidden");
  document.getElementById("btn-activities").classList.add("hidden");
  document.getElementById("screen-end").classList.remove("hidden");

  document.getElementById("end-avatar").innerHTML = veNhanVat(state.gioiTinh, state.tuoi, state.hanhPhuc);
  document.getElementById("end-title").textContent = danhHieu;
  document.getElementById("end-reason").textContent = nguyenNhan;

  const tongTaiSan = state.tien + state.tietKiem + Object.values(state.dauTu).reduce((a, b) => a + b, 0) - state.no;
  const hoiKyHTML = state.hoiKy.length
    ? `<div class="hoi-ky"><h3>Dấu ấn cuộc đời</h3>${state.hoiKy.map((h) => `<p>${escapeHtml(h)}</p>`).join("")}</div>`
    : "";

  document.getElementById("summary-details").innerHTML = `
    <div class="summary-row"><span>Họ và tên</span><strong>${escapeHtml(state.ten)} (${state.gioiTinh})</strong></div>
    <div class="summary-row"><span>Hưởng thọ</span><strong>${state.tuoi} tuổi</strong></div>
    <div class="summary-row"><span>Xuất thân</span><strong>${state.giaCanh}</strong></div>
    <div class="summary-row"><span>Nghề nghiệp cuối cùng</span><strong>${ngheTen(state.nghe)}</strong></div>
    <div class="summary-row"><span>Gia đình</span><strong>${state.daKetHon && state.nguoiYeu ? "Kết hôn với " + state.nguoiYeu.ten : "Độc thân"} (${state.conCai.length} con)</strong></div>
    <div class="summary-row"><span>Tài sản ròng để lại</span><strong>${V(tongTaiSan)}</strong></div>
    <div class="summary-row"><span>Chỉ số cuối đời</span><strong>SK ${state.sucKhoe} • TT ${state.triTue} • NH ${state.ngoaiHinh} • HP ${state.hanhPhuc}</strong></div>
    ${hoiKyHTML}
  `;
}

// ============================================================================
// 11. GẮN SỰ KIỆN GIAO DIỆN & KHỞI ĐỘNG
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Khôi phục giao diện Sáng / Tối
  if (localStorage.getItem(THEME_KEY) === "light") {
    document.body.classList.add("light-theme");
  }

  // Hiển thị 4 giai đoạn nhân vật mẫu ở màn hình khởi đầu
  const heroAvatars = document.getElementById("hero-avatars");
  if (heroAvatars) {
    heroAvatars.innerHTML =
      veNhanVat("Nam", 3, 85) +
      veNhanVat("Nữ", 14, 85) +
      veNhanVat("Nam", 25, 85) +
      veNhanVat("Nữ", 65, 85);
  }

  capNhatSoThanhTuu();

  const inputNameEl = document.getElementById("input-name");
  inputNameEl.oninput = () => {
    delete inputNameEl.dataset.gioiTinh;
  };

  document.getElementById("btn-random-name").onclick = () => {
    const gt = Math.random() < 0.5 ? "Nam" : "Nữ";
    inputNameEl.value = randomFrom(gt === "Nam" ? TEN_NAM : TEN_NU);
    inputNameEl.dataset.gioiTinh = gt;
  };

  document.getElementById("btn-start").onclick = batDauCuocDoi;
  document.getElementById("btn-restart").onclick = () => {
    document.getElementById("screen-end").classList.add("hidden");
    document.getElementById("screen-start").classList.remove("hidden");
  };

  document.getElementById("btn-activities").onclick = () => moMenu("hoat_dong");
  document.getElementById("btn-close-menu").onclick = dongMenu;
  document.getElementById("modal-menu").onclick = (e) => {
    if (e.target.id === "modal-menu") dongMenu();
  };

  // Đóng nhanh Pop-up thông báo (OK) khi chạm ra vùng tối bên ngoài (khóa đối với Pop-up lựa chọn)
  document.getElementById("modal-event").onclick = (e) => {
    if (e.target.id === "modal-event" && popUpHienTai && !popUpHienTai.tinhHuong) {
      xacNhanPopUpThongBao();
    }
  };

  // Hỗ trợ phím Enter / Space để bấm OK nhanh trên Pop-up thông báo
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const menuOpen = !document.getElementById("modal-menu").classList.contains("hidden");
      if (!menuOpen && popUpHienTai && !popUpHienTai.tinhHuong) {
        e.preventDefault();
        xacNhanPopUpThongBao();
      }
    }
  });

  // Nút đóng thanh cảnh báo chỉ số thấp
  const btnCloseAlert = document.getElementById("btn-stat-alert-close");
  if (btnCloseAlert) {
    btnCloseAlert.onclick = () => {
      state.daTatCanhBaoNamNay = true;
      document.getElementById("stat-alert-bar").classList.add("hidden");
    };
  }

  document.getElementById("btn-theme").onclick = () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    try {
      localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    } catch (e) {}
  };

  // Nút Hướng dẫn cách chơi (chỉ gắn sự kiện khi phần tử tồn tại)
  const btnGuide = document.getElementById("btn-guide");
  const modalGuide = document.getElementById("modal-guide");
  const btnCloseGuide = document.getElementById("btn-close-guide");
  if (btnGuide && modalGuide) {
    btnGuide.onclick = () => modalGuide.classList.remove("hidden");
  }
  if (btnCloseGuide && modalGuide) {
    btnCloseGuide.onclick = () => modalGuide.classList.add("hidden");
  }
  if (modalGuide) {
    modalGuide.onclick = (e) => {
      if (e.target.id === "modal-guide") modalGuide.classList.add("hidden");
    };
  }

  document.getElementById("btn-achievements").onclick = () => {
    const list = layThanhTuuDaMo();
    const container = document.getElementById("achievements-list");
    container.innerHTML = list.length
      ? list.map((a) => `<div class="ach-item">🏆 ${escapeHtml(a)}</div>`).join("")
      : `<p class="modal-desc">Chưa mở khóa danh hiệu nào. Hãy hoàn thành một cuộc đời để nhận danh hiệu đầu tiên!</p>`;
    document.getElementById("modal-achievements").classList.remove("hidden");
  };

  document.getElementById("btn-close-modal").onclick = () => {
    document.getElementById("modal-achievements").classList.add("hidden");
  };
  document.getElementById("modal-achievements").onclick = (e) => {
    if (e.target.id === "modal-achievements") {
      document.getElementById("modal-achievements").classList.add("hidden");
    }
  };

  document.getElementById("btn-share").onclick = () => {
    const text = `Cuộc Đời Ngẫu Nhiên — ${state.ten} (${state.tuoi} tuổi) • Danh hiệu: ${xepHangDanhHieu()}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => hienToast("📋 Đã sao chép tiểu sử vào bộ nhớ tạm!"));
    } else {
      hienToast(text);
    }
  };
});