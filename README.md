# Bút Đỏ · Bộ trò chơi lớp học

Gồm **Gọi tên bằng ảnh** và **Thẻ giấy** (quét đáp án cả lớp bằng camera), phong cách riêng của **Lớp học số · Thầy Trần Minh Thiện** (Trường THCS Gò Công Tây).

> Ý tưởng: trang giấy ô li của sổ gọi tên. Ảnh học sinh như ảnh thẻ ghim trên giấy, đầu **bút đỏ** nhảy qua từng em, chậm dần, rồi **khoanh tròn** em được gọi.

## Đưa lên mạng bằng GitHub Pages (miễn phí, cập nhật online)
**Chỉ đưa lên các file ứng dụng: `index.html`, `version.json`, `config.json`, `README.md`, `CHANGELOG.md`. KHÔNG đưa file dữ liệu `.json` có ảnh học sinh.** Dữ liệu lớp, ảnh, câu hỏi luôn nằm trong trình duyệt của từng máy.

Lần đầu (khoảng 5 phút):
1. Đăng nhập https://github.com (tài khoản `tmthiengct`).
2. Góc trên phải **+ → New repository**. *Repository name*: `but-do`. Chọn **Public**. Không tick gì thêm. Bấm **Create repository**.
3. Ở trang repo trống, bấm link **uploading an existing file**. Kéo thả các file `index.html`, `version.json`, `config.json`, `README.md`, `CHANGELOG.md` vào. Bấm **Commit changes**.
4. Vào **Settings → Pages**. Mục *Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, thư mục **/(root)** → **Save**.
5. Đợi 1–2 phút, tải lại trang Settings → Pages sẽ hiện địa chỉ: **https://tmthiengct.github.io/but-do/**
6. Mở địa chỉ đó trên máy tính và điện thoại. Lần đầu mỗi máy: **Sao lưu & chuyển máy → Nhập từ file .json** để đưa lớp và ảnh vào. Trên điện thoại: menu trình duyệt → **Thêm vào Màn hình chính** để có biểu tượng như ứng dụng.
7. Trang chạy bằng `https` nên điện thoại được phép dùng camera: Ống kính may mắn và Thẻ giấy quét trực tiếp.

Mỗi lần nâng cấp (không phải xóa gì):
1. Vào repo `but-do` → **Add file → Upload files** → kéo `index.html` và `version.json` mới vào → **Commit changes** (GitHub tự thay file cũ).
2. Sau 1–2 phút, ứng dụng đang mở trên các máy hiện thông báo **“Có bản mới … · Cập nhật ngay”** (tự kiểm tra lúc mở và mỗi 30 phút; bấm dòng *Phiên bản* ở cuối menu để kiểm tra ngay).
3. Dữ liệu lớp, ảnh, câu hỏi, thống kê **giữ nguyên** vì địa chỉ trang không đổi.

Lưu ý: dữ liệu không tự đồng bộ giữa máy tính và điện thoại; dùng Sao lưu → Nhập .json để chuyển. Nên sao lưu định kỳ.

## Dùng điện thoại làm camera (v1.6)
Ở **Ống kính may mắn** chọn *Nguồn camera: Camera điện thoại* → *Sẵn sàng quét ngay*; ở **Thẻ giấy** bấm *Dùng điện thoại*. Máy tính hiện mã QR → điện thoại quét mã bằng camera → mở trang, bấm *Cho phép* camera → hình truyền thẳng sang máy tính (WebRTC qua PeerJS, không lưu lại). Điện thoại và máy tính nên dùng chung Wi-Fi. Trên điện thoại có nút *Đổi camera* (trước/sau) và *Kết thúc*.

