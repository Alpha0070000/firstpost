import type { Answers, Locale, Pack, Project, ReviewMetrics, ShelfLane, TrackId, VariableKey } from '../engine/types'
import { TRACK_META } from '../templates/tracks'
import { LANE_DAY } from '../engine/shelf'

interface ExampleSeed {
  answers: Answers
  topicNote: string
  positioning: string
  checks: string[]
  pack: Omit<Pack, 'checklist'>
  checklistDone: boolean[]
}

interface ShelfSeed {
  title: string
  note?: string
  lane: ShelfLane
  done?: boolean
}

interface ReviewSeed {
  label: string
  metrics: ReviewMetrics
  nextVariable: VariableKey
}

const SHELF_SEEDS: Record<Locale, Record<TrackId, ShelfSeed[]>> = {
  en: {
    editing: [
      { title: 'How to hide jump cuts with a quick zoom', note: 'Tried it on my first clip — it works', lane: 'making', done: true },
      { title: 'Three ways to write a hook in the first 3 seconds', note: 'for titles and the opening line', lane: 'packaging', done: true },
      { title: 'Stop overthinking: post before you feel ready', lane: 'mindset' },
      { title: 'How to pick a topic your viewers actually search for', note: 'the question method', lane: 'topic' },
      { title: 'What to write in your first shot list', lane: 'storyboard' },
      { title: 'Platform rules: why “guaranteed results” gets posts limited', lane: 'publishing' },
      { title: 'How to read your first 24 hours of views', lane: 'review' },
    ],
    wechat: [
      { title: 'How to write an opening that keeps people reading', note: 'first three sentences = the scene', lane: 'script', done: true },
      { title: 'Title formulas that put the promise first', lane: 'packaging' },
      { title: 'Finding your niche: who you write for', lane: 'positioning' },
      { title: 'How to pick a topic question your reader is already asking', lane: 'topic' },
      { title: 'WeChat article rules: what counts as an ad or a promise', lane: 'publishing' },
      { title: 'How to read your first article’s shares and saves', lane: 'review' },
    ],
    comic: [
      { title: 'How to keep a character consistent across AI images', lane: 'making', done: true },
      { title: 'Writing a 60-second story in five beats', lane: 'script', done: true },
      { title: 'How to pick a strange-but-true story idea', lane: 'topic' },
      { title: 'AI content labels: where to put them', lane: 'publishing' },
      { title: 'Reading saves and follows on your first episode', lane: 'review' },
    ],
    persona: [
      { title: 'Keeping your AI avatar consistent between videos', lane: 'making', done: true },
      { title: 'How to write an honest drawback into a product script', lane: 'script', done: true },
      { title: 'Where to put the “AI presenter” label', lane: 'publishing' },
      { title: 'Pick a product idea you actually use', lane: 'topic' },
      { title: 'Reading follows and saves on your first pick', lane: 'review' },
    ],
    local: [
      { title: 'Cover and first-frame checklist for a shop video', note: 'we used the door sign as frame one', lane: 'packaging', done: true },
      { title: 'Our first shot: the storefront sign, filmed steady', note: '12 seconds, natural light', lane: 'storyboard', done: true },
      { title: 'How to choose one signature item as your topic', lane: 'topic' },
      { title: 'Platform rules for group-buy and paid promotions', lane: 'publishing' },
      { title: 'How to read views, redemptions and visits after 24 hours', lane: 'review' },
    ],
  },
  zh: {
    editing: [
      { title: '切掉口头禅后，用一个推镜藏住跳剪', note: '在第一条片子上试了，有效', lane: 'making', done: true },
      { title: '钩子怎么写：前三秒留住人的三种开头', note: '留给标题和第一句', lane: 'packaging', done: true },
      { title: '别等准备好了再发：第一条视频先发出去再改', lane: 'mindset' },
      { title: '怎么选一个观众真的会搜的选题', note: '用提问法', lane: 'topic' },
      { title: '第一条分镜表里该写什么', lane: 'storyboard' },
      { title: '平台规则：为什么写「保证有效」会被限流', lane: 'publishing' },
      { title: '发出去 24 小时，先看这几个数据', lane: 'review' },
    ],
    wechat: [
      { title: '第一段怎么写，读者才愿意往下看', note: '第一段 = 场景', lane: 'script', done: true },
      { title: '把承诺放进标题前 20 个字的写法', lane: 'packaging' },
      { title: '先想清楚定位：为什么只写给一个具体的读者', lane: 'positioning' },
      { title: '怎么选一个读者正在搜的问题当选题', lane: 'topic' },
      { title: '公众号规则：什么算广告、什么算承诺', lane: 'publishing' },
      { title: '第一篇文章的转发和收藏怎么看', lane: 'review' },
    ],
    comic: [
      { title: '让 AI 角色每张图都长得一样的设定法', lane: 'making', done: true },
      { title: '60 秒小故事的脚本骨架：五句话', lane: 'script', done: true },
      { title: '怎么找一个有点怪但真实的小故事选题', lane: 'topic' },
      { title: 'AI 生成内容要在哪里标注', lane: 'publishing' },
      { title: '第一集的数据怎么看：收藏、关注和完播', lane: 'review' },
    ],
    persona: [
      { title: '让 AI 形象每条视频保持一致的设定法', lane: 'making', done: true },
      { title: '在口播脚本里写进一个诚实缺点', lane: 'script', done: true },
      { title: '「AI 出镜」标注放在哪里', lane: 'publishing' },
      { title: '怎么挑一个自己真在用的商品当选题', lane: 'topic' },
      { title: '第一条推荐的关注和收藏数据怎么看', lane: 'review' },
    ],
    local: [
      { title: '门店视频的封面和第一帧清单', note: '第一帧就用了门头招牌', lane: 'packaging', done: true },
      { title: '第一个镜头：稳稳拍下门头招牌', note: '12 秒，自然光', lane: 'storyboard', done: true },
      { title: '怎么选一道招牌产品当选题', lane: 'topic' },
      { title: '平台规则：团购和付费推广要怎么标注', lane: 'publishing' },
      { title: '发出去 24 小时，看播放、团购核销和到店数据', lane: 'review' },
    ],
  },
}

