import type { AnchorField, Locale, TrackId } from '../engine/types'

export interface TrackMeta {
  id: TrackId
  name: string
  tagline: string
  platform: string
  shape: string
  depth: 'deep' | 'light'
  structureNote: string
  tradeoffs: string[]
  tools: string[]
  anchorTitle: string
  anchor: AnchorField[]
  positioningStarter: string
  checklist: string[]
  /** Spoken-length target for video tracks, in seconds. */
  targetSeconds?: [number, number]
  /** Article length target, in counted units (Chinese characters / English words). */
  targetUnits?: [number, number]
}

export const TRACK_META: Record<TrackId, Record<Locale, TrackMeta>> = {
  editing: {
    en: {
      id: 'editing',
      name: 'Editing explainers',
      tagline: 'Short, screen-led tips that teach one editing move in under a minute.',
      platform: 'Douyin / Xiaohongshu / YouTube Shorts',
      shape: 'Vertical 30–60s · voice-over + screen recording',
      depth: 'deep',
      structureNote:
        'Hook (0–3s) → Problem → two or three steps → Turn (the real insight) → Close. One tip per video, 45–60 seconds.',
      tradeoffs: [
        'You’ll need to speak (and appear briefly) on camera, and use a video editor you’re comfortable with.',
        'Day 5 (record + edit) is the heaviest day — it uses the full 60 minutes the first time.',
        'The first two videos will feel slow to make. That is normal, not a sign to stop.',
      ],
      tools: ['Phone or camera to record', 'One editor you already have (e.g. CapCut or DaVinci Resolve)', 'A notes app for the script'],
      anchorTitle: 'Consistency anchor',
      anchor: [
        { label: 'Format', value: 'Vertical 9:16 · 45–60 seconds' },
        { label: 'Look & captions', value: 'Same caption font and opening-line style in every video' },
        { label: 'Tools', value: 'Phone + one editor; no extra gear this week' },
        { label: 'Voice', value: 'First person, one tip per video' },
      ],
      positioningStarter: 'I show [who] how to [one editing outcome] with short, screen-led tips.',
      checklist: [
        'Content is original: my own explanation, not a re-upload.',
        'Any clips, music or logos I used are mine or credited.',
        'No promises of income, results or “guaranteed” growth.',
        'Captions are on and checked for typos.',
        'Cover uses 4–6 words and matches the title.',
        'Title and cover describe what the video actually delivers.',
      ],
      targetSeconds: [45, 60],
    },
    zh: {
      id: 'editing',
      name: '剪辑讲解',
      tagline: '用屏幕演示讲清一个小技巧，一分钟内让人学会一个动作。',
      platform: '抖音 / 小红书 / YouTube Shorts',
      shape: '竖屏 30–60 秒 · 口播 + 录屏',
      depth: 'deep',
      structureNote:
        '钩子（0–3 秒）→ 问题 → 两三个步骤 → 转折（真正的门道）→ 收束。一条视频只讲一个技巧，45–60 秒。',
      tradeoffs: [
        '需要出声、稍微出镜，还要有一个你能顺手的剪辑软件。',
        '第 5 天（录制 + 剪辑）最重——第一次会用满 60 分钟。',
        '前两条做起来会慢，这是正常的，不是停下来的信号。',
      ],
      tools: ['手机或相机用来录', '一个你已有的剪辑软件（如剪映、DaVinci Resolve）', '一个记脚本的笔记应用'],
      anchorTitle: '一致性锚点',
      anchor: [
        { label: '画幅与时长', value: '竖屏 9:16 · 45–60 秒' },
        { label: '视觉与字幕', value: '全系列同一字幕字体；钩子句固定上屏' },
        { label: '工具', value: '手机 + 一个剪辑软件；这周不添设备' },
        { label: '口吻', value: '第一人称，一条只讲一个技巧' },
      ],
      positioningStarter: '我教 [谁] 用短视频小技巧做到 [一个具体改变]。',
      checklist: [
        '内容是原创：我自己的讲解，不是搬运。',
        '用到的片段、音乐、标识是我自己的或已注明出处。',
        '不承诺收入、效果或「包会」「保过」。',
        '字幕已打开并检查过错别字。',
        '封面 4–6 个字，和标题说的是同一件事。',
        '标题和封面没有超出视频实际讲的内容。',
      ],
      targetSeconds: [45, 60],
    },
  },
  wechat: {
    en: {
      id: 'wechat',
      name: 'WeChat articles',
      tagline: 'Longer posts that earn trust one useful read at a time.',
      platform: 'WeChat Official Account',
      shape: '1,500–3,000 characters (about 250–500 words) · written article + cover',
      depth: 'deep',
      structureNote:
        'Opening scene → Why it matters → three parts → The part I got wrong (turn) → One thing to do today. One article, one promise.',
      tradeoffs: [
        'Growth is slow at first: readers arrive through shares and search, not a feed push.',
        'A finished article takes 2–4 hours; this lane suits people who can write in chunks.',
        'You need one clear reader in mind, or the article reads like a diary.',
      ],
      tools: ['A writing app you like', 'WeChat Official Account editor', 'A simple cover maker'],
      anchorTitle: 'Reader & voice anchor',
      anchor: [
        { label: 'Reader', value: 'One specific person you are writing for' },
        { label: 'Promise', value: 'One useful thing they can do after reading' },
        { label: 'Voice', value: 'Plain words, first person, short paragraphs' },
        { label: 'Length & cadence', value: 'About 250–500 words · one article per week' },
      ],
      positioningStarter: 'I write for [one specific reader] who wants to [one outcome], one useful article at a time.',
      checklist: [
        'I wrote this article — no copy-paste from other posts.',
        'Quotes and data have a named source.',
        'No income promises or “guaranteed” claims.',
        'Title and cover describe what the article delivers.',
        'The opening words of the title state the clear takeaway.',
        'One clear action or question at the end.',
      ],
      targetUnits: [250, 500],
    },
    zh: {
      id: 'wechat',
      name: '公众号',
      tagline: '用一篇篇有用的长文，一次攒一点信任。',
      platform: '微信公众号',
      shape: '1500–3000 字 · 图文 + 封面',
      depth: 'deep',
      structureNote:
        '开头场景 → 背景 → 三个部分 → 转折（我搞错的地方）→ 今天就做一件事。一篇文章只给一个承诺。',
      tradeoffs: [
        '前期涨得慢：读者来自转发和搜索，不是信息流推送。',
        '一篇成稿要 2–4 小时；这条路适合能分几次写完的人。',
        '心里要有一个具体的读者，否则文章会写成日记。',
      ],
      tools: ['一个顺手的写作软件', '微信公众号后台编辑器', '一个简单的封面制作工具'],
      anchorTitle: '读者与口吻锚点',
      anchor: [
        { label: '读者', value: '一个具体的、你要写给谁看的人' },
        { label: '承诺', value: '读完能去做的一件有用的事' },
        { label: '口吻', value: '大白话、第一人称、短段落' },
        { label: '篇幅与节奏', value: '约 1800 字 · 每周一篇' },
      ],
      positioningStarter: '我写给 [一个具体的读者]，帮他们 [一个具体收获]，一次一篇有用的文章。',
      checklist: [
        '这篇文章是我自己写的——没有从别处复制粘贴。',
        '引用和数据都注明了出处。',
        '不承诺收入，不写「保证」「包会」。',
        '标题和封面没有超出文章实际内容。',
        '标题前 20 个字里就有承诺。',
        '结尾有一个明确的动作或一个问题。',
      ],
      targetUnits: [1500, 3000],
    },
  },
  comic: {
    en: {
      id: 'comic',
      name: 'AI comic shorts',
      tagline: 'Serial tiny stories drawn with AI tools, one episode at a time.',
      platform: 'Douyin / WeChat Channels',
      shape: 'Vertical 45–90s series · AI images + voice-over + subtitles',
      depth: 'light',
      structureNote: 'Hook → Problem → Point → Turn → Close, one line per shot. 45–90 seconds per episode.',
      tradeoffs: [
        'You depend on AI image or video tools — expect retries, and lock a character sheet or the face drifts.',
        'Each episode takes planning: this is a series lane, not one-off posts.',
        'You must label AI-generated content and avoid real people or existing IP.',
      ],
      tools: ['An AI image or video tool', 'A voice-over tool (record yourself or use TTS)', 'An editor with subtitles'],
      anchorTitle: 'Consistency anchor',
      anchor: [
        { label: 'Character', value: 'Name + 3 fixed traits + one reference image' },
        { label: 'Style & palette', value: 'Two or three colors locked across episodes' },
        { label: 'Format', value: 'Vertical 9:16 · 45–90 seconds per episode' },
        { label: 'Voice', value: 'One narrator voice; same opening line every episode' },
      ],
      positioningStarter: 'I make short illustrated stories about [small, slightly strange everyday moments] — one episode at a time.',
      checklist: [
        'AI-generated content is labeled where the platform offers it.',
        'The story and characters are original — no real people, no existing IP.',
        'Voice and music are mine or licensed.',
        'No promises of income or results.',
        'Subtitles checked; episode number and series name are on the cover.',
        'Characters and palette match the anchor card.',
      ],
      targetSeconds: [45, 90],
    },
    zh: {
      id: 'comic',
      name: 'AI 动漫 / 漫剧',
      tagline: '用 AI 工具一集一集画出来的短故事，小而连续。',
      platform: '抖音 / 视频号',
      shape: '竖屏 45–90 秒系列 · AI 出图 + 配音 + 字幕',
      depth: 'light',
      structureNote: '钩子 → 问题 → 要点 → 转折 → 收束，一句台词一个镜头。每集 45–90 秒。',
      tradeoffs: [
        '依赖 AI 出图 / 出视频工具——会有返工，不锁角色设定卡脸就会漂。',
        '每集都要规划：这是系列赛道，不是发一条就完。',
        '必须标注 AI 生成内容，不画在世真人，不用已有 IP 角色。',
      ],
      tools: ['一个 AI 出图或出视频工具', '一个配音工具（自己录或用 TTS）', '一个能加字幕的剪辑软件'],
      anchorTitle: '一致性锚点',
      anchor: [
        { label: '角色', value: '名字 + 3 个固定特征 + 一张参考图' },
        { label: '画风与配色', value: '两三种颜色，全系列锁定' },
        { label: '画幅', value: '竖屏 9:16 · 每集 45–90 秒' },
        { label: '旁白', value: '一个旁白声音；每集同一句开场' },
      ],
      positioningStarter: '我做短篇 AI 插画故事，讲 [普通生活里的小瞬间]——一集一集来。',
      checklist: [
        '在平台提供标注入口的地方，标注了 AI 生成内容。',
        '故事和角色是原创——没有在世真人，没有已有 IP。',
        '配音和音乐是我自己的或已获授权。',
        '不承诺收入或结果。',
        '字幕核对过；封面有集数和系列名。',
        '角色和配色与锚点卡一致。',
      ],
      targetSeconds: [45, 90],
    },
  },
  persona: {
    en: {
      id: 'persona',
      name: 'Virtual persona picks',
      tagline: 'A consistent AI persona recommending products you actually use.',
      platform: 'Douyin / WeChat Channels',
      shape: 'Vertical 30–60s · AI persona + product script',
      depth: 'light',
      structureNote: 'Hook → Problem → two product facts → Turn (one honest drawback) → Close. 30–60 seconds.',
      tradeoffs: [
        'You must disclose that the presenter is AI-generated, and never invent product claims.',
        'Recommend only things you actually use and can back with the product page.',
        'Platform rules on virtual characters differ — check the current policy before posting.',
      ],
      tools: ['An AI avatar or image tool', 'A voice tool (TTS or recorded)', 'An editor with subtitles'],
      anchorTitle: 'Consistency anchor',
      anchor: [
        { label: 'Persona', value: 'Name, look and one-line personality — same in every video' },
        { label: 'Category', value: 'One product category you actually use' },
        { label: 'Voice', value: 'Same voice and opening hook in every video' },
        { label: 'Disclosure', value: '“AI presenter” label on every post and in the bio' },
      ],
      positioningStarter: 'I’m [persona name], an AI presenter who shows [category] I actually use — and who each one is not for.',
      checklist: [
        'The post says the presenter is AI-generated.',
        'Every product claim comes from the product page or manual.',
        'I actually use the product, and say so honestly.',
        'No made-up effects, prices or sales numbers.',
        'Subtitles checked; cover reads clearly at thumbnail size.',
        'Current platform rules on virtual characters checked.',
      ],
      targetSeconds: [30, 60],
    },
    zh: {
      id: 'persona',
      name: '虚拟人物带货',
      tagline: '一个有固定形象的 AI 角色，推荐你真实在用的东西。',
      platform: '抖音 / 视频号',
      shape: '竖屏 30–60 秒 · 虚拟形象 + 口播脚本',
      depth: 'light',
      structureNote: '钩子 → 问题 → 两条商品事实 → 转折（一个诚实的缺点）→ 收束。30–60 秒。',
      tradeoffs: [
        '必须说明出镜的是 AI，绝不编造商品说法。',
        '只推荐你自己在用、且能用商品页佐证的东西。',
        '各平台对虚拟角色的规则不同——发布前查一下最新规则。',
      ],
      tools: ['一个 AI 形象或出图工具', '一个配音工具（TTS 或自己录）', '一个能加字幕的剪辑软件'],
      anchorTitle: '一致性锚点',
      anchor: [
        { label: '人设', value: '名字、外形、一句话性格——每条视频都一致' },
        { label: '品类', value: '一个你自己在用的品类' },
        { label: '口吻', value: '每条同一声音、同一开场句' },
        { label: '标注', value: '每条内容和简介都标「AI 出镜」' },
      ],
      positioningStarter: '我是 [人设名]，一个 AI 出镜的推荐者，只讲我真实在用的 [品类]——以及它不适合谁。',
      checklist: [
        '内容里写明了出镜的是 AI 生成。',
        '每一条商品说法都来自商品页或说明书。',
        '我确实在用这个商品，并如实说明。',
        '不编造效果、价格或销量数字。',
        '字幕核对过；封面在缩略图大小下也看得清。',
        '发布前查过平台当下对虚拟角色的规则。',
      ],
      targetSeconds: [30, 60],
    },
  },
  local: {
    en: {
      id: 'local',
      name: 'Local business promo',
      tagline: 'Short store walk-throughs that give neighbours one clear reason to visit.',
      platform: 'Douyin / WeChat Channels / Xiaohongshu',
      shape: 'Vertical 30–60s · storefront + signature item + offer',
      depth: 'deep',
      structureNote:
        'Hook (0–3s) → The problem or craving → What it is and what it costs → How to get here → Close. Show the storefront first; say the price exactly as listed.',
      tradeoffs: [
        'You need to be on site: storefront, product and a real price list.',
        'One video can only promise what is true today — no invented deals, no promised queues.',
        'Results are measured in visits and redemptions, not followers.',
      ],
      tools: ['Your phone (rear camera + microphone)', 'A tidy spot to shoot the storefront, the item and the price', 'Your real menu or price list for facts and offers'],
      anchorTitle: 'Store & offer anchor',
      anchor: [
        { label: 'Store & one item', value: 'One shop, one signature item or service, one clear reason to visit' },
        { label: 'Signature shots', value: 'Storefront sign first, then the item made, served or handed over on camera' },
        { label: 'Where & when', value: 'Neighborhood + opening hours + how to find or book you' },
        { label: 'Disclosure', value: 'Label paid or group-buy promotions; never promise foot traffic or sales' },
      ],
      positioningStarter: 'I show neighbours what is on at [shop type] in [neighborhood] — and one honest reason to walk in today.',
      checklist: [
        'Everything shown — price, offer, hours — matches the current menu or price list.',
        'No promises of queues, sales or results; no invented discounts.',
        'Paid or group-buy promotions are labelled as the platform requires.',
        'The storefront, neighborhood and how to order or book are clear on screen.',
        'Real footage from my own shop; any music or clips are mine or licensed.',
        'Price and efficacy wording passed the copy check.',
      ],
      targetSeconds: [30, 60],
    },
    zh: {
      id: 'local',
      name: '本地小老板',
      tagline: '30–60 秒的探店视频，给附近的人一个今天到店的理由。',
      platform: '抖音 / 视频号 / 小红书',
      shape: '竖屏 30–60 秒 · 门头 + 招牌产品 + 到店理由',
      depth: 'deep',
      structureNote:
        '钩子（0–3 秒）→ 麻烦或嘴馋的瞬间 → 是什么、多少钱 → 怎么来 → 收束。先拍门头；价格照实说。',
      tradeoffs: [
        '要真正到店：门头、产品、真实价目表都得在手边。',
        '一条视频只能讲今天真实的东西——不编优惠，不承诺排队。',
        '看的是到店与核销，不是涨粉。',
      ],
      tools: ['你的手机（后置镜头 + 麦克风）', '一个能拍门头、产品和价格的小角落', '你真实的菜单 / 价目表，用来核对事实与团购'],
      anchorTitle: '门店与团购锚点',
      anchor: [
        { label: '一家店、一个主打', value: '一家店、一个招牌产品或服务、一个清楚的到店理由' },
        { label: '固定镜头', value: '先拍门头招牌，再拍招牌产品的制作、上桌或交付' },
        { label: '位置与时间', value: '街区 + 营业时间 + 怎么找到你或预约' },
        { label: '标注', value: '付费推广或团购要标注；不承诺客流或销量' },
      ],
      positioningStarter: '我给附近的街坊看看 [街区] 的 [店型] 今天有什么——以及一个今天进店的理由。',
      checklist: [
        '画面里的价格、活动、营业时间与当前菜单 / 价目表一致。',
        '不承诺排队、销量或效果；不编优惠。',
        '按平台要求标注付费推广或团购活动。',
        '门头、街区位置、怎么下单或预约在画面里说清楚。',
        '画面是自家门店实拍；音乐或片段是自己的或已授权。',
        '价格与功效措辞通过了文案自检。',
      ],
      targetSeconds: [30, 60],
    },
  },
}
