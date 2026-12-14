import type { Locale } from "@/i18n/config";

type Copy = Record<Locale, string>;
const s = (en: string, zh: string): Copy => ({ en, zh });

export const about = {
  title: s("Crafted by System, Perfected by Hand", "体系完成结构，手工完成声音"),
  lead: s(
    "Factory ownership. Cooperative manufacturing. Long-term supply partnerships built on consistency and trust.",
    "自有工厂。协作制造。建立在一致性与信任上的长期供应合作。",
  ),
  primary: s("Start Partnership", "开始合作"),
  secondary: s("View Capabilities", "查看能力"),
  storyTitle: s("Who We Are", "我们是谁"),
  storyKicker: s("A professional partner supply platform", "面向专业伙伴的供应平台"),
  story: [
    s(
      "Handpan Soundworks is a manufacturing and supply platform for European handpan studios, healing centers, teachers, artists, and OEM partners. We own our factory and keep a network of carefully selected cooperative makers.",
      "Handpan Soundworks 是面向欧洲手碟工作室、疗愈中心、教师、艺术家与 OEM 伙伴的制造和供应平台。我们拥有自己的工厂，并维持一组经过仔细挑选的协作制作者。",
    ),
    s(
      "The work is not to compete with retail. It is to answer the problems professional partners actually have: inconsistent sound, too few scales, unstable supply, and unclear after-sales. Selection, several product levels, and a supply line you can plan around are the offer.",
      "这份工作不是去跟零售竞争，而是回应专业伙伴真正遇到的问题：音色不一致、音阶太少、供应不稳、售后不清。我们提供的是筛选、多个产品层级，以及一条可以规划的供应线。",
    ),
    s(
      "Partnerships, not one-off transactions. Every instrument is made or selected through tuning checks and a written quality path. The aim is to be the supply base a studio can keep for years.",
      "合作，而不是一次性交易。每一只乐器都经过调音核对与书面质量路径，无论是自制还是筛选。目标是成为工作室可以依靠多年的供应基础。",
    ),
  ],
  diffTitle: s("What Makes Us Different", "我们的不同"),
  diffLead: s("Why professional partners stay.", "专业伙伴留下来的原因。"),
  points: [
    {
      title: s("Stable Sound Quality", "稳定音质"),
      body: s(
        "Every handpan is tuning-checked before it ships. Batch-to-batch consistency is the point of the selection system.",
        "每只手碟在发出前都会核对调音。批次之间的一致性，就是这套筛选体系存在的原因。",
      ),
    },
    {
      title: s("Multi-Level Range", "多层次产品"),
      body: s(
        "Beginner instruments, extended 12–22 note models, and full custom OEM. One partner can cover more than one customer.",
        "入门乐器、12–22 音加长型号，以及完整的 OEM 定制。一个伙伴可以服务不止一种客户。",
      ),
    },
    {
      title: s("Factory Ownership", "自有工厂"),
      body: s(
        "Direct manufacturing plus trusted cooperative capacity. That combination is how timelines and standards stay in our hands.",
        "直接制造，加上可信的协作产能。时间和标准因此能留在我们手里。",
      ),
    },
    {
      title: s("Long-Term Support", "长期支持"),
      body: s(
        "After-sales, warranty, and a person who answers. The relationship is meant to outlast the first invoice.",
        "售后、保修，以及一个会回复的人。这段关系应该比第一张发票更长久。",
      ),
    },
  ],
  processTitle: s("Our Manufacturing Process", "制造流程"),
  processLead: s(
    "A system-led path so every instrument meets the same bar.",
    "以体系推进，让每一只乐器达到同一标准。",
  ),
  steps: [
    {
      title: s("Manufacturing & Forming", "制造与成型"),
      body: s(
        "Shaping and the first hammering happen in our factory or a partner facility, against written material and size standards.",
        "成型与初次锤打在我们的工厂或合作工坊进行，对照书面的材料与尺寸标准。",
      ),
    },
    {
      title: s("Partner Integration", "伙伴排产"),
      body: s(
        "The cooperative network is scheduled around the scales and variations partners have actually asked for.",
        "协作网络的排产，围绕伙伴真正提出的音阶与变化来安排。",
      ),
    },
    {
      title: s("Quality Control", "质量控制"),
      body: s(
        "Structure, finish, and a first tonal check happen before the instrument reaches final tuning.",
        "在进入最终调音之前，会先检查结构、表面和初步音色。",
      ),
    },
    {
      title: s("Tuning Verification", "调音确认"),
      body: s(
        "Master tuners finish with measurement and ear, so each note meets the frequency and the harmonic balance on the sheet.",
        "调音师用测量和耳朵完成最后一步，让每个音符合记录上的频率与和声平衡。",
      ),
    },
  ],
  numbers: [
    { value: s("800+", "800+"), label: s("Monthly Capacity", "月产能") },
    { value: s("15+", "15+"), label: s("Partner Manufacturers", "合作制作者") },
    { value: s("14–21", "14–21"), label: s("Days Lead Time", "天交期") },
    { value: s("24 Mo.", "24 个月"), label: s("Warranty Coverage", "保修") },
  ],
  storiesTitle: s("Partnership Stories", "合作故事"),
  stories: [
    {
      place: s("Handpan Studio · Berlin", "手碟工作室 · 柏林"),
      title: s("From uneven supply to a scale a studio can teach", "从不稳的供应，到工作室可以用来教学的音阶"),
      body: s(
        "A Berlin teaching studio was receiving instruments whose sound changed from maker to maker. After the partnership, beginner and intermediate models followed one tuning standard.",
        "柏林的一家教学工作室以前收到的乐器，音色会跟着制作者变化。合作之后，入门与中级型号开始遵循同一套调音标准。",
      ),
      outcome: s(
        "Fewer returns, and students who could trust the next instrument to feel like the last.",
        "退货减少，学员可以信任下一只琴的手感与上一只相近。",
      ),
    },
    {
      place: s("Healing Center · Amsterdam", "疗愈中心 · 阿姆斯特丹"),
      title: s("Several scales, one tonal family", "多个音阶，同一音色家族"),
      body: s(
        "The center needed more than one scale for different sessions, but local options did not sit together. We supplied a set of scales that share a tonal character.",
        "中心的不同疗程需要不止一种音阶，但本地选择放在一起并不协调。我们提供了一组音色性格一致的音阶。",
      ),
      outcome: s(
        "A wider session menu without a drawer of unrelated instruments.",
        "疗程菜单更宽，而不必堆积互不相关的乐器。",
      ),
    },
  ],
  teamTitle: s("The People on the Work", "做事的人"),
  teamLead: s(
    "Musical attention and manufacturing discipline in the same room.",
    "音乐上的敏感，和制造上的纪律，在同一间屋子里。",
  ),
  team: [
    {
      name: "Marcus Aldridge",
      role: s("Founder & Manufacturing Lead", "创始人与制造负责人"),
      body: s(
        "Fifteen years in precision metalwork and instrument making. He set the quality path and the maker network.",
        "十五年精密金属与乐器制作经验。质量路径和制作者网络由他建立。",
      ),
    },
    {
      name: "Sofia Bergström",
      role: s("Master Tuner", "主调音师"),
      body: s(
        "Acoustic training and twelve years on handpan tuning. She signs the final check and keeps the tuning sheets.",
        "声学训练，十二年手碟调音。最终确认由她签字，调音记录也由她保管。",
      ),
    },
    {
      name: "Liam Chen",
      role: s("Factory Operations", "工厂运营"),
      body: s(
        "Production schedules, inventory, and the European distribution lane.",
        "负责生产排期、库存，以及发往欧洲的配送线路。",
      ),
    },
    {
      name: "Elena Rousseau",
      role: s("Partnership Manager", "合作经理"),
      body: s(
        "The first conversation for studios, therapy rooms, and OEM projects.",
        "工作室、疗愈空间与 OEM 项目的第一位对话人。",
      ),
    },
  ],
  endTitle: s("Ready to learn more?", "想进一步了解？"),
  endBody: s(
    "Start with the work you actually do. We will answer with the supply that fits it.",
    "先从你真实在做的事说起。我们会用匹配的供应方式回复。",
  ),
};

