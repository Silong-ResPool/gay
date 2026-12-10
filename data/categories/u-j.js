/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：影视音像（分类 id：u-j）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-j.js
 */

SL_DATA.category("u-j", [
  { title: "IMDb", url: "https://www.imdb.com", desc: "IMDb", tags: ["权威"] },
  { title: "烂番茄", url: "https://www.rottentomatoes.com", desc: "烂番茄", tags: ["权威"] },
  { title: "Metacritic", url: "https://www.metacritic.com", desc: "Metacritic", tags: ["权威"] },
  { title: "Letterboxd", url: "https://letterboxd.com", desc: "Letterboxd", tags: ["权威"] },
  { title: "豆瓣电影", url: "https://movie.douban.com", desc: "豆瓣电影", tags: ["权威"] },
  { title: "TMDB", url: "https://www.themoviedb.org", desc: "TMDB", tags: ["权威"] },
  { title: "AllMovie", url: "https://www.allmovie.com", desc: "AllMovie", tags: ["权威"] },
  { title: "美国电影学会", url: "https://www.afi.com", desc: "美国电影学会", tags: ["权威"] },
  { title: "英国电影学院", url: "https://www.bfi.org.uk", desc: "英国电影学院", tags: ["权威"] },
  { title: "奥斯卡", url: "https://www.oscars.org", desc: "奥斯卡", tags: ["权威"] },
  { title: "金球奖", url: "https://www.goldenglobes.com", desc: "金球奖", tags: ["权威"] },
  { title: "戛纳电影节", url: "https://www.festival-cannes.com", desc: "戛纳电影节", tags: ["权威"] },
  { title: "柏林电影节", url: "https://www.berlinale.de", desc: "柏林电影节", tags: ["权威"] },
  { title: "威尼斯电影节", url: "https://www.labiennale.org", desc: "威尼斯电影节", tags: ["权威"] },
  { title: "圣丹斯电影节", url: "https://festival.sundance.org", desc: "圣丹斯电影节", tags: ["权威"] },
  { title: "多伦多国际电影节", url: "https://www.tiff.net", desc: "多伦多国际电影节", tags: ["权威"] },
  { title: "洛迦诺电影节", url: "https://www.locarnofestival.ch", desc: "洛迦诺电影节", tags: ["权威"] },
  { title: "卡罗维发利电影节", url: "https://www.kviff.com", desc: "卡罗维发利电影节", tags: ["权威"] },
  { title: "圣塞巴斯蒂安电影节", url: "https://www.sansebastianfestival.com", desc: "圣塞巴斯蒂安电影节", tags: ["权威"] },
  { title: "上海国际电影节", url: "https://www.siff.com", desc: "上海国际电影节", tags: ["权威"] },
  { title: "北京国际电影节", url: "https://www.bjiff.com", desc: "北京国际电影节", tags: ["权威"] },
  { title: "东京国际电影节", url: "https://www.tiff.or.jp", desc: "东京国际电影节", tags: ["权威"] },
  { title: "釜山国际电影节", url: "https://www.biff.kr", desc: "釜山国际电影节", tags: ["权威"] },
  { title: "香港国际电影节", url: "https://www.hkiff.org.hk", desc: "香港国际电影节", tags: ["权威"] },
  { title: "金马影展", url: "https://www.goldenhorse.org.tw", desc: "金马影展", tags: ["权威"] },
  { title: "中国电影博物馆", url: "https://www.cnmuseum.com", desc: "中国电影博物馆", tags: ["权威"] },
  { title: "国家电影局", url: "https://www.chinafilm.gov.cn", desc: "国家电影局", tags: ["权威"] },
  { title: "国家广播电视总局", url: "https://www.nrta.gov.cn", desc: "国家广播电视总局", tags: ["权威"] },
  { title: "央视网", url: "https://www.cctv.com", desc: "央视网", tags: ["权威"] },
  { title: "新华社", url: "https://www.news.cn", desc: "新华社", tags: ["权威"] },
  { title: "人民日报", url: "https://www.people.com.cn", desc: "人民日报", tags: ["权威"] },
  { title: "光明网", url: "https://www.gmw.cn", desc: "光明网", tags: ["权威"] },
  { title: "中国新闻网", url: "https://www.chinanews.com.cn", desc: "中国新闻网", tags: ["权威"] },
  { title: "澎湃新闻", url: "https://www.thepaper.cn", desc: "澎湃新闻", tags: ["权威"] },
  { title: "界面新闻", url: "https://www.jiemian.com", desc: "界面新闻", tags: ["权威"] },
  { title: "第一财经", url: "https://www.yicai.com", desc: "第一财经", tags: ["权威"] },
  { title: "财新", url: "https://www.caixin.com", desc: "财新", tags: ["权威"] },
  { title: "三联生活周刊", url: "https://www.lifeweek.com.cn", desc: "三联生活周刊", tags: ["权威"] },
  { title: "南方周末", url: "https://www.infzm.com", desc: "南方周末", tags: ["权威"] },
  { title: "新京报", url: "https://www.bjnews.com.cn", desc: "新京报", tags: ["权威"] },
  { title: "北京日报", url: "https://www.bjd.com.cn", desc: "北京日报", tags: ["权威"] },
  { title: "文汇报", url: "https://www.whb.cn", desc: "文汇报", tags: ["权威"] },
  { title: "猫眼电影", url: "https://www.maoyan.com", desc: "猫眼电影", tags: ["权威"] },
  { title: "淘票票", url: "https://www.taopiaopiao.com", desc: "淘票票", tags: ["权威"] },
  { title: "时光网", url: "https://www.mtime.com", desc: "时光网", tags: ["权威"] },
  { title: "1905电影网", url: "https://www.1905.com", desc: "1905电影网", tags: ["权威"] },
  { title: "爱奇艺", url: "https://www.iqiyi.com", desc: "爱奇艺", tags: ["权威"] },
  { title: "腾讯视频", url: "https://v.qq.com", desc: "腾讯视频", tags: ["权威"] },
  { title: "优酷", url: "https://www.youku.com", desc: "优酷", tags: ["权威"] },
  { title: "芒果TV", url: "https://www.mgtv.com", desc: "芒果TV", tags: ["权威"] },
  { title: "搜狐视频", url: "https://tv.sohu.com", desc: "搜狐视频", tags: ["权威"] },
  { title: "西瓜视频", url: "https://www.ixigua.com", desc: "西瓜视频", tags: ["权威"] },
  { title: "咪咕视频", url: "https://www.miguvideo.com", desc: "咪咕视频", tags: ["权威"] },
  { title: "欢喜首映", url: "https://www.huanxi.com", desc: "欢喜首映", tags: ["权威"] },
  { title: "Netflix", url: "https://www.netflix.com", desc: "Netflix", tags: ["权威"] },
  { title: "YouTube", url: "https://www.youtube.com", desc: "YouTube", tags: ["权威"] },
  { title: "Hulu", url: "https://www.hulu.com", desc: "Hulu", tags: ["权威"] },
  { title: "Disney+", url: "https://www.disneyplus.com", desc: "Disney+", tags: ["权威"] },
  { title: "HBO", url: "https://www.hbo.com", desc: "HBO", tags: ["权威"] },
  { title: "Max", url: "https://www.max.com", desc: "Max", tags: ["权威"] },
  { title: "Prime Video", url: "https://www.primevideo.com", desc: "Prime Video", tags: ["权威"] },
  { title: "Apple TV", url: "https://tv.apple.com", desc: "Apple TV", tags: ["权威"] },
  { title: "Paramount+", url: "https://www.paramountplus.com", desc: "Paramount+", tags: ["权威"] },
  { title: "Peacock", url: "https://www.peacocktv.com", desc: "Peacock", tags: ["权威"] },
  { title: "BBC iPlayer", url: "https://www.bbc.co.uk", desc: "BBC iPlayer", tags: ["权威"] },
  { title: "Channel 4", url: "https://www.channel4.com", desc: "Channel 4", tags: ["权威"] },
  { title: "ITV", url: "https://www.itv.com", desc: "ITV", tags: ["权威"] },
  { title: "PBS", url: "https://www.pbs.org", desc: "PBS", tags: ["权威"] },
  { title: "NHK", url: "https://www.nhk.or.jp", desc: "NHK", tags: ["权威"] },
  { title: "富士电视台", url: "https://www.fujitv.co.jp", desc: "富士电视台", tags: ["权威"] },
  { title: "TBS电视台", url: "https://www.tbs.co.jp", desc: "TBS电视台", tags: ["权威"] },
  { title: "日本电视台", url: "https://www.ntv.co.jp", desc: "日本电视台", tags: ["权威"] },
  { title: "朝日电视台", url: "https://www.tv-asahi.co.jp", desc: "朝日电视台", tags: ["权威"] },
  { title: "东京电视台", url: "https://www.tv-tokyo.co.jp", desc: "东京电视台", tags: ["权威"] },
  { title: "KBS", url: "https://www.kbs.co.kr", desc: "KBS", tags: ["权威"] },
  { title: "MBC", url: "https://www.mbc.co.kr", desc: "MBC", tags: ["权威"] },
  { title: "SBS", url: "https://www.sbs.co.kr", desc: "SBS", tags: ["权威"] },
  { title: "JTBC", url: "https://www.jtbc.co.kr", desc: "JTBC", tags: ["权威"] },
  { title: "Rakuten Viki", url: "https://www.viki.com", desc: "Rakuten Viki", tags: ["权威"] },
  { title: "Tubi", url: "https://tubitv.com", desc: "Tubi", tags: ["权威"] },
  { title: "Pluto TV", url: "https://pluto.tv", desc: "Pluto TV", tags: ["权威"] },
  { title: "MUBI", url: "https://mubi.com", desc: "MUBI", tags: ["权威"] },
  { title: "标准收藏", url: "https://www.criterion.com", desc: "标准收藏", tags: ["权威"] },
  { title: "Kanopy", url: "https://www.kanopy.com", desc: "Kanopy", tags: ["权威"] },
  { title: "Hoopla", url: "https://www.hoopladigital.com", desc: "Hoopla", tags: ["权威"] },
  { title: "JustWatch", url: "https://www.justwatch.com", desc: "JustWatch", tags: ["权威"] },
  { title: "TCM", url: "https://www.tcm.com", desc: "TCM", tags: ["权威"] },
  { title: "UCLA影视资料馆", url: "https://www.cinema.ucla.edu", desc: "UCLA影视资料馆", tags: ["权威"] },
  { title: "乔治·伊士曼博物馆", url: "https://www.eastman.org", desc: "乔治·伊士曼博物馆", tags: ["权威"] },
  { title: "Eye电影博物馆", url: "https://www.eyefilm.nl", desc: "Eye电影博物馆", tags: ["权威"] },
  { title: "法国电影资料馆", url: "https://www.cinematheque.fr", desc: "法国电影资料馆", tags: ["权威"] },
  { title: "德国电影资料馆", url: "https://www.deutsche-kinemathek.de", desc: "德国电影资料馆", tags: ["权威"] },
  { title: "博洛尼亚电影资料馆", url: "https://www.cinetecadibologna.it", desc: "博洛尼亚电影资料馆", tags: ["权威"] },
  { title: "Variety", url: "https://variety.com", desc: "Variety", tags: ["权威"] },
  { title: "好莱坞报道", url: "https://www.hollywoodreporter.com", desc: "好莱坞报道", tags: ["权威"] },
  { title: "Deadline", url: "https://deadline.com", desc: "Deadline", tags: ["权威"] },
  { title: "IndieWire", url: "https://www.indiewire.com", desc: "IndieWire", tags: ["权威"] },
  { title: "Film Comment", url: "https://www.filmcomment.com", desc: "Film Comment", tags: ["权威"] },
  { title: "电影手册", url: "https://www.cahiersducinema.com", desc: "电影手册", tags: ["权威"] },
  { title: "Roger Ebert", url: "https://www.rogerebert.com", desc: "Roger Ebert", tags: ["权威"] },
]);
