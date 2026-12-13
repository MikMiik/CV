# Hành Trình Của Một Request: Từ Trình Duyệt Đến Database

## 🗺️ Sơ Đồ Tổng Quan Luồng Đi

```
[NGOÀI INTERNET]
(1) Client ──▶ (2) DNS ──▶ (3) Edge / CDN (WAF, DDoS, Cache, TLS)
                                  │
                                  ▼
[TRONG VPC - MẠNG RIÊNG TRÊN CLOUD]
                     (4) Internet Gateway (IGW)
                                  │
                                  ▼
                  (5) NACL (Tường lửa cấp Subnet)
                                  │
      ┌───────────────────────────┴───────────────────────────┐
      ▼ [PUBLIC SUBNET]                                       │
(6) Load Balancer (L4 / L7)                                   │
      │                                                       │
      ▼                                                       │
(7) Security Group (Tường lửa cấp máy chủ)                    │
      │                                                       │
      ▼ [PRIVATE SUBNET - APP LAYER]                          │
(8) API Gateway / Reverse Proxy (Nginx) / Ingress (K8s)       │
      │                                                       │
      ▼                                                       │
(9) Web Server (Kestrel, Tomcat, Gunicorn, Node...)           │
      │                                                       │
      ▼                                                       │
(10) Middleware (Logging, Exception, AuthN, AuthZ)            │
      │                                                       │
      ▼                                                       │
(11) Filter (Validation, Model Binding)                       │
      │                                                       │
      ▼                                                       │
(12) Controller (Code nghiệp vụ của bạn)                      │
      │                                                       │
      ▼ [PRIVATE SUBNET - DATA LAYER]                         │
(13) Database (PostgreSQL, MySQL...) & Cache (Redis)          │
```

## 🔍 Chi Tiết 13 Chặng Của Request

### Phần 1: Ngoài Internet (Phía khách hàng & Lớp biên)

#### Chặng 1: Client (Trình duyệt / Mobile App)

- **Nhiệm vụ:** Khởi tạo và gửi request (ví dụ: `GET /api/don-hang`, `Host: shop.vn`, `Accept: application/json`).

- **Bảo mật:** Sử dụng giao thức **HTTPS** để mã hóa dữ liệu trên đường truyền, tránh bị nghe lén (Man-in-the-Middle).

#### Chặng 2: DNS (Domain Name System)

- **Nhiệm vụ:** Đóng vai trò như "danh bạ điện thoại", phân giải tên miền dễ nhớ (`shop.vn`) thành địa chỉ IP (`203.0.113.10`).

- **Mở rộng (Hệ thống lớn):** Sử dụng **GeoDNS** hoặc **Anycast Routing** để tự động trả về địa chỉ IP của máy chủ gần vị trí địa lý của người dùng nhất (ví dụ: khách ở Việt Nam sẽ được trỏ về máy chủ ở Singapore thay vì Mỹ) nhằm giảm độ trễ (latency).

#### Chặng 3: Edge / CDN (Content Delivery Network)

> **💡 Giải thích: Edge và CDN có phải là một không?**
> **Không hẳn là một, nhưng chúng đi liền với nhau.**
>
> - **Edge (Lớp biên):** Là khái niệm chỉ **vị trí** các máy chủ đặt rải rác gần người dùng nhất (thay vì đặt tập trung ở trung tâm dữ liệu gốc).
> - **CDN:** Là **dịch vụ/mạng lưới** chạy trên các máy chủ Edge đó. Ban đầu CDN chỉ dùng để lưu tạm (cache) ảnh, video, JS/CSS cho tải nhanh. Ngày nay, các nhà cung cấp như Cloudflare, AWS CloudFront tích hợp thêm rất nhiều tính năng bảo mật và xử lý code ngay tại lớp Edge này. Vì vậy trong thực tế người ta hay gọi gộp là lớp **Edge / CDN**.

Các nhiệm vụ chính diễn ra tại đây:

- **Chặn DDoS:** Hấp thụ và chặn các đợt sóng request rác khổng lồ trước khi chúng kịp chạm tới hạ tầng chính.

- **WAF (Web Application Firewall):** Tường lửa ứng dụng web, phát hiện và chặn các payload độc hại như SQL Injection (`' OR 1=1 --`), XSS.

- **Chấm điểm Bot (Bot Management):** Phân loại lưu lượng giữa người dùng thật và bot tự động (ví dụ: điểm bot cao -> chặn hoặc hiện CAPTCHA).

- **Giải mã TLS (TLS Termination):** Giải mã HTTPS ngay tại lớp biên để có thể đọc và kiểm tra nội dung request, đồng thời giảm tải CPU cho server bên trong.