export const partnerPage = {
  title: s("Partner With Confidence", "放心地合作"),
  lead: s(
    "One supply system. Three ways to work together. Built for studios, sellers, and manufacturers who care about the instrument.",
    "一套供应体系。三种合作方式。为在意这件乐器的工作室、卖家与制造伙伴而建。",
  ),
  cta: s("Start Your Partnership", "开始合作"),
  pathsTitle: s("Three Paths", "三条路径"),
  pathsLead: s(
    "Different business models, the same standard of sound, stability, and follow-through.",
    "业务模式不同，对声音、稳定和后续跟进的标准相同。",
  ),
  paths: [
    {
      href: "/partnership/studios",
      title: s("Offline Studios", "线下工作室"),
      points: [
        s("Predictable inventory", "可预期的库存"),
        s("Pricing for teaching and retail", "教学与零售价格"),
        s("Scale library access", "音阶库"),
        s("Warranty and technical support", "保修与技术支持"),
        s("Optional co-branding", "可选联合品牌"),
      ],
    },
    {
      href: "/partnership/online",
      title: s("Online Sellers & Dropshipping", "线上卖家与一件代发"),
      points: [
        s("Single-unit shipping", "单只发货"),
        s("No warehouse of your own", "无需自建仓库"),
        s("Checked instruments", "经过检验的乐器"),
        s("International logistics", "国际物流"),
        s("White-label packing options", "可选白牌包装"),
      ],
    },
    {
      href: "/partnership/oem",
      title: s("OEM & Large-Scale", "OEM 与大批量"),
      points: [
        s("Custom production runs", "定制生产批次"),
        s("Documented quality checks", "有记录的质检"),
        s("Capacity that can scale", "可以放大的产能"),
        s("Clear timelines", "清晰的时间"),
        s("A written partnership", "书面合作"),
      ],
    },
  ],
  blocks: [
    {
      id: "studios",
      title: s("For Offline Studios", "面向线下工作室"),
      body: s(
        "A physical studio in Europe has to protect margin, keep the sound consistent, and still offer the scales students ask for. Stock is planned against your teaching calendar. Beginner, performance, and extended tiers are priced so the room can serve more than one kind of customer. More than forty scales are available without holding all of them on the shelf. Warranty and retuning stay with us, so the studio keeps the relationship with the student.",
        "欧洲的实体工作室要保住利润、保持音色一致，还要提供学员想要的音阶。库存会对照你的教学日历来排。入门、演奏与加长层级的价格，让教室可以服务不止一种客户。四十多种音阶不必全部堆在货架上。保修和重新调音由我们承担，工作室继续保有与学员的关系。",
      ),
    },
    {
      id: "online",
      title: s("For Online Sellers", "面向线上卖家"),
      body: s(
        "List the instrument. We ship it to your customer in neutral or white-label packing, and you pay when it sells. Descriptions, specifications, and scale recordings stay aligned with the real model. Tracking is shared with you and the buyer. If something arrives damaged, the support path protects your name.",
        "你上架乐器。我们以中性或白牌包装寄给你的客户，卖出后再结算。描述、规格和音阶录音会与真实型号保持一致。物流单号同时给你和买家。如果到货损坏，支持流程会保护你的名字。",
      ),
    },
    {
      id: "oem",
      title: s("For OEM Partners", "面向 OEM 伙伴"),
      body: s(
        "Scale, note map, finish, and brand are defined before tooling is locked. Pilot quantities and larger runs sit on a written schedule. Inspection points, tuning records, and shipment papers can be part of the agreement. Spare parts and retuning can follow your market after the first delivery.",
        "音阶、音位、表面和品牌会在锁定工艺之前确定。试产数量和更大批次写在排期里。检验点、调音记录和运输文件可以写进协议。首次交付之后，零件和重新调音可以跟着你的市场走。",
      ),
    },
  ],
  flowTitle: s("How a Partnership Unfolds", "合作如何展开"),
  flow: [
    {
      title: s("Inquiry", "询盘"),
      body: s(
        "You describe the business, the market, and what you want from the partnership. We reply within one business day to set a call. Nothing is owed at this step.",
        "你说明业务、市场，以及希望从合作中得到什么。我们在一个工作日内回复并安排通话。这一步没有任何义务。",
      ),
    },
    {
      title: s("Proposal", "方案"),
      body: s(
        "You receive product options, pricing, payment, shipping, and support in one document. The terms are open to questions.",
        "你会收到一份文件，写明产品选项、价格、付款、运输与支持。条款欢迎提问。",
      ),
    },
    {
      title: s("Sample", "样品"),
      body: s(
        "A sample ships before a volume commitment. You test tuning, finish, sound, and packing. Sample cost is credited to the first order once terms are agreed.",
        "在承诺批量之前会先寄样品。你可以测试调音、表面、声音和包装。条款谈妥后，样品费用会计入第一笔订单。",
      ),
    },
    {
      title: s("Production", "生产"),
      body: s(
        "After confirmation and deposit, you hear from us at the milestones that matter. OEM orders include a pre-shipment note and, when useful, a sound sample.",
        "确认并支付订金后，我们会在关键节点告诉你进度。OEM 订单包含发货前说明，需要时也会提供声音样本。",
      ),
    },
    {
      title: s("Delivery", "交付"),
      body: s(
        "Instruments leave packed, tracked, and insured. International paperwork is prepared with the forwarder so clearance is not a surprise.",
        "乐器会包装、投保并附带物流追踪发出。国际文件会与货代一起准备，清关不会变成意外。",
      ),
    },
    {
      title: s("After", "之后"),
      body: s(
        "Technical help, warranty, and the next order sit with a named contact. The schedule can change as the studio grows.",
        "技术帮助、保修和下一次订单由固定联系人负责。工作室成长之后，排期可以调整。",
      ),
    },
  ],
  figuresTitle: s("Partnership in Numbers", "合作数字"),
  figures: [
    { value: s("12+", "12+"), label: s("Years making instruments", "年乐器制作") },
    { value: s("80+", "80+"), label: s("Active partner studios", "活跃合作工作室") },
    { value: s("30–45", "30–45"), label: s("Days for standard models", "天，标准型号") },
    { value: s("24 mo.", "24 个月"), label: s("Tuning stability warranty", "音准稳定保修") },
    { value: s("40+", "40+"), label: s("Scale configurations", "音阶配置") },
    { value: s("98%", "98%"), label: s("Partner satisfaction", "伙伴满意度") },
  ],
  formTitle: s("Start Your Partnership", "开始你的合作"),
  formLead: s(
    "Tell us about the project. You will get a proposal shaped to it, whether the work is a new studio, an online catalogue, or a large run.",
    "告诉我们这个项目。无论是新工作室、线上目录还是大批量，你都会收到一份贴合它的方案。",
  ),
  aside: [
    { label: s("Email", "邮箱"), value: "partnerships@handpan-soundworks.com" },
    { label: s("Phone", "电话"), value: "+31 (0) 12 345 6789" },
    { label: s("Reply", "回复"), value: s("Within 24 hours", "24 小时内") },
  ],
};

