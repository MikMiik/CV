### 1. Giao thức SSE (Server-Sent Events)

- **Bản chất:** Là giao thức truyền dữ liệu một chiều từ Server xuống Client, hoạt động dựa trên chuẩn HTTP thông thường với định dạng `Content-Type: text/event-stream`.
- **Cơ sở hoạt động:**
  - Khác với mô hình Request–Response truyền thống (trả về toàn bộ dữ liệu một lần rồi đóng kết nối), Client sẽ mở một kết nối HTTP duy nhất và duy trì trạng thái mở liên tục (`keep-alive`).
  - Do không thể xác định trước tổng dung lượng dữ liệu truyền tải (`Content-Length`), HTTP áp dụng chế độ **`Transfer-Encoding: chunked`**, cho phép chia nhỏ dữ liệu thành nhiều mảnh (chunk) và gửi nối tiếp nhau theo thời gian thực.
  - Mỗi sự kiện (event) thường có kích thước rất nhỏ (chỉ vài chục byte) và được kết thúc bằng hai ký tự xuống dòng `\n\n` để trình duyệt (`EventSource`) phân tách chính xác ranh giới giữa các gói tin.

---

### 2. Cơ chế Buffering (Gom đệm)

- **Bản chất:** Là cơ chế mà các thành phần trung gian (Nginx, Cloudflare, API Gateway) tạm thời lưu giữ dữ liệu trong một vùng nhớ tạm trên RAM (buffer) thay vì chuyển tiếp ngay lập tức.
- **Cơ sở kỹ thuật (Lý do tồn tại):**
  - Mỗi lần truyền dữ liệu qua mạng đều phát sinh chi phí cố định cho việc đóng gói header TCP/IP và thực thi lời gọi hệ thống (system call). Do đó, việc gửi 100 gói tin 10 byte sẽ tiêu tốn CPU và băng thông cao hơn rất nhiều so với việc gửi 1 gói tin 1.000 byte.
  - Vì vậy, reverse proxy mặc định thiết lập một ngưỡng bộ đệm nhất định (thường là `4KB` hoặc `8KB`). Proxy sẽ giữ lại dữ liệu từ upstream (Backend Service) cho đến khi **đầy bộ đệm** hoặc **upstream đóng kết nối** rồi mới đẩy toàn bộ về client trong một lần.
- **Xung đột với SSE:** Các gói tin SSE chỉ nặng vài chục byte nên dễ bị giữ kẹt trong buffer suốt hàng chục giây để chờ "đủ dung lượng", làm mất hoàn toàn tính chất thời gian thực.

---

### 3. Cơ chế Nén dữ liệu (Compression: Gzip / Brotli)

- **Bản chất:** Là thuật toán giúp giảm dung lượng dữ liệu truyền qua mạng bằng cách tìm kiếm các chuỗi ký tự lặp lại và thay thế chúng bằng các mã đại diện ngắn hơn.
- **Cơ sở kỹ thuật:**
  - Các thuật toán nén (như LZ77 trong Gzip) **bắt buộc cần một khối dữ liệu đủ lớn** (compression window/block) để phân tích sự lặp lại. Nếu nén từng mẩu dữ liệu 10 byte rời rạc, dung lượng sau khi nén thậm chí còn lớn hơn dữ liệu gốc.
  - Dựa trên nguyên lý này, các middleware nén (chẳng hạn `compression` trong Express) sẽ tự động **chặn luồng dữ liệu**, gom nhiều chunk nhỏ vào bộ đệm nội bộ cho đến khi đạt đủ kích thước khối mới tiến hành nén và đẩy đi.
  - Cơ chế nén này có thể được thực thi ở cả tầng reverse proxy lẫn tầng server.
- **Xung đột với SSE:** Việc nén dữ liệu vô tình tạo ra một lớp buffering ẩn ở tầng ứng dụng, gây tắc nghẽn luồng sự kiện SSE.

---

### 4. Trì hoãn gói tin ở tầng mạng (Thuật toán Nagle trong TCP)

- **Bản chất:** Là cơ chế tối ưu hóa mặc định ở tầng giao vận (TCP) của hệ điều hành.
- **Cơ sở kỹ thuật:**
  - Mỗi gói tin TCP/IP tối thiểu đã mang theo **40 byte header** (gồm 20 byte IP và 20 byte TCP). Nếu ứng dụng chỉ gửi 1 byte dữ liệu, tỷ lệ lãng phí băng thông sẽ lên tới 97.5% (hiện tượng *Tinygram problem*).
  - Để khắc phục, thuật toán Nagle quy định: khi xuất hiện gói dữ liệu nhỏ, TCP sẽ **giữ lại trong bộ đệm card mạng khoảng 40ms–200ms** nhằm gom thêm dữ liệu mới thành một gói TCP lớn hơn trước khi phát đi.
