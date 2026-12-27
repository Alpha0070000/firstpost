import type { Answers, Locale, TrackId } from '../engine/types'
import { TRACK_ORDER } from '../engine/types'

export type QuestionId = 'time' | 'face' | 'tools' | 'format' | 'goal' | 'streak' | 'refs'

export interface WizardOption {
  value: string
  label: Record<Locale, string>
  weights: Partial<Record<TrackId, number>>
}

export interface WizardQuestion {
  id: QuestionId
  prompt: Record<Locale, string>
  hint: Record<Locale, string>
  options: WizardOption[]
}

export const QUESTIONS: WizardQuestion[] = [
  {
    id: 'time',
    prompt: {
      en: 'How much time can you give this most days?',
      zh: '你每天大概能挤出多少时间？',
    },
    hint: {
      en: 'Be honest — the 7-day plan is built around this number.',
      zh: '说实话——7 天计划是按这个数排的。',
    },
    options: [
      { value: 'short', label: { en: '20–30 minutes', zh: '20–30 分钟' }, weights: { wechat: 2 } },
      {
        value: 'medium',
        label: { en: '45–60 minutes', zh: '45–60 分钟' },
        weights: { editing: 1, wechat: 1, comic: 1, persona: 1 },
      },
      {
        value: 'long',
        label: { en: '2 hours or more', zh: '2 小时以上' },
        weights: { editing: 2, comic: 2, persona: 1 },
      },
    ],
  },
  {
    id: 'face',
    prompt: {
      en: 'Will you show your face on camera?',
      zh: '你愿意在镜头前露脸吗？',
    },
    hint: {
      en: 'No right answer — each lane handles on-camera presence differently.',
      zh: '没有标准答案——每条赛道用到脸的程度不一样。',
    },
    options: [
      { value: 'face', label: { en: 'Yes, on camera', zh: '愿意露脸' }, weights: { editing: 3 } },
      { value: 'voice', label: { en: 'Voice only', zh: '只出声，不露脸' }, weights: { editing: 1, comic: 1 } },
      {
        value: 'none',
        label: { en: 'Neither — words or AI visuals', zh: '都不想——用文字或 AI 画面' },
        weights: { wechat: 2, comic: 2, persona: 2 },
      },
    ],
  },
  {
    id: 'tools',
    prompt: {
      en: 'What can you work with today?',
      zh: '你手头现在有什么？',
    },
    hint: {
      en: 'Pick the closest one. The plan only asks for a minimal stack.',
      zh: '选最接近的。计划只会用到最小工具集。',
    },
    options: [
      { value: 'phone', label: { en: 'Just a phone', zh: '只有一部手机' }, weights: { wechat: 1, persona: 1, local: 2 } },
      {
        value: 'editor',
        label: { en: 'Computer + an editing app', zh: '电脑 + 剪辑软件' },
        weights: { editing: 3, comic: 1 },
      },
      {
        value: 'ai',
        label: { en: 'AI image or video tools', zh: 'AI 出图 / 出视频工具' },
        weights: { comic: 3, persona: 1 },
      },
      {
        value: 'writing',
        label: { en: 'Nothing special — I can write', zh: '没什么工具——但能写' },
        weights: { wechat: 3 },
      },
    ],
  },
  {
    id: 'format',
    prompt: {
      en: 'What do you want to make first?',
      zh: '你最想先做出什么？',
    },
    hint: {
      en: 'This is the strongest signal — choose what you would actually enjoy making.',
      zh: '这是权重最高的一题——选你真的愿意做的。',
    },
    options: [
      {
        value: 'short',
        label: { en: 'Explain something in a short video', zh: '用短视频讲清一件事' },
        weights: { editing: 3, persona: 1 },
      },
      {
        value: 'promo',
        label: { en: 'Promote my own shop or service', zh: '给我自己的店或服务做推广' },
        weights: { local: 4 },
      },
      {
        value: 'comic',
        label: { en: 'Tell a short story with AI visuals', zh: '用 AI 画面讲一个短故事' },
        weights: { comic: 4 },
      },
      {
        value: 'article',
        label: { en: 'Write a longer article', zh: '写一篇长图文' },
        weights: { wechat: 4 },
      },
      { value: 'unsure', label: { en: 'I really don’t know yet', zh: '真的还没想好' }, weights: {} },
    ],
  },
  {
    id: 'goal',
    prompt: {
      en: 'What should your first posts lead to?',
      zh: '你希望第一批内容最终带来什么？',
    },
    hint: {
      en: 'No promises here — this only shapes the plan and the checklist.',
      zh: '这里不承诺任何结果——它只影响计划的侧重点和自检清单。',
    },
    options: [
      {
        value: 'portfolio',
        label: { en: 'A portfolio to practice and show', zh: '练手 + 能拿出手的作品集' },
        weights: { editing: 1, comic: 1 },
      },
      {
        value: 'service',
        label: { en: 'Paid gigs or services', zh: '接单或提供服务' },
        weights: { editing: 1, wechat: 1 },
      },
      {
        value: 'affiliate',
        label: { en: 'Recommending products', zh: '推荐商品' },
        weights: { persona: 4, wechat: 1 },
      },
      {
        value: 'trust',
        label: { en: 'Readers who trust what I write', zh: '信任我文字的读者' },
        weights: { wechat: 2 },
      },
      {
        value: 'customers',
        label: { en: 'More customers for my local shop', zh: '给自己的本地小店带来到店客人' },
        weights: { local: 4, persona: 1 },
      },
      { value: 'unsure', label: { en: 'Not sure yet', zh: '还没想好' }, weights: {} },
    ],
  },
  {
    id: 'streak',
    prompt: {
      en: 'Can you do one small task every day for 7 days?',
      zh: '你能连续 7 天、每天做一个小任务吗？',
    },
    hint: {
      en: 'Each day asks for one sitting — never a whole afternoon.',
      zh: '每天只要坐下来做一次，不会占掉一整个下午。',
    },
    options: [
      { value: 'yes', label: { en: 'Yes, I can', zh: '可以' }, weights: {} },
      { value: 'unsure', label: { en: 'Not sure — I have less time', zh: '不确定，时间更紧' }, weights: { wechat: 1 } },
    ],
  },
  {
    id: 'refs',
    prompt: {
      en: 'Do you already have 1–3 accounts you enjoy watching?',
      zh: '你已经有 1–3 个爱看的同类账号吗？',
    },
    hint: {
      en: 'Day 1 asks you to study their structure (not copy their content). Either answer is fine.',
      zh: '第 1 天会让你拆他们的结构（不是抄内容）。有没有都不影响推荐。',
    },
    options: [
      { value: 'yes', label: { en: 'Yes, I can name them', zh: '有，我能说出名字' }, weights: {} },
      { value: 'notyet', label: { en: 'Not yet', zh: '还没有' }, weights: {} },
    ],
  },
]

