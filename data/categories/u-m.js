/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：网络娱乐（分类 id：u-m）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-m.js
 */

SL_DATA.category("u-m", [
  { title: "YouTube", url: "https://www.youtube.com", desc: "YouTube", tags: ["权威"] },
  { title: "Bilibili", url: "https://www.bilibili.com", desc: "Bilibili", tags: ["权威"] },
  { title: "抖音", url: "https://www.douyin.com", desc: "抖音", tags: ["权威"] },
  { title: "快手", url: "https://www.kuaishou.com", desc: "快手", tags: ["权威"] },
  { title: "微博", url: "https://weibo.com", desc: "微博", tags: ["权威"] },
  { title: "小红书", url: "https://www.xiaohongshu.com", desc: "小红书", tags: ["权威"] },
  { title: "知乎", url: "https://www.zhihu.com", desc: "知乎", tags: ["权威"] },
  { title: "豆瓣", url: "https://www.douban.com", desc: "豆瓣", tags: ["权威"] },
  { title: "西瓜视频", url: "https://www.ixigua.com", desc: "西瓜视频", tags: ["权威"] },
  { title: "腾讯视频", url: "https://v.qq.com", desc: "腾讯视频", tags: ["权威"] },
  { title: "爱奇艺", url: "https://www.iqiyi.com", desc: "爱奇艺", tags: ["权威"] },
  { title: "优酷", url: "https://www.youku.com", desc: "优酷", tags: ["权威"] },
  { title: "芒果TV", url: "https://www.mgtv.com", desc: "芒果TV", tags: ["权威"] },
  { title: "搜狐视频", url: "https://tv.sohu.com", desc: "搜狐视频", tags: ["权威"] },
  { title: "央视频", url: "https://www.yangshipin.cn", desc: "央视频", tags: ["权威"] },
  { title: "咪咕视频", url: "https://www.miguvideo.com", desc: "咪咕视频", tags: ["权威"] },
  { title: "AcFun", url: "https://www.acfun.cn", desc: "AcFun", tags: ["权威"] },
  { title: "斗鱼", url: "https://www.douyu.com", desc: "斗鱼", tags: ["权威"] },
  { title: "虎牙直播", url: "https://www.huya.com", desc: "虎牙直播", tags: ["权威"] },
  { title: "YY直播", url: "https://www.yy.com", desc: "YY直播", tags: ["权威"] },
  { title: "Twitch", url: "https://www.twitch.tv", desc: "Twitch", tags: ["权威"] },
  { title: "Vimeo", url: "https://vimeo.com", desc: "Vimeo", tags: ["权威"] },
  { title: "Dailymotion", url: "https://www.dailymotion.com", desc: "Dailymotion", tags: ["权威"] },
  { title: "Netflix", url: "https://www.netflix.com", desc: "Netflix", tags: ["权威"] },
  { title: "Prime Video", url: "https://www.primevideo.com", desc: "Prime Video", tags: ["权威"] },
  { title: "Disney+", url: "https://www.disneyplus.com", desc: "Disney+", tags: ["权威"] },
  { title: "Max", url: "https://www.max.com", desc: "Max", tags: ["权威"] },
  { title: "Hulu", url: "https://www.hulu.com", desc: "Hulu", tags: ["权威"] },
  { title: "Deezer", url: "https://www.deezer.com", desc: "Deezer", tags: ["权威"] },
  { title: "网易云音乐", url: "https://music.163.com", desc: "网易云音乐", tags: ["权威"] },
  { title: "酷狗音乐", url: "https://www.kugou.com", desc: "酷狗音乐", tags: ["权威"] },
  { title: "酷我音乐", url: "https://www.kuwo.cn", desc: "酷我音乐", tags: ["权威"] },
  { title: "Spotify", url: "https://open.spotify.com", desc: "Spotify", tags: ["权威"] },
  { title: "SoundCloud", url: "https://soundcloud.com", desc: "SoundCloud", tags: ["权威"] },
  { title: "Bandcamp", url: "https://bandcamp.com", desc: "Bandcamp", tags: ["权威"] },
  { title: "Last.fm", url: "https://www.last.fm", desc: "Last.fm", tags: ["权威"] },
  { title: "Genius", url: "https://genius.com", desc: "Genius", tags: ["权威"] },
  { title: "Apple Podcasts", url: "https://podcasts.apple.com", desc: "Apple Podcasts", tags: ["权威"] },
  { title: "小宇宙", url: "https://www.xiaoyuzhoufm.com", desc: "小宇宙", tags: ["权威"] },
  { title: "喜马拉雅", url: "https://www.ximalaya.com", desc: "喜马拉雅", tags: ["权威"] },
  { title: "荔枝FM", url: "https://www.lizhi.fm", desc: "荔枝FM", tags: ["权威"] },
  { title: "蜻蜓FM", url: "https://www.qingting.fm", desc: "蜻蜓FM", tags: ["权威"] },
  { title: "Podbean", url: "https://www.podbean.com", desc: "Podbean", tags: ["权威"] },
  { title: "Audible", url: "https://www.audible.com", desc: "Audible", tags: ["权威"] },
  { title: "TED", url: "https://www.ted.com", desc: "TED", tags: ["权威"] },
  { title: "X", url: "https://x.com", desc: "X", tags: ["权威"] },
  { title: "Facebook", url: "https://www.facebook.com", desc: "Facebook", tags: ["权威"] },
  { title: "Instagram", url: "https://www.instagram.com", desc: "Instagram", tags: ["权威"] },
  { title: "TikTok", url: "https://www.tiktok.com", desc: "TikTok", tags: ["权威"] },
  { title: "Snapchat", url: "https://www.snapchat.com", desc: "Snapchat", tags: ["权威"] },
  { title: "Reddit", url: "https://www.reddit.com", desc: "Reddit", tags: ["权威"] },
  { title: "Tumblr", url: "https://www.tumblr.com", desc: "Tumblr", tags: ["权威"] },
  { title: "Pinterest", url: "https://www.pinterest.com", desc: "Pinterest", tags: ["权威"] },
  { title: "LinkedIn", url: "https://www.linkedin.com", desc: "LinkedIn", tags: ["权威"] },
  { title: "Discord", url: "https://discord.com", desc: "Discord", tags: ["权威"] },
  { title: "Telegram", url: "https://telegram.org", desc: "Telegram", tags: ["权威"] },
  { title: "WhatsApp", url: "https://www.whatsapp.com", desc: "WhatsApp", tags: ["权威"] },
  { title: "Line", url: "https://line.me", desc: "Line", tags: ["权威"] },
  { title: "VK", url: "https://vk.com", desc: "VK", tags: ["权威"] },
  { title: "百度贴吧", url: "https://tieba.baidu.com", desc: "百度贴吧", tags: ["权威"] },
  { title: "虎扑", url: "https://www.hupu.com", desc: "虎扑", tags: ["权威"] },
  { title: "水木社区", url: "https://www.newsmth.net", desc: "水木社区", tags: ["权威"] },
  { title: "NGA", url: "https://bbs.nga.cn", desc: "NGA", tags: ["权威"] },
  { title: "V2EX", url: "https://www.v2ex.com", desc: "V2EX", tags: ["权威"] },
  { title: "即刻", url: "https://web.okjike.com", desc: "即刻", tags: ["权威"] },
  { title: "少数派", url: "https://sspai.com", desc: "少数派", tags: ["权威"] },
  { title: "懂球帝", url: "https://www.dongqiudi.com", desc: "懂球帝", tags: ["权威"] },
  { title: "直播吧", url: "https://www.zhibo8.cc", desc: "直播吧", tags: ["权威"] },
  { title: "4chan", url: "https://www.4chan.org", desc: "4chan", tags: ["权威"] },
  { title: "Something Awful", url: "https://www.somethingawful.com", desc: "Something Awful", tags: ["权威"] },
  { title: "NeoGAF", url: "https://www.neogaf.com", desc: "NeoGAF", tags: ["权威"] },
  { title: "ResetEra", url: "https://www.resetera.com", desc: "ResetEra", tags: ["权威"] },
  { title: "巴哈姆特", url: "https://www.gamer.com.tw", desc: "巴哈姆特", tags: ["权威"] },
  { title: "IGN", url: "https://www.ign.com", desc: "IGN", tags: ["权威"] },
  { title: "Kotaku", url: "https://kotaku.com", desc: "Kotaku", tags: ["权威"] },
  { title: "Polygon", url: "https://www.polygon.com", desc: "Polygon", tags: ["权威"] },
  { title: "GameSpot", url: "https://www.gamespot.com", desc: "GameSpot", tags: ["权威"] },
  { title: "Steam", url: "https://store.steampowered.com", desc: "Steam", tags: ["权威"] },
  { title: "Epic Games", url: "https://www.epicgames.com", desc: "Epic Games", tags: ["权威"] },
  { title: "PlayStation", url: "https://www.playstation.com", desc: "PlayStation", tags: ["权威"] },
  { title: "Xbox", url: "https://www.xbox.com", desc: "Xbox", tags: ["权威"] },
  { title: "Nintendo", url: "https://www.nintendo.com", desc: "Nintendo", tags: ["权威"] },
  { title: "itch.io", url: "https://itch.io", desc: "itch.io", tags: ["权威"] },
  { title: "Know Your Meme", url: "https://knowyourmeme.com", desc: "Know Your Meme", tags: ["权威"] },
  { title: "GIPHY", url: "https://giphy.com", desc: "GIPHY", tags: ["权威"] },
  { title: "9GAG", url: "https://9gag.com", desc: "9GAG", tags: ["权威"] },
  { title: "Imgur", url: "https://imgur.com", desc: "Imgur", tags: ["权威"] },
  { title: "Crunchyroll", url: "https://www.crunchyroll.com", desc: "Crunchyroll", tags: ["权威"] },
  { title: "MyAnimeList", url: "https://myanimelist.net", desc: "MyAnimeList", tags: ["权威"] },
  { title: "AniList", url: "https://anilist.co", desc: "AniList", tags: ["权威"] },
  { title: "Webtoon", url: "https://www.webtoons.com", desc: "Webtoon", tags: ["权威"] },
  { title: "Tapas", url: "https://tapas.io", desc: "Tapas", tags: ["权威"] },
  { title: "快看漫画", url: "https://www.kuaikanmanhua.com", desc: "快看漫画", tags: ["权威"] },
  { title: "MANGA Plus", url: "https://mangaplus.shueisha.co.jp", desc: "MANGA Plus", tags: ["权威"] },
  { title: "猫耳FM", url: "https://www.missevan.com", desc: "猫耳FM", tags: ["权威"] },
  { title: "Myspace", url: "https://myspace.com", desc: "Myspace", tags: ["权威"] },
  { title: "花椒直播", url: "https://www.huajiao.com", desc: "花椒直播", tags: ["权威"] },
  { title: "AO3", url: "https://archiveofourown.org", desc: "AO3", tags: ["权威"] },
  { title: "Newgrounds", url: "https://www.newgrounds.com", desc: "Newgrounds", tags: ["权威"] },
  { title: "咚漫", url: "https://www.dongmanmanhua.cn", desc: "咚漫", tags: ["权威"] },
]);
