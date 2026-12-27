import type { Answers, Locale, Pack, Project, TrackId } from '../engine/types'
import { TRACK_META } from '../templates/tracks'

interface ExampleSeed {
  answers: Answers
  topicNote: string
  positioning: string
  checks: string[]
  pack: Omit<Pack, 'checklist'>
  checklistDone: boolean[]
}

function makeProject(trackId: TrackId, locale: Locale, seed: ExampleSeed): Project {
  const meta = TRACK_META[trackId][locale]
  return {
    id: `example-${trackId}-${locale}`,
    trackId,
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
      { label: 'Tools', value: 'Phone + CapCut / 剪映; no extra gear' },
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
      { label: 'Length & cadence', value: 'About 1,800 characters · one article per week' },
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
      'Your first week as a new manager: a 5-point checklist',
      'I changed nothing in my first week as a manager — it was my best decision',
      "New manager? Don't start with goals. Start with these three conversations.",
    ],
    lines: [
      { id: 'l1', role: 'hook', heading: 'Opening: the moment', text: "On my first Monday as a manager, I opened my laptop and realised I had no idea what to do that wasn't 'tell people what to do'." },
      { id: 'l2', role: 'context', heading: 'Why the first week matters', text: 'Your team is watching how you listen more than what you say. The first week sets the tone for every one after it.' },
      { id: 'l3', role: 'point', heading: '1. Have three one-sided conversations', text: "Ask three people: what's going well, what's one thing in your way, and what should I not touch. Write down their words, not your summary." },
      { id: 'l4', role: 'point', heading: '2. Write one page your team can read', text: "Nothing new in it. Who does what, how requests reach you, and how you'll know something is urgent. Publish it where everyone can find it." },
      { id: 'l5', role: 'point', heading: '3. Ask your manager what success looks like in 30 days', text: 'One question, in writing, before you set any goals. It saves you from solving the wrong problem.' },
      { id: 'l6', role: 'turn', heading: 'The part I got wrong', text: 'I thought the first week was for making decisions. It was actually for collecting decisions: the ones the team had already made without me.' },
      { id: 'l7', role: 'close', heading: 'One thing to do today', text: "Before the week ends, send one message to your team: 'What's one thing you wish I knew?' Then read the answers before Monday." },
    ],
    cover: { main: 'The first week as a new manager', sub: 'A short checklist for before you change anything', corner: 'Sample article · 6 min' },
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
      title: '当上管理者后的第一周：先做这五件事，再谈改变',
      who: '第一次带团队的新手负责人',
      why: '大多数建议一上来就讲 1:1 和定目标；其实第一周真正要做的是听，和写下一份说明。',
      angle: '用我自己第一周的经历，写成一份能直接照做的清单。',
    },
    backups: [
      { title: '第一次 1:1 为什么尴尬：你少问了那句「还有什么」', angle: '少问的一个问题，和第二次谈得更好的办法。' },
      { title: '给老板的一页纸进度说明，怎么写才被感谢', angle: '三个小标题，直接照着改。' },
    ],
    titles: ['新管理者第一周：5 件事清单', '第一周我什么都没改，那是我做过最好的决定', '刚当上负责人？别急着定目标，先做三次对话'],
    lines: [
      { id: 'l1', role: 'hook', heading: '开头：那个周一', text: '当上负责人的第一个周一，我打开电脑，发现除了「告诉大家该做什么」，我竟然不知道自己该干嘛。' },
      { id: 'l2', role: 'context', heading: '为什么第一周重要', text: '团队在看你怎么听，而不是你怎么说。第一周定下的调子，后面每一周都在重复它。' },
      { id: 'l3', role: 'point', heading: '1. 先做三次「只听不说」的对话', text: '找三个人，只问三句：现在什么在顺利运转、什么卡着你、有什么事你希望我别碰。记下他们的原话，而不是你的总结。' },
      { id: 'l4', role: 'point', heading: '2. 写一页全团队都能看到的说明', text: '不写新规定：谁负责什么、需求怎么到你这里、什么情况算紧急。发在大家都找得到的地方。' },
      { id: 'l5', role: 'point', heading: '3. 问老板：30 天后怎样算做得好', text: '在定任何目标之前，先用一条消息问清楚。它能让你少解一道错题。' },
      { id: 'l6', role: 'turn', heading: '我搞错的地方', text: '我以为第一周是用来做决定的；其实它是用来收集决定的——那些团队早就自己做好、只是没写下来的决定。' },
      { id: 'l7', role: 'close', heading: '今天就做一件事', text: '周末前给团队发一条消息：「有什么事是你希望我早点知道的？」周一之前把回答读完。' },
    ],
    cover: { main: '新管理者第一周', sub: '先做这五件事，再谈改变', corner: '示例文章 · 约 6 分钟' },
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
    titles: ['This desk lamp replaced my ceiling light for work', "I didn't expect a lamp to fix my afternoon slump", 'One honest drawback of the viral desk lamp'],
    lines: [
      { id: 'l1', role: 'hook', text: "I'm Nova, an AI presenter. This lamp made me stop turning on the ceiling light.", shotSize: 'Close-up', visual: 'Nova at a desk by a window, lamp in hand', subtitle: 'AI presenter' },
      { id: 'l2', role: 'problem', text: 'My desk sat in the corner, and every afternoon call looked like a cave.', shotSize: 'Medium', visual: 'Wide shot of the dim corner desk, then the lamp switches on', subtitle: 'before' },
      { id: 'l3', role: 'point', text: 'The lamp clamps to the shelf and spreads light evenly across the desk — not into the camera.', shotSize: 'Close-up', visual: 'Lamp bar glowing over the desk; laptop camera facing forward', subtitle: 'even light' },
      { id: 'l4', role: 'point', text: 'It has three colour temperatures, and the warmest one is easy on the eyes at night.', shotSize: 'Close-up', visual: 'A finger taps the button: warm, neutral, cool', subtitle: '3 settings' },
      { id: 'l5', role: 'turn', text: 'One thing the product page buries: the clamp only fits shelves under five centimetres thick. Mine fit — check yours first.', shotSize: 'Medium', visual: 'Nova holding a ruler against the shelf edge', subtitle: '5 cm max' },
      { id: 'l6', role: 'close', text: 'I only show gadgets I actually use. Next: a fan quieter than my laptop.', shotSize: 'Close-up', visual: 'End card: next pick', subtitle: 'next' },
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
      { id: 'l6', role: 'close', text: '我只讲自己真实在用的东西。下一条：一台比笔记本还安静的风扇。', shotSize: '特写', visual: '片尾卡：下一个选品', subtitle: '下一条' },
    ],
    cover: { main: '治好我下午犯困的台灯', sub: 'AI 出镜的诚实推荐', corner: 'AI 出镜 · 第 01 条' },
  },
  checklistDone: [true, true, true, true, true, false],
}

const SEEDS: Record<Locale, Record<TrackId, ExampleSeed>> = {
  en: { editing: EDITING_EN, wechat: WECHAT_EN, comic: COMIC_EN, persona: PERSONA_EN },
  zh: { editing: EDITING_ZH, wechat: WECHAT_ZH, comic: COMIC_ZH, persona: PERSONA_ZH },
}

export function buildExampleProject(trackId: TrackId, locale: Locale): Project {
  return makeProject(trackId, locale, SEEDS[locale][trackId])
}