## Bắt buộc đăng nhập Gmail (tùy chọn)
Mặc định không cần đăng nhập. Muốn bắt buộc thầy cô đăng nhập Gmail trên bản online:
1. Vào https://console.cloud.google.com → tạo dự án (ví dụ *But Do*).
2. **APIs & Services → OAuth consent screen**: chọn *External*, điền tên ứng dụng “Bút Đỏ”, email hỗ trợ, lưu. Ở mục *Test users* thêm Gmail các thầy cô được dùng (khi ứng dụng để chế độ *Testing* thì chỉ những Gmail này đăng nhập được – đây là danh sách cho phép đơn giản nhất). Muốn mọi Gmail đều vào được thì bấm *Publish app*.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID** → *Web application* → *Authorized JavaScript origins* thêm `https://tmthiengct.github.io` → *Create* → sao chép **Client ID** (dạng `…apps.googleusercontent.com`).
4. Trên GitHub, mở file `config.json` trong repo `but-do` → bấm bút chì sửa → dán Client ID vào `"googleClientId"`. Muốn giới hạn người dùng: thêm **mã cấp quyền** vào `"allowHashes"` (kho công khai nên không ghi thẳng Gmail). Người chưa được phép đăng nhập thử sẽ thấy mã của mình trên màn hình, gửi mã đó cho thầy Thiện thêm vào. Cũng có thể cho phép cả tên miền: `"allowDomains": ["gocongtay.edu.vn"]` → *Commit changes*.
Sau 1–2 phút, mở trang sẽ hiện màn **Đăng nhập Bút Đỏ**. Mỗi Gmail có dữ liệu riêng trên thiết bị; góc dưới menu hiện tên, Gmail và nút *Đăng xuất*. Lưu ý: đây là lớp bảo vệ ở trình duyệt (ứng dụng không có máy chủ), đủ để quản lý ai dùng, không phải bảo mật tuyệt đối.

## Cách dùng nhanh
1. Mở bản online (xem mục GitHub Pages) hoặc mở `index.html` bằng Chrome/Edge (không cần cài đặt).
2. **Lớp & ảnh** → *Tạo lớp mới* → dán danh sách từ Excel (mỗi dòng một em) → *Cập nhật danh sách*.
3. Kéo thả cả thư mục ảnh vào ô xanh. Ảnh tự ghép nếu đặt tên:
   - theo họ tên: `Nguyen Van An.jpg`, `Nguyễn Văn An.png`
   - theo số thứ tự: `01.jpg`, `12.jpg`, hoặc `05 Nguyen Van An.jpg`
4. **Gọi tên** → điểm danh (bấm tên em vắng) → bấm **Space** hoặc nút đỏ.
5. Chấm **Đúng / Chưa đúng** ngay trên thẻ kết quả → xem ở **Thống kê**, sao chép dán vào Excel.

Phím tắt: `Space` gọi / gọi em khác · `Esc` đóng · `F` toàn màn hình.

## Hỏi bài theo bộ câu hỏi (v1.7)
Khung **Câu hỏi** ở cả 3 trò (Gọi tên bằng ảnh, Vòng quay, Ống kính):
- Chọn bộ câu hỏi → mỗi lượt gọi lấy 1 câu (Lần lượt hoặc Ngẫu nhiên, không lặp lại cho tới khi hết bộ). “Số em mỗi lượt” = số em cùng trả lời một câu (để 1 nếu muốn mỗi câu một em).
- *Hiện câu hỏi*: **Sau khi gọi tên** (mặc định) hoặc **Trước khi gọi tên** (cả lớp cùng nghĩ, Space để gọi em trả lời).
- *Đếm giờ suy nghĩ*: 0 = tắt. Hết giờ chỉ báo, không tự đóng.
- *Khi trả lời sai*: Hiện đáp án / Cho em trả lời lại / Mời bạn khác.
- Trên màn câu hỏi: 🔊 Đọc, A−/A+, ⟳ Câu khác, 👉 Gọi bạn khác trả lời, **Câu tiếp ▶** (Space). Hết bộ → màn **Chúc mừng cả lớp!** với kết quả từng câu.

## Thống kê buổi học, AI, Ghép cặp, Cắt ảnh (v1.8)
- **Thống kê → Theo buổi học**: mỗi lớp mỗi ngày một buổi (bấm *Buổi mới* để tách buổi). Thẻ Xếp hạng / Theo câu hỏi / Chưa được gọi / Diễn biến. **⬇ Xuất Excel** ra file .xlsx 4 trang tính.
- **📊 Phân tích bằng AI**: sao chép yêu cầu dán vào Gemini/ChatGPT/Claude, hoặc bấm *Phân tích ngay bằng Gemini* (dùng khóa AI Studio đã lưu). Mặc định chỉ gửi tên gọi, không gửi họ. Kết quả xuất Word được.
- **Ghép cặp bằng ảnh**: chọn cỡ nhóm 2–6, cách ghép (tự động / từng nhóm), xử lý em lẻ. Space để bắt đầu / ra nhóm tiếp.
- **Chia đôi màn hình**: trong khung Câu hỏi của Gọi tên bằng ảnh chọn *Chia đôi màn hình* → bấm Bắt đầu: tự vào trình chiếu, câu hỏi bên phải, Space để gọi em trả lời, *Câu tiếp* sang câu mới.
- **Cắt ảnh từ ảnh tập thể**: Lớp & ảnh → Sửa → *✂ Cắt từ ảnh tập thể* → chọn ảnh lớp → bấm vào khuôn mặt (hoặc *Tự tìm khuôn mặt*) → Enter.

