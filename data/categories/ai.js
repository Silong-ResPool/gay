/**
 * ══════════════════════════════════════════════════════════════
 *   分类数据文件：AI工具（分类 id：ai）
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
 *  【对应】本文件在 data/manifest.js 里登记为 data/categories/ai.js
 */

SL_DATA.category("ai", [
  { title: "Runway ML", url: "https://runwayml.com/", desc: "AI视频编辑和生成工具，利用机器学习技术创造惊人视觉效果", tags: ["视频生成", "AI特效", "机器学习", "创意工具"] },
  { title: "Stable Diffusion", url: "https://stablediffusionweb.com/", desc: "流行的AI图像生成工具，通过文本描述创建高质量图像", tags: ["文本生成图像", "高质量输出", "多种风格", "开源技术"] },
  { title: "Leonardo AI", url: "https://leonardo.ai/", desc: "AI驱动的艺术创作平台，提供高质量的图像生成和编辑功能", tags: ["艺术生成", "图像编辑", "风格控制", "批量处理"] },
  { title: "ChatSonic", url: "https://www.writesonic.com/chatsonic", desc: "基于GPT-4的AI写作助手，帮助创作各种类型的内容", tags: ["AI写作", "内容生成", "多种模板", "实时联网"] },
  { title: "Kaiber", url: "https://kaiber.ai/", desc: "AI驱动的动画和视频生成平台，将创意转化为动态视觉内容", tags: ["动画生成", "风格转换", "音乐可视化", "创意工具"] },
  { title: "Copy AI", url: "https://www.copy.ai/", desc: "AI驱动的文案创作工具，帮助企业生成营销内容和文案", tags: ["营销文案", "内容创作", "多语言支持", "模板丰富"] },
  { title: "Civitai", url: "https://civitai.com/", desc: "AI生成模型分享平台，提供各种风格的AI图像生成模型", tags: ["模型分享", "社区交流", "风格多样", "教程丰富"] },
  { title: "DeepAI", url: "https://www.deepai.org/", desc: "提供多种AI图像生成和编辑工具的在线平台", tags: ["图像生成", "风格转换", "图像编辑", "API接口"] },
  { title: "NightCafe", url: "https://www.nightcafe.studio/", desc: "AI艺术生成平台，提供多种算法和风格的艺术创作", tags: ["多种算法", "艺术风格", "社区展示", "创作挑战"] },
  { title: "文心一言", url: "https://yiyan.baidu.com/", desc: "AI对话与创作助手平台", tags: ["实用资源", "免费分享", "每日更新", "内容丰富"] },
  { title: "Character AI", url: "https://beta.character.ai/", desc: "创建和与AI角色聊天的平台，支持自定义角色设定", tags: ["角色创建", "自然对话", "多角色互动", "社区分享"] },
  { title: "Chai AI", url: "https://www.chai.ml/", desc: "移动端AI聊天机器人应用，提供多种聊天体验", tags: ["移动应用", "多聊天机器人", "个性化设置", "社区创建"] },
  { title: "ChatGPT", url: "https://openai.com/chatgpt", desc: "OpenAI开发的对话式AI助手，提供智能对话和问题解答", tags: ["智能对话", "问题解答", "代码编写", "内容创作"] },
  { title: "Midjourney", url: "https://www.midjourney.com/", desc: "专业的AI图像生成工具，以高质量的图像生成闻名", tags: ["高质量图像", "艺术风格", "社区展示", "Discord集成"] },
  { title: "Poe AI", url: "https://www.poemachine.net/", desc: "集成多个AI模型的聊天平台，提供多种AI助手选择", tags: ["多模型集成", "聊天机器人", "文件上传", "代码执行"] },
  { title: "Claude AI", url: "https://claude.ai/", desc: "Anthropic开发的AI助手，专注于安全和有益的对话", tags: ["安全对话", "长文本处理", "文件分析", "代码助手"] },
  { title: "Craiyon", url: "https://www.craiyon.com/", desc: "简单的AI图像生成工具，原名DALL-E mini", tags: ["简单易用", "快速生成", "免费使用", "无需注册"] },
  { title: "Hotpot AI", url: "https://hotpot.ai/", desc: "AI驱动的设计工具套件，包含多种创意工具", tags: ["设计工具", "图像编辑", "模板生成", "营销素材"] },
  { title: "DreamStudio", url: "https://www.dreamstudio.ai/", desc: "Stable Diffusion的官方网页版，提供专业的AI图像生成", tags: ["官方版本", "参数调整", "图像编辑", "批量生成"] },
  { title: "Janitor AI", url: "https://www.janitorai.com/", desc: "AI角色聊天平台，支持创建和定制各种虚拟角色", tags: ["角色创建", "自然语言", "社区分享", "API支持"] },
  { title: "Bing Image Creator", url: "https://www.bing.com/images/create", desc: "微软推出的AI图像生成工具，集成在Bing搜索中", tags: ["免费使用", "集成搜索", "快速生成", "DALL-E技术"] },
  { title: "NovelAI", url: "https://www.novelai.net/", desc: "专注于故事创作和小说写作的AI工具", tags: ["故事创作", "角色生成", "世界构建", "图像生成"] },
  { title: "Jasper AI", url: "https://www.jasper.ai/", desc: "企业级AI内容生成工具，专注于营销和商业内容", tags: ["营销内容", "商业文案", "团队协作", "品牌声音"] },
  { title: "Notion AI", url: "https://notion.ai/", desc: "集成在Notion中的AI助手，帮助写作和内容整理", tags: ["笔记整理", "内容写作", "翻译总结", "头脑风暴"] },
  { title: "老王磁力", url: "https://laowangvc.top/", desc: "影视资源磁力搜索引擎，提供海量高清影视资源下载", tags: ["海量影视资源", "高清画质支持", "快速下载体验", "用户友好界面"] },
  { title: "ChatGPT", url: "https://chatgpt.com/", desc: "OpenAI 的对话助手，支持写作、分析与多模态输入", tags: ["对话", "多模态", "写作"] },
  { title: "Gemini", url: "https://gemini.google.com/", desc: "谷歌多模态助手，可结合搜索与 Workspace 使用", tags: ["多模态", "搜索", "谷歌"] },
  { title: "Microsoft Copilot", url: "https://copilot.microsoft.com/", desc: "微软 AI 助手，集成联网搜索与图像生成", tags: ["助手", "联网", "图像"] },
  { title: "Perplexity", url: "https://www.perplexity.ai/", desc: "带引用来源的 AI 搜索引擎，适合查资料", tags: ["搜索", "引用", "问答"] },
  { title: "Poe", url: "https://poe.com/", desc: "聚合多家 AI 模型的对话平台，可切换模型", tags: ["聚合", "多模型", "对话"] },
  { title: "Character.AI", url: "https://character.ai/", desc: "与自定义 AI 角色对话的平台，角色库庞大", tags: ["角色", "对话", "社区"] },
  { title: "Grok", url: "https://grok.com/", desc: "xAI 推出的对话助手，可结合实时信息", tags: ["对话", "实时", "助手"] },
  { title: "DeepSeek", url: "https://www.deepseek.com/", desc: "国产开源大模型官方入口，推理与编程能力强", tags: ["国产", "推理", "开源"] },
  { title: "通义千问", url: "https://tongyi.aliyun.com/", desc: "阿里云对话助手，支持文档解析与多轮问答", tags: ["中文", "对话", "文档"] },
  { title: "Kimi", url: "https://kimi.moonshot.cn/", desc: "月之暗面长文本助手，可处理长文档与网页", tags: ["长文本", "中文", "文档"] },
  { title: "豆包", url: "https://www.doubao.com/", desc: "字节跳动 AI 助手，支持对话、写作与图像生成", tags: ["中文", "对话", "多模态"] },
  { title: "智谱清言", url: "https://chatglm.cn/", desc: "智谱 AI 对话助手，支持文件解析与智能体", tags: ["中文", "智能体", "文档"] },
  { title: "讯飞星火", url: "https://xinghuo.xfyun.cn/", desc: "科大讯飞对话助手，语音与中文场景见长", tags: ["中文", "语音", "对话"] },
  { title: "腾讯元宝", url: "https://yuanbao.tencent.com/", desc: "腾讯 AI 助手，可接入公众号与文档资料", tags: ["中文", "文档", "腾讯"] },
  { title: "MiniMax", url: "https://www.minimaxi.com/", desc: "国产大模型平台，提供对话与语音等多模态能力", tags: ["国产", "多模态", "平台"] },
  { title: "天工", url: "https://www.tiangong.cn/", desc: "昆仑万维 AI 助手，支持搜索与内容生成", tags: ["中文", "搜索", "生成"] },
  { title: "Stability AI", url: "https://stability.ai/", desc: "Stable Diffusion 官方平台，提供开源图像模型", tags: ["开源", "图像", "模型"] },
  { title: "Playground", url: "https://playground.com/", desc: "在线 AI 图像创作工具，支持多种画风与编辑", tags: ["绘画", "编辑", "在线"] },
  { title: "Ideogram", url: "https://ideogram.ai/", desc: "擅长文字排版的 AI 绘图工具，适合做海报", tags: ["绘画", "文字", "海报"] },
  { title: "Black Forest Labs", url: "https://blackforestlabs.ai/", desc: "FLUX 系列图像模型官方站点，提供模型信息", tags: ["FLUX", "模型", "官方"] },
  { title: "文心一格", url: "https://yige.baidu.com/", desc: "百度 AI 绘画平台，中文提示词友好", tags: ["绘画", "中文", "百度"] },
  { title: "即梦", url: "https://jimeng.jianying.com/", desc: "字节跳动 AI 图像与视频创作平台，中文界面", tags: ["绘画", "视频", "中文"] },
  { title: "可灵 AI", url: "https://klingai.com/", desc: "快手 AI 视频生成平台，支持文生视频与图生视频", tags: ["视频", "生成", "快手"] },
  { title: "海螺 AI", url: "https://hailuoai.com/", desc: "MiniMax 旗下多模态平台，含视频与语音生成", tags: ["视频", "语音", "多模态"] },
  { title: "NightCafe", url: "https://creator.nightcafe.studio/", desc: "在线 AI 绘画社区，含多种模型与每日任务", tags: ["绘画", "社区", "在线"] },
  { title: "getimg.ai", url: "https://getimg.ai/", desc: "AI 图像生成与编辑工具，支持批量出图", tags: ["绘画", "编辑", "批量"] },
  { title: "Clipdrop", url: "https://clipdrop.co/", desc: "AI 图像处理工具集，含抠图、扩图与去背景", tags: ["抠图", "扩图", "工具"] },
  { title: "Pika", url: "https://pika.art/", desc: "AI 视频生成工具，操作简单适合短片创作", tags: ["视频", "短片", "简单"] },
  { title: "Luma AI", url: "https://lumalabs.ai/", desc: "Dream Machine 视频生成平台，画面动感自然", tags: ["视频", "生成", "动感"] },
  { title: "Haiper", url: "https://haiper.ai/", desc: "AI 视频生成平台，支持文本与图片生成视频", tags: ["视频", "生成", "图生视频"] },
  { title: "PixVerse", url: "https://pixverse.ai/", desc: "AI 视频生成工具，提供多种特效模板", tags: ["视频", "特效", "模板"] },
  { title: "Vidu", url: "https://www.vidu.cn/", desc: "国产 AI 视频生成平台，中文界面易上手", tags: ["视频", "中文", "生成"] },
  { title: "Synthesia", url: "https://www.synthesia.io/", desc: "AI 数字人视频制作平台，适合企业培训视频", tags: ["数字人", "视频", "企业"] },
  { title: "HeyGen", url: "https://www.heygen.com/", desc: "AI 数字人视频工具，支持多语言配音与口型同步", tags: ["数字人", "配音", "多语言"] },
  { title: "D-ID", url: "https://www.d-id.com/", desc: "让静态人像开口说话的 AI 视频工具", tags: ["数字人", "口型", "视频"] },
  { title: "ElevenLabs", url: "https://elevenlabs.io/", desc: "AI 语音合成与克隆平台，音色自然", tags: ["语音", "克隆", "TTS"] },
  { title: "Suno", url: "https://suno.com/", desc: "AI 音乐生成平台，输入描述即可生成歌曲", tags: ["音乐", "生成", "歌曲"] },
  { title: "Udio", url: "https://www.udio.com/", desc: "AI 音乐创作平台，可生成带人声的完整曲目", tags: ["音乐", "人声", "创作"] },
  { title: "Riffusion", url: "https://www.riffusion.com/", desc: "基于扩散模型的 AI 音乐生成工具，可免费试用", tags: ["音乐", "生成", "免费"] },
  { title: "Murf AI", url: "https://murf.ai/", desc: "AI 配音平台，提供多语种主播音色", tags: ["配音", "多语种", "TTS"] },
  { title: "PlayHT", url: "https://play.ht/", desc: "AI 文本转语音平台，支持多语言与声音克隆", tags: ["TTS", "克隆", "多语言"] },
  { title: "Descript", url: "https://www.descript.com/", desc: "音视频编辑工具，可按文字稿剪辑并 AI 配音", tags: ["音频", "剪辑", "转写"] },
  { title: "Grammarly", url: "https://www.grammarly.com/", desc: "英文写作助手，实时检查语法与语气", tags: ["英文", "语法", "润色"] },
  { title: "QuillBot", url: "https://quillbot.com/", desc: "英文改写与摘要工具，适合论文与邮件润色", tags: ["改写", "摘要", "英文"] },
  { title: "Notion AI", url: "https://www.notion.so/", desc: "Notion 内置 AI，可总结文档与生成内容", tags: ["笔记", "总结", "写作"] },
  { title: "秘塔写作猫", url: "https://xiezuocat.com/", desc: "中文写作校对工具，检查错别字与语句问题", tags: ["中文", "校对", "写作"] },
  { title: "Writesonic", url: "https://writesonic.com/", desc: "AI 文案与文章生成工具，含 SEO 模板", tags: ["写作", "SEO", "模板"] },
  { title: "Cursor", url: "https://cursor.com/", desc: "内置 AI 的代码编辑器，支持对话式改代码", tags: ["编程", "编辑器", "对话"] },
  { title: "Codeium", url: "https://codeium.com/", desc: "免费 AI 代码补全工具，支持多种主流编辑器", tags: ["补全", "免费", "多编辑器"] },
  { title: "Tabnine", url: "https://www.tabnine.com/", desc: "AI 代码补全工具，强调本地与私有化部署", tags: ["补全", "私有化", "企业"] },
  { title: "v0", url: "https://v0.dev/", desc: "Vercel 的 AI 界面生成工具，输出可用的前端代码", tags: ["前端", "生成", "组件"] },
  { title: "Bolt", url: "https://bolt.new/", desc: "浏览器内 AI 全栈开发环境，可一键生成并部署", tags: ["全栈", "生成", "部署"] },
  { title: "Lovable", url: "https://lovable.dev/", desc: "通过对话生成 Web 应用的 AI 开发平台", tags: ["对话", "建站", "生成"] },
  { title: "Replicate", url: "https://replicate.com/", desc: "云端模型推理平台，可调用开源模型 API", tags: ["推理", "API", "云端"] },
  { title: "Ollama", url: "https://ollama.com/", desc: "本地运行开源大模型的工具，一条命令即可启动", tags: ["本地", "开源", "命令行"] },
  { title: "LM Studio", url: "https://lmstudio.ai/", desc: "桌面端本地大模型运行与聊天软件，支持 GPU 加速", tags: ["本地", "桌面", "GPU"] },
  { title: "OpenRouter", url: "https://openrouter.ai/", desc: "统一调用多家大模型 API 的路由平台", tags: ["API", "聚合", "路由"] },
  { title: "Groq", url: "https://groq.com/", desc: "高速推理平台，提供低延迟的大模型 API 服务", tags: ["推理", "低延迟", "API"] },
  { title: "Together AI", url: "https://www.together.ai/", desc: "开源模型托管与推理平台，支持微调与部署", tags: ["托管", "推理", "微调"] },
  { title: "GitHub Copilot", url: "https://github.com/features/copilot", desc: "GitHub 官方 AI 编程助手，支持多编辑器补全", tags: ["编程", "补全", "官方"] },
  { title: "Replit", url: "https://replit.com/", desc: "在线 IDE 与 AI 编程平台，可在浏览器部署项目", tags: ["在线IDE", "部署", "AI"] },
  { title: "Hugging Face", url: "https://huggingface.co/", desc: "开源模型与数据集社区，可在线试用各类模型", tags: ["模型", "数据集", "开源"] },
  { title: "LangChain", url: "https://www.langchain.com/", desc: "构建大模型应用的开源框架，含链式调用与工具", tags: ["框架", "开源", "应用"] },
  { title: "ModelScope 魔搭", url: "https://modelscope.cn/", desc: "阿里开源模型社区，提供模型下载与在线体验", tags: ["中文", "模型", "社区"] },
  { title: "Anthropic", url: "https://www.anthropic.com/", desc: "Claude 官方，长文本与推理能力强", tags: ["官方", "长文本", "安全"] },
  { title: "Mistral AI", url: "https://mistral.ai/", desc: "欧洲开源大模型厂商，模型可自部署", tags: ["开源", "自部署", "高效"] },
  { title: "Cohere", url: "https://cohere.com/", desc: "企业级生成与检索模型平台", tags: ["企业", "RAG", "API"] },
  { title: "AI21", url: "https://www.ai21.com/", desc: "Jamba 系列模型官方平台", tags: ["官方", "长上下文", "API"] },
  { title: "百川智能", url: "https://www.baichuan-ai.com/", desc: "国产大模型与开放平台", tags: ["国产", "中文", "API"] },
  { title: "阶跃星辰", url: "https://www.stepfun.com/", desc: "Step 系列多模态模型平台", tags: ["多模态", "国产", "API"] },
  { title: "零一万物", url: "https://www.lingyiwanwu.com/", desc: "Yi 系列模型与企业方案", tags: ["国产", "开源", "企业"] },
  { title: "商汤日日新", url: "https://www.sensetime.com/", desc: "商汤多模态大模型平台", tags: ["多模态", "国产", "企业"] }
]);
