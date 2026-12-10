/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：学习资源（分类 id：study）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/study.js
 */

SL_DATA.category("study", [
  { title: "终身教育平台", url: "https://le.ouchn.cn/", desc: "国家提供的终身学习平台，含生活、职场等多类课程", tags: ["终身学习", "多类课程", "免费", "国家平台"] },
  { title: "可汗学院", url: "https://www.khanacademy.org/", desc: "提供数学、科学、计算机编程等多学科课程", tags: ["多学科", "免费", "视频课", "互动"] },
  { title: "Udacity", url: "https://www.udacity.com/", desc: "科技职业技能在线学习平台", tags: ["科技", "职业技能", "在线", "学习"] },
  { title: "学习强国", url: "https://www.ixuexi.cn/", desc: "涵盖政治、经济、文化等多领域知识学习平台", tags: ["多领域", "知识", "学习", "平台"] },
  { title: "多邻国", url: "https://www.duolingo.com/", desc: "轻松学习英语、日语等多种语言", tags: ["语言学习", "轻松", "多语言", "免费"] },
  { title: "Memrise", url: "https://www.memrise.com/", desc: "记忆法学习语言和词汇", tags: ["记忆法", "语言", "词汇", "学习"] },
  { title: "中国大学MOOC", url: "https://www.icourse163.org/", desc: "高校课程在线学习平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "B站学习区", url: "https://www.bilibili.com/", desc: "海量学习类UP主分享各类知识视频", tags: ["视频学习", "UP主", "知识分享", "免费"] },
  { title: "edX", url: "https://www.edx.org/", desc: "由哈佛、MIT等名校提供的在线课程平台", tags: ["名校课程", "在线", "免费", "证书"] },
  { title: "FutureLearn", url: "https://www.futurelearn.com/", desc: "英国开放大学在线课程平台", tags: ["开放大学", "在线", "课程", "免费"] },
  { title: "CSDN", url: "https://www.csdn.net/", desc: "专业的IT技术社区，提供编程学习资源", tags: ["IT", "技术社区", "编程", "资源"] },
  { title: "慕课网", url: "https://www.imooc.com/", desc: "专注于IT职业技能培训的在线学习平台", tags: ["IT", "职业技能", "在线培训", "免费课"] },
  { title: "菜鸟教程", url: "https://www.runoob.com/", desc: "编程语言和工具教程网站", tags: ["编程", "教程", "免费", "入门"] },
  { title: "腾讯文档", url: "https://docs.qq.com/", desc: "在线协作文档工具平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "LingQ", url: "https://www.lingq.com/", desc: "通过阅读文章学习多种语言", tags: ["阅读", "语言学习", "多语言", "互动"] },
  { title: "Babbel", url: "https://www.babbel.com/", desc: "互动语言学习平台", tags: ["互动", "语言", "学习", "平台"] },
  { title: "Coursera", url: "https://www.coursera.org/", desc: "全球在线课程学习平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "我要自学网", url: "https://www.51zxw.net/", desc: "技能学习平台", tags: ["技能", "学习", "视频", "免费"] },
  { title: "Skillshare", url: "https://www.skillshare.com/", desc: "创意技能学习社区", tags: ["创意", "技能", "社区", "视频"] },
  { title: "网易云课堂", url: "https://study.163.com/", desc: "网易职业教育平台，涵盖编程、设计和职场技能课程", tags: ["职业", "课程", "中文"] },
  { title: "腾讯课堂", url: "https://ke.qq.com/", desc: "腾讯在线教育平台，提供 IT、设计及考试培训课程", tags: ["在线课程", "培训", "中文"] },
  { title: "极客时间", url: "https://time.geekbang.org/", desc: "面向技术人的付费专栏与视频课平台，内容偏工程实践", tags: ["技术", "专栏", "付费"] },
  { title: "W3School", url: "https://www.w3school.com.cn/", desc: "中文 Web 技术教程站，涵盖 HTML、CSS 与 JavaScript", tags: ["Web", "教程", "中文"] },
  { title: "廖雪峰", url: "https://liaoxuefeng.com/", desc: "知名中文编程教程，JavaScript、Python 与 Git 讲解通俗", tags: ["教程", "编程", "中文"] },
  { title: "阮一峰的网络日志", url: "https://www.ruanyifeng.com/", desc: "技术博客与每周科技动态，涉及前端、开源与工具", tags: ["博客", "科技", "中文"] },
  { title: "Udemy", url: "https://www.udemy.com/", desc: "课程种类丰富的国际在线学习市场，常有折扣", tags: ["课程", "技能", "英文"] },
  { title: "Stanford Online", url: "https://online.stanford.edu/", desc: "斯坦福大学在线课程入口，提供专业与学位项目", tags: ["公开课", "斯坦福", "英文"] },
  { title: "The Odin Project", url: "https://www.theodinproject.com/", desc: "开源全栈开发课程，按路线系统学习 Web 技术", tags: ["全栈", "开源", "英文"] },
  { title: "可汗学院中文", url: "https://zh.khanacademy.org/", desc: "可汗学院中文版，提供数学与科学的免费教学视频", tags: ["免费", "中文", "基础"] },
  { title: "TED-Ed", url: "https://ed.ted.com/", desc: "TED 教育频道，用动画短片讲解知识与科学问题", tags: ["动画", "教育", "英文"] },
  { title: "一席", url: "https://yixi.tv/", desc: "中文演讲平台，邀请各领域讲者分享观点与故事", tags: ["演讲", "中文", "人物"] },
  { title: "混沌学园", url: "https://www.hundun.cn/", desc: "面向创业者的商业创新课程与案例分析平台", tags: ["商业", "课程", "付费"] },
  { title: "得到", url: "https://www.dedao.cn/", desc: "知识付费平台，提供音频课程与电子书解读", tags: ["知识付费", "音频", "中文"] },
  { title: "帆书", url: "https://www.fandengreading.com/", desc: "原樊登读书，以讲书音频帮助用户快速了解一本书", tags: ["听书", "解读", "中文"] },
  { title: "科学松鼠会", url: "https://songshuhui.net/", desc: "科普作者群体运营的网站，提供严谨有趣的科学文章", tags: ["科普", "博客", "中文"] },
  { title: "维基百科", url: "https://zh.wikipedia.org/", desc: "多语言在线百科全书，条目由志愿者协作编辑", tags: ["百科", "开源", "需代理"] },
  { title: "百度百科", url: "https://baike.baidu.com/", desc: "中文网络百科，覆盖人物、事件与常识词条", tags: ["百科", "中文", "免费"] },
  { title: "搜狗百科", url: "https://baike.sogou.com/", desc: "搜狗推出的中文百科，可与搜索词条联动查看", tags: ["百科", "中文", "免费"] },
  { title: "当当云阅读", url: "https://e.dangdang.com/", desc: "当当旗下电子书平台，提供正版图书在线阅读", tags: ["电子书", "正版", "中文"] },
  { title: "京东读书", url: "https://e.jd.com/", desc: "京东推出的电子书阅读平台，支持多端同步书架", tags: ["电子书", "阅读", "中文"] },
  { title: "学习强国", url: "https://www.xuexi.cn/", desc: "官方学习平台，提供新闻、课程与专题学习内容", tags: ["官方", "学习", "中文"] },
  { title: "国家中小学智慧教育平台", url: "https://basic.smartedu.cn/", desc: "教育部推出的中小学课程资源平台，含同步课堂视频", tags: ["中小学", "免费", "官方"] },
  { title: "雅思中文官网", url: "https://www.chinaielts.org/", desc: "雅思考试官方报名与备考信息入口", tags: ["雅思", "考试", "官方"] },
  { title: "托福报名官网", url: "https://toefl.neea.cn/", desc: "教育部考试中心托福报名与成绩查询入口", tags: ["托福", "报名", "官方"] },
  { title: "扇贝", url: "https://www.shanbay.com/", desc: "背单词与英语阅读训练平台，适合备考四六级", tags: ["英语", "背单词", "中文"] },
  { title: "百词斩", url: "https://www.baicizhan.com/", desc: "用图片和例句帮助记忆单词的英语学习应用", tags: ["背单词", "英语", "中文"] },
  { title: "沪江网校", url: "https://www.hujiang.com/", desc: "外语与职业在线课程平台，覆盖英日韩等语种", tags: ["外语", "课程", "中文"] },
  { title: "新东方", url: "https://www.xdf.cn/", desc: "老牌教育培训机构官网，提供出国考试与语言课程", tags: ["培训", "留学", "中文"] },
  { title: "有道词典", url: "https://dict.youdao.com/", desc: "网易有道翻译词典，支持多语种翻译与例句查询", tags: ["词典", "翻译", "中文"] },
  { title: "欧路词典", url: "https://www.eudic.net/", desc: "支持扩展词库与划词翻译的本地词典软件", tags: ["词典", "划词", "免费"] },
  { title: "学堂在线", url: "https://www.xuetangx.com/", desc: "清华大学发起的慕课平台，提供国内外名校课程", tags: ["慕课", "清华", "中文"] },
  { title: "网易公开课", url: "https://open.163.com/", desc: "聚合国内外名校公开课视频，配有中文字幕", tags: ["公开课", "中文字幕", "免费"] },
  { title: "掘金", url: "https://juejin.cn/", desc: "开发者技术社区，可阅读前端、后端与 AI 实践文章", tags: ["开发者", "社区", "中文"] },
  { title: "InfoQ中文", url: "https://www.infoq.cn/", desc: "面向架构师与开发者的技术资讯与深度文章站", tags: ["架构", "技术", "中文"] },
  { title: "博客园", url: "https://www.cnblogs.com/", desc: "老牌程序员技术博客社区，文章偏实战与经验总结", tags: ["博客", "开发者", "中文"] },
  { title: "开源中国", url: "https://www.oschina.net/", desc: "国内开源技术社区，提供开源项目资讯与工具", tags: ["开源", "社区", "中文"] },
  { title: "GitHub", url: "https://github.com/", desc: "全球最大代码托管平台，可浏览和参与开源项目", tags: ["代码托管", "开源", "英文"] },
  { title: "GitLab", url: "https://gitlab.com/", desc: "代码托管与 DevOps 平台，支持私有仓库和持续集成", tags: ["代码托管", "CI", "英文"] },
  { title: "Stack Overflow", url: "https://stackoverflow.com/", desc: "程序员问答社区，技术问题通常能搜到高票答案", tags: ["问答", "编程", "英文"] },
  { title: "MDN", url: "https://developer.mozilla.org/", desc: "Mozilla 维护的 Web 开发文档，前端 API 讲解权威", tags: ["Web", "文档", "权威"] },
  { title: "力扣", url: "https://leetcode.cn/", desc: "算法题库与在线编程平台，适合准备技术面试", tags: ["算法", "刷题", "中文"] },
  { title: "牛客网", url: "https://www.nowcoder.com/", desc: "求职笔试题库与面经社区，覆盖互联网校招", tags: ["笔试", "求职", "中文"] },
  { title: "Codeforces", url: "https://codeforces.com/", desc: "国际算法竞赛平台，定期举办比赛并评级", tags: ["竞赛", "算法", "英文"] },
  { title: "Kaggle", url: "https://www.kaggle.com/", desc: "数据科学竞赛与公开数据集平台，可在线跑 Notebook", tags: ["数据科学", "竞赛", "英文"] },
  { title: "MIT OpenCourseWare", url: "https://ocw.mit.edu/", desc: "麻省理工公开课程资料库，提供讲义与视频", tags: ["公开课", "MIT", "免费"] },
  { title: "freeCodeCamp", url: "https://www.freecodecamp.org/", desc: "免费学习编程的社区，通过项目实战掌握 Web 开发", tags: ["编程", "免费", "英文"] },
  { title: "Codecademy", url: "https://www.codecademy.com/", desc: "交互式编程学习平台，边写代码边学基础语法", tags: ["编程", "交互", "英文"] },
  { title: "TED", url: "https://www.ted.com/", desc: "全球演讲视频平台，覆盖科技、社会与人文话题", tags: ["演讲", "思想", "英文"] },
  { title: "喜马拉雅", url: "https://www.ximalaya.com/", desc: "中文音频平台，有大量课程、有声书和播客", tags: ["音频", "播客", "中文"] },
  { title: "蜻蜓FM", url: "https://www.qingting.fm/", desc: "中文网络电台，提供有声书、节目和知识音频", tags: ["电台", "有声书", "中文"] },
  { title: "知乎", url: "https://www.zhihu.com/", desc: "中文问答社区，可查看专业回答与经验分享", tags: ["问答", "社区", "中文"] },
  { title: "果壳", url: "https://www.guokr.com/", desc: "泛科学内容平台，用通俗方式解释科学问题", tags: ["科普", "科学", "中文"] },
  { title: "豆瓣读书", url: "https://book.douban.com/", desc: "图书评分与书评社区，选书前可参考读者评价", tags: ["图书", "评分", "中文"] },
  { title: "微信读书", url: "https://weread.qq.com/", desc: "微信生态阅读应用，可看电子书并查看好友划线", tags: ["阅读", "电子书", "中文"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn/", desc: "国家图书馆官网，可检索馆藏并使用数字资源", tags: ["图书馆", "数字资源", "官方"] },
  { title: "国家哲学社会科学文献中心", url: "https://www.ncpssd.org/", desc: "免费提供人文社科期刊与论文检索下载的官方平台", tags: ["论文", "免费", "官方"] },
  { title: "中国知网", url: "https://www.cnki.net/", desc: "国内学术文献数据库，可检索期刊、学位论文与会议", tags: ["论文", "学术", "付费"] },
  { title: "万方数据", url: "https://www.wanfangdata.com.cn/", desc: "中文学术文献平台，覆盖期刊、学位论文与专利", tags: ["论文", "期刊", "中文"] },
  { title: "维普", url: "https://www.cqvip.com/", desc: "中文科技期刊数据库，适合检索理工类学术文献", tags: ["期刊", "学术", "中文"] },
  { title: "Google Scholar", url: "https://scholar.google.com/", desc: "谷歌学术搜索，跨库检索论文并查看引用情况", tags: ["学术", "检索", "需代理"] },
  { title: "arXiv", url: "https://arxiv.org/", desc: "预印本论文库，可免费下载数理与计算机领域最新论文", tags: ["论文", "免费", "英文"] },
  { title: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", desc: "美国国立医学图书馆生物医学文献检索系统", tags: ["医学", "论文", "英文"] },
  { title: "JSTOR", url: "https://www.jstor.org/", desc: "人文社科期刊数据库，提供过刊论文检索与阅读", tags: ["人文", "论文", "英文"] },
  { title: "ResearchGate", url: "https://www.researchgate.net/", desc: "科研人员社交网络，可关注学者并请求论文全文", tags: ["科研", "社交", "英文"] },
  { title: "Semantic Scholar", url: "https://www.semanticscholar.org/", desc: "AI 驱动的学术搜索，可看论文摘要与引用关系", tags: ["学术", "AI", "英文"] },
  { title: "百度学术", url: "https://xueshu.baidu.com/", desc: "百度旗下学术搜索，聚合中英文论文与引用数据", tags: ["学术", "检索", "中文"] },
  { title: "中国教育在线", url: "https://www.eol.cn/", desc: "教育资讯门户，覆盖高考、考研与留学信息", tags: ["教育", "考试", "中文"] },
  { title: "教育部考试中心", url: "https://www.neea.edu.cn/", desc: "教育部考试院官网，发布高考、四六级等考试信息", tags: ["考试", "官方", "中文"] },
  { title: "学信网", url: "https://www.chsi.com.cn/", desc: "教育部学历学籍查询平台，可查学历与考研信息", tags: ["学历", "官方", "中文"] },
  { title: "剑桥词典", url: "https://dictionary.cambridge.org/", desc: "剑桥大学出版社在线词典，提供英英释义与发音", tags: ["词典", "英语", "英文"] },
  { title: "牛津学习词典", url: "https://www.oxfordlearnersdictionaries.com/", desc: "牛津高阶学习者词典在线版，含例句与搭配", tags: ["词典", "英语", "英文"] },
  { title: "Open Culture", url: "https://www.openculture.com/", desc: "免费公开课与文化资源总汇", tags: ["公开课", "汇总", "免费"] },
  { title: "Class Central", url: "https://www.classcentral.com/", desc: "全球 MOOC 课程搜索引擎", tags: ["课程", "搜索", "免费"] },
  { title: "NPTEL", url: "https://nptel.ac.in/", desc: "印度理工公开课，工程类齐全", tags: ["工程", "公开课", "免费"] },
  { title: "Saylor Academy", url: "https://www.saylor.org/", desc: "免费学分课程与教材", tags: ["课程", "学分", "免费"] },
  { title: "OpenLearn", url: "https://www.open.edu/openlearn/", desc: "英国开放大学免费课程", tags: ["公开课", "英国", "免费"] },
  { title: "UOOC", url: "https://www.uooc.net.cn/", desc: "优课联盟，高校课程共享", tags: ["高校", "课程", "免费"] },
  { title: "智慧树", url: "https://www.zhihuishu.com/", desc: "高校在线课程与学分课平台", tags: ["高校", "学分", "中文"] },
  { title: "超星", url: "https://www.chaoxing.com/", desc: "超星学习通与数字图书馆", tags: ["高校", "图书馆", "中文"] }
]);