## Kết nối với phần mềm khác (v1.8.2)
Thêm `<script src="https://tmthiengct.github.io/but-do/butdo-connector.js"></script>` vào phần mềm (ví dụ quản lý phòng máy), rồi:
`ButDo.embed(el,{view:'stage'})` hoặc `ButDo.open('lens')` · `ButDo.importClasses([...])` · `ButDo.openView('wheel','9.3')` · `ButDo.on('session',fn)` · `ButDo.getStats('9.3')`.
Lần đầu Bút Đỏ hỏi giáo viên “Cho phép kết nối”. Có thể cho phép sẵn bằng `"embedHosts": ["https://…"]` trong `config.json`.

## Tên hiển thị
Trên sân khấu và vòng quay chỉ ghi chữ lót + tên (Phạm Thị Ngọc Mai → *Ngọc Mai*). Nếu lớp có 2 em trùng, thêm họ trong ngoặc: *(Lý) Ngọc Mai*, *(Phạm) Ngọc Mai*. Màn kết quả ghi đầy đủ họ tên kèm ảnh, không hiện mã học sinh.

## Vòng quay, Ống kính, màn trả lời câu hỏi (v1.4)
- **Vòng quay may mắn**: bánh xe nhiều màu có tên (và ảnh) học sinh, viền đèn nhấp nháy, kim lắc khi qua từng ô, quay chậm dần trong 3–20 giây, nhạc nền, chọn xong hiện “ĐƯỢC CHỌN” rồi chuyển sang màn câu hỏi. *Gọi tên không lặp lại* bỏ em đã gọi khỏi vòng (nút *Quay lại từ đầu* để đặt lại).
- **Ống kính may mắn**: dùng webcam, đóng khung các khuôn mặt (FaceDetector của trình duyệt hoặc MediaPipe của Google, cần mạng lần đầu), khung đỏ nhảy giữa các khuôn mặt rồi dừng, chụp lại khuôn mặt được chọn. Thầy có thể gắn tên em đó để tính thống kê. Không tải được bộ nhận diện thì dùng đèn rọi ngẫu nhiên. Cần mở `index.html` trên máy (trang xem trước chặn camera).
- **Màn câu hỏi mới** (dùng chung cho 3 trò): câu hỏi lớn bên trái, ảnh học sinh bên phải; 4 ô đáp án màu A đỏ, B xanh dương, C vàng, D xanh lá. Bấm vào ô học sinh chọn: đúng thì ô **tô xanh nhấp nháy** + dấu ✓ + âm thanh đúng; sai thì ô đỏ rung + dấu ! + âm thanh sai, sau đó đáp án đúng nhấp nháy xanh (hoặc cho trả lời lại nếu bật *Cho trả lời lại khi sai*). Đúng/Sai bấm từng ý; trả lời ngắn bấm *Hiện đáp án*. Một em thì tự chấm điểm lần trả lời đầu. Nút A−/A+ đổi cỡ chữ, *Người tiếp theo →* gọi lượt mới. Thứ tự câu hỏi: ngẫu nhiên hoặc lần lượt.

## Menu và ngân hàng câu hỏi (v1.3)
**Menu bên trái** chia nhóm: Trò chơi (Gọi tên bằng ảnh, Vòng quay may mắn, Ống kính may mắn, Thẻ giấy) · Ngân hàng câu hỏi (Bộ câu hỏi, Tạo bằng AI, Nhập từ Word) · Quản lý lớp (Lớp & ảnh, Thống kê, Sao lưu). Ô chọn lớp ở đầu menu đổi lớp cho mọi trang. Thanh trên có ô tìm học sinh theo tên hoặc mã. Nút ở góc phải logo thu gọn menu; trên điện thoại bấm ☰. Nút **Cài đặt** trên thanh trên ẩn/hiện bảng cài đặt của trò chơi (v1.9).

**Bốn dạng câu hỏi**: trắc nghiệm 1 đáp án, nhiều đáp án đúng, Đúng/Sai (4 ý a–d, mẫu đề 2025), trả lời ngắn. Mỗi câu có mức độ (Nhận biết/Thông hiểu/Vận dụng) và giải thích. Trong bộ: sửa ✎, nhân bản ⧉, xóa ✕, đổi thứ tự ▲▼.