export const faqPage = {
  title: s("Frequently Asked Questions", "常见问题"),
  lead: s(
    "Partnership models, tuning, shipping, and what happens after the instrument arrives.",
    "关于合作模式、调音、运输，以及乐器到达之后会发生什么。",
  ),
  groups: [
    {
      title: s("Cooperation", "合作方式"),
      items: [
        {
          q: s("What cooperation models do you offer?", "有哪些合作模式？"),
          a: s(
            "Three. Offline studio supply for stable inventory, online selling with one-piece fulfillment, and OEM or large-scale manufacturing for a custom run. Each one is built around a different business, not a different instrument standard.",
            "三种。线下工作室的稳定库存供应、线上销售的单只履约，以及面向定制批次的 OEM 或大批量制造。区别在业务，不在乐器标准。",
          ),
        },
        {
          q: s("Is there a minimum order?", "有最低起订量吗？"),
          a: s(
            "Online sellers can begin with a single dropshipped instrument. Studios usually start around five to ten. OEM runs are quoted from twenty units so the setup cost makes sense.",
            "线上卖家可以从一只代发开始。工作室通常从五到十只开始。OEM 批次从二十只起报价，这样前期成本才合理。",
          ),
        },
        {
          q: s("Can one order mix levels?", "一个订单可以混合不同层级吗？"),
          a: s(
            "Yes. Beginner, extended, and custom instruments can travel in the same order.",
            "可以。入门、加长和定制乐器可以在同一张订单里。",
          ),
        },
        {
          q: s("Do you offer territory rights?", "有区域独家吗？"),
          a: s(
            "For a serious OEM commitment or a large ongoing volume, regional exclusivity can be discussed. It is not automatic.",
            "如果是认真的 OEM 承诺或持续的大数量，可以讨论区域独家。它不是默认条款。",
          ),
        },
      ],
    },
    {
      title: s("Quality & Tuning", "品质与调音"),
      items: [
        {
          q: s("How is tuning kept consistent?", "如何保持调音一致？"),
          a: s(
            "Three stages: a first check, a resonance test, and a final sign-off. Tuners are calibrated to about one cent.",
            "三个阶段：初检、共振测试、最终确认。校音精度大约在一音分。",
          ),
        },
        {
          q: s("What if tuning moves after delivery?", "交付后音准漂移怎么办？"),
          a: s(
            "Small movement in the first six months is covered. Retuning can happen at our workshop or through an authorized European service point.",
            "前六个月的轻微变化在保修范围内。可以送回我们的工坊，或通过欧洲授权服务点重新调音。",
          ),
        },
        {
          q: s("Can I ask for a tuning report?", "可以要调音报告吗？"),
          a: s(
            "Yes for OEM and custom orders. You can receive frequency notes for each tone, and video when it helps the approval.",
            "OEM 和定制订单可以。每个音都可以有频率记录，需要确认时也可以提供视频。",
          ),
        },
      ],
    },
    {
      title: s("Logistics", "物流"),
      items: [
        {
          q: s("Where do you ship?", "发往哪里？"),
          a: s(
            "Europe first: the EU, the UK, Switzerland, and Norway. North America, Australia, and selected Asian markets are also served. Delivered-duty-paid can be arranged for some partnerships.",
            "首先是欧洲：欧盟、英国、瑞士和挪威。北美、澳大利亚和部分亚洲市场也可以。某些合作可以安排完税后交货。",
          ),
        },
        {
          q: s("How long does it take?", "需要多久？"),
          a: s(
            "Stock to Europe is usually 7–14 days. Custom orders run 4–6 weeks. OEM, including design and testing, is typically 6–10 weeks.",
            "欧洲现货通常 7–14 天。定制订单 4–6 周。包含设计与测试的 OEM 通常 6–10 周。",
          ),
        },
        {
          q: s("Is shipping insured?", "运输有保险吗？"),
          a: s(
            "Yes, to the declared value. Packaging is built for this instrument. If something is damaged, the claim is handled as a priority.",
            "有，按申报价值投保。包装是按这件乐器来做的。如果发生损坏，理赔会优先处理。",
          ),
        },
      ],
    },
    {
      title: s("Customization", "定制"),
      items: [
        {
          q: s("What can be customized?", "可以定制什么？"),
          a: s(
            "Scale and note map, finish, laser engraving, and the case. Finishes include matte, polished, patina, and powder coat.",
            "音阶与音位、表面、激光刻字，以及琴盒。表面包括哑光、抛光、做旧和粉末喷涂。",
          ),
        },
        {
          q: s("Can you build a scale that is not in the catalogue?", "可以做目录里没有的音阶吗？"),
          a: s(
            "Yes. Layouts from 8 to 21 notes can be built from the frequencies you specify, once the shell can carry them.",
            "可以。在壳体能够承载的前提下，可以根据你给出的频率制作 8 到 21 音的布局。",
          ),
        },
        {
          q: s("Do you help with the design?", "你们会协助设计吗？"),
          a: s(
            "Yes. Scale choice and the visual brief are worked through together. Samples come before a production commitment.",
            "会。音阶选择和视觉方向会一起讨论。承诺量产之前会先看样品。",
          ),
        },
      ],
    },
  ],
  supportTitle: s("After-Sales", "售后"),
  support: [
    {
      title: s("Warranty", "保修"),
      body: s(
        "Twelve months from delivery for manufacturing defects, tuning inside the stated tolerance, and structure. A twenty-four month term can be written for larger OEM partnerships. Misuse, extreme temperature, and unauthorized changes are outside the cover.",
        "自交付起十二个月，覆盖制造缺陷、约定公差内的音准，以及结构。更大的 OEM 合作可以写成二十四个月。误用、极端温度和未经同意的改动不在范围内。",
      ),
    },
    {
      title: s("Retuning", "重新调音"),
      body: s(
        "Drift inside six months is retuned without a service fee. Return shipping to the workshop or a European service point is the partner’s cost. Typical turnaround is 10–14 days.",
        "六个月内的漂移免服务费重新调音。寄回工坊或欧洲服务点的运费由伙伴承担。通常 10–14 天完成。",
      ),
    },
    {
      title: s("Repair", "维修"),
      body: s(
        "Out-of-warranty work is quoted after we see the instrument. Dents, a replaced note, and finish restoration are the usual jobs. Studios can ask about a loaner during a long repair.",
        "保修期外的工作，我们看到乐器后再报价。常见的是凹陷、更换音位和表面修复。长时间维修时，工作室可以询问是否有周转琴。",
      ),
    },
  ],
  still: s("Still have a question?", "还有问题？"),
  stillBody: s(
    "Write with the detail you have. We answer within one business day.",
    "把你已经知道的细节写过来。我们会在一个工作日内回复。",
  ),
};

