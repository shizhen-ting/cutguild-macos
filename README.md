# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，帧级精确剪切原片数据；一次导入整个文件夹，标记片段后批量导出。无损只承诺画面和声音。  
Frame-accurate cuts without re-encoding, batch import/export, and original video and audio quality. The lossless promise covers video and audio only; timecode, subtitles and camera-private data are not guaranteed.

[官网 / Website](https://cutguild.com/) · [下载 0.7.8 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.8) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.7.8

#### 这一版你会得到

- 导出检查更可靠：合并片段和单段导出都按原素材核对，修复了合并文件被误报“建议检查”的问题；帧率会变化的素材也按实际时间检查，重新导入时帧率识别更稳定。
- 音频和画面检查更细：导出后会核对每条音轨是否存在、时长以及是否与画面的起点对应；10-bit、HDR、ProRes 等素材的检查也更准确。MTS 文件的音频检查同样更准确，减少把已有音轨误报成缺失。
- 高帧率素材继续有覆盖：100、119.88、239.76 fps 素材的分段和合并验证都已通过。
- 导入提示更安静、更清楚：全部成功不再弹窗；有文件没有导入时，只提示一次数量和原因。文件夹里的普通非视频附件不会反复弹窗；主动选错文件、文件夹里没有视频或不支持的视频格式仍会提示。同名文件自动编号不算失败，也不会弹窗。
- 导出报告更好读：会写清检查了什么以及音轨覆盖情况，并继续只保存在本机。

#### 需要你知道

- 0.7.8 是 0.7.7 之后的下一次公开版。
- 已有项目、素材、导出格式和无损判定规则不变，升级后可以接着原来的工作；本版没有新增格式支持或转码功能。
- 主题策略不变：暖曜、石墨免费，其余 4 套为专业版权益。
- 无损仍只承诺画面和声音；时间码、字幕与相机私有数据等辅助信息不在无损承诺内。
- 导出报告仍只保存在本机，不会自动上传。
- 已有 0.7.1–0.7.7 的用户可以直接在 App 内检查更新；0.7.0 及更早版本请先到官网下载最新版安装。

#### 需要帮忙？

- 更新后如果遇到任何问题，欢迎直接写信到 hi@cutguild.com，或在 App 里发送反馈；我们会尽快帮你处理。谢谢你的支持。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.8
```

主下载（DMG）：

```text
CutGuild-0.7.8.dmg
SHA256: 41b494303b0caa7cf6596322ba0fe727b025f9c7c4f55b26471e323ee91e3da9
```

备用 ZIP：

```text
CutGuild-0.7.8.zip
SHA256: 2d52a85bb87561aa1aa0964c8441856ecd08a3d3d2b81b4456a9cd37fc458580
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.7.8.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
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

### Latest update 0.7.8

#### What you get

- More reliable export checks: merged and single-segment exports now check against the original footage in the same way, fixing false “review suggested” warnings on merged files. Footage with a changing frame rate is checked by actual time, and frame-rate detection is more stable when you reimport.
- Closer audio and picture checks: after export, each audio track is checked for presence, duration and whether its start aligns with the picture. 10-bit, HDR and ProRes footage also get a more accurate check. MTS audio detection is more accurate too, reducing false missing-audio warnings.
- High-frame-rate coverage continues: 100, 119.88 and 239.76 fps clips passed split and merge checks.
- Quieter, clearer import messages: successful imports no longer show a popup. When something is not imported, you get one summary with counts and reasons. Ordinary non-video files in a folder no longer trigger repeated alerts; a file you explicitly pick, a folder with no video, or an unsupported video format still gets a warning. Files with the same name are automatically numbered and are not treated as failures or popups.
- Easier-to-read export reports: they now say what was checked and how audio was covered, and still stay on this Mac only.

#### Good to know

- 0.7.8 is the next public release after 0.7.7.
- Existing projects, media, export formats and lossless rules are unchanged — you can continue where you left off. No new format support or transcoding was added.
- Theme rules are unchanged: Ember and Graphite are free; the other four themes are included with the Pro edition.
- The lossless promise still covers video and audio only; timecode, subtitles, camera-private data and other auxiliary information remain outside it.
- Export reports still stay on this Mac and are never uploaded automatically.
- Users on 0.7.1–0.7.7 can check for and install this update inside the app; on 0.7.0 or earlier, download the latest installer from the website first.

#### Need a hand?

- If anything looks off after updating, write to hi@cutguild.com or send feedback from the app — we are here to help. Thank you for using CutGuild.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.8
```

Primary DMG:

```text
CutGuild-0.7.8.dmg
SHA256: 41b494303b0caa7cf6596322ba0fe727b025f9c7c4f55b26471e323ee91e3da9
```

ZIP fallback:

```text
CutGuild-0.7.8.zip
SHA256: 2d52a85bb87561aa1aa0964c8441856ecd08a3d3d2b81b4456a9cd37fc458580
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.7.8.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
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
