import type { Locale } from "@/i18n/config";

export type Category =
  | "beginner"
  | "flagship"
  | "master"
  | "accessories"
  | "custom";

type Copy = Record<Locale, string>;

const s = (en: string, zh: string): Copy => ({ en, zh });

export type Product = {
  slug: string;
  price: number;
  compareAt?: number;
  category: Category;
  notes: number | null;
  frequency: "440 Hz" | "432 Hz" | null;
  material: "stainless" | null;
  image: string;
  inStock: boolean;
  name: Copy;
  summary: Copy;
  description: Copy;
};

export const categories: { slug: Category; label: Copy; blurb: Copy }[] = [
  {
    slug: "beginner",
    label: s("Beginner Handpans", "入门手碟"),
    blurb: s(
      "Stable tuning, easy to play, and priced for teaching studios and first instruments. 8–10 notes on standard scales.",
      "音准稳定、易于上手，适合教学工作室与第一台乐器。标准音阶，8–10 音。",
    ),
  },
  {
    slug: "flagship",
    label: s("Flagship Extended Handpans", "旗舰加长手碟"),
    blurb: s(
      "12–18 note instruments for performers, healing rooms, and advancing players who need a wider melodic range.",
      "12–18 音，面向演奏者、疗愈空间，以及需要更宽音域的进阶乐手。",
    ),
  },
  {
    slug: "master",
    label: s("Master Extended Handpans", "大师加长手碟"),
    blurb: s(
      "19–22 note layouts for professional range, complex harmony, and partners who sell a top tier.",
      "19–22 音布局，面向专业音域、复杂和声，以及需要顶层产品的伙伴。",
    ),
  },
  {
    slug: "custom",
    label: s("Custom Handpans", "定制手碟"),
    blurb: s(
      "Scales, finishes, engraving, and packaging built around a partner brief. Sampling comes before the production run.",
      "按伙伴需求定制音阶、表面、刻字与包装。量产之前先打样确认。",
    ),
  },
  {
    slug: "accessories",
    label: s("Handpan Accessories", "手碟配件"),
    blurb: s(
      "Cases, bags, and care pieces that travel with the instrument from workshop to studio.",
      "琴盒、琴包与养护配件，陪伴乐器从工坊到工作室。",
    ),
  },
];

