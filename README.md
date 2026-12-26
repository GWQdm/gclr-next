# GCLR Next

由 **GWQ 工作室**开发的 Minecraft 第三方启动器：Windows 安装程序、Linux（AppImage / deb / tar.gz）、Android APK 三端同源交付。

- 官网：<https://aka.doubaocdn.com/s/qvoXSIdUqf>
- 版本清单（启动器更新检查用）：<https://raw.githubusercontent.com/GWQdm/gclr-next/main/version.json>
- 源码清单：<https://raw.githubusercontent.com/GWQdm/gclr-next/main/source.json>
- GitHub Pages（仓库已备好站点文件，需在 Settings → Pages 选 main / root 开启）：<https://gwqdm.github.io/gclr-next/>

## 署名（历史信息完整保留，不得删除）

| 身份 | 名称 |
| --- | --- |
| 原作者（Plain Craft Launcher） | **龙腾猫跃** |
| 社区开发与维护 | **冷瞳猫眼** |
| 上游开发组 | PCL-Nex-Developer 开发组 |
| 本软件开发者 | GWQ 工作室 |

```
Copyright © 龙腾猫跃 2016. All Rights Reserved.
计算机软件著作权登记号：2020SR0875133
违法违规行为举报投诉邮箱：hexdragon@vip.qq.com
特别鸣谢：bangbang93（BMCLAPI）、MC百科、z0z0r4
非 MINECRAFT 官方产品。未经 MOJANG 或 MICROSOFT 批准，也不与 MOJANG 或 MICROSOFT 关联。
```

## 功能

- 原版全版本下载安装（Mojang 官方源 / BMCLAPI 镜像），含客户端 jar、运行库、资源文件、natives 解压
- Fabric 加载器一键安装（Forge / NeoForge 列入后续版本）
- 版本隔离、自动 Java 探测、离线账号、内存与分辨率设置
- 官网 `version.json` 版本比对：启动后立即检查 + 每 30 分钟，**版本一致静默、有新版本才提醒**
- 「关于 → 查看源代码」应用内多线程分段高速下载源码包并校验 SHA256
- 首次启动强制同意用户协议与免责声明，不同意直接退出

## 开发与构建

```bash
npm install                # 安装依赖（Electron 33）
npm start                  # 本地运行

bash scripts/build-win.sh  # Windows NSIS 安装程序（Linux 交叉构建，无需 wine）
bash scripts/build-linux.sh# AppImage / deb / tar.gz
bash scripts/build-apk.sh  # Android APK（aapt2 + javac + d8 + apksigner）
```

构建产物统一在 `dist/`：

```
GCLR-Next-Setup-1.0.0.exe
GCLR-Next-1.0.0-x86_64.AppImage
GCLR-Next-1.0.0-amd64.deb
GCLR-Next-1.0.0-x64.tar.gz
GCLR-Next-1.0.0.apk
GCLR-Next-source-1.0.0.zip
SHA256SUMS.txt
```

## 目录

```
electron/     主进程、预加载脚本、核心模块（安装/启动/更新/下载/解压）
renderer/     桌面端界面（原生 HTML/CSS/JS，无框架）
site/         GitHub Pages 官网（version.json / source.json 为部署时生成，不进源码包）
android/      Android WebView 外壳与移动端页面
build/        图标与 NSIS 安装脚本、协议文本
scripts/      三端构建脚本
docs/         AI 提示词、改进方案
```

## 更新发布流程（每次发版）

1. 改 `package.json` 的 `version`，重新跑三个构建脚本；
2. 把新产物传上去，更新 `site/version.json`（版本号、`releaseNotes`、`downloads`、`sha256`）；
3. 重新打源码包，更新 `site/source.json`（`url` / `size` / `sha256`）；
4. 提交并推送 `main`，客户端会在下一次检查时提示更新。

## 许可

Apache License 2.0（继承上游 PCL2-Nex 仓库许可）。二次分发必须保留原作者龙腾猫跃、社区冷瞳猫眼与 GWQ 工作室的署名信息，以及 `非 MINECRAFT 官方产品` 声明。
