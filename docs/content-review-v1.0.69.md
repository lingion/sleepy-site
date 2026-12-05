# 官网正文复核：Android v1.0.69

核对日期：2026年12月5日。范围包括首页功能介绍、安装说明、双语 FAQ、学校目录统计，以及相关维护文档。本记录依据已发布源码和发布说明做内容复核，不代表本轮进行了学校账号登录或手机真机验证。

人工正文使用固定的已发布源码作为依据：Android [v1.0.69](https://github.com/lingion/sleepy/releases/tag/v1.0.69)，提交 `eb4d699d43a7fc24c930e53614ddb3f440029b78`。该 Release 发布时间为 `2026-12-04T14:22:03Z`，按官网中文展示使用的北京时间是2026年12月5日。iOS 独立发布，源码基线仍为 [v1.0.64](https://github.com/lingion/sleepy-ios/releases/tag/v1.0.64)，提交 `aca60039609e992ef1561c17b6a148dc0e4215d6`（本轮未重新核对 iOS 源码，沿用上次记录）；iOS 商店分发信息于2026年11月25日核对：App Store 是当前唯一官方安装与更新渠道，TestFlight 入口已移除。源码基线日期不代表当前商店版本。

## 复核依据

下表链接固定到 Android 发布提交，避免未来 main 的开发状态改写本次结论。本次复核范围是 v1.0.65 → v1.0.69 期间的实质变化；未列出的内容延续 [v1.0.65 内容复核](content-review-v1.0.65.md)的结论。

| 内容 | 已确认的边界 | 固定源码依据 |
|---|---|---|
| 学校目录统计 | `schools.json` 快照共2890条（较 v1.0.65 时的4140条下降，口径因 v1.0.66 起的目录清理与精简变化）：已配置357条（supported 354 + grad_supported 3）、未验证2533条（unverified 2482 + grad_unverified 51）、待接入0条——`pending`/`grad_pending` 状态仍存在于 `JwSchoolInfo`，当前快照无条目使用该状态。v1.0.69 额外新增9所有教务入口的学校，均以未验证状态收录。 | [schools.json](https://github.com/lingion/sleepy/blob/eb4d699d43a7fc24c930e53614ddb3f440029b78/app/src/main/assets/schools.json)、[JwSchoolInfo.kt](https://github.com/lingion/sleepy/blob/eb4d699d43a7fc24c930e53614ddb3f440029b78/app/src/main/java/com/lingion/sleepy/data/jw/JwSchoolInfo.kt)、[v1.0.69 发布说明](https://github.com/lingion/sleepy/releases/tag/v1.0.69) |
| 桌面小组件 | 维持15个小组件入口（今日、双日、周列表、周视图、周网格五类，4×2 网格的竖向/横向为独立入口），计数未变化。v1.0.69 新增：横向三天形态锚定在"最近有课日"而非固定今日；"最近有课日"逻辑统一扩展到今日页（含平板分屏）、今日与双日小组件、周网格小组件（含横向/竖向4×2）与周列表小组件。 | [week_grid 相关渲染代码](https://github.com/lingion/sleepy/tree/eb4d699d43a7fc24c930e53614ddb3f440029b78/app/src/main/java/com/lingion/sleepy/widget)、[v1.0.69 发布说明](https://github.com/lingion/sleepy/releases/tag/v1.0.69) |
| Liquid Glass / Glasmio 顶栏 | v1.0.69 起，设置、关于、创建/编辑课表、添加/编辑课程、课程列表、作息表、小组件库与编辑、导出、每日议程、导入等二级页面，在 Liquid Glass 模式下静止时使用透明 Glasmio 顶栏，滚动后过渡为半透明柔化渐隐；设置页字号在该模式下跟随 Material Design 文字级别并随系统字号缩放。 | [v1.0.69 发布说明](https://github.com/lingion/sleepy/releases/tag/v1.0.69) |
| 课程组色 | main 分支（晚于 v1.0.69 release，尚未进入已发布版本）新增"恢复默认自动配色"：已设自定义组色的课程可一键恢复为自动配色，确认后清空草稿同组颜色，不保存退出则丢弃。本页暂不作为 v1.0.69 已发布功能描述，留待下一正式版复核。 | [AddCourseScreen.kt](https://github.com/lingion/sleepy/blob/main/app/src/main/java/com/lingion/sleepy/ui/screen/edit/AddCourseScreen.kt) |
| iOS 分发渠道 | App Store 是中国大陆区及其他地区唯一官方安装与更新渠道；TestFlight 邀请链接、专用图标、按钮及备用渠道文案已于2026年11月25日从官网移除（sleepy-site PR #63），与本次 Android 复核无关但同属本页分发信息范围，故在此延续记录。 | [sleepy-site PR #63](https://github.com/lingion/sleepy-site/commit/8515cf54475bb51a77070544a4a5cb548902699d) |

其余未在上表列出的内容（截图转换、WakeUp 迁移、完整备份与恢复、按日期切换作息、WebDAV、课表提醒等）延续 v1.0.65 复核结论，v1.0.66–v1.0.69 期间未发现与官网正文相悖的实质变化。

## 维护方式

`src/data/content-baseline.json` 记录首页人工正文的发布基线；FAQ 与指南保留自己的核对元数据。`src/data/product-release.json` 是自动更新的最新发布快照。更新版本号、APK 或学校目录时，不应顺带把未复核的人工内容标成"已核对新版"。

下一次刷新正文时，先对照新版本固定提交核查事实，再成对更新中英文、FAQ 生成数据和相关指南。iOS 安装入口统一指向 App Store，当前上架版本和系统要求以 Apple 商店页面为准。
