"""Lịch dương dùng để kiểm tra các bài ngày tháng."""


def nhuan(y):
    return y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)


def ngay_thang(m, y):
    if m == 2:
        return 29 if nhuan(y) else 28
    if m in (4, 6, 9, 11):
        return 30
    return 31


def hop_le(d, m, y):
    if y < 1 or m < 1 or m > 12 or d < 1:
        return False
    return d <= ngay_thang(m, y)


def ngay_ke(d, m, y):
    d += 1
    if d > ngay_thang(m, y):
        d = 1
        m += 1
        if m > 12:
            m = 1
            y += 1
    return d, m, y


def so_ngay(d1, m1, y1, d2, m2, y2):
    """Số ngày từ ngày 1 đến ngày 2, không âm khi ngày 2 đứng sau hoặc trùng."""
    if (y1, m1, d1) > (y2, m2, d2):
        raise ValueError("ngày đảo")
    n = 0
    d, m, y = d1, m1, y1
    while (y, m, d) != (y2, m2, d2):
        d, m, y = ngay_ke(d, m, y)
        n += 1
        if n > 4000000:
            raise ValueError("quá dài")
    return n


def stt_ngay(d, m, y):
    n = d
    for t in range(1, m):
        n += ngay_thang(t, y)
    return n
