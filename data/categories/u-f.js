/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：经济产业（分类 id：u-f）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-f.js
 */

SL_DATA.category("u-f", [
  { title: "世界银行", url: "https://www.worldbank.org", desc: "世界银行", tags: ["权威"] },
  { title: "国际货币基金组织", url: "https://www.imf.org", desc: "国际货币基金组织", tags: ["权威"] },
  { title: "国际清算银行", url: "https://www.bis.org", desc: "国际清算银行", tags: ["权威"] },
  { title: "经济合作与发展组织", url: "https://www.oecd.org", desc: "经济合作与发展组织", tags: ["权威"] },
  { title: "世界贸易组织", url: "https://www.wto.org", desc: "世界贸易组织", tags: ["权威"] },
  { title: "联合国贸发会议", url: "https://unctad.org", desc: "联合国贸发会议", tags: ["权威"] },
  { title: "国际贸易中心", url: "https://www.intracen.org", desc: "国际贸易中心", tags: ["权威"] },
  { title: "世界经济论坛", url: "https://www.weforum.org", desc: "世界经济论坛", tags: ["权威"] },
  { title: "亚洲开发银行", url: "https://www.adb.org", desc: "亚洲开发银行", tags: ["权威"] },
  { title: "亚洲基础设施投资银行", url: "https://www.aiib.org", desc: "亚洲基础设施投资银行", tags: ["权威"] },
  { title: "欧洲复兴开发银行", url: "https://www.ebrd.com", desc: "欧洲复兴开发银行", tags: ["权威"] },
  { title: "美洲开发银行", url: "https://www.iadb.org", desc: "美洲开发银行", tags: ["权威"] },
  { title: "非洲开发银行", url: "https://www.afdb.org", desc: "非洲开发银行", tags: ["权威"] },
  { title: "世界海关组织", url: "https://www.wcoomd.org", desc: "世界海关组织", tags: ["权威"] },
  { title: "国际标准化组织", url: "https://www.iso.org", desc: "国际标准化组织", tags: ["权威"] },
  { title: "国际电工委员会", url: "https://www.iec.ch", desc: "国际电工委员会", tags: ["权威"] },
  { title: "国际电信联盟", url: "https://www.itu.int", desc: "国际电信联盟", tags: ["权威"] },
  { title: "国际能源署", url: "https://www.iea.org", desc: "国际能源署", tags: ["权威"] },
  { title: "石油输出国组织", url: "https://www.opec.org", desc: "石油输出国组织", tags: ["权威"] },
  { title: "国际可再生能源署", url: "https://www.irena.org", desc: "国际可再生能源署", tags: ["权威"] },
  { title: "美联储", url: "https://www.federalreserve.gov", desc: "美联储", tags: ["权威"] },
  { title: "欧洲中央银行", url: "https://www.ecb.europa.eu", desc: "欧洲中央银行", tags: ["权威"] },
  { title: "日本银行", url: "https://www.boj.or.jp", desc: "日本银行", tags: ["权威"] },
  { title: "英格兰银行", url: "https://www.bankofengland.co.uk", desc: "英格兰银行", tags: ["权威"] },
  { title: "中国人民银行", url: "https://www.pbc.gov.cn", desc: "中国人民银行", tags: ["权威"] },
  { title: "国家外汇管理局", url: "https://www.safe.gov.cn", desc: "国家外汇管理局", tags: ["权威"] },
  { title: "中国证券监督管理委员会", url: "https://www.csrc.gov.cn", desc: "中国证券监督管理委员会", tags: ["权威"] },
  { title: "国家金融监督管理总局", url: "https://www.nfra.gov.cn", desc: "国家金融监督管理总局", tags: ["权威"] },
  { title: "上海证券交易所", url: "https://www.sse.com.cn", desc: "上海证券交易所", tags: ["权威"] },
  { title: "深圳证券交易所", url: "https://www.szse.cn", desc: "深圳证券交易所", tags: ["权威"] },
  { title: "北京证券交易所", url: "https://www.bse.cn", desc: "北京证券交易所", tags: ["权威"] },
  { title: "香港交易所", url: "https://www.hkex.com.hk", desc: "香港交易所", tags: ["权威"] },
  { title: "中国金融期货交易所", url: "https://www.cffex.com.cn", desc: "中国金融期货交易所", tags: ["权威"] },
  { title: "中国外汇交易中心", url: "https://www.chinamoney.com.cn", desc: "中国外汇交易中心", tags: ["权威"] },
  { title: "银行间市场交易商协会", url: "https://www.nafmii.org.cn", desc: "银行间市场交易商协会", tags: ["权威"] },
  { title: "中国证券投资基金业协会", url: "https://www.amac.org.cn", desc: "中国证券投资基金业协会", tags: ["权威"] },
  { title: "中国保险行业协会", url: "https://www.iachina.cn", desc: "中国保险行业协会", tags: ["权威"] },
  { title: "中国银行业协会", url: "https://www.china-cba.net", desc: "中国银行业协会", tags: ["权威"] },
  { title: "中国证券业协会", url: "https://www.sac.net.cn", desc: "中国证券业协会", tags: ["权威"] },
  { title: "国家统计局", url: "https://www.stats.gov.cn", desc: "国家统计局", tags: ["权威"] },
  { title: "海关总署", url: "https://www.customs.gov.cn", desc: "海关总署", tags: ["权威"] },
  { title: "商务部", url: "https://www.mofcom.gov.cn", desc: "商务部", tags: ["权威"] },
  { title: "国家税务总局", url: "https://www.chinatax.gov.cn", desc: "国家税务总局", tags: ["权威"] },
  { title: "国家市场监督管理总局", url: "https://www.samr.gov.cn", desc: "国家市场监督管理总局", tags: ["权威"] },
  { title: "国家知识产权局", url: "https://www.cnipa.gov.cn", desc: "国家知识产权局", tags: ["权威"] },
  { title: "国家能源局", url: "https://www.nea.gov.cn", desc: "国家能源局", tags: ["权威"] },
  { title: "工业和信息化部", url: "https://www.miit.gov.cn", desc: "工业和信息化部", tags: ["权威"] },
  { title: "国家发展改革委", url: "https://www.ndrc.gov.cn", desc: "国家发展改革委", tags: ["权威"] },
  { title: "国务院国资委", url: "https://www.sasac.gov.cn", desc: "国务院国资委", tags: ["权威"] },
  { title: "中国国际贸易促进委员会", url: "https://www.ccpit.org", desc: "中国国际贸易促进委员会", tags: ["权威"] },
  { title: "美国经济分析局", url: "https://www.bea.gov", desc: "美国经济分析局", tags: ["权威"] },
  { title: "美国劳工统计局", url: "https://www.bls.gov", desc: "美国劳工统计局", tags: ["权威"] },
  { title: "美国人口普查局", url: "https://www.census.gov", desc: "美国人口普查局", tags: ["权威"] },
  { title: "FRED", url: "https://fred.stlouisfed.org", desc: "FRED", tags: ["权威"] },
  { title: "美国证券交易委员会", url: "https://www.sec.gov", desc: "美国证券交易委员会", tags: ["权威"] },
  { title: "美国商品期货交易委员会", url: "https://www.cftc.gov", desc: "美国商品期货交易委员会", tags: ["权威"] },
  { title: "美国联邦存款保险公司", url: "https://www.fdic.gov", desc: "美国联邦存款保险公司", tags: ["权威"] },
  { title: "美国货币监理署", url: "https://www.occ.gov", desc: "美国货币监理署", tags: ["权威"] },
  { title: "美国财政部", url: "https://home.treasury.gov", desc: "美国财政部", tags: ["权威"] },
  { title: "美国贸易代表办公室", url: "https://ustr.gov", desc: "美国贸易代表办公室", tags: ["权威"] },
  { title: "欧盟统计局", url: "https://ec.europa.eu/eurostat", desc: "欧盟统计局", tags: ["权威"] },
  { title: "英国国家统计局", url: "https://www.ons.gov.uk", desc: "英国国家统计局", tags: ["权威"] },
  { title: "联合国商品贸易统计", url: "https://comtrade.un.org", desc: "联合国商品贸易统计", tags: ["权威"] },
  { title: "UNdata", url: "https://data.un.org", desc: "UNdata", tags: ["权威"] },
  { title: "国际劳工组织统计", url: "https://ilostat.ilo.org", desc: "国际劳工组织统计", tags: ["权威"] },
  { title: "FAOSTAT", url: "https://www.fao.org/faostat", desc: "FAOSTAT", tags: ["权威"] },
  { title: "联合国工业发展组织", url: "https://www.unido.org", desc: "联合国工业发展组织", tags: ["权威"] },
  { title: "世界旅游组织", url: "https://www.unwto.org", desc: "世界旅游组织", tags: ["权威"] },
  { title: "香港政府统计处", url: "https://www.censtatd.gov.hk", desc: "香港政府统计处", tags: ["权威"] },
  { title: "澳门统计暨普查局", url: "https://www.dsec.gov.mo", desc: "澳门统计暨普查局", tags: ["权威"] },
  { title: "台湾主计总处", url: "https://www.dgbas.gov.tw", desc: "台湾主计总处", tags: ["权威"] },
  { title: "台湾经济部", url: "https://www.moea.gov.tw", desc: "台湾经济部", tags: ["权威"] },
  { title: "日本统计局", url: "https://www.stat.go.jp", desc: "日本统计局", tags: ["权威"] },
  { title: "日本财务省", url: "https://www.mof.go.jp", desc: "日本财务省", tags: ["权威"] },
  { title: "日本经济产业省", url: "https://www.meti.go.jp", desc: "日本经济产业省", tags: ["权威"] },
  { title: "韩国统计厅", url: "https://kostat.go.kr", desc: "韩国统计厅", tags: ["权威"] },
  { title: "韩国银行", url: "https://www.bok.or.kr", desc: "韩国银行", tags: ["权威"] },
  { title: "德国联邦统计局", url: "https://www.destatis.de", desc: "德国联邦统计局", tags: ["权威"] },
  { title: "法国国家统计与经济研究所", url: "https://www.insee.fr", desc: "法国国家统计与经济研究所", tags: ["权威"] },
  { title: "意大利国家统计局", url: "https://www.istat.it", desc: "意大利国家统计局", tags: ["权威"] },
  { title: "加拿大统计局", url: "https://www.statcan.gc.ca", desc: "加拿大统计局", tags: ["权威"] },
  { title: "澳大利亚统计局", url: "https://www.abs.gov.au", desc: "澳大利亚统计局", tags: ["权威"] },
  { title: "新西兰统计局", url: "https://www.stats.govt.nz", desc: "新西兰统计局", tags: ["权威"] },
  { title: "新加坡统计局", url: "https://www.singstat.gov.sg", desc: "新加坡统计局", tags: ["权威"] },
  { title: "印度统计与计划执行部", url: "https://www.mospi.gov.in", desc: "印度统计与计划执行部", tags: ["权威"] },
  { title: "巴西地理与统计研究所", url: "https://www.ibge.gov.br", desc: "巴西地理与统计研究所", tags: ["权威"] },
  { title: "俄罗斯联邦统计局", url: "https://rosstat.gov.ru", desc: "俄罗斯联邦统计局", tags: ["权威"] },
  { title: "彭博社", url: "https://www.bloomberg.com", desc: "彭博社", tags: ["权威"] },
  { title: "路透社", url: "https://www.reuters.com", desc: "路透社", tags: ["权威"] },
  { title: "金融时报", url: "https://www.ft.com", desc: "金融时报", tags: ["权威"] },
  { title: "经济学人", url: "https://www.economist.com", desc: "经济学人", tags: ["权威"] },
  { title: "华尔街日报", url: "https://www.wsj.com", desc: "华尔街日报", tags: ["权威"] },
  { title: "CNBC", url: "https://www.cnbc.com", desc: "CNBC", tags: ["权威"] },
  { title: "日本经济新闻", url: "https://www.nikkei.com", desc: "日本经济新闻", tags: ["权威"] },
  { title: "财新网", url: "https://www.caixin.com", desc: "财新网", tags: ["权威"] },
  { title: "第一财经", url: "https://www.yicai.com", desc: "第一财经", tags: ["权威"] },
  { title: "经济观察报", url: "https://www.eeo.com.cn", desc: "经济观察报", tags: ["权威"] },
  { title: "证券时报", url: "https://www.stcn.com", desc: "证券时报", tags: ["权威"] },
  { title: "上海证券报", url: "https://www.cnstock.com", desc: "上海证券报", tags: ["权威"] },
  { title: "中国证券报", url: "https://www.cs.com.cn", desc: "中国证券报", tags: ["权威"] },
]);