**Tạo bằng AI (Google AI Studio – Gemini)**
1. Vào https://aistudio.google.com/apikey → Create API key → dán khóa `AIza…` → *Lưu & kiểm tra* (tự tải danh sách mô hình Gemini, chọn bản flash mới nhất).
2. Nhập môn, lớp, bài; dán nội dung hoặc đính kèm Word/PDF/ảnh trang sách.
3. Chọn số câu từng dạng (tối đa 40/lần), mức độ, yêu cầu riêng → *Tạo câu hỏi bằng AI*.
4. Duyệt danh sách, sửa câu chưa ổn, chọn bộ → *Thêm vào bộ*.
Khóa chỉ lưu trong trình duyệt máy này (không nằm trong file sao lưu). Cần mở `index.html` trên máy có mạng.

**Nhập từ Word (.docx)** – đọc trực tiếp, không cần AI, không cần mạng:
- Mẫu up LMS (`MauUp_LMS_*.docx`): đoạn câu hỏi, 4 phương án A–D, gạch chân đáp án đúng (chỉ gạch chữ "A." cũng nhận), ngăn câu bằng `[<br>]`.
- Mẫu đề / AI Studio (`cau-hoi-ai.docx`): `Câu 1:`, PHẦN I/II/III; Đúng/Sai dùng `a) b) c) d)` gạch chân ý đúng hoặc `(Đ)/(S)`; trả lời ngắn dùng dòng `Đáp án: …`.
- Đáp án còn nhận: tô đỏ, highlight, dấu `*` đầu dòng, dòng `Đáp án: B`.
Kiểm thử: mẫu LMS đọc đủ 60/60 câu, mẫu AI Studio 5/5 câu.

**Xuất Word**: *Word mẫu up LMS* (đúng định dạng file mẫu, chỉ câu trắc nghiệm) và *Word mẫu đề* (CÂU HỎI, PHẦN I/II/III), font Times New Roman 13.

## Nhập lớp từ vnEdu và ghép ảnh theo mã (v1.2)
1. **Lớp & ảnh → Nhập file vnEdu (.xls/.xlsx)**: chọn file sổ điểm xuất từ vnEdu. Mỗi sheet là một lớp. Máy tự tìm dòng có cột *Mã học sinh*, ghép *Họ và tên* (2 cột) và tên lớp (dòng "Lớp 9.x"). Nhập lại file mới sẽ cập nhật lớp cùng tên, giữ nguyên ảnh và thống kê. Lần đầu cần có mạng để tải bộ đọc Excel (SheetJS).
2. **Chọn thư mục ảnh (ghép theo mã)**: chọn thư mục chứa ảnh đặt tên theo mã học sinh (`2300000001.jpg`). Ảnh được ghép cho đúng em ở mọi lớp, rồi báo các em còn thiếu ảnh.
3. Hoặc **Sao lưu → Nhập từ file .json**: nhập file dữ liệu đã có sẵn ảnh (gộp với dữ liệu hiện có, lớp trùng tên được thay).

## Trình chiếu, nhạc nền và hiệu ứng (v1.2)
- **Kiểu bay**: Trộn đều, Vòng tròn, Vô cực ∞, Bong bóng, Trái tim ♥, Làn sóng, Bay tự do, Đổi chỗ (có vẽ quỹ đạo mờ).
- **Phông nền**: Bình minh, Đại dương, Kẹo ngọt, Đêm sao, Giấy ô li. **Khung ảnh**: tròn viền màu hoặc ảnh thẻ.
- **Nhạc nền khi quét** (tự tạo bằng Web Audio, không cần file): Nhạc vui nhộn, Trống dồn hồi hộp, Đồng hồ tích tắc, Không gian huyền ảo; hoặc **tải nhạc MP3 của thầy** (lưu lại trên máy). Nút ▶ nghe thử, thanh âm lượng.
- **Khi gọi được tên**: nhạc tắt dần, trống dồn, kèn chiến thắng, chũm chọe, **tiếng vỗ tay**, pháo giấy toàn màn hình, ảnh lớn có vòng bút đỏ, tên to, mã học sinh, chấm Đúng/Chưa đúng, câu hỏi bên cạnh.
- **Trình chiếu** (phím F): sân khấu phủ kín màn hình. Phím: Space gọi, Esc đóng/thoát, M bật/tắt âm thanh.

