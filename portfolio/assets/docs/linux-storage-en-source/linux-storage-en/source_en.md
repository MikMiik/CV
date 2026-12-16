# Linux Storage Architecture, LVM and Reading the `df -h` Command

## Overview Map

This document follows the journey of data, from the physical disk to reading `df -h` and inspecting the full block-device tree with `lsblk -f`:

```mermaid
flowchart LR
    P1["Part 1<br/>The 4 storage layers<br/>and the LVM mindset"] --> P2["Part 2<br/>The boot process<br/>(why a driver is needed)"]
    P2 --> P3["Part 3<br/>Filesystem<br/>vs Mounted on"]
    P3 --> P4["Part 4<br/>Reading df -h<br/>and the 4 filesystem groups"]
    P4 --> P5["Part 5<br/>Hands-on:<br/>Server 1 vs Server 2"]
    P5 --> P6["Part 6<br/>Inspecting block devices<br/>with lsblk -f & FSTYPE"]
```

---

## Part 1: The 4-Layer Storage Architecture and the LVM Mindset

### 1.1. How is Linux different from Windows?

Windows manages storage with independent drive letters (`C:\`, `D:\`, `E:\`). Linux organizes all storage into **one single directory tree** starting at the root `/`. Every drive you want to use must be "hung" on a branch of this tree.

```
        WINDOWS                              LINUX
  (many independent drives)             (one single tree)

   C:\   ← hard disk 1                  /                  ← the only root
   D:\   ← hard disk 2                  ├── boot           ← disk/partition A
   E:\   ← USB stick                    ├── home           ← disk/partition B
                                        └── mnt/usb        ← USB plugged in
```

### 1.2. Data passes through 4 layers

For data to travel from the physical disk to the user, it has to pass through 4 management layers:

```mermaid
flowchart TB
    T4["Layer 4: MOUNT POINT<br/>/ , /home , /boot , /root/home2"]
    T3["Layer 3: LOGICAL VOLUME (LVM)<br/>Logical Volume (LV) at /dev/mapper/...<br/>carved out of a Volume Group (VG)"]
    T2["Layer 2: PARTITION<br/>/dev/sda1 , /dev/sda2"]
    T1["Layer 1: HARDWARE<br/>HDD/SSD disk → /dev/sda , /dev/sdb"]
    T1 --> T2 --> T3 --> T4
```

1. **Hardware layer:** When a physical disk (HDD/SSD) is plugged in, the Linux kernel recognizes it as device files under `/dev/` (for example, `/dev/sda` is the first disk and `/dev/sdb` is the second).

2. **Partition layer:** The physical disk is divided into traditional partitions (for example, `/dev/sda1`, `/dev/sda2`).

3. **Logical volume layer (LVM - Logical Volume Manager):** Sits between physical partitions and the filesystem. LVM pools several physical partitions into one shared storage area called a **Volume Group (VG)**, and then carves that pool into logical disks called **Logical Volumes (LV)**, located at `/dev/mapper/`.

4. **Mount layer:** Every storage source (disk, LVM volume, virtual RAM disk, compressed file) must be attached (**mounted**) to a specific directory in the `/` tree so that the system and users can access it.

### 1.3. The full picture: from disk to directory

The diagram below puts all 4 layers together. Notice that there are **two branches**: `/boot` goes straight through a standard partition, while `/` and `/home` go through LVM.

```
(figure is inserted here)
```

### 1.4. Why "partition the physical disk, pool it into LVM, and then carve it up again"?

At first glance this process looks roundabout, but it solves two critical problems of system administration. There are two questions to answer:

| Question | Short answer |
| ----- | ----- |
| Why still create a physical partition before handing the disk to LVM? | To be **able to boot** and to **protect data** |
| Why not simply use physical partitions and skip LVM? | Physical partitions are **too rigid**; LVM is **flexible** |

#### a) Why a physical partition is still needed before LVM

* **Supporting the boot process:** The firmware on the motherboard (BIOS) is very simple: it cannot understand LVM's complex structure, and it has no mechanism to "claim" space directly on an empty disk `/dev/sda` to store boot files. If you don't set aside a standard physical partition (such as `/dev/sda1` or `/dev/sda2` for `/boot`) to build a clear "fence" boundary, LVM will treat the entire `/dev/sda` disk as its own resource and overwrite all the boot data. Setting aside a simple dedicated partition both protects the boot area from LVM and lets the BIOS easily find and read the data straight away at power-on.

  ```
  WITHOUT a dedicated partition               WITH a dedicated partition
  ```

* **Data safety:** Partitioning clearly marks which part of the disk is being used by LVM, preventing other operating systems or tools from mistaking the disk for an empty one and accidentally wiping all the data.

#### b) Why not use physical partitions directly and skip LVM

* Traditional physical partitions are very rigid and must be contiguous. If `/` (50GB) fills up while `/home` (150GB) still has plenty of room, or when you plug in a new disk, you cannot add capacity to `/` without backing up and re-partitioning the disk from scratch.

  ```
  RIGID PARTITIONS
  ```

* **LVM abstracts the hardware** by chopping physical partitions into 4MB blocks (*Physical Extents*) and pouring them into the shared VG "pool". From there you can do an **online resize** of disk capacity without shutting down the server, **combine several physical disks** into a single storage directory, and take an instant **snapshot** of the data for safe backups.

  ```
  EXTENTS BLOCK
  ```

> **Real-world & Windows comparison:** Physical partitions are like dividing a house with **fixed brick walls** (the basic `C:\`, `D:\` drives on Windows) — when space runs out, you have to knock the wall down and rebuild. LVM is like merging several plots of land under one shared land title (the VG) and then putting up **movable partition walls** (the LVs) — to enlarge a room, you just slide the wall. On Windows, the technology equivalent to LVM is **Storage Spaces** or **Dynamic Disk**.

| | Physical partitions | LVM |
| ----- | ----- | ----- |
| Analogy | Fixed brick walls | Movable walls on one shared land title |
| Resizing | Back up and re-partition from scratch | Online resize, no server shutdown |
| Multiple disks | One partition per disk, must be contiguous | Pooled into a single storage area |
| Snapshot | Not available | Instant data snapshot |
| Windows equivalent | Basic `C:\`, `D:\` drives | Storage Spaces / Dynamic Disk |

---

## Part 2: The Boot Process

A natural question arises: *If the entire operating system (the `/` directory) lives inside LVM, how can the computer read it right when it is powered on?*

The answer lies in the very standard `/boot` partition we set aside in Part 1. It is the "first step" that leads the computer into the world of LVM:

```mermaid
flowchart TD
    A["Power on"] --> B["BIOS/UEFI reads the standard partition directly<br/>/dev/sda1 (contains /boot)<br/>because the partition table simply says: from block A to block B"]
    B --> C["Loads the Linux kernel and the boot components<br/>(including the device-mapper driver)"]
    C --> D["The device-mapper driver scans the metadata<br/>and reads the Mapping Table"]
    D --> E["Reassembles the scattered 4MB pieces<br/>into a seamless virtual disk /dev/mapper/..."]
    E --> F["Mounts this LV on the root directory /"]
    F --> G["The operating system finishes booting"]
```

### Why does LVM absolutely need a driver?

At the physical level, a disk is just a linear sequence of data blocks (sectors/blocks). With a standard partition, the partition table simply says: *"Partition 1 runs from block $A$ to block $B$"* — BIOS/UEFI can read that immediately.

LVM, by contrast, is an abstract software layer. The data of an LV is chopped into 4MB pieces scattered across many locations, even spanning several disks. To read it, the system needs the **`device-mapper` driver** to scan the metadata, read the Mapping Table and stitch those scattered pieces back into a seamless virtual disk in real time.

```
STANDARD PARTITION BLOCK
```

> **Analogy:** A physical partition is like a book printed sequentially from page 1 to page 100 — anyone who opens it can read it. LVM is like a file whose pages have been torn apart and tucked into 3 different bags, along with a coded index sheet. Without a "translator" (the LVM driver), the computer sees only meaningless 0s and 1s.

---

## Part 3: The Real Difference Between `Filesystem` and `Mounted on`

Once the operating system has finished booting, the two most important concepts you need to grasp to manage data are `Filesystem` and `Mounted on`. They are two completely separate things:

```
   "Mounted on"                        "Filesystem"
   The way in                          What actually holds the data
   ┌────────────────┐   the OS        ┌─────────────────────────────┐
   │  /root/home2   │ ──────────────► │ /dev/mapper/centos_old-home │
   │  (directory)   │  redirects      │ (real LVM volume, 223G)     │
   └────────────────┘  automatically  └─────────────────────────────┘
     a door with a name plate            the real warehouse (100 m²)
```

* **`Filesystem` (What is holding the data?):** The actual storage source that holds the 0s and 1s (a disk partition, an LVM volume, a `tmpfs` RAM region, or a compressed file). If it has not been mounted, users cannot interact with it.

* **`Mounted on` (What is the way in?):** A directory in the Linux tree chosen as the **mount point**. Every read/write to this directory is automatically redirected by the operating system down to the corresponding `Filesystem`.

> **Analogy & Windows comparison:** The `Filesystem` is like **the real storage room** (an area of $100\text{ m}^2$), and `Mounted on` is the **door with a name plate** leading into it. On Windows, when you plug in a USB stick: the physical USB stick itself is the `Filesystem`, and the letter **`E:\`** that Windows assigns to it is the `Mounted on`.

| | Analogy | Windows (plugging in a USB) | Linux (example from Server 2) |
| ----- | ----- | ----- | ----- |
| `Filesystem` | The real warehouse | The physical USB stick | `/dev/mapper/centos_old-home` |
| `Mounted on` | A door with a name plate | The letter `E:\` | `/root/home2` |

**Real example from the Server 2 log:**

```
Filesystem                      Size  Used Avail Use% Mounted on
/dev/mapper/centos_old-home     223G  154G   69G  70% /root/home2
^^^^^^^^^^^^^^^^^^^^^^^^^^^                           ^^^^^^^^^^^
The real warehouse: data source                       The door: mount point
```

When you access `/root/home2` and copy a 10GB file into it, the data **does not consume space** on the `/` partition (50GB); it goes straight down to the `centos_old-home` partition (223GB). If you unmount it (`umount /root/home2`), the directory `/root/home2` becomes empty, but the 154GB of data remains intact in the `Filesystem` and can be mounted onto another directory at any time.

```
  WHILE MOUNTED                                AFTER  umount /root/home2

  You copy a 10GB file                         You open /root/home2
        │                                             │
        ▼                                             ▼
  /root/home2  ──►  centos_old-home (223G)      /root/home2  → empty
                    ├─ 154G of data                    (the door is still there, but leads nowhere)
                    └─ the "/" partition (50G)
                       loses NO space             centos_old-home (223G) → 154G still intact,
                                                  can be mounted on another directory any time
```

---

## Part 4: Reading `df -h` and the 4 Filesystem Groups in the Log

The **`df` (Disk Free)** command queries the operating system for the capacity of all currently mounted filesystems, and the **`-h` (Human-readable)** flag automatically converts sizes into easy-to-read units (K, M, G).

### 4.1. What each column in the output means

```
 Filesystem                    Size  Used Avail Use% Mounted on
 /dev/mapper/centos_old-home   223G  154G   69G  70% /root/home2
     │                           │     │     │    │       │
     │                           │     │     │    │       └─ Mount directory in the Linux tree
     │                           │     │     │    └───────── Percentage used
     │                           │     │     └────────────── Free space for ordinary users
     │                           │     └──────────────────── Space already used
     │                           └────────────────────────── Total allocated capacity
     └────────────────────────────────────────────────────── The actual storage source
```

* **`Filesystem`:** The actual storage source.

* **`Size`:** Total allocated capacity.

* **`Used`:** Space already used.

* **`Avail`:** Free space available to ordinary users. *(Note: with the `ext4` format, Linux reserves about* $\approx 5\%$ *of the capacity for the `root` account to prevent the system from crashing when the disk is full, so `Used + Avail` can be smaller than `Size`).*

  ```
  AVAIL BOX
  ```

* **`Use%`:** Percentage of capacity used.

* **`Mounted on`:** The mount directory in the Linux tree.

### 4.2. Overview of the 4 filesystem groups in the log

Every line of `df -h` belongs to one of the following 4 groups. Look at them by the "material" they are made of:

```mermaid
flowchart TB
    DF["Every line in df -h"]
    DF --> G1["Group 1<br/>Real storage disks<br/>(physical and LVM)"]
    DF --> G2["Group 2<br/>Running in RAM<br/>(tmpfs, devtmpfs, udev)"]
    DF --> G3["Group 3<br/>Virtual disks from compressed files<br/>(/dev/loopX)"]
    DF --> G4["Group 4<br/>Docker virtual disks<br/>(/dev/dm-7)"]
```

| Group | Commonly seen | Where the capacity comes from | Key point | Windows equivalent |
| ----- | ----- | ----- | ----- | ----- |
| **1. Real disks** | `/dev/sda1`, `/dev/mapper/...` | Hard disk | Holds the kernel, the OS and user data | `C:\`, `D:\` drives, EFI/System Reserved partition |
| **2. Running in RAM** | `tmpfs`, `devtmpfs`, `udev` | RAM | Extremely fast, data is lost at power-off | Device Manager (for `/dev` specifically) |
| **3. Virtual disks from compressed files** | `/dev/loopX` | SquashFS compressed file (Snap) | Read-only, always shows `100%` | Mounting an `.iso` file |
| **4. Docker virtual disks** | `/dev/dm-7` | `devicemapper` storage driver | Allocated to one specific container | (no direct equivalent) |

### 4.3. Details of each group

#### Group 1 — Real storage disks (physical & LVM)

* `/dev/sda1`, `/dev/sda2` mounted on `/boot`: Hold the operating system kernel and the bootloader (equivalent to the hidden EFI/System Reserved partition on Windows).

* `/dev/mapper/...` mounted on `/`: The LVM volume holding the operating system and the root directory tree (equivalent to the `C:\` drive).

* `/dev/mapper/centos-home` mounted on `/home`: A separate LVM volume for user data (equivalent to moving `C:\Users\` onto a `D:\` drive).

#### Group 2 — Filesystems running in RAM (`tmpfs`, `devtmpfs`, `udev`)

* They take no disk space and draw directly from **RAM** (extremely fast, data is lost when the machine is turned off). By default Linux caps these at **50% of total physical RAM**.

* `/dev` (`udev` or `devtmpfs`): Holds the files that represent connected hardware (equivalent to **Device Manager** on Windows).

* `/run`, `/run/lock`, `/dev/shm`: Hold temporary data of system processes and shared memory between applications.

* `/run/user/<UID>`: Temporary RAM space allocated separately for each user login session (by default **10% of total RAM**).

An illustration with a machine that has 40 GB of RAM (this is Server 2):

```
RAM BOX
```

#### Group 3 — Virtual disks from compressed files (`/dev/loopX`)

* The **Snap** package manager packs each application (`core20`, `core24`, `certbot`, `tailscale`) into a read-only compressed file (SquashFS) and mounts it through a virtual `loop` device — exactly like double-clicking to mount an **`.iso`** file on Windows.

* Because these are fixed, read-only compressed files, the usage always shows **`100%`** and `Avail = 0`. This is completely normal and does not mean the disk is full.

```
  Compressed app file (SquashFS, read-only)  ──►  virtual device /dev/loopX  ──►  directory /snap/<app-name>/...
  (like an .iso file on Windows)                                                  Use% = 100%, Avail = 0  ✓ normal
```

#### Group 4 — Docker virtual disks (`/dev/dm-7`)

* Mounted on `/var/lib/docker/devicemapper/mnt/...` (10G): A virtual storage volume created by Docker through the `devicemapper` storage driver and allocated exclusively to one running container.

---

## Part 5: Hands-on Comparison — Decoding the Differences Between Server 1 and Server 2

Applying everything above to the two real log screenshots, we can accurately "read" the hardware configuration, operating system and health of each server.

### 5.1. Picturing the partition layout of the two machines

```
 SERVER 1  (Ubuntu)                              SERVER 2  (CentOS)

 /  ───► one single partition, 97G               /          ───► 50G
         (OS + shared data in one place)         /home      ───► 145G
                                                 /root/home1 ───► centos_old-root 150G  (old disk)
                                                 /root/home2 ───► centos_old-home 223G  (old disk)
                                                 + Docker (devicemapper /dev/dm-7)
 + tailscale (Snap)
```

### 5.2. Detailed comparison table

| Criterion | Server 1 (Ubuntu) | Server 2 (CentOS) | Technical reason | 
| ----- | ----- | ----- | ----- | 
| **Operating system** | **Ubuntu** | **CentOS** | Shown by the LVM names (`ubuntu--vg` vs `centos-root`), the device manager (`udev` vs `devtmpfs`) and the Snap mount path (`/snap/...` vs `/var/lib/snapd/snap/...`). | 
| **Physical RAM** | $\approx 10\text{ GB}$ (`tmpfs` = 4.9G, `/run/user` = 1000M) | $\approx 40\text{ GB}$ (`tmpfs` = 20G, `/run/user` = 4.0G) | Linux automatically caps `tmpfs` at 50% of RAM and `/run/user` at 10% of physical RAM. | 
| **Partition layout** | Everything merged into a single `/` partition (97G). | `/` (50G) and `/home` (145G) are separate. | Different default install conventions: Ubuntu Server usually merges everything, while CentOS separates `/home` so user data does not overflow the OS volume. | 
| **Old / extra disks** | None. | Extra `centos_old-root` (150G) at `/root/home1` and `centos_old-home` (223G) at `/root/home2`. | Server 2 had disks from an old CentOS system attached to keep or migrate data. | 
| **Bundled services** | Has `tailscale` (Snap). No Docker devicemapper. | Has **Docker** running the `devicemapper` driver (`/dev/dm-7`). | Differences in software and in how applications are deployed on each server. | 
| **Capacity status** | **Dangerous:** `/` is **99%** full (91G/97G, only 1.1G left). | **Mild warning:** `/home` is **93%** used (135G/145G), `/` still has lots of room (58%). | Server 1 risks services hanging or failing to write logs unless it is cleaned up or the LVM volume is extended immediately. | 

### 5.3. Capacity status at a glance

```
 SERVER 1   /      [███████████████████▉] 99%   91G / 97G, 1.1G left   ⛔ DANGEROUS
                    → clean up or extend the LV right away (LVM allows online growth)

 SERVER 2   /home  [██████████████████░░] 93%   135G / 145G           ⚠ Mild warning
```

---

## Part 6: Inspecting the Block-Device Tree with `lsblk -f` and Decoding `FSTYPE`

In Parts 4 and 5, `df -h` showed us the capacity of every **currently mounted** filesystem. However, `df -h` cannot reveal which physical disks back an LVM volume, nor does it show unmounted partitions or swap spaces. To see the complete parent–child storage hierarchy on Server 2, we use `lsblk -f`.

### 6.1. What `lsblk -f` actually does

* **`lsblk` (List Block Devices):** Queries the Linux kernel directly (via `/sys/block`) to draw a hierarchical tree of all block devices — physical disks, partitions, LVM logical volumes and virtual `loop` devices. Unlike `df -h`, which only lists mounted filesystems, `lsblk` shows **every** block device, including unmounted partitions and devices that do not hold a regular filesystem (such as `swap` or `LVM2_member`).
* **The `-f` (`--fs`) flag:** Adds filesystem-layer metadata across 5 columns:
  * **`NAME`:** The device name and its parent–child tree relationship (Physical disk → Partition → Logical Volume).
  * **`FSTYPE`:** The on-disk format (or storage-management signature) written on the device (`xfs`, `ext4`, `swap`, `squashfs`, `LVM2_member`, etc.).
  * **`LABEL`:** A human-assigned label for easier identification (all blank in the screenshot).
  * **`UUID` (Universally Unique Identifier):** A unique identifier permanently bound to each partition or filesystem. Linux uses UUIDs in `/etc/fstab` instead of device names like `sda`/`sdb` to avoid mounting the wrong disk if hardware detection order changes on reboot.
  * **`MOUNTPOINT`:** The directory where the device is attached in the `/` tree (blank means unmounted; `[SWAP]` means active swap space).

### 6.2. Decoding `FSTYPE` formats in detail

The `FSTYPE` column tells you how the Linux kernel interprets and structures data on a block device. Not every value in `FSTYPE` is a regular directory-based filesystem — some represent virtual memory space or metadata headers handed over to another storage layer (such as LVM).

| `FSTYPE` | Nature & Role | Mountable? | Technical characteristics & Operational notes |
| ----- | ----- | ----- | ----- |
| **`xfs`** | High-performance 64-bit journaling filesystem; **default on CentOS 7+, RHEL, Rocky/AlmaLinux** (e.g., Server 2). | Mounts directly onto the directory tree (`/`, `/home`, `/boot`). | Excels at large files, huge volumes and parallel I/O. Supports **online growing** (`xfs_growfs`) cleanly with LVM, but **cannot be shrunk** — reducing an XFS volume requires backing up, recreating the filesystem and restoring. Does not reserve 5% for `root` by default like `ext4`. |
| **`ext4`** | Most widespread general-purpose Linux journaling filesystem; **default on Ubuntu/Debian** (e.g., Server 1). | Mounts directly onto the directory tree. | Mature and flexible: supports both **growing and shrinking** (`resize2fs`, offline for shrinking). Reserves $\approx 5\%$ of capacity for `root` by default so the OS stays responsive if the disk fills up (which is why `Used + Avail < Size` in `df -h`). |
| **`swap`** | Dedicated **virtual memory space on disk** — has no directory tree or user files. | Not mounted on a directory; activated via `swapon` (shown as `[SWAP]`). | When physical RAM fills up, the kernel moves inactive memory pages to `swap` to avoid Out-Of-Memory (OOM) crashes. If `MOUNTPOINT` is blank, that swap partition is currently inactive. |
| **`LVM2_member`** | **LVM2 metadata signature** marking a partition or whole disk as a **Physical Volume (PV)** in Layer 3. | **Never mounted directly** (`MOUNTPOINT` is always blank). | Indicates the device has been initialized for LVM (`pvcreate`) and added to a Volume Group. Actual filesystems (`xfs`, `ext4`, `swap`) live on the Logical Volumes (LVs) carved out underneath it. |
| **`squashfs`** | **Compressed, read-only** filesystem built to minimize disk footprint and preserve package integrity. | Mounted via virtual `/dev/loopX` devices. | Used by **Snap** packages (`snapd`, `core20`, `core24`, `certbot`) and Live ISOs. Because it is immutable and tightly packed, `df -h` always reports `Use% = 100%` and `Avail = 0`. |
| **`vfat`** *(for reference)* | Standard FAT32 format used for UEFI boot partitions (`/boot/efi`). | Mounted at `/boot/efi`. | UEFI firmware natively reads FAT32 without extra drivers — playing the same bootstrap role as the standard `/boot` partition described in Part 2. |

> **Quick rule for reading `FSTYPE`:** `xfs`/`ext4` holds real files; `LVM2_member` is raw storage handed to LVM (look at the child LVs beneath it); `swap` is virtual memory on disk; `squashfs` is a compressed read-only Snap image.

### 6.3. Decoding the real `lsblk -f` output on Server 2

[[FIG-LSBLK]]

[[FIG-SERVER2-MAP]]

Looking at the block-device tree in Figure 2 and its 4-layer diagram in Figure 3, Server 2's storage falls into 4 clear groups:

#### Group 1: Default virtual hardware of the VM (`fd0`, `sr0`)

* **`fd0`** (floppy drive) and **`sr0`** (CD/DVD optical drive): No `FSTYPE`, `UUID` or `MOUNTPOINT` because no media is inserted. These are default virtual devices provided by the hypervisor (VMware/KVM).

#### Group 2: Primary disk of the active operating system (`sda`)

* **`sda1` (`xfs`, mounted at `/boot`):** Standard physical partition kept outside LVM so BIOS/UEFI can read the Linux kernel directly at startup.
* **`sda2` (`LVM2_member`, no `MOUNTPOINT`):** Initialized as an LVM Physical Volume (PV), so it is never mounted directly; instead, it backs 3 child Logical Volumes (LVs):
  * **`centos-root` (`xfs`, `/`):** Active operating system root volume.
  * **`centos-swap` (`swap`, `[SWAP]`):** Virtual memory partition on disk, currently active and used by the kernel.
  * **`centos-home` (`xfs`, `/home`):** Main user-data storage volume.

#### Group 3: Two disks from an older CentOS installation (`sdb` and `sdc`)

* **`sdb1` (`xfs`, no `MOUNTPOINT`):** Old `/boot` partition. Left unmounted because the server boots from `sda1`.
* **`sdb2` (`LVM2_member`):** First Physical Volume of the old Volume Group (`centos_old`), containing 3 LVs:
  * **`centos_old-swap` (`swap`, no `MOUNTPOINT`):** Old swap partition. Because `MOUNTPOINT` is blank (does not show `[SWAP]`), the active OS is **not** using it.
  * **`centos_old-home` (`xfs`, `/root/home2`)** and **`centos_old-root` (`xfs`, `/root/home1`)**: Two old data LVs temporarily mounted for retention or migration.
* **`sdc` (`LVM2_member`, no child partition `sdc1`):** The entire physical disk `sdc` was added directly as the second Physical Volume of the same `centos_old` Volume Group.
* **Why do `centos_old-home` and `centos_old-root` appear twice — under both `sdb2` and `sdc`?**
  * Check the `UUID` column: both entries share the exact same UUID (`e2c0xxxx...` for `centos_old-home` and `ad12xxxx...` for `centos_old-root`).
  * The data is **not** duplicated. Because the `centos_old` Volume Group pools both `sdb2` and `sdc`, the 4MB extents of these two LVs are spread across both physical disks. `lsblk` renders parent–child dependencies, so it lists each spanning LV under every parent disk that holds its blocks.

#### Group 4: File-backed virtual block devices (`loop0` – `loop11`)

A `loop` device lets the Linux kernel treat an ordinary file on disk as a real block device so it can be mounted into the directory tree. Two kinds appear here:

* **Snap application packages (`loop0`, `loop2`, `loop3`, `loop4`, `loop6`–`loop11`):** Formatted as `squashfs` (compressed, read-only) and mounted under `/var/lib/snapd/snap/...` (`snapd`, `core20`, `core24`, `certbot`).
* **Docker virtual disks (`loop1` and `loop5`):**
  * Docker on this CentOS host runs the `devicemapper` storage driver in `loop-lvm` mode, creating two backing files attached to `loop1` (data) and `loop5` (metadata).
  * Both feed into a single thin pool (`docker-253:0-983836-pool`) that exposes an `xfs` virtual volume (UUID `981axxxx...`, mounted at `/var/lib/docker/devicemapper/mnt/1d6...`) for a running container. The `docker-253:0-...` entries appearing under both `loop1` and `loop5` reflect the same parent–child dependency seen with `sdb2` and `sdc` above.

---

## Quick Summary

* Linux has **one single directory tree `/`**; every storage source must be **mounted** onto a branch of the tree.
* Data passes through **4 layers**: Hardware → Partition → LVM (PV → VG → LV) → Mount.
* **`/boot` stays outside LVM** (a standard partition) so the BIOS can read it; everything else lives in LVM for **online growth, disk pooling and snapshots**.
* LVM chops data into 4MB blocks, so it needs the **`device-mapper` driver** to reassemble them at boot.
* **`Filesystem`** is the real warehouse; **`Mounted on`** is the door leading into it.
* `df -h` shows 4 mounted groups: **real disks**, **RAM** (`tmpfs` ≈ 50% of RAM, `/run/user` ≈ 10% of RAM), **loop/Snap** (always 100%, normal), **Docker devicemapper**.
* `lsblk -f` reveals the full block-device tree (including unmounted partitions and swap), exposes `FSTYPE` (`xfs`/`ext4` for data, `LVM2_member` for LVM PVs, `swap` for virtual memory, `squashfs` for read-only Snap packages), and explains why an LV spanning multiple disks appears under each parent disk with the same `UUID`.
* Reading a log: LVM names, `udev`/`devtmpfs` and Snap paths reveal the **operating system**; the `tmpfs` size reveals the **RAM**; `Use%` reveals the **health** of the disk.
