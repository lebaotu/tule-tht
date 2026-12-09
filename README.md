# Soạn đề Tin học trẻ bảng A1 – Cấp Tiểu học

Trường Tiểu học Huỳnh Ngọc Huệ, Đà Nẵng.
Tác giả: Lê Bảo Tú — Giáo viên Tin học.
158 Hà Huy Tập, Phường Thanh Khê, Thành phố Đà Nẵng.

Trang này soạn đề luyện tập theo cấu trúc hội thi Tin học trẻ bảng A1. Học sinh làm bài bằng Python và được chấm theo Subtest ngay trên web. Mỗi test tối đa 2 giây.

## Mở trên máy có mạng

Vào https://lebaotu.github.io/tule-tht/ . Bấm **Vào phòng soạn đề**, chọn mức độ, khung đề và dạng, rồi bấm **Tạo đề mới**.

Chọn **Cả đề 4 bài** để ra đề 4 bài thuộc 4 dạng khác nhau. Chọn một dạng để luyện một bài của dạng đó. Nút **Xóa lịch sử đề đã ra** xóa các bài đã dùng trên máy.

## Mở từ USB, không cần mạng

1. Tải `Soan-de-A1-offline.zip` và giải nén.
2. Nhấp đúp `Soan-de-A1.html`.
3. Giữ thư mục `pyodide` nằm cạnh file HTML.

File HTML đã nhúng mã nguồn và logo. Bộ chạy Python nằm trong thư mục `pyodide`, gồm file `payload.js` để chấm được khi nhấp đúp file HTML.

## Kiểm thử kho bài

Từ thư mục dự án:

```
/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc test/kiem_tra.js
python3 test/cham_python.py /tmp/a1-tests.json
```

Khi kho đã đủ 500 bài, thêm `jsc -e 'SOAN_DU_FLAG=1' test/kiem_tra.js` để kiểm tỉ lệ từng dạng.
