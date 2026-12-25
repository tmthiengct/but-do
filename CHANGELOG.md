# Nhật ký thay đổi

## v1.10.1 – 25/12/2026
- Bảo vệ thông tin cá nhân: danh sách người được phép lưu bằng mã băm, không còn địa chỉ Gmail trong kho. Người chưa được cấp quyền thấy mã để gửi cho thầy Thiện.

## v1.10.0 – 25/12/2026
- **Căn ảnh thẻ viết lại**: định vị mắt và cằm rồi mới cắt khung, nên mặt nằm giữa và cỡ mặt đều nhau dù ảnh gốc chụp xa, gần hay lệch. Bộ dò mặt nằm sẵn trong trang, chạy không cần mạng, không gửi ảnh đi đâu.
- **Nạp gói ảnh thẻ (.json)** ở mục Lớp & ảnh học sinh: chỉ thay ảnh theo mã học sinh, giữ nguyên danh sách và thống kê.
- Nhúng trần `?embed=1&bare=1` cho phần mềm đã có sẵn thanh chọn trò chơi, lớp; thêm lệnh `butdo:panel` ẩn/hiện bảng cài đặt. Ảnh phần mềm gửi sang được căn lại một lần theo chuẩn mới.

## v1.9.2 – 25/12/2026
- Thông báo có bản mới: sửa nút “Cập nhật ngay” bị chữ trắng trên nền trắng; chuyển thành khung riêng ở góc phải, có nút “Để sau”, không che nút trò chơi và không hiện khi đang trình chiếu.

## v1.9.0 – 25/12/2026
- **Menu trái mới**: nền xanh mực, biểu tượng một màu, mục đang mở tô đỏ; đủ mọi mục trong một màn hình không phải cuộn. Ô chọn lớp bấm được cả khi menu thu gọn.
- **Bảng cài đặt mới** cho Gọi tên, Vòng quay, Ống kính, Ghép cặp: chia nhóm gập mở (nhớ trạng thái), nhóm đang gập ghi sẵn giá trị đang dùng; nút tăng giảm thay ô gõ số, công tắc thay ô đánh dấu, kiểu bay có hình minh họa; tiến độ và nút “Gọi lại từ đầu” luôn nằm ở chân bảng.
- Nút **Cài đặt** trên thanh trên: ẩn/hiện bảng để sân khấu rộng hơn.
- Sửa khung Câu hỏi bị đổ bóng, thụt lề sai; sau khi bấm công tắc hoặc danh sách chọn, phím Space gọi tên ngay.

## v1.8.3 – 23/12/2026
- Có thể đóng gói **Bút Đỏ Offline** (chỉ Gọi tên bằng ảnh + Vòng quay, không cần mạng) bằng `window.BUTDO_EDITION`; nạp lớp từ file `du-lieu-lop.js` của phần mềm quản lý phòng máy.
- Nhúng gọn `?embed=1&compact=1` (ẩn thanh menu của Bút Đỏ). Khi không có font Be Vietnam Pro (máy không mạng) dùng Segoe UI.

## v1.8.2 – 23/12/2026
- **Kết nối với phần mềm khác** (ví dụ Apps_QuanLy_PhongMay): mở Bút Đỏ với `?embed=1&host=…` (nhúng) hoặc `?link=1&host=…` (tab riêng). Phần mềm gửi danh sách lớp, mở từng trò, nhận sự kiện buổi học và lấy thống kê qua `butdo-connector.js`.
- An toàn: lần đầu giáo viên phải bấm “Cho phép kết nối”; chỉ nhận/trả dữ liệu cho đúng địa chỉ đã cho phép (hoặc có trong `embedHosts` của config.json).

## v1.8.1 – 11/12/2026
- Vòng quay: không còn bị méo khi bấm Trình chiếu/thoát trình chiếu (kể cả lúc đang quay); nút QUAY luôn nằm giữa vòng.
- Ống kính may mắn: màn hướng dẫn mới (minh họa khung quét, 3 bước, mẹo ánh sáng, nút “Bật camera & sẵn sàng”).
- **Tự căn giữa khuôn mặt** khi nhập ảnh: máy tách nền ảnh thẻ, tìm đỉnh đầu – cổ – tâm mặt rồi cắt vuông để mọi em cùng cỡ, mặt nằm giữa. Chọn lại thư mục ảnh gốc là cả lớp được căn chuẩn. Nút “✨ Căn giữa khuôn mặt” căn lại ảnh đã lưu (ảnh nào đã bị cắt mất cằm sẽ được báo tên để chọn lại ảnh gốc).