export const shopCopy = {
  title: s("Handpan Catalog", "手碟目录"),
  lead: s(
    "Professional instruments for musicians, studios, and partners.",
    "面向乐手、工作室与伙伴的专业乐器。",
  ),
  trust: [
    { title: s("Quality on record", "有记录的品质"), body: s("2-year structural warranty", "2 年结构保修") },
    { title: s("European shipping", "欧洲运输"), body: s("5–10 day delivery on stock", "现货 5–10 天送达") },
    { title: s("Partner pricing", "伙伴价格"), body: s("Volume discussed on enquiry", "数量价格在询盘中说明") },
  ],
  filters: s("Filters", "筛选"),
  inStock: s("In stock only", "仅看现货"),
  price: s("Price", "价格"),
  frequency: s("Frequency", "频率"),
  material: s("Material", "材质"),
  notes: s("Notes", "音数"),
  clear: s("Clear filters", "清除筛选"),
  showing: s("Showing", "显示"),
  results: s("instruments", "件乐器"),
  sortLabel: s("Sort", "排序"),
  sorts: [
    { id: "featured", label: s("Featured", "推荐") },
    { id: "price-asc", label: s("Price: low to high", "价格从低到高") },
    { id: "price-desc", label: s("Price: high to low", "价格从高到低") },
    { id: "notes", label: s("Note count", "音数") },
  ],
  empty: s("Nothing matches these filters.", "没有符合这些筛选的乐器。"),
  add: s("Add to cart", "加入购物车"),
  sale: s("Save", "优惠"),
  stainless: s("Stainless steel", "不锈钢"),
  categoriesTitle: s("Product Categories", "产品分类"),
  categoriesLead: s(
    "Four levels, from a teaching room to an OEM agreement.",
    "四个层级，从教室到 OEM 协议。",
  ),
  factTitle: s("Partnership Factsheet", "合作要点"),
  facts: [
    {
      title: s("Lead times", "交期"),
      lines: [
        s("Beginner models · 14–21 days", "入门型号 · 14–21 天"),
        s("Extended models · 28–45 days", "加长型号 · 28–45 天"),
        s("Custom production · 45–60 days", "定制生产 · 45–60 天"),
        s("Accessories · 7–14 days", "配件 · 7–14 天"),
      ],
    },
    {
      title: s("Volume", "数量"),
      lines: [
        s("5–9 · standard partner price", "5–9 · 标准伙伴价"),
        s("10–24 · volume discussion", "10–24 · 数量商议"),
        s("25–49 · deeper partner terms", "25–49 · 更深的伙伴条款"),
        s("50+ · OEM schedule", "50+ · OEM 排期"),
      ],
    },
    {
      title: s("Shipping", "运输"),
      lines: [
        s("European Union · 5–10 days", "欧盟 · 5–10 天"),
        s("International · 10–20 days", "国际 · 10–20 天"),
        s("Dropshipping available", "可一件代发"),
        s("Tracking on every shipment", "每票都有追踪"),
      ],
    },
    {
      title: s("After-sales", "售后"),
      lines: [
        s("Tuning guarantee · 12 months", "音准保证 · 12 个月"),
        s("Structural warranty · 24 months", "结构保修 · 24 个月"),
        s("Retuning path", "重新调音通道"),
        s("Ongoing technical support", "持续技术支持"),
      ],
    },
  ],
};

