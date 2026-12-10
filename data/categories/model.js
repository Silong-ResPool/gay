/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：建模资源（分类 id：model）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/model.js
 */

SL_DATA.category("model", [
  { title: "Sketchfab", url: "https://sketchfab.com/", desc: "全球大型 3D 模型展示与下载平台，支持在线预览、可免费下载", tags: ["在线预览", "免费模型", "3D扫描", "可下载"] },
  { title: "CGTrader", url: "https://www.cgtrader.com/", desc: "专业 3D 模型市场，角色/场景/道具，大量免费模型可预览", tags: ["专业模型", "免费专区", "多格式", "在线预览"] },
  { title: "TurboSquid", url: "https://www.turbosquid.com/", desc: "老牌 3D 模型库，角色、动画、场景资源丰富，含免费模型", tags: ["老牌资源库", "免费模型", "多软件格式"] },
  { title: "Free3D", url: "https://free3d.com/", desc: "专注免费 3D 模型的下载站，角色、动漫、建筑分类齐全", tags: ["完全免费", "分类清晰", "无需注册"] },
  { title: "The Spriters Resource", url: "https://www.spriters-resource.com/", desc: "全球最大的 2D 游戏精灵/立绘素材库，动漫游戏角色贴图素材", tags: ["2D素材", "像素图", "立绘", "游戏拆包"] },
  { title: "OpenGameArt", url: "https://opengameart.org/", desc: "开源游戏素材社区，2D/3D 模型、贴图、音效全部免费", tags: ["开源免费", "2D/3D", "可商用"] },
  { title: "Kenney", url: "https://kenney.nl/assets", desc: "高质量免费游戏素材包，2D 角色、UI、3D 低模整套下载", tags: ["整套素材", "免费可商用", "2D/3D"] },
  { title: "VRoid Hub", url: "https://hub.vroid.com/", desc: "pixiv 官方 3D 角色平台，大量动漫风虚拟形象可在线预览与下载", tags: ["动漫角色", "VRM", "在线预览", "免费"] },
  { title: "Mixamo", url: "https://www.mixamo.com/", desc: "Adobe 免费角色与动画库，自动绑定骨骼、海量动作可直接下载", tags: ["免费角色", "自动绑骨", "动画库", "需要 Adobe 账号"] },
  { title: "Poly Haven", url: "https://polyhaven.com/", desc: "CC0 免费 3D 模型、HDRI 环境与材质，可商用", tags: ["CC0", "HDRI", "材质", "免费商用"] },
  { title: "BlenderKit", url: "https://www.blenderkit.com/", desc: "Blender 内置素材库，模型、材质、笔刷一键拖入", tags: ["Blender插件", "模型材质", "免费区", "部分资源需订阅"] },
  { title: "Quaternius", url: "https://quaternius.com/", desc: "低多边形免费 3D 模型合集，角色、动物、场景整套 CC0", tags: ["低模", "CC0", "整套下载"] },
  { title: "Poly Pizza", url: "https://poly.pizza/", desc: "Google Poly 继承者，低模 3D 资源搜索与免费下载", tags: ["低模", "搜索", "免费"] },
  { title: "Maxon", url: "https://www.maxon.net/", desc: "ZBrush 与 Cinema 4D 官方站点，涵盖雕刻与动画", tags: ["ZBrush", "C4D", "官方"] },
  { title: "SideFX", url: "https://www.sidefx.com/", desc: "Houdini 官方站点，程序化特效与模拟见长", tags: ["Houdini", "特效", "程序化"] },
  { title: "Foundry", url: "https://www.foundry.com/", desc: "Modo 等 3D 软件厂商，建模与渲染工具齐全", tags: ["Modo", "建模", "官方"] },
  { title: "FreeCAD", url: "https://www.freecad.org/", desc: "开源参数化 CAD 软件，适合机械与产品建模", tags: ["开源", "CAD", "参数化"] },
  { title: "OpenSCAD", url: "https://openscad.org/", desc: "用代码描述模型的参数化建模工具，适合 3D 打印", tags: ["代码", "参数化", "打印"] },
  { title: "Tinkercad", url: "https://www.tinkercad.com/", desc: "浏览器内简易 3D 建模工具，适合初学者与教学", tags: ["入门", "在线", "教学"] },
  { title: "Onshape", url: "https://www.onshape.com/", desc: "云端参数化 CAD 平台，支持多人协作设计", tags: ["云端", "CAD", "协作"] },
  { title: "Spline", url: "https://spline.design/", desc: "在线 3D 设计工具，可制作网页交互式 3D 场景", tags: ["在线", "交互", "网页"] },
  { title: "Womp", url: "https://womp.com/", desc: "浏览器内的简易 3D 建模与渲染工具，界面友好", tags: ["在线", "渲染", "易用"] },
  { title: "Nomad Sculpt", url: "https://nomadsculpt.com/", desc: "移动端 3D 雕刻软件，在 iPad 上即可完成雕刻", tags: ["雕刻", "移动端", "iPad"] },
  { title: "3D-Coat", url: "https://3dcoat.com/", desc: "集雕刻、拓扑、UV 与贴图于一体的 3D 工具", tags: ["雕刻", "拓扑", "UV"] },
  { title: "Meshmixer", url: "https://www.meshmixer.com/", desc: "网格混合与修复工具，常用于 3D 打印前处理", tags: ["修复", "网格", "打印"] },
  { title: "Blockbench", url: "https://www.blockbench.net/", desc: "开源像素风 3D 建模工具，适合 Minecraft 模型", tags: ["像素", "开源", "方块"] },
  { title: "ArmorPaint", url: "https://armorpaint.org/", desc: "开源 3D 贴图绘制软件，支持 PBR 材质", tags: ["开源", "贴图", "PBR"] },
  { title: "Rhino 3D", url: "https://www.rhino3d.com/", desc: "工业设计常用 NURBS 建模软件，曲面精度高", tags: ["NURBS", "工业", "建模"] },
  { title: "RizomUV", url: "https://www.rizom-lab.com/", desc: "专业 UV 展开工具，展 UV 效率高", tags: ["UV", "展开", "高效"] },
  { title: "Headus UVLayout", url: "https://www.uvlayout.com/", desc: "老牌 UV 展开软件，适合处理复杂模型", tags: ["UV", "展开", "老牌"] },
  { title: "TopoGun", url: "https://topogun.com/", desc: "专业重拓扑工具，用于高模转低模流程", tags: ["拓扑", "重拓扑", "工具"] },
  { title: "RetopoFlow", url: "https://retopoflow.com/", desc: "Blender 内的重拓扑插件，支持交互式布线", tags: ["Blender", "拓扑", "插件"] },
  { title: "Quad Remesher", url: "https://exoside.com/", desc: "自动四边形重拓扑插件，支持多款 3D 软件", tags: ["拓扑", "自动", "插件"] },
  { title: "Marmoset Toolbag", url: "https://marmoset.co/", desc: "实时渲染与烘焙工具，适合展示模型与材质", tags: ["渲染", "烘焙", "实时"] },
  { title: "Material Maker", url: "https://www.materialmaker.org/", desc: "开源程序化材质制作工具，可导出 PBR 贴图", tags: ["开源", "材质", "程序化"] },
  { title: "Chaos", url: "https://www.chaos.com/", desc: "V-Ray 与 Corona 渲染器官方站点", tags: ["渲染", "V-Ray", "Corona"] },
  { title: "OTOY", url: "https://www.otoy.com/", desc: "OctaneRender GPU 渲染器官方站点", tags: ["GPU", "渲染", "Octane"] },
  { title: "Pixar RenderMan", url: "https://renderman.pixar.com/", desc: "皮克斯官方渲染器，提供电影级渲染质量", tags: ["渲染", "电影级", "官方"] },
  { title: "KeyShot", url: "https://www.keyshot.com/", desc: "产品级实时渲染软件，学习成本较低", tags: ["渲染", "产品", "实时"] },
  { title: "Lumion", url: "https://lumion.com/", desc: "建筑可视化实时渲染软件，适合场景漫游", tags: ["建筑", "渲染", "漫游"] },
  { title: "Twinmotion", url: "https://www.twinmotion.com/", desc: "建筑与景观实时可视化工具，与虚幻引擎同源", tags: ["建筑", "实时", "可视化"] },
  { title: "Enscape", url: "https://enscape3d.com/", desc: "建筑实时渲染插件，可直接在建模软件中使用", tags: ["建筑", "插件", "实时"] },
  { title: "D5 Render", url: "https://www.d5render.com/", desc: "国产实时渲染器，建筑可视化行业常用", tags: ["渲染", "建筑", "国产"] },
  { title: "光辉城市", url: "https://www.sheencity.com/", desc: "国产建筑可视化与 VR 展示平台", tags: ["建筑", "VR", "国产"] },
  { title: "3DExport", url: "https://3dexport.com/", desc: "3D 模型与素材交易平台，含建筑与角色", tags: ["模型", "素材", "交易"] },
  { title: "RenderHub", url: "https://www.renderhub.com/", desc: "3D 模型、材质与教程资源市场", tags: ["模型", "材质", "教程"] },
  { title: "Hum3D", url: "https://hum3d.com/", desc: "车辆与工业 3D 模型商店，模型精度较高", tags: ["车辆", "模型", "商店"] },
  { title: "3D溜溜网", url: "https://www.3d66.com/", desc: "国内大型 3D 模型与素材下载站", tags: ["中文", "模型", "素材"] },
  { title: "CG模型网", url: "https://www.cgmodel.com/", desc: "中文 3D 模型下载与交流社区", tags: ["中文", "模型", "社区"] },
  { title: "建E网", url: "https://www.justeasy.cn/", desc: "室内设计模型与素材平台，中文界面", tags: ["室内", "模型", "中文"] },
  { title: "知末", url: "https://www.znzmo.com/", desc: "国内设计素材与 3D 模型下载站", tags: ["中文", "素材", "模型"] },
  { title: "ambientCG", url: "https://ambientcg.com/", desc: "免费 PBR 材质与 HDRI 资源库，可商用", tags: ["免费", "PBR", "HDRI"] },
  { title: "Textures.com", url: "https://www.textures.com/", desc: "大型贴图与材质资源站，含免费额度", tags: ["贴图", "材质", "素材"] },
  { title: "SketchUp", url: "https://www.sketchup.com/", desc: "建筑与室内建模常用软件，上手快且配套资源多", tags: ["建筑", "建模", "易上手"] },
  { title: "Blend Swap", url: "https://www.blendswap.com/", desc: "Blender 模型与场景交换社区，多为开源授权", tags: ["Blender", "模型", "交换"] },
  { title: "Blender Artists", url: "https://blenderartists.org/", desc: "Blender 官方社区论坛，教程与作品交流", tags: ["Blender", "论坛", "教程"] },
  { title: "BlenderNation", url: "https://www.blendernation.com/", desc: "Blender 新闻与教程聚合站，更新频繁", tags: ["Blender", "新闻", "教程"] },
  { title: "CGSociety", url: "https://cgsociety.org/", desc: "老牌 CG 艺术社区，含作品展示与行业讨论", tags: ["CG", "社区", "老牌"] },
  { title: "Polycount", url: "https://polycount.com/", desc: "游戏美术社区，专注低模、贴图与引擎流程", tags: ["游戏", "低模", "社区"] },
  { title: "3dtotal", url: "https://www.3dtotal.com/", desc: "CG 教程与资源站，含建模与绘画教学", tags: ["教程", "CG", "资源"] },
  { title: "80 Level", url: "https://80.lv/", desc: "游戏与影视 CG 技术文章与访谈平台", tags: ["技术", "访谈", "游戏"] },
  { title: "Thingiverse", url: "https://www.thingiverse.com/", desc: "老牌 3D 打印模型分享社区，模型数量庞大", tags: ["打印", "模型", "社区"] },
  { title: "Printables", url: "https://www.printables.com/", desc: "Prusa 旗下 3D 打印模型社区，模型质量较高", tags: ["打印", "模型", "Prusa"] },
  { title: "MyMiniFactory", url: "https://www.myminifactory.com/", desc: "3D 打印模型平台，含桌游与手办模型", tags: ["打印", "手办", "桌游"] },
  { title: "Cults3D", url: "https://cults3d.com/", desc: "独立设计师 3D 打印模型市场，创意作品多", tags: ["打印", "模型", "市场"] },
  { title: "Thangs", url: "https://thangs.com/", desc: "3D 模型搜索引擎与社区，可跨站检索打印模型", tags: ["搜索", "模型", "打印"] },
  { title: "MakerWorld", url: "https://makerworld.com/", desc: "拓竹 3D 打印模型平台，含打印配置与竞赛", tags: ["打印", "模型", "拓竹"] },
  { title: "Pinshape", url: "https://pinshape.com/", desc: "3D 打印模型分享与下载社区，含免费模型", tags: ["打印", "模型", "下载"] },
  { title: "GrabCAD", url: "https://grabcad.com/", desc: "工程 CAD 模型与设计社区，含大量机械模型", tags: ["CAD", "工程", "社区"] },
  { title: "Yeggi", url: "https://www.yeggi.com/", desc: "3D 打印模型搜索引擎，聚合多个模型站", tags: ["搜索", "聚合", "打印"] },
  { title: "NIH 3D", url: "https://3d.nih.gov/", desc: "美国国立卫生研究院 3D 打印模型库，偏生物医学", tags: ["医学", "模型", "官方"] },
  { title: "Prusa Research", url: "https://www.prusa3d.com/", desc: "Prusa 3D 打印机官方站，含切片软件与模型", tags: ["打印机", "官方", "切片"] },
  { title: "UltiMaker", url: "https://ultimaker.com/", desc: "UltiMaker 打印机与 Cura 切片软件官方站点", tags: ["打印机", "Cura", "官方"] },
  { title: "Bambu Lab", url: "https://bambulab.com/", desc: "拓竹 3D 打印机官方站，含耗材与软件", tags: ["打印机", "官方", "耗材"] },
  { title: "Formlabs", url: "https://formlabs.com/", desc: "光固化 3D 打印设备与树脂材料厂商", tags: ["光固化", "树脂", "官方"] },
  { title: "Creality", url: "https://www.creality.com/", desc: "创想三维 3D 打印机官方站，入门机型丰富", tags: ["打印机", "入门", "官方"] },
  { title: "Anycubic", url: "https://www.anycubic.com/", desc: "纵维立方 3D 打印机与光固化设备官方站", tags: ["打印机", "光固化", "官方"] },
  { title: "MeshLab", url: "https://www.meshlab.net/", desc: "开源网格处理软件，可清理与修复扫描模型", tags: ["开源", "网格", "修复"] },
  { title: "All3DP", url: "https://all3dp.com/", desc: "3D 打印资讯、评测与教程网站，内容系统", tags: ["资讯", "评测", "教程"] },
  { title: "Polycam", url: "https://polycam.xyz/", desc: "手机 3D 扫描应用，拍摄后可生成可用模型", tags: ["扫描", "手机", "3D"] },
  { title: "Kiri Engine", url: "https://www.kiriengine.app/", desc: "手机端摄影测量 3D 扫描工具，免费额度可用", tags: ["扫描", "手机", "摄影测量"] },
  { title: "AliceVision", url: "https://alicevision.org/", desc: "开源摄影测量项目，Meshroom 的官方站点", tags: ["开源", "摄影测量", "Meshroom"] },
  { title: "Blender", url: "https://www.blender.org/", desc: "开源免费的全流程 3D 软件，建模、渲染、动画一体", tags: ["开源", "免费", "全流程"] },
  { title: "Autodesk", url: "https://www.autodesk.com/", desc: "Maya、3ds Max 与 Fusion 360 等工业级 3D 软件厂商", tags: ["工业级", "Maya", "Fusion"] },
  { title: "Adobe Substance 3D", url: "https://www.adobe.com/products/substance3d.html", desc: "Substance 材质与贴图工具套件官方页面", tags: ["材质", "贴图", "PBR"] },
  { title: "3D Sky", url: "https://3dsky.org/", desc: "室内外 3D 场景与模型库", tags: ["场景", "室内", "模型"] },
  { title: "Quixel", url: "https://quixel.com/", desc: "Megascans 扫描素材与材质", tags: ["扫描", "材质", "高质"] },
  { title: "Polygon", url: "https://www.poliigon.com/", desc: "高质量材质、HDRI 与模型", tags: ["材质", "HDRI", "高质"] },
  { title: "TextureCan", url: "https://www.texturecan.com/", desc: "免费可商用 PBR 材质库", tags: ["PBR", "免费", "可商用"] },
  { title: "Share Textures", url: "https://www.sharetextures.com/", desc: "社区共享材质与模型", tags: ["材质", "社区", "免费"] },
  { title: "3D Textures", url: "https://3dtextures.me/", desc: "免费无缝 PBR 材质下载", tags: ["无缝", "PBR", "免费"] },
  { title: "CGarchitect", url: "https://www.cgarchitect.com/", desc: "建筑可视化作品与教程", tags: ["建筑", "可视化", "社区"] }
]);
