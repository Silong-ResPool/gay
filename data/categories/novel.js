/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：小说资源（分类 id：novel）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/novel.js
 */

SL_DATA.category("novel", [
  { title: "LINPX", url: "https://furrynovel.ink/pixiv/tags", desc: "全站标签小说资源平台，提供按标签分类的小说作品", tags: ["标签分类系统", "小说资源丰富", "社区交流功能", "持续更新维护"] },
  { title: "笔趣阁", url: "https://www.biquge.com/", desc: "热门小说阅读下载平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "纵横中文网", url: "https://www.zongheng.com/", desc: "中文网络文学平台，男频玄幻、历史与都市题材连载丰富。", tags: ["男频为主", "题材丰富", "中文"] },
  { title: "17K小说网", url: "https://www.17k.com/", desc: "中文原创小说平台，提供签约连载、稿费体系与新人作者扶持。", tags: ["原创小说", "作者扶持", "中文"] },
  { title: "红袖添香", url: "https://www.hongxiu.com/", desc: "女性向原创文学站，言情小说与短篇作品分类细致。", tags: ["女性向", "言情为主", "中文"] },
  { title: "刺猬猫阅读", url: "https://www.ciweimao.com/", desc: "二次元与同人向小说平台，轻小说风格作品集中，支持弹幕式评论。", tags: ["二次元", "轻小说", "弹幕评论"] },
  { title: "七猫中文网", url: "https://www.qimao.com/", desc: "免费小说阅读平台，正版授权作品多，支持听书与离线缓存。", tags: ["免费阅读", "听书功能", "正版"] },
  { title: "多看阅读", url: "https://www.duokan.com/", desc: "小米旗下阅读应用，排版精美，支持EPUB与PDF导入阅读。", tags: ["排版精美", "格式导入", "免费"] },
  { title: "塔读文学", url: "https://www.tadu.com/", desc: "中文原创小说平台，主打免费阅读与广告分成模式。", tags: ["原创小说", "免费阅读", "中文"] },
  { title: "优书网", url: "https://www.yousuu.com/", desc: "中文网络小说书评与评分站，可查作品口碑与读者讨论。", tags: ["书评评分", "口碑查询", "中文"] },
  { title: "龙的天空", url: "https://www.lkong.net/", desc: "中文网络文学老牌论坛，作者与读者在此讨论行业与作品。", tags: ["老牌论坛", "作者社区", "中文"] },
  { title: "磨铁中文网", url: "https://www.motie.com/", desc: "中文原创文学平台，悬疑、言情与影视改编作品较多。", tags: ["原创文学", "悬疑言情", "中文"] },
  { title: "孔夫子旧书网", url: "https://www.kongfz.com/", desc: "二手书与古籍交易平台，绝版书与旧期刊资源丰富。", tags: ["二手书", "古籍旧刊", "中文"] },
  { title: "中国图书网", url: "https://www.bookschina.com/", desc: "国内图书电商，折扣力度大，可淘到低价正版图书。", tags: ["折扣大", "正版图书", "中文"] },
  { title: "文轩网", url: "https://www.winxuan.com/", desc: "新华文轩的图书电商，出版新书与教材齐全，配送覆盖全国。", tags: ["新华书店", "教材齐全", "正版"] },
  { title: "书格", url: "https://www.shuge.org/", desc: "数字古籍图书馆，提供高清古籍扫描件免费下载与在线阅读。", tags: ["数字古籍", "高清扫描", "免费"] },
  { title: "国学网", url: "https://www.guoxue.com/", desc: "国学典籍与研究资料站，收录经史子集原文及学术文章。", tags: ["国学典籍", "学术文章", "中文"] },
  { title: "中华典藏", url: "https://www.zhonghuadiancang.com/", desc: "中文古籍在线阅读站，收录经史子集与方志，支持全文检索。", tags: ["古籍全文", "方志收录", "免费"] },
  { title: "维基文库", url: "https://zh.wikisource.org/", desc: "维基媒体旗下自由文本库，收录公版典籍、法律文献与历史资料。", tags: ["公版典籍", "自由授权", "多语言"] },
  { title: "汉籍リポジトリ", url: "https://www.kanripo.org/", desc: "京都大学等机构共建的汉籍全文影像库，可检索与浏览古籍原卷。", tags: ["汉籍影像", "机构共建", "免费"] },
  { title: "ManyBooks", url: "https://manybooks.net/", desc: "免费电子书下载站，收录公版小说与非虚构作品，格式齐全。", tags: ["免费下载", "多种格式", "公版"] },
  { title: "Feedbooks", url: "https://www.feedbooks.com/", desc: "公版电子书与自出版作品平台，可按题材与语言筛选下载。", tags: ["公版书", "自出版", "免费"] },
  { title: "OverDrive", url: "https://www.overdrive.com/", desc: "图书馆电子书借阅服务，凭借书证可借电子书与有声书。", tags: ["图书馆借阅", "有声书", "免费"] },
  { title: "Loyal Books", url: "https://www.loyalbooks.com/", desc: "免费公版有声书与电子书站点，按作者与题材整理。", tags: ["有声书", "公版资源", "免费"] },
  { title: "LibriVox", url: "https://librivox.org/", desc: "志愿者录制的公版有声书库，可免费下载收听经典作品。", tags: ["有声书", "志愿者录制", "免费"] },
  { title: "Bartleby", url: "https://www.bartleby.com/", desc: "收录经典文学与参考工具书的免费全文站，适合查阅原文。", tags: ["经典文学", "全文查阅", "免费"] },
  { title: "Online Literature", url: "https://www.online-literature.com/", desc: "英文经典文学在线阅读站，按作者与作品整理免费全文。", tags: ["英文经典", "按作者归档", "免费"] },
  { title: "Faded Page", url: "https://www.fadedpage.com/", desc: "加拿大公版电子书项目，收录大量二十世纪作品，可免费下载。", tags: ["公版电子书", "加拿大项目", "免费"] },
  { title: "Calibre", url: "https://calibre-ebook.com/", desc: "开源电子书管理工具官网，可转换格式、编辑元数据并推送阅读器。", tags: ["电子书管理", "格式转换", "开源"] },
  { title: "Sigil", url: "https://sigil-ebook.com/", desc: "开源EPUB编辑器，支持所见即所得排版与代码级调整。", tags: ["EPUB编辑", "所见即所得", "开源"] },
  { title: "FBReader", url: "https://fbreader.org/", desc: "跨平台电子书阅读器，支持EPUB、MOBI等多种格式与在线书库。", tags: ["多格式", "跨平台", "免费"] },
  { title: "Koodo Reader", url: "https://www.koodoreader.com/", desc: "开源跨平台电子书阅读器，支持EPUB与PDF，界面现代简洁。", tags: ["开源阅读器", "EPUB支持", "界面现代"] },
  { title: "SumatraPDF", url: "https://www.sumatrapdfreader.org/", desc: "Windows轻量PDF阅读器，启动快，支持多种文档格式。", tags: ["轻量", "启动快", "免费"] },
  { title: "Okular", url: "https://okular.kde.org/", desc: "KDE开源文档阅读器，支持PDF、EPUB与注释批注。", tags: ["开源", "注释批注", "多格式"] },
  { title: "鸠摩搜书", url: "https://www.jiumodiary.com/", desc: "电子书搜索聚合工具，可按书名检索多个来源的下载链接。", tags: ["电子书搜索", "聚合来源", "免费"] },
  { title: "Planet eBook", url: "https://www.planetebook.com/", desc: "免费公版经典小说下载站，提供排版精良的PDF与电子书版本。", tags: ["公版小说", "排版精良", "免费"] },
  { title: "BookBub", url: "https://www.bookbub.com/", desc: "英文电子书优惠推荐服务，按阅读偏好推送限时折扣书目。", tags: ["折扣推荐", "按偏好推送", "免费"] },
  { title: "Perlego", url: "https://www.perlego.com/", desc: "订阅制学术与专业电子书平台，可按学科浏览教材与专著。", tags: ["学术电子书", "按学科浏览", "订阅"] },
  { title: "Scribd", url: "https://www.scribd.com/", desc: "订阅制电子书与文档平台，含电子书、有声书与用户上传文档。", tags: ["电子书库", "有声书", "订阅"] },
  { title: "Readium", url: "https://readium.org/", desc: "开源电子书阅读引擎项目，为阅读应用提供EPUB渲染方案。", tags: ["阅读引擎", "EPUB渲染", "开源"] },
  { title: "起点中文网", url: "https://www.qidian.com/", desc: "阅文旗下网络小说平台，玄幻、都市等题材连载齐全，付费订阅与榜单完善。", tags: ["正版连载", "榜单完善", "中文"] },
  { title: "番茄小说", url: "https://fanqienovel.com/", desc: "免费阅读为主的小说平台，靠广告变现，移动端章节更新很快。", tags: ["免费阅读", "更新快", "移动友好"] },
  { title: "掌阅", url: "https://www.zhangyue.com/", desc: "国内电子书阅读平台，正版出版书与网络小说齐全，支持多端同步。", tags: ["出版书多", "多端同步", "正版"] },
  { title: "微信读书", url: "https://weread.qq.com/", desc: "腾讯的社交化阅读应用，出版书与网文丰富，可查看好友读书笔记。", tags: ["社交阅读", "书评笔记", "正版"] },
  { title: "当当", url: "https://www.dangdang.com/", desc: "老牌图书电商，纸质书与电子书销售，榜单与专题推荐实用。", tags: ["图书电商", "榜单推荐", "正版"] },
  { title: "豆瓣读书", url: "https://book.douban.com/", desc: "图书评分与评论社区，可查书目信息、读者短评与书单推荐。", tags: ["评分评论", "书单推荐", "社区"] },
  { title: "古诗文网", url: "https://www.gushiwen.cn/", desc: "收录历代诗词古文与注释译文的免费阅读站，检索与分类方便。", tags: ["诗词古文", "注释译文", "免费"] },
  { title: "中国哲学书电子化计划", url: "https://ctext.org/", desc: "非营利古籍数据库，提供原典与英译对照，支持全文检索。", tags: ["古籍原典", "中英对照", "非营利"] },
  { title: "Project Gutenberg", url: "https://www.gutenberg.org/", desc: "最早的公版电子书库，收录数万本免费英文经典，可下载多种格式。", tags: ["公版电子书", "格式齐全", "免费"] },
  { title: "Internet Archive", url: "https://archive.org/", desc: "非营利数字图书馆，提供图书、音视频与网页存档的免费借阅与下载。", tags: ["数字图书馆", "网页存档", "非营利"] },
  { title: "Open Library", url: "https://openlibrary.org/", desc: "互联网档案馆的开放图书目录，可借阅扫描版图书并查询书目信息。", tags: ["开放目录", "在线借阅", "免费"] },
  { title: "Standard Ebooks", url: "https://standardebooks.org/", desc: "志愿者精校公版电子书项目，排版与元数据规范，质量高于普通扫描版。", tags: ["精校排版", "公版书", "免费"] },
  { title: "Foxit", url: "https://www.foxitsoftware.com/", desc: "福昕阅读器官网，PDF阅读与编辑工具，中文界面、体积小。", tags: ["PDF阅读", "中文界面", "免费增值"] },
  { title: "Goodreads", url: "https://www.goodreads.com/", desc: "亚马逊旗下读书社区，可管理书单、写书评并查看读者评分。", tags: ["书单管理", "评分书评", "社区"] },
  { title: "LibraryThing", url: "https://www.librarything.com/", desc: "个人藏书编目与读书社区，可整理书目并参与标签讨论。", tags: ["藏书编目", "标签讨论", "社区"] },
  { title: "HathiTrust", url: "https://www.hathitrust.org/", desc: "多所大学共建的数字图书馆，可检索数百万册扫描图书。", tags: ["高校共建", "百万藏书", "学术"] },
  { title: "WorldCat", url: "https://www.worldcat.org/", desc: "全球图书馆联合目录，可查询某本书在各地图书馆的馆藏。", tags: ["联合目录", "馆藏查询", "全球"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn/", desc: "国家图书馆官网，提供古籍、民国文献与数字资源在线阅览。", tags: ["国家馆藏", "古籍阅览", "免费"] },
  { title: "Full Text Archive", url: "https://www.fulltextarchive.com/", desc: "公版全文书库，按作者与主题检索", tags: ["公版", "全文", "免费"] },
  { title: "Online Books Page", url: "https://onlinebooks.library.upenn.edu/", desc: "宾大维护的免费电子书总目录", tags: ["权威", "目录", "免费"] },
  { title: "Project Gutenberg Australia", url: "https://www.gutenberg.net.au/", desc: "澳洲古腾堡公版书，含大量英文经典", tags: ["公版", "英文", "免费"] },
  { title: "Project Gutenberg Canada", url: "https://www.gutenberg.ca/", desc: "加拿大古腾堡公版书库", tags: ["公版", "加拿大", "免费"] },
  { title: "69书吧", url: "https://www.69shu.com/", desc: "中文小说在线阅读与分类", tags: ["中文", "在线", "免费"] },
  { title: "小说543", url: "https://www.novel543.com/", desc: "免费中文小说阅读站", tags: ["中文", "免费", "在线"] },
  { title: "潇湘书院", url: "https://www.xxsy.net/", desc: "女性向原创小说平台", tags: ["原创", "女性向", "中文"] },
  { title: "书趣阁", url: "https://www.shuquge.com/", desc: "免费小说在线阅读，分类与排行齐全", tags: ["小说", "在线", "免费"] }
]);
