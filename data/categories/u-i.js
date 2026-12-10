/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：漫画动画（分类 id：u-i）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-i.js
 */

SL_DATA.category("u-i", [
  { title: "Anime News Network", url: "https://www.animenewsnetwork.com", desc: "Anime News Network", tags: ["权威"] },
  { title: "MyAnimeList", url: "https://myanimelist.net", desc: "MyAnimeList", tags: ["权威"] },
  { title: "AniList", url: "https://anilist.co", desc: "AniList", tags: ["权威"] },
  { title: "Anime-Planet", url: "https://www.anime-planet.com", desc: "Anime-Planet", tags: ["权威"] },
  { title: "Kitsu", url: "https://kitsu.io", desc: "Kitsu", tags: ["权威"] },
  { title: "AniDB", url: "https://anidb.net", desc: "AniDB", tags: ["权威"] },
  { title: "Crunchyroll", url: "https://www.crunchyroll.com", desc: "Crunchyroll", tags: ["权威"] },
  { title: "哔哩哔哩", url: "https://www.bilibili.com", desc: "哔哩哔哩", tags: ["权威"] },
  { title: "腾讯动漫", url: "https://ac.qq.com", desc: "腾讯动漫", tags: ["权威"] },
  { title: "快看漫画", url: "https://www.kuaikanmanhua.com", desc: "快看漫画", tags: ["权威"] },
  { title: "咚漫", url: "https://www.dongmanmanhua.cn", desc: "咚漫", tags: ["权威"] },
  { title: "咪咕动漫", url: "https://www.migudm.cn", desc: "咪咕动漫", tags: ["权威"] },
  { title: "Webtoon", url: "https://www.webtoons.com", desc: "Webtoon", tags: ["权威"] },
  { title: "Tapas", url: "https://tapas.io", desc: "Tapas", tags: ["权威"] },
  { title: "ComiXology", url: "https://www.comixology.com", desc: "ComiXology", tags: ["权威"] },
  { title: "漫威", url: "https://www.marvel.com", desc: "漫威", tags: ["权威"] },
  { title: "DC漫画", url: "https://www.dc.com", desc: "DC漫画", tags: ["权威"] },
  { title: "Image Comics", url: "https://imagecomics.com", desc: "Image Comics", tags: ["权威"] },
  { title: "Dark Horse Comics", url: "https://www.darkhorse.com", desc: "Dark Horse Comics", tags: ["权威"] },
  { title: "IDW出版", url: "https://www.idwpublishing.com", desc: "IDW出版", tags: ["权威"] },
  { title: "Viz Media", url: "https://www.viz.com", desc: "Viz Media", tags: ["权威"] },
  { title: "讲谈社美国", url: "https://kodansha.us", desc: "讲谈社美国", tags: ["权威"] },
  { title: "集英社", url: "https://www.shueisha.co.jp", desc: "集英社", tags: ["权威"] },
  { title: "小学馆", url: "https://www.shogakukan.co.jp", desc: "小学馆", tags: ["权威"] },
  { title: "角川", url: "https://www.kadokawa.co.jp", desc: "角川", tags: ["权威"] },
  { title: "史克威尔艾尼克斯", url: "https://www.square-enix.com", desc: "史克威尔艾尼克斯", tags: ["权威"] },
  { title: "吉卜力工作室", url: "https://www.ghibli.jp", desc: "吉卜力工作室", tags: ["权威"] },
  { title: "东映动画", url: "https://www.toei-anim.co.jp", desc: "东映动画", tags: ["权威"] },
  { title: "日升", url: "https://www.sunrise-inc.co.jp", desc: "日升", tags: ["权威"] },
  { title: "骨头社", url: "https://www.bones.co.jp", desc: "骨头社", tags: ["权威"] },
  { title: "Madhouse", url: "https://www.madhouse.co.jp", desc: "Madhouse", tags: ["权威"] },
  { title: "Production I.G", url: "https://www.productionig.com", desc: "Production I.G", tags: ["权威"] },
  { title: "京都动画", url: "https://www.kyotoanimation.co.jp", desc: "京都动画", tags: ["权威"] },
  { title: "MAPPA", url: "https://www.mappa.co.jp", desc: "MAPPA", tags: ["权威"] },
  { title: "Ufotable", url: "https://www.ufotable.com", desc: "Ufotable", tags: ["权威"] },
  { title: "WIT STUDIO", url: "https://www.witstudio.co.jp", desc: "WIT STUDIO", tags: ["权威"] },
  { title: "TRIGGER", url: "https://www.trigger.co.jp", desc: "TRIGGER", tags: ["权威"] },
  { title: "A-1 Pictures", url: "https://a1p.jp", desc: "A-1 Pictures", tags: ["权威"] },
  { title: "CloverWorks", url: "https://cloverworks.co.jp", desc: "CloverWorks", tags: ["权威"] },
  { title: "J.C.Staff", url: "https://www.jcstaff.co.jp", desc: "J.C.Staff", tags: ["权威"] },
  { title: "Pierrot", url: "https://en.pierrot.jp", desc: "Pierrot", tags: ["权威"] },
  { title: "迪士尼动画", url: "https://www.disneyanimation.com", desc: "迪士尼动画", tags: ["权威"] },
  { title: "皮克斯", url: "https://www.pixar.com", desc: "皮克斯", tags: ["权威"] },
  { title: "梦工厂动画", url: "https://www.dreamworks.com", desc: "梦工厂动画", tags: ["权威"] },
  { title: "照明娱乐", url: "https://www.illumination.com", desc: "照明娱乐", tags: ["权威"] },
  { title: "Laika", url: "https://www.laika.com", desc: "Laika", tags: ["权威"] },
  { title: "Cartoon Network", url: "https://www.cartoonnetwork.com", desc: "Cartoon Network", tags: ["权威"] },
  { title: "Nickelodeon", url: "https://www.nick.com", desc: "Nickelodeon", tags: ["权威"] },
  { title: "Adult Swim", url: "https://www.adultswim.com", desc: "Adult Swim", tags: ["权威"] },
  { title: "Animation World Network", url: "https://www.awn.com", desc: "Animation World Network", tags: ["权威"] },
  { title: "Cartoon Brew", url: "https://www.cartoonbrew.com", desc: "Cartoon Brew", tags: ["权威"] },
  { title: "Animation Magazine", url: "https://www.animationmagazine.net", desc: "Animation Magazine", tags: ["权威"] },
  { title: "ASIFA-Hollywood", url: "https://www.asifa-hollywood.org", desc: "ASIFA-Hollywood", tags: ["权威"] },
  { title: "昂西国际动画节", url: "https://www.annecyfestival.com", desc: "昂西国际动画节", tags: ["权威"] },
  { title: "渥太华国际动画节", url: "https://www.animationfestival.ca", desc: "渥太华国际动画节", tags: ["权威"] },
  { title: "萨格勒布动画节", url: "https://www.animafest.hr", desc: "萨格勒布动画节", tags: ["权威"] },
  { title: "广岛国际动画节", url: "https://www.hiroanim.org", desc: "广岛国际动画节", tags: ["权威"] },
  { title: "东京动画奖", url: "https://animefestival.jp", desc: "东京动画奖", tags: ["权威"] },
  { title: "Anime Anime", url: "https://www.animeanime.jp", desc: "Anime Anime", tags: ["权威"] },
  { title: "Natalie", url: "https://natalie.mu", desc: "Natalie", tags: ["权威"] },
  { title: "Oricon", url: "https://www.oricon.co.jp", desc: "Oricon", tags: ["权威"] },
  { title: "中国国际动漫节", url: "https://www.cicaf.com", desc: "中国国际动漫节", tags: ["权威"] },
  { title: "中国动漫集团", url: "https://www.cnaci.com.cn", desc: "中国动漫集团", tags: ["权威"] },
  { title: "国家广播电视总局", url: "https://www.nrta.gov.cn", desc: "国家广播电视总局", tags: ["权威"] },
  { title: "央视网", url: "https://www.cctv.com", desc: "央视网", tags: ["权威"] },
  { title: "Autodesk", url: "https://www.autodesk.com", desc: "Autodesk", tags: ["权威"] },
  { title: "北京电影学院", url: "https://www.bfa.edu.cn", desc: "北京电影学院", tags: ["权威"] },
  { title: "华强方特", url: "https://www.fantawild.com", desc: "华强方特", tags: ["权威"] },
  { title: "中国传媒大学", url: "https://www.cuc.edu.cn", desc: "中国传媒大学", tags: ["权威"] },
  { title: "加州艺术学院", url: "https://calarts.edu", desc: "加州艺术学院", tags: ["权威"] },
  { title: "戈布兰动画学院", url: "https://www.gobelins.fr", desc: "戈布兰动画学院", tags: ["权威"] },
  { title: "中国美术学院", url: "https://www.caa.edu.cn", desc: "中国美术学院", tags: ["权威"] },
  { title: "Comic Walker", url: "https://comic-walker.com", desc: "Comic Walker", tags: ["权威"] },
  { title: "Book Walker", url: "https://bookwalker.jp", desc: "Book Walker", tags: ["权威"] },
  { title: "Azuki", url: "https://www.azuki.co", desc: "Azuki", tags: ["权威"] },
  { title: "Manga Planet", url: "https://mangaplanet.com", desc: "Manga Planet", tags: ["权威"] },
  { title: "Comic Days", url: "https://comic-days.com", desc: "Comic Days", tags: ["权威"] },
  { title: "Sunday Webry", url: "https://www.sunday-webry.com", desc: "Sunday Webry", tags: ["权威"] },
  { title: "Pixiv", url: "https://www.pixiv.net", desc: "Pixiv", tags: ["权威"] },
  { title: "DeviantArt", url: "https://www.deviantart.com", desc: "DeviantArt", tags: ["权威"] },
  { title: "ArtStation", url: "https://www.artstation.com", desc: "ArtStation", tags: ["权威"] },
  { title: "Behance", url: "https://www.behance.net", desc: "Behance", tags: ["权威"] },
  { title: "Newgrounds", url: "https://www.newgrounds.com", desc: "Newgrounds", tags: ["权威"] },
  { title: "Sakugabooru", url: "https://www.sakugabooru.com", desc: "Sakugabooru", tags: ["权威"] },
  { title: "Bangumi 番组计划", url: "https://bgm.tv", desc: "Bangumi 番组计划", tags: ["权威"] },
  { title: "萌娘百科", url: "https://zh.moegirl.org.cn", desc: "萌娘百科", tags: ["权威"] },
  { title: "Fandom Anime", url: "https://anime.fandom.com", desc: "Fandom Anime", tags: ["权威"] },
  { title: "Anime Expo", url: "https://www.anime-expo.org", desc: "Anime Expo", tags: ["权威"] },
  { title: "Otakon", url: "https://www.otakon.com", desc: "Otakon", tags: ["权威"] },
  { title: "AnimeJapan", url: "https://www.anime-japan.jp", desc: "AnimeJapan", tags: ["权威"] },
  { title: "Comic Market", url: "https://www.comiket.co.jp", desc: "Comic Market", tags: ["权威"] },
  { title: "Wonder Festival", url: "https://wonfes.jp", desc: "Wonder Festival", tags: ["权威"] },
  { title: "Animation Guild", url: "https://animationguild.org", desc: "Animation Guild", tags: ["权威"] },
  { title: "ASIFA", url: "https://asifa.net", desc: "ASIFA", tags: ["权威"] },
  { title: "Cartoon Media", url: "https://www.cartoon-media.eu", desc: "Cartoon Media", tags: ["权威"] },
  { title: "Kidscreen", url: "https://www.kidscreen.com", desc: "Kidscreen", tags: ["权威"] },
  { title: "Toon Boom", url: "https://www.toonboom.com", desc: "Toon Boom", tags: ["权威"] },
  { title: "Blender", url: "https://www.blender.org", desc: "Blender", tags: ["权威"] },
  { title: "Clip Studio", url: "https://www.clipstudio.net", desc: "Clip Studio", tags: ["权威"] },
  { title: "Wacom", url: "https://www.wacom.com", desc: "Wacom", tags: ["权威"] },
]);
