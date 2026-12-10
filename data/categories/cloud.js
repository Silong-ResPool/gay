/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：云盘资源（分类 id：cloud）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/cloud.js
 */

SL_DATA.category("cloud", [
  { title: "广播剧资源库", url: "https://pan.baidu.com/s/1example123", desc: "全面的广播剧资源合集，包含各类题材的广播剧音频文件", tags: ["分类清晰", "定期更新", "提取码分享", "高速下载"] },
  { title: "声优祭", url: "https://www.shengyouji.com/", desc: "广播剧资源分享站", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "巳泷网盘资源", url: "https://mp.weixin.qq.com/s/1whZgr2GXOPdItVDLYCHaA?payreadticket=HMax19qb2tkDrqa8o6F3-E5yfzZKZFHI6oskf0BAlRVm1h0QpzVQleB6sY84Ys5FcJYrJhI", desc: "综合类资源分享平台，需使用特定客户端下载", tags: ["涵盖多种资源类型", "提供资源预览", "支持资源求档", "定期更新维护"] },
  { title: "蓝奏云影视资源", url: "https://www.lanzoui.com/b0example", desc: "蓝奏云网盘影视资源分享，无需客户端即可高速下载", tags: ["免客户端下载", "高速直连", "无需登录", "资源更新快"] },
  { title: "羽梦星河网盘资源", url: "https://kdocs.cn/l/ckfKgdsLm5n6", desc: "二次元向资源分享社区，专注动漫、游戏相关内容", tags: ["动漫资源丰富", "提供游戏MOD", "支持资源交流", "有专属论坛"] },
  { title: "聚合网盘资源【暂不可用】", url: "https://pan.soku.one/", desc: "一站式网盘搜索引擎，可跨平台查找资源", tags: ["支持多网盘搜索", "可直接在线预览", "提供资源热度分析", "过滤无效链接"] },
  { title: "ACG资源分享站", url: "https://acg.rip/", desc: "专注ACG资源分享的站点，包含动漫、游戏、漫画等资源", tags: ["资源分类详细", "更新及时", "提供资源介绍", "支持磁力链接"] },
  { title: "阿里云盘资源", url: "https://www.aliyundrive.com/s/example123", desc: "阿里云盘资源分享，提供高速下载和在线预览功能", tags: ["高速下载", "在线预览", "无需客户端", "大文件支持"] },
  { title: "MediaFire资源", url: "https://www.mediafire.com/folder/example", desc: "MediaFire网盘资源分享，支持大文件上传下载", tags: ["大文件支持", "无需注册下载", "广告支持", "全球访问"] },
  { title: "天翼云盘资源", url: "https://cloud.189.cn/web/share?code=example", desc: "天翼云盘资源分享，中国电信提供的云存储服务", tags: ["国内高速", "无需VPN", "大容量", "支持在线播放"] },
  { title: "pCloud资源", url: "https://www.pcloud.com/", desc: "pCloud云存储服务，提供安全加密的云存储", tags: ["端到端加密", "大文件支持", "多平台同步", "长期存储"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "中国移动云盘", url: "https://yun.139.com/", desc: "中国移动用户的云存储服务，可与手机套餐权益结合使用", tags: ["移动", "备份", "免费"] },
  { title: "联通云盘", url: "https://pan.wo.cn/", desc: "中国联通的个人云盘，支持通讯录与照片自动备份", tags: ["联通", "备份", "免费"] },
  { title: "城通网盘", url: "https://www.ctfile.com/", desc: "国内老牌文件分享网盘，支持大文件上传和分享链接", tags: ["文件分享", "大文件", "老牌"] },
  { title: "亿方云", url: "https://www.fangcloud.com/", desc: "面向企业的文件协作云盘，支持权限管理和在线预览", tags: ["企业", "协作", "权限"] },
  { title: "联想Filez", url: "https://www.filez.com/", desc: "联想旗下企业网盘，提供文件存储、共享与协作管理", tags: ["企业", "存储", "协作"] },
  { title: "燕麦云", url: "https://www.oatos.com/", desc: "企业级云存储平台，支持组织架构、权限与文件审计", tags: ["企业", "权限", "中文"] },
  { title: "可道云", url: "https://kodcloud.com/", desc: "开源私有云盘系统，可部署在自己的服务器上管理文件", tags: ["私有云", "开源", "自建"] },
  { title: "曲奇云盘", url: "https://www.quqi.com/", desc: "国产个人网盘，支持文件备份、分享和在线预览", tags: ["网盘", "分享", "免费"] },
  { title: "文叔叔", url: "https://www.wenshushu.cn/", desc: "无需登录即可传文件的工具，支持大文件链接分享与限时保存", tags: ["免登录", "大文件", "传输"] },
  { title: "奶牛快传", url: "https://cowtransfer.com/", desc: "界面简洁的临时文件传输服务，上传后可生成下载链接", tags: ["快传", "免登录", "大文件"] },
  { title: "iCloud", url: "https://www.icloud.com/", desc: "苹果云服务，用于备份照片、通讯录和同步多台苹果设备", tags: ["苹果", "备份", "同步"] },
  { title: "Box", url: "https://www.box.com/", desc: "面向企业的云内容管理平台，重视权限与合规协作", tags: ["企业", "协作", "海外"] },
  { title: "Sync.com", url: "https://www.sync.com/", desc: "主打隐私加密的加拿大网盘，文件在传输和存储时均加密", tags: ["加密", "隐私", "海外"] },
  { title: "WeTransfer", url: "https://wetransfer.com/", desc: "无需注册即可发送大文件的传输服务，链接到期自动失效", tags: ["免登录", "大文件", "海外"] },
  { title: "4shared", url: "https://www.4shared.com/", desc: "老牌海外文件存储与分享平台，提供免费在线空间", tags: ["存储", "分享", "海外"] },
  { title: "Tresorit", url: "https://tresorit.com/", desc: "端到端加密的企业网盘，适合传输敏感商业文件", tags: ["加密", "企业", "海外"] },
  { title: "Icedrive", url: "https://icedrive.net/", desc: "界面现代的海外云盘，提供加密存储和终身买断选项", tags: ["加密", "买断", "海外"] },
  { title: "Internxt", url: "https://internxt.com/", desc: "注重隐私的开源云存储，提供免费空间和加密传输", tags: ["隐私", "开源", "海外"] },
  { title: "Filen", url: "https://filen.io/", desc: "德国端到端加密网盘，免费空间较大且支持多端同步", tags: ["加密", "免费空间", "海外"] },
  { title: "Koofr", url: "https://koofr.eu/", desc: "欧洲云存储服务，可连接 Dropbox、Google Drive 统一管理", tags: ["聚合", "同步", "海外"] },
  { title: "Yandex Disk", url: "https://disk.yandex.com/", desc: "俄罗斯搜索引擎推出的网盘，提供免费空间与在线文档", tags: ["免费空间", "同步", "海外"] },
  { title: "Proton Drive", url: "https://proton.me/", desc: "Proton 推出的加密网盘，延续其隐私保护理念", tags: ["加密", "隐私", "海外"] },
  { title: "Jumpshare", url: "https://jumpshare.com/", desc: "集文件分享、截图录屏于一体的传输工具，支持在线预览", tags: ["分享", "录屏", "海外"] },
  { title: "Send Anywhere", url: "https://send-anywhere.com/", desc: "通过六位数字密钥在设备间直传文件，无需注册账号", tags: ["免登录", "跨设备", "传输"] },
  { title: "SwissTransfer", url: "https://www.swisstransfer.com/", desc: "瑞士推出的免费大文件传输服务，注重隐私且无需注册", tags: ["免登录", "大文件", "隐私"] },
  { title: "Filemail", url: "https://www.filemail.com/", desc: "支持超大文件传输的服务，提供桌面客户端加速上传", tags: ["大文件", "传输", "海外"] },
  { title: "TransferNow", url: "https://www.transfernow.net/", desc: "在线发送大文件并设置密码与有效期，界面简单", tags: ["大文件", "密码", "海外"] },
  { title: "Sendspace", url: "https://www.sendspace.com/", desc: "老牌免费文件中转服务，可上传大文件生成下载链接", tags: ["免费", "中转", "海外"] },
  { title: "Gofile", url: "https://gofile.io/", desc: "免费匿名文件托管服务，上传后直接生成分享链接", tags: ["匿名", "免费", "海外"] },
  { title: "Pixeldrain", url: "https://pixeldrain.com/", desc: "简洁的文件分享网盘，支持直链下载和流量统计", tags: ["直链", "简洁", "海外"] },
  { title: "Krakenfiles", url: "https://krakenfiles.com/", desc: "海外免费文件存储平台，支持大文件上传和长期保存", tags: ["免费", "存储", "海外"] },
  { title: "Filebin", url: "https://filebin.net/", desc: "临时文件分享服务，链接在设定时间后自动过期", tags: ["临时", "分享", "海外"] },
  { title: "Catbox", url: "https://catbox.moe/", desc: "长期保存的匿名文件托管站，适合分享图片和音乐", tags: ["匿名", "长期", "海外"] },
  { title: "File.io", url: "https://www.file.io/", desc: "一次性文件分享服务，下载后链接自动失效", tags: ["一次性", "隐私", "海外"] },
  { title: "Temp.sh", url: "https://temp.sh/", desc: "命令行友好的临时文件上传服务，适合脚本快速分享", tags: ["临时", "命令行", "海外"] },
  { title: "0x0.st", url: "https://0x0.st/", desc: "极简匿名文件上传站，通过命令行或网页即可获得直链", tags: ["匿名", "极简", "海外"] },
  { title: "Smash", url: "https://fromsmash.com/", desc: "法国文件传输服务，支持超大文件且链接可自定义有效期", tags: ["大文件", "传输", "海外"] },
  { title: "ownCloud", url: "https://owncloud.com/", desc: "老牌开源文件同步平台，适合企业自建私有存储", tags: ["私有云", "开源", "企业"] },
  { title: "Seafile", url: "https://www.seafile.com/", desc: "国产开源企业网盘，支持文件同步、分享和在线编辑", tags: ["开源", "企业", "同步"] },
  { title: "rclone", url: "https://rclone.org/", desc: "命令行云存储同步工具，支持数十种网盘之间互传", tags: ["命令行", "同步", "开源"] },
  { title: "Cyberduck", url: "https://cyberduck.io/", desc: "开源云存储客户端，可通过 FTP 和 S3 管理远程文件", tags: ["云存储", "FTP", "开源"] },
  { title: "MinIO", url: "https://min.io/", desc: "兼容 S3 协议的开源对象存储，适合自建私有云存储", tags: ["对象存储", "开源", "S3"] },
  { title: "七牛云", url: "https://www.qiniu.com/", desc: "国内对象存储与 CDN 服务商，常用于图片和静态资源托管", tags: ["对象存储", "CDN", "国内"] },
  { title: "又拍云", url: "https://www.upyun.com/", desc: "提供对象存储、CDN 加速和图片处理的一站式云服务", tags: ["存储", "CDN", "国内"] },
  { title: "腾讯云 COS", url: "https://cloud.tencent.com/", desc: "腾讯云对象存储，适合存放图片、视频和备份文件", tags: ["对象存储", "腾讯云", "稳定"] },
  { title: "华为云 OBS", url: "https://www.huaweicloud.com/", desc: "华为云对象存储服务，提供高可靠的海量数据存储", tags: ["对象存储", "华为云", "企业"] },
  { title: "百度智能云 BOS", url: "https://cloud.baidu.com/", desc: "百度云对象存储，支持图片处理和多存储层级", tags: ["对象存储", "百度云", "企业"] },
  { title: "火山引擎", url: "https://www.volcengine.com/", desc: "字节跳动旗下云平台，提供对象存储与内容分发能力", tags: ["云服务", "字节", "企业"] },
  { title: "青云", url: "https://www.qingcloud.com/", desc: "国内公有云服务商，提供对象存储、云服务器等基础能力", tags: ["公有云", "存储", "企业"] },
  { title: "UCloud", url: "https://www.ucloud.cn/", desc: "中立云计算服务商，提供云存储与 CDN 等产品", tags: ["公有云", "中立", "企业"] },
  { title: "AWS S3", url: "https://aws.amazon.com/", desc: "亚马逊对象存储服务，行业标准级可靠性与生态", tags: ["对象存储", "亚马逊", "企业"] },
  { title: "Cloudflare R2", url: "https://www.cloudflare.com/", desc: "Cloudflare 对象存储，出站流量免费且兼容 S3 接口", tags: ["对象存储", "免流量费", "海外"] },
  { title: "Backblaze B2", url: "https://www.backblaze.com/", desc: "低价海外对象存储，常与 Cloudflare 搭配做图床", tags: ["低价", "备份", "海外"] },
  { title: "Wasabi", url: "https://wasabi.com/", desc: "主打低成本的热存储服务，价格低于主流云厂商", tags: ["低成本", "存储", "海外"] },
  { title: "大力盘", url: "https://www.dalipan.com/", desc: "支持按文件名搜索网盘资源的索引站，界面简洁", tags: ["网盘搜索", "资源", "中文"] },
  { title: "凌风云", url: "https://www.lingfengyun.com/", desc: "老牌网盘资源搜索引擎，可筛选文档、视频等类型", tags: ["网盘搜索", "老牌", "中文"] },
  { title: "盘多多", url: "https://www.panduoduo.net/", desc: "提供网盘文件搜索与分类浏览的资源索引平台", tags: ["网盘搜索", "分类", "中文"] },
  { title: "阿里云盘", url: "https://www.alipan.com/", desc: "阿里推出的个人云盘，主打不限速传输和大容量存储", tags: ["不限速", "大空间", "中文"] },
  { title: "夸克网盘", url: "https://pan.quark.cn/", desc: "夸克浏览器配套网盘，支持在线播放与文档预览，会员提速", tags: ["阿里系", "在线预览", "免费空间"] },
  { title: "腾讯微云", url: "https://www.weiyun.com/", desc: "腾讯个人云存储服务，可与 QQ、微信账号打通备份文件", tags: ["腾讯", "备份", "免费空间"] },
  { title: "115网盘", url: "https://115.com/", desc: "老牌个人网盘，提供大容量存储和离线下载等会员功能", tags: ["大容量", "离线下载", "老牌"] },
  { title: "迅雷云盘", url: "https://pan.xunlei.com/", desc: "迅雷旗下云盘，结合离线下载与在线播放，适合影视资源", tags: ["迅雷", "离线", "播放"] },
  { title: "蓝奏云", url: "https://www.lanzou.com/", desc: "以不限速下载著称的免费网盘，适合分享小体积文件", tags: ["不限速", "免费", "分享"] },
  { title: "坚果云", url: "https://www.jianguoyun.com/", desc: "主打文件同步的国产网盘，多设备自动同步且支持增量上传", tags: ["同步", "增量", "稳定"] },
  { title: "123云盘", url: "https://www.123pan.com/", desc: "提供较大免费空间且下载不限速的国产网盘", tags: ["免费空间", "不限速", "中文"] },
  { title: "Nextcloud", url: "https://nextcloud.com/", desc: "开源私有云盘套件，可自建文件同步、日历和协作平台", tags: ["私有云", "开源", "自建"] },
  { title: "Syncthing", url: "https://syncthing.net/", desc: "点对点文件同步工具，不经过服务器，数据留在自己设备", tags: ["P2P", "同步", "开源"] },
  { title: "盘搜搜", url: "https://www.pansoso.com/", desc: "聚合多个网盘公开分享链接的搜索入口，下载前请留意版权", tags: ["网盘搜索", "聚合", "中文"] },
  { title: "LiveDrive", url: "https://www.livedrive.com/", desc: "英国云存储，支持无限备份套餐", tags: ["云盘", "备份", "套餐"] },
  { title: "IDrive", url: "https://www.idrive.com/", desc: "老牌云备份服务，支持多设备", tags: ["备份", "多设备", "加密"] },
  { title: "Zoolz", url: "https://www.zoolz.com/", desc: "冷存储与云归档服务", tags: ["归档", "冷存储", "企业"] },
  { title: "Jottacloud", url: "https://www.jottacloud.com/", desc: "北欧云盘，隐私与无限空间套餐", tags: ["云盘", "隐私", "套餐"] },
  { title: "Cube", url: "https://www.cubby.com/", desc: "团队文件同步与协作云盘", tags: ["团队", "同步", "协作"] },
  { title: "ASUS WebStorage", url: "https://www.asuswebstorage.com/", desc: "华硕云存储，多端同步", tags: ["云盘", "多端", "同步"] },
  { title: "HiDrive", url: "https://www.hidrive.strato.com/", desc: "Strato 云盘，支持 WebDAV", tags: ["云盘", "WebDAV", "德国"] },
  { title: "Mailbox.org", url: "https://mailbox.org/", desc: "注重隐私的邮箱与云盘组合", tags: ["隐私", "邮箱", "云盘"] },
  { title: "FileDen", url: "https://www.fileden.com/", desc: "老牌免费文件托管与直链", tags: ["托管", "直链", "免费"] },
  { title: "Adrive", url: "https://www.adrive.com/", desc: "美国云存储与备份服务", tags: ["云盘", "备份", "套餐"] },
  { title: "DriveHQ", url: "https://www.drivehq.com/", desc: "企业云存储与 FTP 托管", tags: ["企业", "FTP", "云盘"] },
  { title: "搜盘侠", url: "https://www.sopanxia.com/", desc: "网盘资源聚合搜索，覆盖多种网盘", tags: ["网盘", "搜索", "免费"] }
]);