export const helpPage = {
  title: s("Contact the Team", "联系团队"),
  lead: s(
    "Partnership questions, an instrument already in your studio, or a scale you cannot find in the shop. Write with the detail you have.",
    "合作问题、已经在工作室里的乐器，或商店里找不到的音阶。把你已经知道的细节写过来。",
  ),
  cards: [
    { label: s("Email", "邮箱"), value: "contact@handpan-soundworks.com", href: "mailto:contact@handpan-soundworks.com" },
    { label: s("Partnerships", "合作"), value: "partnerships@handpan-soundworks.com", href: "mailto:partnerships@handpan-soundworks.com" },
    { label: s("Phone", "电话"), value: "+31 (0) 12 345 6789", href: "tel:+31123456789" },
    { label: s("Studio", "地点"), value: s("Amsterdam, Netherlands", "荷兰阿姆斯特丹"), href: "" },
  ],
};

export const legalPages = {
  privacy: {
    title: s("Privacy Policy", "隐私政策"),
    updated: s("Updated December 2026", "2026 年 12 月更新"),
    sections: [
      {
        title: s("What we collect", "我们收集什么"),
        body: s(
          "Enquiry forms ask for your name, email, phone, company, and the project note you choose to write. The newsletter field asks for an email only. This preview stores that information in your browser and does not send it to a server.",
          "询盘表单会询问姓名、邮箱、电话、公司，以及你愿意写下的项目说明。通讯只询问邮箱。此预览把这些信息存在你的浏览器里，不会发到服务器。",
        ),
      },
      {
        title: s("Why", "目的"),
        body: s(
          "On the live partnership site, those details exist so the team can answer a supply question. They are not sold, and they are not used for unrelated advertising.",
          "在正式的合作网站上，这些信息只为了让团队回复供应问题。不会出售，也不会用于无关广告。",
        ),
      },
      {
        title: s("How long", "保存多久"),
        body: s(
          "A partnership conversation is kept while the relationship is active and for the period a business record legally requires after it ends. You can ask for a copy or a deletion at the contact address.",
          "合作沟通会在关系存续期间保存，并在结束后按商业记录所需的法定期限保留。你可以按联系地址要求副本或删除。",
        ),
      },
    ],
  },
  terms: {
    title: s("Terms of Service", "服务条款"),
    updated: s("Updated December 2026", "2026 年 12 月更新"),
    sections: [
      {
        title: s("The catalogue", "目录"),
        body: s(
          "Prices shown are catalogue prices in US dollars for discussion. A partnership quote, once issued, replaces the public price for that order. Lead times are ranges, not a promise for a date that has not been confirmed in writing.",
          "页面价格是供讨论的美元目录价。合作报价一旦发出，就替代该订单的公开价格。交期是区间，不是对尚未书面确认的日期的承诺。",
        ),
      },
      {
        title: s("Orders", "订单"),
        body: s(
          "A cart on this preview is stored on your device so you can assemble a list. It does not charge a card and it does not reserve an instrument. Production starts only after a written confirmation and the agreed deposit.",
          "此预览中的购物车存在你的设备上，方便你整理清单。它不会扣款，也不会预留乐器。只有书面确认和约定订金之后，生产才会开始。",
        ),
      },
      {
        title: s("Instruments", "乐器"),
        body: s(
          "Handpans are made and tuned by hand. A small variation in hammer mark and color is part of the object. Tuning and structure are covered as described on the warranty notes, not as an unlimited promise.",
          "手碟由手工制作和调音。锤痕和颜色的细微差别是器物的一部分。音准和结构按保修说明覆盖，而不是无限承诺。",
        ),
      },
    ],
  },
  cookies: {
    title: s("Cookie Policy", "Cookie 政策"),
    updated: s("Updated December 2026", "2026 年 12 月更新"),
    sections: [
      {
        title: s("What this site stores", "本站会存什么"),
        body: s(
          "A shopping list and, if you sign in on this device, your name and email are kept in local storage. The language you are reading is carried in the page address, not in a tracking cookie.",
          "购物清单，以及如果你在这台设备上登录，姓名和邮箱，会存在本地存储中。你正在阅读的语言写在页面地址里，而不是追踪 Cookie 里。",
        ),
      },
      {
        title: s("What we do not set", "我们不会设置什么"),
        body: s(
          "There is no advertising cookie and no third-party analytics tag in this build. If a future production site adds measurement, it will be described here before it runs.",
          "这个版本没有广告 Cookie，也没有第三方统计代码。如果未来的正式网站加入统计，会在启用之前写在这里。",
        ),
      },
    ],
  },
};

