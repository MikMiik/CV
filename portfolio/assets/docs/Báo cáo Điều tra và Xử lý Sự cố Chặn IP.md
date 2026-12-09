# Báo cáo Toàn trình Sự cố Mạng & Kiểm toán Bảo mật Máy chủ Asterisk (IP: 210.245.95.11)

* **Máy chủ:** `cat` (`210.245.95.11`)
* **Thời điểm phát hiện sự cố:** Tháng 11/2026
* **Dịch vụ liên quan:** Tổng đài Asterisk / FreePBX, Zoiper, Apache (Sendy, Totmart, Giao thông), Exim, MySQL, Webmin
* **Trạng thái:** Đã xác định nguyên nhân gốc, kiểm toán sạch máy chủ và FPT đã gỡ chặn hoàn toàn.

---

## 1. Tóm tắt diễn biến sự cố

Vào tháng 11/2026, trong quá trình triển khai dự án xây dựng chatbot cho dịch vụ chuyển hàng Express của Đi Chung, hệ thống tổng đài Asterisk gặp tình trạng hoạt động chập chờn (lúc được lúc không), đồng thời phần mềm gọi điện Zoiper cũng không thể nghe được âm thanh. Qua quá trình truy cập trực tiếp vào máy chủ `210.245.95.11` để kiểm tra, các dịch vụ lõi của Asterisk và cấu hình tường lửa cục bộ (cổng, IP) đều hoạt động bình thường, không có dấu hiệu bị chặn nội bộ. Khi sử dụng lệnh `traceroute` để dò tuyến mạng, phát hiện gói tin bị nghẽn ngay tại nút mạng của nhà cung cấp FPT khi đi ra hướng quốc tế; đối chiếu với mã nguồn cho thấy hệ thống có các đoạn mã cần phân giải tên miền quốc tế (DNS), dẫn tới việc tổng đài bị treo hoặc lỗi khi không phân giải được. Sau khi liên hệ bộ phận kỹ thuật FPT, nhà mạng phản hồi rằng hệ thống giám sát của họ ghi nhận IP `210.245.95.11` phát tán lưu lượng rác (nghi ngờ spam outbound) từ tháng 03/2026, nên đã áp dụng chính sách chặn lưu lượng chiều đi quốc tế và cổng DNS (53) từ ngày 13/08/2026. Để đảm bảo an toàn tuyệt đối trước khi yêu cầu mở mạng, toàn bộ máy chủ đã được kiểm toán sâu từ lớp ứng dụng (Asterisk/FreePBX, Apache, Sendy, WordPress) xuống đến lớp mạng (Exim, NAT) và lõi hệ điều hành (RAM, tiến trình, crontab, SSH). Kết quả chứng minh máy chủ hoàn toàn sạch, không có mã độc hay tiến trình phát tán spam; các cảnh báo trước đó chỉ là nhiễu nền hoặc lỗi tồn đọng chưa được gỡ rule từ phía nhà mạng. Sau khi gửi yêu cầu hỗ trợ, FPT đã tiến hành bỏ chặn và toàn bộ dịch vụ đã được khôi phục ổn định.

---

## 2. Giai đoạn 1: Khởi phát sự cố & Khoanh vùng hướng mạng (Tháng 11/2026)

* **Bối cảnh:** Triển khai dự án chatbot cho dịch vụ chuyển hàng Express (Đi Chung), tích hợp luồng với hệ thống tổng đài Asterisk.
* **Triệu chứng:**
  * Tổng đài Asterisk hoạt động không ổn định, lúc kết nối được lúc không.
  * Ứng dụng softphone Zoiper không nghe được âm thanh (lỗi luồng thoại/tín hiệu).
