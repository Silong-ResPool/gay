/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：音乐表演（分类 id：u-l）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-l.js
 */

SL_DATA.category("u-l", [
  { title: "Spotify", url: "https://www.spotify.com", desc: "Spotify", tags: ["权威"] },
  { title: "Apple Music", url: "https://music.apple.com", desc: "Apple Music", tags: ["权威"] },
  { title: "YouTube Music", url: "https://music.youtube.com", desc: "YouTube Music", tags: ["权威"] },
  { title: "SoundCloud", url: "https://soundcloud.com", desc: "SoundCloud", tags: ["权威"] },
  { title: "Bandcamp", url: "https://bandcamp.com", desc: "Bandcamp", tags: ["权威"] },
  { title: "Deezer", url: "https://www.deezer.com", desc: "Deezer", tags: ["权威"] },
  { title: "Tidal", url: "https://tidal.com", desc: "Tidal", tags: ["权威"] },
  { title: "Amazon Music", url: "https://music.amazon.com", desc: "Amazon Music", tags: ["权威"] },
  { title: "Last.fm", url: "https://www.last.fm", desc: "Last.fm", tags: ["权威"] },
  { title: "网易云音乐", url: "https://music.163.com", desc: "网易云音乐", tags: ["权威"] },
  { title: "环球音乐", url: "https://www.universalmusic.com", desc: "环球音乐", tags: ["权威"] },
  { title: "索尼音乐", url: "https://www.sonymusic.com", desc: "索尼音乐", tags: ["权威"] },
  { title: "华纳音乐", url: "https://www.warnermusic.com", desc: "华纳音乐", tags: ["权威"] },
  { title: "德意志留声机", url: "https://www.deutschegrammophon.com", desc: "德意志留声机", tags: ["权威"] },
  { title: "Naxos", url: "https://www.naxos.com", desc: "Naxos", tags: ["权威"] },
  { title: "Sub Pop", url: "https://www.subpop.com", desc: "Sub Pop", tags: ["权威"] },
  { title: "Blue Note", url: "https://www.bluenote.com", desc: "Blue Note", tags: ["权威"] },
  { title: "摩登天空", url: "https://www.modernsky.com", desc: "摩登天空", tags: ["权威"] },
  { title: "Billboard", url: "https://www.billboard.com", desc: "Billboard", tags: ["权威"] },
  { title: "滚石杂志", url: "https://www.rollingstone.com", desc: "滚石杂志", tags: ["权威"] },
  { title: "NME", url: "https://www.nme.com", desc: "NME", tags: ["权威"] },
  { title: "Pitchfork", url: "https://pitchfork.com", desc: "Pitchfork", tags: ["权威"] },
  { title: "AllMusic", url: "https://www.allmusic.com", desc: "AllMusic", tags: ["权威"] },
  { title: "Mojo", url: "https://www.mojo4music.com", desc: "Mojo", tags: ["权威"] },
  { title: "Uncut", url: "https://www.uncut.co.uk", desc: "Uncut", tags: ["权威"] },
  { title: "Kerrang!", url: "https://www.kerrang.com", desc: "Kerrang!", tags: ["权威"] },
  { title: "Classic FM", url: "https://www.classicfm.com", desc: "Classic FM", tags: ["权威"] },
  { title: "NPR Music", url: "https://www.npr.org", desc: "NPR Music", tags: ["权威"] },
  { title: "Discogs", url: "https://www.discogs.com", desc: "Discogs", tags: ["权威"] },
  { title: "MusicBrainz", url: "https://musicbrainz.org", desc: "MusicBrainz", tags: ["权威"] },
  { title: "Rate Your Music", url: "https://rateyourmusic.com", desc: "Rate Your Music", tags: ["权威"] },
  { title: "Genius", url: "https://genius.com", desc: "Genius", tags: ["权威"] },
  { title: "IMSLP", url: "https://imslp.org", desc: "IMSLP", tags: ["权威"] },
  { title: "Musopen", url: "https://musopen.org", desc: "Musopen", tags: ["权威"] },
  { title: "ChoralWiki", url: "https://www.cpdl.org", desc: "ChoralWiki", tags: ["权威"] },
  { title: "Mutopia", url: "https://www.mutopiaproject.org", desc: "Mutopia", tags: ["权威"] },
  { title: "中国音乐家协会", url: "https://www.chnmusic.org", desc: "中国音乐家协会", tags: ["权威"] },
  { title: "中央音乐学院", url: "https://www.ccom.edu.cn", desc: "中央音乐学院", tags: ["权威"] },
  { title: "上海音乐学院", url: "https://www.shcmusic.edu.cn", desc: "上海音乐学院", tags: ["权威"] },
  { title: "中国音乐学院", url: "https://www.ccmusic.edu.cn", desc: "中国音乐学院", tags: ["权威"] },
  { title: "国际唱片业协会", url: "https://www.ifpi.org", desc: "国际唱片业协会", tags: ["权威"] },
  { title: "Recording Academy", url: "https://www.grammy.com", desc: "Recording Academy", tags: ["权威"] },
  { title: "中国音乐著作权协会", url: "https://www.mcsc.com.cn", desc: "中国音乐著作权协会", tags: ["权威"] },
  { title: "中国交响乐团", url: "https://www.cnso.com.cn", desc: "中国交响乐团", tags: ["权威"] },
  { title: "上海交响乐团", url: "https://www.shsymphony.com", desc: "上海交响乐团", tags: ["权威"] },
  { title: "广州交响乐团", url: "https://www.gso.org.cn", desc: "广州交响乐团", tags: ["权威"] },
  { title: "柏林爱乐乐团", url: "https://www.berliner-philharmoniker.de", desc: "柏林爱乐乐团", tags: ["权威"] },
  { title: "维也纳爱乐乐团", url: "https://www.wienerphilharmoniker.at", desc: "维也纳爱乐乐团", tags: ["权威"] },
  { title: "纽约爱乐乐团", url: "https://nyphil.org", desc: "纽约爱乐乐团", tags: ["权威"] },
  { title: "芝加哥交响乐团", url: "https://www.cso.org", desc: "芝加哥交响乐团", tags: ["权威"] },
  { title: "波士顿交响乐团", url: "https://www.bso.org", desc: "波士顿交响乐团", tags: ["权威"] },
  { title: "伦敦交响乐团", url: "https://www.lso.co.uk", desc: "伦敦交响乐团", tags: ["权威"] },
  { title: "费城管弦乐团", url: "https://www.philorch.org", desc: "费城管弦乐团", tags: ["权威"] },
  { title: "洛杉矶爱乐乐团", url: "https://www.laphil.com", desc: "洛杉矶爱乐乐团", tags: ["权威"] },
  { title: "马林斯基剧院", url: "https://www.mariinsky.ru", desc: "马林斯基剧院", tags: ["权威"] },
  { title: "大都会歌剧院", url: "https://www.metopera.org", desc: "大都会歌剧院", tags: ["权威"] },
  { title: "斯卡拉歌剧院", url: "https://www.teatroallascala.org", desc: "斯卡拉歌剧院", tags: ["权威"] },
  { title: "维也纳国家歌剧院", url: "https://www.wiener-staatsoper.at", desc: "维也纳国家歌剧院", tags: ["权威"] },
  { title: "英国皇家歌剧院", url: "https://www.roh.org.uk", desc: "英国皇家歌剧院", tags: ["权威"] },
  { title: "国家大剧院", url: "https://www.chncpa.org", desc: "国家大剧院", tags: ["权威"] },
  { title: "卡内基音乐厅", url: "https://www.carnegiehall.org", desc: "卡内基音乐厅", tags: ["权威"] },
  { title: "林肯中心", url: "https://www.lincolncenter.org", desc: "林肯中心", tags: ["权威"] },
  { title: "肯尼迪中心", url: "https://www.kennedy-center.org", desc: "肯尼迪中心", tags: ["权威"] },
  { title: "皇家阿尔伯特音乐厅", url: "https://www.royalalberthall.com", desc: "皇家阿尔伯特音乐厅", tags: ["权威"] },
  { title: "维也纳音乐厅", url: "https://www.musikverein.at", desc: "维也纳音乐厅", tags: ["权威"] },
  { title: "上海东方艺术中心", url: "https://www.shoac.com.cn", desc: "上海东方艺术中心", tags: ["权威"] },
  { title: "广州大剧院", url: "https://www.gzdjy.org", desc: "广州大剧院", tags: ["权威"] },
  { title: "格拉斯顿伯里音乐节", url: "https://www.glastonburyfestivals.co.uk", desc: "格拉斯顿伯里音乐节", tags: ["权威"] },
  { title: "Coachella", url: "https://www.coachella.com", desc: "Coachella", tags: ["权威"] },
  { title: "Tomorrowland", url: "https://www.tomorrowland.com", desc: "Tomorrowland", tags: ["权威"] },
  { title: "Ultra Music Festival", url: "https://ultramusicfestival.com", desc: "Ultra Music Festival", tags: ["权威"] },
  { title: "EDC", url: "https://www.electricdaisycarnival.com", desc: "EDC", tags: ["权威"] },
  { title: "Lollapalooza", url: "https://www.lollapalooza.com", desc: "Lollapalooza", tags: ["权威"] },
  { title: "SXSW", url: "https://www.sxsw.com", desc: "SXSW", tags: ["权威"] },
  { title: "萨尔茨堡音乐节", url: "https://www.salzburgerfestspiele.at", desc: "萨尔茨堡音乐节", tags: ["权威"] },
  { title: "拜罗伊特音乐节", url: "https://www.bayreuther-festspiele.de", desc: "拜罗伊特音乐节", tags: ["权威"] },
  { title: "卢塞恩音乐节", url: "https://www.lucernefestival.ch", desc: "卢塞恩音乐节", tags: ["权威"] },
  { title: "中国国家芭蕾舞团", url: "https://www.nbc.org.cn", desc: "中国国家芭蕾舞团", tags: ["权威"] },
  { title: "上海芭蕾舞团", url: "https://www.shanghaiballet.com", desc: "上海芭蕾舞团", tags: ["权威"] },
  { title: "纽约城市芭蕾舞团", url: "https://www.nycballet.com", desc: "纽约城市芭蕾舞团", tags: ["权威"] },
  { title: "旧金山芭蕾舞团", url: "https://www.sfballet.org", desc: "旧金山芭蕾舞团", tags: ["权威"] },
  { title: "云门舞集", url: "https://www.cloudgate.org.tw", desc: "云门舞集", tags: ["权威"] },
  { title: "中国戏曲学院", url: "https://www.nacta.edu.cn", desc: "中国戏曲学院", tags: ["权威"] },
  { title: "中国国家京剧院", url: "https://www.cnpoc.cn", desc: "中国国家京剧院", tags: ["权威"] },
  { title: "北京人民艺术剧院", url: "https://www.bjry.com", desc: "北京人民艺术剧院", tags: ["权威"] },
  { title: "上海话剧艺术中心", url: "https://www.china-drama.com", desc: "上海话剧艺术中心", tags: ["权威"] },
  { title: "皇家莎士比亚剧团", url: "https://www.rsc.org.uk", desc: "皇家莎士比亚剧团", tags: ["权威"] },
  { title: "英国国家剧院", url: "https://www.nationaltheatre.org.uk", desc: "英国国家剧院", tags: ["权威"] },
  { title: "施坦威", url: "https://www.steinway.com", desc: "施坦威", tags: ["权威"] },
  { title: "雅马哈", url: "https://www.yamaha.com", desc: "雅马哈", tags: ["权威"] },
  { title: "Fender", url: "https://www.fender.com", desc: "Fender", tags: ["权威"] },
  { title: "Gibson", url: "https://www.gibson.com", desc: "Gibson", tags: ["权威"] },
  { title: "Kawai", url: "https://www.kawai-global.com", desc: "Kawai", tags: ["权威"] },
  { title: "Roland", url: "https://www.roland.com", desc: "Roland", tags: ["权威"] },
  { title: "Shure", url: "https://www.shure.com", desc: "Shure", tags: ["权威"] },
  { title: "QQ音乐", url: "https://y.qq.com", desc: "QQ音乐", tags: ["权威"] },
  { title: "酷狗音乐", url: "https://www.kugou.com", desc: "酷狗音乐", tags: ["权威"] },
  { title: "BBC Radio 3", url: "https://www.bbc.co.uk", desc: "BBC Radio 3", tags: ["权威"] },
  { title: "WQXR", url: "https://www.wqxr.org", desc: "WQXR", tags: ["权威"] },
  { title: "Beggars Group", url: "https://www.beggars.com", desc: "Beggars Group", tags: ["权威"] },
]);