## Thẻ giấy (v1.1)
Mỗi em một thẻ in mã hình vuông. Bốn cạnh thẻ ghi A, B, C, D: em xoay **cạnh chứa đáp án mình chọn lên trên** rồi giơ thẻ. Thầy quét cả lớp, máy đọc số thẻ (= STT) và đáp án.

1. **Thẻ giấy → In bộ thẻ**: chọn lớp, 1/2/4 thẻ mỗi trang A4, bấm In (in bìa cứng, tỉ lệ 100%). Một bộ thẻ dùng cho mọi lớp, tối đa 64 em.
2. **Câu hỏi**: tạo bộ trắc nghiệm, mỗi dòng `Câu hỏi | A | B | C | D | Đáp án` hoặc dán 6 cột từ Excel. Không có bộ câu hỏi thì dùng *Câu hỏi nhanh* và bấm chọn đáp án đúng.
3. **Quét & chấm**:
   - *Bật camera*: quét trực tiếp, cần mở `index.html` trên máy tính có webcam, hoặc đưa lên trang `https` để dùng camera điện thoại.
   - *Chụp / chọn ảnh lớp*: chụp một ảnh cả lớp đang giơ thẻ. Dùng được ở mọi nơi, kể cả trên điện thoại.
   - Em nào không quét được: bấm vào ô của em để nhập tay.
4. **Hiện kết quả** → biểu đồ A/B/C/D, ô xanh/đỏ từng em → **Lưu & câu tiếp**.
5. **Lịch sử quét** → *Sao chép bảng điểm* dán vào Excel (mỗi em một hàng, mỗi câu một cột).

Mẹo quét: đủ sáng, thẻ không bị tay che viền đen, thẻ trong ảnh nên rộng từ khoảng 40 điểm ảnh trở lên (lớp đông thì đứng xa và chụp 2 lần cho 2 nửa lớp; kết quả cộng dồn).

Bộ nhận diện thẻ tự viết (khối `<script id="paper-detector">`, đối tượng `BDPaper`), chạy offline: ngưỡng thích nghi → tìm khối đen → tìm 4 góc → đọc lưới 7×7 → so với 64 mã cố định (khoảng cách Hamming ≥ 7 kể cả khi xoay, sửa được 2 ô lỗi). Kiểm thử trên ảnh giả lập 40–45 thẻ có xoay, nghiêng, mờ, nhiễu: không đọc sai đáp án nào; thẻ quá nhỏ (dưới ~30 điểm ảnh) có thể bị bỏ sót.

## Tính năng Gọi tên (v1.0)
| Nhóm | Chức năng |
|---|---|
| Lớp | Nhiều lớp, dán danh sách từ Excel, giữ nguyên ảnh/thống kê khi sửa danh sách |
| Ảnh | Ghép ảnh hàng loạt theo tên hoặc STT, tự cắt vuông + nén ~25 KB/ảnh, em chưa có ảnh hiện chữ cái đầu |
| Gọi tên | 6 kiểu xếp: Trộn đều, Vòng tròn lớp, Trái tim, Đổi chỗ, Làn sóng, Tung giấy |
| Luật | Thời gian quét, 1–6 em/lượt, không gọi trùng (tự sang vòng mới khi hết lớp), điểm danh vắng |
| Câu hỏi | Bộ câu hỏi dạng `Câu hỏi | Đáp án`, rút ngẫu nhiên khi gọi, nút hiện đáp án |
| Thống kê | Lượt gọi, đúng/sai, tỉ lệ đúng, em chưa được gọi; sắp xếp cột; sao chép sang Excel |
| Âm thanh | Tự tạo bằng Web Audio (không cần file nhạc) |
| Dữ liệu | Lưu trong trình duyệt (IndexedDB); sao lưu/khôi phục bằng file `.json` |