export const newsArticles = [
  {
    slug: "art-of-handpan-tuning",
    date: "2026-01-12",
    title: s("The Art of Handpan Tuning", "手碟调音这门手艺"),
    excerpt: s(
      "A note on a handpan is a fundamental and two harmonics, shaped by the hammer until they agree.",
      "手碟上的一个音，是基音和两个泛音，用锤子敲到它们彼此同意为止。",
    ),
    image: "/images/life/tuning.png",
    paragraphs: [
      s(
        "Handpan tuning is slow work. The person with the hammer is listening for three things at once: the fundamental, and two harmonics that have to sit in tune with it. If one of them is pushed too far, the note that seemed finished a minute ago opens up again.",
        "手碟调音是慢工。拿锤子的人要同时听三件事：基音，以及必须与它同调的两个泛音。如果其中一个被推得太过，一分钟前好像已经完成的音会再次散开。",
      ),
      s(
        "The shell decides how much of that work is even possible. Thickness, curve, and the size of the tone field change the way energy leaves the note. That is why a twenty-one note instrument is not a nine-note instrument with extra circles drawn on it. The geometry has to carry the extra voices without waking the ones that should stay quiet.",
        "壳体决定了这件事有多少是可能的。厚度、弧度，以及音域的大小，都会改变能量离开这个音的方式。所以二十一音乐器不是在九音乐器上多画几个圆。结构必须承载额外的声音，同时不叫醒那些应该保持安静的音。",
      ),
      s(
        "At Handpan Soundworks the last check is both a meter and an ear. The meter tells us the frequency. The ear tells us whether the note blooms or chokes when it is played the way a student will play it. Both have to pass before the instrument is written into a batch record.",
        "在 Handpan Soundworks，最后一步既用仪器也用耳朵。仪器告诉我们频率。耳朵告诉我们，当学员用真实的方式去敲时，这个音是打开的还是发紧的。两者都通过，乐器才会写入批次记录。",
      ),
      s(
        "Partners do not need to become tuners. They do need a supplier who will say when a shell should not ship. That refusal is the whole point of a quality path.",
        "伙伴不需要自己变成调音师。他们需要的是一个会说“这只不该发出”的供应方。这种拒绝，就是质量路径存在的全部意义。",
      ),
    ],
  },
  {
    slug: "what-studios-actually-need",
    date: "2026-02-03",
    title: s("What a Studio Actually Needs from a Supplier", "工作室真正需要供应商提供什么"),
    excerpt: s(
      "Not a larger catalogue. A smaller one that arrives sounding like the last order.",
      "不是更大的目录。是一份更小、但听起来和上一批一样的目录。",
    ),
    image: "/images/life/workshop.png",
    paragraphs: [
      s(
        "Most studio conversations start with scales and end with time. The teacher can sell a beautiful instrument once. They cannot rebuild a class around an instrument that will not be available in the same voice next month.",
        "大多数工作室的对话从音阶开始，以时间结束。老师可以卖出一次漂亮的乐器。他们无法围绕一只下个月不再以同样音色出现的乐器重建课程。",
      ),
      s(
        "That is why the partnership model is built in levels. A nine or ten note Kurd for the first term. A fourteen note when the student is ready. An extended instrument for the player who already knows what they want. The studio should not have to find a new maker at each step.",
        "所以合作模式分成层级。第一学期用九音或十音 Kurd。学员准备好了再用十四音。已经知道自己要什么的演奏者再用加长乐器。工作室不该在每一步都去找一个新的制作者。",
      ),
      s(
        "After-sales belongs in the same sentence. If a student returns with a drifting note, the studio should still be the person they trust. We take the technical work so that relationship does not have to break.",
        "售后应该写在同一句话里。如果学员带着漂移的音回来，工作室仍应是他们信任的那个人。技术工作由我们承担，这段关系才不必中断。",
      ),
    ],
  },
  {
    slug: "reading-a-scale-before-you-order",
    date: "2026-03-18",
    title: s("How to Read a Scale Before You Order", "下单前如何读一个音阶"),
    excerpt: s(
      "Note count is not the same thing as musical range. The layout tells you how the instrument will feel under the hands.",
      "音数不等于音乐宽度。布局才会告诉你，这只琴在手里是什么感觉。",
    ),
    image: "/images/life/bronze.png",
    paragraphs: [
      s(
        "A scale name such as Kurd, Aegean, or Pygmy describes a family of intervals. The note count describes how much of that family is on the shell. A ten-note Kurd and a fourteen-note Kurd are related, but the second one asks for more accuracy in the hands and more care in the tuning.",
        "Kurd、Aegean 或 Pygmy 这样的音阶名，描述的是一组音程关系。音数描述的是壳体上放了这个家族的多少。十音 Kurd 和十四音 Kurd 是亲戚，但后者对手法更苛刻，对调音也更讲究。",
      ),
      s(
        "Before a first order, partners usually do better with two questions than with a long list. Who is playing this in the first month? And which scale do you already know how to teach or demonstrate? The catalogue can expand after those two answers are stable.",
        "第一笔订单之前，伙伴通常用两个问题就够了，不必先拉一张长清单。第一个月谁来演奏？你已经会教或会示范的是哪个音阶？这两个答案稳定之后，目录再扩展。",
      ),
      s(
        "The scale library on this site is there for that conversation. If the layout you need is missing, that is a custom brief, not a dead end.",
        "这个网站上的音阶库就是为了这场对话。如果你需要的布局不在里面，那是一份定制说明，不是死路。",
      ),
    ],
  },
];