export const products: Product[] = [
  {
    slug: "d-kurd-10",
    price: 1250,
    category: "beginner",
    notes: 10,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-1.jpg",
    inStock: true,
    name: s("D Kurd 10 Notes 440", "D Kurd 10 音 440"),
    summary: s(
      "Stainless steel handpan in D Kurd, ten notes, tuned to 440 Hz.",
      "不锈钢手碟，D Kurd 音阶，十音，440 Hz。",
    ),
    description: s(
      "A clear first professional instrument for studios that teach and sell. The D Kurd layout is familiar to new players, and every shell in this run is checked for tuning, sustain, and finish before it is released to a partner.",
      "适合教学与零售工作室的第一台专业乐器。D Kurd 布局对初学者友好。每一只琴在交给伙伴之前，都会核对音准、延音与表面。",
    ),
  },
  {
    slug: "d-kurd-14",
    price: 1775,
    category: "flagship",
    notes: 14,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-5.jpg",
    inStock: true,
    name: s("D Kurd 14 Notes", "D Kurd 14 音"),
    summary: s(
      "Extended D Kurd with fourteen notes for students moving past the first scale.",
      "十四音加长 D Kurd，适合越过入门音阶的学员。",
    ),
    description: s(
      "The fourteen-note Kurd keeps the voice students already know and adds room for longer phrases. It is the step most teaching studios request after the ten-note model.",
      "十四音 Kurd 保留学员已经熟悉的音色，并留出更长乐句的空间。这是多数教学工作室在十音型号之后最常追加的一档。",
    ),
  },
  {
    slug: "d-aegean-18",
    price: 2500,
    category: "flagship",
    notes: 18,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-2.jpg",
    inStock: true,
    name: s("D Aegean 18 Notes", "D Aegean 18 音"),
    summary: s(
      "Eighteen-note Aegean voice for performance and therapeutic sessions.",
      "十八音 Aegean，面向演奏与疗愈场景。",
    ),
    description: s(
      "Aegean layouts ask for careful note placement so the extra tones stay quiet when they are not played. This eighteen-note model is built for partners who need one instrument to cover both concert and session work.",
      "Aegean 布局需要精确的音位，让未敲击的音保持安静。这只十八音乐器面向同时做演出与疗程的伙伴。",
    ),
  },
  {
    slug: "f-pygmy-21",
    price: 3050,
    category: "master",
    notes: 21,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-3.jpg",
    inStock: true,
    name: s("F# Pygmy 21 Notes", "F# Pygmy 21 音"),
    summary: s(
      "A twenty-one note Pygmy for players who want a deep, compact scale at full range.",
      "二十一音 Pygmy，给需要深沉、紧凑且音域完整的演奏者。",
    ),
    description: s(
      "Pygmy at this note count is a master-extended build. Shell geometry, note size, and cross-talk are checked together so the low fundamental stays stable when the upper notes are added.",
      "这个音数的 Pygmy 属于大师加长制作。壳体结构、音位尺寸与串音会一起检验，保证低音根基在增加高音后仍然稳定。",
    ),
  },
  {
    slug: "c-harmonic-minor-22",
    price: 3286,
    category: "master",
    notes: 22,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-4.jpg",
    inStock: true,
    name: s("C Harmonic Minor 22 Notes", "C 和声小调 22 音"),
    summary: s(
      "Twenty-two note harmonic minor for advanced repertoire and recording.",
      "二十二音和声小调，面向进阶曲目与录音。",
    ),
    description: s(
      "Harmonic minor gives partners a more narrative scale than the common Kurd and Aegean sets. The twenty-two note layout is documented note by note before shipment.",
      "和声小调比常见的 Kurd 与 Aegean 更有叙事感。二十二音布局在发货前会逐音记录。",
    ),
  },
  {
    slug: "f-aeolian-21",
    price: 3050,
    category: "custom",
    notes: 21,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-6.jpg",
    inStock: true,
    name: s("F#3 Aeolian 21 Notes", "F#3 Aeolian 21 音"),
    summary: s(
      "Aeolian layout at twenty-one notes, available as a repeatable custom specification.",
      "二十一音 Aeolian，可作为可重复生产的定制规格。",
    ),
    description: s(
      "Studios that already teach Aeolian can lock this layout as their house scale. Once the sample is approved, later batches follow the same note map and finish.",
      "已经在教 Aeolian 的工作室可以把这套布局定为自己的常用音阶。样品确认后，后续批次沿用同一音位图与表面。",
    ),
  },
  {
    slug: "a3-major-22",
    price: 3250,
    category: "custom",
    notes: 22,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-2.jpg",
    inStock: true,
    name: s("A3 Major 22 Notes", "A3 大调 22 音"),
    summary: s(
      "A bright major-scale instrument for partners who need something outside the minor catalog.",
      "明亮的大调乐器，给需要小调目录之外选择的伙伴。",
    ),
    description: s(
      "Major layouts are less common on the handpan and need their own tuning plan. This twenty-two note A major is held as a custom specification with the same quality record as the standard scales.",
      "大调在手碟上较少见，需要单独的调音方案。这只二十二音 A 大调按定制规格管理，质检记录与标准音阶相同。",
    ),
  },
  {
    slug: "hs-d9-standard",
    price: 1200,
    compareAt: 1500,
    category: "beginner",
    notes: 9,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-1.jpg",
    inStock: true,
    name: s("HS-D9 Standard", "HS-D9 标准"),
    summary: s(
      "Nine-note stainless model for entry programs and first studio stock.",
      "九音不锈钢型号，适合入门课程与工作室的首批库存。",
    ),
    description: s(
      "The D9 is the simplest instrument in the range: fewer notes, a stable shell, and a price that lets a studio put several instruments in a teaching room.",
      "D9 是系列里最简洁的一只：音数更少、壳体稳定，价格让工作室可以在教室里同时放数台。",
    ),
  },
  {
    slug: "hs-c9-harmony",
    price: 1250,
    compareAt: 1550,
    category: "beginner",
    notes: 9,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-5.jpg",
    inStock: true,
    name: s("HS-C9 Harmony", "HS-C9 和声"),
    summary: s(
      "A nine-note companion to the D9, tuned for a slightly different teaching color.",
      "与 D9 配套的九音乐器，音色略有不同，方便教学对比。",
    ),
    description: s(
      "Studios often keep the C9 next to the D9 so students can hear two stable beginner voices before they move to an extended layout.",
      "工作室常把 C9 与 D9 放在一起，让学员在进入加长布局之前先听清两种稳定的入门音色。",
    ),
  },
  {
    slug: "hs-e15-pro",
    price: 2200,
    compareAt: 2800,
    category: "flagship",
    notes: 15,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-6.jpg",
    inStock: true,
    name: s("HS-E15 Pro", "HS-E15 专业"),
    summary: s(
      "Fifteen-note flagship for players who have outgrown a nine or ten note pan.",
      "十五音旗舰，适合已经超出九音或十音的演奏者。",
    ),
    description: s(
      "The E15 sits in the middle of the extended range: enough notes for performance, without the build time of a twenty-one note master instrument.",
      "E15 位于加长音域的中段：足够演出，又不需要二十一音大师琴那样的制作周期。",
    ),
  },
  {
    slug: "hs-a17-elite",
    price: 2800,
    compareAt: 3500,
    category: "flagship",
    notes: 17,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-3.jpg",
    inStock: true,
    name: s("HS-A17 Elite", "HS-A17 精英"),
    summary: s(
      "Seventeen-note elite model for advanced students and small stage work.",
      "十七音精英型号，面向高阶学员与小型舞台。",
    ),
    description: s(
      "Partners use the A17 when a customer wants a flagship instrument that is still lighter to learn than a full master layout.",
      "当客户想要旗舰乐器、又不想直接上手完整大师布局时，伙伴会推荐 A17。",
    ),
  },
  {
    slug: "hs-x21-symphony",
    price: 3500,
    compareAt: 4200,
    category: "master",
    notes: 21,
    frequency: "440 Hz",
    material: "stainless",
    image: "/images/pan-4.jpg",
    inStock: true,
    name: s("HS-X21 Symphony", "HS-X21 交响"),
    summary: s(
      "Twenty-one note master instrument for the top of a partner’s catalogue.",
      "二十一音大师琴，放在伙伴目录的最上层。",
    ),
    description: s(
      "Symphony is the wide-range house model: a long note map, a documented tuning sheet, and the same after-sales path as the rest of the catalogue.",
      "Symphony 是音域最宽的常备型号：完整音位图、书面调音记录，以及与目录中其他乐器相同的售后路径。",
    ),
  },
  {
    slug: "hs-bag-pro",
    price: 85,
    compareAt: 120,
    category: "accessories",
    notes: null,
    frequency: null,
    material: null,
    image: "/images/bag.jpg",
    inStock: true,
    name: s("HS-Bag Pro", "HS-Bag Pro 专业琴包"),
    summary: s(
      "Padded professional bag for studio stock and customer add-on sales.",
      "加厚专业琴包，适合工作室备货，也可作为客户加购。",
    ),
    description: s(
      "The bag is cut for a standard handpan shell, with padding for lesson travel and a simple shape that packs into a studio cupboard. It is sold on its own or beside any instrument order.",
      "琴包按标准手碟壳体裁剪，内衬适合上课携带，外形也方便放进工作室柜中。可单独购买，也可跟乐器订单一起出。",
    ),
  },
];

export function getProduct(slug: string) {
  return products.find((item) => item.slug === slug);
}

export function categoryLabel(slug: Category, locale: Locale) {
  return categories.find((item) => item.slug === slug)?.label[locale] ?? slug;
}