## Cấu trúc mã (`index.html`, một file duy nhất)
| Khối trong `<script>` | Việc |
|---|---|
| `S` | Toàn bộ dữ liệu: `classes[]`, `qsets[]`, `settings`, `activeId` |
| `DB`, `save()` | Lưu/đọc IndexedDB, khóa `state` |
| `thumb()`, `matchFile()`, `bulkPhotos()` | Xử lý và ghép ảnh |
| `parseNames()`, `renderClasses()`, `renderEditor()` | Quản lý lớp |
| `renderQ()`, `editQ()` | Bộ câu hỏi |
| `renderPanel()` | Bảng điều khiển bên trái |
| `E`, `target()`, `step()` | Động cơ chuyển động; thêm kiểu xếp mới = thêm nhánh trong `target()` và một dòng trong `MODES` |
| `startScan()` → `lockOn()` → `reveal()` | Luồng một lượt gọi |
| `burst()`, `drawFx()` | Pháo giấy |
| `A`, `MUS` | Âm thanh: nhạc nền theo nhịp (`sched`/`note`), hiệu ứng thắng, vỗ tay; nhạc tải lên lưu IndexedDB khóa `music` |
| `parseVnedu()`, `mergeClass()`, `photosAll()` | Nhập vnEdu, ghép ảnh theo mã |
| `THEMES`, `MIXSEQ`, `drawTrail()`, `present()` | Phông nền, chuỗi kiểu bay, quỹ đạo, trình chiếu |
| `renderStats()` | Thống kê |
| `normQ`, `qCard`, `renderQ`, `openQ` | Mô hình câu hỏi `{type: mc|multi|tf|short, q, opts, keys, truth, a, level, explain}`, ngân hàng, hộp sửa câu |
| `unzip`, `docxParas`, `parseParas` | Đọc .docx bằng DecompressionStream, nhận dạng câu/đáp án |
| `previewBlock` | Xem trước & thêm vào bộ (dùng chung Word và AI) |
| `AI`, `gfetch`, `aiLoadModels`, `AISCHEMA` | Gọi Gemini API (generativelanguage.googleapis.com) với JSON schema |
| `zipStore`, `docxBlob`, `exportDocx` | Tự tạo file .docx |
| `showWin`, `answerUI`, `pickQ`, `gradeIdx` | Màn kết quả + câu hỏi dùng chung (đúng/sai, nhấp nháy, chấm điểm) |
| `WH`, `wBuild`, `wDraw`, `wSpin` | Vòng quay may mắn (canvas) |
| `LZ`, `loadDetector`, `lensLoop`, `lensPick` | Ống kính may mắn (camera + nhận diện khuôn mặt) |
| `renderChip`, `VIEWS`, `#srch` | Menu, lớp đang chọn, tìm học sinh |
| `BDPaper` (script riêng) | Mã thẻ, nhận diện, vẽ thẻ SVG để in |
| `PG`, `renderPaper()`, `camLoop()`, `handle()`, `showResult()` | Quét & chấm thẻ giấy |
| `renderPrint()`, `renderLog()` | In thẻ, lịch sử quét (`S.paperLog`) |

Mô hình một học sinh: `{id, name, code (mã HS vnEdu), photo(dataURL|null), absent, calls, right, wrong, pr, pw}` (`pr/pw` = thẻ giấy đúng/sai).
Một câu hỏi: `{q, a}` (câu mở) hoặc `{q, opts[4], key}` (trắc nghiệm).

## Lộ trình làm tiếp (gợi ý)
- [ ] Ghép cặp / chia nhóm bằng ảnh (dùng chung dữ liệu lớp)
- [ ] Nhạc nền tải lên (file MP3) bật trong lúc quét
- [x] Bộ câu hỏi trắc nghiệm 4 lựa chọn, dán từ Excel
- [x] Thẻ giấy quét đáp án
- [ ] Thẻ giấy: chế độ thi đua theo tổ, xuất phiếu điểm từng em
- [ ] Cộng điểm thưởng theo tổ, bảng xếp hạng cuối buổi
- [ ] Lịch sử từng buổi (ngày, lớp, ai được gọi) để làm minh chứng KPI
- [ ] Đóng gói thành ứng dụng cài trên máy (PWA) dùng offline ở phòng máy

## Giao việc tiếp cho AI (Claude Code, Gemini CLI…)
Mở thư mục dự án rồi dán yêu cầu, ví dụ:
```
Đọc README.md và index.html của dự án "Bút Đỏ · Gọi tên".
Giữ nguyên phong cách giấy ô li + bút đỏ, giữ cấu trúc dữ liệu S.
Thêm chức năng: <mô tả>. Không dùng thư viện ngoài. Ghi lại thay đổi vào CHANGELOG.md.
```

## Lưu ý về ảnh học sinh
Ảnh chỉ nằm trong trình duyệt của máy đang dùng, không gửi lên mạng. Chỉ dùng ảnh khi nhà trường/phụ huynh đã đồng ý; nên xóa dữ liệu (mục **Sao lưu**) khi dùng máy chung.

## Thành phần dùng lại
- Bộ dò khuôn mặt **pico** © 2013 Nenad Markus (giấy phép MIT, github.com/nenadmarkus/pico) – nhúng sẵn trong `index.html`, chạy ngay trên máy để căn ảnh thẻ, không gửi ảnh đi đâu.
