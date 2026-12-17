/**
 * @typedef {Object} TacDong
 * @property {number} [suc_khoe]
 * @property {number} [tri_tue]
 * @property {number} [ngoai_hinh]
 * @property {number} [hanh_phuc]
 * @property {number|number[]} [tien]
 * @property {string} [ly_do_tien]
 * @property {number} [no]
 * @property {number} [that_nghiep]
 * @property {number} [tinh_cam]
 * @property {number} [quan_he_bo_me]
 */

/**
 * HƯỚNG DẪN THÊM GIF / ICON CHO TỪNG KỊCH BẢN:
 * - Mỗi kịch bản đều có sẵn 2 trường: `gif` và `icon`.
 * - Nếu muốn hiển thị ảnh động (.gif / .png / .webp): điền đường dẫn vào `gif`, ví dụ: gif: "assets/gif/hoc_bai.gif"
 * - Nếu để trống `gif: ""`, cửa sổ Pop-up sẽ tự động hiển thị biểu tượng lớn ở trường `icon`.
 * - Nếu để trống cả `gif: ""` và `icon: ""`, khung minh họa sẽ tự ẩn gọn gàng.
 */

/**
 * MẪU CHUYỆN ĐỜI THƯỜNG NGẪU NHIÊN THEO TỪNG ĐỘ TUỔI
 * Mỗi năm chỉ xuất hiện tối đa 1 kịch bản để giữ nhịp game gọn gàng, sinh động.
 */
const MAU_CHUYEN_DOI_THUONG = [
  // --- ẤU THƠ (1 - 5 TUỔI) ---
  { id: "mc_at_1", tuoi_tu: 1, tuoi_den: 2, gif: "", icon: "🌤️", noi_dung: "Một năm khá yên ả, mọi thứ xung quanh vẫn tiếp diễn theo quỹ đạo quen thuộc." },
  { id: "mc_at_2", tuoi_tu: 1, tuoi_den: 3, gif: "", icon: "🚲", noi_dung: "Bạn tập đi xe ba bánh quanh sân, ngã u đầu một cục nhưng vẫn cười toe toét đạp tiếp.", tac_dong: { suc_khoe: 1, hanh_phuc: 2 } },
  { id: "mc_at_3", tuoi_tu: 3, tuoi_den: 5, gif: "", icon: "🤧", noi_dung: "Hôm nay đi học mẫu giáo, bạn thấy một cô bé cùng tuổi rất xinh, nhưng người ấy vừa móc ra một cục hỉ mũi to đùng... Bạn hơi hụt hẫng.", tac_dong: { hanh_phuc: -1 } },
  { id: "mc_at_4", tuoi_tu: 3, tuoi_den: 5, gif: "", icon: "🌸", noi_dung: "Cô giáo mẫu giáo phát phiếu bé ngoan cuối tuần. Bạn đem về dán kín cửa tủ lạnh khoe khắp xóm.", tac_dong: { hanh_phuc: 3, tri_tue: 1 } },
  { id: "mc_at_5", tuoi_tu: 2, tuoi_den: 5, gif: "", icon: "⛵", noi_dung: "Trời mưa rào buổi chiều, bạn đứng bên cửa sổ gấp thuyền giấy thả xuống vũng nước trước hiên nhà.", tac_dong: { hanh_phuc: 2 } },
  { id: "mc_at_6", tuoi_tu: 3, tuoi_den: 5, gif: "", icon: "🧸", noi_dung: "Bạn giành đồ chơi siêu nhân với bạn cùng lớp, bị cô giáo bắt đứng khoanh tay xin lỗi.", tac_dong: { hanh_phuc: -2, tri_tue: -1 } },

  // --- TIỂU HỌC (6 - 10 TUỔI) ---
  { id: "mc_th_1", tuoi_tu: 6, tuoi_den: 10, gif: "", icon: "💵", noi_dung: "Trên đường đi học về, bạn nhặt được tờ tiền lẻ rơi gần cổng trường và đem nộp lại cho cô tổng phụ trách.", tac_dong: { hanh_phuc: 1, tri_tue: 1 } },
  { id: "mc_th_2", tuoi_tu: 6, tuoi_den: 10, gif: "", icon: "📒", noi_dung: "Bạn bị sao đỏ ghi tên vào sổ đầu bài vì tội quay xuống mượn cục tẩy trong giờ tập viết.", tac_dong: { hanh_phuc: -2 } },
  { id: "mc_th_3", tuoi_tu: 7, tuoi_den: 10, gif: "", icon: "🍦", noi_dung: "Cuối học kỳ, bạn đạt giấy khen Học sinh Giỏi và được ông bà thưởng cho một chầu kem mát lạnh.", tac_dong: { tri_tue: 2, hanh_phuc: 4 } },
  { id: "mc_th_4", tuoi_tu: 6, tuoi_den: 10, gif: "", icon: "⭕", noi_dung: "Buổi trưa trốn ngủ trưa ở lớp bán trú để chơi cờ caro bằng giấy ô ly với đứa ngồi cạnh.", tac_dong: { hanh_phuc: 1} },
  { id: "mc_th_5", tuoi_tu: 7, tuoi_den: 10, gif: "", icon: "🚴", noi_dung: "Chiều nay bố tập cho bạn đi xe đạp hai bánh ngoài bãi đất trống. Sau vài lần trầy đầu gối, bạn đã tự giữ thăng bằng được!", tac_dong: { suc_khoe: -1, hanh_phuc: 2 } },

  // --- THIẾU NIÊN (11 - 17 TUỔI) ---
  { id: "mc_tn_1", tuoi_tu: 11, tuoi_den: 15, gif: "", icon: "🎨", noi_dung: "Cả lớp thức trắng đêm làm báo tường chào mừng ngày 20/11, tay dính đầy hồ dán nhưng vui đến tận sáng.", tac_dong: { hanh_phuc: 2, tri_tue: 1 } },
  { id: "mc_tn_2", tuoi_tu: 12, tuoi_den: 17, gif: "", icon: "🪞", noi_dung: "Bạn bắt đầu để ý ngoại hình hơn trước gương mỗi sáng trước khi dắt xe đi học.", tac_dong: { ngoai_hinh: 1 } },
  { id: "mc_tn_3", tuoi_tu: 13, tuoi_den: 17, gif: "", icon: "☂️", noi_dung: "Một buổi chiều tan học mưa phùn, bạn tình cờ che chung ô với người bạn lớp bên suốt đoạn đường ra cổng.", tac_dong: { hanh_phuc: 2 } },
  { id: "mc_tn_4", tuoi_tu: 14, tuoi_den: 17, gif: "", icon: "✍️", noi_dung: "Kỳ thi khảo sát chất lượng khiến bạn thức khuya giải đề liên tục cả tháng trời.", tac_dong: { tri_tue: 3, suc_khoe: -2 } },
  { id: "mc_tn_5", tuoi_tu: 11, tuoi_den: 16, gif: "", icon: "⚽", noi_dung: "Hội khỏe Phù Đổng của trường diễn ra sôi nổi, bạn cổ vũ khản cả giọng cho đội bóng lớp mình.", tac_dong: { hanh_phuc: 2, suc_khoe: -1 } },

  // --- THANH NIÊN (18 - 29 TUỔI) ---
  { id: "mc_thn_1", tuoi_tu: 22, tuoi_den: 29, gif: "", icon: "🧨", noi_dung: "Mùng 2 Tết về quê, vừa ngồi xuống mâm cỗ bạn đã nhận liên hoàn câu hỏi từ họ hàng: 'Lương tháng mấy chục triệu rồi? Bao giờ dẫn người yêu về ra mắt?'", tac_dong: { hanh_phuc: -3 } },
  { id: "mc_thn_2", tuoi_tu: 19, tuoi_den: 29, gif: "", icon: "🧋", noi_dung: "Cuối tuần tụ tập trà đá vỉa hè với hội bạn thân, kể đủ chuyện trên trời dưới bể rồi ai lại về nhà nấy.", tac_dong: { hanh_phuc: 1 } },
  { id: "mc_thn_3", tuoi_tu: 20, tuoi_den: 29, gif: "", icon: "🕯️", noi_dung: "Một đêm mưa gió mất điện ở khu trọ, bạn ngồi bên ánh đèn pin điện thoại suy ngẫm về những dự định sắp tới của đời mình." },
  { id: "mc_thn_4", tuoi_tu: 21, tuoi_den: 29, gif: "", icon: "🧹", noi_dung: "Bạn dọn dẹp lại phòng ốc, thanh lý bớt đồ đạc cũ không dùng tới và thấy tinh thần nhẹ nhõm hẳn.", tac_dong: { hanh_phuc: 2, tien: 1000000, ly_do_tien: "Thanh lý đồ cũ" } },

  // --- TRUNG NIÊN (30 - 59 TUỔI) ---
  { id: "mc_tr_1", tuoi_tu: 32, tuoi_den: 55, gif: "", icon: "🦴", noi_dung: "Trái gió trở trời, khớp gối và vùng thắt lưng của bạn bắt đầu lên tiếng nhắc nhở rằng bạn không còn ở tuổi đôi mươi nữa.", tac_dong: { suc_khoe: -2 } },
  { id: "mc_tr_2", tuoi_tu: 30, tuoi_den: 58, gif: "", icon: "🍚", noi_dung: "Một buổi tối bình yên bên mâm cơm nóng, nghe tiếng tivi thời sự vang lên đều đều, bạn chợt thấy trân trọng sự bình an hiện tại.", tac_dong: { hanh_phuc: 2 } },
  { id: "mc_tr_3", tuoi_tu: 35, tuoi_den: 58, gif: "", icon: "📷", noi_dung: "Bạn tình cờ mở lại cuốn album ảnh cũ thời còn đi học, bật cười trước kiểu tóc ngố tàu năm nào.", tac_dong: { hanh_phuc: 2 } },
  { id: "mc_tr_4", tuoi_tu: 33, tuoi_den: 59, gif: "", icon: "⏳", noi_dung: "Công việc và cuộc sống cuốn đi vùn vụt, một năm nữa lại trôi qua trong guồng quay bận rộn thường nhật." },

  // --- TUỔI GIÀ (60+ TUỔI) ---
  { id: "mc_tg_1", tuoi_tu: 61, tuoi_den: 95, gif: "", icon: "🧘", noi_dung: "Sáng sớm bạn ra công viên đầu ngõ tập vài bài dưỡng sinh cùng hội người cao tuổi, hít thở bầu không khí trong lành.", tac_dong: { suc_khoe: 2, hanh_phuc: 2 } },
  { id: "mc_tg_2", tuoi_tu: 62, tuoi_den: 95, gif: "", icon: "🍵", noi_dung: "Chiều nay bạn ngồi bên hiên nhà pha ấm trà mạn, chăm tỉa mấy chậu hoa giấy đang nở rộ.", tac_dong: { hanh_phuc: 2 } },
  { id: "mc_tg_3", tuoi_tu: 65, tuoi_den: 95, gif: "", icon: "🎊", noi_dung: "Đầu xuân năm mới, tổ dân phố tổ chức lễ mừng thọ trang trọng, trao tặng bạn tấm bằng chúc thọ đỏ thắm.", tac_dong: { hanh_phuc: 6 } }
];

