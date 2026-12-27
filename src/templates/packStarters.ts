import type { Locale, Role, TrackId } from '../engine/types'

export interface StarterLine {
  role: Role
  text: string
  shotSize?: string
  visual?: string
  subtitle?: string
  heading?: string
}

export interface PackStarter {
  defaultTopic: string
  topic: { title: string; who: string; why: string; angle: string }
  backups: { title: string; angle: string }[]
  titles: [string, string, string]
  lines: StarterLine[]
  cover: { main: string; sub: string; corner: string }
}

export const STARTERS: Record<TrackId, Record<Locale, PackStarter>> = {
  editing: {
    en: {
      defaultTopic: 'your first editing tip',
      topic: {
        title: 'The one fix for {topic}',
        who: 'People who just started making short videos',
        why: 'Most tutorials start with tools; this one starts with the first decision.',
        angle: 'Before/after in 30 seconds, then the exact steps.',
      },
      backups: [
        { title: '{topic}: the 60-second version', angle: 'One tip, one screen recording, no detours.' },
        { title: 'The mistake I made first with {topic}', angle: 'A short story from my own first edit, then the fix.' },
      ],
      titles: [
        '{topic}: the 60-second fix',
        "Most beginners get {topic} wrong — here's what I'd fix first",
        "I wish I'd known this about {topic} before my first video",
      ],
      lines: [
        { role: 'hook', text: 'Stuck on {topic}? Watch this one fix.', shotSize: 'Close-up', visual: 'Talking head, lean in; captions on', subtitle: 'Watch this' },
        { role: 'problem', text: "Most beginners think {topic} is about adding more. It isn't — it's one small move.", shotSize: 'Screen recording', visual: "Show the 'before' state on screen", subtitle: 'the before' },
        { role: 'point', text: '[Step 1 — the smallest action that fixes it. Say it in one sentence.]', shotSize: 'Screen recording', visual: 'Show step 1 on screen', subtitle: 'step 1' },
        { role: 'point', text: '[Step 2 — show where to look; one sentence.]', shotSize: 'Screen recording', visual: 'Show step 2; zoom on the detail', subtitle: 'step 2' },
        { role: 'turn', text: '[The part nobody tells you: why Step 1 works. One sentence.]', shotSize: 'Medium', visual: 'Back to the speaker, half-smile', subtitle: 'why it works' },
        { role: 'close', text: 'Try this on your next cut, then tell me which step stopped you.', shotSize: 'Close-up', visual: 'Point at camera; end card with the next topic', subtitle: 'which step?' },
      ],
      cover: { main: '{short}', sub: 'A 60-second fix for beginners', corner: 'EP. 01' },
    },
    zh: {
      defaultTopic: '你的第一个剪辑技巧',
      topic: {
        title: '关于{topic}，新手最容易忽略的一个动作',
        who: '刚开始做短视频的人',
        why: '大多数教程一上来讲工具；这条先讲第一个决定。',
        angle: '30 秒前后对比，再给精确步骤。',
      },
      backups: [
        { title: '{topic}：60 秒版本', angle: '一个技巧，一段录屏，不绕弯。' },
        { title: '我第一次做{topic}时踩的坑', angle: '从自己第一次剪辑的经历讲起，再给改法。' },
      ],
      titles: ['{topic}：60 秒讲清的一个动作', '很多人做{topic}都用错了方法，我会先改这一点', '做{topic}之前，我希望有人早告诉我的事'],
      lines: [
        { role: 'hook', text: '卡在{topic}？看这一个动作。', shotSize: '特写', visual: '口播，身体前倾，字幕上屏', subtitle: '看这里' },
        { role: 'problem', text: '很多新手以为{topic}靠的是做更多，其实只差一个小动作。', shotSize: '录屏', visual: '屏幕上展示「改之前」的样子', subtitle: '改之前' },
        { role: 'point', text: '【第 1 步：写出最小的那个动作，一句话说清。】', shotSize: '录屏', visual: '演示第 1 步', subtitle: '第 1 步' },
        { role: 'point', text: '【第 2 步：演示并告诉大家看哪里，一句话。】', shotSize: '录屏', visual: '演示第 2 步，放大细节', subtitle: '第 2 步' },
        { role: 'turn', text: '【别人不告诉你的：第 1 步为什么有效，一句话。】', shotSize: '中景', visual: '切回口播，笑一下', subtitle: '为什么有效' },
        { role: 'close', text: '下一条剪的时候试一次，然后告诉我卡在哪一步。', shotSize: '特写', visual: '指镜头；片尾卡写下一个选题', subtitle: '卡在哪一步' },
      ],
      cover: { main: '{short}', sub: '新手 60 秒能学会的改法', corner: '第 01 条' },
    },
  },
  wechat: {
    en: {
      defaultTopic: 'something you learned the hard way',
      topic: {
        title: "What I wish I'd known earlier about {topic}",
        who: 'A reader in exactly the spot you were a year ago',
        why: 'They are searching for this now, and most posts answer with advice instead of a real story.',
        angle: 'One lesson, told through one concrete moment, ending in one thing to do today.',
      },
      backups: [
        { title: '{topic}: the short version for busy readers', angle: 'A three-part list with one honest mistake at the end.' },
        { title: 'The day {topic} went wrong (and what fixed it)', angle: 'Start in the middle of the scene; the fix is the turn.' },
      ],
      titles: [
        "{topic}: what I'd do differently from day one",
        "I got {topic} wrong for a year — here's the short version",
        'Before you touch {topic}, read this one page',
      ],
      lines: [
        { role: 'hook', heading: 'Opening: the scene', text: 'Start with the exact moment your reader would recognize: [where you were, what went wrong, how it felt].' },
        { role: 'context', heading: 'Why this matters now', text: '[One paragraph on why the reader should care this week — not someday.]' },
        { role: 'point', heading: '1. [First part]', text: '[2–3 notes in your own words. One idea per part.]' },
        { role: 'point', heading: '2. [Second part]', text: '[…]' },
        { role: 'point', heading: '3. [Third part]', text: '[…]' },
        { role: 'turn', heading: 'The part I got wrong', text: '[One honest detour or mistake that makes the piece human.]' },
        { role: 'close', heading: 'One thing to do today', text: '[A single small action the reader can finish today — one sentence.]' },
      ],
      cover: { main: '{short}', sub: 'One useful thing you can do this week', corner: '01 · article' },
    },
    zh: {
      defaultTopic: '一个你踩过坑才学会的道理',
      topic: {
        title: '关于{topic}，我希望早点知道的事',
        who: '一年前的你：正卡在同一个地方',
        why: '他们现在正在搜这个问题，而大多数文章给的是道理，不是一个真实的故事。',
        angle: '一个具体的瞬间 + 一条经验 + 今天就做的一件事。',
      },
      backups: [
        { title: '{topic}：写给没时间的读者', angle: '三个部分的清单，结尾附一个真实的坑。' },
        { title: '{topic}出岔子的那天（后来怎么补的）', angle: '从场景中间开场，怎么补救就是转折。' },
      ],
      titles: ['{topic}：如果重来一次我会先做的事', '这件事我做错了一年，今天用一篇短文章讲清', '在你碰{topic}之前，先看这一页'],
      lines: [
        { role: 'hook', heading: '开头：那个瞬间', text: '用读者一眼能认出的场景开头：【你当时在哪、出了什么岔子、心里什么感受】。' },
        { role: 'context', heading: '为什么是现在', text: '【一段话：为什么读者这周就该在意，而不是以后再说。】' },
        { role: 'point', heading: '1. 【第一部分】', text: '【用自己的话写 2–3 条要点。每个部分只讲一件事。】' },
        { role: 'point', heading: '2. 【第二部分】', text: '【……】' },
        { role: 'point', heading: '3. 【第三部分】', text: '【……】' },
        { role: 'turn', heading: '我搞错的地方', text: '【一个诚实的弯路或错误，让文章像一个真人写的。】' },
        { role: 'close', heading: '今天就做一件事', text: '【读者今天就能做完的一个小动作——一句话。】' },
      ],
      cover: { main: '{short}', sub: '这周就能用上的一件事', corner: '第 01 篇' },
    },
  },
  comic: {
    en: {
      defaultTopic: 'a small strange moment from an ordinary job',
      topic: {
        title: 'Episode 1: {topic}',
        who: 'People who like tiny, slightly weird stories',
        why: 'One idea, five shots, one reveal in the last line — finishable in a day.',
        angle: 'One odd fact, revealed in the final shot.',
      },
      backups: [
        { title: 'Episode 2: the thing that happened next', angle: 'A second small mystery with the same character.' },
        { title: 'Episode 3: what the character found', angle: 'A quieter episode that explains one habit.' },
      ],
      titles: ['The strange thing that happened at [time] (Ep. 01)', 'Episode 1: {topic}', 'Nobody noticed it — until [character] did'],
      lines: [
        { role: 'hook', text: 'It started at [time] — [one strange thing].', shotSize: 'Wide', visual: 'Establishing shot, a clock in frame', subtitle: '3 a.m.' },
        { role: 'problem', text: '[Character] had seen it every day, and it never did that before.', shotSize: 'Medium', visual: 'Character looking at the thing', subtitle: 'every day' },
        { role: 'point', text: '[The one small reason it happened. One sentence.]', shotSize: 'Close-up', visual: 'The detail that explains it', subtitle: 'the reason' },
        { role: 'turn', text: '[The twist: what it really was. Short sentence.]', shotSize: 'Close-up', visual: 'Reveal shot', subtitle: 'the twist' },
        { role: 'close', text: "Episode 2: [next title]. Follow so you don't miss it.", shotSize: 'Wide', visual: 'End card with the episode 2 title', subtitle: 'Ep. 2' },
      ],
      cover: { main: '{short}', sub: 'A tiny story in 5 shots', corner: 'EP. 01 · AI comic' },
    },
    zh: {
      defaultTopic: '普通工作里发生的小怪事',
      topic: {
        title: '第 1 集：{topic}',
        who: '喜欢一点点怪故事的普通观众',
        why: '一个点子、五个镜头、最后一句揭晓——一天就能做完。',
        angle: '一个奇怪的事实，留到最后一镜揭晓。',
      },
      backups: [
        { title: '第 2 集：接下来发生的事', angle: '同一个角色的第二个小谜团。' },
        { title: '第 3 集：角色发现了什么', angle: '节奏更安静的一集，解释他的一个习惯。' },
      ],
      titles: ['【时间】发生的那件怪事（第 1 集）', '第 1 集：{topic}', '谁都没注意到——直到【角色】发现'],
      lines: [
        { role: 'hook', text: '故事从【时间】开始——【一件怪事】。', shotSize: '远景', visual: '交代环境的全景，画面里有钟', subtitle: '凌晨三点' },
        { role: 'problem', text: '【角色】天天见到它，它以前从来不这样。', shotSize: '中景', visual: '角色盯着那件东西', subtitle: '每天' },
        { role: 'point', text: '【它会出现的一个小原因。一句话。】', shotSize: '特写', visual: '能解释原因的那个细节', subtitle: '原因' },
        { role: 'turn', text: '【转折：它到底是什么。短句。】', shotSize: '特写', visual: '揭晓镜头', subtitle: '原来如此' },
        { role: 'close', text: '第 2 集：【下一个标题】。关注，下集见。', shotSize: '远景', visual: '片尾卡写第 2 集标题', subtitle: '第 2 集' },
      ],
      cover: { main: '{short}', sub: '五个镜头的小故事', corner: '第 01 集 · AI 漫剧' },
    },
  },
  persona: {
    en: {
      defaultTopic: 'gadget',
      topic: {
        title: 'The {topic} that actually earned a spot on my desk',
        who: 'People with a small space and a small budget',
        why: 'A real everyday annoyance, one sourced fact, and one honest drawback.',
        angle: 'Show the before/after in 30 seconds, then the drawback nobody mentions.',
      },
      backups: [
        { title: "The {topic} I didn't expect to keep", angle: 'Start with the doubt, end with why it stayed.' },
        { title: 'One honest drawback of this {topic}', angle: 'Lead with the drawback — earns trust faster.' },
      ],
      titles: ["I'm an AI presenter and I actually kept this {topic}", 'This {topic} fixed my smallest daily annoyance', 'One honest drawback of this {topic}'],
      lines: [
        { role: 'hook', text: "I'm [persona name], an AI presenter. This [product] replaced my old routine.", shotSize: 'Close-up', visual: 'Persona at desk, product in hand', subtitle: 'AI presenter' },
        { role: 'problem', text: '[The everyday annoyance it solves — one sentence.]', shotSize: 'Medium', visual: 'Show the annoyance in 2 seconds', subtitle: 'before' },
        { role: 'point', text: '[Fact 1, copied from the product page.]', shotSize: 'Close-up', visual: 'Product detail shot', subtitle: 'fact 1' },
        { role: 'point', text: '[Fact 2, copied from the product page.]', shotSize: 'Close-up', visual: 'Second product detail', subtitle: 'fact 2' },
        { role: 'turn', text: "One honest drawback: [the thing the product page doesn't say out loud].", shotSize: 'Medium', visual: 'Persona holds up the product, points at the drawback', subtitle: 'drawback' },
        { role: 'close', text: 'I only show things I actually use. Next: [next product].', shotSize: 'Close-up', visual: 'End card: next pick', subtitle: 'next' },
      ],
      cover: { main: '{short}', sub: "An AI presenter's honest pick", corner: 'AI presenter · EP. 01' },
    },
    zh: {
      defaultTopic: '一件小东西',
      topic: {
        title: '让我不再抱怨{topic}的那一件东西',
        who: '空间小、预算也有限的人',
        why: '一个真实的日常麻烦、一条有出处的事实、一个诚实的缺点。',
        angle: '30 秒前后对比，再说没人提的那个缺点。',
      },
      backups: [
        { title: '没想到会留下来的{topic}', angle: '从怀疑开始，以为什么留下结束。' },
        { title: '这个{topic}的一个诚实缺点', angle: '先用缺点开场，更快建立信任。' },
      ],
      titles: ['我是 AI 出镜，但这个{topic}我确实留下了', '这个{topic}治好了我每天最小的那个麻烦', '这个{topic}的一个诚实缺点'],
      lines: [
        { role: 'hook', text: '我是【人设名】，一个 AI 出镜的推荐者。这件【商品】换掉了我原来的习惯。', shotSize: '特写', visual: '人设在桌前，手持商品', subtitle: 'AI 出镜' },
        { role: 'problem', text: '【它解决的日常麻烦——一句话。】', shotSize: '中景', visual: '用两秒展示那个麻烦', subtitle: '之前' },
        { role: 'point', text: '【事实 1，照商品页抄。】', shotSize: '特写', visual: '商品细节镜头', subtitle: '事实 1' },
        { role: 'point', text: '【事实 2，照商品页抄。】', shotSize: '特写', visual: '第二个商品细节', subtitle: '事实 2' },
        { role: 'turn', text: '一个诚实的缺点：【商品页不会大声说的那一点】。', shotSize: '中景', visual: '人设举起商品，指向缺点', subtitle: '缺点' },
        { role: 'close', text: '我只讲自己真实在用的东西。下一条：【下一件】。', shotSize: '特写', visual: '片尾卡：下一个选品', subtitle: '下一条' },
      ],
      cover: { main: '{short}', sub: 'AI 出镜的诚实推荐', corner: 'AI 出镜 · 第 01 条' },
    },
  },
  local: {
    en: {
      defaultTopic: 'a signature dish or service',
      topic: {
        title: 'The {topic} neighbours keep asking about',
        who: 'People who live or work within a 15-minute walk of the shop',
        why: 'A clear look at one item, its real price and how to find the shop.',
        angle: 'Storefront sign → the item in the making → price on screen → how to get here.',
      },
      backups: [
        { title: 'What is new at the shop this week: {topic}', angle: 'One new or seasonal item, told in 20 seconds.' },
        { title: 'Behind the counter: how {topic} is made', angle: 'Three shots of the process, then the price and address.' },
      ],
      titles: ['This week at [shop name]: {topic}', 'A 30-second look at {topic} — and what it really costs', 'Why neighbours walk in for {topic} (price on screen)'],
      lines: [
        { role: 'hook', text: 'This [shop type] in [neighborhood] is known for one thing: {topic}.', shotSize: 'Wide', visual: 'Storefront sign and shop name clearly in frame', subtitle: '[shop name]' },
        { role: 'problem', text: 'Most people walk past because they cannot tell what is good here — so here is the one thing to order.', shotSize: 'Close-up', visual: 'The {topic} being made or sitting on the counter', subtitle: 'one thing to order' },
        { role: 'point', text: '[What it is, what is in it, how long it takes — one real sentence from your menu.]', shotSize: 'Medium', visual: 'Hands making, plating or handing it over', subtitle: 'made here' },
        { role: 'point', text: "It costs [real price] — and today's offer is [only if live: delete this half otherwise].", shotSize: 'Close-up', visual: 'Price card on screen next to the item; group-buy badge only if live', subtitle: '[price]' },
        { role: 'turn', text: 'We are at [street or landmark], open [hours]. Look for [landmark]; the door is right next to it.', shotSize: 'Wide', visual: 'Walk from the landmark to the door, or a map pin on screen', subtitle: 'how to find us' },
        { role: 'close', text: 'Come by today — and tell us what to show next.', shotSize: 'Close-up', visual: 'Staff wave or the item on the counter; end card with the address', subtitle: 'see you today' },
      ],
      cover: { main: '{short}', sub: 'Storefront, item and price in 30 seconds', corner: 'Today at the shop' },
    },
    zh: {
      defaultTopic: '一道招牌产品或服务',
      topic: {
        title: '邻居们常问的{topic}',
        who: '住在店里步行 15 分钟以内的人',
        why: '看清一样东西、真实的价格，以及怎么找到这家店。',
        angle: '门头招牌 → 产品制作 → 价格上屏 → 怎么来。',
      },
      backups: [
        { title: '店里这周有什么新的：{topic}', angle: '一个新或当季的东西，20 秒讲完。' },
        { title: '后厨或柜台后面：{topic}是怎么做出来的', angle: '三个过程镜头，再给价格和地址。' },
      ],
      titles: ['这周店里有什么：{topic}', '30 秒看看{topic}——以及它真实的价格', '邻居愿意进店的那一样：{topic}（价格上屏）'],
      lines: [
        { role: 'hook', text: '这家 [街区] 的 [店型]，最有名的就是 {topic}。', shotSize: '远景', visual: '门头招牌和店名完整入镜', subtitle: '【店名】' },
        { role: 'problem', text: '路过的人常常看不出这家店好在哪——所以今天只说一样最该点的。', shotSize: '特写', visual: '{topic} 正在制作或刚上桌的样子', subtitle: '只讲一样' },
        { role: 'point', text: '【这是什么、里面有什么、要等多久——从你的菜单里抄一句真话。】', shotSize: '中景', visual: '制作、装盘或递到手里的过程', subtitle: '店里现做' },
        { role: 'point', text: '价格是【真实价格】——今天的活动只有【真的在线才写，否则删掉这半句】。', shotSize: '特写', visual: '价格卡打在画面上，旁边是产品；团购角标只在活动真实在线时出现', subtitle: '【价格】' },
        { role: 'turn', text: '店在【街道或地标】附近，营业时间【几点到几点】。看到【地标】就往旁边走。', shotSize: '远景', visual: '从地标走到门口，或屏幕上的地图定位', subtitle: '怎么找到我们' },
        { role: 'close', text: '今天顺路过来看看——下一条想让我们拍什么，留言告诉我。', shotSize: '特写', visual: '店员挥手或柜台上的产品；片尾卡写地址', subtitle: '今天见' },
      ],
      cover: { main: '{short}', sub: '门头、产品和价格，30 秒看完', corner: '今天就到店' },
    },
  },
}
