# CutGuild 首剪 · CutGuild

**先整理，再创作。 / Organize first. Create next.**

**macOS 无损批量剪辑工具 / Lossless batch video trimming for macOS**  
不重新编码，帧级精确剪切原片数据；一次导入整个文件夹，标记片段后批量导出。无损只承诺画面和声音。  
Frame-accurate cuts without re-encoding, batch import/export, and original video and audio quality. The lossless promise covers video and audio only; timecode, subtitles and camera-private data are not guaranteed.

[官网 / Website](https://cutguild.com/) · [下载 0.7.11 / Download](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.11) · [更新日志 / Changelog](https://cutguild.com/changelog.html)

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

### 最新更新 0.7.11

#### 这一版你会得到

- 素材可以排序了：素材栏支持按名称、导入顺序、拍摄时间排序，并可切换升序/降序。排序作用于整个项目，列表和“导出全部”使用同一顺序。
- 整个项目统一，不再只是一批一批排：多次导入后保持当前排序；排序方式和方向会随项目保存，重新打开继续使用。
- 导入更顺手：拖入素材后的导入汇总不再挡住拖拽预览；连续导入时一次只显示一张汇总，关闭后再显示下一张。
- 导入进行中再次拖入会排队：当前批次结束后自动继续，不用重新拖；导出进行中仍会提示等导出结束。
- 界面更短、更统一：导入、搜索、导出位置和设置入口的用词更一致；英文排序标签更短，窄侧栏也不会把素材卡片撑出范围。
- 项目恢复更稳：项目加载中断、外接盘素材恢复或文件暂时读不到时，项目条目和排序信息会保留，不会在下次保存时静默丢失。
- 导入额度更准确：免费版只按最终成功导入的素材计算名额；损坏、重复或本机无法预览的文件不会再挤掉后面的有效素材。
- 清空和备份更可靠：清空素材列表或移除最后一条后，重新打开不会恢复已经清空的旧列表；设置里的“备份项目…”会保存当前项目的最新状态。
- 长时间使用更稳：查看长录音或反复切换大量素材时，内存占用更可控；完整时间轴缩略图和波形只保留最近使用的少量素材，较早看过的素材在重新打开时按需重建。

#### 需要你知道

- 旧项目保持原来的素材顺序，新项目默认按名称排序。升级不会打乱已有项目里的素材编排。
- 排序方式和方向随项目保存，不放在偏好设置里。改变排序会同时改变“导出全部”的顺序和输出文件名里的序号，请先确认顺序。
- 项目文件格式升级到 v2。旧版本打开新版保存的项目会提示只读，不能覆盖；新版仍可正常读取旧项目。
- “导入顺序”指素材加入项目的先后。同一批导入内部仍按文件名排序，不是 Finder 里勾选或拖入时的原始顺序。
- 清空当前素材列表后，本次会话保留当前排序方式；重新启动或全新的空项目回到“名称”。
- 导入按钮上不再显示 ⌘O 提示，但快捷键仍然可用。
- 英文界面的排序短标签使用 Added（导入顺序）和 Taken（拍摄时间）；中文界面仍是“导入顺序”和“拍摄时间”。拍摄时间读取不到时使用文件创建时间兜底，仍然没有的排最后。
- 切回较早查看的素材时，时间轴缩略图和波形会按需重新加载；素材封面和项目数据不受影响。
- 原计划在 0.7.9 和 0.7.10 中发布的内容已合并到本版，版本号从 0.7.8 直接到 0.7.11。
- 本版不新增视频格式、不引入转码，也不改变主题、价格、授权规则或隐私策略。
- 授权校验方式已更新：激活码、设备席位和离线租约时长规则不变；升级后不需要重新购买或更换激活码。

#### 需要帮忙？

- 更新后先打开一个旧项目、再导入一个新项目，确认素材顺序和“导出全部”的顺序符合预期。
- 如果某个项目的顺序和以前不一样，或在使用中发现问题，请在 App 里发送反馈，或直接写信到 hi@cutguild.com。谢谢。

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.11
```

主下载（DMG）：

```text
CutGuild-0.7.11.dmg
SHA256: 7562db05c25437703f573c1fe1fcbc4ab48d4e4d0c3f1e625305959861f1567c
```

备用 ZIP：

```text
CutGuild-0.7.11.zip
SHA256: 9322b1760deaaed1aa448b03975aab5a9d44bf2798aef8b0696b62726afa6371
```

#### 2. 打开 DMG 并拖进「应用程序」

双击打开 `CutGuild-0.7.11.dmg`，把 `CutGuild.app` 拖进「应用程序」文件夹。<br>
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

### Latest update 0.7.11

#### What you get

- Sort your clips: sort by Name, Added, or Taken, and switch between ascending and descending order. Sorting applies to the whole project, so the list and Export All use the same order.
- One consistent order across imports: sorting holds after multiple import batches; the sort mode and direction are saved with the project and restored when you reopen it.
- A smoother import flow: the import summary no longer gets stuck over the drag preview; when several imports finish, summaries appear one at a time.
- Dropping more clips while an import is running now queues them: they continue after the current batch, so you do not have to drag them again. Exporting still asks you to wait until the export finishes.
- Shorter, more consistent interface text: import, search, output location and Preferences use more consistent wording. English sort labels are shorter and no longer push the material card out in a narrow sidebar.
- Safer project recovery: if loading is interrupted, footage comes back from an external drive, or a file is temporarily unreadable, clip entries and sort information are kept instead of silently disappearing on the next save.
- More accurate import limits: the free plan counts only clips that actually import. Damaged, duplicate or unplayable files no longer use up space and block valid clips behind them.
- More reliable clearing and backup: after clearing the list, or removing the last clip, the old list will not come back when you reopen the app. Back Up Project in Preferences now saves the current project state.
- Steadier long sessions: memory use is more controlled when viewing long recordings or switching among many clips. Full timeline thumbnails and waveforms are kept only for the most recently used clips; older ones rebuild when you open them again.

#### Good to know

- Existing projects keep their current clip order; new projects default to Name. Upgrading does not rearrange existing projects.
- Sort mode and direction are saved with each project, not in Preferences. Changing the sort also changes Export All order and the sequence numbers in output names, so check the order first.
- Project files use format v2. Older app versions will open v2 projects read-only rather than overwriting them; the new version still opens older projects normally.
- "Import order" means the order clips were added to the project. Within one imported batch, files are still ordered by filename; this is not the order in which you selected or dragged them in Finder.
- Clearing the clip list keeps the current sort for this session; restarting the app or starting a brand-new empty project returns to Name.
- The import button no longer shows the ⌘O hint, but the shortcut still works.
- The English interface uses the short sort labels Added (import order) and Taken (capture time). If capture time is unavailable, file creation time is used; clips with neither are sorted last.
- Switching back to a clip viewed earlier rebuilds its timeline thumbnails and waveform on demand; its cover image and project data are unaffected.
- Everything planned for 0.7.9 and 0.7.10 is included here, so the version goes directly from 0.7.8 to 0.7.11.
- This release does not add new video formats, introduce transcoding, or change themes, pricing, licensing rules or privacy.
- Authorization verification has been updated. Activation codes, device seats and offline lease duration rules are unchanged; you do not need to buy again or replace your code after upgrading.

#### Need a hand?

- After updating, open an existing project and import a new one, then check that the clip order and Export All order match what you expect.
- If a project's order looks different from before, or if you run into any issue, send feedback in the app or email hi@cutguild.com. Thanks.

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
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.7.11
```

Primary DMG:

```text
CutGuild-0.7.11.dmg
SHA256: 7562db05c25437703f573c1fe1fcbc4ab48d4e4d0c3f1e625305959861f1567c
```

ZIP fallback:

```text
CutGuild-0.7.11.zip
SHA256: 9322b1760deaaed1aa448b03975aab5a9d44bf2798aef8b0696b62726afa6371
```

#### 2. Open the DMG and move to Applications

Open `CutGuild-0.7.11.dmg`, then drag `CutGuild.app` into the Applications folder.<br>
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
