/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：生活服务（分类 id：life）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/life.js
 */

SL_DATA.category("life", [
  { title: "食用手册", url: "https://cook.yunyoujun.cn/", desc: "根据食材一键生成菜谱的网站", tags: ["菜谱生成", "食材匹配", "免费", "实用"] },
  { title: "一淘", url: "https://www.taobao.com/wangwang/ytao/index.html", desc: "淘宝官方优惠优惠券及返利平台", tags: ["优惠券", "返利", "淘宝官方", "购物"] },
  { title: "京东", url: "https://www.jd.com/", desc: "综合电商平台，提供各类商品购物服务", tags: ["电商", "购物", "物流快", "正品保障"] },
  { title: "高德地图", url: "https://amap.com/", desc: "地图导航与生活服务平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "美团", url: "https://www.meituan.com/", desc: "外卖、到店消费等优惠平台", tags: ["外卖", "到店", "优惠", "生活服务"] },
  { title: "拼多多", url: "https://www.pinduoduo.com/", desc: "拼团优惠及低价商品平台", tags: ["拼团", "低价", "商品", "购物"] },
  { title: "饿了么", url: "https://www.ele.me/", desc: "外卖订餐平台，提供快速配送服务", tags: ["外卖", "订餐", "配送", "优惠"] },
  { title: "唯品会", url: "https://www.vip.com/", desc: "品牌特卖及限时优惠平台", tags: ["品牌", "特卖", "限时", "优惠"] },
  { title: "苏宁易购", url: "https://www.suning.com/", desc: "家电数码及生活用品电商平台", tags: ["家电", "数码", "生活用品", "电商"] },
  { title: "天猫", url: "https://www.tmall.com/", desc: "品牌正品购物平台", tags: ["品牌", "正品", "购物", "平台"] },
  { title: "大众点评", url: "https://www.dianping.com/", desc: "生活服务商家点评平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "闲鱼", url: "https://www.goofish.com/", desc: "阿里二手交易平台，可买卖闲置物品并信用评估", tags: ["二手", "交易", "中文"] },
  { title: "转转", url: "https://www.zhuanzhuan.com/", desc: "二手手机与闲置物品交易平台，提供验机服务", tags: ["二手", "验机", "中文"] },
  { title: "1688", url: "https://www.1688.com/", desc: "阿里批发采购平台，适合小商家找货源和比价", tags: ["批发", "货源", "中文"] },
  { title: "亚马逊中国", url: "https://www.amazon.cn/", desc: "亚马逊中国站，可购买海外直邮与电子书", tags: ["海淘", "电商", "国际"] },
  { title: "eBay", url: "https://www.ebay.com/", desc: "国际 C2C 拍卖与购物平台，适合淘海外二手商品", tags: ["国际", "拍卖", "英文"] },
  { title: "速卖通", url: "https://www.aliexpress.com/", desc: "阿里面向海外的跨境电商，中国卖家出口商品", tags: ["跨境", "出口", "中文"] },
  { title: "网易严选", url: "https://you.163.com/", desc: "网易自营生活品牌，主打简约设计和品质日用", tags: ["自营", "家居", "中文"] },
  { title: "小米商城", url: "https://www.mi.com/", desc: "小米官方商城，购买手机、智能家居与生态链产品", tags: ["数码", "官方", "中文"] },
  { title: "华为商城", url: "https://www.vmall.com/", desc: "华为官方商城，销售手机、平板与智慧屏等产品", tags: ["数码", "官方", "中文"] },
  { title: "得物", url: "https://www.dewu.com/", desc: "潮流单品交易与鉴定平台，球鞋潮牌可验真", tags: ["潮鞋", "鉴定", "中文"] },
  { title: "慢慢买", url: "https://www.manmanbuy.com/", desc: "历史价格查询与比价工具，可判断促销是否真降价", tags: ["比价", "历史价", "中文"] },
  { title: "叮咚买菜", url: "https://www.ddmaicai.com/", desc: "生鲜电商平台，提供蔬菜水果与预制菜即时配送", tags: ["生鲜", "配送", "中文"] },
  { title: "朴朴超市", url: "https://www.pupumall.com/", desc: "前置仓生鲜超市，主打快速送达与日常食材", tags: ["生鲜", "快送", "中文"] },
  { title: "山姆会员店", url: "https://www.samsclub.cn/", desc: "仓储式会员制超市，大包装商品适合家庭采购", tags: ["会员店", "商超", "中文"] },
  { title: "肯德基", url: "https://www.kfc.com.cn/", desc: "肯德基中国官网，可查菜单、优惠券和门店", tags: ["快餐", "优惠", "中文"] },
  { title: "麦当劳", url: "https://www.mcdonalds.com.cn/", desc: "麦当劳中国官网，提供菜单、优惠和麦乐送服务", tags: ["快餐", "外卖", "中文"] },
  { title: "星巴克", url: "https://www.starbucks.com.cn/", desc: "星巴克中国官网，可查看门店与会员活动", tags: ["咖啡", "门店", "中文"] },
  { title: "瑞幸咖啡", url: "https://www.luckincoffee.com/", desc: "连锁咖啡品牌，线上下单常有折扣券", tags: ["咖啡", "优惠", "中文"] },
  { title: "喜茶", url: "https://www.heytea.com/", desc: "新式茶饮品牌，可在线点单并查看新品", tags: ["茶饮", "点单", "中文"] },
  { title: "下厨房", url: "https://www.xiachufang.com/", desc: "家庭菜谱社区，可搜做法并按食材找菜谱", tags: ["菜谱", "美食", "中文"] },
  { title: "豆果美食", url: "https://www.douguo.com/", desc: "美食菜谱分享平台，含图文和视频教程", tags: ["菜谱", "社区", "中文"] },
  { title: "同程旅行", url: "https://www.ly.com/", desc: "在线旅行平台，门票与火车票预订较方便", tags: ["旅行", "门票", "中文"] },
  { title: "途家", url: "https://www.tujia.com/", desc: "民宿与公寓短租平台，适合家庭出游住宿", tags: ["民宿", "短租", "中文"] },
  { title: "Airbnb", url: "https://www.airbnb.cn/", desc: "全球民宿短租平台，可预订特色房源与体验", tags: ["民宿", "全球", "需代理"] },
  { title: "飞常准", url: "https://www.variflight.com/", desc: "航班动态查询工具，可看延误、登机口和机场情况", tags: ["航班", "动态", "中文"] },
  { title: "航旅纵横", url: "https://www.umetrip.com/", desc: "民航官方航班信息服务，可管理行程与选座", tags: ["航班", "行程", "中文"] },
  { title: "腾讯地图", url: "https://map.qq.com/", desc: "腾讯地图导航服务，可查路线并查看实时公交", tags: ["地图", "公交", "中文"] },
  { title: "滴滴出行", url: "https://www.xiaojukeji.com/", desc: "网约车平台，可叫快车、专车和代驾", tags: ["打车", "出行", "中文"] },
  { title: "曹操出行", url: "https://www.caocao.com.cn/", desc: "吉利旗下网约车平台，主打新能源专车服务", tags: ["网约车", "新能源", "中文"] },
  { title: "T3出行", url: "https://www.t3go.cn/", desc: "多家车企合作的网约车平台，覆盖多个城市", tags: ["网约车", "出行", "中文"] },
  { title: "贝壳找房", url: "https://www.ke.com/", desc: "房产交易与租赁平台，提供房源信息和估价", tags: ["房产", "租房", "中文"] },
  { title: "链家", url: "https://www.lianjia.com/", desc: "房产经纪品牌，可查二手房源与成交价格", tags: ["二手房", "中介", "中文"] },
  { title: "安居客", url: "https://www.anjuke.com/", desc: "房产信息平台，覆盖新房、二手房和租房", tags: ["房产", "租房", "中文"] },
  { title: "房天下", url: "https://www.fang.com/", desc: "房地产门户，提供楼盘资讯与二手房信息", tags: ["房产", "楼盘", "中文"] },
  { title: "自如", url: "https://www.ziroom.com/", desc: "长租公寓品牌，提供整租合租与保洁维修服务", tags: ["租房", "公寓", "中文"] },
  { title: "58同城", url: "https://www.58.com/", desc: "分类信息平台，可找房、找工作与二手交易", tags: ["分类信息", "租房", "中文"] },
  { title: "国家电网", url: "https://www.95598.cn/", desc: "国家电网网上营业厅，可查电费并在线缴费", tags: ["电费", "缴费", "官方"] },
  { title: "支付宝", url: "https://www.alipay.com/", desc: "蚂蚁集团支付平台，支持缴费、转账和政务服务", tags: ["支付", "生活缴费", "中文"] },
  { title: "云闪付", url: "https://www.95516.com/", desc: "中国银联移动支付应用，可管理银行卡与缴费", tags: ["支付", "银联", "官方"] },
  { title: "中国银行", url: "https://www.boc.cn/", desc: "中国银行官网，提供个人网银与外汇服务", tags: ["银行", "外汇", "官方"] },
  { title: "工商银行", url: "https://www.icbc.com.cn/", desc: "中国工商银行官网，可办理网银与账户查询", tags: ["银行", "网银", "官方"] },
  { title: "建设银行", url: "https://www.ccb.com/", desc: "中国建设银行官网，提供个人与企业金融服务", tags: ["银行", "金融", "官方"] },
  { title: "招商银行", url: "https://www.cmbchina.com/", desc: "招商银行官网，可查账户并办理信用卡业务", tags: ["银行", "信用卡", "官方"] },
  { title: "中国邮政", url: "https://www.chinapost.com.cn/", desc: "中国邮政官网，提供邮政业务与网点查询服务", tags: ["邮政", "网点", "官方"] },
  { title: "顺丰速运", url: "https://www.sf-express.com/", desc: "顺丰官方快递平台，可寄件、查物流和预约上门", tags: ["快递", "物流", "官方"] },
  { title: "菜鸟", url: "https://www.cainiao.com/", desc: "阿里物流平台，可查多家快递包裹并预约寄件", tags: ["物流", "快递", "中文"] },
  { title: "中通快递", url: "https://www.zto.com/", desc: "中通官方查询入口，可查运单轨迹与网点", tags: ["快递", "查询", "官方"] },
  { title: "圆通速递", url: "https://www.yto.net.cn/", desc: "圆通官方快递服务，支持运单查询和在线寄件", tags: ["快递", "查询", "官方"] },
  { title: "申通快递", url: "https://www.sto.cn/", desc: "申通官方物流查询与寄件服务入口", tags: ["快递", "物流", "官方"] },
  { title: "韵达快递", url: "https://www.yundaex.com/", desc: "韵达官方运单查询与网点服务入口", tags: ["快递", "查询", "官方"] },
  { title: "国家政务服务平台", url: "https://gjzwfw.www.gov.cn/", desc: "全国一体化政务服务平台，可办理跨地区事项", tags: ["政务", "办事", "官方"] },
  { title: "交管12123", url: "https://www.122.gov.cn/", desc: "公安部交通管理服务平台，可查违章和预约考试", tags: ["交管", "违章", "官方"] },
  { title: "中国天气网", url: "https://www.weather.com.cn/", desc: "中国气象局主办天气网站，可查天气预报与预警", tags: ["天气", "预报", "官方"] },
  { title: "丁香医生", url: "https://www.dxy.com/", desc: "医学科普与在线问诊平台，可查疾病和药品信息", tags: ["健康", "科普", "中文"] },
  { title: "大麦网", url: "https://www.damai.cn/", desc: "演出票务平台，可购买演唱会、话剧和体育赛事门票", tags: ["演出", "票务", "中文"] },
  { title: "天鹅到家", url: "https://www.daojia.com/", desc: "家政服务平台，可预约保洁、保姆和维修", tags: ["家政", "保洁", "中文"] },
  { title: "海底捞", url: "https://www.haidilao.com/", desc: "火锅连锁品牌官网，可查门店、排号和会员权益", tags: ["餐饮", "火锅", "中文"] },
  { title: "Agoda", url: "https://www.agoda.com/", desc: "国际酒店预订平台，东南亚房源价格有优势", tags: ["酒店", "东南亚", "英文"] },
  { title: "抖音", url: "https://www.douyin.com/", desc: "短视频平台，内置商城与直播带货可边看边买", tags: ["短视频", "直播", "购物"] },
  { title: "快手", url: "https://www.kuaishou.com/", desc: "短视频与直播社区，覆盖下沉市场与直播电商", tags: ["短视频", "直播", "中文"] },
  { title: "小红书", url: "https://www.xiaohongshu.com/", desc: "生活方式社区，可查看商品测评与消费笔记", tags: ["种草", "社区", "中文"] },
  { title: "当当", url: "https://www.dangdang.com/", desc: "以图书起家的电商平台，图书品类和促销活动较多", tags: ["图书", "电商", "中文"] },
  { title: "什么值得买", url: "https://www.smzdm.com/", desc: "导购社区，聚合优惠信息与值友购物攻略", tags: ["导购", "优惠", "中文"] },
  { title: "盒马", url: "https://www.freshippo.com/", desc: "阿里新零售超市，支持线上下单最快半小时送达", tags: ["生鲜", "新零售", "配送"] },
  { title: "携程", url: "https://www.ctrip.com/", desc: "综合旅行预订平台，覆盖机票、酒店与度假产品", tags: ["旅行", "酒店", "中文"] },
  { title: "去哪儿", url: "https://www.qunar.com/", desc: "旅行搜索比价平台，可查机票与酒店低价", tags: ["机票", "比价", "中文"] },
  { title: "飞猪", url: "https://www.fliggy.com/", desc: "阿里旅行平台，提供机票酒店与景区门票预订", tags: ["旅行", "阿里", "中文"] },
  { title: "马蜂窝", url: "https://www.mafengwo.cn/", desc: "旅行攻略与游记社区，可查目的地玩法和路线", tags: ["攻略", "游记", "中文"] },
  { title: "穷游网", url: "https://www.qyer.com/", desc: "出境游攻略社区，提供行程助手和游记分享", tags: ["出境", "攻略", "中文"] },
  { title: "Booking", url: "https://www.booking.com/", desc: "全球酒店预订平台，可比较价格并免费取消", tags: ["酒店", "全球", "英文"] },
  { title: "12306", url: "https://www.12306.cn/", desc: "中国铁路官方售票平台，可查余票并购买火车票", tags: ["火车票", "官方", "中文"] },
  { title: "高德地图", url: "https://www.amap.com/", desc: "阿里旗下地图导航，提供驾车公交路线与实时路况", tags: ["地图", "导航", "中文"] },
  { title: "百度地图", url: "https://map.baidu.com/", desc: "百度地图服务，支持路线规划、街景和打车", tags: ["地图", "导航", "中文"] },
  { title: "中国政府网", url: "https://www.gov.cn/", desc: "国务院官方网站，发布政策文件与政务信息", tags: ["政务", "政策", "官方"] },
  { title: "国家税务总局", url: "https://www.chinatax.gov.cn/", desc: "国家税务总局官网，发布税收政策与办税指引", tags: ["税务", "政策", "官方"] },
  { title: "国家医保局", url: "https://www.nhsa.gov.cn/", desc: "国家医疗保障局官网，可查医保政策与药品目录", tags: ["医保", "政策", "官方"] },
  { title: "好大夫在线", url: "https://www.haodf.com/", desc: "医生在线问诊与预约挂号平台，可按科室找医生", tags: ["问诊", "挂号", "中文"] },
  { title: "微医", url: "https://www.guahao.com/", desc: "互联网医疗平台，提供在线问诊与预约挂号", tags: ["医疗", "挂号", "中文"] },
  { title: "猫眼电影", url: "https://www.maoyan.com/", desc: "电影演出购票平台，可查排片、评分并选座", tags: ["电影", "购票", "中文"] },
  { title: "永辉超市", url: "https://www.yonghui.com.cn/", desc: "生鲜商超线上购与门店查询", tags: ["商超", "生鲜", "中文"] },
  { title: "沃尔玛", url: "https://www.walmart.cn/", desc: "沃尔玛中国官方商城", tags: ["商超", "官方", "中文"] },
  { title: "家乐福", url: "https://www.carrefour.com.cn/", desc: "家乐福中国官方站点", tags: ["商超", "官方", "中文"] },
  { title: "大润发", url: "https://www.rt-mart.com.cn/", desc: "大润发优鲜与门店服务", tags: ["商超", "生鲜", "中文"] },
  { title: "7-Eleven", url: "https://www.7-11.cn/", desc: "便利店门店查询与服务", tags: ["便利店", "门店", "中文"] },
  { title: "全家", url: "https://www.family.com.cn/", desc: "全家便利店官方站点", tags: ["便利店", "门店", "中文"] },
  { title: "罗森", url: "https://www.lawson.com.cn/", desc: "罗森便利店中国官网", tags: ["便利店", "门店", "中文"] },
  { title: "途牛", url: "https://www.tuniu.com/", desc: "跟团游与自由行预订", tags: ["旅行", "跟团", "中文"] },
  { title: "驴妈妈", url: "https://www.lvmama.com/", desc: "景区门票与周边游预订", tags: ["门票", "周边游", "中文"] }
]);