* **Kiểm tra ban đầu trên Server & Mạng:**
  * Kiểm tra trạng thái dịch vụ Asterisk và các quy tắc chặn cổng/chặn IP cục bộ trên server: **Không phát hiện bất thường**, dịch vụ Asterisk vẫn chạy ổn định.
  * Chạy lệnh `traceroute` ra các đích quốc tế: **Phát hiện gói tin bị nghẽn/rớt khi đi qua lớp IP của FPT ra hướng quốc tế**.
  * Rà soát mã nguồn dự án: Xác định có các đoạn mã cần **phân giải tên miền quốc tế (DNS)**, khiến tiến trình bị treo/timeout khi đường truyền quốc tế và cổng DNS 53 bị chặn.
* **Phản hồi từ nhà mạng FPT:**
  * Hệ thống giám sát của FPT ghi nhận IP `210.245.95.11` có lưu lượng nghi ngờ spam outbound từ **tháng 03/2026**.
  * Từ ngày **13/08/2026**, FPT áp dụng rule chặn chiều đi quốc tế và cổng DNS (`53`).

---

## 3. Giai đoạn 2: Kiểm toán Bảo mật Chuyên sâu (Từ Asterisk xuống Server)

Để xác minh dứt điểm xem máy chủ có thực sự bị nhiễm mã độc gửi spam hay không trước khi yêu cầu FPT gỡ chặn, các lệnh kiểm tra sau đã được thực thi trực tiếp trên máy chủ `cat`:

### 3.1. Lớp Tổng đài (Asterisk & FreePBX)

* **Lệnh 1 – Quét hàm socket/mã độc trong mã nguồn FreePBX (`/var/www/html`):**
  ```bash
  grep -rnE "fsockopen|stream_socket_client|eval\(\\\$_POST|base64_decode\(" \
    /var/www/html /var/www/html_orig /home/html/sendy /home/html/sestore.co /home/html/wp_taxiairport_vn /home/html/giaothong_new /home/html/dichvu.giaothong \
    2>/dev/null | grep -vE "PHPMailer|smtp\.php|Swift|Zend|Symfony|vendor/" | head -n 30
  ```
  * **Kết quả:** Chỉ trả về các tệp hệ thống hợp lệ thuộc module FreePBX (`/var/www/html/admin/modules/bulkhandler`, `backup`, `dashboard`, `superfecta`, `userman`, `cdr`, `framework/utests`).
  * **Kết luận:** Mã nguồn FreePBX sạch, không có mã độc chèn lén.

* **Lệnh 2 – Kiểm tra tiến trình đang chạy (`ps aux`) và Crontab của user `asterisk`:**
  ```bash
  ps aux
  for u in $(cut -f1 -d: /etc/passwd); do crontab -l -u $u 2>/dev/null | grep -v "^#" | sed "s/^/[$u] /"; done
  ```
  * **Kết quả:**
    * Tiến trình `asterisk -f -U asterisk -G asterisk -vvvg -c` (PID `8335`) chạy ổn định (`1.2% CPU`, `1.2% MEM`).
    * Crontab của `asterisk` chỉ gồm các tác vụ chuẩn (`freepbx-cron-scheduler.php`, `fwconsole`, `backup.php`, `queue_reset_stats.php`, `schedtc.php`).
  * **Kết luận:** Tổng đài Asterisk hoàn toàn sạch, không bị lợi dụng chạy tác vụ ngầm.

### 3.2. Lớp Ứng dụng Web (Apache, Sendy, Totmart, WordPress)

* **Lệnh 3 – Kiểm tra kích thước và thời gian cập nhật các tệp log Web:**
  ```bash
  ls -lh /var/log/httpd/* /home/*/logs/* 2>/dev/null
  ```
  * **Kết quả:** Nổi bật 2 nhóm log có dung lượng lớn hoạt động trong năm 2026:
    * `/home/html/logs/sendy_https-access_log` (`292M`, cập nhật tới `Nov 25 12:25`) và `sendy_https-error_log` (`116M`).
    * `/home/html/logs/totmart-https_access.log` (`45M`) và `totmart-error_log` (`56M`, dừng ở `Sep 8`).

