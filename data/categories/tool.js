/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：实用工具（分类 id：tool）
 * ══════════════════════════════════════════════════════════════
 *  【顺序】页面上的卡片顺序 = 下面数组从上到下的顺序。
 *          想调整顺序，把整段 { ... }, 剪切后粘到目标位置即可。
 *  【新增】复制任意一段 { ... }, 粘贴后改文字。每段之间用英文逗号隔开。
 *  【符号】引号、逗号、冒号一律用英文输入法的 " , :
 *
 *  【字段说明】
 *    title  条目标题（必填）
 *    url    跳转链接（必填；还没确定就留空 ""，页面显示“链接待填写”，不要编网址）
 *    desc   简介（必填，可以留空 ""；卡片最多显示两行）
 *    icon   图标（选填）：图标名（见 README 里的图标列表），
 *           或图片路径，如 "assets/img/icons/xx.png"；留空时用标题首字做字母徽标
 *    cover  封面图路径（选填），在详情面板和图片结果里显示
 *    tags   标签数组（选填），如 ["免费", "高清"]，参与站内搜索
 *    note   站点卡第三行的附加说明（选填）；不写时显示链接域名
 *  还可以自行添加字段（如 author: "某某"），详情面板会原样列出，页面不会出错。
 *
 *  【路径】图片等文件路径一律以 index.html 所在文件夹为起点填写。
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/tool.js
 */

