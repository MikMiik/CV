# Khảo sát và Xử lý Không gian Lưu trữ trên Linux Server (LVM & Docker)

> **Trạng thái:** Đang xử lý thực tế (chưa đăng lên Portfolio). Ghi nhận hiện trạng, phát hiện rủi ro và tiến trình quyết định trước khi thao tác trên server.

---

## 1. Bối cảnh bài toán

- **Mục tiêu:** Cần tìm không gian lưu trữ phù hợp trên Server 2 (CentOS) để di chuyển một dự án từ server khác về.
- **Vấn đề gặp phải:** Khi kiểm tra dung lượng bằng `df -h`, `/home` hiện tại đã dùng **93%** (`135G/145G`), trong khi lại xuất hiện hai điểm mount lạ là `/root/home1` (`150G`) và `/root/home2` (`223G`, còn trống `69G`) gắn từ Volume Group `centos_old`. Cần rà soát toàn bộ cấu trúc ổ đĩa vật lý, LVM và các tiến trình đang phụ thuộc trước khi quyết định xóa, gộp ổ hay tận dụng trực tiếp.

---

## 2. Kết quả khảo sát hiện trạng

### 2.1. Kiến trúc ổ đĩa vật lý & LVM (`lsblk -f`, `pvs`, `vgs`)

Server 2 chạy trên **3 ổ đĩa vật lý tách biệt** (`sda`, `sdb`, `sdc`):

| Ổ cứng / Phân vùng                | Volume Group (VG) | Dung lượng         | Logical Volume (LV) bên trong                                                                                       | Vai trò                   |
| --------------------------------- | ----------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| `/dev/sda2` (ổ `sda` 200G)        | `centos`          | 199.51G (64M free) | `centos-root` (`/` 50G), `centos-home` (`/home` 145G), `centos-swap` (`[SWAP]`)                                     | Hệ điều hành chính        |
| `/dev/sdb2` (ổ `sdb` 190G)        | `centos_old`      | 189.51G (0 free)   | `centos_old-root` (`/root/home1` 150G), `centos_old-home` (`/root/home2` 223G), `centos_old-swap` (không kích hoạt) | Ổ hệ điều hành cũ         |
| `/dev/sdc` (toàn bộ ổ `sdc` 200G) | `centos_old`      | 200.00G (60M free) | Gộp chung với `sdb2` tạo thành VG `centos_old` tổng **389.50G**                                                     | Ổ mở rộng của hệ thống cũ |

### 2.2. Hai phát hiện rủi ro quan trọng

1. **`/root/home2` đang được Docker bind-mount trực tiếp (bẫy nếu chỉ tin `lsof`):**
   - Chạy `lsof +f -- /root/home1 /root/home2` trả về **trống** (vì container chạy trong mount namespace riêng).
   - Chạy `docker inspect` phát hiện có container đang chạy và bind-mount trực tiếp vào:
     - `Source: /root/home2/hmmm/data`
   - Bên trong `/root/home2/hmmm` (tổng **87G**) gồm `docker-compose.yml`, `check.sh`, `md.gz` (4.3G) và thư mục `data` vẫn ghi dữ liệu mới (Dec 8).
   - **Hệ quả:** Tuyệt đối **không xóa** `/root/home2/hmmm` và **không `umount /root/home2`** khi chưa di chuyển container.

2. **`/root/home1` và `/root/home2` KHÔNG có trong `/etc/fstab` (rủi ro mất mount khi reboot):**
   - Kết quả `grep -rnE "/root/home[12]" /etc/systemd/system/ /etc/nginx/ /etc/fstab` trả về **trống**.
   - Điều này có nghĩa hai phân vùng `centos_old` được mount thủ công. Nếu server khởi động lại, `/root/home2` sẽ **không tự mount**, khiến container Docker mount `/root/home2/hmmm/data` khởi động với thư mục rỗng trên `/` thay vì 87G dữ liệu thật.
   - **Ghi chú kỹ thuật — Bản chất mất mount & hệ quả kép khi reboot:**
     - Lệnh `mount` chạy tay trên terminal chỉ lưu trạng thái ánh xạ trong **bộ nhớ RAM** của nhân Linux (bảng mount hiện hành). Khi reboot, nhân Linux xóa sạch trạng thái này và chỉ đọc `/etc/fstab` để tự động mount lại.
     - Dữ liệu trên `centos_old-root` và `centos_old-home` vẫn nguyên vẹn trên đĩa `sdb`/`sdc`, nhưng "cánh cửa" `/root/home1`, `/root/home2` bị ngắt và trở thành thư mục trống nằm trên phân vùng `/` (50G).
     - Nếu container Docker bật `restart: always` hoặc `unless-stopped`, Docker daemon sẽ khởi động trước khi admin kịp mount tay và **tự tạo thư mục trống `/root/home2/hmmm/data` ngay trên `/`**, gây **hệ quả kép**:
       1. **Ứng dụng khởi động với dữ liệu trắng tinh:** toàn bộ 87G dữ liệu cũ bị ẩn đi.
       2. **Nguy cơ tràn phân vùng `/` (50G) và phân mảnh dữ liệu:** dữ liệu mới ghi thẳng vào `/` (~22G trống); nếu sau đó admin mới `mount` lại `centos_old-home` vào `/root/home2`, lớp mount mới sẽ đè và che khuất phần dữ liệu vừa phát sinh trong lúc mất mount.