* **Lệnh 4 – Thống kê các đường dẫn bị gọi `POST` nhiều nhất và lọc mã `HTTP 200`:**
  ```bash
  awk '$6=="\"POST" {print $7}' /home/html/logs/sendy_https-access_log | sort | uniq -c | sort -nr | head -n 15
  awk '$6=="\"POST" && $9=="200" {print $7}' /home/html/logs/sendy_https-access_log | grep -v "progress.php" | sort | uniq -c | sort -nr | head -n 20
  grep -E '"POST (/ |/includes/create/(upload|test-send|send-now)\.php)' /home/html/logs/sendy_https-access_log | grep "2026" | tail -n 25
  ```
  * **Kết quả:**
    * Ghi nhận `34.548` request `POST /` (HTTP 200) từ các IP nước ngoài (`34.73.184.211`, `138.68.71.53`, `180.93.232.115`...) mang User-Agent dạng bot/scanner (`PerplexityBot`, `ClaudeBot`, `Go-http-client`, `python-urllib3`, `Assetnote`).
    * Ghi nhận `2.215` request `POST /includes/subscribers/subscribe-form.php`.
  * **Kết luận:** Do tệp `sendy_https-access_log` (292MB) không được cắt file định kỳ trong suốt **hơn 7 năm (2019–2026)**, con số `34.548` request chia trung bình chỉ khoảng **12–15 request/ngày** — đây là nhiễu nền từ các công cụ rà quét tự động trên Internet, không phải đợt tấn công spam ồ ạt.

* **Lệnh 5 – Kiểm chứng giả thuyết "Subscription Bombing" trên Sendy (Log & Database):**
  ```bash
  grep "POST /includes/subscribers/subscribe-form.php" /home/html/logs/sendy_https-access_log | awk '{print substr($4,5,8)}' | uniq -c
  mysql -h 127.0.0.1 -u local -p'***' sendy_mail_db -e "
  SELECT id, app, name, opt_in, thankyou, goodbye FROM lists WHERE opt_in=1 OR thankyou=1;
  SELECT confirmed, COUNT(*) AS total, FROM_UNIXTIME(MAX(timestamp)) AS latest_time FROM subscribers GROUP BY confirmed;
  "
  ```
  * **Kết quả:**
    * Các request vào `subscribe-form.php` đã chấm dứt từ **tháng 12/2020**.
    * Database chỉ có bản ghi `confirmed = 1` (`400.493` dòng, mới nhất `2026-08-18`), không có bản ghi `confirmed = 0`.
  * **Kết luận:** Loại trừ hoàn toàn khả năng Sendy bị lợi dụng gửi thư xác nhận rác.

* **Lệnh 6 – Kiểm tra thư mục `uploads` của Sendy và các tệp PHP mới sửa trong năm 2026:**
  ```bash
  ls -la --full-time /home/html/sendy/uploads/ /home/html/sendy/uploads/* 2>/dev/null
  find /home/html/wp_taxiairport_vn /home/html/sestore.co /home/html/dichvu.giaothong /var/www/html -type f -name "*.php" -newermt "2026-01-01" -ls 2>/dev/null
  ```
  * **Kết quả:**
    * Thư mục `uploads` của Sendy chỉ chứa ảnh hợp lệ, tệp mới nhất từ **06/11/2021**.
    * Không có bất kỳ tệp `.php` nào được tạo mới hay chỉnh sửa trong năm 2026 ở WordPress, Totmart hay FreePBX.
  * **Kết luận:** Không có webshell hoặc mã độc mới được tải lên ổ cứng.

* **Lệnh 7 – Kiểm tra log `totmart` và `giaothong`:**
  ```bash
  awk '{print substr($4,5,8)}' /home/html/logs/totmart-https_access.log | uniq -c
  tail -n 20 /home/html/logs/totmart-error_log
  tail -n 15 /home/html/logs/giaothong-error_log
  ```
  * **Kết quả:** Chỉ là lưu lượng bot tìm kiếm (`Applebot`) và lỗi 404 truy cập `/robots.txt`, `/sitemap.xml`.
  * **Kết luận:** Không có dấu hiệu bị khai thác.

