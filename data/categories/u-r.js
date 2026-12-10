/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：信息情报（分类 id：u-r）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-r.js
 */

SL_DATA.category("u-r", [
  { title: "美国国会图书馆", url: "https://www.loc.gov", desc: "美国国会图书馆", tags: ["权威"] },
  { title: "大英图书馆", url: "https://www.bl.uk", desc: "大英图书馆", tags: ["权威"] },
  { title: "中国国家图书馆", url: "https://www.nlc.cn", desc: "中国国家图书馆", tags: ["权威"] },
  { title: "上海图书馆", url: "https://library.sh.cn", desc: "上海图书馆", tags: ["权威"] },
  { title: "浙江图书馆", url: "https://www.zjlib.org.cn", desc: "浙江图书馆", tags: ["权威"] },
  { title: "德国国家图书馆", url: "https://www.dnb.de", desc: "德国国家图书馆", tags: ["权威"] },
  { title: "法国国家图书馆", url: "https://www.bnf.fr", desc: "法国国家图书馆", tags: ["权威"] },
  { title: "日本国立国会图书馆", url: "https://www.ndl.go.jp", desc: "日本国立国会图书馆", tags: ["权威"] },
  { title: "哈佛大学图书馆", url: "https://library.harvard.edu", desc: "哈佛大学图书馆", tags: ["权威"] },
  { title: "耶鲁大学图书馆", url: "https://library.yale.edu", desc: "耶鲁大学图书馆", tags: ["权威"] },
  { title: "牛津大学博德利图书馆", url: "https://www.bodleian.ox.ac.uk", desc: "牛津大学博德利图书馆", tags: ["权威"] },
  { title: "Europeana", url: "https://www.europeana.eu", desc: "Europeana", tags: ["权威"] },
  { title: "中国国家档案局", url: "https://www.saac.gov.cn", desc: "中国国家档案局", tags: ["权威"] },
  { title: "美国国家档案馆", url: "https://www.archives.gov", desc: "美国国家档案馆", tags: ["权威"] },
  { title: "英国国家档案馆", url: "https://www.nationalarchives.gov.uk", desc: "英国国家档案馆", tags: ["权威"] },
  { title: "联合国教科文组织", url: "https://www.unesco.org", desc: "联合国教科文组织", tags: ["权威"] },
  { title: "国际图书馆协会联合会", url: "https://www.ifla.org", desc: "国际图书馆协会联合会", tags: ["权威"] },
  { title: "国际档案理事会", url: "https://www.ica.org", desc: "国际档案理事会", tags: ["权威"] },
  { title: "中国图书馆学会", url: "https://www.lsc.org.cn", desc: "中国图书馆学会", tags: ["权威"] },
  { title: "美国图书馆协会", url: "https://www.ala.org", desc: "美国图书馆协会", tags: ["权威"] },
  { title: "Google", url: "https://www.google.com", desc: "Google", tags: ["权威"] },
  { title: "Bing", url: "https://www.bing.com", desc: "Bing", tags: ["权威"] },
  { title: "百度", url: "https://www.baidu.com", desc: "百度", tags: ["权威"] },
  { title: "搜狗", url: "https://www.sogou.com", desc: "搜狗", tags: ["权威"] },
  { title: "360搜索", url: "https://www.so.com", desc: "360搜索", tags: ["权威"] },
  { title: "DuckDuckGo", url: "https://duckduckgo.com", desc: "DuckDuckGo", tags: ["权威"] },
  { title: "Yandex", url: "https://yandex.com", desc: "Yandex", tags: ["权威"] },
  { title: "Yahoo", url: "https://www.yahoo.com", desc: "Yahoo", tags: ["权威"] },
  { title: "Startpage", url: "https://www.startpage.com", desc: "Startpage", tags: ["权威"] },
  { title: "Brave Search", url: "https://search.brave.com", desc: "Brave Search", tags: ["权威"] },
  { title: "Mojeek", url: "https://www.mojeek.com", desc: "Mojeek", tags: ["权威"] },
  { title: "Wolfram Alpha", url: "https://www.wolframalpha.com", desc: "Wolfram Alpha", tags: ["权威"] },
  { title: "秘塔AI搜索", url: "https://metaso.cn", desc: "秘塔AI搜索", tags: ["权威"] },
  { title: "中国搜索", url: "https://www.chinaso.com", desc: "中国搜索", tags: ["权威"] },
  { title: "中国信息通信研究院", url: "https://www.caict.ac.cn", desc: "中国信息通信研究院", tags: ["权威"] },
  { title: "中国科学技术信息研究所", url: "https://www.istic.ac.cn", desc: "中国科学技术信息研究所", tags: ["权威"] },
  { title: "国家统计局", url: "https://www.stats.gov.cn", desc: "国家统计局", tags: ["权威"] },
  { title: "美国人口普查局", url: "https://www.census.gov", desc: "美国人口普查局", tags: ["权威"] },
  { title: "世界银行数据", url: "https://data.worldbank.org", desc: "世界银行数据", tags: ["权威"] },
  { title: "OECD数据", url: "https://data.oecd.org", desc: "OECD数据", tags: ["权威"] },
  { title: "国际货币基金组织", url: "https://www.imf.org", desc: "国际货币基金组织", tags: ["权威"] },
  { title: "联合国统计司", url: "https://unstats.un.org", desc: "联合国统计司", tags: ["权威"] },
  { title: "欧盟统计局", url: "https://ec.europa.eu", desc: "欧盟统计局", tags: ["权威"] },
  { title: "Our World in Data", url: "https://ourworldindata.org", desc: "Our World in Data", tags: ["权威"] },
  { title: "万得", url: "https://www.wind.com.cn", desc: "万得", tags: ["权威"] },
  { title: "同花顺", url: "https://www.10jqka.com.cn", desc: "同花顺", tags: ["权威"] },
  { title: "企查查", url: "https://www.qcc.com", desc: "企查查", tags: ["权威"] },
  { title: "天眼查", url: "https://www.tianyancha.com", desc: "天眼查", tags: ["权威"] },
  { title: "Crunchbase", url: "https://www.crunchbase.com", desc: "Crunchbase", tags: ["权威"] },
  { title: "PitchBook", url: "https://pitchbook.com", desc: "PitchBook", tags: ["权威"] },
  { title: "CB Insights", url: "https://www.cbinsights.com", desc: "CB Insights", tags: ["权威"] },
  { title: "国家知识产权局", url: "https://www.cnipa.gov.cn", desc: "国家知识产权局", tags: ["权威"] },
  { title: "世界知识产权组织", url: "https://www.wipo.int", desc: "世界知识产权组织", tags: ["权威"] },
  { title: "美国专利商标局", url: "https://www.uspto.gov", desc: "美国专利商标局", tags: ["权威"] },
  { title: "Espacenet", url: "https://worldwide.espacenet.com", desc: "Espacenet", tags: ["权威"] },
  { title: "J-STAGE", url: "https://www.jstage.jst.go.jp", desc: "J-STAGE", tags: ["权威"] },
  { title: "竞争情报专业人员协会", url: "https://www.scip.org", desc: "竞争情报专业人员协会", tags: ["权威"] },
  { title: "KMWorld", url: "https://www.kmworld.com", desc: "KMWorld", tags: ["权威"] },
  { title: "APQC", url: "https://www.apqc.org", desc: "APQC", tags: ["权威"] },
  { title: "中国科学技术协会", url: "https://www.cast.org.cn", desc: "中国科学技术协会", tags: ["权威"] },
  { title: "Internet Archive", url: "https://archive.org", desc: "Internet Archive", tags: ["权威"] },
  { title: "HathiTrust", url: "https://www.hathitrust.org", desc: "HathiTrust", tags: ["权威"] },
  { title: "Project Gutenberg", url: "https://www.gutenberg.org", desc: "Project Gutenberg", tags: ["权威"] },
  { title: "中国哲学书电子化计划", url: "https://ctext.org", desc: "中国哲学书电子化计划", tags: ["权威"] },
  { title: "维基百科", url: "https://www.wikipedia.org", desc: "维基百科", tags: ["权威"] },
  { title: "Wikidata", url: "https://www.wikidata.org", desc: "Wikidata", tags: ["权威"] },
  { title: "Wikimedia Commons", url: "https://commons.wikimedia.org", desc: "Wikimedia Commons", tags: ["权威"] },
  { title: "DBpedia", url: "https://www.dbpedia.org", desc: "DBpedia", tags: ["权威"] },
  { title: "国家法律法规数据库", url: "https://flk.npc.gov.cn", desc: "国家法律法规数据库", tags: ["权威"] },
  { title: "中国裁判文书网", url: "https://wenshu.court.gov.cn", desc: "中国裁判文书网", tags: ["权威"] },
  { title: "北大法宝", url: "https://www.pkulaw.com", desc: "北大法宝", tags: ["权威"] },
  { title: "全国标准信息公共服务平台", url: "https://std.samr.gov.cn", desc: "全国标准信息公共服务平台", tags: ["权威"] },
  { title: "国际标准化组织", url: "https://www.iso.org", desc: "国际标准化组织", tags: ["权威"] },
  { title: "国际电工委员会", url: "https://www.iec.ch", desc: "国际电工委员会", tags: ["权威"] },
  { title: "国际电信联盟", url: "https://www.itu.int", desc: "国际电信联盟", tags: ["权威"] },
  { title: "美国国家标准与技术研究院", url: "https://www.nist.gov", desc: "美国国家标准与技术研究院", tags: ["权威"] },
  { title: "Bellingcat", url: "https://www.bellingcat.com", desc: "Bellingcat", tags: ["权威"] },
  { title: "中国互联网联合辟谣平台", url: "https://www.piyao.org.cn", desc: "中国互联网联合辟谣平台", tags: ["权威"] },
  { title: "PolitiFact", url: "https://www.politifact.com", desc: "PolitiFact", tags: ["权威"] },
  { title: "Snopes", url: "https://www.snopes.com", desc: "Snopes", tags: ["权威"] },
  { title: "Full Fact", url: "https://fullfact.org", desc: "Full Fact", tags: ["权威"] },
  { title: "法新社事实核查", url: "https://factcheck.afp.com", desc: "法新社事实核查", tags: ["权威"] },
  { title: "台湾事实查核中心", url: "https://tfc-taiwan.org.tw", desc: "台湾事实查核中心", tags: ["权威"] },
  { title: "深圳市图书馆", url: "https://www.szlib.org.cn", desc: "深圳市图书馆", tags: ["权威"] },
  { title: "广州图书馆", url: "https://www.gzlib.org.cn", desc: "广州图书馆", tags: ["权威"] },
  { title: "杭州图书馆", url: "https://www.hzlib.net", desc: "杭州图书馆", tags: ["权威"] },
  { title: "南京图书馆", url: "https://www.jslib.org.cn", desc: "南京图书馆", tags: ["权威"] },
  { title: "首都图书馆", url: "https://www.clcn.net.cn", desc: "首都图书馆", tags: ["权威"] },
  { title: "香港公共图书馆", url: "https://www.hkpl.gov.hk", desc: "香港公共图书馆", tags: ["权威"] },
  { title: "台湾图书馆", url: "https://www.ncl.edu.tw", desc: "台湾图书馆", tags: ["权威"] },
  { title: "新加坡国家图书馆", url: "https://www.nlb.gov.sg", desc: "新加坡国家图书馆", tags: ["权威"] },
  { title: "澳大利亚国家图书馆", url: "https://www.nla.gov.au", desc: "澳大利亚国家图书馆", tags: ["权威"] },
  { title: "加拿大图书档案馆", url: "https://library-archives.canada.ca", desc: "加拿大图书档案馆", tags: ["权威"] },
  { title: "俄罗斯国家图书馆", url: "https://www.nl.ru", desc: "俄罗斯国家图书馆", tags: ["权威"] },
  { title: "日本国立情报学研究所", url: "https://www.nii.ac.jp", desc: "日本国立情报学研究所", tags: ["权威"] },
  { title: "中国科技论文在线", url: "https://www.paper.edu.cn", desc: "中国科技论文在线", tags: ["权威"] },
  { title: "国家科技报告服务系统", url: "https://www.nstrs.cn", desc: "国家科技报告服务系统", tags: ["权威"] },
  { title: "中国科学院科学数据银行", url: "https://www.scidb.cn", desc: "中国科学院科学数据银行", tags: ["权威"] },
  { title: "OpenAIRE", url: "https://www.openaire.eu", desc: "OpenAIRE", tags: ["权威"] },
  { title: "开放知识基金会", url: "https://okfn.org", desc: "开放知识基金会", tags: ["权威"] },
]);