- **Cache file tĩnh:** Trả về trực tiếp ảnh, CSS, JS, HTML từ bộ nhớ đệm gần người dùng mà không cần gọi vào server gốc.

### Phần 2: Trong VPC (Virtual Private Cloud - Mạng riêng trên Cloud)

> **💡 Giải thích: VPC là gì? Nếu dùng VPS (không dùng Cloud) thì có mạng riêng không?**
>
> - **VPC (Virtual Private Cloud):** Hãy tưởng tượng bạn thuê đất trên một tòa chung cư khổng lồ (AWS, Google Cloud, Azure). VPC chính là **căn hộ khép kín có tường rào và mạng LAN riêng** của bạn bên trong đó (ví dụ dải IP nội bộ `10.0.0.0/16`). Mọi máy chủ, database của bạn nằm trong này sẽ nói chuyện với nhau qua IP nội bộ, hoàn toàn cách ly với hàng xóm.
> - **Nếu dùng VPS thì sao?**
>   - Nếu bạn chỉ thuê **1 con VPS lẻ** (như ở Viettel, Vultr, DigitalOcean...), mặc định nó thường cắm thẳng ra Internet với 1 IP Public. Lúc này bạn không cần VPC phức tạp, mà bảo vệ trực tiếp bằng tường lửa trên máy (như `UFW`, `iptables`) và chạy Nginx + App + DB trên cùng máy đó (DB chỉ lắng nghe ở `127.0.0.1`).
>   - Nếu bạn thuê **nhiều VPS** và muốn tách App riêng, DB riêng: Hầu hết các nhà cung cấp VPS hiện đại (DigitalOcean, Hetzner, Vultr...) đều có tính năng **Private Network / VPC** miễn phí để nối các VPS bằng IP nội bộ. Hoặc bạn có thể tự tạo mạng riêng ảo giữa các VPS bằng VPN (như **WireGuard** hoặc **Tailscale**).

#### Chặng 4: Internet Gateway (IGW)

- **Nhiệm vụ:** Đóng vai trò là **"cổng nối duy nhất"** giữa mạng riêng (VPC) của bạn và mạng Internet bên ngoài. Nếu một VPC không gắn Internet Gateway, mọi máy chủ bên trong sẽ hoàn toàn cô lập, không thể nhận request từ Internet và cũng không thể đi ra Internet.

- **Cấu hình thực tế trên hệ thống Cloud trông như thế nào?**
  Bản thân IGW là một đối tượng rất đơn giản (không có IP riêng, không cần cấu hình băng thông vì Cloud tự mở rộng). Để nó hoạt động, bạn cần cấu hình qua **2 bảng** trên giao diện quản trị (ví dụ AWS VPC Console):

  **Bước 1: Tạo tài nguyên IGW và gắn (Attach) vào VPC**
  _(1 VPC chỉ được gắn tối đa 1 IGW)_

  | Internet Gateway ID | Tên (Name)      | Trạng thái (State)    | Gắn với VPC (VPC ID)             |
  | :------------------ | :-------------- | :-------------------- | :------------------------------- |
  | `igw-0a1b2c3d4e`    | `shop-prod-igw` | **Attached** (Đã gắn) | `vpc-0987654321` (`10.0.0.0/16`) |

  **Bước 2: Khai báo đường đi trong Bảng định tuyến (Route Table)**
  Gắn IGW vào VPC thôi là chưa đủ; bạn phải chỉ định rõ **Subnet nào** được phép đi qua cổng này bằng cách thêm luật vào **Route Table** của Public Subnet:

  | Đích đến (Destination) | Mục tiêu chuyển tiếp (Target) | Ý nghĩa                                                                 |
  | :--------------------- | :---------------------------- | :---------------------------------------------------------------------- |
  | `10.0.0.0/16`          | `local`                       | Lưu lượng gửi tới các máy **trong cùng VPC** thì đi nội bộ.             |
  | `0.0.0.0/0`            | `igw-0a1b2c3d4e`              | **Mọi lưu lượng còn lại** (đi ra/vào Internet) đều đi qua cổng IGW này. |

- **Cơ chế chạy ngầm (1:1 NAT):** Khi một gói tin từ Internet gửi tới IP Public của Load Balancer/Server (ví dụ `203.0.113.7`), IGW sẽ tự động dịch (ánh xạ 1-1) sang IP Private tương ứng trong VPC (ví dụ `10.0.1.50`) và ngược lại khi trả kết quả ra ngoài.

#### Chặng 5: NACL (Network Access Control List) & Phân vùng Subnet

