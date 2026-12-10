/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：社会制度（分类 id：u-e）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-e.js
 */

SL_DATA.category("u-e", [
  { title: "联合国", url: "https://www.un.org", desc: "联合国", tags: ["权威"] },
  { title: "联合国开发计划署", url: "https://www.undp.org", desc: "联合国开发计划署", tags: ["权威"] },
  { title: "联合国儿童基金会", url: "https://www.unicef.org", desc: "联合国儿童基金会", tags: ["权威"] },
  { title: "联合国人口基金", url: "https://www.unfpa.org", desc: "联合国人口基金", tags: ["权威"] },
  { title: "联合国难民署", url: "https://www.unhcr.org", desc: "联合国难民署", tags: ["权威"] },
  { title: "联合国人权事务高级专员办事处", url: "https://www.ohchr.org", desc: "联合国人权事务高级专员办事处", tags: ["权威"] },
  { title: "国际劳工组织", url: "https://www.ilo.org", desc: "国际劳工组织", tags: ["权威"] },
  { title: "世界银行", url: "https://www.worldbank.org", desc: "世界银行", tags: ["权威"] },
  { title: "国际货币基金组织", url: "https://www.imf.org", desc: "国际货币基金组织", tags: ["权威"] },
  { title: "世界贸易组织", url: "https://www.wto.org", desc: "世界贸易组织", tags: ["权威"] },
  { title: "经济合作与发展组织", url: "https://www.oecd.org", desc: "经济合作与发展组织", tags: ["权威"] },
  { title: "欧盟", url: "https://european-union.europa.eu", desc: "欧盟", tags: ["权威"] },
  { title: "欧盟委员会", url: "https://commission.europa.eu", desc: "欧盟委员会", tags: ["权威"] },
  { title: "欧洲议会", url: "https://www.europarl.europa.eu", desc: "欧洲议会", tags: ["权威"] },
  { title: "欧洲委员会", url: "https://www.coe.int", desc: "欧洲委员会", tags: ["权威"] },
  { title: "北约", url: "https://www.nato.int", desc: "北约", tags: ["权威"] },
  { title: "欧安组织", url: "https://www.osce.org", desc: "欧安组织", tags: ["权威"] },
  { title: "非洲联盟", url: "https://au.int", desc: "非洲联盟", tags: ["权威"] },
  { title: "东盟", url: "https://asean.org", desc: "东盟", tags: ["权威"] },
  { title: "美洲国家组织", url: "https://www.oas.org", desc: "美洲国家组织", tags: ["权威"] },
  { title: "国际法院", url: "https://www.icj-cij.org", desc: "国际法院", tags: ["权威"] },
  { title: "国际刑事法院", url: "https://www.icc-cpi.int", desc: "国际刑事法院", tags: ["权威"] },
  { title: "红十字国际委员会", url: "https://www.icrc.org", desc: "红十字国际委员会", tags: ["权威"] },
  { title: "红十字会与红新月会国际联合会", url: "https://www.ifrc.org", desc: "红十字会与红新月会国际联合会", tags: ["权威"] },
  { title: "无国界医生", url: "https://www.msf.org", desc: "无国界医生", tags: ["权威"] },
  { title: "国际特赦组织", url: "https://www.amnesty.org", desc: "国际特赦组织", tags: ["权威"] },
  { title: "人权观察", url: "https://www.hrw.org", desc: "人权观察", tags: ["权威"] },
  { title: "自由之家", url: "https://freedomhouse.org", desc: "自由之家", tags: ["权威"] },
  { title: "透明国际", url: "https://www.transparency.org", desc: "透明国际", tags: ["权威"] },
  { title: "无国界记者", url: "https://rsf.org", desc: "无国界记者", tags: ["权威"] },
  { title: "保护记者委员会", url: "https://cpj.org", desc: "保护记者委员会", tags: ["权威"] },
  { title: "布鲁金斯学会", url: "https://www.brookings.edu", desc: "布鲁金斯学会", tags: ["权威"] },
  { title: "卡内基国际和平基金会", url: "https://carnegieendowment.org", desc: "卡内基国际和平基金会", tags: ["权威"] },
  { title: "查塔姆研究所", url: "https://www.chathamhouse.org", desc: "查塔姆研究所", tags: ["权威"] },
  { title: "战略与国际研究中心", url: "https://www.csis.org", desc: "战略与国际研究中心", tags: ["权威"] },
  { title: "兰德公司", url: "https://www.rand.org", desc: "兰德公司", tags: ["权威"] },
  { title: "美国外交关系协会", url: "https://www.cfr.org", desc: "美国外交关系协会", tags: ["权威"] },
  { title: "皮尤研究中心", url: "https://www.pewresearch.org", desc: "皮尤研究中心", tags: ["权威"] },
  { title: "盖洛普", url: "https://news.gallup.com", desc: "盖洛普", tags: ["权威"] },
  { title: "世界价值观调查", url: "https://www.worldvaluessurvey.org", desc: "世界价值观调查", tags: ["权威"] },
  { title: "Afrobarometer", url: "https://www.afrobarometer.org", desc: "Afrobarometer", tags: ["权威"] },
  { title: "国际社会调查项目", url: "https://issp.org", desc: "国际社会调查项目", tags: ["权威"] },
  { title: "GESIS", url: "https://www.gesis.org", desc: "GESIS", tags: ["权威"] },
  { title: "ICPSR", url: "https://www.icpsr.umich.edu", desc: "ICPSR", tags: ["权威"] },
  { title: "英国数据服务中心", url: "https://ukdataservice.ac.uk", desc: "英国数据服务中心", tags: ["权威"] },
  { title: "美国全国选举研究", url: "https://electionstudies.org", desc: "美国全国选举研究", tags: ["权威"] },
  { title: "综合社会调查", url: "https://gss.norc.org", desc: "综合社会调查", tags: ["权威"] },
  { title: "NORC", url: "https://www.norc.org", desc: "NORC", tags: ["权威"] },
  { title: "V-Dem", url: "https://v-dem.net", desc: "V-Dem", tags: ["权威"] },
  { title: "贝塔斯曼基金会", url: "https://www.bertelsmann-stiftung.de", desc: "贝塔斯曼基金会", tags: ["权威"] },
  { title: "世界正义工程", url: "https://worldjusticeproject.org", desc: "世界正义工程", tags: ["权威"] },
  { title: "英国政府研究所", url: "https://www.instituteforgovernment.org.uk", desc: "英国政府研究所", tags: ["权威"] },
  { title: "中国政府网", url: "https://www.gov.cn", desc: "中国政府网", tags: ["权威"] },
  { title: "全国人民代表大会", url: "https://www.npc.gov.cn", desc: "全国人民代表大会", tags: ["权威"] },
  { title: "全国政协", url: "https://www.cppcc.gov.cn", desc: "全国政协", tags: ["权威"] },
  { title: "最高人民法院", url: "https://www.court.gov.cn", desc: "最高人民法院", tags: ["权威"] },
  { title: "最高人民检察院", url: "https://www.spp.gov.cn", desc: "最高人民检察院", tags: ["权威"] },
  { title: "司法部", url: "https://www.moj.gov.cn", desc: "司法部", tags: ["权威"] },
  { title: "公安部", url: "https://www.mps.gov.cn", desc: "公安部", tags: ["权威"] },
  { title: "民政部", url: "https://www.mca.gov.cn", desc: "民政部", tags: ["权威"] },
  { title: "外交部", url: "https://www.mfa.gov.cn", desc: "外交部", tags: ["权威"] },
  { title: "国防部", url: "https://www.mod.gov.cn", desc: "国防部", tags: ["权威"] },
  { title: "国家发展改革委", url: "https://www.ndrc.gov.cn", desc: "国家发展改革委", tags: ["权威"] },
  { title: "教育部", url: "https://www.moe.gov.cn", desc: "教育部", tags: ["权威"] },
  { title: "财政部", url: "https://www.mof.gov.cn", desc: "财政部", tags: ["权威"] },
  { title: "人力资源和社会保障部", url: "https://www.mohrss.gov.cn", desc: "人力资源和社会保障部", tags: ["权威"] },
  { title: "住房和城乡建设部", url: "https://www.mohurd.gov.cn", desc: "住房和城乡建设部", tags: ["权威"] },
  { title: "交通运输部", url: "https://www.mot.gov.cn", desc: "交通运输部", tags: ["权威"] },
  { title: "农业农村部", url: "https://www.moa.gov.cn", desc: "农业农村部", tags: ["权威"] },
  { title: "商务部", url: "https://www.mofcom.gov.cn", desc: "商务部", tags: ["权威"] },
  { title: "文化和旅游部", url: "https://www.mct.gov.cn", desc: "文化和旅游部", tags: ["权威"] },
  { title: "国家卫生健康委员会", url: "https://www.nhc.gov.cn", desc: "国家卫生健康委员会", tags: ["权威"] },
  { title: "应急管理部", url: "https://www.mem.gov.cn", desc: "应急管理部", tags: ["权威"] },
  { title: "生态环境部", url: "https://www.mee.gov.cn", desc: "生态环境部", tags: ["权威"] },
  { title: "国家统计局", url: "https://www.stats.gov.cn", desc: "国家统计局", tags: ["权威"] },
  { title: "国家信访局", url: "https://www.gjxfj.gov.cn", desc: "国家信访局", tags: ["权威"] },
  { title: "国务院新闻办公室", url: "https://www.scio.gov.cn", desc: "国务院新闻办公室", tags: ["权威"] },
  { title: "中央纪委国家监委", url: "https://www.ccdi.gov.cn", desc: "中央纪委国家监委", tags: ["权威"] },
  { title: "中国法律服务网", url: "https://www.12348.gov.cn", desc: "中国法律服务网", tags: ["权威"] },
  { title: "香港政府一站通", url: "https://www.gov.hk", desc: "香港政府一站通", tags: ["权威"] },
  { title: "香港立法会", url: "https://www.legco.gov.hk", desc: "香港立法会", tags: ["权威"] },
  { title: "香港司法机构", url: "https://www.judiciary.hk", desc: "香港司法机构", tags: ["权威"] },
  { title: "澳门特别行政区政府", url: "https://www.gov.mo", desc: "澳门特别行政区政府", tags: ["权威"] },
  { title: "台湾行政院", url: "https://www.ey.gov.tw", desc: "台湾行政院", tags: ["权威"] },
  { title: "台湾立法院", url: "https://www.ly.gov.tw", desc: "台湾立法院", tags: ["权威"] },
  { title: "台湾司法院", url: "https://www.judicial.gov.tw", desc: "台湾司法院", tags: ["权威"] },
  { title: "英国政府", url: "https://www.gov.uk", desc: "英国政府", tags: ["权威"] },
  { title: "英国议会", url: "https://www.parliament.uk", desc: "英国议会", tags: ["权威"] },
  { title: "美国白宫", url: "https://www.whitehouse.gov", desc: "美国白宫", tags: ["权威"] },
  { title: "美国国会", url: "https://www.congress.gov", desc: "美国国会", tags: ["权威"] },
  { title: "美国参议院", url: "https://www.senate.gov", desc: "美国参议院", tags: ["权威"] },
  { title: "美国众议院", url: "https://www.house.gov", desc: "美国众议院", tags: ["权威"] },
  { title: "美国最高法院", url: "https://www.supremecourt.gov", desc: "美国最高法院", tags: ["权威"] },
  { title: "美国国务院", url: "https://www.state.gov", desc: "美国国务院", tags: ["权威"] },
  { title: "USA.gov", url: "https://www.usa.gov", desc: "USA.gov", tags: ["权威"] },
  { title: "GovInfo", url: "https://www.govinfo.gov", desc: "GovInfo", tags: ["权威"] },
  { title: "联邦公报", url: "https://www.federalregister.gov", desc: "联邦公报", tags: ["权威"] },
  { title: "美国国会预算办公室", url: "https://www.cbo.gov", desc: "美国国会预算办公室", tags: ["权威"] },
  { title: "美国政府问责局", url: "https://www.gao.gov", desc: "美国政府问责局", tags: ["权威"] },
  { title: "美国州议会全国会议", url: "https://www.ncsl.org", desc: "美国州议会全国会议", tags: ["权威"] },
]);
