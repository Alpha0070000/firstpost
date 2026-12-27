// GENERATED FILE — do not edit by hand.
// Source: content/playbooks.json via scripts/generate-playbook-seed.mjs
// This is the built-in fallback copy of the playbook library; the live copy is served
// from the AWS Amplify backend table public.playbooks (seeded by the matching migration).
import type { PlaybookCard } from '../engine/playbooks'

export const BUNDLED_PLAYBOOKS: PlaybookCard[] = [
  {
    "id": "comic-en-v1",
    "trackId": "comic",
    "locale": "en",
    "industry": null,
    "version": 1,
    "title": "The 5-beat micro story",
    "summary": "A 45–90 second illustrated episode with one turn in the last shot.",
    "platform": [
      "Douyin",
      "WeChat Channels"
    ],
    "whenToUse": "You have AI image tools and want a repeatable series.",
    "steps": [
      "Lock a character card: name, three traits, one reference image, two colors.",
      "Write five lines — hook, problem, point, turn, close — one line per shot.",
      "Generate one image per line with the same style phrase; redo only drifted frames."
    ],
    "tip": "Label AI-generated content; keep characters original."
  },
  {
    "id": "comic-zh-v1",
    "trackId": "comic",
    "locale": "zh",
    "industry": null,
    "version": 1,
    "title": "五拍微故事",
    "summary": "45–90 秒的插画短集，最后一镜给出转折。",
    "platform": [
      "抖音",
      "视频号"
    ],
    "whenToUse": "你有 AI 出图工具，想做能持续更新的系列。",
    "steps": [
      "锁定角色卡：名字、三个特征、一张参考图、两种主色。",
      "写五句台词：钩子、问题、要点、转折、收束——一句一镜。",
      "每句生成一张图，带同一句画风提示词；只重做走样的那几张。"
    ],
    "tip": "标注 AI 生成内容；角色保持原创。"
  },
  {
    "id": "editing-en-v1",
    "trackId": "editing",
    "locale": "en",
    "industry": null,
    "version": 1,
    "title": "The 60-second editing fix",
    "summary": "One screen-recorded tip with a before/after and the exact three taps.",
    "platform": [
      "Douyin",
      "Xiaohongshu",
      "YouTube Shorts"
    ],
    "whenToUse": "You have an editing app and can show the fix on screen in under a minute.",
    "steps": [
      "Open on the problem: show the 'before' clip for 3 seconds.",
      "Do the fix on screen in two or three taps; zoom in on the setting.",
      "Show the same moment after the fix, then ask which step they would miss."
    ],
    "tip": "Keep the hook under 3 seconds; one tip per video."
  },
  {
    "id": "editing-zh-v1",
    "trackId": "editing",
    "locale": "zh",
    "industry": null,
    "version": 1,
    "title": "60 秒剪辑小技巧",
    "summary": "一个屏幕演示的小技巧：前后对比，加上精确三步。",
    "platform": [
      "抖音",
      "小红书",
      "YouTube Shorts"
    ],
    "whenToUse": "你手里有剪辑软件，能在 60 秒内把修改演示清楚。",
    "steps": [
      "用 3 秒「改之前」的画面开场。",
      "在屏幕上用两三下完成修改，放大关键设置。",
      "再放一遍「改之后」的同一切点，问大家会卡在哪一步。"
    ],
    "tip": "钩子控制在 3 秒内；一条只讲一个技巧。"
  },
  {
    "id": "local-beauty-en-v1",
    "trackId": "local",
    "locale": "en",
    "industry": "beauty",
    "version": 1,
    "title": "The 30-second chair result",
    "summary": "One service, shown from chair to mirror, with honest aftercare.",
    "platform": [
      "Douyin",
      "Xiaohongshu"
    ],
    "whenToUse": "You run a salon, barber or nail studio and want first-time bookings.",
    "steps": [
      "Open on the finished look, then cut back to the chair and the first step.",
      "Show three real details: what happens, how long it takes, what it costs.",
      "Close with the booking method and one honest caveat about aftercare or who it suits."
    ],
    "tip": "Use real client results with permission; label paid promotions."
  },
  {
    "id": "local-beauty-zh-v1",
    "trackId": "local",
    "locale": "zh",
    "industry": "beauty",
    "version": 1,
    "title": "30 秒镜前效果",
    "summary": "一项到店服务，从落座到镜前，再说一句诚实的注意事项。",
    "platform": [
      "抖音",
      "小红书"
    ],
    "whenToUse": "你经营美发、美甲或美容门店，想接到第一次上门的客人。",
    "steps": [
      "先给做完后的效果，再切回落座和第一步。",
      "讲清三个真实细节：做什么、要多久、多少钱。",
      "结尾说预约方式和一句诚实提醒（比如护理注意或适合谁）。"
    ],
    "tip": "真人效果要征得同意；付费推广要标注。"
  },
  {
    "id": "local-repair-en-v1",
    "trackId": "local",
    "locale": "en",
    "industry": "repair",
    "version": 1,
    "title": "The 20-second fix check",
    "summary": "A repair shop explains one common problem and what the real fix costs.",
    "platform": [
      "Douyin",
      "WeChat Channels"
    ],
    "whenToUse": "You run a repair or maintenance service and want in-store visits.",
    "steps": [
      "Open with the symptom everybody recognises — the noise, the leak, the error.",
      "Name the usual cause and what you check first; show the part on camera.",
      "Close with a price range from your own price list and the booking channel."
    ],
    "tip": "Price and efficacy wording goes through the copy check; no guarantees."
  },
  {
    "id": "local-repair-zh-v1",
    "trackId": "local",
    "locale": "zh",
    "industry": "repair",
    "version": 1,
    "title": "20 秒故障速查",
    "summary": "维修店讲清一个常见故障，以及真实的维修价格区间。",
    "platform": [
      "抖音",
      "视频号"
    ],
    "whenToUse": "你经营维修或保养服务，想带来附近的上门客人。",
    "steps": [
      "用大家都认得的症状开场（异响、漏水、报错）。",
      "说出常见原因和你先检查什么——把零件拍出来。",
      "结尾给出来自你自己价目表的价格区间和预约方式。"
    ],
    "tip": "价格和功效措辞要过文案自检；不做「保证修好」。"
  },
  {
    "id": "local-restaurant-en-v1",
    "trackId": "local",
    "locale": "en",
    "industry": "restaurant",
    "version": 1,
    "title": "The signature-dish walk-through",
    "summary": "A 30–60 second store walk-through that ends with one clear reason to visit.",
    "platform": [
      "Douyin",
      "WeChat Channels",
      "Xiaohongshu"
    ],
    "whenToUse": "You run a restaurant, café or food stall and want local walk-ins.",
    "steps": [
      "Open on the storefront sign, then cut to the signature dish being made or served.",
      "Say the price and the offer on screen exactly as listed — no invented deals.",
      "Close with the neighborhood, opening hours and how to find or order from you."
    ],
    "tip": "No promises about queues or sales — show what is on today's menu."
  },
  {
    "id": "local-restaurant-zh-v1",
    "trackId": "local",
    "locale": "zh",
    "industry": "restaurant",
    "version": 1,
    "title": "招牌产品探店",
    "summary": "30–60 秒的探店视频，结尾给出一个今天到店的理由。",
    "platform": [
      "抖音",
      "视频号",
      "小红书"
    ],
    "whenToUse": "你经营餐馆、咖啡店或小吃摊，想带来附近的到店客人。",
    "steps": [
      "门头招牌开场，再切到招牌产品制作或上桌的镜头。",
      "把价格和团购活动照实打在屏幕上——不编优惠。",
      "结尾说清街区、营业时间和怎么找到你或下单。"
    ],
    "tip": "不承诺排队或销量——只讲今天菜单上真实有的东西。"
  },
  {
    "id": "local-retail-en-v1",
    "trackId": "local",
    "locale": "en",
    "industry": "retail",
    "version": 1,
    "title": "One shelf, one story",
    "summary": "A single product on your shelf, told through the person who would use it.",
    "platform": [
      "Douyin",
      "Xiaohongshu"
    ],
    "whenToUse": "You run a small shop and want foot traffic for a specific item.",
    "steps": [
      "Open on the product in use in a real daily scene.",
      "Show two concrete facts from the label or box.",
      "Close with the price, which shelf it is on, and why it is here this week."
    ],
    "tip": "Do not invent discounts; if something is limited, say the real quantity."
  },
  {
    "id": "local-retail-zh-v1",
    "trackId": "local",
    "locale": "zh",
    "industry": "retail",
    "version": 1,
    "title": "一个货架，一个故事",
    "summary": "货架上的一件商品，通过真正会用它的那个人来讲。",
    "platform": [
      "抖音",
      "小红书"
    ],
    "whenToUse": "你经营小零售店，想让某一款商品被附近的人看见。",
    "steps": [
      "从真实生活场景里正在使用的画面开场。",
      "给两条来自标签或包装盒的具体事实。",
      "结尾说价格、在哪个货架能找到，以及这周为什么值得来。"
    ],
    "tip": "不要编折扣；限量就写真实数量。"
  },
  {
    "id": "persona-en-v1",
    "trackId": "persona",
    "locale": "en",
    "industry": null,
    "version": 1,
    "title": "The honest-drawback pick",
    "summary": "A virtual presenter recommends one product you actually use — drawback included.",
    "platform": [
      "Douyin",
      "WeChat Channels"
    ],
    "whenToUse": "You want repeatable product picks with a consistent AI persona.",
    "steps": [
      "State the everyday annoyance in one sentence.",
      "Give two facts copied from the product page.",
      "Name one honest drawback, then close with who it is not for."
    ],
    "tip": "Say the presenter is AI in the video, the caption and the bio."
  },
  {
    "id": "persona-zh-v1",
    "trackId": "persona",
    "locale": "zh",
    "industry": null,
    "version": 1,
    "title": "诚实缺点推荐",
    "summary": "虚拟出镜者推荐一件你真实在用的商品——连缺点一起说。",
    "platform": [
      "抖音",
      "视频号"
    ],
    "whenToUse": "你想用固定的 AI 人设，持续做有依据的商品推荐。",
    "steps": [
      "一句话说出那个日常小麻烦。",
      "两条来自商品页的事实。",
      "说一个诚实的缺点，再讲清楚它不适合谁。"
    ],
    "tip": "在视频、文案和简介里写明出镜的是 AI。"
  },
  {
    "id": "wechat-en-v1",
    "trackId": "wechat",
    "locale": "en",
    "industry": null,
    "version": 1,
    "title": "The one-page checklist article",
    "summary": "A trustworthy how-to built from your own first-hand experience.",
    "platform": [
      "WeChat Official Account"
    ],
    "whenToUse": "You can write in chunks and want readers who trust your words.",
    "steps": [
      "Open with the exact moment your reader would recognise.",
      "Give three concrete parts, each with one real example.",
      "Name one thing you got wrong, then close with one action for today."
    ],
    "tip": "One article, one takeaway; put it in the opening words."
  },
  {
    "id": "wechat-zh-v1",
    "trackId": "wechat",
    "locale": "zh",
    "industry": null,
    "version": 1,
    "title": "一页纸清单文章",
    "summary": "用你自己的第一手经历，写一篇让人愿意照做的清单。",
    "platform": [
      "微信公众号"
    ],
    "whenToUse": "你能分几次写，想攒下信任你文字的读者。",
    "steps": [
      "用一个读者一眼认出的场景开头。",
      "三个具体部分，每部分配一个真实例子。",
      "说一件你搞错的事，最后留今天就能做的一件事。"
    ],
    "tip": "一篇文章只给一个收获，并且写进开头。"
  }
]
