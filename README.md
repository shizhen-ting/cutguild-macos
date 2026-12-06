# CutGuild 首剪

**macOS 上的无损批量粗剪工具。**  
不重新编码，只按关键帧切原片数据；一次导入整个文件夹，标记片段后批量导出。

[官网](https://cutguild.com/) · [下载 0.6.60](https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.6.60) · [安装说明](https://cutguild.com/download/install-guide.pdf) · [更新日志](https://cutguild.com/changelog.html)

![CutGuild 主界面](docs/assets/shot-main-cn-original.png)

## 是什么

CutGuild 首剪是一款面向 Mac 的视频无损粗剪工具，适合：

- 无人机、相机、手机拍摄的 MP4 / MOV 素材
- 需要先快速删掉废片，再进 Final Cut Pro / Premiere / Resolve 精剪
- 一次处理一整个文件夹，按片段批量导出
- 希望保留原画质、原码率、原拍摄时间的工作流

它不做的：

- 不做转码、调色、特效、字幕
- 不重新压缩画面
- 不替代 Final Cut Pro / DaVinci Resolve

## 最新更新 0.6.60

- 石墨主题免费开放，免费版可使用暖曜与石墨两套主题
- 免费版支持单条素材全部片段一键导出；多条素材批量导出仍需专业版
- 最小界面调整为 1120×694，预览卡精确 16:9
- 修复空状态布局、预览边框、播放条对齐和设置窗口尺寸
- 修复跳过缺失素材后免费单条素材导出被误拦

## 核心功能

### 无损剪切

按关键帧切割原片，导出不重新编码，画质和码率保持原样。

### 批量工作流

一次导入整个文件夹，按文件名排序，标记多段后统一导出。

### 时间轴粗剪

逐帧定位、入点/出点、拆分片段、撤销/重做，适合快速过一遍长素材。

### 保留拍摄时间

导出文件可保留原片拍摄日期，方便后续归档和素材管理。

### 本地处理

视频和项目文件留在本机；不上传素材，不依赖云端。

## 支持格式

```text
容器：MP4 / MOV / M4V / MTS / M2TS
视频：H.264 / HEVC（含 10bit）/ ProRes / MPEG-4 Part 2
音频：AAC / PCM
系统：macOS 14 及以上
架构：Apple 芯片 / Intel
```

不支持：

```text
MKV / AVI / WebM
AV1 / MPEG-2 / DV 等需要重新编码的格式
```

## 安装

### 1. 下载

从官网下载最稳妥：

```text
https://cutguild.com/download.html
```

或从 GitHub Release 下载：

```text
https://github.com/shizhen-ting/cutguild-macos/releases/tag/v0.6.60
```

文件：

```text
CutGuild-0.6.60.zip
SHA256: ff80938e2581c71220fd94cb91a7a70b9dbf11437872e427667d890f53443c16
```

### 2. 解压并拖进「应用程序」

双击 Zip 解压，把 `CutGuild.app` 拖进「应用程序」文件夹。

### 3. 第一次打开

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

更完整的图文步骤：

```text
https://cutguild.com/download/install-guide.pdf
```

## 免费版与授权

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

## 常见问题

### 导出会重新编码吗？

不会。只按关键帧切原片数据，画质和码率保持原样。

### 支持 MKV 或 AV1 吗？

当前不支持。App 只做无损直剪，不支持需要重新编码的格式。

### 第一次打开被 macOS 拦截怎么办？

右键 App → 打开 → 再点“打开”，或到“隐私与安全性”里选择“仍要打开”。

### 换电脑怎么办？

在 App 设置 → 授权 → 解除本机授权，或打开网页设备管理解绑旧设备；再到新 Mac 激活。

### 断网还能用吗？

离线租约 30 天。联网启动会自动续期。

更多帮助：

```text
https://cutguild.com/help.html
```

## English

**CutGuild** is a lossless batch rough-cutting tool for macOS. It cuts MP4/MOV footage on keyframes without re-encoding, supports batch import/export, and keeps original quality and capture dates.

- macOS 14+
- Apple silicon and Intel
- H.264 / HEVC / ProRes
- No MKV / AV1 / re-encoding
- Download: https://cutguild.com/download.html

## 链接

- 官网：https://cutguild.com/
- 下载：https://cutguild.com/download.html
- 帮助：https://cutguild.com/help.html
- 更新日志：https://cutguild.com/changelog.html
- GitHub Pages：https://shizhen-ting.github.io/cutguild-macos/
- GitHub Releases：https://github.com/shizhen-ting/cutguild-macos/releases

---

本仓库只存放公开安装包和介绍页面，不包含源码。源码仓库为私有。
