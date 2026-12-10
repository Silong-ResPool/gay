/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：交通建筑（分类 id：u-w）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-w.js
 */

SL_DATA.category("u-w", [
  { title: "中国交通运输部", url: "https://www.mot.gov.cn", desc: "中国交通运输部", tags: ["权威"] },
  { title: "中国国家铁路局", url: "https://www.nra.gov.cn", desc: "中国国家铁路局", tags: ["权威"] },
  { title: "中国国家铁路集团", url: "https://www.china-railway.com.cn", desc: "中国国家铁路集团", tags: ["权威"] },
  { title: "中国民用航空局", url: "https://www.caac.gov.cn", desc: "中国民用航空局", tags: ["权威"] },
  { title: "中国国家邮政局", url: "https://www.spb.gov.cn", desc: "中国国家邮政局", tags: ["权威"] },
  { title: "中国住房和城乡建设部", url: "https://www.mohurd.gov.cn", desc: "中国住房和城乡建设部", tags: ["权威"] },
  { title: "中国自然资源部", url: "https://www.mnr.gov.cn", desc: "中国自然资源部", tags: ["权威"] },
  { title: "中国国家标准化管理委员会", url: "https://www.sac.gov.cn", desc: "中国国家标准化管理委员会", tags: ["权威"] },
  { title: "中国公路学会", url: "https://www.chts.cn", desc: "中国公路学会", tags: ["权威"] },
  { title: "中国建筑学会", url: "https://www.chinaasc.org", desc: "中国建筑学会", tags: ["权威"] },
  { title: "中国土木工程学会", url: "https://www.cces.net.cn", desc: "中国土木工程学会", tags: ["权威"] },
  { title: "中国城市规划学会", url: "https://www.planning.org.cn", desc: "中国城市规划学会", tags: ["权威"] },
  { title: "中国港口协会", url: "https://www.port.org.cn", desc: "中国港口协会", tags: ["权威"] },
  { title: "中国船级社", url: "https://www.ccs.org.cn", desc: "中国船级社", tags: ["权威"] },
  { title: "中国民航大学", url: "https://www.cauc.edu.cn", desc: "中国民航大学", tags: ["权威"] },
  { title: "北京交通大学", url: "https://www.bjtu.edu.cn", desc: "北京交通大学", tags: ["权威"] },
  { title: "西南交通大学", url: "https://www.swjtu.edu.cn", desc: "西南交通大学", tags: ["权威"] },
  { title: "同济大学", url: "https://www.tongji.edu.cn", desc: "同济大学", tags: ["权威"] },
  { title: "清华大学建筑学院", url: "https://arch.tsinghua.edu.cn", desc: "清华大学建筑学院", tags: ["权威"] },
  { title: "天津大学", url: "https://www.tju.edu.cn", desc: "天津大学", tags: ["权威"] },
  { title: "东南大学", url: "https://www.seu.edu.cn", desc: "东南大学", tags: ["权威"] },
  { title: "哈尔滨工业大学", url: "https://www.hit.edu.cn", desc: "哈尔滨工业大学", tags: ["权威"] },
  { title: "长安大学", url: "https://www.chd.edu.cn", desc: "长安大学", tags: ["权威"] },
  { title: "中国铁道科学研究院", url: "https://www.rails.cn", desc: "中国铁道科学研究院", tags: ["权威"] },
  { title: "中国建筑科学研究院", url: "https://www.cabr.com.cn", desc: "中国建筑科学研究院", tags: ["权威"] },
  { title: "中国城市规划设计研究院", url: "https://www.caupd.com", desc: "中国城市规划设计研究院", tags: ["权威"] },
  { title: "上海国际港务集团", url: "https://www.portshanghai.com.cn", desc: "上海国际港务集团", tags: ["权威"] },
  { title: "美国交通部", url: "https://www.transportation.gov", desc: "美国交通部", tags: ["权威"] },
  { title: "美国联邦航空管理局", url: "https://www.faa.gov", desc: "美国联邦航空管理局", tags: ["权威"] },
  { title: "美国国家公路交通安全管理局", url: "https://www.nhtsa.gov", desc: "美国国家公路交通安全管理局", tags: ["权威"] },
  { title: "美国公共交通协会", url: "https://www.apta.com", desc: "美国公共交通协会", tags: ["权威"] },
  { title: "美国土木工程师学会", url: "https://www.asce.org", desc: "美国土木工程师学会", tags: ["权威"] },
  { title: "美国建筑师学会", url: "https://www.aia.org", desc: "美国建筑师学会", tags: ["权威"] },
  { title: "美国规划协会", url: "https://www.planning.org", desc: "美国规划协会", tags: ["权威"] },
  { title: "美国城市土地学会", url: "https://uli.org", desc: "美国城市土地学会", tags: ["权威"] },
  { title: "美国交通运输研究委员会", url: "https://www.trb.org", desc: "美国交通运输研究委员会", tags: ["权威"] },
  { title: "美国智能交通协会", url: "https://www.itsa.org", desc: "美国智能交通协会", tags: ["权威"] },
  { title: "美国混凝土学会", url: "https://www.concrete.org", desc: "美国混凝土学会", tags: ["权威"] },
  { title: "美国钢结构协会", url: "https://www.aisc.org", desc: "美国钢结构协会", tags: ["权威"] },
  { title: "英国交通部", url: "https://www.gov.uk", desc: "英国交通部", tags: ["权威"] },
  { title: "英国铁路网", url: "https://www.networkrail.co.uk", desc: "英国铁路网", tags: ["权威"] },
  { title: "英国民航局", url: "https://www.caa.co.uk", desc: "英国民航局", tags: ["权威"] },
  { title: "英国国家公路局", url: "https://nationalhighways.co.uk", desc: "英国国家公路局", tags: ["权威"] },
  { title: "伦敦交通局", url: "https://tfl.gov.uk", desc: "伦敦交通局", tags: ["权威"] },
  { title: "德国联邦交通部", url: "https://www.bmdv.de", desc: "德国联邦交通部", tags: ["权威"] },
  { title: "德国铁路", url: "https://www.deutschebahn.com", desc: "德国铁路", tags: ["权威"] },
  { title: "德国联邦航空局", url: "https://www.lba.de", desc: "德国联邦航空局", tags: ["权威"] },
  { title: "日本国土交通省", url: "https://www.mlit.go.jp", desc: "日本国土交通省", tags: ["权威"] },
  { title: "东日本旅客铁道", url: "https://www.jreast.co.jp", desc: "东日本旅客铁道", tags: ["权威"] },
  { title: "东京地铁", url: "https://www.tokyometro.jp", desc: "东京地铁", tags: ["权威"] },
  { title: "韩国国土交通部", url: "https://www.molit.go.kr", desc: "韩国国土交通部", tags: ["权威"] },
  { title: "新加坡陆路交通管理局", url: "https://www.lta.gov.sg", desc: "新加坡陆路交通管理局", tags: ["权威"] },
  { title: "新加坡樟宜机场", url: "https://www.changiairport.com", desc: "新加坡樟宜机场", tags: ["权威"] },
  { title: "香港运输署", url: "https://www.td.gov.hk", desc: "香港运输署", tags: ["权威"] },
  { title: "香港铁路", url: "https://www.mtr.com.hk", desc: "香港铁路", tags: ["权威"] },
  { title: "香港机场管理局", url: "https://www.hongkongairport.com", desc: "香港机场管理局", tags: ["权威"] },
  { title: "台湾交通部", url: "https://www.motc.gov.tw", desc: "台湾交通部", tags: ["权威"] },
  { title: "国际民航组织", url: "https://www.icao.int", desc: "国际民航组织", tags: ["权威"] },
  { title: "国际航空运输协会", url: "https://www.iata.org", desc: "国际航空运输协会", tags: ["权威"] },
  { title: "国际机场理事会", url: "https://aci.aero", desc: "国际机场理事会", tags: ["权威"] },
  { title: "国际铁路联盟", url: "https://uic.org", desc: "国际铁路联盟", tags: ["权威"] },
  { title: "国际公共交通协会", url: "https://www.uitp.org", desc: "国际公共交通协会", tags: ["权威"] },
  { title: "国际海事组织", url: "https://www.imo.org", desc: "国际海事组织", tags: ["权威"] },
  { title: "国际航运公会", url: "https://www.ics-shipping.org", desc: "国际航运公会", tags: ["权威"] },
  { title: "国际道路运输联盟", url: "https://www.iru.org", desc: "国际道路运输联盟", tags: ["权威"] },
  { title: "国际道路联合会", url: "https://irf.global", desc: "国际道路联合会", tags: ["权威"] },
  { title: "国际桥梁与结构工程协会", url: "https://www.iabse.org", desc: "国际桥梁与结构工程协会", tags: ["权威"] },
  { title: "国际结构混凝土协会", url: "https://www.fib-international.org", desc: "国际结构混凝土协会", tags: ["权威"] },
  { title: "国际土力学与岩土工程学会", url: "https://www.issmge.org", desc: "国际土力学与岩土工程学会", tags: ["权威"] },
  { title: "国际建筑师协会", url: "https://www.uia-architectes.org", desc: "国际建筑师协会", tags: ["权威"] },
  { title: "联合国人居署", url: "https://unhabitat.org", desc: "联合国人居署", tags: ["权威"] },
  { title: "联合国欧洲经济委员会", url: "https://unece.org", desc: "联合国欧洲经济委员会", tags: ["权威"] },
  { title: "国际运输论坛", url: "https://www.itf-oecd.org", desc: "国际运输论坛", tags: ["权威"] },
  { title: "亚洲开发银行", url: "https://www.adb.org", desc: "亚洲开发银行", tags: ["权威"] },
  { title: "欧洲投资银行", url: "https://www.eib.org", desc: "欧洲投资银行", tags: ["权威"] },
  { title: "英国结构工程师学会", url: "https://www.istructe.org", desc: "英国结构工程师学会", tags: ["权威"] },
  { title: "英国土木工程师学会", url: "https://www.ice.org.uk", desc: "英国土木工程师学会", tags: ["权威"] },
  { title: "英国皇家建筑师学会", url: "https://www.architecture.com", desc: "英国皇家建筑师学会", tags: ["权威"] },
  { title: "加拿大土木工程学会", url: "https://www.csce.ca", desc: "加拿大土木工程学会", tags: ["权威"] },
  { title: "澳大利亚工程师学会", url: "https://www.engineersaustralia.org.au", desc: "澳大利亚工程师学会", tags: ["权威"] },
  { title: "新西兰工程师学会", url: "https://www.engineeringnz.org", desc: "新西兰工程师学会", tags: ["权威"] },
  { title: "日本土木学会", url: "https://www.jsce.or.jp", desc: "日本土木学会", tags: ["权威"] },
  { title: "日本建筑学会", url: "https://www.aij.or.jp", desc: "日本建筑学会", tags: ["权威"] },
  { title: "韩国土木工程师学会", url: "https://www.ksce.org", desc: "韩国土木工程师学会", tags: ["权威"] },
  { title: "波音", url: "https://www.boeing.com", desc: "波音", tags: ["权威"] },
  { title: "空中客车", url: "https://www.airbus.com", desc: "空中客车", tags: ["权威"] },
  { title: "中国商飞", url: "https://www.comac.cc", desc: "中国商飞", tags: ["权威"] },
  { title: "中国中车", url: "https://www.crrcgc.cc", desc: "中国中车", tags: ["权威"] },
  { title: "阿尔斯通", url: "https://www.alstom.com", desc: "阿尔斯通", tags: ["权威"] },
  { title: "西门子", url: "https://www.siemens.com", desc: "西门子", tags: ["权威"] },
  { title: "日立铁路", url: "https://www.hitachirail.com", desc: "日立铁路", tags: ["权威"] },
  { title: "马士基", url: "https://www.maersk.com", desc: "马士基", tags: ["权威"] },
  { title: "中远海运", url: "https://www.cosco.com", desc: "中远海运", tags: ["权威"] },
  { title: "地中海航运", url: "https://www.msc.com", desc: "地中海航运", tags: ["权威"] },
  { title: "达飞海运", url: "https://www.cma-cgm.com", desc: "达飞海运", tags: ["权威"] },
  { title: "赫伯罗特", url: "https://www.hapag-lloyd.com", desc: "赫伯罗特", tags: ["权威"] },
  { title: "法国国家铁路", url: "https://www.sncf.com", desc: "法国国家铁路", tags: ["权威"] },
  { title: "日本邮船", url: "https://www.nyk.com", desc: "日本邮船", tags: ["权威"] },
  { title: "商船三井", url: "https://www.mol.co.jp", desc: "商船三井", tags: ["权威"] },
  { title: "鹿特丹港", url: "https://www.portofrotterdam.com", desc: "鹿特丹港", tags: ["权威"] },
]);