const REVIEW_SEEDS: Record<Locale, Record<TrackId, ReviewSeed[]>> = {
  en: {
    editing: [
      { label: 'Post #1 — Why your export looks blurry', metrics: { views: 180, likes: 9, saves: 12, comments: 2, follows: 1, completion: 38 }, nextVariable: 'series' },
      { label: 'Post #2 — Hide jump cuts in 3 taps', metrics: { views: 320, likes: 24, saves: 19, comments: 7, follows: 2, completion: 27 }, nextVariable: 'cta' },
      { label: 'Post #3 — Voice first, then screen shots', metrics: { views: 140, likes: 4, saves: 3, comments: 1, follows: 0, completion: 18 }, nextVariable: 'hook' },
    ],
    wechat: [
      { label: 'Article #1 — The one-page status note', metrics: { views: 96, likes: 7, saves: 11, comments: 2, follows: 1, completion: null }, nextVariable: 'series' },
      { label: 'Article #2 — The first week as a new manager', metrics: { views: 210, likes: 18, saves: 16, comments: 9, follows: 4, completion: null }, nextVariable: 'topic' },
    ],
    comic: [
      { label: 'Ep. 01 — The 3 a.m. coffee machine', metrics: { views: 520, likes: 41, saves: 22, comments: 15, follows: 9, completion: 46 }, nextVariable: 'takeaway' },
      { label: 'Ep. 02 — The parcel with no address', metrics: { views: 240, likes: 11, saves: 6, comments: 2, follows: 1, completion: 21 }, nextVariable: 'hook' },
    ],
    persona: [
      { label: 'Pick #1 — The desk lamp', metrics: { views: 410, likes: 12, saves: 9, comments: 3, follows: 1, completion: 39 }, nextVariable: 'takeaway' },
      { label: 'Pick #2 — The clip-on fan', metrics: { views: 300, likes: 5, saves: 3, comments: 1, follows: 0, completion: 19 }, nextVariable: 'hook' },
    ],
    local: [
      { label: 'Video #1 — This week at our noodle shop', metrics: { views: 380, likes: 22, saves: 14, comments: 9, follows: 4, completion: 41, redemptions: 3, visits: 2 }, nextVariable: 'takeaway' },
      { label: 'Video #2 — The braised beef noodles, 30 seconds', metrics: { views: 900, likes: 30, saves: 12, comments: 25, follows: 6, completion: 36, redemptions: 0, visits: 0 }, nextVariable: 'hook' },
    ],
  },
  zh: {
    editing: [
      { label: '第 1 条——导出后为什么变糊', metrics: { views: 180, likes: 9, saves: 12, comments: 2, follows: 1, completion: 38 }, nextVariable: 'series' },
      { label: '第 2 条——三下藏住跳剪', metrics: { views: 320, likes: 24, saves: 19, comments: 7, follows: 2, completion: 27 }, nextVariable: 'cta' },
      { label: '第 3 条——先录口播，再加录屏', metrics: { views: 140, likes: 4, saves: 3, comments: 1, follows: 0, completion: 18 }, nextVariable: 'hook' },
    ],
    wechat: [
      { label: '第 1 篇——给老板的一页纸进度说明', metrics: { views: 96, likes: 7, saves: 11, comments: 2, follows: 1, completion: null }, nextVariable: 'series' },
      { label: '第 2 篇——当上管理者后的第一周', metrics: { views: 210, likes: 18, saves: 16, comments: 9, follows: 4, completion: null }, nextVariable: 'topic' },
    ],
    comic: [
      { label: '第 1 集——凌晨三点的咖啡机', metrics: { views: 520, likes: 41, saves: 22, comments: 15, follows: 9, completion: 46 }, nextVariable: 'takeaway' },
      { label: '第 2 集——没有地址的包裹', metrics: { views: 240, likes: 11, saves: 6, comments: 2, follows: 1, completion: 21 }, nextVariable: 'hook' },
    ],
    persona: [
      { label: '第 1 条——让我不再开吸顶灯的台灯', metrics: { views: 410, likes: 12, saves: 9, comments: 3, follows: 1, completion: 39 }, nextVariable: 'takeaway' },
      { label: '第 2 条——比笔记本还安静的夹扇', metrics: { views: 300, likes: 5, saves: 3, comments: 1, follows: 0, completion: 19 }, nextVariable: 'hook' },
    ],
    local: [
      { label: '第 1 条——这周店里有什么：红烧牛肉面', metrics: { views: 380, likes: 22, saves: 14, comments: 9, follows: 4, completion: 41, redemptions: 3, visits: 2 }, nextVariable: 'takeaway' },
      { label: '第 2 条——30 秒看看这碗红烧牛肉面', metrics: { views: 900, likes: 30, saves: 12, comments: 25, follows: 6, completion: 36, redemptions: 0, visits: 0 }, nextVariable: 'hook' },
    ],
  },
}

function makeProject(trackId: TrackId, locale: Locale, seed: ExampleSeed): Project {
  const meta = TRACK_META[trackId][locale]
  return {
    id: `example-${trackId}-${locale}`,
    trackId,
    industry: trackId === 'local' ? 'restaurant' : null,
    createdAt: '2026-12-27T00:00:00.000Z',
    updatedAt: '2026-12-27T00:00:00.000Z',
    answers: seed.answers,
    topicNote: seed.topicNote,
    positioning: seed.positioning,
    checks: Object.fromEntries(seed.checks.map((key) => [key, true])),
    pack: {
      ...seed.pack,
      checklist: meta.checklist.map((text, index) => ({
        id: `${trackId}-c${index + 1}`,
        text,
        done: seed.checklistDone[index] ?? false,
      })),
    },
    shelf: SHELF_SEEDS[locale][trackId].map((item, index) => ({
      id: `s${index + 1}`,
      title: item.title,
      note: item.note ?? '',
      url: '',
      lane: item.lane,
      day: LANE_DAY[item.lane],
      done: Boolean(item.done),
    })),
    reviews: REVIEW_SEEDS[locale][trackId].map((item, index) => ({
      id: `r${index + 1}`,
      createdAt: `2026-12-${String(24 + index).padStart(2, '0')}T10:00:00.000Z`,
      label: item.label,
      metrics: item.metrics,
      nextVariable: item.nextVariable,
    })),
    runway: Array.from({ length: 10 }, (_, i) => {
      const review = REVIEW_SEEDS[locale][trackId][i]
      return review
        ? { index: i + 1, title: review.label, status: 'published' as const }
        : { index: i + 1, title: '', status: 'planned' as const }
    }),
    isExample: true,
  }
}