export const partnerships = [
  {
    slug: "studios",
    image: "/images/partners/partner-1.png",
    title: s("Handpan Studios", "手碟工作室"),
    lead: s(
      "Stock you can teach from, scales your room can grow into, and after-sales that leave the student relationship with you.",
      "可以用来教学的库存、教室可以长进去的音阶，以及把学员关系留在你这里的售后。",
    ),
    points: [
      s("Scheduled deliveries against a teaching calendar", "按教学日历安排的交付"),
      s("Beginner, flagship, and master tiers in one account", "一个账户里的入门、旗舰与大师层级"),
      s("Optional engraving and studio packaging", "可选刻字与工作室包装"),
      s("Warranty handled without sending your student elsewhere", "保修处理不必把学员送去别处"),
    ],
  },
  {
    slug: "healing",
    image: "/images/partners/partner-2.png",
    title: s("Healing & Therapy Centers", "疗愈与治疗中心"),
    lead: s(
      "Instruments chosen to sit in the same tonal family, so a session menu can be wider without sounding accidental.",
      "选择同一音色家族的乐器，让疗程菜单可以更宽，而不会听起来像偶然拼在一起。",
    ),
    points: [
      s("Scales selected for meditation and therapeutic use", "为冥想与疗愈挑选的音阶"),
      s("Consistent sustain across a set", "一套乐器之间一致的延音"),
      s("Maintenance support for daily room use", "适合每日使用的养护支持"),
      s("Institutional quantities on request", "可按机构数量询价"),
    ],
  },
  {
    slug: "educators",
    image: "/images/partners/partner-3.png",
    title: s("Teachers & Educators", "教师与教育者"),
    lead: s(
      "A path from the first nine notes to an extended instrument, with pricing that respects a classroom.",
      "从最初的九个音走到加长乐器的路径，价格尊重教室的现实。",
    ),
    points: [
      s("Beginner layouts that are honest to learn on", "真正适合学习的入门布局"),
      s("Advice on which scale should come next", "下一支音阶该选什么的建议"),
      s("A route for students who want their own instrument", "想拥有自己乐器的学员有路径"),
      s("Educational pricing on a written quote", "书面报价中的教育价格"),
    ],
  },
  {
    slug: "online",
    image: "/images/partners/partner-4.png",
    title: s("Online Sellers", "线上卖家"),
    lead: s(
      "Sell the instrument without holding it. We pack, ship, and stand behind the sound.",
      "不必把乐器囤在手里也能卖。包装、运输和声音责任由我们承担。",
    ),
    points: [
      s("Single-piece fulfillment", "单只履约"),
      s("Neutral or white-label packaging", "中性或白牌包装"),
      s("Listing text and scale references that match the model", "与型号一致的上架文案和音阶说明"),
      s("A damage path that protects your shop name", "保护你店铺名称的损坏处理"),
    ],
  },
  {
    slug: "artists",
    image: "/images/partners/partner-5.png",
    title: s("Influencers & Artists", "创作者与艺术家"),
    lead: s(
      "A performance instrument with a finish and a scale that belong to the work, not to a generic catalogue photo.",
      "一只属于作品的演出乐器，表面和音阶跟着作品走，而不是跟着通用目录照片走。",
    ),
    points: [
      s("Performance-grade extended layouts", "演出级加长布局"),
      s("Custom finish and engraving", "定制表面与刻字"),
      s("Sound and image material for the release", "用于发布的声音与图像材料"),
      s("A long relationship with the same instrument family", "与同一乐器家族的长期关系"),
    ],
  },
  {
    slug: "oem",
    image: "/images/partners/partner-6.png",
    title: s("OEM & Large-Scale Partners", "OEM 与大批量伙伴"),
    lead: s(
      "Your brand on the instrument. Our workshop, records, and schedule underneath it.",
      "乐器上是你的品牌。下面是我们的工坊、记录和排期。",
    ),
    points: [
      s("Scale, finish, and packaging from your brief", "按你的说明做音阶、表面和包装"),
      s("Sample approval before the run", "量产前的样品确认"),
      s("Inspection records you can file", "可以归档的检验记录"),
      s("A named production contact", "固定的生产联系人"),
    ],
  },
];