export interface TrackReason {
  track: TrackId
  when: (a: Answers) => boolean
  en: string
  zh: string
}

export const REASONS: TrackReason[] = [
  // Editing explainers
  { track: 'editing', when: (a) => a.face === 'face', en: 'You’re up for being on camera — explainer shorts run on your voice and your screen.', zh: '你愿意出镜——讲解类短视频靠的就是你的声音和屏幕演示。' },
  { track: 'editing', when: (a) => a.tools === 'editor', en: 'You already have an editing app, so Day 5 needs nothing new.', zh: '你已经有剪辑软件，第 5 天不用再添任何东西。' },
  { track: 'editing', when: (a) => a.format === 'short', en: 'You picked short video as the thing to make first.', zh: '你选了短视频作为第一个要做的形式。' },
  { track: 'editing', when: (a) => a.goal === 'service' || a.goal === 'portfolio', en: 'Explainer clips double as practice and a public portfolio.', zh: '讲解视频既是练习，也是能拿出手的作品集。' },
  // WeChat articles
  { track: 'wechat', when: (a) => a.time === 'short', en: 'You have 20–30 minutes a day — an article can be written in small chunks.', zh: '你每天有 20–30 分钟——文章正好可以拆开写。' },
  { track: 'wechat', when: (a) => a.tools === 'writing', en: 'You said you can write — that is the only tool this lane really needs.', zh: '你说你能写——这条路真正需要的工具就这一样。' },
  { track: 'wechat', when: (a) => a.format === 'article', en: 'You want to write longer articles first.', zh: '你想先写长篇图文。' },
  { track: 'wechat', when: (a) => a.face === 'none', en: 'No camera or voice needed — the words carry it.', zh: '不用出镜也不用出声——靠文字就行。' },
  { track: 'wechat', when: (a) => a.goal === 'trust', en: 'You want readers who trust what you write.', zh: '你想要的是信任你文字的读者。' },
  // AI comic shorts
  { track: 'comic', when: (a) => a.face === 'none' || a.face === 'voice', en: 'No need to be on camera — AI visuals carry the story.', zh: '不用出镜——画面交给 AI 视觉。' },
  { track: 'comic', when: (a) => a.tools === 'ai', en: 'You already have AI image or video tools.', zh: '你手里已经有 AI 出图或出视频的工具。' },
  { track: 'comic', when: (a) => a.format === 'comic', en: 'You want to tell a short story with AI visuals.', zh: '你想用 AI 画面讲一个短故事。' },
  { track: 'comic', when: (a) => a.time === 'long', en: 'You have two hours or more — room to lock a character and finish an episode.', zh: '你有两小时以上——够锁定一个角色、做完一集。' },
  // Virtual persona picks
  { track: 'persona', when: (a) => a.goal === 'affiliate', en: 'You want your first posts to lead to product recommendations.', zh: '你想让第一批内容指向好物推荐。' },
  { track: 'persona', when: (a) => a.tools === 'ai', en: 'You have AI tools — enough to keep one persona consistent.', zh: '你有 AI 工具——足够维持一个人设的一致性。' },
  { track: 'persona', when: (a) => a.format === 'short', en: 'You picked short video first.', zh: '你选了先做短视频。' },
  // Local business promo
  { track: 'local', when: (a) => a.format === 'promo', en: 'You picked promoting your own shop or service first.', zh: '你选了先给自己的店或服务做推广。' },
  { track: 'local', when: (a) => a.goal === 'customers', en: 'You want more customers walking into your local shop.', zh: '你想给本地小店带来到店的客人。' },
  { track: 'local', when: (a) => a.tools === 'phone', en: 'Your phone is enough for a store walk-through — nothing else to buy.', zh: '一部手机就够拍一条探店视频——不用再买别的。' },
]

