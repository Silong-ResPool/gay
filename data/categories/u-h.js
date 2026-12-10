/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：文学出版（分类 id：u-h）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-h.js
 */

SL_DATA.category("u-h", [
  { title: "Project Gutenberg", url: "https://www.gutenberg.org", desc: "Project Gutenberg", tags: ["权威"] },
  { title: "Internet Archive", url: "https://archive.org", desc: "Internet Archive", tags: ["权威"] },
  { title: "Open Library", url: "https://openlibrary.org", desc: "Open Library", tags: ["权威"] },
  { title: "Standard Ebooks", url: "https://standardebooks.org", desc: "Standard Ebooks", tags: ["权威"] },
  { title: "维基文库", url: "https://wikisource.org", desc: "维基文库", tags: ["权威"] },
  { title: "美国国会图书馆", url: "https://www.loc.gov", desc: "美国国会图书馆", tags: ["权威"] },
  { title: "大英图书馆", url: "https://www.bl.uk", desc: "大英图书馆", tags: ["权威"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn", desc: "中国国家图书馆", tags: ["权威"] },
  { title: "上海图书馆", url: "https://www.library.sh.cn", desc: "上海图书馆", tags: ["权威"] },
  { title: "首都图书馆", url: "https://www.clcn.net.cn", desc: "首都图书馆", tags: ["权威"] },
  { title: "深圳图书馆", url: "https://www.szlib.org.cn", desc: "深圳图书馆", tags: ["权威"] },
  { title: "广州图书馆", url: "https://www.gzlib.org.cn", desc: "广州图书馆", tags: ["权威"] },
  { title: "杭州图书馆", url: "https://www.hzlib.net", desc: "杭州图书馆", tags: ["权威"] },
  { title: "南京图书馆", url: "https://www.jslib.org.cn", desc: "南京图书馆", tags: ["权威"] },
  { title: "四川省图书馆", url: "https://www.sclib.org", desc: "四川省图书馆", tags: ["权威"] },
  { title: "湖北省图书馆", url: "https://www.hblibrary.cn", desc: "湖北省图书馆", tags: ["权威"] },
  { title: "纽约公共图书馆", url: "https://www.nypl.org", desc: "纽约公共图书馆", tags: ["权威"] },
  { title: "哈佛大学图书馆", url: "https://library.harvard.edu", desc: "哈佛大学图书馆", tags: ["权威"] },
  { title: "牛津大学博德利图书馆", url: "https://www.bodleian.ox.ac.uk", desc: "牛津大学博德利图书馆", tags: ["权威"] },
  { title: "剑桥大学图书馆", url: "https://www.lib.cam.ac.uk", desc: "剑桥大学图书馆", tags: ["权威"] },
  { title: "耶鲁大学图书馆", url: "https://web.library.yale.edu", desc: "耶鲁大学图书馆", tags: ["权威"] },
  { title: "普林斯顿大学图书馆", url: "https://library.princeton.edu", desc: "普林斯顿大学图书馆", tags: ["权威"] },
  { title: "斯坦福大学图书馆", url: "https://library.stanford.edu", desc: "斯坦福大学图书馆", tags: ["权威"] },
  { title: "麻省理工学院图书馆", url: "https://libraries.mit.edu", desc: "麻省理工学院图书馆", tags: ["权威"] },
  { title: "法国国家图书馆", url: "https://www.bnf.fr", desc: "法国国家图书馆", tags: ["权威"] },
  { title: "德国国家图书馆", url: "https://www.dnb.de", desc: "德国国家图书馆", tags: ["权威"] },
  { title: "日本国立国会图书馆", url: "https://www.ndl.go.jp", desc: "日本国立国会图书馆", tags: ["权威"] },
  { title: "俄罗斯国家图书馆", url: "https://www.rsl.ru", desc: "俄罗斯国家图书馆", tags: ["权威"] },
  { title: "澳大利亚国家图书馆", url: "https://www.nla.gov.au", desc: "澳大利亚国家图书馆", tags: ["权威"] },
  { title: "加拿大图书馆与档案馆", url: "https://library-archives.canada.ca", desc: "加拿大图书馆与档案馆", tags: ["权威"] },
  { title: "Europeana", url: "https://www.europeana.eu", desc: "Europeana", tags: ["权威"] },
  { title: "美国数字公共图书馆", url: "https://dp.la", desc: "美国数字公共图书馆", tags: ["权威"] },
  { title: "HathiTrust", url: "https://www.hathitrust.org", desc: "HathiTrust", tags: ["权威"] },
  { title: "诗歌基金会", url: "https://www.poetryfoundation.org", desc: "诗歌基金会", tags: ["权威"] },
  { title: "诗歌档案馆", url: "https://poetryarchive.org", desc: "诗歌档案馆", tags: ["权威"] },
  { title: "美国诗人学会", url: "https://poets.org", desc: "美国诗人学会", tags: ["权威"] },
  { title: "英国诗歌协会", url: "https://poetrysociety.org.uk", desc: "英国诗歌协会", tags: ["权威"] },
  { title: "中国诗歌网", url: "https://www.zgshige.com", desc: "中国诗歌网", tags: ["权威"] },
  { title: "中国作家网", url: "https://www.chinawriter.com.cn", desc: "中国作家网", tags: ["权威"] },
  { title: "中国文联", url: "https://www.cflac.org.cn", desc: "中国文联", tags: ["权威"] },
  { title: "中国出版集团", url: "https://www.cnpubg.com", desc: "中国出版集团", tags: ["权威"] },
  { title: "中国出版协会", url: "https://www.pac.org.cn", desc: "中国出版协会", tags: ["权威"] },
  { title: "国家新闻出版署", url: "https://www.nppa.gov.cn", desc: "国家新闻出版署", tags: ["权威"] },
  { title: "人民出版社", url: "https://www.ppph.com", desc: "人民出版社", tags: ["权威"] },
  { title: "商务印书馆", url: "https://www.cp.com.cn", desc: "商务印书馆", tags: ["权威"] },
  { title: "中华书局", url: "https://www.zhbc.com.cn", desc: "中华书局", tags: ["权威"] },
  { title: "三联书店", url: "https://www.sdxjpc.com", desc: "三联书店", tags: ["权威"] },
  { title: "中信出版集团", url: "https://www.citicpub.com", desc: "中信出版集团", tags: ["权威"] },
  { title: "人民文学出版社", url: "https://www.rw-cn.com", desc: "人民文学出版社", tags: ["权威"] },
  { title: "上海译文出版社", url: "https://www.stph.com.cn", desc: "上海译文出版社", tags: ["权威"] },
  { title: "译林出版社", url: "https://www.yilin.com", desc: "译林出版社", tags: ["权威"] },
  { title: "广西师范大学出版社", url: "https://www.bbtpress.com", desc: "广西师范大学出版社", tags: ["权威"] },
  { title: "北京大学出版社", url: "https://www.pup.cn", desc: "北京大学出版社", tags: ["权威"] },
  { title: "清华大学出版社", url: "https://www.tup.com.cn", desc: "清华大学出版社", tags: ["权威"] },
  { title: "机械工业出版社", url: "https://www.cmpbook.com", desc: "机械工业出版社", tags: ["权威"] },
  { title: "电子工业出版社", url: "https://www.phei.com.cn", desc: "电子工业出版社", tags: ["权威"] },
  { title: "科学出版社", url: "https://www.sciencep.com", desc: "科学出版社", tags: ["权威"] },
  { title: "高等教育出版社", url: "https://www.hep.com.cn", desc: "高等教育出版社", tags: ["权威"] },
  { title: "人民教育出版社", url: "https://www.pep.com.cn", desc: "人民教育出版社", tags: ["权威"] },
  { title: "企鹅兰登", url: "https://www.penguinrandomhouse.com", desc: "企鹅兰登", tags: ["权威"] },
  { title: "哈珀柯林斯", url: "https://www.harpercollins.com", desc: "哈珀柯林斯", tags: ["权威"] },
  { title: "西蒙与舒斯特", url: "https://www.simonandschuster.com", desc: "西蒙与舒斯特", tags: ["权威"] },
  { title: "阿歇特出版", url: "https://www.hachette.com", desc: "阿歇特出版", tags: ["权威"] },
  { title: "麦克米伦", url: "https://us.macmillan.com", desc: "麦克米伦", tags: ["权威"] },
  { title: "布鲁姆斯伯里", url: "https://www.bloomsbury.com", desc: "布鲁姆斯伯里", tags: ["权威"] },
  { title: "牛津大学出版社", url: "https://global.oup.com", desc: "牛津大学出版社", tags: ["权威"] },
  { title: "剑桥大学出版社", url: "https://www.cambridge.org", desc: "剑桥大学出版社", tags: ["权威"] },
  { title: "施普林格·自然", url: "https://www.springernature.com", desc: "施普林格·自然", tags: ["权威"] },
  { title: "培生", url: "https://www.pearson.com", desc: "培生", tags: ["权威"] },
  { title: "麦格劳希尔", url: "https://www.mheducation.com", desc: "麦格劳希尔", tags: ["权威"] },
  { title: "学乐出版", url: "https://www.scholastic.com", desc: "学乐出版", tags: ["权威"] },
  { title: "DK出版", url: "https://www.dk.com", desc: "DK出版", tags: ["权威"] },
  { title: "诺顿出版", url: "https://wwnorton.com", desc: "诺顿出版", tags: ["权威"] },
  { title: "费伯出版社", url: "https://www.faber.co.uk", desc: "费伯出版社", tags: ["权威"] },
  { title: "Goodreads", url: "https://www.goodreads.com", desc: "Goodreads", tags: ["权威"] },
  { title: "LibraryThing", url: "https://www.librarything.com", desc: "LibraryThing", tags: ["权威"] },
  { title: "The StoryGraph", url: "https://www.thestorygraph.com", desc: "The StoryGraph", tags: ["权威"] },
  { title: "柯克斯书评", url: "https://www.kirkusreviews.com", desc: "柯克斯书评", tags: ["权威"] },
  { title: "出版人周刊", url: "https://www.publishersweekly.com", desc: "出版人周刊", tags: ["权威"] },
  { title: "纽约书评", url: "https://www.nybooks.com", desc: "纽约书评", tags: ["权威"] },
  { title: "伦敦书评", url: "https://www.lrb.co.uk", desc: "伦敦书评", tags: ["权威"] },
  { title: "巴黎评论", url: "https://www.theparisreview.org", desc: "巴黎评论", tags: ["权威"] },
  { title: "Granta", url: "https://granta.com", desc: "Granta", tags: ["权威"] },
  { title: "文学中心", url: "https://lithub.com", desc: "文学中心", tags: ["权威"] },
  { title: "Electric Literature", url: "https://electricliterature.com", desc: "Electric Literature", tags: ["权威"] },
  { title: "The Millions", url: "https://themillions.com", desc: "The Millions", tags: ["权威"] },
  { title: "无国界文字", url: "https://www.wordswithoutborders.org", desc: "无国界文字", tags: ["权威"] },
  { title: "Asymptote", url: "https://www.asymptotejournal.com", desc: "Asymptote", tags: ["权威"] },
  { title: "豆瓣读书", url: "https://book.douban.com", desc: "豆瓣读书", tags: ["权威"] },
  { title: "当当", url: "https://www.dangdang.com", desc: "当当", tags: ["权威"] },
  { title: "京东图书", url: "https://book.jd.com", desc: "京东图书", tags: ["权威"] },
  { title: "微信读书", url: "https://weread.qq.com", desc: "微信读书", tags: ["权威"] },
  { title: "起点中文网", url: "https://www.qidian.com", desc: "起点中文网", tags: ["权威"] },
  { title: "晋江文学城", url: "https://www.jjwxc.net", desc: "晋江文学城", tags: ["权威"] },
  { title: "番茄小说", url: "https://fanqienovel.com", desc: "番茄小说", tags: ["权威"] },
  { title: "掌阅", url: "https://www.zhangyue.com", desc: "掌阅", tags: ["权威"] },
  { title: "汉典", url: "https://www.zdic.net", desc: "汉典", tags: ["权威"] },
  { title: "古诗文网", url: "https://www.gushiwen.cn", desc: "古诗文网", tags: ["权威"] },
  { title: "中国哲学书电子化计划", url: "https://ctext.org", desc: "中国哲学书电子化计划", tags: ["权威"] },
  { title: "DOAB", url: "https://www.doabooks.org", desc: "DOAB", tags: ["权威"] },
]);