const DONE_6 = ['d1s0', 'd1s1', 'd1s2', 'd2s0', 'd2s1', 'd2s2']
const DONE_LIGHT = ['d1s0', 'd1s1', 'd2s0', 'd2s1']

const EDITING_EN: ExampleSeed = {
  answers: { time: 'medium', face: 'face', tools: 'editor', format: 'short', goal: 'service', streak: 'yes', refs: 'yes' },
  topicNote: 'phone editing tricks',
  positioning:
    'I show brand-new creators how to make their first short videos look less jumpy — with the phone editor they already have.',
  checks: DONE_6,
  pack: {
    anchor: [
      { label: 'Format', value: 'Vertical 9:16 · 45–60 seconds' },
      { label: 'Look & captions', value: 'One caption font; the hook is always typed on screen; orange accent for key numbers' },
      { label: 'Tools', value: 'Phone + CapCut; no extra gear' },
      { label: 'Voice', value: 'First person, one tip per video, no “hey guys”' },
    ],
    topic: {
      title: 'Hide jump cuts with one 0.3-second zoom',
      who: 'New creators editing their first talking video on a phone',
      why: 'Jump cuts make first videos feel amateur; a tiny zoom hides them without re-shooting.',
      angle: 'Before/after in 30 seconds, then the exact three taps.',
    },
    backups: [
      { title: 'Why your video looks blurry after upload (and the export setting that fixes it)', angle: 'One setting change, shown side by side.' },
      { title: 'Record the voice first, then add screen shots: the order that halves your edits', angle: 'My own workflow, step by step.' },
    ],
    titles: [
      'Hide jump cuts with one 0.3-second zoom',
      "Why your first video feels 'jumpy' (it's not your speaking)",
      'I re-edited my first video in 60 seconds — one move changed it',
    ],
    lines: [
      { id: 'l1', role: 'hook', text: 'Your first video feels jumpy. Watch this.', shotSize: 'Close-up', visual: 'Talking head, zoomed in, mid-gesture; captions on', subtitle: 'Jumpy?' },
      { id: 'l2', role: 'problem', text: "You cut out every 'um', and now each sentence snaps straight into the next one.", shotSize: 'Screen recording', visual: 'Timeline with three cuts visible; play each snap', subtitle: 'snap … snap' },
      { id: 'l3', role: 'point', text: "Here's the fix. Park the playhead on the cut, open Zoom, and tap once.", shotSize: 'Screen recording', visual: 'Playhead on the cut → Zoom tool → tap the timeline', subtitle: '1 · 2 · 3' },
      { id: 'l4', role: 'point', text: 'Set it to one hundred and five percent, lasting three tenths of a second. Leave the rest alone.', shotSize: 'Screen recording', visual: 'Zoom settings: 105% and 0.3s highlighted', subtitle: '105% · 0.3s' },
      { id: 'l5', role: 'point', text: 'Now turn the zoom off, and watch the same cut again — the difference is obvious.', shotSize: 'Screen recording', visual: 'Toggle the zoom on and off over the same cut', subtitle: 'off → on' },
      { id: 'l6', role: 'turn', text: 'The zoom is doing almost nothing. What sells it is that the picture is already moving when the cut lands.', shotSize: 'Medium', visual: 'Back to the speaker, half-smile', subtitle: "it's the motion" },
      { id: 'l7', role: 'close', text: "Try it on your next cut, then tell me which step stopped you. I'll cover that step next time.", shotSize: 'Close-up', visual: "Point at camera; end card: 'Next: the export setting'", subtitle: 'which step?' },
    ],
    cover: { main: 'Hide jump cuts in 3 taps', sub: 'A 0.3-second fix for jumpy first videos', corner: 'EP. 01 · 45s' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const EDITING_ZH: ExampleSeed = {
  answers: { time: 'medium', face: 'face', tools: 'editor', format: 'short', goal: 'service', streak: 'yes', refs: 'yes' },
  topicNote: '手机剪辑小技巧',
  positioning: '我教刚起步的创作者，用手边的手机剪辑软件，把第一条口播视频剪得不那么「跳」。',
  checks: DONE_6,
  pack: {
    anchor: [
      { label: '画幅与时长', value: '竖屏 9:16 · 45–60 秒' },
      { label: '视觉与字幕', value: '全系列同一字幕字体；钩子句固定上屏；关键数字用橙色' },
      { label: '工具', value: '手机 + 剪映；这周不添设备' },
      { label: '口吻', value: '第一人称，一条只讲一个技巧，不说「家人们」' },
    ],
    topic: {
      title: '切掉口头禅后画面一跳一跳？加 0.3 秒推镜就好',
      who: '第一次剪口播视频的新手',
      why: '跳剪让第一条视频显得业余；一个极小的推镜就能遮住剪切点，不用重拍。',
      angle: '30 秒前后对比，再给精确三步。',
    },
    backups: [
      { title: '视频上传后变糊？先改这一个导出设置', angle: '同一个设置改前改后并排看。' },
      { title: '先录口播再加录屏：让剪辑时间减半的顺序', angle: '我自己的流程，一步一步来。' },
    ],
    titles: ['跳剪太突兀？加一个 0.3 秒推镜就好', '第一条视频看着「跳」，问题不在你说话', '我用 60 秒重剪了第一条视频，只改了这一个动作'],
    lines: [
      { id: 'l1', role: 'hook', text: '第一条视频看着发跳？看这里。', shotSize: '特写', visual: '口播，镜头推近，字幕上屏', subtitle: '发跳？' },
      { id: 'l2', role: 'problem', text: '你把「嗯」都剪掉了，于是每句话都直接撞进下一句，画面跟着一跳一跳的。', shotSize: '录屏', visual: '时间线上三个剪切点依次跳动', subtitle: '跳…跳…跳' },
      { id: 'l3', role: 'point', text: '办法很简单：把播放头停在剪切点，点一下缩放，再在时间线上点一下。', shotSize: '录屏', visual: '播放头停在剪切点 → 缩放 → 点时间线', subtitle: '1 · 2 · 3' },
      { id: 'l4', role: 'point', text: '把缩放设成百分之一百零五，时长零点三秒，其他参数都不用动。', shotSize: '录屏', visual: '高亮缩放设置：105% / 0.3 秒', subtitle: '105% · 0.3 秒' },
      { id: 'l5', role: 'point', text: '然后把旧的剪切点删掉，让推镜正好落在画面跳的那一帧上。', shotSize: '录屏', visual: '删掉旧切点，推镜落在那一帧', subtitle: '对准那一帧' },
      { id: 'l6', role: 'point', text: '现在把缩放关掉，再看一遍同一个剪切点，差别一眼就能看出来。', shotSize: '录屏', visual: '同一剪切点，开关缩放对比', subtitle: '关 → 开' },
      { id: 'l7', role: 'turn', text: '推镜本身几乎没在干活，真正起作用的是：切的那一下，画面还在动。', shotSize: '中景', visual: '切回口播，笑一下', subtitle: '关键是画面还在动' },
      { id: 'l8', role: 'close', text: '下一条剪的时候试一次，然后告诉我你卡在哪一步，下期就专门讲哪一步。', shotSize: '特写', visual: '指镜头；片尾卡写「下期：导出设置」', subtitle: '卡在哪一步？' },
    ],
    cover: { main: '三下藏住跳剪', sub: '0.3 秒推镜，救回第一条口播', corner: '第 01 条 · 约 47 秒' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const WECHAT_EN: ExampleSeed = {
  answers: { time: 'short', face: 'none', tools: 'writing', format: 'article', goal: 'trust', streak: 'yes', refs: 'yes' },
  topicNote: 'my first week as a new manager',
  positioning: "I write for first-time managers who just got their first team and don't know where to start.",
  checks: DONE_6,
  pack: {
    anchor: [
      { label: 'Reader', value: 'A first-time manager in week one' },
      { label: 'Promise', value: 'One checklist they can use before Monday' },
      { label: 'Voice', value: 'Plain words, first person, short paragraphs' },
      { label: 'Length & cadence', value: 'About 250–500 words · one article per week' },
    ],
    topic: {
      title: 'The first week as a new manager: what to do before you change anything',
      who: 'People who just became a team lead for the first time',
      why: 'Most advice jumps to 1-on-1s and goals; the first week is really about listening and one written note.',
      angle: 'One short checklist, told as a story from my first week.',
    },
    backups: [
      { title: "Why your first 1-on-1 felt awkward (it's the question you didn't ask)", angle: 'One missing question, one better second meeting.' },
      { title: 'The one-page status note your boss will thank you for', angle: 'A copyable template with three headings.' },
    ],
    titles: [
      'Your first week as a new manager: a 3-step checklist',
      'I changed nothing in my first week as a manager — it was my best decision',
      "New manager? Don't start with goals. Start with these three conversations.",
    ],
    lines: [
      { id: 'l1', role: 'hook', heading: 'Opening: the moment', text: "On my first Monday as a manager, I opened my laptop and realized I had no idea what to do that wasn't 'tell people what to do'. My inbox had a dozen emails where I was only cc'd, my calendar had three meetings where I only needed to listen, and at lunch a newer teammate asked quietly: 'So who decides things now?' I said, 'Same as before for now,' and didn't entirely believe myself." },
      { id: 'l2', role: 'context', heading: 'Why the first week matters', text: "Your team watches how you listen in week one more than what you say. If you rush to prove you are useful, people learn to wait and see; if you first map what is already working, they start bringing you the real problems. The first week is not for changing things — it sets the tone for every week after it." },
      { id: 'l3', role: 'point', heading: '1. Have three one-sided conversations', text: "Ask three people, twenty minutes each, no laptop. Three questions: what's going well, what's one thing in your way, and what should I not touch. There's a hidden fourth: which decisions have you already made without me? Write down their words, not your summary. The answers I heard in week one barely matched what I had imagined from the announcement email." },
      { id: 'l4', role: 'point', heading: '2. Write one page your team can read', text: "Nothing new in it: who does what, how requests reach you, what counts as urgent, and when they will hear back. Write it yourself; do not open a meeting to discuss it — a week-one meeting turns into guessing what you want. Publish it where everyone can find it, and say plainly: this is a draft, edit anything wrong. That page saved me a hundred repeated explanations." },
      { id: 'l5', role: 'point', heading: '3. Ask your manager what success looks like in 30 days', text: 'Before you set any goal for the team, send your manager one message: what would success look like to you in 30 days? Ask for it in writing. The answer may not be precise, but you will hear the two things they care about most. Copy those two things into your notes, then sort your task list: what directly serves them, and what only makes you look busy.' },
      { id: 'l6', role: 'turn', heading: 'The part I got wrong', text: 'I thought the first week was for making decisions. It was actually for collecting decisions: the ones the team had already made without me. By week three, when I finally started deciding, most of the problems had already been mentioned to me in that first week. The answers I missed were the ones that came back as rework.' },
      { id: 'l7', role: 'close', heading: 'One thing to do today', text: "Before the week ends, send one message to your team: 'What's one thing you wish I knew?' Just the question — no emoji, no long explanation. Then read every answer before Monday. Do not reply as you read, and do not stop at the first reply. If you say one thing afterward, say: I heard you, and I won't touch that for now." },
    ],
    cover: { main: 'The first week as a new manager', sub: 'A short checklist for before you change anything', corner: 'Sample article · 2 min' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const WECHAT_ZH: ExampleSeed = {
  answers: { time: 'short', face: 'none', tools: 'writing', format: 'article', goal: 'trust', streak: 'yes', refs: 'yes' },
  topicNote: '第一次带团队的第一周',
  positioning: '我写给刚当上小团队负责人的人：第一周先别急着烧三把火。',
  checks: DONE_6,
  pack: {
    anchor: [
      { label: '读者', value: '第一次带团队、正处在第一周的负责人' },
      { label: '承诺', value: '周一之前就能用上的一份清单' },
      { label: '口吻', value: '大白话、第一人称、短段落' },
      { label: '篇幅与节奏', value: '约 1800 字 · 每周一篇' },
    ],
    topic: {
      title: '当上管理者后的第一周：先做这三件事，再谈改变',
      who: '第一次带团队的新手负责人',
      why: '大多数建议一上来就讲 1:1 和定目标；其实第一周真正要做的是听，和写下一份说明。',
      angle: '用我自己第一周的经历，写成一份能直接照做的清单。',
    },
    backups: [
      { title: '第一次 1:1 为什么尴尬：你少问了那句「还有什么」', angle: '少问的一个问题，和第二次谈得更好的办法。' },
      { title: '给老板的一页纸进度说明，怎么写才被感谢', angle: '三个小标题，直接照着改。' },
    ],
    titles: ['新管理者第一周：3 件事清单', '第一周我什么都没改，那是我做过最好的决定', '刚当上负责人？别急着定目标，先做三次对话'],
    lines: [
      { id: 'l1', role: 'hook', heading: '开头：那个周一', text: '当上负责人的第一个周一，我打开电脑，发现除了「告诉大家该做什么」，我竟然不知道自己该干嘛。收件箱里躺着十几封只是抄送我的邮件，没有一封需要我回复；日历上排着三个会，我只需要旁听。午饭时，一个入职比我晚的同事小声问：「那我们现在到底谁说了算？」我说「先按原来的来」，说完自己心里也没底。那天下午我把任命邮件又读了一遍，里面写满了对我的期待，却没有一句告诉我：明天上午九点，我该先找谁问一句什么。后来我把那封邮件打印出来，在背面写了一行字：这一周，先只做三件事——听、写下来、再问一次。' },
      { id: 'l2', role: 'context', heading: '为什么第一周重要', text: '后来我才明白，团队不会从你说的话里判断你是什么样的人，而是从你第一周怎么听、怎么问、怎么回应里判断。你急着证明自己有用，他们就会先观望；你先弄清楚现状，他们才愿意把真问题告诉你。很多人把第一周当成新官上任的表演时间：开会、定规矩、画大饼。我后来回看，真正让团队愿意跟我说话的，恰恰是我那几天什么都没改，只是问了几个很笨的问题。第一周不是用来改变什么的，而是用来决定后面很多周怎么过的。所以如果你只记得一句话，就记这句：第一周你是在读取一个系统，而不是重装它。' },
      { id: 'l3', role: 'point', heading: '1. 先做三次「只听不说」的对话', text: '找三个人，一人二十分钟，不带电脑。只问三句：最近什么在顺利运转？有什么事卡着你？有什么事你希望我别碰？还有一个没问出口的问题：有什么决定，你们早就自己做好了，只是没人写下来？记下他们的原话，不要当场总结成你的版本。我第一周听到的答案，和我在任命邮件里设想的，几乎完全不是一回事。我特意把每个人的回答记在同一个文档里，标上日期。第二周再翻出来看，发现三个人不约而同提到的那个卡点，正是我原本打算第一个动手改的东西——如果我当时直接改了，大概会改错地方。后来我把这份对话记录整理成一页，标题就叫「我听到的三件事」，发给团队确认有没有记错。' },
      { id: 'l4', role: 'point', heading: '2. 写一页全团队都能看到的说明', text: '第二件事，写一页全团队都能看到的说明。里面不写任何新规定：谁负责什么、需求怎么到你这里、什么情况算紧急、多久会得到回复。自己写，自己改，不要开会让大家一起讨论——第一周的会议只会变成猜测你想要什么。写完发在大家都找得到的地方，然后告诉团队：这是一份草稿，哪里不对直接来改。这一页纸后来帮我省掉了无数次重复解释。有人会问：写下来会不会显得太死板？恰恰相反，写下来是为了让每个人都能改。口头约定只有你记得，写下来的东西大家才能一起补充。我们后来把它叫做「那一页」，新同事入职第一天也会先读它，直到一个月后还有同事来问我那一页放在哪儿。' },
      { id: 'l5', role: 'point', heading: '3. 问老板：30 天后怎样算做得好', text: '第三件事，在给团队定任何目标之前，先用一条消息问你的老板：三十天后，你觉得怎样算做得好？请他用文字回答。答案不一定会很具体，但你能从里面听出他最在意的两件事。把这两件事写进你自己的笔记，然后回头看一眼手上的事：哪些是直接服务于它们的，哪些只是让你看起来很忙。我当时得到的回答是：「别让团队觉得出了问题要等一周才有人管。」于是我把「多久回复」写进了那一页说明里：紧急的两小时内回，不紧急的当天回。非常简单，但它正好回答了老板最在意的那件事。如果你老板的回答很空，就把问题再缩小一点：这个月你最不希望我搞砸的是什么？' },
      { id: 'l6', role: 'turn', heading: '我搞错的地方', text: '我以为第一周是用来做决定的；其实它是用来收集决定的——那些团队早就自己做好、只是没写下来、也没告诉过你的决定。等我第三周真的开始做决定，才发现大部分问题在第一个星期就已经被团队说过一遍了。我当时听漏的那些话，后来都变成了要我返工的活。还有一个小细节：那三次对话里，没有一个人要求我立刻做什么。他们只是想知道，我是不是一个会听的人。如果今天让我重新过一遍第一周，我会把那三次对话约得更早，最好在第一个上午就开始，而不是等到周三。' },
      { id: 'l7', role: 'close', heading: '今天就做一件事', text: '不要等到「都想清楚了」才开口。周末前给团队发一条消息：「有什么事，是你希望我早点知道的？」就这一个问题，不用配表情，也不用解释原因。然后，周一之前把每一条回答读完——不要只读第一条，也不要边读边回复。读完如果只想说一句话，就说：我听到了，这件事我先不动。如果有人在回答里写了对某位同事的不满，先别急着处理，也不要转发原文。把那句话记下来，等第三周再决定要不要谈、怎么谈。第一周的你，最重要的任务不是解决问题，而是让问题敢被说出来。这一个问题，比你第一周开的任何一次会都管用。' },
    ],
    cover: { main: '新管理者第一周', sub: '先做这三件事，再谈改变', corner: '示例文章 · 约 4 分钟' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const COMIC_EN: ExampleSeed = {
  answers: { time: 'long', face: 'none', tools: 'ai', format: 'comic', goal: 'portfolio', streak: 'yes', refs: 'yes' },
  topicNote: 'small strange moments from ordinary jobs',
  positioning: 'I make 60-second illustrated shorts that retell small, slightly strange moments from everyday work.',
  checks: DONE_LIGHT,
  pack: {
    anchor: [
      { label: 'Character', value: 'Momo — a night-shift security guard with round glasses and a red thermos (reference sheet saved)' },
      { label: 'Style & palette', value: 'Flat 2D; warm amber + deep navy; one line weight' },
      { label: 'Format', value: 'Vertical 9:16 · 45–90 seconds per episode' },
      { label: 'Voice', value: 'One calm narrator; every episode opens on a clock' },
    ],
    topic: {
      title: 'Episode 1: The coffee machine that only worked at 3 a.m.',
      who: 'People who like tiny, slightly weird stories from ordinary jobs',
      why: 'A 60-second mystery with a simple answer; six to eight frames are enough.',
      angle: 'One strange fact, revealed in the last shot.',
    },
    backups: [
      { title: 'Episode 2: The parcel with no address', angle: 'A second small mystery with the same night guard.' },
      { title: 'Episode 3: The vending machine that gave two', angle: 'A quieter episode that explains one habit.' },
    ],
    titles: ["Why the office coffee machine only worked at 3 a.m.", "The night guard's strangest shift (Ep. 01)", 'Nobody used that coffee machine — until 3 a.m.'],
    lines: [
      { id: 'l1', role: 'hook', text: 'At 3 a.m., one coffee machine in this building turns on by itself.', shotSize: 'Wide', visual: 'Dark office; one machine glowing', subtitle: '3:00 a.m.' },
      { id: 'l2', role: 'problem', text: 'Momo the night guard had checked it every night for a year. It never worked.', shotSize: 'Medium', visual: 'Momo with round glasses and a red thermos, staring at the machine', subtitle: 'never worked' },
      { id: 'l3', role: 'point', text: 'Then a new cleaner started. Every night at 3, she pressed the hidden reset switch under the drip tray.', shotSize: 'Close-up', visual: 'A hand lifts the drip tray; a small red switch', subtitle: 'the switch' },
      { id: 'l4', role: 'point', text: 'The label on the back says: hold the button for ten seconds after a power cut.', shotSize: 'Close-up', visual: 'Label on the back of the machine, words highlighted', subtitle: '10 seconds' },
      { id: 'l5', role: 'turn', text: "It wasn't broken. It was just waiting for someone who read the label.", shotSize: 'Medium', visual: 'Momo reads the label; the machine lights up', subtitle: 'not broken' },
      { id: 'l6', role: 'close', text: "Episode two: the parcel with no address. Follow so you don't miss it.", shotSize: 'Wide', visual: 'End card: Ep. 02 title', subtitle: 'Ep. 02' },
    ],
    cover: { main: 'The 3 a.m. coffee machine', sub: 'Ep. 01 · a tiny story in six shots', corner: 'AI comic · Ep. 01' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const COMIC_ZH: ExampleSeed = {
  answers: { time: 'long', face: 'none', tools: 'ai', format: 'comic', goal: 'portfolio', streak: 'yes', refs: 'yes' },
  topicNote: '普通工作里的小怪事',
  positioning: '我做 60 秒的 AI 插画短剧，讲普通工作里那些有点怪的小瞬间。',
  checks: DONE_LIGHT,
  pack: {
    anchor: [
      { label: '角色', value: '小莫——夜班保安，圆眼镜，红色保温杯（参考图已存）' },
      { label: '画风与配色', value: '扁平 2D，暖琥珀 + 深海军蓝，统一线宽' },
      { label: '画幅', value: '竖屏 9:16 · 每集 45–90 秒' },
      { label: '旁白', value: '一个平静的旁白；每集开场先是钟的特写' },
    ],
    topic: {
      title: '第 1 集：只在凌晨三点才亮的咖啡机',
      who: '喜欢一点点怪故事的普通观众',
      why: '60 秒的小谜团，答案很简单，六到八个镜头就够。',
      angle: '一个奇怪的事实，留到最后一个镜头揭晓。',
    },
    backups: [
      { title: '第 2 集：没有地址的包裹', angle: '同一个夜班保安的第二个小谜团。' },
      { title: '第 3 集：吐出两瓶的自动售货机', angle: '节奏更安静的一集，解释他的一个习惯。' },
    ],
    titles: ['为什么办公室的咖啡机只在凌晨三点工作', '夜班保安最奇怪的一班岗（第 1 集）', '没人用的咖啡机，偏偏三点钟响了'],
    lines: [
      { id: 'l1', role: 'hook', text: '凌晨三点，这栋楼里有一台咖啡机自己亮了。', shotSize: '远景', visual: '夜景全景：黑漆漆的办公室，只有一台机器亮着', subtitle: '凌晨 3:00' },
      { id: 'l2', role: 'problem', text: '夜班保安小莫盯了它一年，它从没出过一杯咖啡。', shotSize: '中景', visual: '小莫戴着圆眼镜、拎着红色保温杯，盯着咖啡机', subtitle: '从没出过咖啡' },
      { id: 'l3', role: 'point', text: '直到新来的保洁阿姨出现。每天三点，她按下接水盘下面的复位键。', shotSize: '特写', visual: '一只手抬起接水盘，露出一个小小的红色开关', subtitle: '复位键' },
      { id: 'l4', role: 'point', text: '机身背后写着：跳闸之后，长按按钮十秒。', shotSize: '特写', visual: '机器背面的标签，文字高亮', subtitle: '长按十秒' },
      { id: 'l5', role: 'turn', text: '它不是坏了，只是在等一个看过标签的人。', shotSize: '中景', visual: '小莫读着标签，咖啡机亮起', subtitle: '不是坏了' },
      { id: 'l6', role: 'close', text: '第 2 集：没有地址的包裹。关注，下集见。', shotSize: '远景', visual: '片尾卡：第 2 集标题', subtitle: '第 2 集' },
    ],
    cover: { main: '凌晨三点的咖啡机', sub: '第 1 集 · 六个镜头的小故事', corner: 'AI 漫剧 · 第 01 集' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const PERSONA_EN: ExampleSeed = {
  answers: { time: 'medium', face: 'none', tools: 'ai', format: 'short', goal: 'affiliate', streak: 'yes', refs: 'notyet' },
  topicNote: 'small desk gadgets',
  positioning: "I'm Nova, an AI presenter who tests small desk gadgets I actually use — and says plainly who each one is not for.",
  checks: DONE_LIGHT,
  pack: {
    anchor: [
      { label: 'Persona', value: 'Nova — a calm, curious AI presenter in a teal hoodie, at a desk by a window' },
      { label: 'Category', value: 'Small desk gadgets for small apartments' },
      { label: 'Voice', value: 'Warm and level; one honest drawback in every pick' },
      { label: 'Disclosure', value: '“AI presenter” label on every video and in the bio' },
    ],
    topic: {
      title: 'The desk lamp that made me stop using my ceiling light',
      who: 'People working from a small desk in a bedroom',
      why: 'A real everyday annoyance, two sourced facts, one honest drawback.',
      angle: 'Show the before/after desk in 30 seconds, then the drawback nobody mentions.',
    },
    backups: [
      { title: 'A clip-on fan that is quieter than my laptop', angle: 'Start with the noise complaint, end with the decibel app.' },
      { title: "The cable tray I didn't know I needed", angle: 'A 20-second before/after of the desk.' },
    ],
    titles: ['This desk lamp replaced my ceiling light for work', "I didn't expect a lamp to fix my afternoon slump", 'One honest drawback of this popular desk lamp'],
    lines: [
      { id: 'l1', role: 'hook', text: "I'm Nova, an AI presenter. This lamp made me stop turning on the ceiling light.", shotSize: 'Close-up', visual: 'Nova at a desk by a window, lamp in hand', subtitle: 'AI presenter' },
      { id: 'l2', role: 'problem', text: 'My desk sat in the corner, and every afternoon call looked like a cave.', shotSize: 'Medium', visual: 'Wide shot of the dim corner desk, then the lamp switches on', subtitle: 'before' },
      { id: 'l3', role: 'point', text: 'The lamp clamps to the shelf and spreads light evenly across the desk — not into the camera.', shotSize: 'Close-up', visual: 'Lamp bar glowing over the desk; laptop camera facing forward', subtitle: 'even light' },
      { id: 'l4', role: 'point', text: 'It has three color temperatures, and the warmest one is easy on the eyes at night.', shotSize: 'Close-up', visual: 'A finger taps the button: warm, neutral, cool', subtitle: '3 settings' },
      { id: 'l5', role: 'turn', text: 'One thing the product page buries: the clamp only fits shelves under five centimetres thick. Mine fit — check yours first.', shotSize: 'Medium', visual: 'Nova holding a ruler against the shelf edge', subtitle: '5 cm max' },
      { id: 'l6', role: 'close', text: 'I only show gadgets I actually use. Tell me what to test next — maybe a fan quieter than my laptop.', shotSize: 'Close-up', visual: 'End card: next pick', subtitle: 'next' },
    ],
    cover: { main: 'The lamp that replaced my ceiling light', sub: "An AI presenter's honest pick", corner: 'AI presenter · Ep. 01' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const PERSONA_ZH: ExampleSeed = {
  answers: { time: 'medium', face: 'none', tools: 'ai', format: 'short', goal: 'affiliate', streak: 'yes', refs: 'notyet' },
  topicNote: '桌面小物',
  positioning: '我是诺娃，一个 AI 出镜的推荐者，只讲我真实在用的桌面小物——以及它不适合谁。',
  checks: DONE_LIGHT,
  pack: {
    anchor: [
      { label: '人设', value: '诺娃——一个从容好奇的 AI 出镜者，青色卫衣，靠窗的书桌' },
      { label: '品类', value: '小户型桌面小物' },
      { label: '口吻', value: '温和平稳，每次推荐都带一个诚实的缺点' },
      { label: '标注', value: '每条视频和简介都标「AI 出镜」' },
    ],
    topic: {
      title: '让我不再开吸顶灯的那盏台灯',
      who: '在卧室小书桌前办公的人',
      why: '一个真实的日常麻烦、两条有出处的事实、一个诚实的缺点。',
      angle: '30 秒展示桌面前后对比，再说没人提的那个缺点。',
    },
    backups: [
      { title: '一台比笔记本还安静的夹式风扇', angle: '从噪音的抱怨开始，到分贝软件的读数结束。' },
      { title: '我没想到会需要的理线槽', angle: '20 秒的桌面前后对比。' },
    ],
    titles: ['这盏台灯，让我办公时不再开吸顶灯', '没想到一盏灯治好了我下午的犯困', '网红台灯的一个诚实缺点'],
    lines: [
      { id: 'l1', role: 'hook', text: '我是诺娃，一个 AI 出镜的推荐者。这盏灯让我不再开吸顶灯。', shotSize: '特写', visual: '诺娃坐在窗边书桌前，手里拿着台灯', subtitle: 'AI 出镜' },
      { id: 'l2', role: 'problem', text: '我的书桌在角落，每到下午开会，镜头里都像在山洞。', shotSize: '中景', visual: '先拍昏暗的角落书桌，再打开台灯', subtitle: '之前' },
      { id: 'l3', role: 'point', text: '它夹在隔板上，把光均匀铺满桌面，而不是直射镜头。', shotSize: '特写', visual: '灯条亮起，光铺满桌面；笔记本摄像头正对', subtitle: '光铺满桌面' },
      { id: 'l4', role: 'point', text: '三档色温可调，最暖的那一档晚上看不刺眼。', shotSize: '特写', visual: '手指按按钮：暖光 / 中性 / 冷光', subtitle: '三档色温' },
      { id: 'l5', role: 'turn', text: '商品页藏着一句：夹子只适合五厘米以内的隔板。我的刚好卡上——你先量一下自己的。', shotSize: '中景', visual: '诺娃拿尺子量隔板边缘', subtitle: '≤5 厘米' },
      { id: 'l6', role: 'close', text: '我只讲自己真实在用的东西。下一条想看我测什么，留言告诉我——比如一台比笔记本还安静的风扇。', shotSize: '特写', visual: '片尾卡：下一个选品', subtitle: '下一条' },
    ],
    cover: { main: '治好我下午犯困的台灯', sub: 'AI 出镜的诚实推荐', corner: 'AI 出镜 · 第 01 条' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const LOCAL_EN: ExampleSeed = {
  answers: { time: 'medium', face: 'face', tools: 'phone', format: 'promo', goal: 'customers', streak: 'yes', refs: 'yes' },
  topicNote: 'the braised beef noodles my neighbours order',
  positioning: 'I show neighbours on our street what is on at our noodle shop today — the dish, the real price and how to find us.',
  checks: DONE_6,
  pack: {
    anchor: [
      { label: 'Store & one item', value: 'Our noodle shop · the braised beef noodles · one reason to visit this week' },
      { label: 'Signature shots', value: 'Red storefront sign first, then the noodles pulled and the bowl served' },
      { label: 'Where & when', value: '12 Market Lane · open 10:30–21:00 · look for the green awning next to the pharmacy' },
      { label: 'Disclosure', value: 'This week’s group-buy voucher is a paid promotion and is labelled; no promises about queues' },
    ],
    topic: {
      title: 'The braised beef noodles neighbours keep asking about',
      who: 'People who live or work within a 15-minute walk of the shop',
      why: 'A clear look at one bowl, its real price and how to find the shop.',
      angle: 'Storefront sign → noodles pulled → price on screen → how to get here.',
    },
    backups: [
      { title: 'What is new this week: the winter radish side', angle: 'One seasonal side, told in 20 seconds.' },
      { title: 'Behind the counter: how the broth is made before opening', angle: 'Three shots of the process, then the price and address.' },
    ],
    titles: [
      'This week at our noodle shop: the braised beef noodles',
      'A 30-second look at our braised beef noodles — and what they really cost',
      'Why neighbours walk in for the braised beef noodles (price on screen)',
    ],
    lines: [
      { id: 'l1', role: 'hook', text: 'One bowl keeps our street coming back.', shotSize: 'Wide', visual: 'Red storefront sign and shop name clearly in frame', subtitle: 'our noodle shop' },
      { id: 'l2', role: 'problem', text: 'It is the braised beef noodles — and most people walk past without knowing why. Here is the one bowl to order.', shotSize: 'Close-up', visual: 'The noodles being pulled and the bowl on the counter', subtitle: 'one bowl' },
      { id: 'l3', role: 'point', text: 'Slow-braised beef, hand-pulled noodles and a clear broth. Made to order in about six minutes, every morning from scratch.', shotSize: 'Medium', visual: 'Hands pulling noodles and handing over the bowl', subtitle: 'made here · ~6 min' },
      { id: 'l4', role: 'point', text: 'It costs twenty-two yuan. Today the group-buy voucher is eighteen yuan for the same bowl. Show the code at the counter.', shotSize: 'Close-up', visual: 'Price card on screen next to the bowl; group-buy badge', subtitle: '22 → 18 with voucher' },
      { id: 'l5', role: 'turn', text: 'We are at twelve Market Lane, open ten-thirty to nine every day. Look for the green awning next to the pharmacy — the door is right beside it.', shotSize: 'Wide', visual: 'Walk from the pharmacy to the door, or a map pin on screen', subtitle: '12 Market Lane' },
      { id: 'l6', role: 'close', text: 'Come by today — and tell us what to show next.', shotSize: 'Close-up', visual: 'Staff wave; end card with the address', subtitle: 'see you today' },
    ],
    cover: { main: 'The braised beef noodles', sub: 'Noodles, real price and how to find us — 30 seconds', corner: 'Today at the shop' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const LOCAL_ZH: ExampleSeed = {
  answers: { time: 'medium', face: 'face', tools: 'phone', format: 'promo', goal: 'customers', streak: 'yes', refs: 'yes' },
  topicNote: '邻居常点的红烧牛肉面',
  positioning: '我给这条街的街坊看看我们面馆今天有什么——这碗面、真实的价格，以及怎么找到我们。',
  checks: DONE_6,
  pack: {
    anchor: [
      { label: '一家店、一个主打', value: '我们面馆 · 红烧牛肉面 · 这周到店的一个理由' },
      { label: '固定镜头', value: '先拍红色门头招牌，再拍拉面出锅和端上桌' },
      { label: '位置与时间', value: '集市路 12 号 · 10:30–21:00 · 药房旁边的绿色雨棚' },
      { label: '标注', value: '本周团购券是付费推广，已标注；不承诺排队' },
    ],
    topic: {
      title: '邻居们常问的那碗红烧牛肉面',
      who: '住在店里步行 15 分钟以内的街坊',
      why: '看清一碗面、真实的价格，以及怎么找到这家店。',
      angle: '门头招牌 → 拉面出锅 → 价格上屏 → 怎么来。',
    },
    backups: [
      { title: '这周店里有什么新的：冬天限定萝卜小菜', angle: '一个当季小菜，20 秒讲完。' },
      { title: '后厨揭秘：每天开门前的汤是怎么熬的', angle: '三个过程镜头，再给价格和地址。' },
    ],
    titles: ['这周店里有什么：红烧牛肉面', '30 秒看看这碗红烧牛肉面——以及它真实的价格', '邻居愿意进店的那一碗红烧牛肉面（价格上屏）'],
    lines: [
      { id: 'l1', role: 'hook', text: '这条街的回头客，都为这一碗面。', shotSize: '远景', visual: '红色门头招牌和店名完整入镜', subtitle: '我们的面馆' },
      { id: 'l2', role: 'problem', text: '就是这碗红烧牛肉面——很多人路过，却不知道它好在哪。今天只说这一碗。我们每天开门就开始熬汤。', shotSize: '特写', visual: '拉面出锅、浇上牛肉汤的画面', subtitle: '只讲一碗' },
      { id: 'l3', role: 'point', text: '牛肉提前一晚慢炖，面条现点现拉，清汤现舀。点单现做，大概等六分钟，每天从开门忙到打烊。', shotSize: '中景', visual: '后厨拉面、装碗、递到手里的过程', subtitle: '现做 · 约 6 分钟' },
      { id: 'l4', role: 'point', text: '一碗二十二块。今天柜台上的团购券十八块，同款一碗。到店把券码给前台看一眼就行。活动只到这周日。', shotSize: '特写', visual: '价格卡打在画面上，旁边是面碗和团购角标', subtitle: '22 元 → 团购券 18 元' },
      { id: 'l5', role: 'turn', text: '店在集市路 12 号，每天上午十点半到晚上九点。看到药房旁边的绿色雨棚，门就在它右手边。门口有停车位，公交站就在马路对面。', shotSize: '远景', visual: '从药房走到门口，或屏幕上的地图定位', subtitle: '集市路 12 号' },
      { id: 'l6', role: 'close', text: '今天顺路过来看看——下一条想让我们拍什么，留言告诉我。', shotSize: '特写', visual: '店员挥手或柜台上的面；片尾卡写地址', subtitle: '今天见' },
    ],
    cover: { main: '红烧牛肉面', sub: '门头、价格和怎么找到我们，30 秒看完', corner: '今天就到店' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const SEEDS: Record<Locale, Record<TrackId, ExampleSeed>> = {
  en: { editing: EDITING_EN, wechat: WECHAT_EN, comic: COMIC_EN, persona: PERSONA_EN, local: LOCAL_EN },
  zh: { editing: EDITING_ZH, wechat: WECHAT_ZH, comic: COMIC_ZH, persona: PERSONA_ZH, local: LOCAL_ZH },
}

export function buildExampleProject(trackId: TrackId, locale: Locale): Project {
  return makeProject(trackId, locale, SEEDS[locale][trackId])
}
