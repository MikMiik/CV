### 1. Vấn đề "Ghi kép" (Dual-write problem)

Khi một microservice cần cập nhật cơ sở dữ liệu (database) và đồng thời gửi sự kiện đến một hệ thống nhắn tin như _Apache Kafka_, chúng không thể thực hiện giao dịch (transaction) đồng nhất trên cả hai hệ thống. Nếu một hệ thống cập nhật thành công nhưng hệ thống kia thất bại, dữ liệu sẽ bị không đồng bộ.

### 2. Giải pháp: Transactional Outbox Pattern

Để giải quyết, thay vì ghi đồng thời vào cả hai nơi, chúng ta đưa logic giao dịch vào trong database:

- **Bước 1:** Khi cập nhật dữ liệu vào database, microservice đồng thời ghi sự kiện vào một bảng gọi là **Outbox Table** trong cùng một giao dịch (transaction). Vì chúng cùng nằm trong một database, nên đảm bảo tính nguyên tử (atomic): hoặc cả hai đều lưu, hoặc không gì cả.
- **Bước 2:** Một tiến trình riêng biệt (như _Kafka connector_ hoặc _Change Data Capture_) sẽ **bất đồng bộ (asynchronously)** theo dõi bảng Outbox này, lấy các sự kiện mới và gửi chúng vào _Apache Kafka_.
- **Bước 3:** Sau khi gửi thành công, sự kiện sẽ được xóa khỏi bảng Outbox.

### 3. Ưu và nhược điểm

- **Ưu điểm:** Đảm bảo sự đồng bộ giữa dữ liệu database và sự kiện trong _Kafka_. Đảm bảo không bỏ lỡ sự kiện nào.
- **Giao dịch đảm bảo:** Cung cấp cơ chế **"ít nhất một lần" (at-least-once delivery)**. Điều này có nghĩa là mọi sự kiện sẽ đến được _Kafka_, nhưng đôi khi có thể bị lặp lại do quá trình thử lại (retry) khi gặp lỗi mạng.
- **Thách thức:** Với lượng truy cập lớn, bảng Outbox có thể gây áp lực lên tài nguyên hệ thống, đặc biệt là khi database xử lý việc xóa dữ liệu không hiệu quả (tạo ra nhiều "tombstones"). Cần có cấu hình phù hợp để quản lý bảng này hiệu quả hơn.