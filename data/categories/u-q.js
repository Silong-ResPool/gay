/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：传媒营销（分类 id：u-q）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-q.js
 */

SL_DATA.category("u-q", [
  { title: "新华社", url: "https://www.xinhuanet.com", desc: "新华社", tags: ["权威"] },
  { title: "人民日报", url: "https://www.people.com.cn", desc: "人民日报", tags: ["权威"] },
  { title: "中央电视台", url: "https://www.cctv.com", desc: "中央电视台", tags: ["权威"] },
  { title: "中国日报", url: "https://www.chinadaily.com.cn", desc: "中国日报", tags: ["权威"] },
  { title: "澎湃新闻", url: "https://www.thepaper.cn", desc: "澎湃新闻", tags: ["权威"] },
  { title: "新京报", url: "https://www.bjnews.com.cn", desc: "新京报", tags: ["权威"] },
  { title: "财新", url: "https://www.caixin.com", desc: "财新", tags: ["权威"] },
  { title: "第一财经", url: "https://www.yicai.com", desc: "第一财经", tags: ["权威"] },
  { title: "南方周末", url: "https://www.infzm.com", desc: "南方周末", tags: ["权威"] },
  { title: "界面新闻", url: "https://www.jiemian.com", desc: "界面新闻", tags: ["权威"] },
  { title: "36氪", url: "https://36kr.com", desc: "36氪", tags: ["权威"] },
  { title: "虎嗅", url: "https://www.huxiu.com", desc: "虎嗅", tags: ["权威"] },
  { title: "钛媒体", url: "https://www.tmtpost.com", desc: "钛媒体", tags: ["权威"] },
  { title: "亿邦动力", url: "https://www.ebrun.com", desc: "亿邦动力", tags: ["权威"] },
  { title: "新浪", url: "https://www.sina.com.cn", desc: "新浪", tags: ["权威"] },
  { title: "网易", url: "https://www.163.com", desc: "网易", tags: ["权威"] },
  { title: "腾讯新闻", url: "https://news.qq.com", desc: "腾讯新闻", tags: ["权威"] },
  { title: "搜狐", url: "https://www.sohu.com", desc: "搜狐", tags: ["权威"] },
  { title: "凤凰网", url: "https://www.ifeng.com", desc: "凤凰网", tags: ["权威"] },
  { title: "观察者网", url: "https://www.guancha.cn", desc: "观察者网", tags: ["权威"] },
  { title: "环球网", url: "https://www.huanqiu.com", desc: "环球网", tags: ["权威"] },
  { title: "中国新闻社", url: "https://www.chinanews.com.cn", desc: "中国新闻社", tags: ["权威"] },
  { title: "联合早报", url: "https://www.zaobao.com.sg", desc: "联合早报", tags: ["权威"] },
  { title: "纽约时报", url: "https://www.nytimes.com", desc: "纽约时报", tags: ["权威"] },
  { title: "华盛顿邮报", url: "https://www.washingtonpost.com", desc: "华盛顿邮报", tags: ["权威"] },
  { title: "华尔街日报", url: "https://www.wsj.com", desc: "华尔街日报", tags: ["权威"] },
  { title: "金融时报", url: "https://www.ft.com", desc: "金融时报", tags: ["权威"] },
  { title: "彭博社", url: "https://www.bloomberg.com", desc: "彭博社", tags: ["权威"] },
  { title: "路透社", url: "https://www.reuters.com", desc: "路透社", tags: ["权威"] },
  { title: "美联社", url: "https://apnews.com", desc: "美联社", tags: ["权威"] },
  { title: "BBC", url: "https://www.bbc.com", desc: "BBC", tags: ["权威"] },
  { title: "CNN", url: "https://www.cnn.com", desc: "CNN", tags: ["权威"] },
  { title: "卫报", url: "https://www.theguardian.com", desc: "卫报", tags: ["权威"] },
  { title: "经济学人", url: "https://www.economist.com", desc: "经济学人", tags: ["权威"] },
  { title: "时代周刊", url: "https://time.com", desc: "时代周刊", tags: ["权威"] },
  { title: "福布斯", url: "https://www.forbes.com", desc: "福布斯", tags: ["权威"] },
  { title: "财富", url: "https://fortune.com", desc: "财富", tags: ["权威"] },
  { title: "哈佛商业评论", url: "https://hbr.org", desc: "哈佛商业评论", tags: ["权威"] },
  { title: "麻省理工科技评论", url: "https://www.technologyreview.com", desc: "麻省理工科技评论", tags: ["权威"] },
  { title: "连线", url: "https://www.wired.com", desc: "连线", tags: ["权威"] },
  { title: "The Verge", url: "https://www.theverge.com", desc: "The Verge", tags: ["权威"] },
  { title: "TechCrunch", url: "https://techcrunch.com", desc: "TechCrunch", tags: ["权威"] },
  { title: "美国国家公共电台", url: "https://www.npr.org", desc: "美国国家公共电台", tags: ["权威"] },
  { title: "美国公共电视网", url: "https://www.pbs.org", desc: "美国公共电视网", tags: ["权威"] },
  { title: "半岛电视台", url: "https://www.aljazeera.com", desc: "半岛电视台", tags: ["权威"] },
  { title: "日经亚洲", url: "https://asia.nikkei.com", desc: "日经亚洲", tags: ["权威"] },
  { title: "日本放送协会", url: "https://www.nhk.or.jp", desc: "日本放送协会", tags: ["权威"] },
  { title: "韩联社", url: "https://www.yna.co.kr", desc: "韩联社", tags: ["权威"] },
  { title: "德国之声", url: "https://www.dw.com", desc: "德国之声", tags: ["权威"] },
  { title: "法国国际广播电台", url: "https://www.rfi.fr", desc: "法国国际广播电台", tags: ["权威"] },
  { title: "戛纳国际创意节", url: "https://www.canneslions.com", desc: "戛纳国际创意节", tags: ["权威"] },
  { title: "WARC", url: "https://www.warc.com", desc: "WARC", tags: ["权威"] },
  { title: "eMarketer", url: "https://www.emarketer.com", desc: "eMarketer", tags: ["权威"] },
  { title: "AdAge", url: "https://adage.com", desc: "AdAge", tags: ["权威"] },
  { title: "Adweek", url: "https://www.adweek.com", desc: "Adweek", tags: ["权威"] },
  { title: "Campaign", url: "https://www.campaignlive.com", desc: "Campaign", tags: ["权威"] },
  { title: "The Drum", url: "https://www.thedrum.com", desc: "The Drum", tags: ["权威"] },
  { title: "Marketing Week", url: "https://www.marketingweek.com", desc: "Marketing Week", tags: ["权威"] },
  { title: "HubSpot", url: "https://www.hubspot.com", desc: "HubSpot", tags: ["权威"] },
  { title: "Mailchimp", url: "https://mailchimp.com", desc: "Mailchimp", tags: ["权威"] },
  { title: "巨量引擎", url: "https://www.oceanengine.com", desc: "巨量引擎", tags: ["权威"] },
  { title: "Amazon Ads", url: "https://advertising.amazon.com", desc: "Amazon Ads", tags: ["权威"] },
  { title: "百度营销", url: "https://e.baidu.com", desc: "百度营销", tags: ["权威"] },
  { title: "阿里妈妈", url: "https://www.alimama.com", desc: "阿里妈妈", tags: ["权威"] },
  { title: "分众传媒", url: "https://www.focusmedia.cn", desc: "分众传媒", tags: ["权威"] },
  { title: "群邑", url: "https://www.groupm.com", desc: "群邑", tags: ["权威"] },
  { title: "奥美", url: "https://www.ogilvy.com", desc: "奥美", tags: ["权威"] },
  { title: "麦肯锡", url: "https://www.mckinsey.com", desc: "麦肯锡", tags: ["权威"] },
  { title: "贝恩", url: "https://www.bain.com", desc: "贝恩", tags: ["权威"] },
  { title: "波士顿咨询", url: "https://www.bcg.com", desc: "波士顿咨询", tags: ["权威"] },
  { title: "德勤", url: "https://www.deloitte.com", desc: "德勤", tags: ["权威"] },
  { title: "普华永道", url: "https://www.pwc.com", desc: "普华永道", tags: ["权威"] },
  { title: "尼尔森", url: "https://www.nielsen.com", desc: "尼尔森", tags: ["权威"] },
  { title: "凯度", url: "https://www.kantar.com", desc: "凯度", tags: ["权威"] },
  { title: "益普索", url: "https://www.ipsos.com", desc: "益普索", tags: ["权威"] },
  { title: "GfK", url: "https://www.gfk.com", desc: "GfK", tags: ["权威"] },
  { title: "Statista", url: "https://www.statista.com", desc: "Statista", tags: ["权威"] },
  { title: "美国公共关系协会", url: "https://www.prsa.org", desc: "美国公共关系协会", tags: ["权威"] },
  { title: "中国国际公共关系协会", url: "https://www.cipra.org.cn", desc: "中国国际公共关系协会", tags: ["权威"] },
  { title: "公共关系研究所", url: "https://instituteforpr.org", desc: "公共关系研究所", tags: ["权威"] },
  { title: "美通社", url: "https://www.prnasia.com", desc: "美通社", tags: ["权威"] },
  { title: "艾瑞咨询", url: "https://www.iresearch.com.cn", desc: "艾瑞咨询", tags: ["权威"] },
  { title: "易观分析", url: "https://www.analysys.cn", desc: "易观分析", tags: ["权威"] },
  { title: "前瞻产业研究院", url: "https://www.qianzhan.com", desc: "前瞻产业研究院", tags: ["权威"] },
  { title: "中国互联网络信息中心", url: "https://www.cnnic.net.cn", desc: "中国互联网络信息中心", tags: ["权威"] },
  { title: "中国广告协会", url: "https://www.chinaad.org", desc: "中国广告协会", tags: ["权威"] },
  { title: "中国传媒大学", url: "https://www.cuc.edu.cn", desc: "中国传媒大学", tags: ["权威"] },
  { title: "国际传播学会", url: "https://www.icahdq.org", desc: "国际传播学会", tags: ["权威"] },
  { title: "美国市场营销协会", url: "https://www.ama.org", desc: "美国市场营销协会", tags: ["权威"] },
  { title: "欧洲民意与市场研究协会", url: "https://www.esomar.org", desc: "欧洲民意与市场研究协会", tags: ["权威"] },
  { title: "Think with Google", url: "https://www.thinkwithgoogle.com", desc: "Think with Google", tags: ["权威"] },
  { title: "Meta 商业", url: "https://business.facebook.com", desc: "Meta 商业", tags: ["权威"] },
  { title: "Hootsuite", url: "https://www.hootsuite.com", desc: "Hootsuite", tags: ["权威"] },
  { title: "Sprout Social", url: "https://sproutsocial.com", desc: "Sprout Social", tags: ["权威"] },
  { title: "Similarweb", url: "https://www.similarweb.com", desc: "Similarweb", tags: ["权威"] },
  { title: "新榜", url: "https://www.newrank.cn", desc: "新榜", tags: ["权威"] },
  { title: "微播易", url: "https://www.weiboyi.com", desc: "微播易", tags: ["权威"] },
  { title: "秒针系统", url: "https://www.miaozhen.com", desc: "秒针系统", tags: ["权威"] },
  { title: "中国商务广告协会", url: "https://www.caaa.cn", desc: "中国商务广告协会", tags: ["权威"] },
  { title: "QuestMobile", url: "https://www.questmobile.com.cn", desc: "QuestMobile", tags: ["权威"] },
]);