SL_DATA.category("tool", [
  { title: "阿川工具库", url: "https://www.aiachuan.com/", desc: "一站式在线工具集合平台，解决各类日常需求", tags: ["200+实用工具", "无需安装软件", "支持工具收藏", "定期更新"] },
  { title: "格式转换站", url: "https://converterpro.net", desc: "专业的多格式文件转换平台，支持各类常见格式互转", tags: ["支持100+格式", "批量转换功能", "云端处理", "保持原始质量"] },
  { title: "iLovePDF", url: "https://www.ilovepdf.com/zh-cn", desc: "全面的PDF处理工具，包含转换、编辑、合并、分割等功能", tags: ["PDF编辑", "格式转换", "合并分割", "OCR识别"] },
  { title: "在线工具", url: "https://www.toolnb.com/", desc: "综合在线工具集合", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "Remove.bg", url: "https://www.remove.bg/zh", desc: "AI驱动的在线背景去除工具，一键去除图片背景", tags: ["AI智能识别", "快速去除背景", "支持多种格式", "在线使用无需下载"] },
  { title: "TinyPNG", url: "https://tinypng.com/", desc: "智能PNG和JPEG图片压缩工具，减少文件大小但不影响质量", tags: ["智能压缩", "保持画质", "批量处理", "API支持"] },
  { title: "Photopea", url: "https://www.photopea.com/", desc: "在线版的Photoshop替代工具，功能强大且免费", tags: ["类似PS界面", "支持PSD文件", "在线使用", "完全免费"] },
  { title: "资源帝", url: "https://www.ziyuandi.com/", desc: "综合资源分享平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "AConvert", url: "https://www.aconvert.com/", desc: "全面的在线文件转换工具，支持文档、图片、视频、音频等多种格式", tags: ["多格式支持", "在线转换", "批量处理", "免费使用"] },
  { title: "iLoveIMG", url: "https://www.iloveimg.com/zh", desc: "全套图片编辑工具，包括调整大小、裁剪、压缩、转换格式等", tags: ["多功能编辑", "批量处理", "在线使用", "免费基础功能"] },
  { title: "Convertio", url: "https://convertio.co/zh/", desc: "支持超过300种格式的文件转换工具，包括文档、图片、音频、视频等", tags: ["300+格式支持", "云端处理", "批量转换", "OCR功能"] },
  { title: "Bandizip", url: "https://www.bandisoft.com/bandizip/", desc: "轻量快速的文件压缩和解压缩软件，支持多种压缩格式", tags: ["快速压缩", "多种格式", "预览功能", "免费使用"] },
  { title: "火绒安全", url: "https://www.huorong.cn/", desc: "轻量高效的电脑安全防护软件，提供病毒防护和系统优化功能", tags: ["病毒防护", "系统优化", "轻量高效", "免费使用"] },
  { title: "GeekUninstaller", url: "https://www.geekuninstaller.com/", desc: "专业的软件卸载工具，彻底清理软件残留文件和注册表", tags: ["彻底卸载", "强制删除", "注册表清理", "便携版本"] },
  { title: "IrfanView", url: "https://www.irfanview.com/", desc: "快速小巧的图像查看和处理软件，支持多种图像格式", tags: ["快速查看", "格式支持", "基本编辑", "插件扩展"] },
  { title: "Everything", url: "https://www.voidtools.com/zh-cn/", desc: "极速文件搜索工具，几乎瞬间找到电脑上的任何文件", tags: ["极速搜索", "轻量高效", "实时索引", "高级过滤"] },
  { title: "Listary", url: "https://www.listary.com/", desc: "快速文件搜索和应用程序启动工具，提升工作效率", tags: ["快速启动", "文件搜索", "智能匹配", "自定义命令"] },
  { title: "CCleaner", url: "https://www.ccleaner.com/", desc: "专业的系统清理和优化工具，清理垃圾文件和注册表", tags: ["系统清理", "注册表修复", "程序卸载", "启动项管理"] },
  { title: "Advanced SystemCare", url: "https://www.iobit.com/en/advancedsystemcarefree.php", desc: "全面的系统优化工具，提供一键优化和清理功能", tags: ["一键优化", "系统清理", "隐私保护", "性能提升"] },
  { title: "Glary Utilities", url: "https://www.glarysoft.com/glary-utilities/", desc: "多功能的系统优化工具集合，包含多种实用功能", tags: ["系统优化", "文件恢复", "磁盘分析", "注册表修复"] },
  { title: "CrystalDiskInfo", url: "https://www.crystaldiskinfo.com/", desc: "硬盘健康状态检测工具，监控硬盘温度和SMART信息", tags: ["硬盘检测", "健康监控", "温度监控", "SMART信息"] },
  { title: "HDD Sentinel", url: "https://www.hdsentinel.com/", desc: "专业的硬盘监控和预测分析工具，预防硬盘故障", tags: ["硬盘监控", "故障预测", "性能测试", "温度控制"] },
  { title: "在线视频转换", url: "https://www.onlinevideoconverter.com/", desc: "在线视频转换工具，支持多种视频格式互转", tags: ["视频转换", "在线使用", "免费基础功能", "多格式支持"] },
  { title: "HandBrake", url: "https://www.handbrake.fr/", desc: "开源的视频转码工具，支持多种视频格式转换", tags: ["开源免费", "多格式支持", "批量处理", "高质量转码"] },
  { title: "Shutter Encoder", url: "https://www.shutterencoder.com/", desc: "多功能的视频和音频编码工具，支持多种格式和编辑功能", tags: ["视频编码", "音频处理", "格式转换", "简单编辑"] },
  { title: "SmallPDF", url: "https://smallpdf.com/", desc: "在线PDF处理工具，提供多种PDF编辑和转换功能", tags: ["PDF编辑", "格式转换", "合并分割", "OCR识别"] },
  { title: "PDF.io", url: "https://pdf.io/", desc: "在线PDF编辑和转换工具，功能全面且易于使用", tags: ["在线编辑", "格式转换", "合并分割", "OCR识别"] },
  { title: "Foxit PDF Editor", url: "https://www.foxitsoftware.com/pdf-editor/", desc: "专业的PDF编辑软件，提供强大的编辑和创建功能", tags: ["PDF编辑", "表单创建", "OCR识别", "批注功能"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "Tool.lu 在线工具箱", url: "https://tool.lu/", desc: "聚合时间戳、编码转换、正则测试等常用小工具，打开即用无需登录", tags: ["免登录", "工具全", "中文"] },
  { title: "菜鸟工具", url: "https://c.runoob.com/", desc: "菜鸟教程配套的在线工具箱，提供编译运行、格式转换等开发常用工具", tags: ["免登录", "开发向", "中文"] },
  { title: "站长工具", url: "https://tool.chinaz.com/", desc: "面向网站运营的检测平台，可查权重、收录、备案与服务器信息", tags: ["SEO", "检测", "中文"] },
  { title: "JSON 在线解析", url: "https://www.json.cn/", desc: "在线格式化与校验 JSON 数据，支持压缩、转义和树形查看", tags: ["免登录", "格式化", "开发"] },
  { title: "Regex101", url: "https://regex101.com/", desc: "在线调试正则表达式，实时高亮匹配并逐段解释语法含义", tags: ["正则", "调试", "英文"] },
  { title: "CyberChef", url: "https://gchq.github.io/CyberChef/", desc: "浏览器内完成编码解码、加密哈希与数据转换的可视化工具", tags: ["开源", "离线", "安全"] },
  { title: "Base64 编码解码", url: "https://www.base64encode.org/", desc: "在线把文本或文件转成 Base64，也可反向还原，适合接口调试", tags: ["免登录", "编码", "轻量"] },
  { title: "草料二维码", url: "https://cli.im/", desc: "生成和美化二维码，支持网址、文本、名片并统计扫码数据", tags: ["二维码", "免费", "中文"] },
  { title: "二维码生成器", url: "https://www.qr-code-generator.com/", desc: "制作带 Logo 和配色方案的二维码，可导出多种图片格式", tags: ["二维码", "设计", "英文"] },
  { title: "百度短网址", url: "https://dwz.cn/", desc: "把长链接压缩成简短地址，便于分享并查看访问次数", tags: ["短链", "统计", "免费"] },
  { title: "佐糖", url: "https://picwish.cn/", desc: "AI 一键抠图并支持证件照、去水印和画质修复等图片处理", tags: ["抠图", "AI", "中文"] },
  { title: "在线 PS", url: "https://www.uupoop.com/", desc: "网页版图片编辑工具，支持图层、滤镜和常见设计操作", tags: ["在线PS", "免安装", "中文"] },
  { title: "CloudConvert", url: "https://cloudconvert.com/", desc: "云端文件转换服务，覆盖办公文档、电子书和媒体格式", tags: ["格式转换", "高质量", "API"] },
  { title: "PDF24", url: "https://www.pdf24.org/", desc: "免费 PDF 工具箱，可合并拆分、压缩、OCR 和加密文档", tags: ["PDF", "免费", "离线版"] },
  { title: "draw.io", url: "https://www.drawio.com/", desc: "免费流程图与架构图工具，模板丰富且可保存到本地或网盘", tags: ["图表", "免费", "多平台"] },
  { title: "亿图图示", url: "https://www.edrawsoft.cn/", desc: "国产综合绘图软件，内置流程图、组织架构和思维导图模板", tags: ["绘图", "模板多", "中文"] },
  { title: "讯飞听见", url: "https://www.iflyrec.com/", desc: "把录音或视频转成文字，支持多语种转写与会议纪要整理", tags: ["转写", "语音", "AI"] },
  { title: "网易见外", url: "https://jianwai.netease.com/", desc: "网易出品的音视频转写翻译工具，可自动生成双语字幕", tags: ["字幕", "翻译", "免费额度"] },
  { title: "石墨文档", url: "https://shimo.im/", desc: "支持多人实时编辑的在线文档与表格，适合团队共同写作", tags: ["协作文档", "实时", "中文"] },
  { title: "金山文档", url: "https://www.kdocs.cn/", desc: "WPS 旗下在线文档，兼容 Office 格式并支持多人同时编辑", tags: ["协作文档", "兼容Office", "免费"] },
  { title: "幕布", url: "https://mubu.com/", desc: "用大纲笔记梳理思路，可一键把大纲转成思维导图", tags: ["大纲笔记", "思维导图", "中文"] },
  { title: "语雀", url: "https://www.yuque.com/", desc: "蚂蚁出品的知识库与文档协作平台，适合团队沉淀资料", tags: ["知识库", "文档", "中文"] },
  { title: "飞书", url: "https://www.feishu.cn/", desc: "字节跳动的一站式办公平台，整合文档、表格、会议与即时沟通", tags: ["办公协作", "文档", "免费"] },
  { title: "WPS Office", url: "https://www.wps.cn/", desc: "国产办公套件，兼容 Word、Excel、PPT 并提供云文档与 PDF 工具", tags: ["办公", "兼容Office", "中文"] },
  { title: "LibreOffice", url: "https://www.libreoffice.org/", desc: "免费开源办公套件，可处理文字、表格、演示和绘图文件", tags: ["开源", "办公", "免费"] },
  { title: "7-Zip", url: "https://www.7-zip.org/", desc: "免费开源压缩软件，支持 7z、ZIP、RAR 解压与高压缩比", tags: ["压缩", "开源", "免费"] },
  { title: "Snipaste", url: "https://www.snipaste.com/", desc: "截图后可直接贴图到屏幕上的工具，支持标注、取色和放大镜", tags: ["截图", "贴图", "免费"] },
  { title: "PotPlayer", url: "https://potplayer.daum.net/", desc: "功能强大的本地视频播放器，格式支持广且可自定义字幕与滤镜", tags: ["播放器", "格式全", "免费"] },
  { title: "VLC", url: "https://www.videolan.org/", desc: "跨平台开源播放器，几乎能播放所有音视频格式和流媒体", tags: ["播放器", "开源", "跨平台"] },
  { title: "OBS Studio", url: "https://obsproject.com/", desc: "开源录屏与直播推流软件，支持多场景切换和实时混音", tags: ["录屏", "直播", "开源"] },
  { title: "Audacity", url: "https://www.audacityteam.org/", desc: "免费开源音频编辑软件，可录音、降噪、剪辑和多轨混音", tags: ["音频", "剪辑", "开源"] },
  { title: "格式工厂", url: "https://www.pcfreetime.com/", desc: "国产全能格式转换软件，覆盖视频、音频、图片和文档", tags: ["格式转换", "国产", "免费"] },
  { title: "腾讯电脑管家", url: "https://guanjia.qq.com/", desc: "腾讯系统清理与安全工具，提供垃圾清理、杀毒和软件管理", tags: ["系统工具", "安全", "中文"] },
  { title: "Geek Uninstaller", url: "https://geekuninstaller.com/", desc: "彻底卸载软件并清理残留注册表项，单文件免安装运行", tags: ["卸载", "轻量", "免费"] },
  { title: "Dism++", url: "https://www.chuyu.me/", desc: "Windows 系统镜像与维护工具，可清理垃圾、备份系统和调整设置", tags: ["系统维护", "开源", "中文"] },
  { title: "微PE工具箱", url: "https://www.wepe.com.cn/", desc: "纯净无广告的 PE 维护盘，用于系统安装、分区和数据救援", tags: ["PE", "纯净", "维护"] },
  { title: "Ventoy", url: "https://www.ventoy.net/", desc: "把一个 U 盘做成多启动盘，直接拷贝 ISO 即可选择启动", tags: ["启动盘", "多系统", "开源"] },
  { title: "Rufus", url: "https://rufus.ie/", desc: "小巧的 U 盘启动盘制作工具，写镜像速度快且免安装", tags: ["启动盘", "轻量", "免费"] },
  { title: "balenaEtcher", url: "https://etcher.balena.io/", desc: "图形化镜像写入工具，把系统镜像安全烧录到 U 盘或 SD 卡", tags: ["烧录", "简单", "开源"] },
  { title: "FileZilla", url: "https://filezilla-project.org/", desc: "开源 FTP 客户端，支持 SFTP 与断点续传，适合网站文件管理", tags: ["FTP", "开源", "跨平台"] },
  { title: "WinSCP", url: "https://winscp.net/", desc: "Windows 下的 SFTP 与 SCP 客户端，可图形化管理远程文件", tags: ["SFTP", "传输", "免费"] },
  { title: "PuTTY", url: "https://www.putty.org/", desc: "经典的 SSH 与 Telnet 终端工具，体积小且免安装使用", tags: ["SSH", "轻量", "免费"] },
  { title: "MobaXterm", url: "https://mobaxterm.mobatek.net/", desc: "集成 SSH、SFTP 和 X 转发的终端工具，适合运维多主机管理", tags: ["终端", "运维", "多标签"] },
  { title: "向日葵远程控制", url: "https://sunlogin.oray.com/", desc: "国产远程桌面软件，可跨设备控制电脑并传输文件", tags: ["远程控制", "国产", "免费版"] },
  { title: "ToDesk", url: "https://www.todesk.com/", desc: "轻量远程控制工具，连接稳定，支持手机远程操作电脑", tags: ["远程控制", "轻量", "免费"] },
  { title: "AnyDesk", url: "https://anydesk.com/", desc: "低延迟远程桌面软件，画质流畅，适合跨网络协助与办公", tags: ["远程控制", "流畅", "跨平台"] },
  { title: "TeamViewer", url: "https://www.teamviewer.com/", desc: "老牌远程连接工具，支持远程控制、会议和文件传输", tags: ["远程控制", "稳定", "多平台"] },
  { title: "Excalidraw", url: "https://excalidraw.com/", desc: "手绘风格白板，适合快速画流程图、草图并多人协作", tags: ["白板", "手绘", "开源"] },
  { title: "ProcessOn", url: "https://www.processon.com/", desc: "在线绘制思维导图、流程图和 UML，支持团队协作编辑", tags: ["思维导图", "协作", "中文"] },
  { title: "即时设计", url: "https://js.design/", desc: "国产在线 UI 设计工具，支持多人实时协作与组件库管理", tags: ["UI设计", "协作", "免费"] },
  { title: "Figma", url: "https://www.figma.com/", desc: "主流在线界面设计与原型工具，团队协作和插件生态完善", tags: ["UI设计", "协作", "需代理"] },
  { title: "稿定设计", url: "https://www.gaoding.com/", desc: "在线做海报、电商图和短视频封面，海量中文模板可直接改", tags: ["设计", "模板", "中文"] },
  { title: "Canva 可画", url: "https://www.canva.cn/", desc: "面向非设计师的在线平面设计平台，模板覆盖海报、PPT 与社媒", tags: ["设计", "模板", "易上手"] },
  { title: "创客贴", url: "https://www.chuangkit.com/", desc: "中文在线设计工具，提供海报、公众号配图和印刷物料模板", tags: ["设计", "模板", "中文"] },
  { title: "腾讯文档", url: "https://docs.qq.com/", desc: "腾讯在线文档服务，可在网页和微信里协作编辑表格与幻灯片", tags: ["协作文档", "微信", "免费"] },
  { title: "Motrix", url: "https://motrix.app/", desc: "开源下载管理器，支持 HTTP、BT 和磁力链并带界面", tags: ["下载", "开源", "BT"] },
  { title: "qBittorrent", url: "https://www.qbittorrent.org/", desc: "开源 BT 客户端，无广告，支持磁力链接和种子下载", tags: ["BT下载", "开源", "无广告"] },
  { title: "PDFescape", url: "https://www.pdfescape.com/", desc: "在线 PDF 编辑与表单填写", tags: ["PDF", "编辑", "在线"] },
  { title: "Sejda", url: "https://www.sejda.com/", desc: "PDF 合并、拆分、压缩与转换", tags: ["PDF", "合并", "免费"] },
  { title: "PDF2Go", url: "https://www.pdf2go.com/", desc: "PDF 在线工具箱，支持 OCR", tags: ["PDF", "OCR", "在线"] },
  { title: "Diffchecker", url: "https://www.diffchecker.com/", desc: "文本与文件差异对比工具", tags: ["对比", "文本", "免费"] },
  { title: "Text Compare", url: "https://www.textcompare.org/", desc: "在线文本比对与高亮差异", tags: ["对比", "高亮", "免费"] },
  { title: "FreeConvert", url: "https://www.freeconvert.com/", desc: "视频、音频、文档格式转换", tags: ["转换", "多格式", "免费"] },
  { title: "Veed", url: "https://www.veed.io/", desc: "在线视频剪辑与字幕工具", tags: ["视频", "字幕", "在线"] },
  { title: "Clipchamp", url: "https://clipchamp.com/", desc: "微软在线视频编辑器", tags: ["视频", "微软", "免费"] },
  { title: "Kapwing", url: "https://www.kapwing.com/", desc: "在线视频剪辑与社媒素材制作", tags: ["视频", "社媒", "在线"] },
  { title: "Online OCR", url: "https://www.onlineocr.net/", desc: "图片转文字，支持多语言", tags: ["OCR", "多语言", "免费"] },
  { title: "WiseCleaner", url: "https://www.wisecleaner.com/", desc: "系统清理与优化工具集", tags: ["清理", "优化", "免费"] },
  { title: "AOMEI", url: "https://www.aomeitech.com/", desc: "磁盘分区与备份工具", tags: ["分区", "备份", "免费"] },
  { title: "办公导航", url: "https://www.bgrdh.com/", desc: "一站式办公资源导航，汇集文档、协作与效率工具", tags: ["办公", "导航", "免费"] },
  { title: "知客驿站", url: "https://www.zkcee.com/", desc: "综合资源链接导航，收录实用网站与工具", tags: ["导航", "实用", "免费"] },
  { title: "虫部落", url: "https://search.chongbuluo.com", desc: "聚合搜索入口，快速检索资源与网站", tags: ["搜索", "聚合", "免费"] },
  { title: "爱挖站", url: "https://www.aiwaz.com/", desc: "优质网站发现与收藏导航", tags: ["发现", "导航", "免费"] },
  { title: "喷火龙", url: "https://www.penhuol.com/", desc: "综合资源下载与分享平台", tags: ["下载", "综合", "免费"] },
  { title: "FMHY", url: "https://fmhy.net/", desc: "免费资源与工具大全，社区持续维护", tags: ["资源", "工具", "免费"] },
  { title: "nan2025", url: "https://www.nan2025.com/", desc: "综合资源库，多主题内容聚合", tags: ["综合", "资源", "免费"] }
]);