## v1.8.0 – 10/12/2026
- **Thống kê theo buổi học**: mọi lượt gọi (Gọi tên, Vòng quay, Ống kính) tự ghi vào buổi học hôm nay. Ô số liệu: đã gọi, chưa được gọi, câu hỏi đã dùng, tỉ lệ đúng cả lớp. Các thẻ 🏆 Xếp hạng, ❓ Theo câu hỏi (sắp “Khó nhất trước”, tên HS đúng/sai), ⏳ Chưa được gọi, 🕒 Diễn biến. Nút Buổi mới, Xoá buổi; thẻ “Tích lũy cả năm” giữ bảng cũ.
- **Xuất Excel (.xlsx)** 4 trang tính: Theo học sinh, Theo câu hỏi, Chi tiết, Chưa được gọi.
- **📊 Phân tích bằng AI**: tạo sẵn yêu cầu nhận xét cả lớp + từng em (mặc định chỉ gửi tên gọi, ẩn họ); sao chép sang Gemini/ChatGPT/Claude hoặc phân tích ngay bằng khóa Gemini đã lưu; xuất nhận xét ra Word.
- **Ghép cặp bằng ảnh** (trò mới): lồng quay xáo ảnh, nhả từng cặp/nhóm 2–6 em với ảnh lớn, tự động cả lớp hoặc từng nhóm một, em lẻ vào nhóm 3 hoặc đứng riêng, sao chép danh sách, trình chiếu.
- **Màn chia đôi khi trình chiếu**: chọn “Hiện câu hỏi: Chia đôi màn hình” – ảnh bay bên trái, câu hỏi và em trả lời bên phải.
- **Cắt ảnh từ ảnh tập thể**: trong Lớp & ảnh → “✂ Cắt từ ảnh tập thể”; tự tìm khuôn mặt (cần mạng lần đầu), bấm khuôn mặt → Enter để gắn ảnh cho em đang chọn, tự chuyển sang em tiếp theo chưa có ảnh. Ảnh tập thể không được lưu.

## v1.7.0 – 10/12/2026
- **Mỗi câu hỏi – một em**: “Số em mỗi lượt” đưa về 1 (5 em cùng lúc là do ô này để 5, không phải do bộ có 5 câu). Bấm **Câu tiếp ▶ / Space** là sang câu mới và gọi 1 em mới.
- Khung **Câu hỏi** dùng chung cho Gọi tên bằng ảnh, Vòng quay, Ống kính: chọn bộ, tiến độ “Đã hỏi x/y · ✔ · ✘”, nút ↺ Về câu 1; thứ tự Lần lượt/Ngẫu nhiên (không lặp câu trong một lượt bộ).
- **Hiện câu hỏi trước khi gọi tên**: cả lớp cùng suy nghĩ, rồi mới thả ảnh bay/quay/quét chọn em trả lời.
- **Đếm giờ suy nghĩ** (tùy chọn): đồng hồ đếm ngược, 5 giây cuối tích tắc, hết giờ báo “Hết giờ suy nghĩ!” và vẫn chờ thầy bấm.
- **🔊 Đọc câu hỏi** bằng giọng tiếng Việt của trình duyệt (Edge đọc tự nhiên nhất).
- **Khi trả lời sai**: Hiện đáp án / Cho em trả lời lại / Mời bạn khác. Nút **👉 Gọi bạn khác trả lời** giữ nguyên câu, chọn em khác.
- **⟳ Câu khác**: đổi câu hỏi mà không đổi em.
- **Màn Hoàn thành**: hỏi hết bộ thì hiện “Chúc mừng cả lớp!”, số câu Đúng/Chưa đúng, kết quả từng câu, nút “Hỏi lại từ câu 1”.
- Trái tim: tự thu nhỏ ảnh cho vừa đường viền, không còn chồng chéo khi lớp đông hoặc để “Chỉ ảnh”.

## v1.6.1 – 09/12/2026
- Kiểu bay mượt, chậm rãi trở lại như trước: bỏ cách “đẩy cứng” khi tránh che khuất, thay bằng giãn cách mềm (ảnh trôi ra từ từ, không giật).
- Thay kiểu Xoáy ốc bằng **Trái tim ♥** (1–2 vòng tim, phân bố đều theo đường viền).
- Màn hình kết quả nhiều em: nút “✔ Đúng / ✘ Chưa đúng” không còn tràn khung; ô đáp án hiển thị gọn, không bị xuống dòng từng chữ.
- “Gọi lại từ đầu”: có hỏi xác nhận, xóa hẳn danh sách đã gọi, đưa số lượt về 0, dựng lại sân khấu (giữ thống kê đúng/sai).
- Menu thu gọn: logo, chip lớp, ảnh đại diện không còn tràn; nút « / » đổi chiều theo trạng thái.

