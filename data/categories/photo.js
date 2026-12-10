/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：图集资源（分类 id：photo）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/photo.js
 */

SL_DATA.category("photo", [
  { title: "H萌妹", url: "https://www.hmoegirl.com/", desc: "ACG图集资源合集站", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "漫画导航站", url: "https://www.cmnav.com/", desc: "漫画资源导航合集站", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "StockSnap", url: "https://stocksnap.io/", desc: "CC0 授权的免费摄影图库，可按热度与标签浏览", tags: ["CC0", "免费", "摄影"] },
  { title: "Reshot", url: "https://www.reshot.io/", desc: "手工挑选的免费图片库，风格偏创意与日常", tags: ["免费", "手选", "创意"] },
  { title: "ISO Republic", url: "https://isorepublic.com/", desc: "提供免费高清照片与短视频，分类清晰", tags: ["免费", "照片视频", "高清"] },
  { title: "Gratisography", url: "https://gratisography.com/", desc: "风格搞怪夸张的免费图库，适合创意配图", tags: ["免费", "搞怪", "创意"] },
  { title: "Negative Space", url: "https://negativespace.co/", desc: "免费小众摄影图库，提供高分辨率原图", tags: ["免费", "小众", "高清"] },
  { title: "Skitterphoto", url: "https://skitterphoto.com/", desc: "CC0 公共领域摄影图库，可直接商用", tags: ["CC0", "免费", "摄影"] },
  { title: "Rawpixel", url: "https://www.rawpixel.com/", desc: "免费设计资源站，含公共领域老图与模板", tags: ["免费", "复古", "设计"] },
  { title: "Openverse", url: "https://openverse.org/", desc: "开放授权图片搜索引擎，可筛选 CC 协议", tags: ["CC", "搜索", "开放"] },
  { title: "Flickr", url: "https://www.flickr.com/", desc: "老牌摄影分享社区，可按授权协议筛选图片", tags: ["摄影社区", "授权筛选", "老牌"] },
  { title: "500px", url: "https://500px.com/", desc: "全球摄影师作品社区，以高质量风光与人像著称", tags: ["摄影", "作品集", "高质量"] },
  { title: "1x", url: "https://1x.com/", desc: "策展制摄影画廊，作品经过人工审核精选", tags: ["策展", "精选", "摄影"] },
  { title: "DPReview", url: "https://www.dpreview.com/", desc: "数码相机评测与摄影器材数据库，信息权威", tags: ["器材", "评测", "数据库"] },
  { title: "Photo.net", url: "https://photo.net/", desc: "老牌摄影论坛，含作品点评与器材讨论", tags: ["论坛", "点评", "老牌"] },
  { title: "Fstoppers", url: "https://fstoppers.com/", desc: "摄影与视频创作教学社区，教程质量较高", tags: ["教程", "创作", "社区"] },
  { title: "PetaPixel", url: "https://petapixel.com/", desc: "摄影行业新闻与器材资讯网站，更新及时", tags: ["新闻", "器材", "资讯"] },
  { title: "Tenor", url: "https://tenor.com/", desc: "动图与表情包搜索平台，资源丰富", tags: ["动图", "表情", "搜索"] },
  { title: "Imgflip", url: "https://imgflip.com/", desc: "在线表情包生成器，提供大量模板", tags: ["表情包", "模板", "在线"] },
  { title: "图虫", url: "https://tuchong.com/", desc: "国内摄影社区与图片库，含大量原创摄影作品", tags: ["中文", "摄影", "社区"] },
  { title: "昵图网", url: "https://www.nipic.com/", desc: "老牌中文图片素材共享站，含设计素材与背景图", tags: ["中文", "素材", "共享"] },
  { title: "包图网", url: "https://ibaotu.com/", desc: "中文商用视觉素材平台，覆盖海报与视频模板", tags: ["中文", "商用", "模板"] },
  { title: "摄图网", url: "https://699pic.com/", desc: "正版摄影与设计素材站，中文界面分类清晰", tags: ["中文", "正版", "摄影"] },
  { title: "觅知网", url: "https://www.51miz.com/", desc: "中文设计素材与模板下载站，涵盖多个行业", tags: ["中文", "素材", "模板"] },
  { title: "图怪兽", url: "https://818ps.com/", desc: "在线图片编辑与模板制作，适合新媒体配图", tags: ["在线", "模板", "简单"] },
  { title: "Canva", url: "https://www.canva.com/", desc: "在线平面设计平台，支持中文与海量模板", tags: ["在线", "模板", "多语言"] },
  { title: "Pixlr", url: "https://pixlr.com/", desc: "浏览器端图片编辑器，无需安装即可修图", tags: ["在线", "修图", "免安装"] },
  { title: "Wallhaven", url: "https://wallhaven.cc/", desc: "高分辨率壁纸站，支持标签筛选与分辨率过滤", tags: ["壁纸", "高分", "筛选"] },
  { title: "WallpaperAccess", url: "https://wallpaperaccess.com/", desc: "壁纸合集站，按主题与设备尺寸分类", tags: ["壁纸", "合集", "分类"] },
  { title: "Zedge", url: "https://www.zedge.net/", desc: "壁纸与铃声下载平台，移动端资源丰富", tags: ["壁纸", "铃声", "移动"] },
  { title: "HDWallpapers", url: "https://www.hdwallpapers.in/", desc: "高清桌面壁纸站，按题材与分辨率归档", tags: ["壁纸", "高清", "归档"] },
  { title: "Wallpaper Abyss", url: "https://wall.alphacoders.com/", desc: "大型壁纸库，含动漫、游戏与影视分类", tags: ["壁纸", "动漫", "游戏"] },
  { title: "Anime-Pictures", url: "https://anime-pictures.net/", desc: "动漫插画图库，支持标签与分辨率筛选", tags: ["动漫", "图库", "筛选"] },
  { title: "LOFTER", url: "https://www.lofter.com/", desc: "网易旗下创作社区，聚集大量插画与摄影作品", tags: ["中文", "插画", "社区"] },
  { title: "涂鸦王国", url: "https://www.poocg.com/", desc: "国内老牌插画社区，作品以原创绘画为主", tags: ["中文", "插画", "原创"] },
  { title: "米画师", url: "https://www.mihuashi.com/", desc: "中文约稿平台，可发布与承接插画委托", tags: ["约稿", "插画", "中文"] },
  { title: "中华珍宝馆", url: "https://www.ltfc.net/", desc: "中国历代书画高清数字图库，可按朝代检索", tags: ["古画", "高清", "中文"] },
  { title: "故宫数字文物库", url: "https://digicol.dpm.org.cn/", desc: "故宫博物院数字文物库，公开大量文物高清影像", tags: ["文物", "故宫", "高清"] },
  { title: "NASA Image Library", url: "https://images.nasa.gov/", desc: "NASA 官方图像库，公开航天与天文照片", tags: ["航天", "天文", "官方"] },
  { title: "unDraw", url: "https://undraw.co/", desc: "开源扁平插画库，可在线改色后下载 SVG", tags: ["开源", "插画", "SVG"] },
  { title: "Storyset", url: "https://storyset.com/", desc: "免费可编辑插画素材，适合网页与演示配图", tags: ["插画", "免费", "可编辑"] },
  { title: "Openclipart", url: "https://openclipart.org/", desc: "公共领域矢量剪贴画库，全部素材可免费使用", tags: ["矢量", "公共领域", "免费"] },
  { title: "Unsplash", url: "https://unsplash.com/", desc: "全球知名免费高清摄影图库，图片可商用且质量高，分类检索方便", tags: ["免费", "可商用", "高清"] },
  { title: "Pexels", url: "https://www.pexels.com/", desc: "免费照片与视频素材库，支持中文搜索，无需注册即可下载", tags: ["免费", "照片视频", "中文"] },
  { title: "Pixabay", url: "https://pixabay.com/", desc: "免费图片、矢量图与短视频素材站，CC0 授权可商用", tags: ["免费", "CC0", "多类型"] },
  { title: "Burst", url: "https://burst.shopify.com/", desc: "Shopify 推出的免费商用图库，偏电商与生活场景", tags: ["免费", "商用", "场景图"] },
  { title: "Kaboompics", url: "https://kaboompics.com/", desc: "免费摄影图库并提供配色方案，适合做设计参考", tags: ["免费", "配色", "摄影"] },
  { title: "Life of Pix", url: "https://www.lifeofpix.com/", desc: "免版权摄影素材站，画面干净，适合网页配图", tags: ["免费", "免版权", "高清"] },
  { title: "Picjumbo", url: "https://picjumbo.com/", desc: "免费可商用图片素材库，更新频繁", tags: ["免费", "商用", "素材"] },
  { title: "Wikimedia Commons", url: "https://commons.wikimedia.org/", desc: "维基共享资源，海量公共领域与自由授权媒体", tags: ["公共领域", "海量", "多语言"] },
  { title: "LensCulture", url: "https://www.lensculture.com/", desc: "当代摄影作品展示与赛事平台，偏艺术摄影", tags: ["当代", "艺术", "赛事"] },
  { title: "Magnum Photos", url: "https://www.magnumphotos.com/", desc: "玛格南图片社官网，收录经典纪实摄影作品", tags: ["纪实", "经典", "图片社"] },
  { title: "National Geographic", url: "https://www.nationalgeographic.com/", desc: "国家地理官网，海量自然人文纪实影像", tags: ["纪实", "自然", "权威"] },
  { title: "Reuters", url: "https://www.reuters.com/", desc: "路透社新闻图片频道，汇集全球新闻现场影像", tags: ["新闻", "现场", "通讯社"] },
  { title: "Imgur", url: "https://imgur.com/", desc: "图片分享与托管社区，适合快速传图与看图", tags: ["分享", "托管", "社区"] },
  { title: "Giphy", url: "https://giphy.com/", desc: "GIF 动图搜索引擎与素材库，可嵌入网页", tags: ["GIF", "搜索", "动图"] },
  { title: "Behance", url: "https://www.behance.net/", desc: "Adobe 旗下创意作品展示平台，涵盖设计各领域", tags: ["创意", "作品集", "设计"] },
  { title: "Dribbble", url: "https://dribbble.com/", desc: "设计师作品展示与灵感社区，偏 UI 与插画", tags: ["设计", "灵感", "社区"] },
  { title: "Pinterest", url: "https://www.pinterest.com/", desc: "图片灵感收藏与发现平台，适合做情绪板", tags: ["灵感", "收藏", "瀑布流"] },
  { title: "站酷 ZCOOL", url: "https://www.zcool.com.cn/", desc: "国内知名设计师社区，含插画、摄影与设计作品", tags: ["中文", "设计", "社区"] },
  { title: "花瓣网", url: "https://huaban.com/", desc: "中文图片灵感采集工具，可建画板收集素材", tags: ["中文", "采集", "灵感"] },
  { title: "千图网", url: "https://www.58pic.com/", desc: "中文设计素材下载站，含模板、矢量与图片", tags: ["中文", "素材", "模板"] },
  { title: "视觉中国", url: "https://www.vcg.com/", desc: "国内大型正版视觉素材平台，提供图片与视频授权", tags: ["中文", "正版", "授权"] },
  { title: "稿定设计", url: "https://www.gaoding.com/", desc: "在线平面设计工具，提供大量中文模板与抠图", tags: ["在线", "模板", "中文"] },
  { title: "创客贴", url: "https://www.chuangkit.com/", desc: "在线海报与新媒体图制作平台，模板丰富", tags: ["在线", "海报", "模板"] },
  { title: "Fotor", url: "https://www.fotor.com/", desc: "在线修图与拼图工具，含批量处理功能", tags: ["在线", "修图", "拼图"] },
  { title: "Photopea", url: "https://www.photopea.com/", desc: "网页版类 PS 编辑器，支持 PSD 与图层", tags: ["在线", "PSD", "图层"] },
  { title: "Remove.bg", url: "https://www.remove.bg/", desc: "AI 一键抠图工具，自动去除图片背景", tags: ["抠图", "AI", "一键"] },
  { title: "The Met", url: "https://www.metmuseum.org/", desc: "纽约大都会博物馆官网，开放版权藏品图可下载", tags: ["博物馆", "开放", "藏品"] },
  { title: "Art Institute of Chicago", url: "https://www.artic.edu/", desc: "芝加哥艺术博物馆，提供开放版权作品高清图", tags: ["博物馆", "开放", "高清"] },
  { title: "Rijksmuseum", url: "https://www.rijksmuseum.nl/", desc: "荷兰国立博物馆，开放大量名画高清扫描图", tags: ["博物馆", "名画", "开放"] },
  { title: "Europeana", url: "https://www.europeana.eu/", desc: "欧洲文化遗产数字平台，聚合博物馆与档案馆资源", tags: ["文化遗产", "聚合", "欧洲"] },
  { title: "Library of Congress", url: "https://www.loc.gov/", desc: "美国国会图书馆数字馆藏，含历史照片与地图", tags: ["档案", "历史", "开放"] },
  { title: "Smithsonian Open Access", url: "https://www.si.edu/openaccess", desc: "史密森尼开放获取计划，海量藏品图可下载", tags: ["博物馆", "开放", "藏品"] },
  { title: "Icons8", url: "https://icons8.com/", desc: "图标与插画素材库，提供多风格可商用资源", tags: ["图标", "插画", "商用"] },
  { title: "SVGRepo", url: "https://www.svgrepo.com/", desc: "SVG 图标与矢量素材搜索站，可在线改色下载", tags: ["SVG", "图标", "搜索"] },
  { title: "iStock", url: "https://www.istockphoto.com/", desc: "Getty 旗下图库，版权素材齐全", tags: ["版权", "图库", "专业"] },
  { title: "Shutterstock", url: "https://www.shutterstock.com/", desc: "大型商业图库，照片与插画丰富", tags: ["图库", "商业", "海量"] },
  { title: "Alamy", url: "https://www.alamy.com/", desc: "老牌新闻与纪实图库", tags: ["新闻", "纪实", "版权"] },
  { title: "Dreamstime", url: "https://www.dreamstime.com/", desc: "社区型图库，免费与付费并存", tags: ["图库", "社区", "免费"] },
  { title: "Adobe Stock", url: "https://stock.adobe.com/", desc: "Adobe 官方素材库，与创意云打通", tags: ["官方", "素材", "版权"] },
  { title: "Wallpaper Cave", url: "https://wallpapercave.com/", desc: "壁纸合集站，分类与分辨率齐全", tags: ["壁纸", "分类", "免费"] },
  { title: "Wallpaper Flare", url: "https://www.wallpaperflare.com/", desc: "高清壁纸聚合，分类丰富", tags: ["壁纸", "高清", "免费"] }
]);
