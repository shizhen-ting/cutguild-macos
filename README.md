# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，只按关键帧切原片数据；一次导入整个文件夹，标记片段后批量导出。  
Cuts video on keyframes without re-encoding, supports batch import/export, and preserves original quality and capture dates.

[官网 / Website](https://cutguild.com/) · [下载 0.7.1 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.1) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.7.1

#### 这一版你会得到

- 更新更省心了。从这一版开始，你可以直接在 App 里检查更新、下载并安装后续版本。更新前会先确认更新包完整、可信，是否安装、什么时候重启由你决定；CutGuild 不会在后台悄悄更新，也不会擅自重启。
- 素材找不到时，定位更放心。CutGuild 现在只会使用和原素材信息一致的文件：文件名、文件大小、完整时长、清晰度和视频格式都要对得上，减少接错同名文件或损坏文件的机会。素材还在原来的位置时仍会自动找回；也可以选择原来的文件夹，连同子文件夹一起查找。
- 缺失素材可以一次处理多条。在素材列表里多选后右键，就能批量重新定位；导出前看到缺失提示，也能直接进入批量查找。找到多个相似文件时，CutGuild 不会自动替你选，避免接错。
- 更新前可以先看清楚。更新窗口会显示发布日期，并提供完整更新日志的链接，了解这次改了什么之后再决定。

#### 需要你知道

- 如果你现在用的是 0.7.0：这一版还需要先到官网下载并安装一次；装好之后，后续更新就能在 App 里完成。
- 为了尽量避免接错素材，这一版不再提供“仍然使用”这个跳过核对的入口。如果文件信息对不上，请重新定位到正确的那条素材。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.1
```

主下载（DMG）：

```text
CutGuild-0.7.1.dmg
SHA256: 5238b2014cbc96e1852137ac2551c0f4d1f21fc36641d2d62c0ae5e2dfee5992
```

备用 ZIP：

```text
CutGuild-0.7.1.zip
SHA256: 720e4407e26db88c7ed4a9452e37027079f2785fda5ad68cf32750910658e142
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.7.1.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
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

### Latest update 0.7.1

#### What you get

- Updates without a trip to the website. Starting with this version, you can check for, download, and install future updates right inside CutGuild. CutGuild checks the update for completeness and authenticity before installation, and you decide whether to install it and when to restart. CutGuild will not update silently or restart on its own.
- More confidence when reconnecting missing clips. CutGuild now uses only files that match the original clip: file name, file size, full duration, resolution, and video format details all need to line up. That makes it less likely that a same-named or damaged file gets picked by mistake. Clips in their original location are still found automatically; you can also choose the original folder and let CutGuild search its subfolders.
- Fix several missing clips at once. Select multiple missing clips and right-click to reconnect them in a batch. If the export warning reports missing media, you can jump straight into the batch search from there. When several similar files turn up, CutGuild will not guess for you.
- See what is changing before you update. The update window shows the release date and lets you open the full release notes.

#### Good to know

- If you are on 0.7.0: install 0.7.1 from the website once. After that, future updates can be handled inside the app.
- To help avoid linking the wrong file, this version no longer offers the "use anyway" option that skipped the check. If a file does not match, reconnect the clip to the correct one.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.1
```

Primary DMG:

```text
CutGuild-0.7.1.dmg
SHA256: 5238b2014cbc96e1852137ac2551c0f4d1f21fc36641d2d62c0ae5e2dfee5992
```

ZIP fallback:

```text
CutGuild-0.7.1.zip
SHA256: 720e4407e26db88c7ed4a9452e37027079f2785fda5ad68cf32750910658e142
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.7.1.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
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
