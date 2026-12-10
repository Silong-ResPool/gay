/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：游戏互动（分类 id：u-k）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-k.js
 */

SL_DATA.category("u-k", [
  { title: "Steam", url: "https://store.steampowered.com", desc: "Steam", tags: ["权威"] },
  { title: "Epic Games Store", url: "https://store.epicgames.com", desc: "Epic Games Store", tags: ["权威"] },
  { title: "GOG", url: "https://www.gog.com", desc: "GOG", tags: ["权威"] },
  { title: "itch.io", url: "https://itch.io", desc: "itch.io", tags: ["权威"] },
  { title: "PlayStation", url: "https://www.playstation.com", desc: "PlayStation", tags: ["权威"] },
  { title: "Nintendo", url: "https://www.nintendo.com", desc: "Nintendo", tags: ["权威"] },
  { title: "Xbox", url: "https://www.xbox.com", desc: "Xbox", tags: ["权威"] },
  { title: "育碧", url: "https://www.ubisoft.com", desc: "育碧", tags: ["权威"] },
  { title: "EA", url: "https://www.ea.com", desc: "EA", tags: ["权威"] },
  { title: "动视", url: "https://www.activision.com", desc: "动视", tags: ["权威"] },
  { title: "暴雪", url: "https://www.blizzard.com", desc: "暴雪", tags: ["权威"] },
  { title: "Rockstar Games", url: "https://www.rockstargames.com", desc: "Rockstar Games", tags: ["权威"] },
  { title: "Take-Two", url: "https://www.take2games.com", desc: "Take-Two", tags: ["权威"] },
  { title: "史克威尔艾尼克斯", url: "https://www.square-enix.com", desc: "史克威尔艾尼克斯", tags: ["权威"] },
  { title: "卡普空", url: "https://www.capcom.com", desc: "卡普空", tags: ["权威"] },
  { title: "科乐美", url: "https://www.konami.com", desc: "科乐美", tags: ["权威"] },
  { title: "世嘉", url: "https://www.sega.com", desc: "世嘉", tags: ["权威"] },
  { title: "万代南梦宫", url: "https://www.bandainamcoent.com", desc: "万代南梦宫", tags: ["权威"] },
  { title: "FromSoftware", url: "https://www.fromsoftware.jp", desc: "FromSoftware", tags: ["权威"] },
  { title: "CD Projekt", url: "https://www.cdprojekt.com", desc: "CD Projekt", tags: ["权威"] },
  { title: "Bethesda", url: "https://bethesda.net", desc: "Bethesda", tags: ["权威"] },
  { title: "Valve", url: "https://www.valvesoftware.com", desc: "Valve", tags: ["权威"] },
  { title: "Riot Games", url: "https://www.riotgames.com", desc: "Riot Games", tags: ["权威"] },
  { title: "腾讯游戏", url: "https://game.tencent.com", desc: "腾讯游戏", tags: ["权威"] },
  { title: "网易游戏", url: "https://game.163.com", desc: "网易游戏", tags: ["权威"] },
  { title: "米哈游", url: "https://www.mihoyo.com", desc: "米哈游", tags: ["权威"] },
  { title: "HoYoverse", url: "https://www.hoyoverse.com", desc: "HoYoverse", tags: ["权威"] },
  { title: "鹰角网络", url: "https://www.hypergryph.com", desc: "鹰角网络", tags: ["权威"] },
  { title: "莉莉丝游戏", url: "https://www.lilithgames.com", desc: "莉莉丝游戏", tags: ["权威"] },
  { title: "完美世界", url: "https://www.wanmei.com", desc: "完美世界", tags: ["权威"] },
  { title: "三七互娱", url: "https://www.37.com", desc: "三七互娱", tags: ["权威"] },
  { title: "巨人网络", url: "https://www.ga-me.com", desc: "巨人网络", tags: ["权威"] },
  { title: "盛趣游戏", url: "https://www.sdo.com", desc: "盛趣游戏", tags: ["权威"] },
  { title: "西山居", url: "https://www.xishanju.com", desc: "西山居", tags: ["权威"] },
  { title: "叠纸游戏", url: "https://www.papegames.com", desc: "叠纸游戏", tags: ["权威"] },
  { title: "库洛游戏", url: "https://www.kurogame.com", desc: "库洛游戏", tags: ["权威"] },
  { title: "心动网络", url: "https://www.xd.com", desc: "心动网络", tags: ["权威"] },
  { title: "游族网络", url: "https://www.youzu.com", desc: "游族网络", tags: ["权威"] },
  { title: "中手游", url: "https://www.cmge.com", desc: "中手游", tags: ["权威"] },
  { title: "恺英网络", url: "https://www.kingnet.com", desc: "恺英网络", tags: ["权威"] },
  { title: "掌趣科技", url: "https://www.ourpalm.com", desc: "掌趣科技", tags: ["权威"] },
  { title: "昆仑万维", url: "https://www.kunlun.com", desc: "昆仑万维", tags: ["权威"] },
  { title: "搜狐畅游", url: "https://www.changyou.com", desc: "搜狐畅游", tags: ["权威"] },
  { title: "电魂网络", url: "https://www.dhgame.com", desc: "电魂网络", tags: ["权威"] },
  { title: "4399", url: "https://www.4399.com", desc: "4399", tags: ["权威"] },
  { title: "17173", url: "https://www.17173.com", desc: "17173", tags: ["权威"] },
  { title: "游民星空", url: "https://www.gamersky.com", desc: "游民星空", tags: ["权威"] },
  { title: "3DM", url: "https://www.3dmgame.com", desc: "3DM", tags: ["权威"] },
  { title: "游侠网", url: "https://www.ali213.net", desc: "游侠网", tags: ["权威"] },
  { title: "178游戏网", url: "https://www.178.com", desc: "178游戏网", tags: ["权威"] },
  { title: "新浪游戏", url: "https://games.sina.com.cn", desc: "新浪游戏", tags: ["权威"] },
  { title: "腾讯游戏频道", url: "https://games.qq.com", desc: "腾讯游戏频道", tags: ["权威"] },
  { title: "机核", url: "https://www.gcores.com", desc: "机核", tags: ["权威"] },
  { title: "GameLook", url: "https://www.gamelook.com.cn", desc: "GameLook", tags: ["权威"] },
  { title: "游戏葡萄", url: "https://www.youxiputao.com", desc: "游戏葡萄", tags: ["权威"] },
  { title: "Indienova", url: "https://indienova.com", desc: "Indienova", tags: ["权威"] },
  { title: "游研社", url: "https://www.yystv.cn", desc: "游研社", tags: ["权威"] },
  { title: "IGN", url: "https://www.ign.com", desc: "IGN", tags: ["权威"] },
  { title: "GameSpot", url: "https://www.gamespot.com", desc: "GameSpot", tags: ["权威"] },
  { title: "PC Gamer", url: "https://www.pcgamer.com", desc: "PC Gamer", tags: ["权威"] },
  { title: "Eurogamer", url: "https://www.eurogamer.net", desc: "Eurogamer", tags: ["权威"] },
  { title: "Polygon", url: "https://www.polygon.com", desc: "Polygon", tags: ["权威"] },
  { title: "Kotaku", url: "https://kotaku.com", desc: "Kotaku", tags: ["权威"] },
  { title: "Rock Paper Shotgun", url: "https://www.rockpapershotgun.com", desc: "Rock Paper Shotgun", tags: ["权威"] },
  { title: "Destructoid", url: "https://www.destructoid.com", desc: "Destructoid", tags: ["权威"] },
  { title: "GamesRadar", url: "https://www.gamesradar.com", desc: "GamesRadar", tags: ["权威"] },
  { title: "Game Informer", url: "https://gameinformer.com", desc: "Game Informer", tags: ["权威"] },
  { title: "VG247", url: "https://www.vg247.com", desc: "VG247", tags: ["权威"] },
  { title: "Nintendo Life", url: "https://www.nintendolife.com", desc: "Nintendo Life", tags: ["权威"] },
  { title: "TouchArcade", url: "https://toucharcade.com", desc: "TouchArcade", tags: ["权威"] },
  { title: "SteamDB", url: "https://steamdb.info", desc: "SteamDB", tags: ["权威"] },
  { title: "Steam Charts", url: "https://steamcharts.com", desc: "Steam Charts", tags: ["权威"] },
  { title: "OpenCritic", url: "https://opencritic.com", desc: "OpenCritic", tags: ["权威"] },
  { title: "IGDB", url: "https://www.igdb.com", desc: "IGDB", tags: ["权威"] },
  { title: "MobyGames", url: "https://www.mobygames.com", desc: "MobyGames", tags: ["权威"] },
  { title: "Giant Bomb", url: "https://www.giantbomb.com", desc: "Giant Bomb", tags: ["权威"] },
  { title: "Fandom", url: "https://www.fandom.com", desc: "Fandom", tags: ["权威"] },
  { title: "Nexus Mods", url: "https://www.nexusmods.com", desc: "Nexus Mods", tags: ["权威"] },
  { title: "ModDB", url: "https://www.moddb.com", desc: "ModDB", tags: ["权威"] },
  { title: "Game Jolt", url: "https://gamejolt.com", desc: "Game Jolt", tags: ["权威"] },
  { title: "Ludum Dare", url: "https://ldjam.com", desc: "Ludum Dare", tags: ["权威"] },
  { title: "Global Game Jam", url: "https://globalgamejam.org", desc: "Global Game Jam", tags: ["权威"] },
  { title: "Godot", url: "https://godotengine.org", desc: "Godot", tags: ["权威"] },
  { title: "Unity", url: "https://unity.com", desc: "Unity", tags: ["权威"] },
  { title: "Unreal Engine", url: "https://www.unrealengine.com", desc: "Unreal Engine", tags: ["权威"] },
  { title: "RPG Maker", url: "https://www.rpgmakerweb.com", desc: "RPG Maker", tags: ["权威"] },
  { title: "GDC", url: "https://gdconf.com", desc: "GDC", tags: ["权威"] },
  { title: "GamesIndustry.biz", url: "https://www.gamesindustry.biz", desc: "GamesIndustry.biz", tags: ["权威"] },
  { title: "Game Developer", url: "https://www.gamedeveloper.com", desc: "Game Developer", tags: ["权威"] },
  { title: "ESL", url: "https://www.esl.com", desc: "ESL", tags: ["权威"] },
  { title: "Twitch", url: "https://www.twitch.tv", desc: "Twitch", tags: ["权威"] },
  { title: "斗鱼", url: "https://www.douyu.com", desc: "斗鱼", tags: ["权威"] },
  { title: "虎牙", url: "https://www.huya.com", desc: "虎牙", tags: ["权威"] },
  { title: "HLTV", url: "https://www.hltv.org", desc: "HLTV", tags: ["权威"] },
  { title: "Liquipedia", url: "https://liquipedia.net", desc: "Liquipedia", tags: ["权威"] },
  { title: "Dot Esports", url: "https://dotesports.com", desc: "Dot Esports", tags: ["权威"] },
  { title: "玩加电竞", url: "https://www.wanplus.com", desc: "玩加电竞", tags: ["权威"] },
  { title: "TapTap", url: "https://www.taptap.com", desc: "TapTap", tags: ["权威"] },
  { title: "小黑盒", url: "https://www.xiaoheihe.cn", desc: "小黑盒", tags: ["权威"] },
  { title: "中国音数协游戏工委", url: "https://www.cgigc.com.cn", desc: "中国音数协游戏工委", tags: ["权威"] },
]);
