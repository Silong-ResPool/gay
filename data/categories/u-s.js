/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：数字资源（分类 id：u-s）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-s.js
 */

SL_DATA.category("u-s", [
  { title: "Internet Archive", url: "https://archive.org", desc: "Internet Archive", tags: ["权威"] },
  { title: "GitHub", url: "https://github.com", desc: "GitHub", tags: ["权威"] },
  { title: "GitLab", url: "https://gitlab.com", desc: "GitLab", tags: ["权威"] },
  { title: "SourceForge", url: "https://sourceforge.net", desc: "SourceForge", tags: ["权威"] },
  { title: "Gitee 码云", url: "https://gitee.com", desc: "Gitee 码云", tags: ["权威"] },
  { title: "开源中国", url: "https://www.oschina.net", desc: "开源中国", tags: ["权威"] },
  { title: "Hugging Face", url: "https://huggingface.co", desc: "Hugging Face", tags: ["权威"] },
  { title: "Kaggle", url: "https://www.kaggle.com", desc: "Kaggle", tags: ["权威"] },
  { title: "Zenodo", url: "https://zenodo.org", desc: "Zenodo", tags: ["权威"] },
  { title: "Figshare", url: "https://figshare.com", desc: "Figshare", tags: ["权威"] },
  { title: "Dryad", url: "https://datadryad.org", desc: "Dryad", tags: ["权威"] },
  { title: "OpenML", url: "https://www.openml.org", desc: "OpenML", tags: ["权威"] },
  { title: "UCI 机器学习库", url: "https://archive.ics.uci.edu", desc: "UCI 机器学习库", tags: ["权威"] },
  { title: "Google 数据集搜索", url: "https://datasetsearch.research.google.com", desc: "Google 数据集搜索", tags: ["权威"] },
  { title: "Data.gov", url: "https://data.gov", desc: "Data.gov", tags: ["权威"] },
  { title: "欧盟开放数据门户", url: "https://data.europa.eu", desc: "欧盟开放数据门户", tags: ["权威"] },
  { title: "世界银行开放数据", url: "https://data.worldbank.org", desc: "世界银行开放数据", tags: ["权威"] },
  { title: "OECD 数据", url: "https://data.oecd.org", desc: "OECD 数据", tags: ["权威"] },
  { title: "联合国数据", url: "https://data.un.org", desc: "联合国数据", tags: ["权威"] },
  { title: "国际货币基金组织数据", url: "https://data.imf.org", desc: "国际货币基金组织数据", tags: ["权威"] },
  { title: "世界卫生组织", url: "https://www.who.int", desc: "世界卫生组织", tags: ["权威"] },
  { title: "Our World in Data", url: "https://ourworldindata.org", desc: "Our World in Data", tags: ["权威"] },
  { title: "NASA 开放数据", url: "https://data.nasa.gov", desc: "NASA 开放数据", tags: ["权威"] },
  { title: "NOAA 国家环境信息中心", url: "https://www.ncei.noaa.gov", desc: "NOAA 国家环境信息中心", tags: ["权威"] },
  { title: "美国地质调查局", url: "https://www.usgs.gov", desc: "美国地质调查局", tags: ["权威"] },
  { title: "哥白尼计划", url: "https://www.copernicus.eu", desc: "哥白尼计划", tags: ["权威"] },
  { title: "OpenStreetMap", url: "https://www.openstreetmap.org", desc: "OpenStreetMap", tags: ["权威"] },
  { title: "GeoNames", url: "https://www.geonames.org", desc: "GeoNames", tags: ["权威"] },
  { title: "Wikidata", url: "https://www.wikidata.org", desc: "Wikidata", tags: ["权威"] },
  { title: "维基百科", url: "https://www.wikipedia.org", desc: "维基百科", tags: ["权威"] },
  { title: "维基共享资源", url: "https://commons.wikimedia.org", desc: "维基共享资源", tags: ["权威"] },
  { title: "Project Gutenberg", url: "https://www.gutenberg.org", desc: "Project Gutenberg", tags: ["权威"] },
  { title: "Open Library", url: "https://openlibrary.org", desc: "Open Library", tags: ["权威"] },
  { title: "HathiTrust", url: "https://www.hathitrust.org", desc: "HathiTrust", tags: ["权威"] },
  { title: "Google 图书", url: "https://books.google.com", desc: "Google 图书", tags: ["权威"] },
  { title: "DOAJ", url: "https://doaj.org", desc: "DOAJ", tags: ["权威"] },
  { title: "DOAB", url: "https://www.doabooks.org", desc: "DOAB", tags: ["权威"] },
  { title: "CORE", url: "https://core.ac.uk", desc: "CORE", tags: ["权威"] },
  { title: "BASE", url: "https://www.base-search.net", desc: "BASE", tags: ["权威"] },
  { title: "Semantic Scholar", url: "https://www.semanticscholar.org", desc: "Semantic Scholar", tags: ["权威"] },
  { title: "arXiv", url: "https://arxiv.org", desc: "arXiv", tags: ["权威"] },
  { title: "bioRxiv", url: "https://www.biorxiv.org", desc: "bioRxiv", tags: ["权威"] },
  { title: "medRxiv", url: "https://www.medrxiv.org", desc: "medRxiv", tags: ["权威"] },
  { title: "PubMed Central", url: "https://www.ncbi.nlm.nih.gov", desc: "PubMed Central", tags: ["权威"] },
  { title: "Europe PMC", url: "https://europepmc.org", desc: "Europe PMC", tags: ["权威"] },
  { title: "SSRN", url: "https://www.ssrn.com", desc: "SSRN", tags: ["权威"] },
  { title: "JSTOR", url: "https://www.jstor.org", desc: "JSTOR", tags: ["权威"] },
  { title: "ScienceDirect", url: "https://www.sciencedirect.com", desc: "ScienceDirect", tags: ["权威"] },
  { title: "SpringerLink", url: "https://link.springer.com", desc: "SpringerLink", tags: ["权威"] },
  { title: "Wiley Online Library", url: "https://onlinelibrary.wiley.com", desc: "Wiley Online Library", tags: ["权威"] },
  { title: "Nature", url: "https://www.nature.com", desc: "Nature", tags: ["权威"] },
  { title: "Science", url: "https://www.science.org", desc: "Science", tags: ["权威"] },
  { title: "IEEE Xplore", url: "https://ieeexplore.ieee.org", desc: "IEEE Xplore", tags: ["权威"] },
  { title: "ACM 数字图书馆", url: "https://dl.acm.org", desc: "ACM 数字图书馆", tags: ["权威"] },
  { title: "NeurIPS", url: "https://neurips.cc", desc: "NeurIPS", tags: ["权威"] },
  { title: "ACL Anthology", url: "https://aclanthology.org", desc: "ACL Anthology", tags: ["权威"] },
  { title: "DBLP", url: "https://dblp.org", desc: "DBLP", tags: ["权威"] },
  { title: "OpenReview", url: "https://openreview.net", desc: "OpenReview", tags: ["权威"] },
  { title: "ORCID", url: "https://orcid.org", desc: "ORCID", tags: ["权威"] },
  { title: "Crossref", url: "https://www.crossref.org", desc: "Crossref", tags: ["权威"] },
  { title: "DataCite", url: "https://datacite.org", desc: "DataCite", tags: ["权威"] },
  { title: "OpenAIRE", url: "https://www.openaire.eu", desc: "OpenAIRE", tags: ["权威"] },
  { title: "中国知网", url: "https://www.cnki.net", desc: "中国知网", tags: ["权威"] },
  { title: "万方数据", url: "https://www.wanfangdata.com.cn", desc: "万方数据", tags: ["权威"] },
  { title: "维普网", url: "https://www.cqvip.com", desc: "维普网", tags: ["权威"] },
  { title: "国家哲学社会科学文献中心", url: "https://www.ncpssd.org", desc: "国家哲学社会科学文献中心", tags: ["权威"] },
  { title: "国家科技图书文献中心", url: "https://www.nstl.gov.cn", desc: "国家科技图书文献中心", tags: ["权威"] },
  { title: "中国科学院文献情报中心", url: "https://www.las.ac.cn", desc: "中国科学院文献情报中心", tags: ["权威"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn", desc: "中国国家图书馆", tags: ["权威"] },
  { title: "国家公共文化云", url: "https://www.culturedc.cn", desc: "国家公共文化云", tags: ["权威"] },
  { title: "中国大学MOOC", url: "https://www.icourse163.org", desc: "中国大学MOOC", tags: ["权威"] },
  { title: "学堂在线", url: "https://www.xuetangx.com", desc: "学堂在线", tags: ["权威"] },
  { title: "网易公开课", url: "https://open.163.com", desc: "网易公开课", tags: ["权威"] },
  { title: "MIT OpenCourseWare", url: "https://ocw.mit.edu", desc: "MIT OpenCourseWare", tags: ["权威"] },
  { title: "edX", url: "https://www.edx.org", desc: "edX", tags: ["权威"] },
  { title: "Khan Academy", url: "https://www.khanacademy.org", desc: "Khan Academy", tags: ["权威"] },
  { title: "freeCodeCamp", url: "https://www.freecodecamp.org", desc: "freeCodeCamp", tags: ["权威"] },
  { title: "MDN Web Docs", url: "https://developer.mozilla.org", desc: "MDN Web Docs", tags: ["权威"] },
  { title: "Stack Overflow", url: "https://stackoverflow.com", desc: "Stack Overflow", tags: ["权威"] },
  { title: "npm", url: "https://www.npmjs.com", desc: "npm", tags: ["权威"] },
  { title: "PyPI", url: "https://pypi.org", desc: "PyPI", tags: ["权威"] },
  { title: "Maven Central", url: "https://central.sonatype.com", desc: "Maven Central", tags: ["权威"] },
  { title: "Apache 软件基金会", url: "https://www.apache.org", desc: "Apache 软件基金会", tags: ["权威"] },
  { title: "Linux 基金会", url: "https://www.linuxfoundation.org", desc: "Linux 基金会", tags: ["权威"] },
  { title: "GNU 项目", url: "https://www.gnu.org", desc: "GNU 项目", tags: ["权威"] },
  { title: "W3C", url: "https://www.w3.org", desc: "W3C", tags: ["权威"] },
  { title: "IETF", url: "https://www.ietf.org", desc: "IETF", tags: ["权威"] },
  { title: "Creative Commons", url: "https://creativecommons.org", desc: "Creative Commons", tags: ["权威"] },
  { title: "Software Heritage", url: "https://www.softwareheritage.org", desc: "Software Heritage", tags: ["权威"] },
  { title: "F-Droid", url: "https://f-droid.org", desc: "F-Droid", tags: ["权威"] },
  { title: "百度网盘", url: "https://pan.baidu.com", desc: "百度网盘", tags: ["权威"] },
  { title: "阿里云盘", url: "https://www.alipan.com", desc: "阿里云盘", tags: ["权威"] },
  { title: "坚果云", url: "https://www.jianguoyun.com", desc: "坚果云", tags: ["权威"] },
  { title: "Dropbox", url: "https://www.dropbox.com", desc: "Dropbox", tags: ["权威"] },
  { title: "Google Drive", url: "https://drive.google.com", desc: "Google Drive", tags: ["权威"] },
  { title: "OneDrive", url: "https://onedrive.live.com", desc: "OneDrive", tags: ["权威"] },
  { title: "Nextcloud", url: "https://nextcloud.com", desc: "Nextcloud", tags: ["权威"] },
  { title: "MEGA", url: "https://mega.nz", desc: "MEGA", tags: ["权威"] },
  { title: "pCloud", url: "https://www.pcloud.com", desc: "pCloud", tags: ["权威"] },
  { title: "Zotero", url: "https://www.zotero.org", desc: "Zotero", tags: ["权威"] },
]);
