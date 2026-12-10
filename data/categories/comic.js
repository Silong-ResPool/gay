/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：漫画资源（分类 id：comic）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/comic.js
 */

SL_DATA.category("comic", [
  { title: "动漫之家", url: "https://www.dmzj.com/", desc: "动漫漫画资源阅读平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "禁漫天堂", url: "https://jm18c-sha.org/search/photos?search_query=Yaoi【男男】", desc: "知名漫画资源平台，特别提供丰富的男男题材漫画作品", tags: ["海量漫画资源", "男男题材丰富", "更新速度快", "多种分类标签"] },
  { title: "mangaplanet", url: "https://mangaplanet.com/", desc: "综合漫画站", tags: ["多类型", "订阅模式", "独家连载", "APP支持"] },
  { title: "blur.me", url: "https://www.blur.me/blog/read-manga-online/", desc: "综合漫画导航站", tags: ["导航目录", "站点评测", "安全链接", "主题博客"] },
  { title: "ClassComics", url: "https://mygaysites.link/classcomics", desc: "ClassComics - 新增资源", tags: ["新资源", "去重", "ClassComics"] },
  { title: "哔哩哔哩漫画", url: "https://manga.bilibili.com/", desc: "B站旗下正版漫画平台，国漫与日漫版权齐全，支持追更与章节评论。", tags: ["正版授权", "追更方便", "中文"] },
  { title: "漫画柜", url: "https://www.manhuagui.com/", desc: "中文在线漫画阅读站，按地区与题材分类，页面简洁、更新较快。", tags: ["分类清晰", "更新较快", "中文"] },
  { title: "漫画人", url: "https://www.manhuaren.com/", desc: "手机端为主的中文漫画阅读应用，支持离线缓存与多端同步书架。", tags: ["离线缓存", "书架同步", "移动友好"] },
  { title: "极速漫画", url: "https://www.1kkk.com/", desc: "中文在线漫画站，收录国漫、日漫与韩漫，支持章节列表式阅读。", tags: ["国漫日漫", "在线阅读", "中文"] },
  { title: "动漫屋", url: "https://www.dm5.com/", desc: "老牌中文漫画站，资源按作者与题材归档，支持在线阅读与收藏。", tags: ["老牌站点", "按作者归档", "中文"] },
  { title: "漫漫看", url: "https://www.manmankan.com/", desc: "中文漫画与动画资讯站，提供在线漫画阅读以及新番介绍。", tags: ["漫画资讯", "在线阅读", "中文"] },
  { title: "MangaBZ", url: "https://www.mangabz.com/", desc: "中文界面的在线漫画站，按地区与字母索引，提供多条图片线路。", tags: ["中文界面", "字母索引", "多线路"] },
  { title: "包子漫画", url: "https://www.baozimh.com/", desc: "中文漫画阅读站，以日漫与韩漫为主，更新及时且支持章节收藏。", tags: ["日漫韩漫", "更新及时", "中文"] },
  { title: "搜漫画", url: "https://www.soman.com/", desc: "漫画搜索引擎，可按名称检索多个漫画站点并跳转阅读。", tags: ["漫画搜索", "多站跳转", "免费"] },
  { title: "看漫画", url: "https://www.kanman.com/", desc: "国内漫画平台，提供正版国漫连载与部分免费章节，支持移动端阅读。", tags: ["正版连载", "免费章节", "中文"] },
  { title: "漫画堆", url: "https://www.manhuadui.com/", desc: "中文在线漫画站，收录热门日漫与国漫，支持按人气排序浏览。", tags: ["热门漫画", "人气排序", "中文"] },
  { title: "漫画屋", url: "https://www.manhuawu.com/", desc: "中文漫画阅读站，分类清晰，支持在线阅读与书架收藏。", tags: ["分类清晰", "书架收藏", "中文"] },
  { title: "古风漫画", url: "https://www.gufengmh.com/", desc: "专注古风与仙侠题材的中文漫画站，作品以国漫连载为主。", tags: ["古风题材", "国漫连载", "中文"] },
  { title: "TAADD", url: "https://www.taadd.com/", desc: "英文界面的在线漫画站，收录日漫与韩漫，可按类型与连载状态筛选。", tags: ["日漫韩漫", "状态筛选", "免费"] },
  { title: "漫画Kindle", url: "https://kox.moe/", desc: "把漫画自动推送到Kindle的订阅服务，支持多设备同步与期刊式投递。", tags: ["Kindle推送", "自动投递", "订阅"] },
  { title: "Vol.moe", url: "https://vol.moe/", desc: "漫画Kindle推送与在线阅读平台，可订阅连载并自动推送到阅读器。", tags: ["Kindle推送", "在线阅读", "订阅"] },
  { title: "MangaDex", url: "https://mangadex.org/", desc: "非营利开源漫画阅读站，由社区维护多语言译本，界面干净无广告。", tags: ["开源非营利", "多语言", "无广告"] },
  { title: "Bato.to", url: "https://bato.to/", desc: "老牌英文漫画阅读社区，资源覆盖多语言，支持评论与书单功能。", tags: ["老牌社区", "多语言", "书单"] },
  { title: "Manganato", url: "https://manganato.com/", desc: "英文在线漫画站，更新频繁，可按人气与最新排序，页面轻量。", tags: ["更新频繁", "排序方便", "轻量"] },
  { title: "MangaBuddy", url: "https://mangabuddy.com/", desc: "英文漫画阅读站，提供日漫、韩漫与国漫，支持离线阅读与多画质。", tags: ["离线阅读", "多画质", "免费"] },
  { title: "ReadComicOnline", url: "https://readcomiconline.li/", desc: "英文美漫在线阅读站，收录漫威与DC等主流刊物，按年份归档。", tags: ["美漫为主", "按年归档", "免费"] },
  { title: "MangaUpdates", url: "https://www.mangaupdates.com/", desc: "漫画资料与连载数据库，可查作者、出版社、连载状态与更新记录。", tags: ["资料数据库", "连载状态", "免费"] },
  { title: "Kakao Webtoon", url: "https://webtoon.kakao.com/", desc: "韩国Kakao的条漫平台，提供正版韩漫与多语言翻译版本。", tags: ["正版韩漫", "多语言", "条漫"] },
  { title: "KakaoPage", url: "https://page.kakao.com/", desc: "韩国Kakao的内容平台，漫画、小说与影视改编作品一应俱全。", tags: ["漫画小说", "影视改编", "正版"] },
  { title: "Lezhin", url: "https://www.lezhin.com/", desc: "韩国漫画平台，以剧情类条漫与独家作品为主，支持按话购买。", tags: ["独家作品", "按话购买", "正版"] },
  { title: "ebookjapan", url: "https://ebookjapan.yahoo.co.jp/", desc: "日本Yahoo旗下电子书商店，漫画库存大且常有优惠券活动。", tags: ["库存大", "优惠活动", "正版"] },
  { title: "コミックシーモア", url: "https://www.cmoa.jp/", desc: "日本电子漫画商店，连载与单行本齐全，可按话购买阅读。", tags: ["连载齐全", "按话购买", "正版"] },
  { title: "少年ジャンプ+", url: "https://shonenjumpplus.com/", desc: "集英社官方漫画应用网页版，提供少年Jump新作与经典作品免费连载。", tags: ["集英社官方", "免费连载", "新作"] },
  { title: "腾讯动漫", url: "https://ac.qq.com/", desc: "腾讯旗下正版漫画平台，国漫原创与日漫授权丰富，支持按题材筛选。", tags: ["正版国漫", "题材分类", "中文"] },
  { title: "快看漫画", url: "https://www.kuaikanmanhua.com/", desc: "国内头部条漫平台，主打少女与恋爱题材原创作品，移动端阅读体验好。", tags: ["条漫为主", "原创作品", "移动友好"] },
  { title: "漫画DB", url: "https://www.manhuadb.com/", desc: "老牌中文漫画索引站，按字母与题材整理条目，提供多来源镜像阅读。", tags: ["索引齐全", "多来源", "中文"] },
  { title: "MyAnimeList", url: "https://myanimelist.net/", desc: "老牌动漫与漫画评分数据库，可记录阅读进度并查看排行榜。", tags: ["评分榜单", "进度记录", "社区"] },
  { title: "AniList", url: "https://anilist.co/", desc: "动漫与漫画的追踪与评分社区，支持列表管理、统计与个性化推荐。", tags: ["列表管理", "数据统计", "推荐"] },
  { title: "咚漫", url: "https://www.dongmanmanhua.cn/", desc: "韩国Naver条漫的中文官方平台，主打竖屏条漫与独家作品。", tags: ["官方中文", "竖屏条漫", "独家"] },
  { title: "Tapas", url: "https://tapas.io/", desc: "欧美条漫与网络小说平台，免费章节多，创作者可自行上传作品。", tags: ["免费章节", "创作者平台", "条漫"] },
  { title: "BOOK☆WALKER", url: "https://bookwalker.jp/", desc: "日本角川旗下电子书商店，漫画与轻小说正版齐全，支持跨平台阅读。", tags: ["角川旗下", "轻小说多", "正版"] },
  { title: "ComicWalker", url: "https://comic-walker.com/", desc: "KADOKAWA 官方免费漫画，日文与英文正版", tags: ["官方", "正版", "免费"] },
  { title: "少年Magazine Pocket", url: "https://pocket.shonenmagazine.com/", desc: "讲谈社少年漫画官方免费连载", tags: ["官方", "连载", "免费"] },
  { title: "Sunday Webry", url: "https://sunday-webry.com/", desc: "小学馆 Sunday 官方免费漫画平台", tags: ["官方", "正版", "免费"] },
  { title: "邻家 Young Jump", url: "https://tonarinoyj.jp/", desc: "集英社青年漫画官方免费阅读", tags: ["官方", "青年向", "免费"] },
  { title: "Anime News Network", url: "https://www.animenewsnetwork.com/", desc: "动漫产业新闻与作品数据库", tags: ["资讯", "数据库", "英文"] },
  { title: "Crunchyroll", url: "https://www.crunchyroll.com/", desc: "正版动画流媒体与漫画", tags: ["正版", "动画", "英文"] },
  { title: "VIZ Media", url: "https://www.viz.com/", desc: "北美正版日漫出版平台", tags: ["正版", "出版", "英文"] },
  { title: "讲谈社", url: "https://www.kodansha.com/", desc: "讲谈社官方作品与资讯", tags: ["官方", "出版", "日文"] },
  { title: "少年Jump", url: "https://www.shonenjump.com/", desc: "集英社少年 Jump 官方站", tags: ["官方", "连载", "日文"] }
]);
