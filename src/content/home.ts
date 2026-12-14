import type { Locale } from "@/i18n/config";

type Copy = Record<Locale, string>;
const s = (en: string, zh: string): Copy => ({ en, zh });

export const home = {
  heroEyebrow: s("Factory-owned production", "自有工厂生产"),
  heroTitle: s(
    "Professional Handpan\nManufacturing & Supply",
    "专业手碟\n制造与供应",
  ),
  heroBody: s(
    "Curated partnerships and long-term reliability for European studios, educators, and supply partners.",
    "面向欧洲工作室、教育者与供应伙伴的精选合作与长期稳定交付。",
  ),
  ctaTalk: s("Start a Conversation", "开始沟通"),
  ctaMore: s("Learn More", "了解更多"),
  stats: [
    { value: 2400, decimals: 0, suffix: s("+", "+"), label: s("Annual Production Capacity", "年产能") },
    { value: 85, decimals: 0, suffix: s("+", "+"), label: s("Active Partnership Relationships", "活跃合作关系") },
    { value: 8, decimals: 0, suffix: s(" Years", " 年"), label: s("Manufacturing Experience", "制造经验") },
  ],
  whoTitle: s("Who We Are", "我们是谁"),
  whoLead: s(
    "A manufacturing and supply system built for stability, quality, and long-term partnership.",
    "一套为稳定、品质与长期合作而建立的制造与供应体系。",
  ),
  who: [
    {
      icon: "factory" as const,
      title: s("Factory Ownership", "自有工厂"),
      body: s(
        "We own and operate our primary manufacturing facility, ensuring complete control over production standards, quality assurance, and delivery timelines for all partner orders.",
        "我们拥有并运营主要制造工厂，因此能完整掌控生产标准、质量检验，以及所有伙伴订单的交付时间。",
      ),
    },
    {
      icon: "users" as const,
      title: s("Curated Manufacturer Network", "精选制造网络"),
      body: s(
        "Beyond our own facility, we collaborate with experienced handpan makers we trust. Each partner is vetted for sound consistency, build quality, and production capacity.",
        "除了自己的工厂，我们还与信任的资深手碟制作者合作。每一位都会按音色一致性、做工与产能进行筛选。",
      ),
    },
    {
      icon: "shieldCheck" as const,
      title: s("Mission-Driven Supply", "以问题为导向的供应"),
      body: s(
        "Our purpose is to solve the core pain points faced by studios and partners across Europe: inconsistent sound, limited scales, uncertain after-sales, and unreliable long-term supply.",
        "我们要解决欧洲工作室与伙伴的核心痛点：音色不稳定、音阶选择少、售后不确定，以及长期供应不可靠。",
      ),
    },
    {
      icon: "handshake" as const,
      title: s("Long-Term Partnership Focus", "长期合作"),
      body: s(
        "We are not a marketplace or a mass-market seller. We work as a stable supply partner, supporting your growth and holding the same quality standard year after year.",
        "我们不是集市，也不是大众零售商。我们作为稳定的供应伙伴，支持你的业务增长，并年复一年守住同一品质标准。",
      ),
    },
  ],
  diffTitle: s("What Makes Us Different", "我们的不同"),
  diffLead: s(
    "Professional capabilities designed for partnership success.",
    "为合作成功而设计的专业能力。",
  ),
  diff: [
    {
      image: "/images/mg/feature-stable.jpg",
      title: s("Stable Sound Quality", "稳定音质"),
      body: s(
        "Every instrument passes through our quality control process. Sound consistency is tested, documented, and maintained across batches so your customers hear a predictable result.",
        "每一只乐器都经过质检。音色一致性会测试、记录，并在批次之间保持，让你的客户听到可预期的结果。",
      ),
    },
    {
      image: "/images/mg/feature-range.jpg",
      title: s("Multi-Level Product Range", "多层次产品"),
      body: s(
        "From beginner-friendly instruments to extended professional handpans, we offer multiple tiers for different markets and price points without lowering the standard.",
        "从适合初学者的乐器到加长专业手碟，我们提供多个层级，覆盖不同市场与价位，同时不降低标准。",
      ),
    },
    {
      image: "/images/mg/feature-scale.jpg",
      title: s("Scale Diversity", "音阶多样性"),
      body: s(
        "An extensive library of standard scales, plus the ability to build extended multi-note layouts. Scale range is a core part of how we support different musical needs.",
        "既有丰富的标准音阶，也能制作加长多音乐器。音阶宽度是我们支持不同音乐需求的核心能力。",
      ),
    },
    {
      image: "/images/mg/feature-aftersales.jpg",
      title: s("Comprehensive After-Sales", "完整售后"),
      body: s(
        "Maintenance guidance, replacement parts, and technical consultation stay available after delivery. The partnership includes the support structure, not only the instrument.",
        "交付之后仍提供养护指导、替换零件与技术咨询。合作包含支持体系，而不只是一只乐器。",
      ),
    },
    {
      image: "/images/mg/feature-partnership.jpg",
      title: s("Partnership Mindset", "合作心态"),
      body: s(
        "Every relationship is treated as a long collaboration. Your business model sets the service, whether you teach, treat, resell, or build a brand.",
        "每一段关系都按长期合作来对待。无论你是教学、疗愈、转售还是做品牌，服务都会跟着你的业务模式走。",
      ),
    },
    {
      image: "/images/mg/feature-logistics.jpg",
      title: s("Global Logistics Network", "全球物流"),
      body: s(
        "Shipping into Europe and beyond, including customs paperwork and delivery coordination, so you can stay with your own customers.",
        "发往欧洲及其他地区，包含清关文件与配送协调，让你把时间留在自己的客户身上。",
      ),
    },
  ],
  collectionTitle: s("Our Collection", "我们的系列"),
  collectionLead: s(
    "Handcrafted instruments for professionals and enthusiasts.",
    "为专业人士与爱好者制作的乐器。",
  ),
  viewAll: s("View the full shop", "查看全部商品"),
  scalesTitle: s("Scale & Craftsmanship", "音阶与工艺"),
  scalesLead: s(
    "Technical capabilities that define our manufacturing.",
    "定义我们制造方式的技术能力。",
  ),
  scales: [
    {
      title: s("Standard Scale Library", "标准音阶库"),
      body: s(
        "Production covers the scales partners ask for most often, including D Minor, C# Minor, E Minor (Aegean), F Minor (Kurd), A Minor (Amara), and related layouts. Each profile is documented so later batches can follow the same harmonic balance and sustain.",
        "生产覆盖伙伴最常需要的音阶，包括 D 小调、C# 小调、E 小调（Aegean）、F 小调（Kurd）、A 小调（Amara）及相关布局。每套音色都有记录，后续批次可以沿用同样的和声平衡与延音。",
      ),
      meta: s(
        "D Minor (Kurd) · C# Minor (Hijaz) · E Minor (Aegean) · F Minor · B Minor (Celtic) · G Minor (Pygmy)",
        "D 小调（Kurd）· C# 小调（Hijaz）· E 小调（Aegean）· F 小调 · B 小调（Celtic）· G 小调（Pygmy）",
      ),
    },
    {
      title: s("Extended Multi-Note Instruments", "加长多音乐器"),
      body: s(
        "Extended handpans from 12 to 22 notes need tighter tuning and a shell that can carry the extra tones. They suit performers, composers, and therapeutic work where a wider melody matters.",
        "12 到 22 音的加长手碟需要更精细的调音，以及能承载额外音位的壳体。它们适合演奏者、创作者，以及需要更宽旋律的疗愈工作。",
      ),
      meta: s("12 · 14 · 16 · 18 · 21-note layouts", "12 · 14 · 16 · 18 · 21 音布局"),
    },
    {
      title: s("Quality Control Protocols", "质量控制流程"),
      body: s(
        "Inspection is more than one listen. Tuning is checked with instruments and by ear. Each note is reviewed for clarity, sustain, harmonics, and cross-talk, then the shell and finish are inspected. Only a fully approved instrument is released.",
        "检验不只是听一次。调音会用仪器和耳朵一起核对。每个音都会看清晰度、延音、泛音与串音，然后再检查壳体与表面。只有完全通过的乐器才会放出。",
      ),
      meta: s(
        "Electronic tuning · Harmonic review · Physical inspection · Sound notes · Partner approval",
        "电子校音 · 和声复核 · 外观检验 · 声音记录 · 伙伴确认",
      ),
    },
    {
      title: s("Custom Scale Development", "定制音阶开发"),
      body: s(
        "When a partner needs a scale that is not in the library, we map the harmonic idea, build a prototype plan, and refine it with feedback. The finished scale can stay exclusive to that partnership.",
        "当伙伴需要音阶库之外的音阶时，我们会先整理和声想法，制定样品方案，再根据反馈打磨。完成后的音阶可以只留给这段合作。",
      ),
      meta: s(
        "Consultation · Scale design · Prototype · Refinement · Production",
        "咨询 · 音阶设计 · 样品 · 打磨 · 量产",
      ),
    },
    {
      title: s("Sound Sample Documentation", "声音样本"),
      body: s(
        "Partners receive recordings made to represent the scale, for listings, teaching, and customer questions. A recording of one specific instrument can be requested with the order.",
        "伙伴可以获得用于上架、教学和回答客户问题的音阶录音。如需某一只具体乐器的录音，可以随订单提出。",
      ),
      meta: s(
        "High-resolution audio · Web audio · Video demonstrations · Note-by-note samples",
        "高解析音频 · 网页音频 · 视频示范 · 逐音样本",
      ),
    },
  ],
  withTitle: s("Who We Work With", "我们与谁合作"),
  withLead: s(
    "Serving different partners across the handpan field.",
    "服务手碟领域里不同位置的伙伴。",
  ),
  with: [
    {
      href: "/partnership/studios",
      image: "/images/mg/partner-studios.jpg",
      title: s("Handpan Studios", "手碟工作室"),
      body: s(
        "Stable multi-level stock, scale variety, optional branding, and after-sales that protect the studio’s own customer relationship.",
        "稳定的多层库存、丰富音阶、可选品牌化，以及能保护工作室与客户关系的售后。",
      ),
    },
    {
      href: "/partnership/healing",
      image: "/images/mg/partner-healing.jpg",
      title: s("Healing & Therapy Centers", "疗愈与治疗中心"),
      body: s(
        "A curated set for therapeutic work, consistent sound for meditation programs, maintenance support, and pricing for institutional orders.",
        "面向疗愈工作的精选组合、适合冥想课程的一致音色、养护支持，以及机构订单价格。",
      ),
    },
    {
      href: "/partnership/educators",
      image: "/images/mg/partner-teachers.jpg",
      title: s("Teachers & Educators", "教师与教育者"),
      body: s(
        "Beginner instruments for learning, educational pricing, scale advice for a teaching path, and a route for students to upgrade.",
        "适合学习的入门乐器、教育价格、教学路径上的音阶建议，以及学员升级的路径。",
      ),
    },
    {
      href: "/partnership/online",
      image: "/images/mg/partner-sellers.jpg",
      title: s("Online Sellers", "线上卖家"),
      body: s(
        "Dropshipping and fulfillment, no warehouse of your own, steady availability, international shipping, and a library of listing assets.",
        "一件代发与履约、无需自建仓库、供货稳定、国际运输，以及上架素材库。",
      ),
    },
    {
      href: "/partnership/artists",
      image: "/images/mg/partner-artists.jpg",
      title: s("Influencers & Artists", "创作者与艺术家"),
      body: s(
        "Performance-grade instruments, custom scale and finish options, and a long instrument relationship rather than a one-off sale.",
        "演出级乐器、可定制的音阶与表面，以及长期的乐器关系，而不是一次性买卖。",
      ),
    },
    {
      href: "/partnership/oem",
      image: "/images/mg/partner-oem.jpg",
      title: s("OEM & Large-Scale Partners", "OEM 与大批量伙伴"),
      body: s(
        "Custom runs, white-label manufacturing, quality records your team can audit, and capacity that can grow with the order.",
        "定制批次、白牌制造、可供你的团队核对的质检记录，以及能随订单增长的产能。",
      ),
    },
  ],
  processTitle: s("Our Manufacturing System", "我们的制造体系"),
  processLead: s(
    "A set process so stability is checked at every stage.",
    "每个阶段都有固定流程，保证稳定。",
  ),
  process: [
    {
      title: s("Manufacturing", "制造"),
      body: s(
        "Production starts in our factory or with a vetted maker. Shell forming, note placement, and the first tuning follow a written procedure.",
        "生产从我们的工厂或经过筛选的制作者开始。壳体成型、音位排布与初次调音都按书面流程进行。",
      ),
    },
    {
      title: s("Selection & Refinement", "筛选与精修"),
      body: s(
        "Each instrument is heard by the team. Tuning is refined, harmonics are balanced, and anything that misses the standard stops here.",
        "团队会逐只试听。调音会被精修，和声会被平衡，未达标的乐器不会进入下一阶段。",
      ),
    },
    {
      title: s("Quality Control", "质量控制"),
      body: s(
        "A multi-point check covers tuning accuracy, clarity, sustain, and the physical build. Results are written down so a batch can be traced.",
        "多点检验覆盖音准、清晰度、延音与实物做工。结果会记录下来，以便追溯批次。",
      ),
    },
    {
      title: s("Packaging & Fulfillment", "包装与交付"),
      body: s(
        "Approved instruments are packed with protection and care notes, prepared to the partner’s specification, and shipped through the logistics network.",
        "通过的乐器用防护材料与养护说明包装，按伙伴规格备货，再经物流网络发出。",
      ),
    },
    {
      title: s("Long-Term Support", "长期支持"),
      body: s(
        "After delivery we stay available for maintenance guidance, technical questions, replacement support, and scale advice.",
        "交付之后，我们继续提供养护指导、技术问题、替换支持与音阶建议。",
      ),
    },
  ],
  proofTitle: s("Proven Capability", "可被验证的能力"),
  proofLead: s(
    "Figures from the current partnership operation.",
    "来自当前合作业务的数字。",
  ),
  proof: [
    {
      value: 2400,
      decimals: 0,
      suffix: s("+", "+"),
      label: s("Annual Production Capacity", "年产能"),
      body: s(
        "Instruments manufactured and quality-tested each year across our facility and partner network.",
        "每年在我们的工厂与合作网络中制造并完成质检的乐器数量。",
      ),
    },
    {
      value: 85,
      decimals: 0,
      suffix: s("+", "+"),
      label: s("Active Partnership Relationships", "活跃合作关系"),
      body: s(
        "Studios, educators, online sellers, therapy centers, and OEM partners in Europe and beyond.",
        "欧洲及其他地区的工作室、教育者、线上卖家、疗愈中心与 OEM 伙伴。",
      ),
    },
    {
      value: 8,
      decimals: 0,
      suffix: s(" Years", " 年"),
      label: s("Manufacturing Experience", "制造经验"),
      body: s(
        "Hands-on work in handpan production, tuning refinement, and supply.",
        "在手碟生产、调音精修与供应上的实际经验。",
      ),
    },
    {
      value: 98.5,
      decimals: 1,
      suffix: s("%", "%"),
      label: s("Quality Approval Rate", "质检通过率"),
      body: s(
        "First-pass approvals that show how tightly the build is held before anything ships.",
        "一次通过的比例，说明发货前制作被控制到什么程度。",
      ),
    },
    {
      value: 45,
      decimals: 0,
      suffix: s("+", "+"),
      label: s("Scale Configurations", "音阶配置"),
      body: s(
        "Standard and extended options across musical styles and therapeutic use.",
        "覆盖不同音乐风格与疗愈用途的标准及加长选项。",
      ),
    },
    {
      value: 18,
      decimals: 0,
      suffix: s("", ""),
      label: s("Countries in the Delivery Network", "配送网络覆盖的国家"),
      body: s(
        "Logistics and customs relationships for delivery across European and wider markets.",
        "面向欧洲及更广市场的物流与清关关系。",
      ),
    },
  ],
  processImageAlt: s("Handpan on the workshop bench", "工作台上的手碟"),
  closeTitle: s("Start a Partnership Conversation", "开始一次合作对话"),
  closeBody: s(
    "Whether you are a studio seeking reliable supply, an educator building a teaching program, or an established brand exploring OEM opportunities, we welcome the opportunity to understand your needs and explore how we can support your success.",
    "无论你是在找稳定供应的工作室、在建立教学项目的教育者，还是在探索 OEM 的成熟品牌，我们都欢迎先了解你的需求，再看如何支持你的成功。",
  ),
  checks: [
    s("No minimum order requirements for initial conversations", "初次沟通不设最低起订量"),
    s("Tailored partnership models based on your business structure", "按你的业务结构定制合作模式"),
    s("Transparent communication and realistic timelines", "沟通透明，时间预期现实"),
  ],
  closePrimary: s("Explore Partnership Options", "了解合作方式"),
  closeSecondary: s("Contact Our Team", "联系团队"),
  notes: [
    {
      title: s("Response Time", "回复时间"),
      body: s(
        "We respond to partnership inquiries within 24-48 hours on business days. Complex project discussions may require additional preparation time.",
        "合作询盘会在工作日 24–48 小时内回复。复杂项目讨论可能需要额外准备时间。",
      ),
    },
    {
      title: s("Confidentiality", "保密"),
      body: s(
        "All partnership discussions are treated with confidentiality. Your business model, volume requirements, and custom specifications remain private.",
        "所有合作讨论均保密处理。你的商业模式、数量需求与定制规格会保持私密。",
      ),
    },
    {
      title: s("Next Steps", "下一步"),
      body: s(
        "After initial contact, we will schedule a conversation to understand your specific needs, discuss available options, and outline a partnership framework.",
        "初步联系后，我们会安排沟通，了解你的具体需求、讨论可行选项，并勾勒合作框架。",
      ),
    },
  ],
};