### 3.3. Lớp Mạng, NAT & Dịch vụ Mail (Exim)

* **Lệnh 8 – Kiểm tra card mạng, bảng NAT và cờ chuyển tiếp gói tin (`ip_forward`):**
  ```bash
  ip addr show ; iptables -t nat -L -n -v ; echo "ip_forward=$(cat /proc/sys/net/ipv4/ip_forward)"
  ```
  * **Kết quả:** Card `eth0` chỉ gắn duy nhất IP `210.245.95.11/25`; bảng `PREROUTING/POSTROUTING/OUTPUT` của NAT trống; `ip_forward=0`.
  * **Kết luận:** Máy chủ không làm NAT/Gateway chuyển tiếp lưu lượng cho bất kỳ máy ảo hay thiết bị nội bộ nào khác.

* **Kiểm tra Exim:** Log Exim sạch, không có giao dịch gửi thư ra ngoài Internet.

### 3.4. Lớp Lõi Hệ điều hành (RAM, Cron hệ thống, Lịch sử SSH)

* **Lệnh 9 – Kiểm tra tiến trình chạy từ tệp đã xóa / vùng nhớ tạm và Cron hệ thống:**
  ```bash
  ls -la /proc/*/exe 2>/dev/null | grep -E "deleted|/tmp|/dev/shm|/var/tmp"
  grep -rnv "^#" /etc/crontab /etc/cron.d/ /etc/cron.hourly/ /etc/cron.daily/ 2>/dev/null
  ```
  * **Kết quả:** Không có tiến trình ẩn chạy từ RAM/thư mục tạm; toàn bộ cron hệ thống (`logrotate`, `tmpwatch`, `exim-tidydb`, `clamscan`, `freshclam`) đều là tác vụ chuẩn.

* **Lệnh 10 – Kiểm tra lịch sử đăng nhập SSH & Webmin:**
  ```bash
  last -F | grep "2026" | head -n 20
  last -F | grep -E "Mar 2026|Aug 2026"
  ```
  * **Kết quả:** Các phiên đăng nhập trong năm 2026 đều từ các IP quản trị quen thuộc (`183.81.101.57`, `210.245.98.236`, `42.113.21.34`, `171.253.234.240`, `203.210.148.236`), không có dấu hiệu truy cập trái phép.

* **Thử nghiệm bẫy `capture_post.php`:**
  * Đã thử kiểm tra tệp `/tmp/botnet_payload.log` và gọi `curl -I -s http://127.0.0.1/` (trả về `HTTP/1.1 302 Found` do trỏ về `/var/www/html`). Không ghi nhận payload độc hại nào.

---

## 4. Quyết định Xử lý & Kết quả Khắc phục

1. **Giữ nguyên cấu hình tường lửa cục bộ:** Không đóng các cổng `25, 465, 587` trên máy chủ do đã chứng minh hệ thống nội bộ sạch.
2. **Gỡ bỏ bẫy tạm thời:** Không duy trì cơ chế `auto_prepend_file` trên `/home/html/` để tránh rủi ro ghi nhầm mật khẩu người dùng thật vào log tạm.
3. **Làm việc với nhà mạng FPT:** Dựa trên kết quả kiểm toán sạch toàn diện từ Asterisk xuống đến lõi Server, xác định nguyên nhân duy nhất khiến hệ thống gián đoạn là do **FPT chưa gỡ bỏ hoàn toàn rule chặn từ ngày 13/08/2026**.
4. **Kết quả:** Sau khi FPT tiếp nhận hỗ trợ và tiến hành gỡ chặn hoàn toàn chiều đi quốc tế và DNS, tổng đài Asterisk, Zoiper và luồng chatbot Express đã hoạt động ổn định trở lại.