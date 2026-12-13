# Khái quát về CSRF và XSS

## 1. CSRF (Cross-Site Request Forgery - Giả mạo yêu cầu liên trang)

* **Vấn đề:** Lợi dụng cơ chế trình duyệt tự động gửi kèm cookie (chứa phiên đăng nhập) mỗi khi có request tới domain đích. Kẻ tấn công ép trình duyệt nạn nhân thực hiện hành động trái phép trên một trang web mà nạn nhân đã đăng nhập.

* **Biểu hiện:** Trình duyệt tự động phát sinh các request thay đổi dữ liệu (`POST`, `PUT`, `DELETE`) tới hệ thống đích khi người dùng truy cập vào một trang web lạ hoặc click vào đường link độc hại.

* **Tác hại:** Thực hiện hành động thay nạn nhân dưới quyền của chính họ (chuyển tiền, đổi email/mật khẩu, xóa dữ liệu, cấp quyền admin) mà không cần biết tài khoản hay mật khẩu.

* **Giải pháp:**

  * Sử dụng cơ chế **Double-Submit Cookie** hoặc **Synchronizer Token** (đối chiếu token giữa Cookie và Header `X-CSRF-Token`).

  * Thiết lập thuộc tính cookie `SameSite=Lax` hoặc `Strict`.

  * Kiểm tra header `Origin` / `Referer` tại server và cấu hình CORS chặt chẽ.

### Luồng tấn công CSRF cụ thể

1. **Đăng nhập hợp lệ:** Nạn nhân đăng nhập vào `target.com`. Server trả về cookie `accessToken` và trình duyệt lưu lại. Nạn nhân không đăng xuất.
2. **Truy cập trang lạ:** Ở một tab khác, nạn nhân click vào link dẫn tới `attacker.com`.
3. **Gửi request ngầm:** Trang `attacker.com` tự động kích hoạt một thẻ `<form>` ẩn hoặc lệnh `fetch` gửi `POST https://api.target.com/change-email` với email của kẻ tấn công.
4. **Trình duyệt tự đính kèm cookie:** Thấy request gửi tới `target.com`, trình duyệt tự động gắn cookie `accessToken` đang lưu vào request (nếu không bị chặn bởi `SameSite`).
5. **Kết quả:**
   * *Nếu không có chống CSRF:* Server thấy `accessToken` hợp lệ $\rightarrow$ thực hiện đổi email thành công.
   * *Nếu có Double-Submit Cookie:* `attacker.com` không đọc được cookie `csrfToken` của `target.com` (do Same-Origin Policy) nên không thể gắn header `X-CSRF-Token` khớp $\rightarrow$ Server trả về `403 Forbidden`.

---

## 2. XSS (Cross-Site Scripting - Chèn mã kịch bản liên trang)

* **Vấn đề:** Ứng dụng không lọc hoặc không mã hóa dữ liệu đầu vào/đầu ra, cho phép kẻ tấn công chèn mã JavaScript độc hại trực tiếp vào trang web. Trình duyệt nạn nhân tin tưởng và thực thi đoạn mã đó như code hợp lệ của hệ thống.

* **Biểu hiện:** Mã JS lạ được thực thi khi người dùng mở trang (từ URL, ô tìm kiếm, bình luận, bài viết lưu trong DB). Có thể thấy các request lạ gửi dữ liệu ra domain ngoài hoặc giao diện bị thay đổi bất thường.

* **Tác hại:**

  * Đánh cắp dữ liệu nhạy cảm trên trình duyệt (LocalStorage, SessionStorage, cookie không có `HttpOnly`).

  * Vô hiệu hóa hoàn toàn cơ chế chống CSRF (vì mã độc chạy cùng domain, đọc được `csrfToken` và gọi API hợp lệ).

  * Ghi lại thao tác bàn phím (keylogger), điều hướng sang trang lừa đảo (phishing), phá hoại giao diện.

* **Giải pháp:**

  * **Output Encoding / Escaping:** Mã hóa dữ liệu trước khi render ra HTML (tránh dùng `dangerouslySetInnerHTML`, `innerHTML`; dùng `DOMPurify` nếu bắt buộc render HTML).

  * **Content Security Policy (CSP):** Cấu hình header giới hạn nguồn script được phép chạy (`script-src 'self'`).

  * Gắn cờ `HttpOnly` cho cookie định danh (`accessToken`, `refreshToken`) để ngăn JS đánh cắp giá trị thô.

### Luồng tấn công XSS cụ thể

1. **Chèn mã độc:** Kẻ tấn công gửi một bình luận chứa mã `<script>...</script>` lên `target.com` (do hệ thống không lọc/escape đầu vào).
2. **Nạn nhân mở trang:** Nạn nhân truy cập vào trang chứa bình luận đó trên `target.com`.
3. **Thực thi trong cùng Origin:** Trình duyệt của nạn nhân tải trang và thực thi đoạn `<script>` độc hại dưới quyền của chính `target.com`.
4. **Hành động của mã độc:**
   * *Đánh cắp dữ liệu:* Đọc `localStorage` hoặc `document.cookie` (các cookie không có `HttpOnly`) rồi gửi ngầm về `attacker.com`.
   * *Vượt mặt CSRF:* Đọc giá trị `csrfToken` từ `document.cookie`, tự gắn vào header `X-CSRF-Token` và gọi `fetch` đổi email/chuyển tiền. Server thấy Cookie và Header khớp nhau $\rightarrow$ cho qua.

---

## 3. Bảng so sánh CSRF vs XSS

| Tiêu chí | CSRF | XSS | 
| ----- | ----- | ----- | 
| **Bản chất** | Lợi dụng sự tin tưởng của **Server** đối với **Trình duyệt** của người dùng. | Lợi dụng sự tin tưởng của **Trình duyệt** đối với **Trang web** (Server). | 
| **Hướng tấn công** | Một chiều (từ trang lạ gửi request mù sang trang đích, không đọc được response). | Hai chiều (chạy trực tiếp trên trang đích, đọc/ghi được DOM, dữ liệu và response). | 
| **Cần xác thực trước?** | **Có.** Nạn nhân bắt buộc phải đang đăng nhập và có cookie phiên hợp lệ. | **Không bắt buộc.** Có thể tấn công cả người dùng vãng lai (để lừa đảo, chèn mã độc). | 
| **Vị trí xảy ra** | Tại trình duyệt nạn nhân khi mở **trang web độc hại bên ngoài** (`attacker.com`). | Trực tiếp trên **chính trang web bị lỗi** (`target.com`). | 
| **Mục tiêu chính** | Mượn quyền nạn nhân để thực hiện **hành động thay đổi dữ liệu** trên server. | Thực thi mã JS tùy ý để **đánh cắp dữ liệu**, chiếm quyền điều khiển phiên làm việc. | 
| **Cách phòng chống** | CSRF Token (Double-Submit / Synchronizer), Cookie `SameSite`, kiểm tra `Origin`/`Referer`. | Escape/Sanitize đầu ra, cấu hình `CSP`, đặt cờ `HttpOnly` cho cookie quan trọng. | 

## 4. Lưu ý cốt lõi

* **XSS mạnh hơn và phá vỡ được CSRF:** Nếu trang web bị dính XSS, mọi cơ chế bảo vệ CSRF (như Double-Submit Cookie) đều bị vô hiệu hóa vì mã độc chạy cùng Origin và có thể tự đọc `csrfToken` để gắn vào header.

* **Phòng thủ theo chiều sâu:** Bắt buộc triển khai đồng thời cả hai lớp bảo vệ (chống XSS + chống CSRF) vì chúng giải quyết hai bề mặt tấn công khác nhau.