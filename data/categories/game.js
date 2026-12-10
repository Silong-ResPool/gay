/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：游戏资源（分类 id：game）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/game.js
 */

SL_DATA.category("game", [
  { title: "兽人游戏库", url: "https://srk.games/", desc: "兽人游戏资源平台，提供多种类型的兽人游戏下载", tags: ["丰富的兽人游戏资源", "多种类型作品", "分类清晰明确", "持续更新维护"] },
  { title: "3DM游戏网", url: "https://www.3dmgame.com/", desc: "游戏资源下载与资讯站", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "在线小游戏", url: "https://poki.com/zh#utm_source=china", desc: "在线小游戏平台，提供多种类型的休闲小游戏", tags: ["丰富的小游戏资源", "无需下载安装", "分类清晰明确", "持续更新维护"] },
  { title: "Emu666", url: "https://www.emu666.com/", desc: "在线游戏资源平台，提供500多款各类在线小游戏", tags: ["500多款小游戏", "无需下载安装", "分类清晰明确", "持续更新维护"] },
  { title: "FurryGames", url: "https://www.furrygames.top/", desc: "Furry游戏资源平台", tags: ["Furry专区", "游戏下载", "评测", "社区"] },
  { title: "4399", url: "https://www.4399.com/", desc: "小游戏平台", tags: ["闪游", "多人", "排行", "分类"] },
  { title: "游民星空", url: "https://www.gamersky.com/", desc: "游戏资讯与资源平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "Y8", url: "https://www.y8.com/", desc: "在线游戏", tags: ["浏览器游戏", "多人", "成就", "视频"] },
  { title: "Miniclip", url: "https://www.miniclip.com/", desc: "小游戏合集", tags: ["经典游戏", "移动版", "挑战", "排行"] },
  { title: "Kongregate", url: "https://www.kongregate.com/", desc: "免费游戏", tags: ["开发者平台", "徽章", "聊天", "多人"] },
  { title: "ArmorGames", url: "https://www.armorgames.com/", desc: "在线游戏平台", tags: ["原创游戏", "社区", "评级", "保存进度"] },
  { title: "xgamefan", url: "https://xgamefan.com/classify/classify10011001.html", desc: "华语H游戏站", tags: ["华语", "粉丝", "分类", "下载"] },
  { title: "hgamefree", url: "https://hgamefree.info/", desc: "日本H游戏分享站", tags: ["日本", "免费H", "分享", "资讯"] },
  { title: "Y Press Games", url: "https://ypressgames.com/", desc: "Y Press Games - 新增资源", tags: ["新资源", "去重"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "Steam社区", url: "https://steamcommunity.com/", desc: "Steam的玩家社区板块，可讨论游戏、查看评测与交易市场物品。", tags: ["玩家社区", "游戏评测", "市场交易"] },
  { title: "Humble Bundle", url: "https://www.humblebundle.com/", desc: "以慈善捆绑包形式售卖游戏与电子书的平台，也可订阅月度游戏。", tags: ["捆绑包", "慈善分成", "订阅"] },
  { title: "WeGame", url: "https://www.wegame.com.cn/", desc: "腾讯旗下PC游戏平台，国服游戏发行与社区、直播、加速功能齐全。", tags: ["腾讯系", "国服发行", "中文"] },
  { title: "TapTap", url: "https://www.taptap.cn/", desc: "国内手游社区与分发平台，玩家评分相对真实，可预约测试与新游。", tags: ["手游社区", "真实评分", "预约测试"] },
  { title: "暴雪战网", url: "https://www.battle.net/", desc: "暴雪战网官网，暴雪旗下游戏下载、账号管理与赛事资讯入口。", tags: ["官方平台", "暴雪游戏", "赛事资讯"] },
  { title: "7k7k", url: "https://www.7k7k.com/", desc: "国内小游戏平台，动作、益智与双人小游戏分类齐全，免安装即玩。", tags: ["分类齐全", "双人游戏", "免安装"] },
  { title: "2144", url: "https://www.2144.cn/", desc: "国内小游戏聚合站，收录休闲与经典Flash游戏，页面简洁。", tags: ["休闲游戏", "经典flash", "中文"] },
  { title: "BlueStacks", url: "https://www.bluestacks.com/", desc: "安卓模拟器官网，可在PC上运行安卓游戏与应用，支持多开与键鼠映射。", tags: ["安卓模拟器", "PC运行", "免费"] },
  { title: "CrazyGames", url: "https://www.crazygames.com/", desc: "现代HTML5小游戏平台，无需安装即玩，同样支持手机浏览器。", tags: ["HTML5", "手机可玩", "免安装"] },
  { title: "Armor Games", url: "https://armorgames.com/", desc: "欧美独立网页游戏平台，策略与塔防类作品口碑较好。", tags: ["独立游戏", "策略塔防", "免费"] },
  { title: "IndieDB", url: "https://www.indiedb.com/", desc: "独立游戏数据库与新闻站，可按引擎与平台检索作品与开发者。", tags: ["独立游戏库", "按引擎检索", "新闻"] },
  { title: "游戏时光", url: "https://www.vgtime.com/", desc: "中文游戏媒体，提供评测、视频节目与游戏资料库。", tags: ["游戏评测", "视频节目", "资料库"] },
  { title: "ファミ通", url: "https://www.famitsu.com/", desc: "日本老牌游戏媒体，周刊评分与日本市场销量数据较为权威。", tags: ["日本市场", "评分权威", "销量数据"] },
  { title: "4Gamer", url: "https://www.4gamer.net/", desc: "日本游戏资讯站，报道新作、活动与开发者访谈。", tags: ["日本资讯", "新作报道", "访谈"] },
  { title: "Gematsu", url: "https://www.gematsu.com/", desc: "英文游戏新闻站，以日本游戏与厂商消息的快速报道著称。", tags: ["日系游戏", "报道快速", "英文"] },
  { title: "PCGamingWiki", url: "https://www.pcgamingwiki.com/", desc: "PC游戏技术问题百科，可查画面设置、存档位置与修复方案。", tags: ["技术百科", "修复方案", "免费"] },
  { title: "HowLongToBeat", url: "https://howlongtobeat.com/", desc: "查询游戏通关与全收集所需时长的数据库，规划时间很实用。", tags: ["时长查询", "通关数据", "免费"] },
  { title: "Epic游戏商城", url: "https://www.epicgames.com/", desc: "Epic游戏商城，每周免费送游戏，独占作品与虚幻引擎生态齐全。", tags: ["每周免费", "独占作品", "虚幻引擎"] },
  { title: "GOG", url: "https://www.gog.com/", desc: "主打无DRM正版PC游戏商店，老游戏修复版与经典合集是其特色。", tags: ["无DRM", "老游戏修复", "正版"] },
  { title: "EA", url: "https://www.ea.com/", desc: "美国艺电官网，EA App下载与旗下体育、射击等系列游戏资讯。", tags: ["官方平台", "体育系列", "订阅服务"] },
  { title: "Ubisoft", url: "https://www.ubisoft.com/", desc: "育碧官网，提供Ubisoft Connect客户端与刺客信条等系列作品。", tags: ["官方平台", "系列作品", "中文"] },
  { title: "Xbox", url: "https://www.xbox.com/", desc: "微软Xbox官网，主机与PC游戏、Game Pass订阅与云游戏服务入口。", tags: ["主机游戏", "GamePass", "云游戏"] },
  { title: "PlayStation", url: "https://www.playstation.com/", desc: "索尼PlayStation官网，主机游戏、PS Plus会员与商店资讯。", tags: ["主机平台", "会员服务", "官方"] },
  { title: "Nintendo", url: "https://www.nintendo.com/", desc: "任天堂官网，Switch游戏、eShop商店与第一方作品资讯。", tags: ["主机平台", "第一方作品", "官方"] },
  { title: "Game Jolt", url: "https://gamejolt.com/", desc: "独立游戏分享与下载社区，大量免费实验作品与开发者日志。", tags: ["独立游戏", "免费下载", "开发者日志"] },
  { title: "ModDB", url: "https://www.moddb.com/", desc: "游戏模组数据库，收录各大游戏的MOD、材质包与开发工具。", tags: ["游戏模组", "材质包", "免费"] },
  { title: "游侠网", url: "https://www.ali213.net/", desc: "国内单机游戏媒体与补丁站，攻略、评测与汉化资源齐全。", tags: ["单机媒体", "补丁资源", "中文"] },
  { title: "17173", url: "https://www.17173.com/", desc: "国内老牌游戏门户，覆盖网游、手游资讯与公会社区。", tags: ["游戏门户", "网游资讯", "社区"] },
  { title: "NGA玩家社区", url: "https://bbs.nga.cn/", desc: "国内核心玩家论坛，魔兽世界等游戏版块攻略与讨论质量较高。", tags: ["硬核玩家", "攻略讨论", "中文"] },
  { title: "机核", url: "https://www.gcores.com/", desc: "中文游戏与流行文化内容平台，电台节目与深度文章是其特色。", tags: ["深度内容", "电台节目", "中文"] },
  { title: "IGN", url: "https://www.ign.com/", desc: "国际大型游戏媒体，提供评测、预告片与游戏数据库。", tags: ["国际媒体", "评测权威", "数据库"] },
  { title: "GameSpot", url: "https://www.gamespot.com/", desc: "老牌英文游戏媒体，评测、新闻与视频内容覆盖面广。", tags: ["老牌媒体", "评测新闻", "视频"] },
  { title: "PC Gamer", url: "https://www.pcgamer.com/", desc: "专注PC平台的英文游戏杂志网站，评测与硬件资讯并重。", tags: ["PC专精", "硬件资讯", "评测"] },
  { title: "Rock Paper Shotgun", url: "https://www.rockpapershotgun.com/", desc: "英国PC游戏媒体，以深度评论与独立游戏报道见长。", tags: ["深度评论", "独立游戏", "PC专精"] },
  { title: "Eurogamer", url: "https://www.eurogamer.net/", desc: "欧洲游戏媒体，评测严谨，附有Digital Foundry技术分析。", tags: ["评测严谨", "技术分析", "欧洲"] },
  { title: "Polygon", url: "https://www.polygon.com/", desc: "美国游戏与文化媒体，报道游戏产业、评测与深度专题。", tags: ["产业报道", "深度专题", "评测"] },
  { title: "Kotaku", url: "https://kotaku.com/", desc: "美国游戏新闻与评论站，侧重行业动态与玩家文化话题。", tags: ["行业动态", "玩家文化", "新闻"] },
  { title: "Game Developer", url: "https://www.gamedeveloper.com/", desc: "面向游戏开发者的专业媒体，分享设计、技术与行业分析。", tags: ["开发者向", "技术分享", "行业分析"] },
  { title: "MobyGames", url: "https://www.mobygames.com/", desc: "跨平台游戏资料库，记录发行信息、封面、评分与制作人员。", tags: ["资料库", "跨平台", "制作人员"] },
  { title: "巴哈姆特", url: "https://www.gamer.com.tw/", desc: "台湾最大游戏社区，动漫游戏新闻、哈啦区讨论与资料库齐全。", tags: ["台湾社区", "游戏新闻", "资料库"] },
  { title: "虎牙", url: "https://www.huya.com/", desc: "国内游戏直播平台，赛事直播与主播互动功能完善。", tags: ["游戏直播", "赛事直播", "中文"] },
  { title: "斗鱼", url: "https://www.douyu.com/", desc: "国内老牌游戏直播平台，覆盖电竞赛事与主机单机分区。", tags: ["游戏直播", "电竞赛事", "中文"] },
  { title: "Fanatical", url: "https://www.fanatical.com/", desc: "正版游戏折扣商店，常有捆绑包", tags: ["正版", "折扣", "捆绑包"] },
  { title: "Green Man Gaming", url: "https://www.greenmangaming.com/", desc: "正版数字游戏商店，支持多平台", tags: ["正版", "多平台", "折扣"] },
  { title: "IndieGala", url: "https://www.indiegala.com/", desc: "独立游戏捆绑包与商店", tags: ["独立", "捆绑", "折扣"] },
  { title: "GamersGate", url: "https://www.gamersgate.com/", desc: "老牌数字游戏商店，正版激活码", tags: ["正版", "激活码", "折扣"] },
  { title: "Wingamestore", url: "https://www.wingamestore.com/", desc: "Windows 游戏折扣商店", tags: ["正版", "折扣", "下载"] },
  { title: "G2A", url: "https://www.g2a.com/", desc: "游戏激活码市场，价格对比方便", tags: ["比价", "激活码", "多平台"] },
  { title: "Kinguin", url: "https://www.kinguin.net/", desc: "数字游戏与软件激活码市场", tags: ["激活码", "比价", "多语言"] },
  { title: "Eneba", url: "https://www.eneba.com/", desc: "游戏激活码交易平台，折扣频繁", tags: ["激活码", "折扣", "多平台"] },
  { title: "SilverGames", url: "https://www.silvergames.com/", desc: "免费网页小游戏合集，无需安装", tags: ["网页", "免费", "免安装"] },
  { title: "Agame", url: "https://www.agame.com/", desc: "老牌免费在线小游戏平台", tags: ["网页", "经典", "免费"] },
  { title: "Roblox", url: "https://www.roblox.com/", desc: "用户生成内容的在线游戏平台", tags: ["UGC", "在线", "免费"] },
  { title: "Minecraft", url: "https://www.minecraft.net/", desc: "沙盒建造游戏官方站", tags: ["沙盒", "官方", "跨平台"] },
  { title: "Fortnite", url: "https://www.fortnite.com/", desc: "Epic 大逃杀游戏官方站", tags: ["大逃杀", "官方", "免费"] },
  { title: "英雄联盟", url: "https://www.leagueoflegends.com/", desc: "拳头 MOBA 官方站", tags: ["MOBA", "官方", "免费"] },
  { title: "Dota 2", url: "https://www.dota2.com/", desc: "Valve MOBA 官方站", tags: ["MOBA", "官方", "免费"] },
  { title: "暴雪", url: "https://www.blizzard.com/", desc: "暴雪游戏官方门户", tags: ["官方", "多游戏", "社区"] },
  { title: "Riot Games", url: "https://www.riotgames.com/", desc: "拳头游戏官方站", tags: ["官方", "电竞", "社区"] },
  { title: "CD Projekt Red", url: "https://www.cdprojektred.com/", desc: "巫师与赛博朋克开发商官网", tags: ["开发商", "RPG", "官方"] }
]);
