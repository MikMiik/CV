# Kiến trúc lưu trữ Linux, LVM và cách đọc lệnh `df -h`

## Bản đồ tổng quan

Tài liệu đi theo đúng hành trình của dữ liệu, từ ổ cứng vật lý đến khi bạn đọc được kết quả `df -h` và soi toàn bộ cây thiết bị khối bằng `lsblk -f`:

```mermaid
flowchart LR
    P1["Phần 1<br/>4 tầng lưu trữ<br/>và tư duy LVM"] --> P2["Phần 2<br/>Quá trình Boot<br/>(vì sao cần Driver)"]
    P2 --> P3["Phần 3<br/>Filesystem<br/>và Mounted on"]
    P3 --> P4["Phần 4<br/>Đọc df -h<br/>và 4 nhóm hệ thống tệp"]
    P4 --> P5["Phần 5<br/>Thực hành:<br/>Server 1 vs Server 2"]
    P5 --> P6["Phần 6<br/>Soi cây thiết bị với lsblk -f<br/>và các định dạng FSTYPE"]
```

---

## Phần 1: Kiến trúc lưu trữ 4 tầng và tư duy của LVM

### 1.1. Linux khác Windows ở đâu?

Windows quản lý lưu trữ bằng các ký tự ổ đĩa độc lập (`C:\`, `D:\`, `E:\`). Linux tổ chức toàn bộ không gian lưu trữ theo **một cây thư mục duy nhất** bắt đầu từ gốc `/`. Mọi ổ đĩa muốn dùng được đều phải "treo" vào một nhánh của cây này.

```
        WINDOWS                                  LINUX
  (nhiều ổ độc lập)                      (một cây duy nhất)

   C:\   ← ổ cứng 1                      /                  ← gốc duy nhất
   D:\   ← ổ cứng 2                      ├── boot           ← ổ/phân vùng A
   E:\   ← USB                           ├── home           ← ổ/phân vùng B
                                         └── mnt/usb        ← USB cắm vào
```

### 1.2. Dữ liệu đi qua 4 tầng

Để dữ liệu đi được từ ổ cứng vật lý đến tay người dùng, nó phải đi qua 4 tầng quản lý:

```mermaid
flowchart TB
    T4["Tầng 4: GẮN KẾT (Mount Point)<br/>/ , /home , /boot , /root/home2"]
    T3["Tầng 3: Ổ ĐĨA LOGIC (LVM)<br/>Logical Volume (LV) tại /dev/mapper/...<br/>cắt ra từ Volume Group (VG)"]
    T2["Tầng 2: PHÂN VÙNG (Partition)<br/>/dev/sda1 , /dev/sda2"]
    T1["Tầng 1: VẬT LÝ (Hardware)<br/>Ổ cứng HDD/SSD → /dev/sda , /dev/sdb"]
    T1 --> T2 --> T3 --> T4
```

1. **Tầng vật lý (Hardware):** Ổ cứng vật lý (HDD/SSD) khi cắm vào máy sẽ được nhân Linux nhận diện thành các file thiết bị nằm trong `/dev/` (ví dụ: `/dev/sda` là ổ cứng thứ nhất, `/dev/sdb` là ổ thứ hai).

2. **Tầng phân vùng (Partition):** Ổ cứng vật lý được chia nhỏ thành các phân vùng truyền thống (ví dụ: `/dev/sda1`, `/dev/sda2`).

3. **Tầng ổ đĩa logic (LVM - Logical Volume Manager):** Nằm giữa phân vùng vật lý và hệ thống tệp. LVM gộp nhiều phân vùng vật lý thành một vùng dung lượng chung gọi là **Volume Group (VG)**, sau đó mới cắt ra thành các ổ đĩa logic gọi là **Logical Volume (LV)** nằm tại đường dẫn `/dev/mapper/`.

4. **Tầng gắn kết (Mount Point):** Mọi nguồn lưu trữ (ổ cứng, ổ LVM, RAM ảo, file nén) đều phải được gắn (**mount**) vào một thư mục cụ thể trên cây thư mục `/` để hệ thống và người dùng có thể truy cập.

### 1.3. Bức tranh đầy đủ: từ ổ cứng đến thư mục

Sơ đồ dưới đây ghép cả 4 tầng lại. Hãy chú ý có **hai nhánh**: `/boot` đi thẳng bằng phân vùng chuẩn, còn `/` và `/home` đi qua LVM.

```
 TẦNG 1 (Vật lý)          TẦNG 2 (Phân vùng)        TẦNG 3 (LVM)                  TẦNG 4 (Mount)
 ───────────────          ──────────────────        ────────────                  ──────────────

                          /dev/sda1  ───────────────────────────────────────────► /boot
                          (phân vùng chuẩn,                                        (nhân + bộ nạp
                           KHÔNG qua LVM)                                           khởi động)
 ┌──────────────┐
 │ Ổ cứng       │         /dev/sda2 ─┐
 │ /dev/sda     │─────────           │  (Physical Volume)
 └──────────────┘                    │
                                     ├──►  ┌──────────────────────┐
 ┌──────────────┐                    │     │ VOLUME GROUP (VG)    │      LV root ───────────► /
 │ Ổ cứng       │         /dev/sdb1 ─┘     │ "bể chứa" chung,     │──┬──► (cắt từ VG)
 │ /dev/sdb     │─────────                 │ băm thành khối 4MB   │  │
 └──────────────┘                          └──────────────────────┘  └──► LV home ───────────► /home
                                                                          (cắt từ VG)
```

### 1.4. Tại sao lại "chia phân vùng vật lý rồi gộp vào LVM, sau đó lại cắt ra"?

Thoạt nhìn, quy trình này có vẻ vòng vo, nhưng nó giải quyết hai bài toán sống còn của quản trị hệ thống. Có hai câu hỏi cần trả lời:

| Câu hỏi | Trả lời ngắn |
| ----- | ----- |
| Vì sao vẫn phải chia phân vùng vật lý trước khi đưa vào LVM? | Để **khởi động được** và để **bảo vệ dữ liệu** |
| Vì sao không dùng luôn phân vùng vật lý mà phải dùng LVM? | Vì phân vùng vật lý **quá cứng nhắc**, LVM thì **linh hoạt** |

#### a) Lý do vẫn phải chia phân vùng vật lý trước khi đưa vào LVM

* **Phục vụ quá trình khởi động:** Chương trình khởi động trên bo mạch chủ (BIOS) rất đơn giản: nó không hiểu được cấu trúc phức tạp của LVM, và cũng không có cơ chế tự "chiếm chỗ" trực tiếp trên một ổ cứng trống `/dev/sda` để lưu file khởi động. Nếu không tách riêng một phân vùng vật lý chuẩn (như `/dev/sda1` hoặc `/dev/sda2` dành cho `/boot`) để dựng "hàng rào" ranh giới rõ ràng, LVM sẽ coi toàn bộ ổ `/dev/sda` là tài nguyên của mình và ghi đè làm hỏng toàn bộ dữ liệu khởi động. Việc khoanh riêng một phân vùng đơn giản vừa giúp bảo vệ vùng khởi động khỏi LVM, vừa giúp BIOS dễ dàng tìm và đọc thẳng dữ liệu ngay khi bật nguồn.

  ```
  KHÔNG chia phân vùng riêng                 CÓ chia phân vùng riêng
  ┌──────────────────────────────┐           ┌───────┬──────────────────────┐
  │ /dev/sda                     │           │ sda1  │ sda2                 │
  │ LVM chiếm toàn bộ,           │           │/boot  │ giao cho LVM         │
  │ ghi đè cả vùng khởi động ✗   │           │(hàng  │ quản lý              │
  └──────────────────────────────┘           │ rào)  │                      │
                                             └───────┴──────────────────────┘
                                               ▲ BIOS đọc thẳng được ở đây
  ```

* **An toàn dữ liệu:** Việc chia phân vùng giúp đánh dấu rõ ràng phần ổ đĩa nào đang được LVM sử dụng, tránh trường hợp các hệ điều hành hoặc công cụ khác nhận nhầm ổ cứng là ổ trống và vô tình xóa sạch dữ liệu.

#### b) Lý do không dùng luôn phân vùng vật lý mà phải dùng LVM

* Phân vùng vật lý truyền thống rất cứng nhắc và bắt buộc phải nằm liền kề nhau. Nếu ổ `/` (50GB) bị đầy trong khi ổ `/home` (150GB) còn dư, hoặc khi bạn cắm thêm ổ cứng mới, bạn không thể nối dung lượng cho `/` nếu không sao lưu và chia lại ổ từ đầu.

  ```
  PHÂN VÙNG VẬT LÝ (cứng nhắc)
  ┌────────────────────┬──────────────────────────────────────────────┐
  │ /  50GB  ██████████ ĐẦY │ /home 150GB  ███░░░░░░░░░░░░░ còn dư rất nhiều │
  └────────────────────┴──────────────────────────────────────────────┘
        ▲ muốn lấy bớt chỗ của /home sang /  →  phải sao lưu, xóa, chia lại từ đầu ✗

  LVM (linh hoạt, mở rộng nóng - không cần tắt server)
  Trước:  [ / 50GB  ██████████ đầy ][ /home 150GB  ███░░░░░░░ dư ]
  Sau  :  [ / 80GB  ██████░░░░      ][ /home 120GB  ███░░░░░░░    ]   ✓ chỉ cần "dịch vách ngăn"
  ```

* **LVM trừu tượng hóa phần cứng** bằng cách băm nhỏ các phân vùng vật lý thành từng khối 4MB (*Physical Extents*) rồi đổ chung vào "bể chứa" VG. Từ đó, bạn có thể **mở rộng nóng (Online Resize)** dung lượng ổ đĩa mà không cần tắt server, **gộp nhiều ổ cứng vật lý** thành một thư mục lưu trữ duy nhất, và **chụp ảnh dữ liệu (Snapshot)** tức thời để backup an toàn.

  ```
   Ổ cứng 1 (sda2)   : [4MB][4MB][4MB][4MB][4MB][4MB]  ─┐
                                                          ├─► đổ chung vào "bể chứa" VG
   Ổ cứng 2 (sdb1)   : [4MB][4MB][4MB][4MB]            ─┘        │
                                                                  ▼
                                    LV "/"    = lấy 12 khối bất kỳ (có thể từ cả 2 ổ)
                                    LV "/home"= lấy 38 khối bất kỳ
                                    (còn khối trống → để dành mở rộng sau)
  ```

> **Đối chiếu thực tế & Windows:** Phân vùng vật lý giống như chia nhà bằng **tường gạch cố định** (ổ `C:\`, `D:\` cơ bản trên Windows) — chật thì phải đập đi xây lại. LVM giống như gom nhiều mảnh đất vào chung một sổ đỏ (VG) rồi dựng **vách ngăn di động** (LV) — cần mở rộng phòng nào chỉ việc dịch vách ngăn. Trên Windows, công nghệ tương đương LVM là **Storage Spaces** hoặc **Dynamic Disk**.

| | Phân vùng vật lý | LVM |
| ----- | ----- | ----- |
| Ẩn dụ | Tường gạch cố định | Vách ngăn di động trên một sổ đỏ chung |
| Đổi kích thước | Phải sao lưu và chia lại từ đầu | Mở rộng nóng, không cần tắt server |
| Nhiều ổ cứng | Mỗi ổ một phân vùng riêng, phải nằm liền kề | Gộp thành một vùng lưu trữ duy nhất |
| Snapshot | Không có | Chụp ảnh dữ liệu tức thời |
| Tương đương Windows | Ổ `C:\`, `D:\` cơ bản | Storage Spaces / Dynamic Disk |

---

## Phần 2: Quá trình khởi động (Boot)

Một câu hỏi tự nhiên được đặt ra: *Nếu toàn bộ hệ điều hành (thư mục `/`) nằm bên trong LVM, vậy làm sao máy tính đọc được nó lúc mới bật nguồn?*

Câu trả lời nằm ở chính phân vùng `/boot` chuẩn mà ta vừa tách riêng ở Phần 1. Nó là "bậc thang đầu tiên" dẫn máy tính vào được thế giới LVM:

```mermaid
flowchart TD
    A["Bật nguồn"] --> B["BIOS/UEFI đọc thẳng phân vùng chuẩn<br/>/dev/sda1 (chứa /boot)<br/>vì bảng phân vùng chỉ ghi: từ khối A đến khối B"]
    B --> C["Nạp nhân Linux và các thành phần khởi động<br/>(trong đó có Driver device-mapper)"]
    C --> D["Driver device-mapper quét siêu dữ liệu (Metadata)<br/>và đọc bảng ánh xạ (Mapping Table)"]
    D --> E["Ghép các mảnh 4MB rải rác<br/>thành ổ đĩa ảo liền mạch /dev/mapper/..."]
    E --> F["Mount ổ LV này vào thư mục gốc /"]
    F --> G["Hệ điều hành khởi động hoàn tất"]
```

### Tại sao LVM bắt buộc phải có Driver?

Ở tầng vật lý, ổ cứng chỉ là một dãy tuyến tính các khối dữ liệu (Sector/Block). Với phân vùng chuẩn, bảng phân vùng chỉ ghi đơn giản: *"Phân vùng 1 từ khối* $A$ *đến khối* $B$*"* — BIOS/UEFI dễ dàng đọc được ngay.

Ngược lại, LVM là một lớp phần mềm trừu tượng. Dữ liệu của một ổ LV bị xé nhỏ thành từng mảnh 4MB và nằm rải rác ở nhiều vị trí, thậm chí vắt ngang nhiều ổ cứng. Để đọc được, hệ thống cần **Driver `device-mapper`** để quét siêu dữ liệu (Metadata), đọc bảng ánh xạ (Mapping Table) và ghép nối các mảnh rời rạc đó thành một ổ đĩa ảo liền mạch theo thời gian thực.

```
 PHÂN VÙNG CHUẨN  (liền một khối - ai cũng đọc được)

   [ khối A ═══════════════════════════════════ khối B ]
         đọc tuần tự một mạch là xong


 LVM  (bị xé nhỏ, rải rác - cần Driver ghép lại)

   Ổ cứng 1:  [LV₁][xxx][LV₃][xxx][LV₅]
   Ổ cứng 2:  [xxx][LV₂][xxx][LV₄][xxx]
                  │
                  ▼   Driver device-mapper + Mapping Table
   Ổ ảo liền mạch:  [LV₁][LV₂][LV₃][LV₄][LV₅]   ← người dùng chỉ thấy thế này
```

> **Ẩn dụ:** Phân vùng vật lý như một cuốn sách in tuần tự từ trang 1 đến 100 — ai mở ra cũng đọc được. LVM như một bộ hồ sơ bị xé rời các trang, kẹp lẫn vào 3 chiếc cặp khác nhau kèm theo một tờ mật mã mục lục. Không có "người phiên dịch" (Driver LVM), máy tính chỉ thấy các bit 0 và 1 vô nghĩa.

---

## Phần 3: Phân biệt bản chất của `Filesystem` và `Mounted on`

Khi hệ điều hành đã khởi động xong, hai khái niệm quan trọng nhất bạn cần nắm rõ để quản lý dữ liệu là `Filesystem` và `Mounted on`. Đây là hai thực thể tách biệt hoàn toàn:

```
   "Mounted on"                        "Filesystem"
   Đường để đi vào                     Cái đang chứa dữ liệu
   ┌────────────────┐   hệ điều hành   ┌─────────────────────────────┐
   │  /root/home2   │ ───────────────► │ /dev/mapper/centos_old-home │
   │  (thư mục)     │  tự điều hướng   │ (ổ LVM thật, 223G)          │
   └────────────────┘                  └─────────────────────────────┘
     cánh cửa có biển tên                 căn kho thật (100 m²)
```

* **`Filesystem` (Cái gì đang chứa dữ liệu?):** Là nguồn lưu trữ thực tế chứa các bit 0 và 1 (phân vùng ổ cứng, ổ LVM, vùng RAM `tmpfs`, hay file nén). Nếu chưa được mount, người dùng không thể tương tác với nó.

* **`Mounted on` (Đường nào để đi vào đó?):** Là một thư mục trên cây thư mục Linux được chọn làm **điểm gắn kết (Mount Point)**. Mọi thao tác đọc/ghi vào thư mục này sẽ được hệ điều hành tự động điều hướng xuống `Filesystem` tương ứng.

> **Ẩn dụ & Đối chiếu Windows:** `Filesystem` giống như **căn phòng kho thật** (rộng $100\text{ m}^2$), còn `Mounted on` là **cánh cửa có gắn biển tên** dẫn vào kho. Trên Windows, khi bạn cắm một chiếc USB: bản thân chiếc USB vật lý là `Filesystem`, còn ký tự **`E:\`** mà Windows gán cho nó chính là `Mounted on`.

| | Ẩn dụ | Windows (cắm USB) | Linux (ví dụ Server 2) |
| ----- | ----- | ----- | ----- |
| `Filesystem` | Căn kho thật | Chiếc USB vật lý | `/dev/mapper/centos_old-home` |
| `Mounted on` | Cánh cửa có biển tên | Ký tự `E:\` | `/root/home2` |

**Ví dụ thực tế từ log Server 2:**

```
Filesystem                      Size  Used Avail Use% Mounted on
/dev/mapper/centos_old-home     223G  154G   69G  70% /root/home2
^^^^^^^^^^^^^^^^^^^^^^^^^^^                           ^^^^^^^^^^^
Căn kho thật: nguồn chứa dữ liệu                      Cánh cửa: điểm gắn kết
```

Khi bạn truy cập `/root/home2` và chép một file 10GB vào đó, dữ liệu **không tốn dung lượng** của phân vùng `/` (50GB) mà đi thẳng xuống phân vùng `centos_old-home` (223GB). Nếu bạn gỡ gắn kết (`umount /root/home2`), thư mục `/root/home2` sẽ trống rỗng, nhưng 154GB dữ liệu vẫn nằm nguyên vẹn trong `Filesystem` và có thể gắn vào một thư mục khác bất cứ lúc nào.

```
  ĐANG MOUNT                                   SAU KHI  umount /root/home2

  Bạn chép file 10GB                           Bạn mở /root/home2
        │                                             │
        ▼                                             ▼
  /root/home2  ──►  centos_old-home (223G)      /root/home2  → trống rỗng
                    ├─ 154G dữ liệu                     (cánh cửa còn, nhưng không dẫn đi đâu)
                    └─ phân vùng "/" (50G)
                       KHÔNG bị tốn dung lượng    centos_old-home (223G) → 154G vẫn nguyên vẹn,
                                                  có thể mount vào thư mục khác bất cứ lúc nào
```

---

## Phần 4: Đọc hiểu lệnh `df -h` và 4 nhóm hệ thống tệp trong log

Lệnh **`df` (Disk Free)** truy vấn hệ điều hành để thống kê dung lượng của tất cả các hệ thống tệp đang được mount, còn cờ **`-h` (Human-readable)** tự động quy đổi dung lượng sang đơn vị dễ đọc (K, M, G).

### 4.1. Ý nghĩa các cột trong bảng kết quả

```
 Filesystem                    Size  Used Avail Use% Mounted on
 /dev/mapper/centos_old-home   223G  154G   69G  70% /root/home2
     │                           │     │     │    │       │
     │                           │     │     │    │       └─ Thư mục gắn kết trên cây Linux
     │                           │     │     │    └───────── Tỷ lệ % đã dùng
     │                           │     │     └────────────── Còn trống cho người dùng thường
     │                           │     └──────────────────── Đã sử dụng
     │                           └────────────────────────── Tổng dung lượng được cấp phát
     └────────────────────────────────────────────────────── Nguồn lưu trữ thực tế
```

* **`Filesystem`:** Nguồn lưu trữ thực tế.

* **`Size`:** Tổng dung lượng được cấp phát.

* **`Used`:** Dung lượng đã sử dụng.

* **`Avail`:** Dung lượng còn trống cho người dùng thường. *(Lưu ý: Với định dạng `ext4`, Linux mặc định giữ riêng* $\approx 5\%$ *dung lượng cho tài khoản `root` để tránh sập hệ thống khi đầy đĩa, do đó `Used + Avail` có thể nhỏ hơn `Size`).*

  ```
  Size  ┌──────────────────────────────┬─────────────────┬────────┐
        │ Used (đã dùng)               │ Avail (còn trống)│ ≈5% dự │
        └──────────────────────────────┴─────────────────┴ trữ cho┘
                                                            root
  → Used + Avail < Size
  ```

* **`Use%`:** Tỷ lệ phần trăm dung lượng đã dùng.

* **`Mounted on`:** Thư mục gắn kết trên cây thư mục Linux.

### 4.2. Tổng quan 4 nhóm hệ thống tệp xuất hiện trong log

Mỗi dòng của `df -h` thuộc về một trong 4 nhóm sau. Nhìn theo "chất liệu" mà chúng được làm từ:

```mermaid
flowchart TB
    DF["Mọi dòng trong df -h"]
    DF --> G1["Nhóm 1<br/>Ổ đĩa lưu trữ thật<br/>(vật lý và LVM)"]
    DF --> G2["Nhóm 2<br/>Chạy trên RAM<br/>(tmpfs, devtmpfs, udev)"]
    DF --> G3["Nhóm 3<br/>Ổ đĩa ảo từ file nén<br/>(/dev/loopX)"]
    DF --> G4["Nhóm 4<br/>Ổ đĩa ảo của Docker<br/>(/dev/dm-7)"]
```

| Nhóm | Thường thấy | Lấy dung lượng từ đâu | Điểm cần nhớ | Tương đương Windows |
| ----- | ----- | ----- | ----- | ----- |
| **1. Ổ đĩa thật** | `/dev/sda1`, `/dev/mapper/...` | Ổ cứng | Chứa nhân, hệ điều hành, dữ liệu người dùng | Ổ `C:\`, `D:\`, phân vùng EFI/System Reserved |
| **2. Chạy trên RAM** | `tmpfs`, `devtmpfs`, `udev` | RAM | Cực nhanh, mất dữ liệu khi tắt máy | Device Manager (riêng với `/dev`) |
| **3. Ổ ảo từ file nén** | `/dev/loopX` | File nén SquashFS (Snap) | Chỉ đọc, luôn báo `100%` | Mount file `.iso` |
| **4. Ổ ảo của Docker** | `/dev/dm-7` | Storage driver `devicemapper` | Cấp riêng cho một Container | (không có tương đương trực tiếp) |

### 4.3. Chi tiết từng nhóm

#### Nhóm 1 — Ổ đĩa lưu trữ thật (Vật lý & LVM)

* `/dev/sda1`, `/dev/sda2` gắn vào `/boot`: Chứa nhân hệ điều hành và bộ nạp khởi động (tương đương phân vùng ẩn EFI/System Reserved trên Windows).

* `/dev/mapper/...` gắn vào `/`: Phân vùng LVM chứa hệ điều hành và cây thư mục gốc (tương đương ổ `C:\`).

* `/dev/mapper/centos-home` gắn vào `/home`: Phân vùng LVM tách riêng cho dữ liệu người dùng (tương đương tách `C:\Users\` sang ổ `D:\`).

#### Nhóm 2 — Hệ thống tệp chạy trên RAM (`tmpfs`, `devtmpfs`, `udev`)

* Không chiếm ổ cứng mà lấy trực tiếp từ **RAM** (tốc độ cực nhanh, mất dữ liệu khi tắt máy). Linux mặc định cấp giới hạn tối đa bằng **50% tổng RAM vật lý** cho các phân vùng này.

* `/dev` (`udev` hoặc `devtmpfs`): Chứa các file đại diện cho phần cứng đang kết nối (tương đương **Device Manager** trên Windows).

* `/run`, `/run/lock`, `/dev/shm`: Chứa dữ liệu tạm của tiến trình hệ thống và bộ nhớ chia sẻ (Shared Memory) giữa các ứng dụng.

* `/run/user/<UID>`: Không gian RAM tạm cấp riêng cho từng phiên đăng nhập người dùng (mặc định bằng **10% tổng RAM**).

Minh họa với một máy có RAM 40 GB (chính là Server 2):

```
 Tổng RAM vật lý = 40 GB
 ┌──────────────────────────────────────────────────────────────────┐
 │ ██████████████████████████████ 50% = 20G  → tmpfs (giới hạn tối đa)│
 │ ████████ 10% = 4.0G                       → /run/user/<UID>         │
 │ ░░░░░░░░░░░░░░░░ phần còn lại dành cho ứng dụng, hệ điều hành...   │
 └──────────────────────────────────────────────────────────────────┘
```

#### Nhóm 3 — Ổ đĩa ảo từ file nén (`/dev/loopX`)

* Trình quản lý gói **Snap** đóng gói mỗi ứng dụng (`core20`, `core24`, `certbot`, `tailscale`) thành một file nén chỉ đọc (SquashFS) và mount qua thiết bị ảo `loop` — giống hệt việc double-click mount file **`.iso`** trên Windows.

* Vì là file nén cố định chỉ đọc, dung lượng luôn báo **`100%`** và `Avail = 0`. Đây là trạng thái hoàn toàn bình thường, không phải lỗi đầy ổ cứng.

```
  File nén ứng dụng (SquashFS, chỉ đọc)  ──►  thiết bị ảo /dev/loopX  ──►  thư mục /snap/<tên-app>/...
  (giống file .iso trên Windows)                                           Use% = 100%, Avail = 0  ✓ bình thường
```

#### Nhóm 4 — Ổ đĩa ảo của Docker (`/dev/dm-7`)

* Gắn vào `/var/lib/docker/devicemapper/mnt/...` (10G): Là phân vùng lưu trữ ảo do Docker tạo ra thông qua storage driver `devicemapper` để cấp riêng cho một Container đang chạy.

---

## Phần 5: Thực hành đối chiếu — Giải mã sự khác biệt giữa Server 1 và Server 2

Áp dụng toàn bộ kiến thức ở trên vào hai ảnh log thực tế, chúng ta có thể "đọc vị" chính xác cấu hình phần cứng, hệ điều hành và tình trạng sức khỏe của từng máy chủ.

### 5.1. Hình dung cấu trúc phân vùng của hai máy

```
 SERVER 1  (Ubuntu)                              SERVER 2  (CentOS)

 /  ───► một phân vùng duy nhất 97G              /          ───► 50G
         (hệ điều hành + dữ liệu chung một chỗ)  /home      ───► 145G
                                                 /root/home1 ───► centos_old-root 150G  (ổ cũ)
                                                 /root/home2 ───► centos_old-home 223G  (ổ cũ)
                                                 + Docker (devicemapper /dev/dm-7)
 + tailscale (Snap)
```

### 5.2. Bảng đối chiếu chi tiết

| Tiêu chí | Server 1 (Ubuntu) | Server 2 (CentOS) | Nguyên nhân kỹ thuật | 
| ----- | ----- | ----- | ----- | 
| **Hệ điều hành** | **Ubuntu** | **CentOS** | Thể hiện qua tên LVM (`ubuntu--vg` vs `centos-root`), trình quản lý thiết bị (`udev` vs `devtmpfs`) và đường dẫn mount Snap (`/snap/...` vs `/var/lib/snapd/snap/...`). | 
| **Dung lượng RAM vật lý** | $\approx 10\text{ GB}$ (`tmpfs` = 4.9G, `/run/user` = 1000M) | $\approx 40\text{ GB}$ (`tmpfs` = 20G, `/run/user` = 4.0G) | Linux tự động cấp dung lượng tối đa cho `tmpfs` bằng 50% RAM và `/run/user` bằng 10% RAM vật lý. | 
| **Cấu trúc phân vùng** | Gộp tất cả vào 1 phân vùng `/` duy nhất (97G). | Tách riêng `/` (50G) và `/home` (145G). | Quy chuẩn cài đặt mặc định khác nhau: Ubuntu Server thường gộp chung, còn CentOS tách riêng `/home` để dữ liệu người dùng không làm tràn ổ hệ điều hành. | 
| **Ổ đĩa cũ / Phụ** | Không có. | Có thêm `centos_old-root` (150G) tại `/root/home1` và `centos_old-home` (223G) tại `/root/home2`. | Server 2 được gắn thêm ổ cứng từ một hệ thống CentOS cũ để giữ lại hoặc di chuyển dữ liệu. | 
| **Dịch vụ chạy kèm** | Có `tailscale` (Snap). Không có Docker devicemapper. | Có **Docker** chạy driver `devicemapper` (`/dev/dm-7`). | Khác biệt về phần mềm và kiến trúc triển khai ứng dụng trên từng server. | 
| **Tình trạng dung lượng** | **Nguy hiểm:** `/` đã đầy **99%** (91G/97G, chỉ còn 1.1G). | **Cảnh báo nhẹ:** `/home` đã dùng **93%** (135G/145G), `/` vẫn trống nhiều (58%). | Server 1 đang có nguy cơ treo dịch vụ hoặc lỗi không thể ghi log nếu không dọn dẹp hoặc mở rộng ổ LVM ngay lập tức. | 

### 5.3. Nhìn nhanh tình trạng dung lượng

```
 SERVER 1   /      [███████████████████▉] 99%   91G / 97G, còn 1.1G   ⛔ NGUY HIỂM
                    → dọn dẹp hoặc mở rộng LV ngay (LVM cho phép mở rộng nóng)

 SERVER 2   /home  [██████████████████░░] 93%   135G / 145G           ⚠ Cảnh báo nhẹ
```

---

## Phần 6: Soi cây thiết bị khối với `lsblk -f` và giải mã `FSTYPE`

Ở Phần 4 và Phần 5, `df -h` giúp ta kiểm tra dung lượng của các hệ thống tệp **đang được mount**. Tuy nhiên, `df -h` không cho biết các ổ LVM nằm trên ổ cứng vật lý nào, hay trên máy còn những phân vùng chưa mount và phân vùng swap nào. Để nhìn toàn cảnh kiến trúc lưu trữ trên Server 2 theo đúng quan hệ cha – con, ta dùng lệnh `lsblk -f`.

### 6.1. Bản chất lệnh `lsblk -f`

* **`lsblk` (List Block Devices):** Truy vấn trực tiếp nhân Linux (qua `/sys/block`) để vẽ cây phân cấp của toàn bộ thiết bị khối — gồm ổ cứng vật lý, phân vùng, ổ đĩa logic LVM và ổ ảo `loop`. Khác với `df -h` chỉ hiển thị các phân vùng đang được mount, `lsblk` liệt kê **tất cả** thiết bị khối kể cả những phân vùng chưa mount hoặc không chứa hệ thống tệp thông thường (như `swap`, `LVM2_member`).
* **Cờ `-f` (`--fs`):** Hiển thị thêm thông tin về lớp hệ thống tệp trên từng thiết bị khối qua 5 cột:
  * **`NAME`:** Tên thiết bị và quan hệ cha – con theo cây (Ổ cứng vật lý → Phân vùng → Logical Volume).
  * **`FSTYPE`:** Định dạng dữ liệu (hoặc chữ ký quản lý lưu trữ) ghi trên thiết bị đó (`xfs`, `ext4`, `swap`, `squashfs`, `LVM2_member`...).
  * **`LABEL`:** Nhãn tên do người dùng tự đặt để dễ nhận diện (trong ảnh log đều để trống).
  * **`UUID` (Universally Unique Identifier):** Mã định danh duy nhất gắn cố định với từng phân vùng/hệ thống tệp. Linux dùng UUID trong `/etc/fstab` thay vì tên `sda`/`sdb` để tránh lỗi mount nhầm nếu thứ tự nhận ổ cứng thay đổi khi khởi động lại.
  * **`MOUNTPOINT`:** Thư mục đang gắn kết trên cây `/` (để trống nghĩa là chưa mount; hiển thị `[SWAP]` nếu đang kích hoạt làm bộ nhớ ảo).

### 6.2. Giải mã chi tiết các định dạng `FSTYPE`

Cột `FSTYPE` cho biết cách nhân Linux diễn giải và tổ chức dữ liệu bên dưới mỗi thiết bị khối. Không phải mọi giá trị trong `FSTYPE` đều là hệ thống tệp chứa thư mục/file thông thường — một số là vùng bộ nhớ ảo hoặc siêu dữ liệu để giao cho tầng quản lý khác (như LVM).

| `FSTYPE` | Bản chất & Vai trò | Khả năng mount | Đặc điểm kỹ thuật & Lưu ý vận hành |
| ----- | ----- | ----- | ----- |
| **`xfs`** | Hệ thống tệp ghi nhật ký (journaling) 64-bit hiệu năng cao; **mặc định trên CentOS 7+, RHEL, Rocky/AlmaLinux** (như Server 2). | Mount trực tiếp vào cây thư mục (`/`, `/home`, `/boot`). | Tối ưu cho file lớn, phân vùng dung lượng cao và đọc/ghi song song. Hỗ trợ **mở rộng nóng** (`xfs_growfs`) rất tốt cùng LVM nhưng **không thể thu nhỏ (shrink)** — muốn giảm dung lượng bắt buộc phải backup, tạo lại và khôi phục. Không giữ mặc định 5% cho `root` như `ext4`. |
| **`ext4`** | Hệ thống tệp ghi nhật ký phổ biến nhất trên Linux; **mặc định trên Ubuntu/Debian** (như Server 1). | Mount trực tiếp vào cây thư mục. | Ổn định, đa dụng, hỗ trợ cả **mở rộng lẫn thu nhỏ** (`resize2fs`, thu nhỏ khi offline). Mặc định giữ riêng $\approx 5\%$ dung lượng cho `root` để hệ thống không treo khi đĩa đầy (nên `Used + Avail < Size` trong `df -h`). |
| **`swap`** | Vùng **bộ nhớ ảo trên ổ cứng**, không có cấu trúc cây thư mục hay file người dùng. | Không mount vào thư mục; kích hoạt bằng `swapon` (hiện `[SWAP]`). | Khi RAM vật lý đầy, nhân Linux đẩy các trang nhớ ít dùng sang `swap` để tránh lỗi hết bộ nhớ (OOM Killer). Nếu cột `MOUNTPOINT` để trống, phân vùng swap đó hiện không được hệ điều hành sử dụng. |
| **`LVM2_member`** | **Siêu dữ liệu (metadata) của LVM2**, đánh dấu thiết bị là một **Physical Volume (PV)** thuộc tầng 3. | **Không mount trực tiếp** (cột `MOUNTPOINT` luôn trống). | Thiết bị được bàn giao cho LVM quản lý (`pvcreate`) để gộp vào Volume Group. Chính các Logical Volume (LV) cắt ra bên dưới nó mới được định dạng thành `xfs`, `ext4` hoặc `swap`. |
| **`squashfs`** | Hệ thống tệp **nén và chỉ đọc (read-only)**, tối ưu dung lượng lưu trữ và tính toàn vẹn gói. | Mount qua thiết bị ảo `/dev/loopX`. | Được **Snap** dùng để đóng gói ứng dụng (`snapd`, `core20`, `core24`, `certbot`) và phổ biến trong Live ISO. Vì không thể ghi thêm dữ liệu, `df -h` luôn báo `Use% = 100%`, `Avail = 0`. |
| **`vfat`** *(tham khảo thêm)* | Định dạng FAT32 chuẩn dùng cho phân vùng khởi động UEFI (`/boot/efi`). | Mount tại `/boot/efi`. | Firmware UEFI đọc trực tiếp được FAT32 mà không cần driver bổ sung — tương tự vai trò mở đường của `/boot` chuẩn ở Phần 2. |

> **Quy tắc đọc nhanh `FSTYPE`:** Thấy `xfs`/`ext4` là ổ chứa dữ liệu thật; thấy `LVM2_member` là nguyên liệu thô giao cho LVM (phải nhìn xuống các nhánh LV con bên dưới); thấy `swap` là vùng RAM ảo trên đĩa; thấy `squashfs` là gói nén chỉ đọc của Snap.

### 6.3. Phân tích chi tiết kết quả `lsblk -f` trên Server 2

[[FIG-LSBLK]]

[[FIG-SERVER2-MAP]]

Quan sát cây thiết bị khối ở Hình 2 và sơ đồ 4 tầng tương ứng ở Hình 3, toàn bộ hệ thống lưu trữ của Server 2 được chia thành 4 nhóm rõ rệt:

#### Nhóm 1: Thiết bị ảo mặc định của máy ảo (`fd0`, `sr0`)

* **`fd0`** (ổ đĩa mềm) và **`sr0`** (ổ đĩa quang CD/DVD): Không có `FSTYPE`, `UUID` hay `MOUNTPOINT` vì không có đĩa nào được nạp vào. Đây là thiết bị phần cứng ảo mặc định của môi trường ảo hóa (VMware/KVM).

#### Nhóm 2: Ổ cứng chính của hệ điều hành hiện tại (`sda`)

* **`sda1` (`xfs`, mount tại `/boot`):** Phân vùng vật lý chuẩn, tách riêng khỏi LVM để BIOS/UEFI đọc trực tiếp nhân Linux khi bật máy.
* **`sda2` (`LVM2_member`, không có `MOUNTPOINT`):** Được đánh dấu là Physical Volume (PV) của LVM nên không mount trực tiếp mà chia thành 3 Logical Volume (LV) con bên dưới:
  * **`centos-root` (`xfs`, `/`):** Phân vùng hệ điều hành hiện tại.
  * **`centos-swap` (`swap`, `[SWAP]`):** Phân vùng bộ nhớ ảo trên ổ cứng, đang được nhân Linux kích hoạt sử dụng.
  * **`centos-home` (`xfs`, `/home`):** Phân vùng lưu trữ dữ liệu chính.

#### Nhóm 3: Hai ổ cứng của hệ điều hành CentOS cũ (`sdb` và `sdc`)

* **`sdb1` (`xfs`, không có `MOUNTPOINT`):** Phân vùng `/boot` cũ. Không được mount vì máy chủ đang khởi động từ `sda1`.
* **`sdb2` (`LVM2_member`):** Physical Volume thứ nhất của Volume Group cũ (`centos_old`), chứa 3 LV:
  * **`centos_old-swap` (`swap`, không có `MOUNTPOINT`):** Phân vùng swap cũ. Vì cột `MOUNTPOINT` trống (không hiện `[SWAP]`), hệ điều hành hiện tại **không** sử dụng phân vùng này.
  * **`centos_old-home` (`xfs`, `/root/home2`)** và **`centos_old-root` (`xfs`, `/root/home1`)**: Hai LV dữ liệu cũ đang được mount tạm để giữ/di chuyển dữ liệu.
* **`sdc` (`LVM2_member`, không chia phân vùng con `sdc1`):** Toàn bộ ổ cứng vật lý `sdc` được nạp thẳng làm Physical Volume thứ hai cho cùng Volume Group `centos_old`.
* **Vì sao `centos_old-home` và `centos_old-root` xuất hiện lặp lại dưới cả `sdb2` và `sdc`?**
  * Quan sát cột `UUID`: Cả hai vị trí đều có chung UUID (`e2c0xxxx...` cho `centos_old-home` và `ad12xxxx...` cho `centos_old-root`).
  * Đây **không phải** dữ liệu bị nhân đôi. Vì Volume Group `centos_old` gộp chung cả `sdb2` và `sdc`, các khối dữ liệu 4MB của hai LV này nằm rải rác trên cả hai ổ vật lý. Lệnh `lsblk` hiển thị theo quan hệ phụ thuộc cha – con nên liệt kê LV đó dưới cả hai ổ cha.

#### Nhóm 4: Thiết bị khối ảo từ file (`loop0` – `loop11`)

Thiết bị `loop` cho phép nhân Linux coi một file thông thường trên ổ cứng như một ổ đĩa thật để mount vào cây thư mục. Trong kết quả có 2 loại:

* **Các gói ứng dụng Snap (`loop0`, `loop2`, `loop3`, `loop4`, `loop6`–`loop11`):** Có `FSTYPE` là `squashfs` (hệ thống tệp nén, chỉ đọc), mount vào `/var/lib/snapd/snap/...` (`snapd`, `core20`, `core24`, `certbot`).
* **Ổ đĩa ảo của Docker (`loop1` và `loop5`):**
  * Docker trên CentOS này đang chạy storage driver `devicemapper` ở chế độ `loop-lvm`. Cơ chế này tạo ra 2 file ảo gắn vào `loop1` (chứa dữ liệu) và `loop5` (chứa siêu dữ liệu).
  * Cả hai cùng gộp vào chung một pool (`docker-253:0-983836-pool`) để cấp ra một ổ đĩa ảo định dạng `xfs` (UUID `981axxxx...`, mount tại `/var/lib/docker/devicemapper/mnt/1d6...`) cho container đang chạy. Việc dòng `docker-253:0-...` lặp lại ở cả `loop1` và `loop5` có cùng bản chất phụ thuộc cha – con giống như trường hợp `sdb2` và `sdc` ở trên.

---

## Tóm tắt nhanh

* Linux chỉ có **một cây thư mục `/`**; mọi nguồn lưu trữ phải được **mount** vào một nhánh của cây.
* Dữ liệu đi qua **4 tầng**: Vật lý → Phân vùng → LVM (PV → VG → LV) → Mount.
* **`/boot` nằm ngoài LVM** (phân vùng chuẩn) để BIOS đọc được; phần còn lại nằm trong LVM để **mở rộng nóng, gộp ổ, snapshot**.
* LVM xé dữ liệu thành khối 4MB nên cần **Driver `device-mapper`** ghép lại khi khởi động.
* **`Filesystem`** là căn kho thật, **`Mounted on`** là cánh cửa dẫn vào kho.
* `df -h` hiển thị 4 nhóm đang mount: **ổ thật**, **RAM** (`tmpfs` ≈ 50% RAM, `/run/user` ≈ 10% RAM), **loop/Snap** (luôn 100%, bình thường), **Docker devicemapper**.
* `lsblk -f` soi toàn bộ cây thiết bị khối (kể cả phân vùng chưa mount và swap), làm rõ `FSTYPE` (`xfs`/`ext4` chứa dữ liệu, `LVM2_member` là PV cho LVM, `swap` là RAM ảo, `squashfs` là gói nén chỉ đọc) và lý giải vì sao một LV gộp nhiều ổ vật lý xuất hiện dưới nhiều ổ cha với cùng `UUID`.
* Đọc log: tên LVM, `udev`/`devtmpfs`, đường dẫn Snap cho biết **hệ điều hành**; kích thước `tmpfs` cho biết **RAM**; `Use%` cho biết **sức khỏe** ổ đĩa.
