
### Bước 1: Tạo cặp SSH Key

- **Nơi chạy:** `[MÁY CÁ NHÂN]` 

```
ssh-keygen -t ed25519 -f $env:USERPROFILE\.ssh\id_ed25519_tenserver
```

- **Kết quả:

```
Generating public/private ed25519 key pair.
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in C:\Users\minh0\.ssh\id_ed25519_tenserver
Your public key has been saved in C:\Users\minh0\.ssh\id_ed25519_tenserver.pub
The key fingerprint is:
SHA256:xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx minh0@LAPTOP
```

### Bước 2: Lấy nội dung Public Key= (để chuẩn bị đưa lên server)=

- **Nơi chạy:** `[MÁY CÁ NHÂN]`
    
- **Lệnh:**

```
Get-Content $env:USERPROFILE\.ssh\id_ed25519_tenserver.pub
```

- **Kết quả:** Hiển thị **duy nhất 1 dòng** bắt đầu bằng `ssh-ed25519`:

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOUaDaLGEQUX0kChPUS7TEVcmfClEGWk7kxcOdZIBi1R minh0@LAPTOP
```

_(Copy toàn bộ dòng này)._
### Bước 3: Đưa Public Key lên Server và phân quyền chuẩn

- **Nơi chạy:** `[SERVER]`.
    
- **Lệnh:**
    

```
mkdir -p ~/.ssh
echo "DÁN_CHUỖI_PUBLIC_KEY_1_DÒNG_VÀO_ĐÂY" >> ~/.ssh/authorized_keys
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
ls -la ~/.ssh && wc -l ~/.ssh/authorized_keys
```

- **Kết quả:**
    
    - Quyền thư mục `.ssh` là `drwx------` (`700`), file `authorized_keys` là `-rw-------` (`600`), chủ sở hữu là đúng user đang dùng (không phải `root` nếu bạn đang cấu hình cho user thường).
        
    - Số dòng của `authorized_keys` tương ứng đúng số key đã thêm (mỗi key chỉ chiếm **1 dòng**, không bị ngắt xuống dòng):
        
```
drwx------ 2 nextu nextu 4096 Dec  9 23:45 .
drwxr-xr-x 6 nextu nextu 4096 Dec  9 23:40 ..
-rw------- 1 nextu nextu   99 Dec  9 23:45 authorized_keys
1 /home/nextu/.ssh/authorized_keys
```

_(Lưu ý: Nếu dùng user mới tạo bằng `useradd` chưa từng đặt mật khẩu, chạy thêm `sudo usermod -p '*' <tên_user>` để mở khóa trạng thái `!!` trong `/etc/shadow`, tránh bị OpenSSH bản mới từ chối đăng nhập)_.

### Bước 4: Lưu cấu hình kết nối nhanh (Alias)

- **Nơi chạy:** `[MÁY CÁ NHÂN]` (Windows PowerShell).
- **Lệnh thực hiện:** _(Thay các thông số IP, User, Port thực tế của server)_


```
Add-Content -Path $env:USERPROFILE\.ssh\config -Value "`nHost ten-server`n    HostName 210.245.95.13`n    User nextu`n    Port 22`n    IdentityFile ~/.ssh/id_ed25519_tenserver`n    IdentitiesOnly yes"
Get-Content $env:USERPROFILE\.ssh\config | Select-Object -Last 6
```

- **Kết quả:**

```
Host ten-server
    HostName 210.245.95.13
    User nextu
    Port 22
    IdentityFile ~/.ssh/id_ed25519_tenserver
    IdentitiesOnly yes
```

### Bước 5: Kiểm tra đăng nhập tự động bằng Key

- **Nơi chạy:** `[MÁY CÁ NHÂN]` 
- **Lệnh:**
    
```
ssh ten-server
```

- **Kết quả đúng phải ra:** Hệ thống vào thẳng dấu nhắc lệnh của server **mà không hỏi dòng `password:`** (lần đầu tiên kết nối sẽ hỏi `Are you sure you want to continue connecting (yes/no)?`, gõ `yes` rồi `Enter`):
    

```
Welcome to Ubuntu ...
```
### Bước 6: Tắt đăng nhập bằng mật khẩu để chống dò pass (Optional)

_(Chỉ thực hiện bước này sau khi Bước 5 đã đăng nhập bằng SSH Key thành công)._

- **Nơi chạy:** `[SERVER]` (Linux).
    
- **Lệnh thực hiện:**

```
sudo sed -i 's/^#*PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo sed -i 's/^#*PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config
sudo sshd -t && sudo systemctl restart ssh
```

- **Kết quả đúng phải ra:**
    - Lệnh `sudo sshd -t` không in ra lỗi gì (cấu hình hợp lệ) và dịch vụ SSH khởi động lại êm.
    - Khi thử kết nối từ một máy khác không có Private Key, hệ thống lập tức từ chối và báo:

```
server@ip: Permission denied (publickey).
```