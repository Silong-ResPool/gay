/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：旅游地理（分类 id：u-v）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/u-v.js
 */

SL_DATA.category("u-v", [
  { title: "联合国世界旅游组织", url: "https://www.unwto.org", desc: "联合国世界旅游组织", tags: ["权威"] },
  { title: "世界旅游及旅行理事会", url: "https://wttc.org", desc: "世界旅游及旅行理事会", tags: ["权威"] },
  { title: "联合国教科文组织世界遗产中心", url: "https://whc.unesco.org", desc: "联合国教科文组织世界遗产中心", tags: ["权威"] },
  { title: "中国文化和旅游部", url: "https://www.mct.gov.cn", desc: "中国文化和旅游部", tags: ["权威"] },
  { title: "中国旅游研究院", url: "https://www.ctaweb.org.cn", desc: "中国旅游研究院", tags: ["权威"] },
  { title: "中国国家地理", url: "https://www.dili360.com", desc: "中国国家地理", tags: ["权威"] },
  { title: "国家地理", url: "https://www.nationalgeographic.com", desc: "国家地理", tags: ["权威"] },
  { title: "国家林业和草原局", url: "https://www.forestry.gov.cn", desc: "国家林业和草原局", tags: ["权威"] },
  { title: "美国国家公园管理局", url: "https://www.nps.gov", desc: "美国国家公园管理局", tags: ["权威"] },
  { title: "加拿大公园管理局", url: "https://parks.canada.ca", desc: "加拿大公园管理局", tags: ["权威"] },
  { title: "澳大利亚公园管理局", url: "https://parksaustralia.gov.au", desc: "澳大利亚公园管理局", tags: ["权威"] },
  { title: "新西兰环保部", url: "https://www.doc.govt.nz", desc: "新西兰环保部", tags: ["权威"] },
  { title: "英国国家公园", url: "https://www.nationalparks.uk", desc: "英国国家公园", tags: ["权威"] },
  { title: "日本环境省", url: "https://www.env.go.jp", desc: "日本环境省", tags: ["权威"] },
  { title: "瑞士国家公园", url: "https://www.nationalpark.ch", desc: "瑞士国家公园", tags: ["权威"] },
  { title: "非洲公园", url: "https://www.africanparks.org", desc: "非洲公园", tags: ["权威"] },
  { title: "世界自然保护联盟", url: "https://www.iucn.org", desc: "世界自然保护联盟", tags: ["权威"] },
  { title: "世界自然基金会", url: "https://www.worldwildlife.org", desc: "世界自然基金会", tags: ["权威"] },
  { title: "保护国际", url: "https://www.conservation.org", desc: "保护国际", tags: ["权威"] },
  { title: "大自然保护协会", url: "https://www.nature.org", desc: "大自然保护协会", tags: ["权威"] },
  { title: "联合国环境规划署", url: "https://www.unep.org", desc: "联合国环境规划署", tags: ["权威"] },
  { title: "Google 地图", url: "https://maps.google.com", desc: "Google 地图", tags: ["权威"] },
  { title: "Google Earth", url: "https://earth.google.com", desc: "Google Earth", tags: ["权威"] },
  { title: "百度地图", url: "https://map.baidu.com", desc: "百度地图", tags: ["权威"] },
  { title: "高德地图", url: "https://www.amap.com", desc: "高德地图", tags: ["权威"] },
  { title: "OpenStreetMap", url: "https://www.openstreetmap.org", desc: "OpenStreetMap", tags: ["权威"] },
  { title: "天地图", url: "https://www.tianditu.gov.cn", desc: "天地图", tags: ["权威"] },
  { title: "中国自然资源部", url: "https://www.mnr.gov.cn", desc: "中国自然资源部", tags: ["权威"] },
  { title: "中国测绘科学研究院", url: "https://www.casm.ac.cn", desc: "中国测绘科学研究院", tags: ["权威"] },
  { title: "美国地质调查局", url: "https://www.usgs.gov", desc: "美国地质调查局", tags: ["权威"] },
  { title: "美国国家海洋和大气管理局", url: "https://www.noaa.gov", desc: "美国国家海洋和大气管理局", tags: ["权威"] },
  { title: "NASA 地球数据", url: "https://earthdata.nasa.gov", desc: "NASA 地球数据", tags: ["权威"] },
  { title: "欧洲空间局", url: "https://www.esa.int", desc: "欧洲空间局", tags: ["权威"] },
  { title: "哥白尼计划", url: "https://www.copernicus.eu", desc: "哥白尼计划", tags: ["权威"] },
  { title: "GeoNames", url: "https://www.geonames.org", desc: "GeoNames", tags: ["权威"] },
  { title: "Natural Earth", url: "https://www.naturalearthdata.com", desc: "Natural Earth", tags: ["权威"] },
  { title: "GADM", url: "https://gadm.org", desc: "GADM", tags: ["权威"] },
  { title: "全球生物多样性信息网络", url: "https://www.gbif.org", desc: "全球生物多样性信息网络", tags: ["权威"] },
  { title: "WorldClim", url: "https://www.worldclim.org", desc: "WorldClim", tags: ["权威"] },
  { title: "美国国家雪冰数据中心", url: "https://nsidc.org", desc: "美国国家雪冰数据中心", tags: ["权威"] },
  { title: "联合国粮农组织", url: "https://www.fao.org", desc: "联合国粮农组织", tags: ["权威"] },
  { title: "联合国统计司", url: "https://unstats.un.org", desc: "联合国统计司", tags: ["权威"] },
  { title: "Lonely Planet", url: "https://www.lonelyplanet.com", desc: "Lonely Planet", tags: ["权威"] },
  { title: "Frommer's", url: "https://www.frommers.com", desc: "Frommer's", tags: ["权威"] },
  { title: "Fodor's", url: "https://www.fodors.com", desc: "Fodor's", tags: ["权威"] },
  { title: "Rick Steves", url: "https://www.ricksteves.com", desc: "Rick Steves", tags: ["权威"] },
  { title: "TripAdvisor", url: "https://www.tripadvisor.com", desc: "TripAdvisor", tags: ["权威"] },
  { title: "马蜂窝", url: "https://www.mafengwo.cn", desc: "马蜂窝", tags: ["权威"] },
  { title: "携程", url: "https://www.ctrip.com", desc: "携程", tags: ["权威"] },
  { title: "去哪儿", url: "https://www.qunar.com", desc: "去哪儿", tags: ["权威"] },
  { title: "Booking.com", url: "https://www.booking.com", desc: "Booking.com", tags: ["权威"] },
  { title: "Airbnb", url: "https://www.airbnb.com", desc: "Airbnb", tags: ["权威"] },
  { title: "穷游网", url: "https://www.qyer.com", desc: "穷游网", tags: ["权威"] },
  { title: "飞猪", url: "https://www.fliggy.com", desc: "飞猪", tags: ["权威"] },
  { title: "日本国家旅游局", url: "https://www.jnto.go.jp", desc: "日本国家旅游局", tags: ["权威"] },
  { title: "韩国旅游发展局", url: "https://english.visitkorea.or.kr", desc: "韩国旅游发展局", tags: ["权威"] },
  { title: "泰国旅游局", url: "https://www.tourismthailand.org", desc: "泰国旅游局", tags: ["权威"] },
  { title: "新加坡旅游局", url: "https://www.visitsingapore.com", desc: "新加坡旅游局", tags: ["权威"] },
  { title: "马来西亚旅游局", url: "https://www.malaysia.travel", desc: "马来西亚旅游局", tags: ["权威"] },
  { title: "印度尼西亚旅游局", url: "https://www.indonesia.travel", desc: "印度尼西亚旅游局", tags: ["权威"] },
  { title: "越南国家旅游局", url: "https://vietnam.travel", desc: "越南国家旅游局", tags: ["权威"] },
  { title: "印度旅游局", url: "https://www.incredibleindia.org", desc: "印度旅游局", tags: ["权威"] },
  { title: "澳大利亚旅游局", url: "https://www.australia.com", desc: "澳大利亚旅游局", tags: ["权威"] },
  { title: "新西兰旅游局", url: "https://www.newzealand.com", desc: "新西兰旅游局", tags: ["权威"] },
  { title: "加拿大旅游局", url: "https://www.destinationcanada.com", desc: "加拿大旅游局", tags: ["权威"] },
  { title: "美国国家旅游局", url: "https://www.visittheusa.com", desc: "美国国家旅游局", tags: ["权威"] },
  { title: "英国旅游局", url: "https://www.visitbritain.com", desc: "英国旅游局", tags: ["权威"] },
  { title: "法国旅游局", url: "https://www.france.fr", desc: "法国旅游局", tags: ["权威"] },
  { title: "德国旅游局", url: "https://www.germany.travel", desc: "德国旅游局", tags: ["权威"] },
  { title: "意大利旅游局", url: "https://www.italia.it", desc: "意大利旅游局", tags: ["权威"] },
  { title: "西班牙旅游局", url: "https://www.spain.info", desc: "西班牙旅游局", tags: ["权威"] },
  { title: "葡萄牙旅游局", url: "https://www.visitportugal.com", desc: "葡萄牙旅游局", tags: ["权威"] },
  { title: "荷兰旅游局", url: "https://www.holland.com", desc: "荷兰旅游局", tags: ["权威"] },
  { title: "比利时旅游局", url: "https://www.visitbelgium.com", desc: "比利时旅游局", tags: ["权威"] },
  { title: "瑞士旅游局", url: "https://www.myswitzerland.com", desc: "瑞士旅游局", tags: ["权威"] },
  { title: "奥地利旅游局", url: "https://www.austria.info", desc: "奥地利旅游局", tags: ["权威"] },
  { title: "挪威旅游局", url: "https://www.visitnorway.com", desc: "挪威旅游局", tags: ["权威"] },
  { title: "瑞典旅游局", url: "https://www.visitsweden.com", desc: "瑞典旅游局", tags: ["权威"] },
  { title: "芬兰旅游局", url: "https://www.visitfinland.com", desc: "芬兰旅游局", tags: ["权威"] },
  { title: "丹麦旅游局", url: "https://www.visitdenmark.com", desc: "丹麦旅游局", tags: ["权威"] },
  { title: "冰岛旅游局", url: "https://www.visiticeland.com", desc: "冰岛旅游局", tags: ["权威"] },
  { title: "希腊旅游局", url: "https://www.visitgreece.gr", desc: "希腊旅游局", tags: ["权威"] },
  { title: "土耳其旅游局", url: "https://www.goturkiye.com", desc: "土耳其旅游局", tags: ["权威"] },
  { title: "埃及旅游局", url: "https://www.egypt.travel", desc: "埃及旅游局", tags: ["权威"] },
  { title: "南非旅游局", url: "https://www.southafrica.net", desc: "南非旅游局", tags: ["权威"] },
  { title: "巴西旅游局", url: "https://www.visitbrasil.com", desc: "巴西旅游局", tags: ["权威"] },
  { title: "阿根廷旅游局", url: "https://www.argentina.travel", desc: "阿根廷旅游局", tags: ["权威"] },
  { title: "墨西哥旅游局", url: "https://www.visitmexico.com", desc: "墨西哥旅游局", tags: ["权威"] },
  { title: "加勒比旅游组织", url: "https://www.onecaribbean.org", desc: "加勒比旅游组织", tags: ["权威"] },
  { title: "迪拜旅游局", url: "https://www.visitdubai.com", desc: "迪拜旅游局", tags: ["权威"] },
  { title: "香港旅游发展局", url: "https://www.discoverhongkong.com", desc: "香港旅游发展局", tags: ["权威"] },
  { title: "澳门特别行政区政府旅游局", url: "https://www.macaotourism.gov.mo", desc: "澳门特别行政区政府旅游局", tags: ["权威"] },
  { title: "台湾观光局", url: "https://www.taiwan.net.tw", desc: "台湾观光局", tags: ["权威"] },
  { title: "中国气象局", url: "https://www.cma.gov.cn", desc: "中国气象局", tags: ["权威"] },
  { title: "中央气象台", url: "https://www.nmc.cn", desc: "中央气象台", tags: ["权威"] },
  { title: "世界气象组织", url: "https://wmo.int", desc: "世界气象组织", tags: ["权威"] },
  { title: "国际地图制图协会", url: "https://icaci.org", desc: "国际地图制图协会", tags: ["权威"] },
  { title: "国际地理联合会", url: "https://igu-online.org", desc: "国际地理联合会", tags: ["权威"] },
  { title: "美国地理学家协会", url: "https://www.aag.org", desc: "美国地理学家协会", tags: ["权威"] },
  { title: "皇家地理学会", url: "https://www.rgs.org", desc: "皇家地理学会", tags: ["权威"] },
]);
