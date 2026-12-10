/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：最新更新（分类 id：update）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/update.js
 */

SL_DATA.category("update", [
  { title: "蓝凑云资源合集", url: "https://kdocs.cn/l/cqIaeFhJ86ne", desc: "蓝奏云网盘资源合集，包含各类实用工具和资源", tags: ["多类型资源", "定期更新", "高速下载", "无需注册"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "21财经", url: "https://www.21jingji.com/", desc: "二十一世纪经济报道官网，聚焦财经与产业新闻", tags: ["财经", "产业", "中文"] },
  { title: "每日经济新闻", url: "https://www.nbd.com.cn/", desc: "提供公司、股市与宏观经济快讯的财经新闻网站", tags: ["财经", "快讯", "中文"] },
  { title: "新浪新闻", url: "https://news.sina.com.cn/", desc: "新浪门户新闻频道，聚合国内国际热点与社会资讯", tags: ["门户", "聚合", "中文"] },
  { title: "网易新闻", url: "https://news.163.com/", desc: "网易新闻门户，以跟帖文化和专题报道见长", tags: ["门户", "评论", "中文"] },
  { title: "搜狐新闻", url: "https://news.sohu.com/", desc: "搜狐门户新闻频道，覆盖时政、娱乐与财经资讯", tags: ["门户", "新闻", "中文"] },
  { title: "中国青年报", url: "https://www.cyol.com/", desc: "共青团中央主管的报纸，聚焦青年话题与教育新闻", tags: ["青年", "教育", "中文"] },
  { title: "参考消息", url: "https://www.cankaoxiaoxi.com/", desc: "新华社主办的译文类媒体，编译外媒报道国际动态", tags: ["外媒", "国际", "中文"] },
  { title: "环球时报英文版", url: "https://www.globaltimes.cn/", desc: "Global Times 英文站，提供中国视角的国际新闻评论", tags: ["英文", "国际", "评论"] },
  { title: "微博热搜", url: "https://s.weibo.com/", desc: "微博实时热搜榜，快速了解全网正在讨论的话题", tags: ["热榜", "社交", "实时"] },
  { title: "百度热搜", url: "https://top.baidu.com/", desc: "百度搜索热点榜单，按搜索量展示当日热门事件", tags: ["热榜", "搜索", "实时"] },
  { title: "今日头条", url: "https://www.toutiao.com/", desc: "字节跳动资讯平台，按兴趣推荐新闻与短视频内容", tags: ["资讯", "推荐", "中文"] },
  { title: "抽屉新热榜", url: "https://dig.chouti.com/", desc: "聚合各平台热点新闻的轻量阅读站点，更新频繁", tags: ["热榜", "聚合", "中文"] },
  { title: "爱范儿", url: "https://www.ifanr.com/", desc: "关注消费科技与新品发布的数码媒体", tags: ["数码", "新品", "中文"] },
  { title: "极客公园", url: "https://www.geekpark.net/", desc: "面向科技从业者的创新报道与产品观察媒体", tags: ["科技", "产品", "中文"] },
  { title: "品玩", url: "https://www.pingwest.com/", desc: "关注科技公司与新商业的中文科技媒体", tags: ["科技", "商业", "中文"] },
  { title: "动点科技", url: "https://cn.technode.com/", desc: "聚焦中国创业公司与科技趋势的双语媒体", tags: ["创投", "双语", "中文"] },
  { title: "雷锋网", url: "https://www.leiphone.com/", desc: "报道人工智能、网络安全与智能硬件的科技媒体", tags: ["科技", "AI", "中文"] },
  { title: "机器之心", url: "https://www.jiqizhixin.com/", desc: "专注人工智能与机器学习领域的技术资讯平台", tags: ["AI", "技术", "中文"] },
  { title: "量子位", url: "https://www.qbitai.com/", desc: "追踪 AI 前沿动态与产品落地的新媒体", tags: ["AI", "前沿", "中文"] },
  { title: "智东西", url: "https://www.zhidx.com/", desc: "关注智能硬件与物联网产业的科技媒体", tags: ["硬件", "产业", "中文"] },
  { title: "快科技", url: "https://news.mydrivers.com/", desc: "驱动之家旗下硬件资讯站，更新快且覆盖新品行情", tags: ["硬件", "新品", "中文"] },
  { title: "IT之家", url: "https://www.ithome.com/", desc: "爱搞机旗下的科技资讯站，实时报道数码与软件动态", tags: ["数码", "快讯", "中文"] },
  { title: "太平洋电脑网", url: "https://www.pconline.com.cn/", desc: "老牌 IT 门户，提供硬件评测、报价与选购资讯", tags: ["IT", "评测", "中文"] },
  { title: "中关村在线", url: "https://www.zol.com.cn/", desc: "数码产品报价与评测平台，可查参数和商家价格", tags: ["数码", "报价", "中文"] },
  { title: "天极网", url: "https://www.yesky.com/", desc: "IT 垂直门户，覆盖硬件评测与信息化资讯", tags: ["IT", "评测", "中文"] },
  { title: "威锋网", url: "https://www.feng.com/", desc: "苹果生态中文社区，提供 iOS 资讯、教程与论坛", tags: ["苹果", "社区", "中文"] },
  { title: "最美应用", url: "https://zuimeia.com/", desc: "推荐设计出色的手机应用与效率工具的内容站", tags: ["应用推荐", "设计", "中文"] },
  { title: "Product Hunt", url: "https://www.producthunt.com/", desc: "海外新产品发布榜单，每天发现新上线的工具和创业项目", tags: ["新品", "榜单", "英文"] },
  { title: "日经中文网", url: "https://cn.nikkei.com/", desc: "日本经济新闻中文版，报道日本与亚洲财经动态", tags: ["日本", "财经", "中文"] },
  { title: "纽约时报中文网", url: "https://cn.nytimes.com/", desc: "纽约时报中文版，提供国际新闻的中文编译与评论", tags: ["国际", "中文", "深度"] },
  { title: "华尔街见闻", url: "https://wallstreetcn.com/", desc: "实时财经资讯平台，聚焦全球市场与宏观数据", tags: ["财经", "快讯", "中文"] },
  { title: "雪球", url: "https://xueqiu.com/", desc: "投资者交流社区，可跟踪股票行情与用户观点", tags: ["投资", "社区", "中文"] },
  { title: "东方财富", url: "https://www.eastmoney.com/", desc: "财经门户与证券交易平台，提供行情、数据和股吧", tags: ["财经", "行情", "中文"] },
  { title: "新浪财经", url: "https://finance.sina.com.cn/", desc: "新浪财经频道，提供证券行情与财经新闻", tags: ["财经", "行情", "中文"] },
  { title: "和讯网", url: "https://www.hexun.com/", desc: "老牌财经门户，覆盖证券、基金与理财资讯", tags: ["财经", "理财", "中文"] },
  { title: "今日热榜", url: "https://tophub.today/", desc: "聚合微博、知乎、B站等平台热搜的导航站", tags: ["热榜", "聚合", "中文"] },
  { title: "Google Trends", url: "https://trends.google.com/", desc: "谷歌趋势，可查看关键词在全球的搜索热度变化", tags: ["趋势", "数据", "需代理"] },
  { title: "百度指数", url: "https://index.baidu.com/", desc: "百度搜索指数工具，查看关键词热度和人群画像", tags: ["趋势", "数据", "中文"] },
  { title: "Readhub", url: "https://readhub.cn/", desc: "每天推送科技圈热门新闻摘要的极简资讯站", tags: ["科技", "摘要", "中文"] },
  { title: "飞瓜数据", url: "https://www.feigua.cn/", desc: "短视频与直播电商数据分析平台，查看热门商品和账号", tags: ["短视频", "数据", "中文"] },
  { title: "创业邦", url: "https://www.cyzone.cn/", desc: "关注创业公司与投资动态的创投媒体", tags: ["创投", "创业", "中文"] },
  { title: "投资界", url: "https://www.pedaily.cn/", desc: "清科旗下创投资讯平台，报道融资事件与机构动态", tags: ["创投", "融资", "中文"] },
  { title: "36氪", url: "https://36kr.com/", desc: "聚焦创业与商业创新的科技媒体，覆盖融资、公司和行业趋势", tags: ["创投", "科技", "中文"] },
  { title: "虎嗅", url: "https://www.huxiu.com/", desc: "关注互联网公司与商业模式的深度评论和行业快讯", tags: ["商业", "评论", "中文"] },
  { title: "钛媒体", url: "https://www.tmtpost.com/", desc: "面向科技与产业互联网的资讯平台，含深度报道和专栏", tags: ["科技", "产业", "中文"] },
  { title: "界面新闻", url: "https://www.jiemian.com/", desc: "上海报业旗下财经新闻平台，覆盖公司与宏观商业报道", tags: ["财经", "商业", "中文"] },
  { title: "澎湃新闻", url: "https://www.thepaper.cn/", desc: "主打时政与社会调查报道的新闻客户端与网站", tags: ["时政", "调查", "中文"] },
  { title: "第一财经", url: "https://www.yicai.com/", desc: "专业财经媒体，提供市场行情、公司报道与视频节目", tags: ["财经", "市场", "中文"] },
  { title: "财新网", url: "https://www.caixin.com/", desc: "以调查报道和财经深度内容见长的专业媒体", tags: ["财经", "深度", "付费"] },
  { title: "经济观察网", url: "https://www.eeo.com.cn/", desc: "经济观察报官网，关注宏观经济与企业经营动态", tags: ["经济", "评论", "中文"] },
  { title: "新华网", url: "https://www.xinhuanet.com/", desc: "新华社主办的国家重点新闻网站，权威发布国内外时政", tags: ["官方", "时政", "中文"] },
  { title: "人民网", url: "https://www.people.com.cn/", desc: "人民日报旗下新闻门户，涵盖时政、社会与观点评论", tags: ["官方", "新闻", "中文"] },
  { title: "央视网", url: "https://www.cctv.com/", desc: "中央广播电视总台官网，可看新闻联播与央视节目", tags: ["官方", "视频", "中文"] },
  { title: "中国新闻网", url: "https://www.chinanews.com.cn/", desc: "中新社主办的新闻网站，侧重华人视角与国内社会新闻", tags: ["新闻", "社会", "中文"] },
  { title: "环球网", url: "https://www.huanqiu.com/", desc: "环球时报旗下新闻门户，聚焦国际时政与军事资讯", tags: ["国际", "时政", "中文"] },
  { title: "观察者网", url: "https://www.guancha.cn/", desc: "以国际政治和时事评论为特色的中文新闻社区", tags: ["评论", "国际", "中文"] },
  { title: "腾讯新闻", url: "https://news.qq.com/", desc: "腾讯旗下综合新闻平台，热点推送及时且栏目丰富", tags: ["门户", "热点", "中文"] },
  { title: "凤凰网", url: "https://www.ifeng.com/", desc: "凤凰卫视旗下综合资讯网站，关注时政与两岸新闻", tags: ["门户", "时政", "中文"] },
  { title: "新京报", url: "https://www.bjnews.com.cn/", desc: "北京本地新闻与全国社会热点报道的都市报网站", tags: ["都市", "社会", "中文"] },
  { title: "南方周末", url: "https://www.infzm.com/", desc: "老牌深度报道媒体，擅长社会调查与人物特稿", tags: ["深度", "特稿", "中文"] },
  { title: "三联生活周刊", url: "https://www.lifeweek.com.cn/", desc: "关注社会文化与生活方式的深度周刊网站", tags: ["文化", "生活", "中文"] },
  { title: "光明网", url: "https://www.gmw.cn/", desc: "光明日报主办的思想文化类新闻网站", tags: ["文化", "思想", "中文"] },
  { title: "中国日报", url: "https://www.chinadaily.com.cn/", desc: "国家级英文日报，向海外报道中国新闻与观点", tags: ["英文", "官方", "国际"] },
  { title: "哔哩哔哩排行", url: "https://www.bilibili.com/", desc: "B站热门视频排行榜，可看各分区当下最火的稿件", tags: ["视频", "排行", "中文"] },
  { title: "少数派", url: "https://sspai.com/", desc: "专注效率工具与数字生活的内容平台，教程质量较高", tags: ["效率", "数码", "中文"] },
  { title: "Hacker News", url: "https://news.ycombinator.com/", desc: "Y Combinator 旗下技术社区，聚合开发者关注的技术新闻", tags: ["技术", "社区", "英文"] },
  { title: "TechCrunch", url: "https://techcrunch.com/", desc: "关注创业公司、融资与科技巨头的英文科技媒体", tags: ["创投", "科技", "英文"] },
  { title: "The Verge", url: "https://www.theverge.com/", desc: "美国科技媒体，报道消费电子与互联网文化", tags: ["科技", "数码", "英文"] },
  { title: "WIRED", url: "https://www.wired.com/", desc: "连线杂志官网，关注科技对社会与文化的长期影响", tags: ["科技", "文化", "英文"] },
  { title: "MIT Technology Review", url: "https://www.technologyreview.com/", desc: "麻省理工科技评论，提供前沿技术与产业趋势分析", tags: ["科技", "趋势", "英文"] },
  { title: "Bloomberg", url: "https://www.bloomberg.com/", desc: "彭博社商业与财经新闻，覆盖全球市场与公司动态", tags: ["财经", "全球", "英文"] },
  { title: "Reuters", url: "https://www.reuters.com/", desc: "路透社国际新闻，以快速准确的事实报道著称", tags: ["新闻", "国际", "英文"] },
  { title: "BBC News", url: "https://www.bbc.com/", desc: "英国广播公司新闻网站，提供全球时政与社会报道", tags: ["国际", "新闻", "英文"] },
  { title: "纽约时报", url: "https://www.nytimes.com/", desc: "美国主流报纸，国际新闻与深度报道质量较高", tags: ["新闻", "深度", "英文"] },
  { title: "华尔街日报", url: "https://www.wsj.com/", desc: "美国财经日报，聚焦商业、市场与科技公司", tags: ["财经", "商业", "英文"] },
  { title: "金融时报", url: "https://www.ft.com/", desc: "英国财经媒体，提供全球市场与政经分析", tags: ["财经", "全球", "英文"] },
  { title: "经济学人", url: "https://www.economist.com/", desc: "英国时事周刊，以全球政治经济深度分析闻名", tags: ["深度", "政经", "英文"] },
  { title: "联合早报", url: "https://www.zaobao.com.sg/", desc: "新加坡华文报纸，关注东南亚与两岸时政", tags: ["新加坡", "时政", "中文"] },
  { title: "同花顺", url: "https://www.10jqka.com.cn/", desc: "股票行情与资讯平台，支持自选股和财经数据查询", tags: ["股票", "行情", "中文"] },
  { title: "新榜", url: "https://www.newrank.cn/", desc: "新媒体内容数据平台，可查看账号榜单与爆文趋势", tags: ["新媒体", "榜单", "中文"] },
  { title: "CNBeta", url: "https://www.cnbeta.com.tw/", desc: "中文科技资讯聚合，更新极快", tags: ["资讯", "聚合", "中文"] },
  { title: "ZDNet", url: "https://www.zdnet.com/", desc: "企业技术与产品评测", tags: ["企业", "评测", "英文"] },
  { title: "Ars Technica", url: "https://arstechnica.com/", desc: "深度技术分析与评论", tags: ["技术", "深度", "英文"] },
  { title: "Engadget", url: "https://www.engadget.com/", desc: "消费电子新闻与评测", tags: ["数码", "评测", "英文"] },
  { title: "CNET", url: "https://www.cnet.com/", desc: "产品评测与购买指南", tags: ["评测", "导购", "英文"] },
  { title: "GSMArena", url: "https://www.gsmarena.com/", desc: "手机参数库与评测", tags: ["手机", "参数", "英文"] },
  { title: "Android Authority", url: "https://www.androidauthority.com/", desc: "安卓生态新闻与教程", tags: ["安卓", "教程", "英文"] },
  { title: "9to5Google", url: "https://9to5google.com/", desc: "谷歌与安卓生态资讯", tags: ["谷歌", "资讯", "英文"] },
  { title: "XDA", url: "https://www.xda-developers.com/", desc: "安卓开发与玩机教程", tags: ["安卓", "玩机", "英文"] },
  { title: "MacRumors", url: "https://www.macrumors.com/", desc: "苹果生态新闻与传闻", tags: ["苹果", "资讯", "英文"] },
  { title: "9to5Mac", url: "https://9to5mac.com/", desc: "苹果产品与应用资讯", tags: ["苹果", "应用", "英文"] },
  { title: "V2EX", url: "https://www.v2ex.com/", desc: "开发者与极客社区", tags: ["社区", "开发", "中文"] },
  { title: "开源中国", url: "https://www.oschina.net/", desc: "开源项目与中文技术资讯", tags: ["开源", "技术", "中文"] },
  { title: "InfoQ", url: "https://www.infoq.cn/", desc: "架构与工程实践资讯", tags: ["架构", "工程", "中文"] },
  { title: "51CTO", url: "https://www.51cto.com/", desc: "IT 技术学习与资讯", tags: ["技术", "学习", "中文"] },
  { title: "掘金", url: "https://juejin.cn/", desc: "开发者技术社区", tags: ["开发", "社区", "中文"] },
  { title: "酷安", url: "https://www.coolapk.com/", desc: "安卓应用与玩机社区", tags: ["安卓", "社区", "中文"] }
]);
