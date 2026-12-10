/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：教育学术（分类 id：u-p）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-p.js
 */

SL_DATA.category("u-p", [
  { title: "清华大学", url: "https://www.tsinghua.edu.cn", desc: "清华大学", tags: ["权威"] },
  { title: "北京大学", url: "https://www.pku.edu.cn", desc: "北京大学", tags: ["权威"] },
  { title: "复旦大学", url: "https://www.fudan.edu.cn", desc: "复旦大学", tags: ["权威"] },
  { title: "上海交通大学", url: "https://www.sjtu.edu.cn", desc: "上海交通大学", tags: ["权威"] },
  { title: "浙江大学", url: "https://www.zju.edu.cn", desc: "浙江大学", tags: ["权威"] },
  { title: "南京大学", url: "https://www.nju.edu.cn", desc: "南京大学", tags: ["权威"] },
  { title: "中国科学技术大学", url: "https://www.ustc.edu.cn", desc: "中国科学技术大学", tags: ["权威"] },
  { title: "武汉大学", url: "https://www.whu.edu.cn", desc: "武汉大学", tags: ["权威"] },
  { title: "中山大学", url: "https://www.sysu.edu.cn", desc: "中山大学", tags: ["权威"] },
  { title: "哈尔滨工业大学", url: "https://www.hit.edu.cn", desc: "哈尔滨工业大学", tags: ["权威"] },
  { title: "西安交通大学", url: "https://www.xjtu.edu.cn", desc: "西安交通大学", tags: ["权威"] },
  { title: "中国人民大学", url: "https://www.ruc.edu.cn", desc: "中国人民大学", tags: ["权威"] },
  { title: "北京师范大学", url: "https://www.bnu.edu.cn", desc: "北京师范大学", tags: ["权威"] },
  { title: "同济大学", url: "https://www.tongji.edu.cn", desc: "同济大学", tags: ["权威"] },
  { title: "华中科技大学", url: "https://www.hust.edu.cn", desc: "华中科技大学", tags: ["权威"] },
  { title: "香港大学", url: "https://www.hku.hk", desc: "香港大学", tags: ["权威"] },
  { title: "香港中文大学", url: "https://www.cuhk.edu.hk", desc: "香港中文大学", tags: ["权威"] },
  { title: "香港科技大学", url: "https://www.ust.hk", desc: "香港科技大学", tags: ["权威"] },
  { title: "台湾大学", url: "https://www.ntu.edu.tw", desc: "台湾大学", tags: ["权威"] },
  { title: "东京大学", url: "https://www.u-tokyo.ac.jp", desc: "东京大学", tags: ["权威"] },
  { title: "京都大学", url: "https://www.kyoto-u.ac.jp", desc: "京都大学", tags: ["权威"] },
  { title: "新加坡国立大学", url: "https://www.nus.edu.sg", desc: "新加坡国立大学", tags: ["权威"] },
  { title: "南洋理工大学", url: "https://www.ntu.edu.sg", desc: "南洋理工大学", tags: ["权威"] },
  { title: "麻省理工学院", url: "https://www.mit.edu", desc: "麻省理工学院", tags: ["权威"] },
  { title: "哈佛大学", url: "https://www.harvard.edu", desc: "哈佛大学", tags: ["权威"] },
  { title: "斯坦福大学", url: "https://www.stanford.edu", desc: "斯坦福大学", tags: ["权威"] },
  { title: "牛津大学", url: "https://www.ox.ac.uk", desc: "牛津大学", tags: ["权威"] },
  { title: "剑桥大学", url: "https://www.cam.ac.uk", desc: "剑桥大学", tags: ["权威"] },
  { title: "加州理工学院", url: "https://www.caltech.edu", desc: "加州理工学院", tags: ["权威"] },
  { title: "普林斯顿大学", url: "https://www.princeton.edu", desc: "普林斯顿大学", tags: ["权威"] },
  { title: "耶鲁大学", url: "https://www.yale.edu", desc: "耶鲁大学", tags: ["权威"] },
  { title: "哥伦比亚大学", url: "https://www.columbia.edu", desc: "哥伦比亚大学", tags: ["权威"] },
  { title: "加州大学伯克利分校", url: "https://www.berkeley.edu", desc: "加州大学伯克利分校", tags: ["权威"] },
  { title: "加州大学洛杉矶分校", url: "https://www.ucla.edu", desc: "加州大学洛杉矶分校", tags: ["权威"] },
  { title: "帝国理工学院", url: "https://www.imperial.ac.uk", desc: "帝国理工学院", tags: ["权威"] },
  { title: "苏黎世联邦理工学院", url: "https://www.ethz.ch", desc: "苏黎世联邦理工学院", tags: ["权威"] },
  { title: "教育部", url: "https://www.moe.gov.cn", desc: "教育部", tags: ["权威"] },
  { title: "中国教育在线", url: "https://www.eol.cn", desc: "中国教育在线", tags: ["权威"] },
  { title: "中国高等教育学生信息网", url: "https://www.chsi.com.cn", desc: "中国高等教育学生信息网", tags: ["权威"] },
  { title: "国家留学基金管理委员会", url: "https://www.csc.edu.cn", desc: "国家留学基金管理委员会", tags: ["权威"] },
  { title: "中国教育考试网", url: "https://www.neea.edu.cn", desc: "中国教育考试网", tags: ["权威"] },
  { title: "教育部学位与研究生教育发展中心", url: "https://www.cdgdc.edu.cn", desc: "教育部学位与研究生教育发展中心", tags: ["权威"] },
  { title: "Coursera", url: "https://www.coursera.org", desc: "Coursera", tags: ["权威"] },
  { title: "edX", url: "https://www.edx.org", desc: "edX", tags: ["权威"] },
  { title: "Udacity", url: "https://www.udacity.com", desc: "Udacity", tags: ["权威"] },
  { title: "Khan Academy", url: "https://www.khanacademy.org", desc: "Khan Academy", tags: ["权威"] },
  { title: "FutureLearn", url: "https://www.futurelearn.com", desc: "FutureLearn", tags: ["权威"] },
  { title: "学堂在线", url: "https://www.xuetangx.com", desc: "学堂在线", tags: ["权威"] },
  { title: "中国大学MOOC", url: "https://www.icourse163.org", desc: "中国大学MOOC", tags: ["权威"] },
  { title: "网易公开课", url: "https://open.163.com", desc: "网易公开课", tags: ["权威"] },
  { title: "慕课网", url: "https://www.imooc.com", desc: "慕课网", tags: ["权威"] },
  { title: "OpenStax", url: "https://openstax.org", desc: "OpenStax", tags: ["权威"] },
  { title: "OpenLearn", url: "https://www.open.edu", desc: "OpenLearn", tags: ["权威"] },
  { title: "Saylor Academy", url: "https://www.saylor.org", desc: "Saylor Academy", tags: ["权威"] },
  { title: "国家智慧教育平台", url: "https://www.smartedu.cn", desc: "国家智慧教育平台", tags: ["权威"] },
  { title: "Google Scholar", url: "https://scholar.google.com", desc: "Google Scholar", tags: ["权威"] },
  { title: "中国知网", url: "https://www.cnki.net", desc: "中国知网", tags: ["权威"] },
  { title: "万方数据", url: "https://www.wanfangdata.com.cn", desc: "万方数据", tags: ["权威"] },
  { title: "维普", url: "https://www.cqvip.com", desc: "维普", tags: ["权威"] },
  { title: "百度学术", url: "https://xueshu.baidu.com", desc: "百度学术", tags: ["权威"] },
  { title: "国家哲学社会科学文献中心", url: "https://www.ncpssd.org", desc: "国家哲学社会科学文献中心", tags: ["权威"] },
  { title: "中国科学院文献情报中心", url: "https://www.las.ac.cn", desc: "中国科学院文献情报中心", tags: ["权威"] },
  { title: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov", desc: "PubMed", tags: ["权威"] },
  { title: "Europe PMC", url: "https://europepmc.org", desc: "Europe PMC", tags: ["权威"] },
  { title: "Web of Science", url: "https://www.webofscience.com", desc: "Web of Science", tags: ["权威"] },
  { title: "Scopus", url: "https://www.scopus.com", desc: "Scopus", tags: ["权威"] },
  { title: "JSTOR", url: "https://www.jstor.org", desc: "JSTOR", tags: ["权威"] },
  { title: "arXiv", url: "https://arxiv.org", desc: "arXiv", tags: ["权威"] },
  { title: "SSRN", url: "https://www.ssrn.com", desc: "SSRN", tags: ["权威"] },
  { title: "ResearchGate", url: "https://www.researchgate.net", desc: "ResearchGate", tags: ["权威"] },
  { title: "Semantic Scholar", url: "https://www.semanticscholar.org", desc: "Semantic Scholar", tags: ["权威"] },
  { title: "BASE", url: "https://www.base-search.net", desc: "BASE", tags: ["权威"] },
  { title: "CORE", url: "https://core.ac.uk", desc: "CORE", tags: ["权威"] },
  { title: "DOAJ", url: "https://doaj.org", desc: "DOAJ", tags: ["权威"] },
  { title: "OpenAlex", url: "https://openalex.org", desc: "OpenAlex", tags: ["权威"] },
  { title: "Crossref", url: "https://www.crossref.org", desc: "Crossref", tags: ["权威"] },
  { title: "ORCID", url: "https://orcid.org", desc: "ORCID", tags: ["权威"] },
  { title: "ChinaXiv", url: "https://www.chinaxiv.org", desc: "ChinaXiv", tags: ["权威"] },
  { title: "国家科技图书文献中心", url: "https://www.nstl.gov.cn", desc: "国家科技图书文献中心", tags: ["权威"] },
  { title: "Nature", url: "https://www.nature.com", desc: "Nature", tags: ["权威"] },
  { title: "Science", url: "https://www.science.org", desc: "Science", tags: ["权威"] },
  { title: "Cell", url: "https://www.cell.com", desc: "Cell", tags: ["权威"] },
  { title: "The Lancet", url: "https://www.thelancet.com", desc: "The Lancet", tags: ["权威"] },
  { title: "新英格兰医学杂志", url: "https://www.nejm.org", desc: "新英格兰医学杂志", tags: ["权威"] },
  { title: "JAMA", url: "https://jamanetwork.com", desc: "JAMA", tags: ["权威"] },
  { title: "BMJ", url: "https://www.bmj.com", desc: "BMJ", tags: ["权威"] },
  { title: "PNAS", url: "https://www.pnas.org", desc: "PNAS", tags: ["权威"] },
  { title: "中国科学", url: "https://www.sciengine.com", desc: "中国科学", tags: ["权威"] },
  { title: "国家自然科学基金委员会", url: "https://www.nsfc.gov.cn", desc: "国家自然科学基金委员会", tags: ["权威"] },
  { title: "全国哲学社会科学工作办公室", url: "https://www.nopss.gov.cn", desc: "全国哲学社会科学工作办公室", tags: ["权威"] },
  { title: "科学技术部", url: "https://www.most.gov.cn", desc: "科学技术部", tags: ["权威"] },
  { title: "中国科学院", url: "https://www.cas.cn", desc: "中国科学院", tags: ["权威"] },
  { title: "中国工程院", url: "https://www.cae.cn", desc: "中国工程院", tags: ["权威"] },
  { title: "美国国家科学基金会", url: "https://www.nsf.gov", desc: "美国国家科学基金会", tags: ["权威"] },
  { title: "欧洲研究委员会", url: "https://erc.europa.eu", desc: "欧洲研究委员会", tags: ["权威"] },
  { title: "软科", url: "https://www.shanghairanking.com", desc: "软科", tags: ["权威"] },
  { title: "QS世界大学排名", url: "https://www.topuniversities.com", desc: "QS世界大学排名", tags: ["权威"] },
  { title: "泰晤士高等教育", url: "https://www.timeshighereducation.com", desc: "泰晤士高等教育", tags: ["权威"] },
  { title: "联合国教科文组织统计研究所", url: "https://uis.unesco.org", desc: "联合国教科文组织统计研究所", tags: ["权威"] },
  { title: "国际教育协会", url: "https://www.iie.org", desc: "国际教育协会", tags: ["权威"] },
]);
