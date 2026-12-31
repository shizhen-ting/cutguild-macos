# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，帧级精确剪切原片数据；一次导入整个文件夹，标记片段后批量导出。无损只承诺画面和声音。  
Frame-accurate cuts without re-encoding, batch import/export, and original video and audio quality. The lossless promise covers video and audio only; timecode, subtitles and camera-private data are not guaranteed.

[官网 / Website](https://cutguild.com/) · [下载 0.8.2 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.8.2) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.8.2

#### 这一版你会得到

- 右键和其他鼠标键点击时间轴、预览或空白区域时，也会结束文字编辑；搜索框不再一直占着输入焦点，快捷键更容易恢复。
- 关闭再打开偏好设置时，上一次的升级成功或设备提示会被清理，不会重复出现；授权状态不受影响。
- 快捷键路由新增行为级回归检查：关闭设置后方向键恢复可用，搜索框聚焦时方向键只移动文字光标。

#### 需要你知道

- 本版是快捷键体验的收尾修复，不新增功能，不改变导出、授权、项目格式，也不改变 Command+K / Command+E 现有的菜单行为。
- 右键或其他鼠标键在非文本区域结束编辑后，如果还要继续搜索，请重新点一下搜索框。
- 设置窗口重开只会清理临时提示，不会改变授权或设备绑定。
- 从 0.8.1 升级不需要重新激活。

#### 需要帮忙？

- 更新后，在搜索框输入文字，再右键点一下时间轴、预览或空白区域，然后试方向键或空格，确认快捷键恢复；再打开并关闭一次偏好设置，确认上一次的升级或设备提示没有残留。
- 如果仍有异常，请告诉我们使用的输入法（豆包、系统拼音或 ABC）和操作顺序，或直接写信到 hi@cutguild.com。谢谢。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.8.2
```

主下载（DMG）：

```text
CutGuild-0.8.2.dmg
SHA256: bf3bca2ec89cfbc811940eb7740e8b3e03929a8d2cea86c42cd15abcef25daa7
```

备用 ZIP：

```text
CutGuild-0.8.2.zip
SHA256: 6c61a805263857fac563414ba2accb79894d7c37f69c65e86704733dc08b5774
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.8.2.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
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

### Latest update 0.8.2

#### What you get

- Right-clicking or using another mouse button on the timeline, preview or empty areas now also ends text editing. Search no longer keeps input focus indefinitely, so shortcuts recover more reliably.
- When you close and reopen Preferences, the previous upgrade or device notice is cleared instead of showing again. Licensing is unaffected.
- Shortcut routing now has behavior-level regression checks: arrow shortcuts recover after closing Preferences, and while Search is focused the arrow keys move only the text cursor.

#### Good to know

- This release is a shortcut-experience cleanup. It adds no new features and does not change exporting, licensing, project format, or the current menu behavior of Command+K and Command+E.
- After a right-click or other mouse click ends editing outside a text field, click Search again if you want to keep typing.
- Reopening Preferences only clears temporary notices; it does not change licensing or device binding.
- Upgrading from 0.8.1 does not require reactivation.

#### Need a hand?

- After updating, type in Search, right-click the timeline, preview or an empty area, then try the arrow keys or Space and confirm shortcuts recover. Open and close Preferences once and confirm the previous upgrade or device notice did not remain.
- If anything still fails, tell us which input method you use (Doubao, macOS Pinyin or ABC) and the steps, or email hi@cutguild.com. Thanks.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.8.2
```

Primary DMG:

```text
CutGuild-0.8.2.dmg
SHA256: bf3bca2ec89cfbc811940eb7740e8b3e03929a8d2cea86c42cd15abcef25daa7
```

ZIP fallback:

```text
CutGuild-0.8.2.zip
SHA256: 6c61a805263857fac563414ba2accb79894d7c37f69c65e86704733dc08b5774
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.8.2.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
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
