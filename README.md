# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，只按关键帧切原片数据；一次导入整个文件夹，标记片段后批量导出。  
Cuts video on keyframes without re-encoding, supports batch import/export, and preserves original quality and capture dates.

[官网 / Website](https://cutguild.com/) · [下载 0.6.99 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.6.99) · [中文安装说明 / Install Guide (ZH)](https://github.com/shizhen-ting/cutguild-macos/releases/download/v0.6.99/CutGuild-0.6.99-Install-Guide-zh.pdf) · [English Install Guide](https://github.com/shizhen-ting/cutguild-macos/releases/download/v0.6.99/CutGuild-0.6.99-Install-Guide-en.pdf) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

[中文](#中文) · [English](#english)

## 中文

![CutGuild 中文界面](docs/assets/shot-main-demo-1200.png)

### 是什么

CutGuild 首剪是一款面向 Mac 的视频无损剪辑工具，适合：

- 无人机、相机、手机拍摄的 MP4 / MOV 素材
- 需要先快速删掉废片，再进 Final Cut Pro / Premiere / Resolve 精剪
- 一次处理一整个文件夹，按片段批量导出
- 希望保留原画质、原码率、原拍摄时间的工作流

它不做的：

- 不做转码、调色、特效、字幕
- 不重新压缩画面
- 不替代 Final Cut Pro / DaVinci Resolve

### 最新更新 0.6.99

- 修复官网下载页 SHA256 与当前安装包不一致
- 修复免费版单条素材拆分多段后无法导出的问题
- 修复 Waffo 退款与发码并发时可能未吊销授权的问题
- 安装指南移除已取消的 7 天试用说明
- 后台日志脱敏；退款/停用授权在服务端只读；支付事件校验更严格
- 更新隐私、退款与 Waffo 披露，并补齐站点 SEO 元信息

### 核心功能

#### 无损剪切

按关键帧切割原片，导出不重新编码，画质和码率保持原样。

#### 批量工作流

一次导入整个文件夹，按文件名排序，标记多段后统一导出。

#### 时间轴剪辑

逐帧定位、入点/出点、拆分片段、撤销/重做，适合快速过一遍长素材。

#### 保留拍摄时间

导出文件可保留原片拍摄日期，方便后续归档和素材管理。

#### 本地处理

视频和项目文件留在本机；不上传素材，不依赖云端。

### 支持格式

```text
容器：MP4 / MOV / M4V / MTS / M2TS
视频：H.264 / HEVC（含 10bit）/ ProRes / AV1 / MPEG-4 Part 2
音频：AAC / PCM
系统：macOS 14 及以上
架构：Apple 芯片 / Intel
```

不支持：

```text
MKV / AVI / WebM
MPEG-2 / DV 等需要重新编码的格式
```

### 安装

#### 1. 下载

从官网下载最稳妥：

```text
https://cutguild.com/download.html
```

或从 GitHub Release 下载：

```text
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.6.99
```

文件：

```text
CutGuild-0.6.99.zip
SHA256: f97c9baf4981071eae6c63bb5a9bea2906319368fc3f3141bcd57cd78587ca78
```

#### 2. 解压并拖进「应用程序」

双击 Zip 解压，把 `CutGuild.app` 拖进「应用程序」文件夹。

#### 3. 第一次打开

如果 macOS 提示：

```text
无法验证开发者
```

这是未公证应用的默认拦截，不是文件损坏。

处理方式：

```text
右键点击 CutGuild → 打开 → 再点“打开”
```

或：

```text
系统设置 → 隐私与安全性 → 仍要打开
```

装好后系统会记住，以后直接双击即可。

更完整的图文步骤（Release 附件）：

```text
中文：https://github.com/shizhen-ting/cutguild-macos/releases/download/v0.6.99/CutGuild-0.6.99-Install-Guide-zh.pdf
英文：https://github.com/shizhen-ting/cutguild-macos/releases/download/v0.6.99/CutGuild-0.6.99-Install-Guide-en.pdf
```

### 免费版与授权

- 免费版可导入，单条素材的全部片段可一键导出，无水印
- 免费版素材栏最多 10 条
- 免费版可使用暖曜与石墨主题
- 买断版移除素材数量限制，支持多条素材批量导出
- 一个激活码同一时间绑定 1 台 Mac
- 换机可在 App 内或网页设备管理解绑
- 支持微信支付 / 支付宝

购买与授权：

```text
https://cutguild.com/buy.html
```

### 常见问题

#### 导出会重新编码吗？

不会。只按关键帧切原片数据，画质和码率保持原样。

#### 支持 MKV 或 AV1 吗？

AV1 在 MP4 / MOV / M4V 中支持无损直剪。MKV、AVI、WebM，以及需要重新编码的格式当前不支持。

#### 第一次打开被 macOS 拦截怎么办？

右键 App → 打开 → 再点“打开”，或到“隐私与安全性”里选择“仍要打开”。

#### 换电脑怎么办？

在 App 设置 → 授权 → 解除本机授权，或打开网页设备管理解绑旧设备；再到新 Mac 激活。

#### 断网还能用吗？

离线租约 30 天。联网启动会自动续期。

更多帮助：

```text
https://cutguild.com/help.html
```

### 链接

- 官网：https://cutguild.com/
- 下载：https://cutguild.com/download.html
- 帮助：https://cutguild.com/help.html
- 更新日志：https://cutguild.com/changelog.html
- GitHub Releases：https://github.com/shizhen-ting/cutguild-macos/releases

## English

![CutGuild interface (English)](docs/assets/shot-main-en-demo-1200.png)

### What it is

CutGuild is a lossless batch video trimming tool for macOS. It imports a whole folder, marks clips, and exports them on keyframes without re-encoding.

It is suitable for:

- MP4 / MOV footage from drones, cameras, and phones
- Removing bad takes before finishing in Final Cut Pro / Premiere / Resolve
- Processing a whole folder and exporting clips in batches
- Workflows that must keep the original quality, bitrate, and capture date

It does not:

- transcode, color grade, add effects, or create subtitles
- re-compress video
- replace Final Cut Pro / DaVinci Resolve

### Latest update 0.6.99

- Fixed the download-page SHA256 not matching the current installer
- Fixed free-plan export failing when one clip has multiple segments
- Fixed a race between Waffo refunds and license issuance that could leave a refunded license active
- Removed the discontinued 7-day trial copy from the install guides
- Redacted admin logs; refunded or revoked licenses are now read-only server-side; stricter payment event validation
- Updated privacy, refund and Waffo disclosures, and improved site SEO metadata

### Core features

#### Lossless trimming

Cuts on keyframes. Export does not re-encode; quality and bitrate stay the same.

#### Batch workflow

Import an entire folder, sort by filename, mark multiple clips, and export them together.

#### Timeline editing

Frame-accurate navigation, in/out points, splits, and undo/redo for quickly reviewing long footage.

#### Preserve capture dates

Exported files can keep the original capture date for later archiving and media management.

#### Local processing

Video and project files stay on your Mac. No uploads; no cloud dependency.

### Supported formats

```text
Containers: MP4 / MOV / M4V / MTS / M2TS
Video: H.264 / HEVC (including 10-bit) / ProRes / AV1 / MPEG-4 Part 2
Audio: AAC / PCM
OS: macOS 14+
Architecture: Apple silicon / Intel
```

Not supported:

```text
MKV / AVI / WebM
MPEG-2 / DV and other formats that require re-encoding
```

### Installation

#### 1. Download

Download from the official website:

```text
https://cutguild.com/download.html
```

Or from the GitHub Release:

```text
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.6.99
```

File:

```text
CutGuild-0.6.99.zip
SHA256: f97c9baf4981071eae6c63bb5a9bea2906319368fc3f3141bcd57cd78587ca78
```

#### 2. Unzip and move to Applications

Unzip the archive and drag `CutGuild.app` into the Applications folder.

#### 3. First launch

If macOS says:

```text
Cannot verify the developer
```

That is the default Gatekeeper block for an app without Developer ID notarization; it is not a damaged file.

Workaround:

```text
Right-click CutGuild → Open → Open again
```

Or:

```text
System Settings → Privacy & Security → Open Anyway
```

macOS remembers the choice after the first launch.

Illustrated guides (Release assets):

```text
Chinese: https://github.com/shizhen-ting/cutguild-macos/releases/download/v0.6.99/CutGuild-0.6.99-Install-Guide-zh.pdf
English: https://github.com/shizhen-ting/cutguild-macos/releases/download/v0.6.99/CutGuild-0.6.99-Install-Guide-en.pdf
```

### Free and paid

- Free: import and export, with one-click export of all segments from one source; no watermark
- Free: up to 10 sources
- Free: Warm Ember and Graphite themes
- Paid: removes the source limit and unlocks batch export from multiple sources
- One license code activates one Mac at a time
- Move to another Mac with in-app deactivation or the web device manager
- WeChat Pay and Alipay supported

Purchase and licenses:

```text
https://cutguild.com/buy.html
```

### FAQ

#### Does export re-encode video?

No. It cuts the original data on keyframes; quality and bitrate stay the same.

#### Are MKV or AV1 supported?

AV1 in MP4 / MOV / M4V is supported for lossless trimming. MKV, AVI, WebM, and formats that require re-encoding are not supported.

#### What if macOS blocks the first launch?

Right-click the app → Open → Open again, or use System Settings → Privacy & Security → Open Anyway.

#### How do I move to a new Mac?

Use App Settings → License → Deactivate this Mac, or release the old device in the web device manager, then activate on the new Mac.

#### Can I use it offline?

The offline lease is 30 days. Launching the app while online renews it automatically.

More help:

```text
https://cutguild.com/help.html
```

### Links

- Website: https://cutguild.com/
- Download: https://cutguild.com/download.html
- Help: https://cutguild.com/help.html
- Changelog: https://cutguild.com/changelog.html
- GitHub Releases: https://github.com/shizhen-ting/cutguild-macos/releases

---

本仓库只存放公开安装包和介绍页面，不包含源码。源码仓库为私有。  
This repository only hosts public installers and introduction pages; the source repository is private.