> **💡 Giải thích: Subnet, Public Subnet và Private Subnet là gì?**
> Bên trong căn hộ **VPC** lớn (`10.0.0.0/16`), bạn chia nhỏ thành các "phòng" gọi là **Subnet** (mạng con):
>
> - **Public Subnet (Phòng khách):** Là subnet có **Route Table trỏ `0.0.0.0/0` ra Internet Gateway** (như bảng ở Chặng 4). Các máy nằm ở đây được cấp IP Public nên **Internet có thể nhìn thấy và gọi trực tiếp tới** (thường chỉ đặt Load Balancer hoặc máy chủ trung gian Bastion Host).
> - **Private Subnet (Phòng ngủ / Két sắt):** Là subnet có Route Table **KHÔNG trỏ ra Internet Gateway**. Internet hoàn toàn mù tịt, không thể gọi vào đây được (dùng để giấu App Server, API Gateway, Database). _(Lưu ý: Nếu máy trong Private Subnet cần tự đi ra ngoài Internet để tải bản cập nhật, nó phải đi nhờ qua một thiết bị gọi là **NAT Gateway** đặt ở Public Subnet)._

- **Tường lửa cấp Subnet (NACL) trông như thế nào?**
  Nó thực chất là một **bảng danh sách các luật được đánh số thứ tự** (từ nhỏ đến lớn), áp dụng cho toàn bộ lưu lượng ra/vào của một Subnet. Hệ thống sẽ quét từ trên xuống dưới, khớp luật nào là thực thi ngay luật đó:

  | Số thứ tự (Rule #) | Giao thức (Protocol) | Cổng (Port) | Nguồn (Source IP)             | Hành động (Allow / Deny) |
  | :----------------- | :------------------- | :---------- | :---------------------------- | :----------------------- |
  | **100**            | TCP                  | 443 (HTTPS) | `0.0.0.0/0` (Mọi nơi)         | **ALLOW** (Cho qua)      |
  | **110**            | ALL                  | ALL         | `198.51.100.5/32` (IP hacker) | **DENY** (Chặn)          |
  | **`*`** (Mặc định) | ALL                  | ALL         | `0.0.0.0/0`                   | **DENY** (Chặn tất cả)   |

- **Đặc điểm kỹ thuật:** NACL là **Stateless** (không lưu trạng thái), nghĩa là bạn phải cấu hình luật cho **cả chiều đi vào (Inbound) và chiều đi ra (Outbound)**.

#### Chặng 6: Load Balancer (Bộ cân bằng tải)

- **Vị trí:** Thường nằm ở **Public Subnet**.

- **Nhiệm vụ:** Phân phối đều request đến nhiều máy chủ phía sau và thực hiện **Health Check** định kỳ để tự động bỏ qua các server bị chết/treo.

- **Phân loại theo mô hình OSI:**
  - **Layer 4 (Transport - NLB):** Chỉ nhìn thấy địa chỉ IP và Port (ví dụ: `203.0.113.7:443`). Tốc độ cực nhanh, độ trễ thấp.

  - **Layer 7 (Application - ALB):** Đọc được nội dung HTTP như đường dẫn (Path: `/api/don-hang`), Header (`Authorization`), Cookie để định tuyến thông minh hơn.

#### Chặng 7: Security Group (SG)

- **Nhiệm vụ:** Tường lửa gắn trực tiếp trên **từng máy chủ / tài nguyên** (Instance-level), khác với NACL gắn trên cả Subnet.

- **Ví dụ cấu hình:** Chỉ cho phép nhận traffic từ Load Balancer; bất kỳ kết nối nào cố gắng gọi thẳng từ bên ngoài vào sẽ bị chặn đứng.

- **Đặc điểm kỹ thuật:** Khác với NACL, Security Group là **Stateful** (có lưu trạng thái) — nếu chiều đi vào được phép, chiều phản hồi đi ra sẽ tự động được cho phép.

### Phần 3: Private Subnet - Tầng Ứng Dụng (Application Layer)

#### Chặng 8: API Gateway / Reverse Proxy / Ingress

Từ chặng này trở đi, toàn bộ hệ thống đã nằm an toàn trong **Private Subnet**. Tùy kiến trúc mà thành phần này có thể là **API Gateway** (Kong, AWS API Gateway), **Reverse Proxy** (Nginx, HAProxy) hoặc **Ingress** (trong Kubernetes).

- **Định tuyến (Routing):** Một cửa duy nhất dẫn tới nhiều Microservices phía sau (ví dụ: `/api/don-hang` ➔ Service Đơn hàng; `/api/thanh-toan` ➔ Service Thanh toán).

- **Rate Limiting chung:** Giới hạn tần suất gọi API để tránh quá tải (vượt ngưỡng ➔ trả về HTTP `429 Too Many Requests`).

- **Kiểm tra Token sơ bộ:** Xác thực chữ ký JWT/Token (thiếu hoặc sai ➔ trả về HTTP `401 Unauthorized`).

- **Giới hạn tài nguyên:**
  - Giới hạn kích thước Body (quá lớn ➔ trả về HTTP `413 Payload Too Large`).

  - Giới hạn thời gian chờ / Timeout (xử lý quá lâu ➔ trả về HTTP `504 Gateway Timeout`).

#### Chặng 9: Web Server (của ứng dụng)

- **Nhiệm vụ:** Nhận kết nối HTTP từ Gateway/Proxy, phân tích cú pháp (parse) gói tin thành đối tượng Request/Response để đưa vào môi trường thực thi của ngôn ngữ lập trình.

- **Ví dụ:** Kestrel (C#/.NET), Tomcat/Netty (Java), Gunicorn/Uvicorn (Python), Node.js HTTP Server.

#### Chặng 10: Middleware (Pipeline)

Request đi qua chuỗi các lớp xử lý tuần tự (ví dụ trong `Program.cs` của .NET):

1. `ExceptionHandler`: **Phải đứng đầu** để bắt toàn bộ lỗi phát sinh từ các lớp phía sau và trả về format lỗi chuẩn.

2. `HttpLogging`: Ghi nhận nhật ký request/response phục vụ debug và giám sát.

3. `Authentication`: Xác thực danh tính người dùng (Bạn là ai?).

4. `Authorization`: Phân quyền cơ bản (Bạn có vai trò Admin/User để gọi API này không?).

5. `RateLimiter`: Giới hạn tần suất chi tiết hơn (theo từng User ID hoặc gói cước).

#### Chặng 11: Filter (Kiểm tra dữ liệu)

- **Nhiệm vụ:** Kiểm tra tính hợp lệ của dữ liệu đầu vào (Validation) trước khi đi vào logic chính (ví dụ: `[ValidateModel]`, DTO Validation).

- **Kết quả:** Nếu dữ liệu thiếu trường bắt buộc hoặc sai định dạng ➔ lập tức trả về HTTP `400 Bad Request`.

#### Chặng 12: Controller (Code nghiệp vụ của bạn)

- **Nhiệm vụ:** Tiếp nhận dữ liệu sạch (ví dụ: `DonHangController.Tao()`), gọi xuống các tầng Service/Domain để xử lý logic nghiệp vụ phức tạp (kiểm tra tồn kho, tính tiền, kiểm tra quyền sở hữu tài nguyên...).

### Phần 4: Private Subnet - Tầng Dữ Liệu (Data Layer)

#### Chặng 13: Database & Cache (Redis)

- **Vị trí:** Nằm ở một **Private Subnet riêng biệt** (Database Subnet), cô lập hoàn toàn với bên ngoài.

- **Nhiệm vụ:** Lưu trữ dữ liệu bền vững (PostgreSQL, MySQL, MongoDB...) và truy xuất dữ liệu tốc độ cao qua bộ nhớ đệm (Redis). Chỉ có các ứng dụng ở tầng App (được cấu hình trong Security Group) mới có quyền kết nối tới đây.

![Sơ đồ hành trình của một Request từ Trình duyệt đến Database](../images/request-journey.jpg)

## 🎯 Mẹo Trả Lời Phỏng Vấn: "Chặn Request Ở Đâu Cho Hợp Lý?"

Khi nhà tuyển dụng hỏi câu này, hãy trình bày theo nguyên tắc **Phòng thủ theo chiều sâu (Defense in Depth)** với 3 ý chính sau:

1. **Chặn càng sớm càng rẻ (Fail Fast, Save Cost):**
   - Một request rác đi càng sâu vào hệ thống (tốn băng thông, CPU, RAM, kết nối DB) thì chi phí xử lý càng đắt đỏ.

   - **Áp dụng:** Chặn DDoS, Bot, SQL Injection ngay ở **Edge / CDN**. Chặn Rate Limit chung và request sai kích thước ở **API Gateway**.

2. **Tách bạch giữa xác thực hệ thống và quyền nghiệp vụ:**
   - **Middleware:** Dùng để xác thực danh tính (Authentication) và giới hạn theo người dùng (User-based Rate Limit).

   - **Code (Controller/Service):** Dùng để kiểm tra **quyền theo nghiệp vụ** (Business Authorization — ví dụ: _User A có phải là chủ của Đơn hàng #123 để được phép hủy hay không?_).

3. **Giấu kín Database tuyệt đối:**
   - Database và Redis **bắt buộc** phải nằm trong **Private Subnet riêng**, không bao giờ mở Public IP. Chỉ cho phép kết nối nội bộ từ tầng Application thông qua Security Group.
