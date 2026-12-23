# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，帧级精确剪切原片数据；一次导入整个文件夹，标记片段后批量导出。无损只承诺画面和声音。  
Frame-accurate cuts without re-encoding, batch import/export, and original video and audio quality. The lossless promise covers video and audio only; timecode, subtitles and camera-private data are not guaranteed.

[官网 / Website](https://cutguild.com/) · [下载 0.7.3 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.3) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.7.3

#### 这一版你会得到

- 导出结果更如实：只有确认校验通过的导出才显示“无损”；无法完成校验时显示“未校验”，导出失败会明确显示“导出失败”，不再把未确认的结果说成无损。
- 无损只承诺画面和声音；时间码、字幕、相机私有数据等拍摄附加信息不保证保留，也不会只因为缺少这些辅助信息就把导出判成未校验。
- 反馈时可以选择附上精简诊断摘要：内容只包含版本、系统、日志要点和崩溃线索，不含素材、项目或文件名；发送前可以查看和取消，不会上传完整诊断文件。
- 遇到导出问题时，可以从最近导出直接写反馈，自动带入该次导出报告摘要（不含路径和文件名）；异常退出后重新打开，也会提供写反馈并附诊断的入口。
- 移除素材或清空列表前会先确认，原文件不受影响；“恢复默认设置”会同步更新检查开关；批量规则 / 等分 N 段入口已移除。
- 授权区找不到激活码时，现在直接打开邮件联系客服；官网订单查询只显示订单状态，不再显示激活码。

#### 需要你知道

- 已经在使用 0.7.1 或 0.7.2 的用户，可以直接在 App 里检查并安装；0.7.0 及更早版本需要先到官网下载最新版安装一次。
- 这次更新不会改变已有项目、素材或导出设置。
- 激活码仍会发送到购买邮箱；付款成功页的取码链接有效期为 7 天。

### 核心功能

#### 无损剪切

切点精确到帧，导出不重新编码，画面和声音保持原始编码数据。无损只承诺画面和声音；时间码、字幕、相机私有数据等拍摄附加信息不保证保留。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.3
```

主下载（DMG）：

```text
CutGuild-0.7.3.dmg
SHA256: 7ca10ffc08edf3e1b85d0ee4c742713913a6b6b45c184cce90d84a55dccdeb30
```

备用 ZIP：

```text
CutGuild-0.7.3.zip
SHA256: ae15c08a23e61d3d24a3ecc6b79351d975225e38a89b2dadd496dee18cdb3717
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.7.3.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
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

不会。切点可以落在任意一帧，导出时直接复用原片画面和声音数据，不重新编码；无损只承诺画面和声音。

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

CutGuild is a lossless batch video trimming tool for macOS. It imports a whole folder, marks segments, and exports with frame-accurate cuts without re-encoding.

It is suitable for:

- MP4 / MOV footage from drones, cameras, and phones
- Removing bad takes before finishing in Final Cut Pro / Premiere / Resolve
- Processing a whole folder and exporting clips in batches
- Workflows that must keep the original quality, bitrate, and capture date

It does not:

- transcode, color grade, add effects, or create subtitles
- re-compress video
- replace Final Cut Pro / DaVinci Resolve

### Latest update 0.7.3

#### What you get

- Export results are more honest: only exports with confirmed verification show as lossless. When verification cannot be completed, CutGuild shows unchecked; failed exports are clearly labelled as failed instead of being described as lossless.
- The lossless promise covers video and audio only. Timecode, subtitles, camera-private data and other capture metadata are not guaranteed to be preserved, and their absence alone will no longer make an export show as unchecked.
- Feedback can include a compact diagnostic summary containing only the app version, system, log highlights and crash clues, with no media, projects or file names. You can review or remove it before sending, and full diagnostic files are never uploaded.
- When an export has a problem, you can open feedback directly from the recent exports list with that export’s report summary attached (without paths or file names). After an abnormal exit, the next launch also offers a feedback entry with diagnostics.
- Removing media or clearing the list now asks for confirmation and never deletes the original files. Restoring default settings now updates the update-check setting too. The retired batch-rules / equal-split entry has been removed.
- If you cannot find your activation code, the license area now opens an email to support. The public order lookup only shows order status and no longer shows the activation code.

#### Good to know

- If you are on 0.7.1 or 0.7.2, you can check for and install this update inside the app. Users on 0.7.0 or earlier need to download the latest version from the website once.
- This update does not change your existing projects, media or export settings.
- Activation codes are still sent to the purchase email, and the pickup link on the payment success page remains valid for 7 days.

### Core features

#### Lossless trimming

Frame-accurate cuts. Export does not re-encode; video and audio keep their original encoded data. The lossless promise covers video and audio only; timecode, subtitles, camera-private data and other capture metadata are not guaranteed.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.3
```

Primary DMG:

```text
CutGuild-0.7.3.dmg
SHA256: 7ca10ffc08edf3e1b85d0ee4c742713913a6b6b45c184cce90d84a55dccdeb30
```

ZIP fallback:

```text
CutGuild-0.7.3.zip
SHA256: ae15c08a23e61d3d24a3ecc6b79351d975225e38a89b2dadd496dee18cdb3717
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.7.3.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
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

No. Cuts can land on any frame, and export reuses the original video and audio data without re-encoding. The lossless promise covers video and audio only.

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