export const scaleLibrary = {
  title: s("Scale Library", "音阶库"),
  lead: s(
    "A working list of the families partners ask for. Note counts and exact maps are confirmed on the quote.",
    "伙伴最常问到的音阶家族。具体音数和音位图在报价时确认。",
  ),
  families: [
    { name: "Kurd", aka: s("D minor family", "D 小调家族"), notes: s("9–17 notes", "9–17 音"), feel: s("The scale most new players already expect.", "多数新演奏者已经预期的音阶。") },
    { name: "Aegean", aka: s("E minor family", "E 小调家族"), notes: s("12–18 notes", "12–18 音"), feel: s("Open and melodic, a common second instrument.", "开放、旋律性强，常作为第二只琴。") },
    { name: "Pygmy", aka: s("G minor family", "G 小调家族"), notes: s("10–21 notes", "10–21 音"), feel: s("Compact intervals, strong in the low voice.", "音程紧凑，低音很有存在感。") },
    { name: "Hijaz", aka: s("C# minor family", "C# 小调家族"), notes: s("9–17 notes", "9–17 音"), feel: s("A more narrative step, useful beside Kurd.", "更有叙事感，适合放在 Kurd 旁边。") },
    { name: "Amara", aka: s("A minor family", "A 小调家族"), notes: s("9–17 notes", "9–17 音"), feel: s("Gentle, often chosen for quieter rooms.", "柔和，常被安静的空间选中。") },
    { name: "Celtic", aka: s("B minor family", "B 小调家族"), notes: s("9–15 notes", "9–15 音"), feel: s("Folk-leaning intervals for teachers who already use them.", "偏民谣的音程，适合已经在用它们的老师。") },
    { name: "Harmonic Minor", aka: s("C harmonic minor", "C 和声小调"), notes: s("Up to 22 notes", "最多 22 音"), feel: s("A master layout for repertoire that needs the raised seventh.", "需要升高七级音的曲目所用的大师布局。") },
    { name: "Major", aka: s("A major and related", "A 大调及相关"), notes: s("Custom, up to 22", "定制，最多 22 音"), feel: s("Less common. Built from a written brief.", "较少见。按书面说明制作。") },
  ],
  note: s(
    "If a family is missing, send the frequencies. Custom scales are a normal part of the partnership, not an exception we avoid.",
    "如果某个家族不在表上，把频率发过来。定制音阶是合作里的正常部分，不是我们回避的例外。",
  ),
};

export const accountCopy = {
  title: s("Partner Account", "伙伴账户"),
  lead: s(
    "Sign in on this device to keep a name with your cart. The password is checked for length and then discarded. It is never stored.",
    "在这台设备上登录，让购物车带上你的名字。密码只检查长度，然后丢弃。它不会被保存。",
  ),
  email: s("Email", "邮箱"),
  password: s("Password", "密码"),
  signIn: s("Sign in", "登录"),
  signOut: s("Sign out", "退出"),
  welcome: s("Signed in on this device", "已在此设备登录"),
  hint: s("Use at least 8 characters. We do not keep the password.", "至少 8 个字符。我们不保存密码。"),
  error: s("Enter a valid email and a password of 8 or more characters.", "请输入有效邮箱，以及至少 8 位的密码。"),
};

export const cartCopy = {
  title: s("Your List", "你的清单"),
  lead: s(
    "A private list on this device. It does not reserve stock and it does not take payment.",
    "存在这台设备上的私人清单。它不锁库存，也不收款。",
  ),
  empty: s("The list is empty.", "清单是空的。"),
  browse: s("Browse the shop", "去商店看看"),
  remove: s("Remove", "移除"),
  qty: s("Quantity", "数量"),
  subtotal: s("Subtotal", "小计"),
  note: s(
    "Catalogue prices are for discussion. Send the list with a partnership enquiry and we will answer with a real quote.",
    "目录价格用于讨论。把清单和合作询盘一起发出，我们会用真实报价回复。",
  ),
  enquire: s("Enquire about this list", "就这份清单询价"),
  clear: s("Clear list", "清空清单"),
};