export const GENERIC_REASON: Record<TrackId, Record<Locale, string>> = {
  editing: {
    en: 'One small editing move per video is something you can finish in a day.',
    zh: '一条视频只讲一个小技巧，一天就能做完一条。',
  },
  wechat: {
    en: 'Longer posts earn trust one useful read at a time.',
    zh: '一篇有用的长文，攒一点信任。',
  },
  comic: {
    en: 'A series grows one small episode at a time.',
    zh: '系列剧是一集一集长出来的。',
  },
  persona: {
    en: 'A virtual persona turns a product list into one consistent voice.',
    zh: '虚拟人设能把一张好物清单变成一个有固定口吻的账号。',
  },
  local: {
    en: 'A 30–60 second store walk-through gives neighbours one clear reason to visit today.',
    zh: '30–60 秒的探店视频，给附近的人一个今天到店的理由。',
  },
}

export function scoreAnswers(answers: Answers): Record<TrackId, number> {
  const scores: Record<TrackId, number> = { editing: 0, wechat: 0, comic: 0, persona: 0, local: 0 }
  for (const question of QUESTIONS) {
    const value = answers[question.id]
    const option = question.options.find((o) => o.value === value)
    if (!option) continue
    for (const track of TRACK_ORDER) {
      scores[track] += option.weights[track] ?? 0
    }
  }
  return scores
}

export interface Recommendation {
  primary: TrackId
  backup: TrackId
  scores: Record<TrackId, number>
  reasons: string[]
}

export function recommend(answers: Answers, locale: Locale): Recommendation {
  const scores = scoreAnswers(answers)
  const ranked = [...TRACK_ORDER].sort((a, b) => scores[b] - scores[a] || TRACK_ORDER.indexOf(a) - TRACK_ORDER.indexOf(b))
  const primary = ranked[0]
  const backup = ranked[1]
  const matched = REASONS.filter((r) => r.track === primary && r.when(answers)).map((r) => r[locale])
  const reasons = matched.slice(0, 3)
  if (reasons.length < 2) reasons.push(GENERIC_REASON[primary][locale])
  return { primary, backup, scores, reasons }
}

export function defaultAnswers(): Answers {
  return {
    time: 'medium',
    face: 'voice',
    tools: 'editor',
    format: 'unsure',
    goal: 'unsure',
    streak: 'yes',
    refs: 'notyet',
  }
}