### 2.3. Phân bổ dung lượng hiện tại (`du -sh`)

- **Trên `/home` (135G / 145G — 93%):**
  - `/home/html` (82G), `/home/taxi` (29G), `/home/public_html` (22G), `/home/thangvd` (2.4G).
- **Trên `/root/home2` (154G / 223G — còn trống 69G):**
  - `/root/home2/hmmm` (**87G — đang chạy Docker**).
  - Dữ liệu cũ nghi đã ngừng chạy: `html` (30G), `public_html` (17G), `new_taxiairport.vn` (11G), `thangcoco` (9.4G) — tổng ~67G.
- **Trên `/root/home1` (~96G / 150G):**
  - `/root/home1/var` (68G: `/var/lib` 49G, `/var/www` 16G), `usr` (8.6G), `etc` (3.3G), `root` (2.4G).

---

## 3. Phân tích các phương án xử lý

| Tiêu chí                 | Phương án A: Gộp toàn bộ `centos_old` vào `centos` (mở rộng `/home`)                                                                    | Phương án B: Tách riêng 1 ổ (`sdc` 200G) khỏi `centos_old`                                      | Phương án C: Tận dụng trực tiếp `centos_old-home` (đổi mount point chuẩn hơn `/root/home2`)         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Dung lượng có thêm**   | `/home` tăng từ 145G → **~534G**                                                                                                        | `/home` tăng thêm +200G                                                                         | **69G** sẵn có (tới **~135G** nếu dọn thư mục cũ trên `home2`)                                      |
| **Độ phức tạp & Rủi ro** | Trung bình (phải dời `hmmm` 87G tạm ra ngoài hoặc sang `/home` sau khi dọn rác, rồi `vgremove centos_old` + `vgextend` + `lvextend -r`) | **Cao** (vì XFS **không hỗ trợ shrink**, phải backup/xóa/tạo lại LV mới `pvmove /dev/sdc` được) | **Thấp nhất** (không đụng LVM; chỉ cần thêm vào `/etc/fstab` và nên mount sang `/data` hoặc `/srv`) |
| **Chuẩn mực vận hành**   | Cao (gom toàn bộ về 1 VG `centos` sạch sẽ)                                                                                              | Thấp (tốn công giữ lại hệ điều hành cũ không dùng)                                              | Trung bình–Cao nếu đổi mount point sang `/srv` hoặc `/data` và khai báo `/etc/fstab`                |

---

## 4. Quyết định & Đề xuất gia cố (Phương án C)

- **Quyết định & Phương pháp hiện tại:** Dự án chuyển về có dung lượng nhỏ, nên chọn **Phương án C** — **không can thiệp LVM / bảng phân vùng**; tạo user mới trỏ trực tiếp thư mục home sang ổ `centos_old-home` (`/root/home2`, còn trống **69G**) bằng cờ `-d` (`--home-dir`).
- **Lý do kỹ thuật:**
  - Không làm phình thêm phân vùng `/home` chính (đang ở mức 93%).
  - Tránh rủi ro mất dữ liệu hoặc downtime cho container Docker đang chạy tại `/root/home2/hmmm/data` (87G).

### Tạo user với thư mục home trên `centos_old-home`

```bash
# Tạo thư mục và cấp quyền đi qua /root cho user thường
mkdir -p /root/home2/project_user
chmod o+x /root

# Tạo user mới trỏ thẳng home directory về /root/home2/project_user
useradd -m -d /root/home2/project_user -s /bin/bash project_user
```

Khi đăng nhập, `project_user` làm việc mặc định trong `/root/home2/project_user`; toàn bộ dữ liệu đi thẳng xuống `/dev/mapper/centos_old-home` (`223G`) mà không chiếm dụng `/home` (`145G`).

### Các bước gia cố đề xuất thêm

1. **Cố định mount trong `/etc/fstab` bằng UUID:** Lấy UUID từ `blkid /dev/mapper/centos_old-home`, thêm `UUID=<uuid>  /root/home2  xfs  defaults,nofail  0  0` vào `/etc/fstab`, rồi kiểm tra bằng `mount -a && findmnt /root/home2`.
2. **Tách đường dẫn khỏi `/root` (nếu cần):** Dùng `mount --bind /root/home2/project_user /srv/project_user` (hoặc cấp ACL `setfacl -m u:project_user:x /root`) thay vì mở `o+x` trên `/root`.
3. **Kiểm tra dung lượng sau triển khai:** Chạy `df -h` xác nhận dữ liệu trừ đúng vào `/dev/mapper/centos_old-home`, không ăn vào `/` hay `/home`.
