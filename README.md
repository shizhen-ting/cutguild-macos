# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，只按关键帧切原片数据；一次导入整个文件夹，标记片段后批量导出。  
Cuts video on keyframes without re-encoding, supports batch import/export, and preserves original quality and capture dates.

[官网 / Website](https://cutguild.com/) · [下载 0.7.2 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.2) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.7.2

#### 这一版你会得到

- 找回素材时，结果更清楚了。无论是选择一个文件、扫描一个文件夹，还是多选批量查找，找到后都会明确告诉你找到了几个、分别是哪些素材，不会再静悄悄地结束。
- 没有找到、找到多个相似文件，或者只找到一部分时，也会继续给出明确提示；如果所有素材都缺失，导出前的提示会直接建议你先找回素材，再继续导出。
- 素材回到原来的位置时，CutGuild 仍然会自动恢复，并保持安静，不打断你手头的事。

#### 需要你知道

- 已经在使用 0.7.1 的用户，可以直接在 App 里检查并安装这次更新。
- 还在使用 0.7.0 的用户，需要先到官网下载最新版安装一次；之后再使用 App 内更新。
- 这次更新不会改变已有项目、素材或导出设置。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.2
```

主下载（DMG）：

```text
CutGuild-0.7.2.dmg
SHA256: 44b14f6dca771baaa973d7e5f000e45600cec0ec0f2766d9c87a9b2c94dc32b2
```

备用 ZIP：

```text
CutGuild-0.7.2.zip
SHA256: b8d9dca1e4944489ae47848b6adcda9a9bc8b1cbe632ec0fa7be9134d5bbe2ad
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.7.2.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
使用 ZIP 备用包时，解压后把 `CutGuild.app` 拖进去即可。

#### 3. 第一次打开

本版本已使用 Developer ID 签名并通过 Apple 公证，正常双击即可打开，无需右键或修改安全设置。  
如果系统仍提示无法验证，请确认下载完整后重新下载 DMG；不要关闭 Gatekeeper。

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

本版本已签名并通过 Apple 公证，正常直接双击即可。若仍被拦截，请确认下载包完整并重新下载 DMG；不要关闭 Gatekeeper。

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

### Latest update 0.7.2

#### What you get

- Clearer results when you recover missing media. Whether you choose a file, scan a folder, or search several clips at once, CutGuild now tells you how many clips were found and which ones, instead of finishing so quietly.
- You'll still get clear guidance when nothing is found, when several similar files match, or when only some clips are recovered. If all clips are missing, the export prompt now recommends recovering them before exporting.
- When clips return to their original location, CutGuild still restores them automatically and quietly, so it won't interrupt what you're doing.

#### Good to know

- If you're on 0.7.1, you can check for and install this update inside the app.
- If you're on 0.7.0, download the latest version from the website once; after that, you'll be able to update inside the app.
- This update does not change your existing projects, media, or export settings.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.2
```

Primary DMG:

```text
CutGuild-0.7.2.dmg
SHA256: 44b14f6dca771baaa973d7e5f000e45600cec0ec0f2766d9c87a9b2c94dc32b2
```

ZIP fallback:

```text
CutGuild-0.7.2.zip
SHA256: b8d9dca1e4944489ae47848b6adcda9a9bc8b1cbe632ec0fa7be9134d5bbe2ad
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.7.2.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
For the ZIP fallback, unzip it and drag `CutGuild.app` into Applications.

#### 3. First launch

This version is signed with a Developer ID and notarized by Apple. A normal double-click opens it; no right-click or security-setting changes are needed.  
If macOS still flags the app, confirm the download is complete and download the DMG again; do not disable Gatekeeper.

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

This version is signed and notarized by Apple, so a normal double-click should open it. If it is still blocked, confirm the download is complete and download the DMG again; do not disable Gatekeeper.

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
