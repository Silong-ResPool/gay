/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：宇宙自然（分类 id：u-a）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-a.js
 */

SL_DATA.category("u-a", [
  { title: "NASA", url: "https://www.nasa.gov", desc: "NASA", tags: ["权威"] },
  { title: "ESA", url: "https://www.esa.int", desc: "ESA", tags: ["权威"] },
  { title: "JAXA", url: "https://global.jaxa.jp", desc: "JAXA", tags: ["权威"] },
  { title: "中国国家航天局", url: "https://www.cnsa.gov.cn", desc: "中国国家航天局", tags: ["权威"] },
  { title: "ISRO", url: "https://www.isro.gov.in", desc: "ISRO", tags: ["权威"] },
  { title: "加拿大航天局", url: "https://www.asc-csa.gc.ca", desc: "加拿大航天局", tags: ["权威"] },
  { title: "DLR", url: "https://www.dlr.de", desc: "DLR", tags: ["权威"] },
  { title: "CNES", url: "https://www.cnes.fr", desc: "CNES", tags: ["权威"] },
  { title: "Roscosmos", url: "https://www.roscosmos.ru", desc: "Roscosmos", tags: ["权威"] },
  { title: "ESO", url: "https://www.eso.org", desc: "ESO", tags: ["权威"] },
  { title: "STScI", url: "https://www.stsci.edu", desc: "STScI", tags: ["权威"] },
  { title: "哈勃望远镜", url: "https://hubblesite.org", desc: "哈勃望远镜", tags: ["权威"] },
  { title: "詹姆斯·韦布望远镜", url: "https://webbtelescope.org", desc: "詹姆斯·韦布望远镜", tags: ["权威"] },
  { title: "钱德拉X射线天文台", url: "https://chandra.harvard.edu", desc: "钱德拉X射线天文台", tags: ["权威"] },
  { title: "中国科学院国家授时中心", url: "https://www.ntsc.ac.cn", desc: "中国科学院国家授时中心", tags: ["权威"] },
  { title: "联合国外层空间事务厅", url: "https://www.unoosa.org", desc: "联合国外层空间事务厅", tags: ["权威"] },
  { title: "SKA天文台", url: "https://www.skaobservatory.org", desc: "SKA天文台", tags: ["权威"] },
  { title: "英国科学与技术设施理事会", url: "https://www.stfc.ac.uk", desc: "英国科学与技术设施理事会", tags: ["权威"] },
  { title: "澳大利亚联邦科工组织", url: "https://www.csiro.au", desc: "澳大利亚联邦科工组织", tags: ["权威"] },
  { title: "帕克太阳探测器", url: "https://parkersolarprobe.jhuapl.edu", desc: "帕克太阳探测器", tags: ["权威"] },
  { title: "美国国家科学院", url: "https://www.nationalacademies.org", desc: "美国国家科学院", tags: ["权威"] },
  { title: "洛厄尔天文台", url: "https://lowell.edu", desc: "洛厄尔天文台", tags: ["权威"] },
  { title: "阿德勒天文馆", url: "https://www.adlerplanetarium.org", desc: "阿德勒天文馆", tags: ["权威"] },
  { title: "NASA ADS", url: "https://ui.adsabs.harvard.edu", desc: "NASA ADS", tags: ["权威"] },
  { title: "北京天文馆", url: "https://www.bjp.org.cn", desc: "北京天文馆", tags: ["权威"] },
  { title: "NED", url: "https://ned.ipac.caltech.edu", desc: "NED", tags: ["权威"] },
  { title: "SIMBAD", url: "https://simbad.cds.unistra.fr", desc: "SIMBAD", tags: ["权威"] },
  { title: "国际虚拟天文台联盟", url: "https://www.ivoa.net", desc: "国际虚拟天文台联盟", tags: ["权威"] },
  { title: "Zooniverse", url: "https://www.zooniverse.org", desc: "Zooniverse", tags: ["权威"] },
  { title: "国际天文学联合会", url: "https://www.iau.org", desc: "国际天文学联合会", tags: ["权威"] },
  { title: "小行星中心", url: "https://www.minorplanetcenter.net", desc: "小行星中心", tags: ["权威"] },
  { title: "JPL Horizons", url: "https://ssd.jpl.nasa.gov", desc: "JPL Horizons", tags: ["权威"] },
  { title: "NSSDC", url: "https://nssdc.gsfc.nasa.gov", desc: "NSSDC", tags: ["权威"] },
  { title: "SpaceWeather", url: "https://www.spaceweather.com", desc: "SpaceWeather", tags: ["权威"] },
  { title: "NOAA空间天气预报中心", url: "https://www.swpc.noaa.gov", desc: "NOAA空间天气预报中心", tags: ["权威"] },
  { title: "NOAA国家环境信息中心", url: "https://www.ncei.noaa.gov", desc: "NOAA国家环境信息中心", tags: ["权威"] },
  { title: "NOAA", url: "https://www.noaa.gov", desc: "NOAA", tags: ["权威"] },
  { title: "美国国家气象局", url: "https://www.weather.gov", desc: "美国国家气象局", tags: ["权威"] },
  { title: "美国地质调查局", url: "https://www.usgs.gov", desc: "美国地质调查局", tags: ["权威"] },
  { title: "USGS地震", url: "https://earthquake.usgs.gov", desc: "USGS地震", tags: ["权威"] },
  { title: "史密森尼全球火山计划", url: "https://volcano.si.edu", desc: "史密森尼全球火山计划", tags: ["权威"] },
  { title: "英国地质调查局", url: "https://www.bgs.ac.uk", desc: "英国地质调查局", tags: ["权威"] },
  { title: "国际地球自转服务", url: "https://www.iers.org", desc: "国际地球自转服务", tags: ["权威"] },
  { title: "国际计量局", url: "https://www.bipm.org", desc: "国际计量局", tags: ["权威"] },
  { title: "NIST时间", url: "https://www.time.gov", desc: "NIST时间", tags: ["权威"] },
  { title: "NIST", url: "https://www.nist.gov", desc: "NIST", tags: ["权威"] },
  { title: "国际地震中心", url: "https://www.isc.ac.uk", desc: "国际地震中心", tags: ["权威"] },
  { title: "欧洲地中海地震中心", url: "https://www.emsc-csem.org", desc: "欧洲地中海地震中心", tags: ["权威"] },
  { title: "GFZ", url: "https://www.gfz-potsdam.de", desc: "GFZ", tags: ["权威"] },
  { title: "NASA GISS", url: "https://www.giss.nasa.gov", desc: "NASA GISS", tags: ["权威"] },
  { title: "NOAA全球监测实验室", url: "https://gml.noaa.gov", desc: "NOAA全球监测实验室", tags: ["权威"] },
  { title: "IPCC", url: "https://www.ipcc.ch", desc: "IPCC", tags: ["权威"] },
  { title: "世界气象组织", url: "https://wmo.int", desc: "世界气象组织", tags: ["权威"] },
  { title: "联合国环境规划署", url: "https://www.unep.org", desc: "联合国环境规划署", tags: ["权威"] },
  { title: "世界自然保护联盟", url: "https://www.iucn.org", desc: "世界自然保护联盟", tags: ["权威"] },
  { title: "世界自然基金会", url: "https://www.worldwildlife.org", desc: "世界自然基金会", tags: ["权威"] },
  { title: "Nature", url: "https://www.nature.com", desc: "Nature", tags: ["权威"] },
  { title: "Science", url: "https://www.science.org", desc: "Science", tags: ["权威"] },
  { title: "科学美国人", url: "https://www.scientificamerican.com", desc: "科学美国人", tags: ["权威"] },
  { title: "新科学家", url: "https://www.newscientist.com", desc: "新科学家", tags: ["权威"] },
  { title: "Sky & Telescope", url: "https://skyandtelescope.org", desc: "Sky & Telescope", tags: ["权威"] },
  { title: "Astronomy", url: "https://astronomy.com", desc: "Astronomy", tags: ["权威"] },
  { title: "Space.com", url: "https://www.space.com", desc: "Space.com", tags: ["权威"] },
  { title: "Phys.org", url: "https://phys.org", desc: "Phys.org", tags: ["权威"] },
  { title: "arXiv", url: "https://arxiv.org", desc: "arXiv", tags: ["权威"] },
  { title: "EarthSky", url: "https://earthsky.org", desc: "EarthSky", tags: ["权威"] },
  { title: "Universe Today", url: "https://www.universetoday.com", desc: "Universe Today", tags: ["权威"] },
  { title: "行星学会", url: "https://www.planetary.org", desc: "行星学会", tags: ["权威"] },
  { title: "SETI研究所", url: "https://www.seti.org", desc: "SETI研究所", tags: ["权威"] },
  { title: "绿岸天文台", url: "https://greenbankobservatory.org", desc: "绿岸天文台", tags: ["权威"] },
  { title: "ALMA", url: "https://www.almaobservatory.org", desc: "ALMA", tags: ["权威"] },
  { title: "NRAO", url: "https://www.nrao.edu", desc: "NRAO", tags: ["权威"] },
  { title: "凯克天文台", url: "https://www.keckobservatory.org", desc: "凯克天文台", tags: ["权威"] },
  { title: "双子座天文台", url: "https://www.gemini.edu", desc: "双子座天文台", tags: ["权威"] },
  { title: "昴星团望远镜", url: "https://subarutelescope.org", desc: "昴星团望远镜", tags: ["权威"] },
  { title: "加法夏望远镜", url: "https://www.cfht.hawaii.edu", desc: "加法夏望远镜", tags: ["权威"] },
  { title: "ESA Gaia", url: "https://www.cosmos.esa.int", desc: "ESA Gaia", tags: ["权威"] },
  { title: "斯隆数字巡天", url: "https://www.sdss.org", desc: "斯隆数字巡天", tags: ["权威"] },
  { title: "暗能量巡天", url: "https://www.darkenergysurvey.org", desc: "暗能量巡天", tags: ["权威"] },
  { title: "鲁宾天文台", url: "https://rubinobservatory.org", desc: "鲁宾天文台", tags: ["权威"] },
  { title: "CERN", url: "https://home.cern", desc: "CERN", tags: ["权威"] },
  { title: "费米实验室", url: "https://www.fnal.gov", desc: "费米实验室", tags: ["权威"] },
  { title: "布鲁克海文实验室", url: "https://www.bnl.gov", desc: "布鲁克海文实验室", tags: ["权威"] },
  { title: "SLAC", url: "https://www.slac.stanford.edu", desc: "SLAC", tags: ["权威"] },
  { title: "劳伦斯伯克利实验室", url: "https://www.lbl.gov", desc: "劳伦斯伯克利实验室", tags: ["权威"] },
  { title: "Kavli IPMU", url: "https://www.ipmu.jp", desc: "Kavli IPMU", tags: ["权威"] },
  { title: "圆周理论物理研究所", url: "https://perimeterinstitute.ca", desc: "圆周理论物理研究所", tags: ["权威"] },
  { title: "马普天文研究所", url: "https://www.mpia.de", desc: "马普天文研究所", tags: ["权威"] },
  { title: "马普地外物理研究所", url: "https://www.mpe.mpg.de", desc: "马普地外物理研究所", tags: ["权威"] },
  { title: "意大利国家天体物理研究所", url: "https://www.inaf.it", desc: "意大利国家天体物理研究所", tags: ["权威"] },
  { title: "英国皇家天文学会", url: "https://ras.ac.uk", desc: "英国皇家天文学会", tags: ["权威"] },
  { title: "美国天文学会", url: "https://aas.org", desc: "美国天文学会", tags: ["权威"] },
  { title: "美国地球物理联合会", url: "https://www.agu.org", desc: "美国地球物理联合会", tags: ["权威"] },
  { title: "中国地震局", url: "https://www.cea.gov.cn", desc: "中国地震局", tags: ["权威"] },
  { title: "中国气象局", url: "https://www.cma.gov.cn", desc: "中国气象局", tags: ["权威"] },
  { title: "国家空间科学中心", url: "https://www.nssc.ac.cn", desc: "国家空间科学中心", tags: ["权威"] },
  { title: "紫金山天文台", url: "https://www.pmo.ac.cn", desc: "紫金山天文台", tags: ["权威"] },
  { title: "国家天文台", url: "https://www.nao.cas.cn", desc: "国家天文台", tags: ["权威"] },
  { title: "上海天文台", url: "https://www.shao.ac.cn", desc: "上海天文台", tags: ["权威"] },
  { title: "中国科学院", url: "https://www.cas.cn", desc: "中国科学院", tags: ["权威"] },
]);