/** @type {SuKien[]} */
const DANH_SACH_SU_KIEN = [
  // =========================================================================
  // 1. CÁC CỘT MỐC CỐ ĐỊNH (Tự động kích hoạt đúng tuổi)
  // =========================================================================
  {
    id: "mau_giao_3_tuoi",
    loai: "cot_moc",
    tuoi: 3,
    gif: "",
    icon: "😭",
    noi_dung: "Bố mẹ đưa bạn đi học mẫu giáo. Bạn khóc nhè không muốn đi nhưng chống thế nào được. Bạn vào mẫu giáo với một cơn mưa nước mắt ><",
    tac_dong: { hanh_phuc: -5, tri_tue: 2 }
  },
  {
    id: "vao_lop_1",
    loai: "cot_moc",
    tuoi: 6,
    gif: "",
    icon: "🎒",
    noi_dung: "Ngày khai giảng đầu tiên của đời học sinh. Bạn khoác chiếc cặp sách mới toanh, chính thức bước vào lớp 1.",
    tac_dong: { tri_tue: 4, hanh_phuc: 3 }
  },
  {
    id: "vao_cap_2",
    loai: "cot_moc",
    tuoi: 11,
    gif: "",
    icon: "🏫",
    noi_dung: "Bước vào cấp 2, bố mẹ thưởng cho bạn một khoản tiền tiêu vặt đầu đời để mua sách vở và đồ dùng học tập.",
    tac_dong: { tri_tue: 3, tien: 500000, ly_do_tien: "Bố mẹ thưởng vào cấp 2" }
  },
  {
    id: "tot_nghiep_dai_hoc",
    loai: "cot_moc",
    tuoi: 22,
    gif: "",
    icon: "🎓",
    dieu_kien: { can_dau_an: ["sinh_vien"] },
    noi_dung: "Bạn khoác áo cử nhân nhận tấm bằng tốt nghiệp Đại học. Cánh cửa sự nghiệp chính thức mở rộng trước mắt! (Hãy mở mục 💼 Nghề nghiệp để ứng tuyển công việc mơ ước)",
    tac_dong: { tri_tue: 6, hanh_phuc: 10 }
  },
  {
    id: "nghi_huu_60",
    loai: "cot_moc",
    tuoi: 60,
    gif: "",
    icon: "🏖️",
    noi_dung: "Bạn dọn bàn làm việc lần cuối. Đồng nghiệp tặng một bó hoa và một tấm thiệp kín chữ ký. Sáng mai, lần đầu tiên sau mấy chục năm, bạn không cần đặt báo thức.",
    tac_dong: { hanh_phuc: 10 }
  },

  // =========================================================================
  // 2. CỘT MỐC BẮT BUỘC (Tầng ưu tiên 100 - Gộp trọn lễ tốt nghiệp THPT)
  // =========================================================================
  {
    id: "nga_re_tuoi_18",
    loai: "tinh_huong",
    uu_tien: 100,
    tuoi_tu: 18,
    tuoi_den: 18,
    gif: "",
    icon: "🧭",
    noi_dung: "Tiếng trống bế giảng năm lớp 12 vang lên. Rời ghế phổ thông, bạn đứng trước quyết định định hình tương lai của mình. Bạn sẽ chọn con đường nào?",
    lua_chon: [
      {
        nhan: "Thi vào trường Đại học top đầu (Cần Trí tuệ >= 65)",
        dieu_kien: { tri_tue_min: 65 },
        ket_qua: "Bạn đỗ vào ngành học mơ ước, mở ra chân trời tri thức và cơ hội theo đuổi các nghề chuyên môn cao (Lập trình viên, Bác sĩ, Giáo viên) sau khi tốt nghiệp năm 22 tuổi.",
        tac_dong: { tri_tue: 12, hanh_phuc: 8, tien: -30000000, ly_do_tien: "Học phí & nhập học Đại học" },
        ty_le_chet: 0,
        them_dau_an: "sinh_vien"
      },
      {
        nhan: "Đi làm sớm để tự lập tài chính",
        ket_qua: "Bạn bước thẳng vào đời sớm hơn bạn bè đồng trang lứa. Hãy mở mục 💼 Nghề nghiệp ngay bây giờ để xin việc làm kiếm thu nhập!",
        tac_dong: { tien: 20000000, ly_do_tien: "Tiền công đi làm sớm", suc_khoe: -3, tri_tue: 5 },
        ty_le_chet: 0,
        them_dau_an: "di_lam_som"
      },
      {
        nhan: "Bỏ nhà đi bụi theo đám bạn mới quen",
        ket_qua: "Bạn trải qua chuỗi ngày rày đây mai đó đầy bất ổn, nhận ra bài học đắt giá về sự bồng bột rồi quay về làm lại từ đầu.",
        ket_qua_chet: "Bạn sa vào tệ nạn và mất mạng trong một cuộc ẩu đả nơi đất khách.",
        danh_hieu_chet: "Cánh chim lạc lối",
        tac_dong: { suc_khoe: -15, hanh_phuc: -15, tien: -20000000, ly_do_tien: "Tiêu xài & mất cắp khi đi bụi" },
        ty_le_chet: 35,
        them_dau_an: "di_lam_som"
      }
    ]
  },

  // =========================================================================
  // 3. TÌNH HUỐNG TUỔI HỌC TRÒ (7 - 17 TUỔI)
  // =========================================================================
  {
    id: "hop_but_mau_cung_ban",
    loai: "tinh_huong",
    uu_tien: 30,
    tuoi_tu: 7,
    tuoi_den: 9,
    ty_le_xuat_hien: 65,
    gif: "",
    icon: "🖍️",
    noi_dung: "Hôm nay bạn đi học, bạn thấy đứa ngồi cùng bàn có hộp bút màu rất đẹp. Bạn sẽ làm gì?",
    lua_chon: [
      {
        nhan: "Mượn tô liên tục",
        ket_qua: "Bạn mượn tô say sưa hết trang này sang trang khác. Bạn cùng bàn nhăn mặt kêu lên: \"Màu tớ mua còn chưa dùng mà cậu đã tô gần hết của tớ rồi...\"",
        tac_dong: { tri_tue: -2 }
      },
      {
        nhan: "Về đòi mẹ mua",
        ket_qua: "Chiều về bạn mè nheo đòi mẹ mua bằng được một hộp y hệt. Mẹ thở dài trích tiền chợ mua cho bạn một hộp nhỏ hơn để bạn vui.",
        tac_dong: { hanh_phuc: -1, tien: -67000, ly_do_tien: "Mẹ mua hộp bút màu mới" }
      },
      {
        nhan: "Không làm gì cả",
        ket_qua: "Bạn lấy cây bút chì của mình ra nắn nót vẽ. Tuy đơn giản nhưng bức tranh vẫn được cô giáo khen có bố cục sáng tạo.",
        tac_dong: { tri_tue: 2, hanh_phuc: 2 }
      }
    ]
  },
  {
    id: "giau_bai_kiem_tra",
    loai: "tinh_huong",
    uu_tien: 25,
    tuoi_tu: 8,
    tuoi_den: 12,
    ty_le_xuat_hien: 40,
    gif: "",
    icon: "📝",
    noi_dung: "Bài kiểm tra Toán giữa kỳ của bạn bị điểm 4 đỏ chót và cô giáo yêu cầu phải có chữ ký phụ huynh vào ngày mai!",
    lua_chon: [
      {
        nhan: "Thật thà đưa bài cho bố mẹ ký và xin lỗi",
        ket_qua: "Bố mẹ nghiêm khắc nhắc nhở nhưng không đánh mắng, tối đó còn ngồi giảng lại cho bạn phần bài bị hổng.",
        tac_dong: { tri_tue: 4, hanh_phuc: -2 }
      },
      {
        nhan: "Tự tập ký giả chữ ký của bố vào góc bài",
        ket_qua: "Cô giáo nhìn nét chữ run rẩy là nhận ra ngay. Bạn bị mời phụ huynh và đứng góc lớp cả tiết.",
        tac_dong: { tri_tue: -3, hanh_phuc: -8 }
      }
    ]
  },
  {
    id: "ru_tron_tiet_di_net",
    loai: "tinh_huong",
    uu_tien: 25,
    tuoi_tu: 13,
    tuoi_den: 16,
    ty_le_xuat_hien: 45,
    gif: "",
    icon: "🖥️",
    noi_dung: "Tiết cuối chiều nay trống giáo viên, đám bạn trong lớp rủ nhau trèo tường ra quán net làm vài ván game.",
    lua_chon: [
      {
        nhan: "Nhập hội trèo tường ra quán net",
        ket_qua: "Bạn chơi game cười nghiêng ngả suốt 2 tiếng, nhưng hôm sau bị lớp trưởng ghi tên vào sổ kỷ luật.",
        tac_dong: { hanh_phuc: 6, tri_tue: -3, tien: -100000, ly_do_tien: "Tiền giờ quán net" }
      },
      {
        nhan: "Ở lại lớp tranh thủ làm xong bài tập về nhà",
        ket_qua: "Bạn giải xong toàn bộ đề cương ngay tại lớp, tối về thảnh thơi nghỉ ngơi sớm.",
        tac_dong: { tri_tue: 4, suc_khoe: 2 }
      }
    ]
  },
  {
    id: "chon_khoi_thi_thpt",
    loai: "tinh_huong",
    uu_tien: 35,
    tuoi_tu: 16,
    tuoi_den: 17,
    ty_le_xuat_hien: 65,
    gif: "",
    icon: "📚",
    noi_dung: "Năm cuối cấp đang đến gần, gia đình và bạn ngồi lại bàn chuyện chọn khối thi Đại học.",
    lua_chon: [
      {
        nhan: "Đăng ký học thêm tăng cường để bứt phá điểm số",
        ket_qua: "Lịch học dày đặc khiến bạn hơi mệt, nhưng kiến thức nền tảng của bạn vững vàng lên trông thấy.",
        tac_dong: { tri_tue: 7, suc_khoe: -3, tien: -1000000, ly_do_tien: "Học phí ôn thi cuối cấp" }
      },
      {
        nhan: "Tự lập nhóm học cùng bạn bè trên thư viện",
        ket_qua: "Cả nhóm kèm cặp nhau tiến bộ đều, vừa tiết kiệm chi phí vừa có thêm những kỷ niệm đẹp tuổi 17.",
        tac_dong: { tri_tue: 5, hanh_phuc: 5 }
      }
    ]
  },

  // =========================================================================
  // 4. SỰ KIỆN VA CHẠM GIỮA CÁC HỆ THỐNG (Tầng ưu tiên 80)
  // =========================================================================
  {
    id: "va_cham_thang_chuc_vs_con",
    loai: "tinh_huong",
    uu_tien: 80,
    tuoi_tu: 28,
    tuoi_den: 50,
    ty_le_xuat_hien: 35,
    gif: "",
    icon: "🎭",
    dieu_kien: { co_con: true },
    noi_dung: "Sếp gọi riêng vào phòng: công ty đang có một suất thăng chức, nếu tối nay bạn ở lại họp chiến lược cùng ban giám đốc thì gần như chắc suất. Nhưng tối nay trường con bạn tổ chức đêm văn nghệ, và từ sáng nó đã dặn đi dặn lại bố/mẹ nhớ ngồi hàng ghế đầu.",
    lua_chon: [
      {
        nhan: "Ở lại họp tối nay để nắm lấy cơ hội thăng chức",
        ket_qua: "Cuộc họp kéo dài tới 11 giờ đêm. Bạn được sếp cất nhắc lên bậc mới, nhưng về tới nhà con đã ngủ thiếp đi trên tay bộ đồ diễn còn nguyên mùi phấn.",
        tac_dong: { hanh_phuc: -8, tinh_cam: -14 },
        thang_chuc: true,
        ky_uc_npc: "uu_tien_cong_viec",
        ky_uc_con: "bo_lo_van_nghe"
      },
      {
        nhan: "Xin phép sếp về đúng giờ để ngồi hàng ghế đầu cổ vũ con",
        ket_qua: "Suất thăng chức rơi vào tay đồng nghiệp khác. Nhưng khoảnh khắc con nhìn thấy bạn vẫy tay dưới khán đài, ánh mắt nó sáng bừng lên.",
        tac_dong: { hanh_phuc: 14, tinh_cam: 12 },
        ky_uc_npc: "hy_sinh_vi_gia_dinh",
        ky_uc_con: "luon_co_mat"
      }
    ]
  },
  {
    id: "va_cham_mat_viec_vo_bau",
    loai: "tinh_huong",
    uu_tien: 80,
    tuoi_tu: 25,
    tuoi_den: 45,
    ty_le_xuat_hien: 30,
    gif: "",
    icon: "🤰",
    dieu_kien: { trang_thai_gd: "ket_hon" },
    noi_dung: "Đúng lúc bạn đời của bạn đang mang thai tháng thứ 7, bụng bầu nặng nề và chuẩn bị tốn hàng loạt chi phí sinh nở, bạn nhận thông báo cắt giảm nhân sự từ nơi làm việc.",
    lua_chon: [
      {
        nhan: "Nói thật với bạn đời và cùng nhau lập kế hoạch thắt lưng buộc bụng",
        ket_qua: "Bạn đời nắm tay bạn bảo: 'Có nhau là qua hết.' Hai người cắt giảm chi tiêu, bạn tranh thủ chạy việc thời vụ trong lúc tìm công việc mới.",
        tac_dong: { that_nghiep: 1, hanh_phuc: -6, tinh_cam: 12, tien: 15000000, ly_do_tien: "Trợ cấp thôi việc" },
        ky_uc_npc: "thanh_that_cung_nhau"
      },
      {
        nhan: "Giấu kín chuyện mất việc, sáng vẫn xách cặp ra quán cà phê ngồi cho bạn đời yên tâm",
        ket_qua: "Bạn âm thầm gánh áp lực một mình suốt cả năm trời, đêm nào cũng trằn trọc mất ngủ vì nỗi lo tiền sinh nở.",
        tac_dong: { that_nghiep: 1, suc_khoe: -12, hanh_phuc: -16, tinh_cam: -8 },
        ky_uc_npc: "giau_chuyen_gia_dinh"
      }
    ]
  },
  {
    id: "va_cham_offer_sg_vs_me",
    loai: "tinh_huong",
    uu_tien: 80,
    tuoi_tu: 26,
    tuoi_den: 48,
    ty_le_xuat_hien: 30,
    gif: "",
    icon: "✈️",
    noi_dung: "Bạn nhận được lời mời làm việc tại Sài Gòn với mức lương gấp ba hiện tại — cơ hội đổi đời hiếm có. Đúng tối hôm đó, họ hàng gọi báo mẹ ở quê vừa bị ngã cầu thang, chân bó bột đi lại rất khó khăn.",
    lua_chon: [
      {
        nhan: "Nhận offer vào Sài Gòn, trích lương gửi về thuê người chăm mẹ",
        ket_qua: "Thu nhập của bạn tăng vọt, nhưng mỗi lần gọi video thấy mẹ lủi thủi ăn cơm một mình với cô giúp việc, lòng bạn lại thắt lại.",
        tac_dong: { hanh_phuc: -10, quan_he_bo_me: -22 },
        nhan_offer_sg: true,
        ky_uc_npc: "xa_que_lap_nghiep"
      },
      {
        nhan: "Từ chối cơ hội lương gấp ba, ở lại quê nhà tự tay chăm sóc mẹ",
        ket_qua: "Bạn bỏ lỡ bước nhảy vọt tài chính lớn nhất đời mình, đổi lại là những bữa cơm ấm áp và nụ cười an tâm của mẹ mỗi ngày.",
        tac_dong: { hanh_phuc: 15, quan_he_bo_me: 20 }
      }
    ]
  },

  // =========================================================================
  // 5. SỰ KIỆN ĐẶC TRƯNG CỦA 6 NGHỀ NGHIỆP (Tầng ưu tiên 55)
  // =========================================================================
  {
    id: "nghe_dev_giao_thua",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 23,
    tuoi_den: 55,
    ty_le_xuat_hien: 25,
    gif: "",
    icon: "💻",
    dieu_kien: { nghe_nghiep: ["dev"] },
    noi_dung: "Đúng 23h30 đêm Giao thừa, pháo hoa sắp bắn thì điện thoại báo động đỏ: hệ thống server chính bị sập toàn bộ!",
    lua_chon: [
      {
        nhan: "Mở laptop xuyên đêm Giao thừa để cứu hệ thống",
        ket_qua: "5 giờ sáng server hoạt động trở lại. Sếp thưởng nóng 40 triệu, nhưng bạn ngủ gục suốt mùng 1 Tết.",
        tac_dong: { tien: 40000000, ly_do_tien: "Thưởng nóng cứu server đêm Giao thừa", suc_khoe: -12, hanh_phuc: -5, tinh_cam: -8 }
      },
      {
        nhan: "Tắt máy ăn Tết với gia đình, sáng mùng 1 mới xử lý",
        ket_qua: "Bạn có một đêm Giao thừa trọn vẹn bên người thân, nhưng sang năm mới bị trừ thưởng quý.",
        tac_dong: { tien: -15000000, ly_do_tien: "Bị trừ thưởng KPI sự cố server", hanh_phuc: 8, tinh_cam: 6 }
      }
    ]
  },
  {
    id: "nghe_bac_si_thay_cu",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 26,
    tuoi_den: 58,
    ty_le_xuat_hien: 25,
    gif: "",
    icon: "🩺",
    dieu_kien: { nghe_nghiep: ["bac_si"] },
    noi_dung: "Ca trực đêm căng thẳng, băng ca đẩy vào phòng cấp cứu một bệnh nhân nguy kịch. Nhìn kỹ khuôn mặt hốc hác ấy, bạn sững người: đó là thầy giáo cũ năm cấp 3 của bạn.",
    lua_chon: [
      {
        nhan: "Tập trung toàn bộ tinh thần đứng mổ suốt 6 tiếng đồng hồ",
        ket_qua: "Ca phẫu thuật thành công mỹ mãn. Ngày xuất viện, thầy nắm tay bạn rưng rưng: 'Thầy tự hào về em.'",
        tac_dong: { suc_khoe: -10, tri_tue: 5, hanh_phuc: 20 }
      },
      {
        nhan: "Nhờ trưởng khoa đứng chính vì sợ tâm lý ảnh hưởng tay dao",
        ket_qua: "Thầy qua cơn nguy kịch an toàn, bạn ở bên chăm sóc hậu phẫu chu đáo.",
        tac_dong: { hanh_phuc: 10, tri_tue: 2 }
      }
    ]
  },
  {
    id: "nghe_giao_vien_hoc_tro",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 42,
    tuoi_den: 65,
    ty_le_xuat_hien: 28,
    gif: "",
    icon: "💐",
    dieu_kien: { nghe_nghiep: ["giao_vien"] },
    noi_dung: "Một buổi chiều cuối thu, có nhóm người trưởng thành đứng trước cổng nhà bạn, tay cầm bó hoa cúc họa mi: 'Thầy/cô còn nhớ lớp mình 20 năm trước không ạ?'",
    lua_chon: [
      {
        nhan: "Mời cả lớp vào nhà pha trà ôn lại kỷ niệm xưa",
        ket_qua: "Những đứa học trò nghịch ngợm năm nào nay đã làm bác sĩ, kỹ sư, chủ doanh nghiệp. Bạn thấy cả đời đứng bục giảng của mình thật xứng đáng.",
        tac_dong: { hanh_phuc: 25, tien: 10000000, ly_do_tien: "Quà tri ân của học trò cũ" }
      },
      {
        nhan: "Chụp chung tấm ảnh kỷ niệm rồi tiễn các em về vì sợ làm phiền",
        ket_qua: "Tấm ảnh được đăng lên nhóm lớp với hàng trăm bình luận ấm áp.",
        tac_dong: { hanh_phuc: 14 }
      }
    ]
  },
  {
    id: "nghe_shipper_bom_hang",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 18,
    tuoi_den: 55,
    ty_le_xuat_hien: 30,
    gif: "",
    icon: "🧋",
    dieu_kien: { nghe_nghiep: ["shipper"] },
    noi_dung: "Trời mưa tầm tã, bạn ôm đơn hàng 15 ly trà sữa full topping đứng trước cổng khu công nghiệp 40 phút nhưng khách thuê bao không liên lạc được!",
    lua_chon: [
      {
        nhan: "Cắn răng ứng tiền túi đền đơn rồi đem trà sữa tặng trẻ em xóm trọ",
        ket_qua: "Mất đứt mấy ngày công chạy xe, nhưng nhìn lũ trẻ xóm trọ reo hò chia nhau từng ly trà sữa, lòng bạn cũng dịu lại.",
        tac_dong: { tien: -1200000, ly_do_tien: "Bị bom 15 ly trà sữa", hanh_phuc: 4 }
      },
      {
        nhan: "Lên hội nhóm Shipper đăng bài nhờ mọi người giải cứu đơn hàng",
        ket_qua: "Anh em đồng nghiệp và người đi đường thương tình mua ủng hộ hết sạch trong 15 phút!",
        tac_dong: { tien: -200000, ly_do_tien: "Hao hụt giải cứu đơn bom hàng", hanh_phuc: 10 }
      }
    ]
  },
  {
    id: "nghe_tho_sua_xe_ngo_ti",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 18,
    tuoi_den: 58,
    ty_le_xuat_hien: 30,
    gif: "",
    icon: "🔧",
    dieu_kien: { nghe_nghiep: ["tho_sua_xe"] },
    noi_dung: "Một ông khách đi xe tay ga đời mới tấp vào tiệm. Bạn hì hục tháo dàn áo, chỉnh lại dây ga, bơm bánh mất gần tiếng đồng hồ. Xong xuôi ông bảo: 'Tưởng ngó tí thôi chứ lấy tiền gì!'",
    lua_chon: [
      {
        nhan: "Cười xòa xua tay: 'Thôi lần sau hỏng gì bác ghé ủng hộ cháu'",
        ket_qua: "Tuần sau ông khách quay lại thật, kéo theo cả hội bạn tới bảo dưỡng xe định kỳ!",
        tac_dong: { tien: 12000000, ly_do_tien: "Khách quen giới thiệu thêm khách mới", hanh_phuc: 8 }
      },
      {
        nhan: "Giải thích rõ ràng công tháo lắp và thu đúng giá thợ",
        ket_qua: "Ông khách lầm bầm trả tiền rồi phóng đi, nhưng bạn giữ được nguyên tắc nghề nghiệp của mình.",
        tac_dong: { tien: 300000, ly_do_tien: "Tiền công sửa xe", hanh_phuc: -3 }
      }
    ]
  },
  {
    id: "nghe_tiktoker_boc_phot",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 18,
    tuoi_den: 45,
    ty_le_xuat_hien: 28,
    gif: "",
    icon: "📱",
    dieu_kien: { nghe_nghiep: ["tiktoker"] },
    noi_dung: "Một tài khoản ẩn danh bất ngờ đăng clip bóc phốt sản phẩm bạn từng nhận quảng cáo tháng trước là hàng kém chất lượng. Bình luận tiêu cực tràn ngập kênh của bạn!",
    lua_chon: [
      {
        nhan: "Quay clip xin lỗi thẳng thắn, tự bỏ tiền hoàn trả cho người mua qua link của mình",
        ket_qua: "Bạn mất một khoản tiền lớn để đền bù, nhưng sự tử tế giúp kênh giữ được tệp fan trung thành.",
        tac_dong: { tien: -60000000, ly_do_tien: "Hoàn tiền đền bù cho người theo dõi", hanh_phuc: 4, tri_tue: 5 }
      },
      {
        nhan: "Khóa bình luận, đăng status thách thức cư dân mạng",
        ket_qua: "Nhãn hàng đồng loạt hủy hợp đồng, lượng follow tụt không phanh.",
        tac_dong: { tien: -30000000, ly_do_tien: "Bị nhãn hàng phạt hủy hợp đồng", hanh_phuc: -15, ngoai_hinh: -3 }
      }
    ]
  },

  // =========================================================================
  // 6. SỰ KIỆN MỞ QUÁN KINH DOANH
  // =========================================================================
  {
    id: "mo_quan_rieng",
    loai: "tinh_huong",
    uu_tien: 55,
    tuoi_tu: 24,
    tuoi_den: 42,
    ty_le_xuat_hien: 35,
    gif: "",
    icon: "🏪",
    dieu_kien: { cam_dau_an: ["chu_quan"] },
    noi_dung: "Chủ mặt bằng góc ngã tư đang cần sang nhượng lại quán kinh doanh với giá 300 triệu đồng. Vị trí rất đẹp, nhưng bạn sẽ phải dốc vốn liếng vào đây.",
    lua_chon: [
      {
        nhan: "Chi 300 triệu sang lại quán và tự tay làm chủ (Cần 300 triệu tiền mặt)",
        dieu_kien: { tien_min: 300000000 },
        ket_qua: "Bạn chính thức trở thành chủ quán! Tiền mặt giảm đi 300 triệu, đổi lại từ nay mỗi năm quán sẽ mang về dòng tiền lợi nhuận riêng cho bạn.",
        tac_dong: { tien: -300000000, ly_do_tien: "Vốn sang nhượng & mở quán riêng", suc_khoe: -8, hanh_phuc: 12 },
        them_dau_an: "chu_quan",
        mo_quan: true
      },
      {
        nhan: "Chưa mạo hiểm, tiếp tục tích lũy thêm",
        ket_qua: "Bạn giữ chặt số tiền trong tay cho an toàn, thỉnh thoảng đi ngang qua quán lại tự hỏi 'giá như'.",
        tac_dong: { hanh_phuc: -4 }
      }
    ]
  },

  // =========================================================================
  // 7. TÌNH HUỐNG QUÁ KHỨ, TUỔI THƠ & HIỆU ỨNG CÁNH BƯỚM
  // =========================================================================
  {
    id: "bi_cho_can_nho",
    loai: "tinh_huong",
    uu_tien: 20,
    tuoi_tu: 4,
    tuoi_den: 7,
    ty_le_xuat_hien: 25,
    gif: "",
    icon: "🐕",
    noi_dung: "Đang mải chạy chơi ngoài ngõ, một con chó lạ lao tới cắn vào bắp chân bạn rồi chạy biến!",
    lua_chon: [
      {
        nhan: "Báo ngay với bố mẹ để đi tiêm phòng dại",
        ket_qua: "Bạn khóc mếu máo mách bố mẹ. Dù phải đi tiêm mấy mũi đau điếng nhưng bạn hoàn toàn bình an.",
        tac_dong: { suc_khoe: -2, hanh_phuc: -4, tien: -1500000, ly_do_tien: "Tiền tiêm phòng dại" },
        ty_le_chet: 0,
        them_dau_an: "can_than"
      },
      {
        nhan: "Sợ bị mắng nên giấu nhẹm, mặc kệ vết cắn",
        ket_qua: "May mắn con chó đó không mang mầm bệnh. Vết thương tự lành, nhưng từ đó bạn rất sợ chó.",
        ket_qua_chet: "Vài tháng sau, cơn dại phát tác đột ngột. Bạn qua đời vì sự chủ quan năm đó.",
        danh_hieu_chet: "Nạn nhân của sự chủ quan",
        tac_dong: { suc_khoe: -8, hanh_phuc: -5 },
        ty_le_chet: 65,
        them_dau_an: "so_cho"
      }
    ]
  },
  {
    id: "gap_cho_du_tuoi_teen",
    loai: "tinh_huong",
    uu_tien: 25,
    tuoi_tu: 14,
    tuoi_den: 22,
    gif: "",
    icon: "🦮",
    dieu_kien: { can_dau_an: ["so_cho"] },
    noi_dung: "Trên đường đi học về tối muộn, bạn chạm mặt một con chó lớn sủa gầm gừ chắn ngang lối. Ký ức bị chó cắn hồi nhỏ ùa về khiến chân bạn run rẩy.",
    lua_chon: [
      {
        nhan: "Đứng im hít thở sâu, từ từ lùi lại đi đường vòng",
        ket_qua: "Bạn mất thêm 20 phút đi vòng nhưng về nhà an toàn, vượt qua được nỗi ám ảnh năm xưa.",
        tac_dong: { hanh_phuc: 8, tri_tue: 3 },
        ty_le_chet: 0,
        xoa_dau_an: "so_cho"
      },
      {
        nhan: "Hoảng loạn quay đầu bỏ chạy thục mạng",
        ket_qua: "Con chó đuổi theo sủa vang nhưng bạn kịp trèo lên cổng nhà dân gần đó.",
        ket_qua_chet: "Trong lúc hoảng loạn lao ra đường lớn, bạn không quan sát và gặp tai nạn giao thông.",
        danh_hieu_chet: "Chạy trốn nỗi sợ",
        tac_dong: { suc_khoe: -12, hanh_phuc: -8 },
        ty_le_chet: 30
      }
    ]
  },
  {
    id: "duoc_moi_dong_quang_cao",
    loai: "tinh_huong",
    uu_tien: 15,
    tuoi_tu: 15,
    tuoi_den: 17,
    ty_le_xuat_hien: 35,
    gif: "",
    icon: "🎬",
    noi_dung: "Một người lạ chặn bạn trước cổng trường, tự xưng là đạo diễn và mời bạn đi thử vai quảng cáo.",
    lua_chon: [
      {
        nhan: "Tự tin đi thử vai cùng bố mẹ",
        dieu_kien: { ngoai_hinh_min: 65 },
        ket_qua: "Gương mặt bạn xuất hiện trên tivi suốt một mùa Tết. Cả họ gọi bạn là 'ngôi sao'.",
        tac_dong: { tien: 50000000, ly_do_tien: "Cát-xê đóng quảng cáo Tết", hanh_phuc: 10, tri_tue: -3 }
      },
      {
        nhan: "Từ chối, về nhà ôn bài",
        ket_qua: "Bạn về giải nốt tập đề toán. Đến giờ bạn vẫn không biết ông ấy có phải đạo diễn thật không.",
        tac_dong: { tri_tue: 8 }
      }
    ]
  },
  {
    id: "hoc_bong_du_hoc",
    loai: "tinh_huong",
    uu_tien: 45,
    tuoi_tu: 22,
    tuoi_den: 25,
    gif: "",
    icon: "🌍",
    dieu_kien: { can_dau_an: ["sinh_vien"] },
    noi_dung: "Thầy hướng dẫn gọi bạn lên văn phòng: có một suất học bổng thạc sĩ ở nước ngoài, nhưng mẹ bạn ở nhà đang yếu.",
    lua_chon: [
      {
        nhan: "Nộp hồ sơ, đi du học",
        dieu_kien: { tri_tue_min: 80 },
        ket_qua: "Hai năm xa nhà với mì gói và thư viện. Bạn trở về là một con người khác.",
        tac_dong: { tri_tue: 15, tien: 100000000, ly_do_tien: "Học bổng thạc sĩ", hanh_phuc: -8, quan_he_bo_me: -10 }
      },
      {
        nhan: "Ở lại chăm mẹ và đi làm gần nhà",
        ket_qua: "Bạn không có tấm bằng ấy, nhưng bạn có thêm nhiều bữa cơm với mẹ.",
        tac_dong: { hanh_phuc: 15, tien: 20000000, ly_do_tien: "Lương khởi điểm gần nhà", quan_he_bo_me: 12 }
      }
    ]
  },
  {
    id: "kham_suc_khoe_dinh_ky",
    loai: "tinh_huong",
    uu_tien: 40,
    tuoi_tu: 42,
    tuoi_den: 50,
    ty_le_xuat_hien: 35,
    gif: "",
    icon: "🫀",
    dieu_kien: { can_dau_an: ["can_than"] },
    noi_dung: "Dạo này bạn hay tức ngực. Bạn chợt nhớ lần bị chó cắn hồi bé, bố mẹ đã dạy: có gì lạ thì phải đi khám ngay.",
    lua_chon: [
      {
        nhan: "Xin nghỉ một hôm đi khám",
        ket_qua: "Bác sĩ phát hiện bệnh tim từ sớm. Thói quen từ năm xưa vừa cứu mạng bạn.",
        tac_dong: { suc_khoe: 12, tien: -15000000, ly_do_tien: "Chi phí khám & điều trị tim sớm" }
      },
      {
        nhan: "Bận quá, để sang năm",
        ket_qua: "Cơn đau qua đi, nhưng bạn không còn khỏe như trước.",
        ket_qua_chet: "Bạn gục xuống bàn làm việc trong một đêm tăng ca. Sang năm đã không kịp đến.",
        danh_hieu_chet: "Hẹn Sang Năm",
        tac_dong: { suc_khoe: -20 },
        ty_le_chet: 25
      }
    ]
  },
  {
    id: "hop_lop_cuoi_doi",
    loai: "tinh_huong",
    uu_tien: 15,
    tuoi_tu: 66,
    tuoi_den: 73,
    ty_le_xuat_hien: 30,
    gif: "",
    icon: "👴",
    noi_dung: "Lớp cấp ba tổ chức họp mặt. Tin nhắn ghi: 'Đến đi, mỗi năm lại vắng thêm vài đứa.'",
    lua_chon: [
      {
        nhan: "Bắt xe về họp lớp",
        ket_qua: "Một đám tóc bạc gọi nhau bằng biệt danh năm 17 tuổi. Bạn cười đến chảy nước mắt.",
        tac_dong: { hanh_phuc: 20, suc_khoe: -3, tien: -2000000, ly_do_tien: "Chi phí đi họp lớp" }
      },
      {
        nhan: "Ở nhà cho khỏe",
        ket_qua: "Bạn xem ảnh họ gửi vào nhóm chat, phóng to từng gương mặt một.",
        tac_dong: { hanh_phuc: -10, suc_khoe: 2 }
      }
    ]
  },

  // =========================================================================
  // 8. SỰ KIỆN TÀI CHÍNH & ĐỜI THƯỜNG
  // =========================================================================
  {
    id: "li_xi_tet",
    loai: "tinh_huong",
    uu_tien: 15,
    tuoi_tu: 7,
    tuoi_den: 14,
    ty_le_xuat_hien: 40,
    gif: "",
    icon: "🧧",
    noi_dung: "Mùng 1 Tết, túi bạn căng phồng phong bao đỏ. Mẹ bước tới với nụ cười hiền từ đáng ngờ: \"Đưa mẹ giữ hộ cho.\"",
    lua_chon: [
      { nhan: "Ngoan ngoãn đưa mẹ giữ hộ", ket_qua: "Mẹ giữ hộ thật. Một trong những kỳ tích hiếm hoi của lịch sử Việt Nam.", tac_dong: { tien: 1500000, ly_do_tien: "Tiền lì xì mẹ giữ hộ" } },
      { nhan: "Giấu đi mua đồ chơi", ket_qua: "Bạn tiêu sạch trong ba ngày cho súng nước và siêu nhân. Không hối hận một giây nào.", tac_dong: { hanh_phuc: 8 } }
    ]
  },
  {
    id: "den_do",
    loai: "ngau_nhien",
    uu_tien: 10,
    tuoi_tu: 8,
    tuoi_den: 16,
    ty_le_xuat_hien: 20,
    gif: "",
    icon: "🚲",
    noi_dung: "Bạn mượn xe đạp của thằng bạn để biểu diễn thả hai tay. Phần biểu diễn thành công, chiếc xe thì không. Tiền đền trích từ heo đất.",
    tac_dong: { tien: -800000, ly_do_tien: "Đền sửa xe đạp cho bạn", hanh_phuc: -4 }
  },
  {
    id: "xe_may_dau_doi",
    loai: "tinh_huong",
    uu_tien: 30,
    tuoi_tu: 19,
    tuoi_den: 27,
    ty_le_xuat_hien: 35,
    gif: "",
    icon: "🛵",
    dieu_kien: { cam_dau_an: ["co_xe_may"] },
    noi_dung: "Sáng nào bạn cũng chen xe buýt, mặt áp vào nách một người lạ. Đã đến lúc nghĩ về chiếc xe máy đầu đời?",
    lua_chon: [
      { nhan: "Mua đứt xe máy (35 triệu)", dieu_kien: { tien_min: 35000000 }, mua: "xe_may", ket_qua: "Chuyến đầu tiên, bạn chở mẹ đi một vòng phố. Mẹ ngồi sau cứ bảo đi chậm thôi, mà cười suốt.", tac_dong: { hanh_phuc: 12 } },
      { nhan: "Trả góp, đi trước tính sau", nhan_tai_san: "xe_may", ket_qua: "Xe đẹp, máy êm, tin nhắn nhắc nợ cũng rất đều đặn.", tac_dong: { hanh_phuc: 7, tien: -6000000, ly_do_tien: "Trả trước mua xe máy", no: 29000000 } },
      { nhan: "Xe buýt muôn năm", ket_qua: "Bạn thuộc tên mọi bác tài tuyến 32. Tiết kiệm được một mớ.", tac_dong: { tien: 8000000, ly_do_tien: "Tiết kiệm tiền đi xe buýt", hanh_phuc: -4 } }
    ]
  },
  {
    id: "bay_no",
    loai: "tinh_huong",
    uu_tien: 25,
    tuoi_tu: 20,
    tuoi_den: 29,
    ty_le_xuat_hien: 22,
    gif: "",
    icon: "🧋",
    noi_dung: "Thằng bạn thân lâu năm gọi lúc nửa đêm: \"Góp vốn với tao mở chuỗi trà sữa sầu riêng mắm tôm. Không có tiền thì tao biết cái app cho vay nhanh lắm.\"",
    lua_chon: [
      { nhan: "Vay app góp vốn, tin bạn", ket_qua: "Chuỗi trà sữa trụ được 19 ngày. Bạn thân đổi số. App tín dụng đen thì nhớ số bạn rất kỹ.", tac_dong: { no: 80000000, hanh_phuc: -15 } },
      { nhan: "Từ chối, mời nó bát phở", ket_qua: "Nó giận bạn hai tháng, rồi quay lại cảm ơn vì hôm đó bạn can.", tac_dong: { tien: -100000, ly_do_tien: "Mời bạn bát phở", tri_tue: 4 } }
    ]
  },
  {
    id: "mua_cuoi",
    loai: "ngau_nhien",
    uu_tien: 15,
    lap_lai: true,
    tuoi_tu: 23,
    tuoi_den: 35,
    ty_le_xuat_hien: 25,
    gif: "",
    icon: "💌",
    noi_dung: "Cuối năm, bão thiệp cưới đổ bộ. Riêng tháng 12 bạn ăn cỗ bảy lần, ví bạn thì nhịn đói.",
    tac_dong: { tien: [-10000000, -5000000], ly_do_tien: "Tiền mừng mùa cưới", hanh_phuc: 2 }
  },
  {
    id: "mat_viec",
    loai: "ngau_nhien",
    uu_tien: 40,
    tuoi_tu: 26,
    tuoi_den: 55,
    ty_le_xuat_hien: 4,
    gif: "",
    icon: "📦",
    noi_dung: "Công ty \"tái cấu trúc\". Bạn ôm thùng giấy đựng cái cốc và chậu xương rồng ra về. Tối đó bạn vẫn nói với bố là công việc ổn. (Một năm không có lương)",
    tac_dong: { that_nghiep: 1, hanh_phuc: -15 }
  },
  {
    id: "mua_nha_tra_gop",
    loai: "tinh_huong",
    uu_tien: 35,
    tuoi_tu: 30,
    tuoi_den: 45,
    ty_le_xuat_hien: 28,
    gif: "",
    icon: "🏢",
    dieu_kien: { cam_dau_an: ["co_nha_rieng"] },
    noi_dung: "Cô môi giới dẫn bạn lên tầng 18, mở cửa ban công: căn hộ 2 tỷ, chiều nào cũng có nắng. Bạn đã tưởng tượng ra chỗ phơi quần áo rồi.",
    lua_chon: [
      { nhan: "Ký! Dồn tiền mặt trả trước, còn lại góp 25 năm", dieu_kien: { tien_min: 300000000 }, mua: "chung_cu", tra_gop: true, ket_qua: "Đêm đầu tiên chưa có giường, bạn trải chiếu nằm giữa nhà và thấy mình giàu nhất thế giới.", tac_dong: { hanh_phuc: 20, tinh_cam: 10 } },
      { nhan: "Ở trọ tiếp cho nhẹ đầu", ket_qua: "Bạn về phòng trọ. Bà chủ nhà báo tin mừng: tháng sau tăng giá.", tac_dong: { hanh_phuc: -6 } }
    ]
  },
  {
    id: "bao_lanh_no",
    loai: "tinh_huong",
    uu_tien: 30,
    tuoi_tu: 33,
    tuoi_den: 55,
    ty_le_xuat_hien: 15,
    gif: "",
    icon: "📝",
    noi_dung: "Cậu ruột, người từng cõng bạn đi viện năm bạn sốt 40 độ, vỡ nợ. Cậu cúi mặt xin bạn đứng tên vay hộ 400 triệu.",
    lua_chon: [
      { nhan: "Từ chối", ket_qua: "Cậu bảo: \"Ừ, cậu hiểu.\" Từ đó giỗ ông, cậu ngồi mâm khác.", tac_dong: { hanh_phuc: -15 } },
      { nhan: "Ký, vì đó là cậu", ket_qua: "Ba tháng sau cậu mất liên lạc. 400 triệu giờ mang tên bạn.", tac_dong: { no: 400000000, hanh_phuc: -10 } }
    ]
  },
  {
    id: "vien_phi",
    loai: "tinh_huong",
    uu_tien: 60,
    tuoi_tu: 35,
    tuoi_den: 59,
    ty_le_xuat_hien: 10,
    gif: "",
    icon: "🏥",
    noi_dung: "Bác sĩ đặt phim chụp xuống bàn: cần phẫu thuật gấp, chi phí khoảng 200 triệu. Ngoài hành lang, người nhà bạn đã bắt đầu gọi điện vay từng nhà.",
    lua_chon: [
      { nhan: "Mổ ngay, thiếu thì vay (200 triệu)", ket_qua: "Bạn tỉnh dậy, việc đầu tiên nhìn thấy là người thân ngủ gục bên giường, tay vẫn nắm tay bạn.", tac_dong: { tien: -200000000, ly_do_tien: "Chi phí phẫu thuật cấp cứu", suc_khoe: 10 } },
      { nhan: "Uống thuốc cầm chừng để giữ tiền", ket_qua: "Bạn qua được, nhưng cơ thể không bao giờ trở lại như trước.", ket_qua_chet: "Bạn để dành được 200 triệu cho gia đình. Gia đình chỉ ước có bạn.", danh_hieu_chet: "Tiền Còn Người Mất", ty_le_chet: 40, tac_dong: { suc_khoe: -30, hanh_phuc: -15 } }
    ]
  },
  {
    id: "giat_dien_thoai",
    loai: "tinh_huong",
    uu_tien: 12,
    tuoi_tu: 15,
    tuoi_den: 70,
    ty_le_xuat_hien: 14,
    gif: "",
    icon: "📱",
    dieu_kien: { can_dau_an: ["dung_dien_thoai_xin"] },
    noi_dung: "Bạn đang đứng vỉa hè selfie góc nghiêng thần thánh thì hai thanh niên đi xe máy áp sát, giật chiếc flagship mới mua!",
    lua_chon: [
      { nhan: "Buông tay, giữ người", ket_qua: "Mất máy, còn người. Bức selfie cuối cùng đã kịp lên mây, khá đẹp.", mat_tai_san: "dien_thoai", tac_dong: { hanh_phuc: -12 } },
      { nhan: "Đuổi theo!", ket_qua: "Bạn chạy 400m bằng dép tổ ong, ngã trầy hết đầu gối, máy vẫn mất.", ket_qua_chet: "Bạn lao theo ra giữa ngã tư và không thấy chiếc xe tải đang tới.", danh_hieu_chet: "Người Quý Hơn Của", ty_le_chet: 12, mat_tai_san: "dien_thoai", tac_dong: { suc_khoe: -15, hanh_phuc: -15 } }
    ]
  },
  {
    id: "ban_muon_o_to",
    loai: "tinh_huong",
    uu_tien: 15,
    tuoi_tu: 18,
    tuoi_den: 75,
    ty_le_xuat_hien: 18,
    gif: "",
    icon: "🚗",
    dieu_kien: { can_dau_an: ["co_o_to"] },
    noi_dung: "Bạn cũ mượn ô tô về quê ra mắt nhà người yêu. Tối đó nó gọi: \"Mày bình tĩnh nghe tao nói...\"",
    lua_chon: [
      { nhan: "Tự bỏ tiền sửa, giữ tình bạn", ket_qua: "Xe mất cái đầu, bạn mất 80 triệu. Đám cưới nó, bạn ngồi mâm danh dự.", tac_dong: { tien: -80000000, ly_do_tien: "Sửa ô tô giúp bạn cũ", hanh_phuc: 5 } },
      { nhan: "Bắt nó đền từng đồng", ket_qua: "Nó đền đủ, chuyển khoản kèm nội dung: \"het ban\".", tac_dong: { hanh_phuc: -12 } }
    ]
  },
  {
    id: "gap_idol",
    loai: "tinh_huong",
    uu_tien: 10,
    tuoi_tu: 13,
    tuoi_den: 60,
    ty_le_xuat_hien: 18,
    gif: "",
    icon: "✨",
    dieu_kien: { can_dau_an: ["fan_cung_idol"] },
    noi_dung: "Sân bay Tân Sơn Nhất. Người đeo khẩu trang đang đứng cạnh bạn ở băng chuyền hành lý... chính là idol của bạn.",
    lua_chon: [
      { nhan: "Lịch sự xin chữ ký", ket_qua: "Idol ký lên vé máy bay và nói cảm ơn bạn đã ủng hộ. Bạn ép plastic tấm vé, ghi vào di chúc.", tac_dong: { hanh_phuc: 30 } },
      { nhan: "Hét lên", ket_qua: "300 người quay lại, idol được vệ sĩ bế đi. Clip mặt bạn đạt 2 triệu view.", tac_dong: { hanh_phuc: 8, ngoai_hinh: -5 } }
    ]
  }
];