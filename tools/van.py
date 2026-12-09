"""Ghép câu chuyện đề, đủ 4–6 câu và 60–120 chữ."""
import re

NOI = [
    "sân trường Huỳnh Ngọc Huệ",
    "thư viện tầng hai",
    "phòng tin học",
    "hội trường trường",
    "sân bóng sau dãy nhà A",
    "vườn hoa cuối sân",
    "căng tin giờ ra chơi",
    "nhà xe đạp",
    "hành lang tầng một",
    "phòng truyền thống",
    "sân khấu đêm Trung thu",
    "bến sông Hàn",
    "gần cầu Rồng",
    "bãi biển Mỹ Khê",
    "chợ Hàn buổi sớm",
    "bảo tàng Điêu khắc Chăm",
    "bán đảo Sơn Trà",
    "chân núi Ngũ Hành Sơn",
    "công viên 29 tháng 3",
    "nhà thiếu nhi quận",
    "câu lạc bộ cờ vua",
    "phòng âm nhạc",
    "xưởng gấp giấy",
    "vườn cây của trường",
    "ao cá phía sau",
    "khu trại hè",
    "xe buýt đưa đón",
    "phòng tập nấu ăn",
    "hội chợ sách",
    "sân hội khỏe",
    "lễ khai giảng",
    "đêm Trung thu xóm",
    "nhà văn hóa phường",
    "hiệu sách trên đường Hà Huy Tập",
    "tiệm bánh gần trường",
    "bưu điện nhỏ",
    "phòng y tế học đường",
    "vườn rau của lớp",
    "bãi biển Xuân Thiều",
    "đồi thông Hòa Bắc",
    "làng gốm Non Nước",
    "xưởng đèn lồng",
    "sân cầu lông",
    "bể bơi thiếu nhi",
    "nhà thi đấu quận",
    "thư viện lưu động",
    "sân đình làng",
    "phòng thí nghiệm nhỏ",
    "vườn dừa ngoại thành",
    "bến xe buýt trường",
]

NV = [
    "Minh", "Lan", "Hà", "Khoa", "My", "Tuấn", "An", "Chi", "Đạt", "Hương",
    "Nam", "Vy", "Phong", "Quỳnh", "Bảo", "Trang", "Huy", "Ngọc", "Long", "Mai",
    "Khôi", "Na", "Dũng", "Thảo", "Phúc", "Giang", "Hiếu", "Ly", "Sơn", "Trâm",
    "cô Hoa", "thầy Nam", "cô Lan", "bác Tư", "chú Hải", "bà Năm", "ông Bình", "cô Yến",
]

LOP = ["lớp 3/1", "lớp 3/4", "lớp 4/2", "lớp 4/5", "lớp 5/1", "lớp 5/2", "lớp 5/3", "tổ trực nhật", "đội sao đỏ", "câu lạc bộ tin học"]

LUC = [
    "Chiều thứ sáu",
    "Sáng thứ hai",
    "Buổi chiều mát",
    "Giờ ra chơi",
    "Tối trung thu",
    "Sáng khai giảng",
    "Cuối tiết học",
    "Trưa chủ nhật",
    "Sáng thứ bảy",
    "Đầu giờ chào cờ",
    "Chiều mưa nhẹ",
    "Sáng mùa hè",
]

DIP = [
    "ngày hội đọc sách",
    "hội khỏe phù đổng",
    "Tết Nguyên đán",
    "Tết Trung thu",
    "Quốc tế Thiếu nhi",
    "ngày Nhà giáo Việt Nam",
    "buổi ngoại khóa",
    "giờ sinh hoạt sao",
    "cuộc thi nhỏ trong lớp",
    "buổi tổng kết tháng",
]

HOI = [
    "Hãy tính {muc}.",
    "Các bạn cần tìm {muc}.",
    "Cô nhờ cả lớp xác định {muc}.",
    "In ra {muc}.",
    "Giúp {nv} tìm {muc}.",
    "Cho biết {muc}.",
    "Viết kết quả của {muc}.",
    "Tìm giúp tổ {muc}.",
    "Báo lại cho cô {muc}.",
    "Lập kết quả cho {muc}.",
    "Xác định giúp các bạn {muc}.",
    "Đưa ra {muc}.",
]


def dem_chu(s):
    return len([w for w in re.split(r"\s+", s.strip()) if w])


def so_cau(s):
    return [p.strip() for p in re.split(r"[.!?]+", s) if p.strip()]


def lap(p, mini_cau, stt):
    nv = NV[stt % len(NV)]
    noi = NOI[stt % len(NOI)]
    lop = LOP[stt % len(LOP)]
    luc = LUC[stt % len(LUC)]
    dip = DIP[stt % len(DIP)]
    hoi = HOI[stt % len(HOI)].format(muc=p["muc"], nv=nv)
    quy = p["quy"].strip()
    if not quy.endswith("."):
        quy += "."
    viec = p["viec"]
    kieu = stt % 6
    if kieu == 0:
        mo = f"{luc}, bạn {nv} cùng {lop} ở {noi} đang {viec}."
    elif kieu == 1:
        mo = f"Nhân dịp {dip}, {noi} đông hơn mọi ngày. {nv} phụ trách {viec}."
    elif kieu == 2:
        mo = f"Ở {noi}, {lop} đang {viec}. Bạn {nv} cầm vở ra ghi từng bước."
    elif kieu == 3:
        mo = f"{luc} tại {noi}, cô giao cho {nv} và {lop} một việc: {viec}."
    elif kieu == 4:
        mo = f"Trên bảng ở {noi} có một quy tắc mới. {nv} đọc chậm cho {lop} nghe rồi cùng {viec}."
    else:
        mo = f"{nv} đến {noi} sớm hơn cả lớp. Hôm nay {lop} {viec}."
    cau = [
        mo,
        quy if quy.endswith(".") else quy + ".",
        mini_cau if mini_cau.endswith(".") else mini_cau + ".",
        hoi if hoi.endswith(".") else hoi + ".",
    ]
    # quy đã có thể là 2 câu, tổng sẽ là 5 câu nếu quy có 2 câu và các câu kia 1.
    text = " ".join(cau)
    text = re.sub(r"\s+", " ", text).strip()
    return text, nv, noi
