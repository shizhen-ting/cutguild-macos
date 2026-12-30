# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，帧级精确剪切原片数据；一次导入整个文件夹，标记片段后批量导出。无损只承诺画面和声音。  
Frame-accurate cuts without re-encoding, batch import/export, and original video and audio quality. The lossless promise covers video and audio only; timecode, subtitles and camera-private data are not guaranteed.

[官网 / Website](https://cutguild.com/) · [下载 0.8.0 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.8.0) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.8.0

#### 这一版你会得到

- 每条素材都可以有自己的导出位置和名称了（专业版）。没有单独设置的素材继续跟随全局导出设置；导出一条素材仍然免费、无损。
- 多条设置更省事：选中多条素材后，可以一次给它们设置位置或名称，不必逐条重复操作。所选素材里已有单独设置时，会先提醒你，确认后只覆盖勾选的项目。
- 设置更经得起误操作：单条和多条设置都先作为草稿编辑，取消不会改动项目；有未完成设置时退出会先提醒；关闭主窗口后再打开，正在编辑的设置和已单独设置的素材列表都会保留。
- 查找和管理更方便：右栏会显示有多少条素材使用了单独设置，可以进入列表逐条修改或统一恢复；最近用过的导出文件夹也会记住，方便下次直接选。
- 偏好设置更清爽：“支持的格式”移到了“数据”页，导出页和其他默认页面都能完整显示，不用滚动就能看完；展开“显示全部快捷键”时仍可滚动查看完整列表。
- 一些细节更稳：设置面板打开时，拖入的新素材不会绕过设置修改项目；英文界面里较长的标签和数值显示更完整。
- 授权状态变化也更清楚：以前保存的单条导出设置如果遇到专业版停用，会标成“已保存但未生效”，导出改走全局位置和名称，设置仍会保留；重新激活专业版后自动恢复。免费版可以打开列表查看和清除这些已保存设置，但不能修改。
- 悬浮提示统一：素材小圆钮、文件名、右栏下拉和其他说明都使用同一套主题玻璃；鼠标放到小圆钮上时只显示小圆钮自己的提示，不再和素材行提示同时出现。
- 单条设置圆钮更容易分辨：已设置并启用时使用更饱满的主题强调色；未设置的入口更轻、更透明；已保存但专业版停用的入口仍保留锁定标记。六套主题都使用各自的强调色。

#### 需要你知道

- 单条和多条导出设置是专业版功能。免费版继续使用统一的导出位置和名称；单条素材导出仍然免费，多条素材批量导出仍需要专业版。
- 项目文件格式升级到 v3。旧版本打开新版保存的项目会以只读方式打开，不能编辑或覆盖；新版仍可正常读取旧项目。
- 如果专业版到期或解除本机激活，已经设置的单条/多条导出位置和名称会保留在项目里，但会停用；重新激活后会恢复。
- 界面里显示命名规则时会用中点，例如“原名 · 序号”；实际导出的文件名仍用原来的连接方式，输出结果不变。
- “支持的格式”现在在“数据”页；“输出格式”和“最近导出位置”仍在“导出”页。
- 本版不新增支持的视频格式，不做转码，也不改变主题、价格、授权规则或隐私政策。
- 从 0.7.11 升级不需要重新购买或更换激活码。

#### 需要帮忙？

- 更新后，先用一条素材试试单独设置导出位置和名称，再用“导出全部”确认每条素材都到了各自的位置。
- 切换免费版和专业版后，可以检查原来的单独设置是否保留、重新激活后是否恢复。如果发现任何问题，请在 App 里发送反馈，或直接写信到 hi@cutguild.com。谢谢。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.8.0
```

主下载（DMG）：

```text
CutGuild-0.8.0.dmg
SHA256: 93ed37b2f4cfb442c545772410751bb84b36892d4e274aa852e44ea1b93b03aa
```

备用 ZIP：

```text
CutGuild-0.8.0.zip
SHA256: f21f20a0595cf332736fd1ed79452f0dfca1a5cd3a4edb3aecf79fd6c897d767
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.8.0.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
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

### Latest update 0.8.0

#### What you get

- You can now give each clip its own export location and name (Pro). Clips without their own settings keep using the global export settings; exporting a single clip remains free and lossless.
- Set up several clips at once: select a group and give them a location or name together instead of repeating the same change for each clip. If any selected clips already have their own settings, you are warned first and only the fields you tick are overwritten.
- Settings are safer to try: per-clip and multi-clip edits stay in drafts until you choose Done or Apply, so Cancel leaves the project untouched. If you quit with unfinished settings, you are asked first; closing the main window keeps the open settings and the list of clips with custom settings.
- Easier to find and manage: the inspector shows how many clips have their own settings, and you can open the list to edit one clip or reset all of them. Recently used export folders are remembered so you can pick them again.
- A cleaner Preferences window: Supported Formats now lives under Data, so Export and the other default pages fit without scrolling. Showing all shortcuts still expands into a longer, scrollable list.
- Smaller fixes: dropping files while a settings panel is open can no longer change the project, and long English labels and values in the inspector display more completely.
- License changes are clearer too: saved per-clip export settings are marked as saved but inactive when Pro stops, exports use the global location and name, and the settings are kept for reactivation. The free plan can open the list to view or clear those saved settings, but cannot edit them.
- Hover tooltips now use the same themed glass everywhere: the per-clip button, file names, right-panel menus and other hints. Hovering the per-clip button shows only its own hint instead of stacking with the row hint.
- Per-clip buttons are easier to tell apart: enabled settings use a fuller, more saturated theme accent, unset buttons are lighter and more transparent, and saved settings whose Pro license is inactive keep a lock marker. All six themes use their own accent color.

#### Good to know

- Per-clip and multi-clip export settings are a Pro feature. The free plan continues to use one global export location and name; single-clip export is still free, while batch export still requires Pro.
- Project files now use format v3. Older app versions open v3 projects read-only and cannot edit or overwrite them; the new version still opens older projects.
- If Pro expires or you deactivate this Mac, per-clip and multi-clip export locations and names already set in the project remain but are disabled. Activating Pro again restores them.
- Name summaries in the app use a dot, such as Originals · Sequence. Actual export file names still use the same separators as before, so output names do not change.
- Supported Formats is now on the Data page; Output Format and Recent Export Locations remain on the Export page.
- This release does not add new video formats, introduce transcoding, or change themes, pricing, licensing rules or privacy.
- Upgrading from 0.7.11 does not require a new purchase or activation code.

#### Need a hand?

- After updating, try setting a custom export location and name for one clip, then use Export All to confirm each clip lands where expected.
- After switching between the free and Pro versions, check that existing per-clip settings are kept and return after activation. If you run into any problem, send feedback in the app or email hi@cutguild.com. Thanks.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.8.0
```

Primary DMG:

```text
CutGuild-0.8.0.dmg
SHA256: 93ed37b2f4cfb442c545772410751bb84b36892d4e274aa852e44ea1b93b03aa
```

ZIP fallback:

```text
CutGuild-0.8.0.zip
SHA256: f21f20a0595cf332736fd1ed79452f0dfca1a5cd3a4edb3aecf79fd6c897d767
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.8.0.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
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