- **Xung đột với SSE:** Cơ chế này tạo ra độ trễ (latency) ở cấp độ mili-giây cho mỗi sự kiện real-time được đẩy xuống client.

---

### 5. Ép dữ liệu chảy ngay (Flushing & No-Delay)

Đây là tập hợp các kỹ thuật nhằm loại bỏ mọi hàng đợi và bộ đệm ở từng tầng, giúp dữ liệu đi thẳng từ mã nguồn xuống card mạng ngay lập tức:

1. **Tầng ứng dụng (Node.js / Express):**
   - `res.flushHeaders()`: Buộc server gửi ngay các HTTP Response Headers xuống client mà không cần chờ chunk dữ liệu đầu tiên (giúp `EventSource` ở frontend chuyển ngay sang trạng thái `OPEN`).
   - `res.write(chunk)`: Ghi và đẩy trực tiếp từng mảnh dữ liệu ra luồng xuất (stream) thay vì chờ đến lúc gọi `res.end()`.
2. **Tầng Reverse Proxy (Nginx / Gateway):**
   - Gắn header `X-Accel-Buffering: no`: Chỉ thị chuẩn yêu cầu Nginx tắt `proxy_buffering` cho riêng request này, đảm bảo nhận được byte nào sẽ chuyển tiếp ngay byte đó.
   - Gắn `Cache-Control: no-cache, no-transform`: Ngăn các proxy trung gian (như Cloudflare) lưu cache hoặc tự ý nén lại luồng dữ liệu.
3. **Tầng hệ điều hành / TCP:**
   - `socket.setNoDelay(true)`: Vô hiệu hóa thuật toán Nagle, buộc card mạng phát gói TCP ngay lập tức kể cả khi chỉ có 1 byte dữ liệu.

---

### 6. Tổng hợp: `disableSseBuffering: true` hoạt động như thế nào?

Khi bật cờ cấu hình này cho các route `/api/v1/payments` và `/api/v1/webhooks`, API Gateway sẽ triển khai đồng bộ 4 hành động để khơi thông luồng dữ liệu từ Backend về Client:

1. **Tắt nén:** Bỏ qua middleware Gzip/Brotli và xóa header `Accept-Encoding` để ngăn việc gom khối dữ liệu.
2. **Tắt proxy buffer:** Đính kèm `X-Accel-Buffering: no` và `no-transform` để Nginx/CDN chuyển tiếp từng byte ngay lập tức.
3. **Ép đẩy stream:** Gọi `flushHeaders()` ngay khi thiết lập kết nối và truyền trực tiếp từng chunk từ upstream về downstream.
4. **Tắt trì hoãn TCP:** Thiết lập `setNoDelay(true)` trên socket nhằm loại bỏ độ trễ gom gói của thuật toán Nagle.

---

### So sánh chung và sự đánh đổi tài nguyên

Cả 3 cơ chế (Buffering, Compression, Thuật toán Nagle) đều chia sẻ chung một nguyên lý cốt lõi là **gom các mảnh dữ liệu nhỏ thành một khối lớn (batching/coalescing)** trước khi truyền đi nhằm tiết kiệm băng thông và giảm chi phí xử lý; chúng chỉ khác nhau ở **tầng thực thi** và **ngưỡng kích hoạt**:

| Cơ chế | Tầng thực thi | Ngưỡng gom khối (Khi nào mới đẩy đi?) |
| :--- | :--- | :--- |
| **2. Buffering** | Reverse Proxy / Gateway (HTTP) | Chờ đầy dung lượng bộ đệm RAM quy định (thường 4KB – 8KB) hoặc khi đóng kết nối. |
| **3. Compression** | Ứng dụng (Node.js) hoặc Proxy | Chờ đủ kích thước cửa sổ dữ liệu (compression block) để thuật toán tìm kiếm chuỗi lặp lại. |
| **4. Thuật toán Nagle** | Nhân hệ điều hành / Card mạng (TCP) | Chờ gói tin đạt kích thước tối đa của mạng (MSS) hoặc chờ nhận gói xác nhận ACK từ phía client. |

Dù các cơ chế này giúp tối ưu hóa tài nguyên khi truyền tải dữ liệu, chúng lại gây xung đột trực tiếp với SSE. Điều này đồng nghĩa với việc để sử dụng SSE, hệ thống buộc phải chấp nhận đánh đổi bằng việc tiêu tốn nhiều tài nguyên truyền tải hơn.

#### Tại sao sự đánh đổi này vẫn khả thi?

Mặc dù chi phí tính trên mỗi byte của SSE cao hơn, **tổng lưu lượng dữ liệu (total volume) lại rất nhỏ**. SSE chỉ được ứng dụng cho các bản tin sự kiện rời rạc với tần suất thấp (như thông báo trạng thái giao dịch thành công), chứ không dùng để truyền tải dữ liệu dung lượng lớn hay liên tục như video.