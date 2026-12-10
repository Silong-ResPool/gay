/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：军事安全（分类 id：u-x）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-x.js
 */

SL_DATA.category("u-x", [
  { title: "美国国防部", url: "https://www.defense.gov", desc: "美国国防部", tags: ["权威"] },
  { title: "美国陆军", url: "https://www.army.mil", desc: "美国陆军", tags: ["权威"] },
  { title: "美国海军", url: "https://www.navy.mil", desc: "美国海军", tags: ["权威"] },
  { title: "美国空军", url: "https://www.af.mil", desc: "美国空军", tags: ["权威"] },
  { title: "美国海军陆战队", url: "https://www.marines.mil", desc: "美国海军陆战队", tags: ["权威"] },
  { title: "美国太空军", url: "https://www.spaceforce.mil", desc: "美国太空军", tags: ["权威"] },
  { title: "美国海岸警卫队", url: "https://www.uscg.mil", desc: "美国海岸警卫队", tags: ["权威"] },
  { title: "美国国家安全局", url: "https://www.nsa.gov", desc: "美国国家安全局", tags: ["权威"] },
  { title: "美国中央情报局", url: "https://www.cia.gov", desc: "美国中央情报局", tags: ["权威"] },
  { title: "美国联邦调查局", url: "https://www.fbi.gov", desc: "美国联邦调查局", tags: ["权威"] },
  { title: "美国国土安全部", url: "https://www.dhs.gov", desc: "美国国土安全部", tags: ["权威"] },
  { title: "美国网络安全和基础设施安全局", url: "https://www.cisa.gov", desc: "美国网络安全和基础设施安全局", tags: ["权威"] },
  { title: "美国国防高级研究计划局", url: "https://www.darpa.mil", desc: "美国国防高级研究计划局", tags: ["权威"] },
  { title: "美国国家侦察局", url: "https://www.nro.gov", desc: "美国国家侦察局", tags: ["权威"] },
  { title: "美国导弹防御局", url: "https://www.mda.mil", desc: "美国导弹防御局", tags: ["权威"] },
  { title: "美国国防后勤局", url: "https://www.dla.mil", desc: "美国国防后勤局", tags: ["权威"] },
  { title: "北约", url: "https://www.nato.int", desc: "北约", tags: ["权威"] },
  { title: "欧洲防务局", url: "https://eda.europa.eu", desc: "欧洲防务局", tags: ["权威"] },
  { title: "欧盟对外行动署", url: "https://www.eeas.europa.eu", desc: "欧盟对外行动署", tags: ["权威"] },
  { title: "英国国防部", url: "https://www.gov.uk", desc: "英国国防部", tags: ["权威"] },
  { title: "法国国防部", url: "https://www.defense.gouv.fr", desc: "法国国防部", tags: ["权威"] },
  { title: "德国国防部", url: "https://www.bmvg.de", desc: "德国国防部", tags: ["权威"] },
  { title: "日本防卫省", url: "https://www.mod.go.jp", desc: "日本防卫省", tags: ["权威"] },
  { title: "韩国国防部", url: "https://www.mnd.go.kr", desc: "韩国国防部", tags: ["权威"] },
  { title: "澳大利亚国防部", url: "https://www.defence.gov.au", desc: "澳大利亚国防部", tags: ["权威"] },
  { title: "加拿大国防部", url: "https://www.canada.ca", desc: "加拿大国防部", tags: ["权威"] },
  { title: "新西兰国防军", url: "https://www.nzdf.mil.nz", desc: "新西兰国防军", tags: ["权威"] },
  { title: "印度国防部", url: "https://www.mod.gov.in", desc: "印度国防部", tags: ["权威"] },
  { title: "俄罗斯国防部", url: "https://mil.ru", desc: "俄罗斯国防部", tags: ["权威"] },
  { title: "新加坡国防部", url: "https://www.mindef.gov.sg", desc: "新加坡国防部", tags: ["权威"] },
  { title: "中国国防部", url: "https://www.mod.gov.cn", desc: "中国国防部", tags: ["权威"] },
  { title: "联合国裁军事务厅", url: "https://www.un.org", desc: "联合国裁军事务厅", tags: ["权威"] },
  { title: "禁止化学武器组织", url: "https://www.opcw.org", desc: "禁止化学武器组织", tags: ["权威"] },
  { title: "全面禁止核试验条约组织", url: "https://www.ctbto.org", desc: "全面禁止核试验条约组织", tags: ["权威"] },
  { title: "国际原子能机构", url: "https://www.iaea.org", desc: "国际原子能机构", tags: ["权威"] },
  { title: "核威胁倡议", url: "https://www.nti.org", desc: "核威胁倡议", tags: ["权威"] },
  { title: "联合国毒品和犯罪问题办公室", url: "https://www.unodc.org", desc: "联合国毒品和犯罪问题办公室", tags: ["权威"] },
  { title: "国际刑警组织", url: "https://www.interpol.int", desc: "国际刑警组织", tags: ["权威"] },
  { title: "欧洲刑警组织", url: "https://www.europol.europa.eu", desc: "欧洲刑警组织", tags: ["权威"] },
  { title: "国际红十字会", url: "https://www.icrc.org", desc: "国际红十字会", tags: ["权威"] },
  { title: "红十字会与红新月会国际联合会", url: "https://www.ifrc.org", desc: "红十字会与红新月会国际联合会", tags: ["权威"] },
  { title: "无国界医生", url: "https://www.msf.org", desc: "无国界医生", tags: ["权威"] },
  { title: "联合国难民署", url: "https://www.unhcr.org", desc: "联合国难民署", tags: ["权威"] },
  { title: "联合国人道主义事务协调厅", url: "https://www.unocha.org", desc: "联合国人道主义事务协调厅", tags: ["权威"] },
  { title: "世界粮食计划署", url: "https://www.wfp.org", desc: "世界粮食计划署", tags: ["权威"] },
  { title: "联合国开发计划署", url: "https://www.undp.org", desc: "联合国开发计划署", tags: ["权威"] },
  { title: "联合国儿童基金会", url: "https://www.unicef.org", desc: "联合国儿童基金会", tags: ["权威"] },
  { title: "联合国维和行动", url: "https://peacekeeping.un.org", desc: "联合国维和行动", tags: ["权威"] },
  { title: "中国红十字会", url: "https://www.redcross.org.cn", desc: "中国红十字会", tags: ["权威"] },
  { title: "斯德哥尔摩国际和平研究所", url: "https://www.sipri.org", desc: "斯德哥尔摩国际和平研究所", tags: ["权威"] },
  { title: "国际战略研究所", url: "https://www.iiss.org", desc: "国际战略研究所", tags: ["权威"] },
  { title: "布鲁金斯学会", url: "https://www.brookings.edu", desc: "布鲁金斯学会", tags: ["权威"] },
  { title: "卡内基国际和平基金会", url: "https://carnegieendowment.org", desc: "卡内基国际和平基金会", tags: ["权威"] },
  { title: "兰德公司", url: "https://www.rand.org", desc: "兰德公司", tags: ["权威"] },
  { title: "美国战略与国际研究中心", url: "https://www.csis.org", desc: "美国战略与国际研究中心", tags: ["权威"] },
  { title: "大西洋理事会", url: "https://www.atlanticcouncil.org", desc: "大西洋理事会", tags: ["权威"] },
  { title: "新美国安全中心", url: "https://www.cnas.org", desc: "新美国安全中心", tags: ["权威"] },
  { title: "外交关系协会", url: "https://www.cfr.org", desc: "外交关系协会", tags: ["权威"] },
  { title: "威尔逊国际学者中心", url: "https://www.wilsoncenter.org", desc: "威尔逊国际学者中心", tags: ["权威"] },
  { title: "美国和平研究所", url: "https://www.usip.org", desc: "美国和平研究所", tags: ["权威"] },
  { title: "德国国际与安全事务研究所", url: "https://www.swp-berlin.org", desc: "德国国际与安全事务研究所", tags: ["权威"] },
  { title: "法国国际关系研究所", url: "https://www.ifri.org", desc: "法国国际关系研究所", tags: ["权威"] },
  { title: "英国皇家联合军种研究院", url: "https://www.rusi.org", desc: "英国皇家联合军种研究院", tags: ["权威"] },
  { title: "欧洲对外关系委员会", url: "https://ecfr.eu", desc: "欧洲对外关系委员会", tags: ["权威"] },
  { title: "挪威奥斯陆和平研究所", url: "https://www.prio.org", desc: "挪威奥斯陆和平研究所", tags: ["权威"] },
  { title: "瑞典乌普萨拉冲突数据项目", url: "https://ucdp.uu.se", desc: "瑞典乌普萨拉冲突数据项目", tags: ["权威"] },
  { title: "海德堡国际冲突研究所", url: "https://hiik.de", desc: "海德堡国际冲突研究所", tags: ["权威"] },
  { title: "国际危机组织", url: "https://www.crisisgroup.org", desc: "国际危机组织", tags: ["权威"] },
  { title: "武装冲突地点与事件数据项目", url: "https://acleddata.com", desc: "武装冲突地点与事件数据项目", tags: ["权威"] },
  { title: "全球恐怖主义数据库", url: "https://www.start.umd.edu", desc: "全球恐怖主义数据库", tags: ["权威"] },
  { title: "中国国际战略学会", url: "https://www.ciiss.org.cn", desc: "中国国际战略学会", tags: ["权威"] },
  { title: "上海国际问题研究院", url: "https://www.siis.org.cn", desc: "上海国际问题研究院", tags: ["权威"] },
  { title: "中国现代国际关系研究院", url: "https://www.cicir.ac.cn", desc: "中国现代国际关系研究院", tags: ["权威"] },
  { title: "简氏防务", url: "https://www.janes.com", desc: "简氏防务", tags: ["权威"] },
  { title: "Defense News", url: "https://www.defensenews.com", desc: "Defense News", tags: ["权威"] },
  { title: "Breaking Defense", url: "https://breakingdefense.com", desc: "Breaking Defense", tags: ["权威"] },
  { title: "War Zone", url: "https://www.twz.com", desc: "War Zone", tags: ["权威"] },
  { title: "美国海军学会", url: "https://www.usni.org", desc: "美国海军学会", tags: ["权威"] },
  { title: "空军与太空部队杂志", url: "https://www.airandspaceforces.com", desc: "空军与太空部队杂志", tags: ["权威"] },
  { title: "中国军网", url: "https://www.81.cn", desc: "中国军网", tags: ["权威"] },
  { title: "OWASP", url: "https://owasp.org", desc: "OWASP", tags: ["权威"] },
  { title: "MITRE", url: "https://www.mitre.org", desc: "MITRE", tags: ["权威"] },
  { title: "美国国家标准与技术研究院", url: "https://www.nist.gov", desc: "美国国家标准与技术研究院", tags: ["权威"] },
  { title: "SANS 学院", url: "https://www.sans.org", desc: "SANS 学院", tags: ["权威"] },
  { title: "CERT/CC", url: "https://www.cert.org", desc: "CERT/CC", tags: ["权威"] },
  { title: "国家互联网应急中心", url: "https://www.cert.org.cn", desc: "国家互联网应急中心", tags: ["权威"] },
  { title: "中国网络安全审查技术与认证中心", url: "https://www.isccc.gov.cn", desc: "中国网络安全审查技术与认证中心", tags: ["权威"] },
  { title: "国家信息安全漏洞库", url: "https://www.cnnvd.org.cn", desc: "国家信息安全漏洞库", tags: ["权威"] },
  { title: "VirusTotal", url: "https://www.virustotal.com", desc: "VirusTotal", tags: ["权威"] },
  { title: "Shodan", url: "https://www.shodan.io", desc: "Shodan", tags: ["权威"] },
  { title: "奇安信", url: "https://www.qianxin.com", desc: "奇安信", tags: ["权威"] },
  { title: "英国国家网络安全中心", url: "https://www.ncsc.gov.uk", desc: "英国国家网络安全中心", tags: ["权威"] },
  { title: "中国应急管理部", url: "https://www.mem.gov.cn", desc: "中国应急管理部", tags: ["权威"] },
  { title: "中国地震局", url: "https://www.cea.gov.cn", desc: "中国地震局", tags: ["权威"] },
  { title: "中国气象局", url: "https://www.cma.gov.cn", desc: "中国气象局", tags: ["权威"] },
  { title: "中国水利部", url: "https://www.mwr.gov.cn", desc: "中国水利部", tags: ["权威"] },
  { title: "美国联邦应急管理署", url: "https://www.fema.gov", desc: "美国联邦应急管理署", tags: ["权威"] },
  { title: "美国国家气象局", url: "https://www.weather.gov", desc: "美国国家气象局", tags: ["权威"] },
  { title: "美国疾病控制与预防中心", url: "https://www.cdc.gov", desc: "美国疾病控制与预防中心", tags: ["权威"] },
  { title: "美国核管理委员会", url: "https://www.nrc.gov", desc: "美国核管理委员会", tags: ["权威"] },
]);
