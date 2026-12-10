/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：磁力资源（分类 id：magnet）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/magnet.js
 */

SL_DATA.category("magnet", [
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "磁力搜", url: "https://www.cilisou.cn/", desc: "磁力链接搜索引擎", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "磁力导航", url: "https://cili.xyz/", desc: "综合性磁力资源导航平台，汇集多种磁力资源站点", tags: ["资源站点聚合", "分类清晰明确", "每日更新维护", "便捷导航体验"] },
  { title: "磁力猫", url: "https://www.cilimao.so/", desc: "磁力链接搜索引擎，提供便捷的BT资源搜索和下载服务", tags: ["磁力搜索", "BT资源", "多种分类", "热门推荐"] },
  { title: "TorrentKitty", url: "https://www.torrentkitty.tv/", desc: "磁力链接转换器，支持多种格式", tags: ["种子转换", "多语言", "快速下载", "历史搜索"] },
  { title: "BTSOW", url: "https://bt.btsow.club/", desc: "综合磁力搜索引擎，提供全球资源检索", tags: ["全球资源", "快速搜索", "多语言支持", "热门排行"] },
  { title: "Torrentz2", url: "https://www.torrentz2.eu/", desc: "元搜索引擎，聚合多个站点结果", tags: ["聚合搜索", "去重结果", "快速响应", "匿名访问"] },
  { title: "BTDig", url: "https://www.btdig.com/", desc: "DHT磁力搜索引擎，提供全面资源检索", tags: ["DHT搜索", "无广告", "快速结果", "匿名"] },
  { title: "磁力熊", url: "https://www.cilibear.com/", desc: "聚合多引擎的磁力资源搜索平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "1337x", url: "https://www.1377x.to/", desc: "热门磁力下载站点，提供各类资源", tags: ["热门资源", "用户评论", "VIP下载", "安全验证"] },
  { title: "BTKitty", url: "https://www.btkitty.bid/", desc: "BT种子搜索，提供详细资源信息", tags: ["详细元数据", "文件列表", "磁力转换", "快速索引"] },
  { title: "磁力宝", url: "https://www.cilibao.org/", desc: "高效磁力搜索引擎，提供资源验证", tags: ["资源验证", "热度排序", "分类浏览", "移动优化"] },
  { title: "Torrentz2.is", url: "https://www.torrentz2.is/", desc: "综合种子搜索引擎，支持高级过滤", tags: ["高级搜索", "过滤选项", "多站点聚合", "匿名"] },
  { title: "1337x", url: "https://1337x.to/", desc: "老牌综合BT索引站，分类清晰、种子详情完整，适合查找影视剧合集与热门资源。", tags: ["分类细", "合集多", "需代理"] },
  { title: "YTS", url: "https://yts.mx/", desc: "专注高清电影小体积压缩版本的站点，片源整理规范，适合带宽有限的用户下载观看。", tags: ["小体积", "高清片源", "需代理"] },
  { title: "EZTV", url: "https://eztv.re/", desc: "专注欧美剧集的BT发布站，剧集更新及时并按剧名季集归档，追剧用户常用。", tags: ["剧集全", "更新快", "需代理"] },
  { title: "SolidTorrents", url: "https://solidtorrents.to/", desc: "界面简洁的种子搜索引擎，聚合多站索引并显示做种数与文件详情。", tags: ["界面简洁", "显示做种数", "需代理"] },
  { title: "BTDigg", url: "https://btdig.com/", desc: "基于DHT网络的磁力搜索引擎，无需依赖中心服务器即可检索全网BT资源。", tags: ["DHT索引", "无需登录", "需代理"] },
  { title: "Torrentz2", url: "https://torrentz2.eu/", desc: "多站聚合型种子元搜索引擎，一次输入关键词即可横向比较各站结果。", tags: ["多站聚合", "结果对比", "需代理"] },
  { title: "MagnetDL", url: "https://www.magnetdl.com/", desc: "专注磁力链接的搜索站，按影视、音乐与软件分类，并提供当日热门榜。", tags: ["磁力链接", "热门榜", "需代理"] },
  { title: "GloTorrents", url: "https://glodls.to/", desc: "老牌种子站，影视与软件资源较全，同时提供字幕与网盘分类入口。", tags: ["老牌站点", "字幕入口", "需代理"] },
  { title: "iDope", url: "https://idope.se/", desc: "轻量磁力搜索引擎，结果按做种数排序，适合快速找到可用资源。", tags: ["按做种排序", "轻量", "需代理"] },
  { title: "YourBittorrent", url: "https://yourbittorrent.com/", desc: "综合种子索引站，支持按分类与文件大小筛选，提供种子和磁力两种获取方式。", tags: ["综合索引", "大小筛选", "需代理"] },
  { title: "BitSearch", url: "https://bitsearch.to/", desc: "开源风格的BT搜索引擎，聚合DHT索引，界面简洁且支持按来源站点过滤。", tags: ["DHT聚合", "按站点过滤", "需代理"] },
  { title: "Nyaa", url: "https://nyaa.si/", desc: "知名动漫BT索引站，按番剧、字幕组与季度分类，动画资源更新非常及时。", tags: ["动漫专精", "字幕组分类", "需代理"] },
  { title: "AniDex", url: "https://anidex.info/", desc: "动漫向种子索引站，支持按字幕组、语言与分辨率筛选，适合追番用户。", tags: ["动漫资源", "多语言筛选", "需代理"] },
  { title: "Tokyo Toshokan", url: "https://www.tokyotosho.info/", desc: "日本老牌动漫与同人资源索引站，以列表形式汇总当日新发布的种子。", tags: ["老牌动漫", "每日列表", "需代理"] },
  { title: "AniRena", url: "https://www.anirena.com/", desc: "动漫资源BT索引，提供番剧、漫画与音乐分区，磁力和种子链接均可获取。", tags: ["动漫分区", "磁力种子", "需代理"] },
  { title: "Academic Torrents", url: "https://academictorrents.com/", desc: "面向科研数据集与论文的BT共享平台，用P2P方式分发大型学术资料。", tags: ["学术数据", "P2P分发", "免费"] },
  { title: "LinuxTracker", url: "https://linuxtracker.org/", desc: "Linux发行版ISO的种子索引站，适合通过BT方式快速下载系统镜像。", tags: ["系统镜像", "官方种子", "免费"] },
  { title: "RuTracker", url: "https://rutracker.org/", desc: "俄语区最大BT论坛，资源分类极细、合集完整，需注册且通常需要代理访问。", tags: ["资源海量", "需注册", "需代理"] },
  { title: "Rutor", url: "https://rutor.info/", desc: "俄语综合BT索引站，影视与软件资源丰富，提供磁力链接与评论。", tags: ["俄语资源", "磁力链接", "需代理"] },
  { title: "NNM-Club", url: "https://nnmclub.to/", desc: "俄语老牌资源论坛，以影视、音乐与软件合集为主，需注册后访问。", tags: ["合集完整", "需注册", "需代理"] },
  { title: "Kinozal", url: "https://kinozal.tv/", desc: "俄语影视向BT站，电影与剧集按年份和类型归档，资源质量较高。", tags: ["影视专精", "按年归档", "需代理"] },
  { title: "AIO Search", url: "https://www.aiosearch.com/", desc: "一站式种子元搜索，可同时检索数十个BT站点并汇总结果。", tags: ["多站聚合", "一站搜索", "需代理"] },
  { title: "TorrentFreak", url: "https://torrentfreak.com/", desc: "专注版权与BT生态的英文新闻站，报道站点动态、法律案件与技术趋势。", tags: ["行业新闻", "版权动态", "需代理"] },
  { title: "BitTorrent", url: "https://www.bittorrent.com/", desc: "BT协议官方公司站点，提供客户端下载与协议说明，是了解BT技术的入口。", tags: ["官方出品", "协议说明", "免费"] },
  { title: "µTorrent", url: "https://www.utorrent.com/", desc: "轻量BT客户端官网，占用资源少、支持磁力与远程控制，Windows用户常用。", tags: ["轻量", "磁力支持", "免费"] },
  { title: "qBittorrent", url: "https://www.qbittorrent.org/", desc: "开源免费BT客户端官网，无广告、内置搜索与网页管理界面，跨平台可用。", tags: ["开源免费", "无广告", "跨平台"] },
  { title: "Transmission", url: "https://transmissionbt.com/", desc: "macOS与Linux上常用的轻量开源BT客户端，界面极简、后台运行稳定。", tags: ["轻量", "开源", "界面极简"] },
  { title: "Deluge", url: "https://deluge-torrent.org/", desc: "开源跨平台BT客户端，支持插件扩展与守护进程模式，适合长期挂机。", tags: ["插件扩展", "守护进程", "开源"] },
  { title: "Vuze", url: "https://www.vuze.com/", desc: "老牌Java系BT客户端，内置搜索与视频播放，可订阅RSS自动下载。", tags: ["内置搜索", "订阅下载", "免费"] },
  { title: "Tixati", url: "https://www.tixati.com/", desc: "Windows平台BT客户端，提供详细的连接与分片信息，界面可深度定制。", tags: ["信息详细", "界面可定制", "免费"] },
  { title: "BitComet", url: "https://www.bitcomet.com/", desc: "国产老牌BT客户端，支持长效种子与HTTP下载，中文界面、功能全面。", tags: ["中文界面", "长效种子", "免费"] },
  { title: "BiglyBT", url: "https://www.biglybt.com/", desc: "开源BT客户端，支持种子标签管理、I2P匿名网络与内置搜索。", tags: ["开源", "标签管理", "匿名网络"] },
  { title: "FrostWire", url: "https://www.frostwire.com/", desc: "集成BT与磁力下载的客户端，同时支持视频搜索与播放，安装即用。", tags: ["BT与磁力", "自带播放", "免费"] },
  { title: "BitLord", url: "https://www.bitlord.com/", desc: "轻量BT客户端，内置搜索框可直接查找种子，适合新手使用。", tags: ["内置搜索", "上手简单", "免费"] },
  { title: "WebTorrent", url: "https://webtorrent.io/", desc: "基于浏览器的BT协议实现，可在网页里直接串流播放种子视频。", tags: ["浏览器运行", "在线串流", "开源"] },
  { title: "aria2", url: "https://aria2.github.io/", desc: "命令行多协议下载器，支持HTTP、FTP、BT与磁力，常被用作离线下载后端。", tags: ["多协议", "命令行", "开源"] },
  { title: "Motrix", url: "https://motrix.app/", desc: "开源跨平台下载工具，支持BT与磁力，界面美观，可配置代理与限速。", tags: ["界面美观", "BT磁力", "开源"] },
  { title: "Free Download Manager", url: "https://www.freedownloadmanager.org/", desc: "免费多线程下载器，支持BT、磁力与浏览器接管，界面清爽无广告。", tags: ["多线程", "无广告", "免费"] },
  { title: "Internet Download Manager", url: "https://www.internetdownloadmanager.com/", desc: "老牌多线程下载加速工具，支持浏览器集成与站点抓取，需付费授权。", tags: ["下载加速", "浏览器集成", "付费"] },
  { title: "JDownloader", url: "https://jdownloader.org/", desc: "开源下载管理器，擅长解析网盘链接与批量任务，可自动识别验证码。", tags: ["网盘解析", "批量任务", "开源"] },
  { title: "Neat Download Manager", url: "https://www.neatdownloadmanager.com/", desc: "免费轻量下载器，支持多线程分段与浏览器扩展，系统资源占用极低。", tags: ["轻量", "多线程", "免费"] },
  { title: "Persepolis Download Manager", url: "https://persepolisdm.github.io/", desc: "aria2的图形界面封装，跨平台免费，支持BT与下载队列管理。", tags: ["图形界面", "BT支持", "开源"] },
  { title: "4K Video Downloader", url: "https://www.4kdownload.com/", desc: "桌面视频下载工具，可批量保存高清视频与字幕，支持播放列表整批处理。", tags: ["高清视频", "批量下载", "免费增值"] },
  { title: "MediaHuman", url: "https://www.mediahuman.com/", desc: "提供YouTube下载器与音频转换工具，界面简洁、支持批量任务。", tags: ["音视频下载", "格式转换", "免费"] },
  { title: "youtube-dl", url: "https://ytdl-org.github.io/youtube-dl/", desc: "开源命令行视频下载工具官网，支持上千个站点，常作为其他工具的内核。", tags: ["支持站点多", "命令行", "开源"] },
  { title: "eMule", url: "https://www.emule-project.com/", desc: "eD2k电驴网络官方客户端，适合下载长期保源的老资源与稀有文件。", tags: ["电驴网络", "老资源多", "免费"] },
  { title: "aMule", url: "https://www.amule.org/", desc: "Linux等平台上的eD2k客户端，兼容电驴网络，开源且支持多种操作界面。", tags: ["跨平台", "电驴兼容", "开源"] },
  { title: "Soulseek", url: "https://www.slsknet.org/", desc: "老牌P2P音乐共享网络官网，以无损音乐与冷门专辑资源见长。", tags: ["音乐共享", "冷门资源", "免费"] },
  { title: "Nicotine+", url: "https://nicotine-plus.org/", desc: "Soulseek网络的现代开源客户端，界面清爽，支持搜索与批量下载。", tags: ["界面清爽", "批量下载", "开源"] },
  { title: "DC++", url: "https://dcplusplus.sourceforge.net/", desc: "Direct Connect网络的开源客户端，适合局域网与社群内共享大文件。", tags: ["直连网络", "大文件", "开源"] },
  { title: "RetroShare", url: "https://retroshare.cc/", desc: "去中心化加密P2P通信与文件共享工具，好友间直连、无需中心服务器。", tags: ["加密直连", "去中心化", "开源"] },
  { title: "I2P", url: "https://geti2p.net/", desc: "匿名网络项目官网，提供隐藏服务与P2P传输，常与BT客户端配合使用。", tags: ["匿名网络", "隐藏服务", "开源"] },
  { title: "Freenet", url: "https://freenetproject.org/", desc: "去中心化抗审查存储网络，内容分布式保存，适合匿名发布与获取文件。", tags: ["去中心化", "抗审查", "开源"] },
  { title: "Tribler", url: "https://www.tribler.org/", desc: "学术机构开发的匿名BT客户端，内置搜索且无需依赖中心索引站。", tags: ["匿名下载", "内置搜索", "开源"] },
  { title: "Syncthing", url: "https://syncthing.net/", desc: "开源点对点文件同步工具，设备间直连加密传输，是替代网盘的常用方案。", tags: ["P2P同步", "加密传输", "开源"] },
  { title: "Resilio Sync", url: "https://www.resilio.com/", desc: "基于P2P的文件夹同步工具，适合大文件多设备同步与团队共享。", tags: ["P2P同步", "大文件", "免费增值"] },
  { title: "IPFS", url: "https://ipfs.tech/", desc: "分布式内容寻址存储网络官网，可用于去中心化文件发布与获取。", tags: ["分布式存储", "内容寻址", "开源"] },
  { title: "Seedr", url: "https://www.seedr.cc/", desc: "把磁力链接转为云端在线播放与下载的网盘服务，免费额度有限。", tags: ["云端离线", "在线播放", "免费增值"] },
  { title: "put.io", url: "https://put.io/", desc: "云端BT下载与在线播放服务，付费使用，任务完成后可直接串流观看。", tags: ["云端BT", "在线串流", "付费"] },
  { title: "Offcloud", url: "https://offcloud.com/", desc: "支持磁力与网盘链接的云端离线下载服务，可转存并生成直链。", tags: ["云端离线", "直链生成", "付费"] },
  { title: "BitPort", url: "https://bitport.io/", desc: "云端种子下载服务，自动抓取磁力任务并提供在线预览与打包下载。", tags: ["云端抓取", "在线预览", "付费"] },
  { title: "Real-Debrid", url: "https://real-debrid.com/", desc: "付费高级链接解锁服务，可将网盘与磁力转为高速直链下载。", tags: ["高速直链", "多网盘", "付费"] },
  { title: "AllDebrid", url: "https://alldebrid.com/", desc: "类似的高级链接解锁服务，支持磁力与多家网盘的高速直链生成。", tags: ["链接解锁", "磁力支持", "付费"] },
  { title: "迅雷", url: "https://www.xunlei.com/", desc: "国内老牌下载工具官网，支持BT、磁力与专用链路加速，中文界面。", tags: ["中文界面", "链路加速", "免费增值"] },
  { title: "迅雷云盘", url: "https://pan.xunlei.com/", desc: "迅雷的云存储与离线下载服务，可把磁力任务转存到云端再取回。", tags: ["离线下载", "云端转存", "免费增值"] },
  { title: "115", url: "https://115.com/", desc: "老牌网盘服务，提供离线下载与长期存储，适合收藏大容量影视资源。", tags: ["离线下载", "大容量", "付费"] },
  { title: "PikPak", url: "https://mypikpak.com/", desc: "云端磁力下载与在线播放网盘，可在手机端直接保存BT资源。", tags: ["磁力云存", "在线播放", "免费增值"] },
  { title: "夸克网盘", url: "https://pan.quark.cn/", desc: "夸克浏览器的网盘服务，支持离线下载与在线播放，移动端体验顺畅。", tags: ["移动友好", "离线下载", "免费增值"] },
  { title: "123云盘", url: "https://www.123pan.com/", desc: "国内新兴网盘，免费空间较大且下载不限速为卖点，支持分享取链。", tags: ["空间大", "不限速", "免费"] },
  { title: "OpenTrackr", url: "https://opentrackr.org/", desc: "公共BT Tracker项目，为种子提供稳定的peer发现服务。", tags: ["公共Tracker", "免费", "多人共用"] },
  { title: "Torrent.eu.org", url: "https://torrent.eu.org/", desc: "公共Tracker服务入口，可把公开种子加入以提升peer连接数量。", tags: ["公共Tracker", "免费", "提升连接"] },
  { title: "rTorrent", url: "https://rakshasa.github.io/rtorrent/", desc: "高性能命令行BT客户端，适合在服务器或NAS上长期挂机做种。", tags: ["高性能", "命令行", "开源"] },
  { title: "海盗湾", url: "https://thepiratebay.org/", desc: "全球知名度最高的BT种子索引站之一，可按分类浏览或用关键词检索影视音乐与软件资源。", tags: ["全球最老牌", "资源量大", "需代理"] },
  { title: "LimeTorrents", url: "https://www.limetorrents.lol/", desc: "大型综合种子索引站，覆盖影音、软件与游戏多类资源，提供列表与磁力链接。", tags: ["综合索引", "磁力种子", "需代理"] },
  { title: "Torlock", url: "https://www.torlock.com/", desc: "以电影与剧集为主的种子索引站，页面轻量、广告较少，支持磁力与种子下载。", tags: ["页面轻量", "影视为主", "需代理"] },
  { title: "阿里云盘", url: "https://www.alipan.com/", desc: "阿里推出的网盘服务，上传下载速度较快，可保存与分享大文件。", tags: ["速度快", "大文件", "免费增值"] },
  { title: "百度网盘", url: "https://pan.baidu.com/", desc: "国内用户量最大的网盘，支持离线下载与分享链接，免费空间有限速。", tags: ["用户量大", "离线下载", "限速"] },
  { title: "天翼云盘", url: "https://cloud.189.cn/", desc: "中国电信推出的网盘，支持离线下载与家庭共享，国内访问稳定。", tags: ["国内稳定", "家庭共享", "免费增值"] },
  { title: "BT4G", url: "https://bt4g.org/", desc: "聚合型 BT 种子索引，支持按文件名与大小筛选", tags: ["免费", "聚合搜索", "免登录"] },
  { title: "Webtor", url: "https://webtor.io/", desc: "在浏览器里直接串流播放种子视频，无需先下载", tags: ["在线播放", "免安装", "免费"] }
]);