## v1.6.0 – 06/12/2026
- Thông báo giữa màn hình trước mỗi lần tải ảnh: ảnh chỉ lưu trên máy, không đưa lên internet; điều khoản miễn trừ trách nhiệm, bắt buộc tick đồng ý.
- Dùng điện thoại làm camera qua mã QR (Ống kính may mắn, Thẻ giấy).
- Tùy chọn bắt buộc đăng nhập Gmail (config.json), dữ liệu tách riêng theo từng Gmail.
- Hiển thị trên sân khấu: Ảnh + tên / Chỉ ảnh / Chỉ tên.
- Ảnh và tên tự giãn cách, không còn em bị che khuất; luôn nằm trong khung.

## v1.5.0 – 06/12/2026
- Tên trên vòng quay tự co cỡ chữ theo độ rộng từng ô, không tràn sang ô bên cạnh hay ra ngoài vành.
- Hiện số phiên bản; bản online (GitHub Pages) tự báo “Có bản mới · Cập nhật ngay” qua `version.json`.
- Hướng dẫn đưa lên GitHub Pages trong README.

## v1.4.1 – 06/12/2026
- Vòng quay trình chiếu phủ kín màn hình.
- Tên rút gọn (chữ lót + tên), trùng thì thêm họ trong ngoặc: (Bùi) Bảo Trân / (Nguyễn) Bảo Trân; màn kết quả hiện họ tên đầy đủ, ẩn mã học sinh.
- Bỏ phông Patrick Hand (thiếu dấu tiếng Việt) – chữ không còn đè dấu.
- Dấu đúng/sai mới (vòng tròn xanh ✓ / đỏ ✕ có lấp lánh), biểu tượng trên ô đáp án không đè chữ.
- Trả lời sai tự chọn “Chưa đúng” kể cả ở Ống kính (gắn tên sau vẫn tính).

## v1.4 – 06/12/2026
- Đổi tên giáo viên thành Thầy Trần Minh Thiện.
- Thêm Vòng quay may mắn và Ống kính may mắn.
- Màn câu hỏi mới: bấm đáp án, tô xanh nhấp nháy đáp án đúng, âm thanh đúng/sai, không còn dòng đáp án bên dưới; ảnh và tên học sinh không bị che khi gọi nhiều em.
- Ô chọn lớp: bỏ chữ “Lớp” bị lặp, thêm mục “＋ Tạo lớp mới…”.

## v1.3 – 05/12/2026
- Menu bên trái chia nhóm, ô chọn lớp, thanh trên có đường dẫn và tìm học sinh; thu gọn menu; menu trượt trên điện thoại.
- Ngân hàng câu hỏi mới: 4 dạng câu, mức độ, giải thích; sửa/nhân bản/xóa/đổi thứ tự.
- Tạo câu hỏi bằng AI qua khóa Google AI Studio (Gemini), đính kèm Word/PDF/ảnh, chọn số câu từng dạng.
- Nhập câu hỏi từ Word theo mẫu up LMS và mẫu đề AI Studio; dán chữ.
- Xuất Word mẫu up LMS và mẫu đề.
- Gọi tên và Thẻ giấy dùng được câu hỏi dạng mới.

## v1.2 – 05/12/2026
- Nhập danh sách từ file vnEdu (.xls/.xlsx, nhiều lớp một lần) có mã học sinh; ghép ảnh theo mã cho mọi lớp bằng cách chọn thư mục.
- Sân khấu mới: 5 phông nền động, ảnh tròn viền màu, 8 kiểu bay (thêm Vô cực, Bong bóng), quỹ đạo mờ, chế độ trình chiếu toàn màn hình.
- Nhạc nền khi quét (4 bản tự tạo + tải MP3), âm lượng; màn gọi được tên có kèn, chũm chọe, vỗ tay, tia sáng, pháo giấy toàn màn hình, mã HS.
- Nhập .json gộp với dữ liệu hiện có thay vì ghi đè.

## v1.1 – 04/12/2026
- Thêm **Thẻ giấy**: in bộ thẻ 64 mã riêng, quét bằng camera hoặc ảnh chụp, chấm A/B/C/D, biểu đồ kết quả, nhập tay, lịch sử và bảng điểm dán Excel.
- Bộ câu hỏi hỗ trợ trắc nghiệm 4 lựa chọn (dấu | hoặc dán cột Excel); Gọi tên hiển thị lựa chọn và đáp án.
- Thống kê thêm cột Thẻ giấy đúng/sai.

## v1.0 – 04/12/2026
- Bản đầu tiên: quản lý lớp & ảnh, ghép ảnh hàng loạt, 6 kiểu xếp ảnh, bút đỏ quét và khoanh tròn,
  nhiều em/lượt, không gọi trùng, điểm danh, bộ câu hỏi, chấm đúng/sai, thống kê, sao lưu/khôi phục.
