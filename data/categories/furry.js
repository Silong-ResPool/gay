/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：福瑞资源（分类 id：furry）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/furry.js
 */

SL_DATA.category("furry", [
  { title: "gelbooru", url: "https://gelbooru.com/index.php?page=post&amp;s=list&amp;tags=furry", desc: "Furry图像Booru站", tags: ["图像", "Booru", "Furry", "列表"] },
  { title: "FurAffinity", url: "https://www.furaffinity.net/", desc: "最大Furry社区和艺术站", tags: ["社区", "艺术", "Furry", "最大"] },
  { title: "e6ai", url: "https://e6ai.net/", desc: "AI生成Furry图像站", tags: ["AI", "生成", "Furry", "图像"] },
  { title: "furrytoday", url: "https://www.furrytoday.com/", desc: "Furry新闻和资源", tags: ["新闻", "资源", "Furry", "今日"] },
  { title: "FurryNetwork", url: "https://www.furrynetwork.com/", desc: "Furry艺术社交网络", tags: ["艺术", "社交", "Furry", "网络"] },
  { title: "DeviantArt Furry", url: "https://www.deviantart.com/tag/furry", desc: "Furry艺术分享平台", tags: ["分享", "艺术", "Furry", "平台"] },
  { title: "InkBunny", url: "https://inkbunny.net/", desc: "Furry艺术和故事社区", tags: ["艺术", "故事", "Furry", "社区"] },
  { title: "yiff.party", url: "https://www.yiff.party/", desc: "Furry Patreon资源站", tags: ["Patreon", "资源", "Furry", "yiff"] },
  { title: "Furry Boards", url: "https://furry.boards.net/", desc: "Furry论坛和资源交流", tags: ["论坛", "交流", "Furry", "资源"] },
  { title: "e621", url: "https://e621.net/", desc: "Furry主题图像资源社区", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "Furry Network", url: "https://furrynetwork.com/", desc: "面向兽圈的综合艺术与社交平台，含画廊与动态", tags: ["社区", "画廊", "社交"] },
  { title: "Weasyl", url: "https://www.weasyl.com/", desc: "兽圈老牌艺术社区，支持作品与文学投稿", tags: ["艺术", "投稿", "社区"] },
  { title: "Furiffic", url: "https://www.furiffic.com/", desc: "专注兽人原创作品的画廊社区，界面简洁", tags: ["画廊", "原创", "简洁"] },
  { title: "SoFurry", url: "https://www.sofurry.com/", desc: "兽圈综合社区，含艺术、故事与论坛，可开安全过滤", tags: ["社区", "故事", "过滤"] },
  { title: "FurryLife Online", url: "https://furrylife.online/", desc: "面向兽圈的兴趣社交平台，支持动态与群组", tags: ["社交", "群组", "兽圈"] },
  { title: "FurTrack", url: "https://furtrack.com/", desc: "兽装照片索引站，可按角色、制作者与展会检索", tags: ["兽装", "照片", "检索"] },
  { title: "Refsheet.net", url: "https://refsheet.net/", desc: "兽设参考图托管与展示平台，方便约稿沟通", tags: ["兽设", "参考图", "约稿"] },
  { title: "Toyhouse", url: "https://toyhou.se/", desc: "原创角色档案托管平台，兽圈角色资料常用", tags: ["角色", "档案", "托管"] },
  { title: "FurryMap", url: "https://furrymap.net/", desc: "兽圈活动与兽装地图，标注展会与聚会地点", tags: ["地图", "活动", "兽装"] },
  { title: "Furcadia", url: "https://www.furcadia.com/", desc: "老牌兽人主题虚拟世界，可自定义角色与地图", tags: ["虚拟世界", "角色", "老牌"] },
  { title: "FurryMUCK", url: "https://furrymuck.com/", desc: "历史悠久的兽人文字 MUD，主打社交与角色扮演", tags: ["MUD", "文字", "社交"] },
  { title: "Furry Paws", url: "https://www.furry-paws.com/", desc: "兽人宠物养成网页游戏，可繁育与训练", tags: ["养成", "宠物", "网页"] },
  { title: "Furvilla", url: "https://furvilla.com/", desc: "兽人角色养成与手工制作题材的网页游戏", tags: ["养成", "手工", "网页"] },
  { title: "Lioden", url: "https://www.lioden.com/", desc: "狮子主题养成模拟游戏，含繁育与探索玩法", tags: ["狮子", "养成", "模拟"] },
  { title: "Flight Rising", url: "https://www.flightrising.com/", desc: "龙族养成与对战网页游戏，美术风格统一", tags: ["龙", "养成", "对战"] },
  { title: "Chicken Smoothie", url: "https://www.chickensmoothie.com/", desc: "老牌动物养成与交换社区，含论坛与画廊", tags: ["养成", "交换", "社区"] },
  { title: "Wajas", url: "https://www.wajas.com/", desc: "狼犬主题宠物养成网站，可繁育与交易", tags: ["狼犬", "养成", "交易"] },
  { title: "Aywas", url: "https://www.aywas.com/", desc: "奇幻宠物收集养成游戏，含探索与合成", tags: ["宠物", "收集", "奇幻"] },
  { title: "Khimeros", url: "https://www.khimeros.com/", desc: "奇幻生物养成与收集网页游戏，画风偏兽人", tags: ["奇幻", "养成", "收集"] },
  { title: "Wolvden", url: "https://www.wolvden.com/", desc: "狼群生存与养成模拟游戏，与 Lioden 同团队", tags: ["狼群", "生存", "养成"] },
  { title: "Pony Town", url: "https://ponytown.net/", desc: "像素风在线社交游戏，兽人与小马角色可自由活动", tags: ["像素", "社交", "在线"] },
  { title: "PonyIsland", url: "https://www.ponyisland.net/", desc: "小马与奇幻生物养成社区，含交易与活动", tags: ["养成", "小马", "社区"] },
  { title: "FurScience", url: "https://furscience.com/", desc: "兽圈学术研究项目官网，发布调查报告与数据", tags: ["学术", "调查", "数据"] },
  { title: "Furry Writers Guild", url: "https://furrywritersguild.com/", desc: "兽人文学作者组织，提供写作资源与行业信息", tags: ["写作", "文学", "组织"] },
  { title: "WikiFur", url: "https://en.wikifur.com/", desc: "兽圈百科，收录角色、展会、术语与历史资料", tags: ["百科", "资料", "多语言"] },
  { title: "Flayrah", url: "https://www.flayrah.com/", desc: "兽圈新闻与评论网站，报道展会与社区动态", tags: ["新闻", "评论", "社区"] },
  { title: "Furry News Network", url: "https://furrynewsnetwork.com/", desc: "兽圈新闻聚合与播客归档站，偏社区资讯", tags: ["新闻", "播客", "归档"] },
  { title: "Dogpatch Press", url: "https://dogpatch.press/", desc: "长期关注兽圈的新闻与评论博客，内容较深度", tags: ["新闻", "评论", "深度"] },
  { title: "Furry Book Review", url: "https://furrybookreview.com/", desc: "兽人文学书评网站，提供作品推荐与评论", tags: ["书评", "文学", "推荐"] },
  { title: "Art Fight", url: "https://artfight.net/", desc: "一年一度的艺术对战活动，兽圈画师参与度极高", tags: ["活动", "对战", "画师"] },
  { title: "Furry Art School", url: "https://furryartschool.net/", desc: "兽人绘画教程与练习社区，适合入门学习", tags: ["教程", "绘画", "入门"] },
  { title: "PostyBirb", url: "https://postybirb.com/", desc: "多平台投稿工具，一次填写同步发布到多个画廊", tags: ["投稿", "多平台", "工具"] },
  { title: "Itaku", url: "https://itaku.art/", desc: "新兴艺术社区，兽圈画师常用，支持标签与委托", tags: ["画廊", "画师", "委托"] },
  { title: "Picrew", url: "https://picrew.me/", desc: "日本头像捏脸工坊，含大量兽人角色模板", tags: ["捏脸", "头像", "模板"] },
  { title: "Meiker", url: "https://meiker.io/", desc: "在线角色捏人与换装工具，模板种类多", tags: ["捏人", "换装", "在线"] },
  { title: "Furry Amino", url: "https://aminoapps.com/", desc: "氨基社区中的兽圈分区，可发图与参与话题", tags: ["社区", "话题", "移动端"] },
  { title: "FurNet", url: "https://www.furnet.org/", desc: "兽圈 IRC 聊天网络，提供多个主题频道", tags: ["IRC", "聊天", "网络"] },
  { title: "Pawb.fun", url: "https://pawb.fun/", desc: "兽圈友好的 Mastodon 实例，主打去中心化社交", tags: ["Mastodon", "社交", "友好"] },
  { title: "meow.social", url: "https://meow.social/", desc: "老牌兽圈 Mastodon 实例，时间线以创作分享为主", tags: ["Mastodon", "创作", "老牌"] },
  { title: "FurBuy", url: "https://www.furbuy.com/", desc: "兽圈二手与委托拍卖平台，可交易实体与数字作品", tags: ["拍卖", "二手", "委托"] },
  { title: "The Dealers Den", url: "https://thedealersden.com/", desc: "兽圈线上摊位与拍卖平台，展会与画师常用", tags: ["拍卖", "摊位", "画师"] },
  { title: "Artconomy", url: "https://artconomy.com/", desc: "面向兽圈画师的约稿与支付管理平台", tags: ["约稿", "支付", "画师"] },
  { title: "FursuitSupplies", url: "https://fursuitsupplies.com/", desc: "兽装制作材料商店，出售毛布、网眼与配件", tags: ["兽装", "材料", "商店"] },
  { title: "CRs Crafts", url: "https://www.crscrafts.com/", desc: "兽装与毛绒制作材料供应商，含专用工具", tags: ["兽装", "材料", "工具"] },
  { title: "Mendels", url: "https://www.mendels.com/", desc: "仿真毛绒面料商店，兽装制作者常用采购站", tags: ["毛绒", "面料", "兽装"] },
  { title: "Made Fur You", url: "https://madefuryou.com/", desc: "知名兽装工作室官网，展示作品与定制流程", tags: ["兽装", "定制", "工作室"] },
  { title: "Dont Hug Cacti", url: "https://donthugcacti.com/", desc: "美国兽装工作室，提供定制兽装与配件", tags: ["兽装", "定制", "美国"] },
  { title: "Clockwork Creature", url: "https://clockworkcreature.com/", desc: "兽装与特效服装工作室，风格偏机械与奇幻", tags: ["兽装", "特效", "工作室"] },
  { title: "Lemonbrat", url: "https://www.lemonbrat.com/", desc: "兽装工作室与周边商店，接受定制委托", tags: ["兽装", "周边", "定制"] },
  { title: "MixedCandy", url: "https://mixedcandy.com/", desc: "兽装制作工作室，提供定制与材料咨询", tags: ["兽装", "定制", "工作室"] },
  { title: "Hyena Agenda", url: "https://hyenaagenda.com/", desc: "兽圈服饰与周边品牌，设计风格鲜明", tags: ["周边", "服饰", "品牌"] },
  { title: "Housepets!", url: "https://www.housepetscomic.com/", desc: "长期连载的兽人日常漫画，风格轻松幽默", tags: ["漫画", "日常", "连载"] },
  { title: "Twokinds", url: "https://twokinds.keenspot.com/", desc: "知名兽人奇幻网络漫画，已连载多年", tags: ["漫画", "奇幻", "连载"] },
  { title: "Anthrocon", url: "https://www.anthrocon.org/", desc: "美国大型兽展，每年在匹兹堡举办", tags: ["兽展", "美国", "大型"] },
  { title: "Midwest FurFest", url: "https://www.furfest.org/", desc: "北美规模最大的兽展之一，每年在芝加哥举办", tags: ["兽展", "北美", "大型"] },
  { title: "Further Confusion", url: "https://furtherconfusion.org/", desc: "旧金山湾区兽展，含论坛与艺术展区", tags: ["兽展", "美国", "艺术"] },
  { title: "Furry Weekend Atlanta", url: "https://furryweekend.com/", desc: "美国东南部大型兽展，活动与演出丰富", tags: ["兽展", "美国", "演出"] },
  { title: "Eurofurence", url: "https://www.eurofurence.org/", desc: "欧洲规模最大的兽展，每年在德国举办", tags: ["兽展", "欧洲", "大型"] },
  { title: "Confuzzled", url: "https://www.confuzzled.org.uk/", desc: "英国兽展，含兽装游行与艺术活动", tags: ["兽展", "英国", "兽装"] },
  { title: "Furry Fiesta", url: "https://furryfiesta.org/", desc: "德州兽展，规模稳定且社区氛围友好", tags: ["兽展", "德州", "社区"] },
  { title: "Biggest Little Fur Con", url: "https://biggestlittlefurcon.com/", desc: "内华达州兽展，以舞会与社交活动出名", tags: ["兽展", "内华达", "舞会"] },
  { title: "Fur the More", url: "https://furthemore.org/", desc: "马里兰州兽展，含讲座、艺术展与兽装活动", tags: ["兽展", "马里兰", "讲座"] },
  { title: "Furry Migration", url: "https://furrymigration.org/", desc: "明尼苏达州兽展，讲座与社交活动安排紧凑", tags: ["兽展", "明尼苏达", "社区"] },
  { title: "Fur Squared", url: "https://fursquared.com/", desc: "威斯康星州兽展，冬季举办，社区向", tags: ["兽展", "威斯康星", "冬季"] },
  { title: "Motor City Fur Con", url: "https://motorcityfurrycon.org/", desc: "底特律地区兽展，规模适中且社区氛围友好", tags: ["兽展", "底特律", "地区"] },
  { title: "Gateway FurMeet", url: "https://gatewayfurmeet.org/", desc: "圣路易斯地区兽圈聚会，偏社区型活动", tags: ["聚会", "圣路易斯", "社区"] },
  { title: "FurDU", url: "https://furrydownunder.com.au/", desc: "澳大利亚兽展，南半球主要兽圈活动", tags: ["兽展", "澳洲", "南半球"] },
  { title: "Furnal Equinox", url: "https://furnalequinox.com/", desc: "加拿大多伦多兽展，含艺术与兽装活动", tags: ["兽展", "加拿大", "多伦多"] },
  { title: "VancouFur", url: "https://vancoufur.com/", desc: "温哥华兽展，西海岸社区活动集中", tags: ["兽展", "温哥华", "社区"] },
  { title: "Anthro Northwest", url: "https://anthronw.com/", desc: "西雅图地区兽展，注重艺术与社区交流", tags: ["兽展", "西雅图", "艺术"] },
  { title: "Anthro New England", url: "https://anthronewengland.com/", desc: "波士顿地区兽展，新英格兰兽圈年度活动", tags: ["兽展", "波士顿", "地区"] },
  { title: "Furrydelphia", url: "https://furrydelphia.org/", desc: "费城兽展，每年举办并含舞会与兽装游行", tags: ["兽展", "费城", "舞会"] },
  { title: "NordicFuzzCon", url: "https://nordicfuzzcon.org/", desc: "北欧兽展，在瑞典举办，国际化程度高", tags: ["兽展", "北欧", "国际"] },
  { title: "JMoF", url: "https://jmof.jp/", desc: "日本兽展 Japan Meeting of Furries 官网", tags: ["兽展", "日本", "国际"] },
  { title: "Furry BlackLight", url: "https://furryblacklight.fr/", desc: "法国兽展，是欧洲兽圈年度活动之一", tags: ["兽展", "法国", "欧洲"] },
  { title: "Furizon", url: "https://furizon.net/", desc: "意大利兽展，含艺术展与兽装活动", tags: ["兽展", "意大利", "艺术"] },
  { title: "Fur-Eh!", url: "https://fureh.ca/", desc: "加拿大西部兽展，社区氛围浓厚且活动丰富", tags: ["兽展", "加拿大", "社区"] },
  { title: "IndyFurCon", url: "https://indyfurcon.com/", desc: "印第安纳波利斯兽展，中西部活动之一", tags: ["兽展", "印第安纳", "中西部"] },
  { title: "PAWCon", url: "https://pawcon.org/", desc: "加州湾区小型兽展，偏社区聚会与交流", tags: ["兽展", "加州", "小型"] },
  { title: "Megaplex", url: "https://megaplexcon.org/", desc: "佛罗里达奥兰多兽展，含泳池派对等活动", tags: ["兽展", "奥兰多", "活动"] },
  { title: "Mephit Furmeet", url: "https://mephitfurmeet.org/", desc: "孟菲斯兽展，历史较久的美国南部活动", tags: ["兽展", "孟菲斯", "老牌"] },
  { title: "Camp Feral!", url: "https://campferal.com/", desc: "加拿大兽圈户外营地活动，含自然与社交", tags: ["营地", "户外", "加拿大"] },
  { title: "r/furry", url: "https://www.reddit.com/r/furry/", desc: "Reddit 兽圈板块，讨论作品、兽装与社区话题", tags: ["论坛", "讨论", "社区"] },
  { title: "FurryCons", url: "https://furrycons.com/", desc: "全球兽展目录与时间表", tags: ["兽展", "目录", "免费"] },
  { title: "Fursuit Review", url: "https://www.fursuitreview.com/", desc: "兽装制作者评价与参考", tags: ["兽装", "评价", "社区"] }
]);
