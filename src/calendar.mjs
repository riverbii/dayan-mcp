/**
 * Dayan (大衍) Traditional East Asian Calendar, Lunar/GanZhi & 27-Mansion Sukuyo Engine
 * Zero external dependencies. Deterministic astronomical & classical tables.
 *
 * Disclaimer: Cultural research, classical calendar reference, and entertainment only.
 * Web tools & full 160-classic offline library: https://dayan.bixialab.com/
 */

export const ORDER28 = [
  "角", "亢", "氐", "房", "心", "尾", "箕", "斗", "牛", "女", "虚", "危",
  "室", "壁", "奎", "娄", "胃", "昴", "毕", "觜", "参", "井", "鬼", "柳",
  "星", "张", "翼", "轸",
];

export const ORDER27 = [
  "角", "亢", "氐", "房", "心", "尾", "箕", "斗", "女", "虚", "危",
  "室", "壁", "奎", "娄", "胃", "昴", "毕", "觜", "参", "井", "鬼", "柳",
  "星", "张", "翼", "轸",
];

// Japanese Sukuyo-do & standard East Asian 27-mansion monthly start table
// (derived from Taisho Tripitaka Xiuyao Jing / 宿曜経)
const MONTH_START_27 = ["室", "奎", "胃", "毕", "参", "鬼", "张", "角", "氐", "心", "斗", "虚"].map((n) =>
  ORDER27.indexOf(n)
);

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const ZODIAC_EN = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"];
const ZODIAC_ZH = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];

const XIU_YAO = {
  角: "木", 斗: "木", 奎: "木", 井: "木", 亢: "金", 牛: "金", 娄: "金", 鬼: "金",
  氐: "土", 女: "土", 胃: "土", 柳: "土", 房: "日", 虚: "日", 昴: "日", 星: "日",
  心: "月", 危: "月", 毕: "月", 张: "月", 尾: "火", 室: "火", 觜: "火", 翼: "火",
  箕: "水", 壁: "水", 参: "水", 轸: "水",
};

const XIU_JI = {
  角: "吉", 亢: "凶", 氐: "凶", 房: "吉", 心: "凶", 尾: "吉", 箕: "吉", 斗: "吉",
  牛: "凶", 女: "凶", 虚: "凶", 危: "凶", 室: "吉", 壁: "吉", 奎: "凶", 娄: "吉",
  胃: "吉", 昴: "凶", 毕: "吉", 觜: "凶", 参: "吉", 井: "吉", 鬼: "凶", 柳: "凶",
  星: "凶", 张: "吉", 翼: "凶", 轸: "吉",
};

export const MANSION_META = {
  角: { hant: "角", ja: "角宿", kana: "かくしゅく", ko: "각수", en: "Horn (Jiao)" },
  亢: { hant: "亢", ja: "亢宿", kana: "こうしゅく", ko: "항수", en: "Neck (Kang)" },
  氐: { hant: "氐", ja: "氐宿", kana: "ていしゅく", ko: "저수", en: "Root (Di)" },
  房: { hant: "房", ja: "房宿", kana: "ぼうしゅく", ko: "방수", en: "Room (Fang)" },
  心: { hant: "心", ja: "心宿", kana: "しんしゅく", ko: "심수", en: "Heart (Xin)" },
  尾: { hant: "尾", ja: "尾宿", kana: "びしゅく", ko: "미수", en: "Tail (Wei)" },
  箕: { hant: "箕", ja: "箕宿", kana: "きしゅく", ko: "기수", en: "Winnowing Basket (Ji)" },
  斗: { hant: "斗", ja: "斗宿", kana: "としゅく", ko: "두수", en: "Dipper (Dou)" },
  女: { hant: "女", ja: "女宿", kana: "じょしゅく", ko: "녀수", en: "Girl (Nü)" },
  虚: { hant: "虛", ja: "虚宿", kana: "きょしゅく", ko: "허수", en: "Emptiness (Xu)" },
  危: { hant: "危", ja: "危宿", kana: "きしゅく", ko: "위수", en: "Rooftop (Wei)" },
  室: { hant: "室", ja: "室宿", kana: "しつしゅく", ko: "실수", en: "Encampment (Shi)" },
  壁: { hant: "壁", ja: "壁宿", kana: "へきしゅく", ko: "벽수", en: "Wall (Bi)" },
  奎: { hant: "奎", ja: "奎宿", kana: "けいしゅく", ko: "규수", en: "Legs (Kui)" },
  娄: { hant: "婁", ja: "婁宿", kana: "ろうしゅく", ko: "루수", en: "Bond (Lou)" },
  胃: { hant: "胃", ja: "胃宿", kana: "いしゅく", ko: "위수", en: "Stomach (Wei)" },
  昴: { hant: "昴", ja: "昴宿", kana: "ぼうしゅく", ko: "묘수", en: "Hairy Head (Mao)" },
  毕: { hant: "畢", ja: "畢宿", kana: "ひつしゅく", ko: "필수", en: "Net (Bi)" },
  觜: { hant: "觜", ja: "觜宿", kana: "ししゅく", ko: "자수", en: "Turtle Beak (Zui)" },
  参: { hant: "參", ja: "参宿", kana: "しんしゅく", ko: "삼수", en: "Three Stars (Shen)" },
  井: { hant: "井", ja: "井宿", kana: "せいしゅく", ko: "정수", en: "Well (Jing)" },
  鬼: { hant: "鬼", ja: "鬼宿", kana: "きしゅく", ko: "귀수", en: "Ghost (Gui)" },
  柳: { hant: "柳", ja: "柳宿", kana: "りゅうしゅく", ko: "류수", en: "Willow (Liu)" },
  星: { hant: "星", ja: "星宿", kana: "せいしゅく", ko: "성수", en: "Star (Xing)" },
  张: { hant: "張", ja: "張宿", kana: "ちょうしゅく", ko: "장수", en: "Extended Net (Zhang)" },
  翼: { hant: "翼", ja: "翼宿", kana: "よくしゅく", ko: "익수", en: "Wings (Yi)" },
  轸: { hant: "軫", ja: "軫宿", kana: "しんしゅく", ko: "진수", en: "Chariot (Zhen)" },
};

const HANT_TO_HANS = Object.fromEntries(
  Object.entries(MANSION_META).map(([hans, m]) => [m.hant, hans])
);

const REL_ORDER = ["荣", "衰", "安", "危", "成", "坏", "友", "亲"];
const REL_GROUP = {
  荣: { zh: "荣亲", ja: "栄親", ko: "영친", en: "Prosperity & Kinship (Ei-Shin)" },
  亲: { zh: "荣亲", ja: "栄親", ko: "영친", en: "Prosperity & Kinship (Ei-Shin)" },
  友: { zh: "友衰", ja: "友衰", ko: "우쇠", en: "Friendship & Waning (Yu-Sui)" },
  衰: { zh: "友衰", ja: "友衰", ko: "우쇠", en: "Friendship & Waning (Yu-Sui)" },
  安: { zh: "安坏", ja: "安壊", ko: "안괴", en: "Stability & Disruption (An-Kai)" },
  坏: { zh: "安坏", ja: "安壊", ko: "안괴", en: "Stability & Disruption (An-Kai)" },
  危: { zh: "危成", ja: "危成", ko: "위성", en: "Risk & Achievement (Ki-Sei)" },
  成: { zh: "危成", ja: "危成", ko: "위성", en: "Risk & Achievement (Ki-Sei)" },
  业: { zh: "业胎", ja: "業胎", ko: "업태", en: "Karma & Womb (Gyo-Tai)" },
  胎: { zh: "业胎", ja: "業胎", ko: "업태", en: "Karma & Womb (Gyo-Tai)" },
  命: { zh: "命之星", ja: "命", ko: "명", en: "Same Mansion (Mei)" },
};

const DIST_I18N = {
  近: { zh: "近距离", ja: "近距離", ko: "근거리", en: "Near" },
  中: { zh: "中距离", ja: "中距離", ko: "중거리", en: "Mid" },
  远: { zh: "远距离", ja: "遠距離", ko: "원거리", en: "Far" },
};

const EPOCH_UTC = Date.UTC(1970, 0, 1);
const XIU28_PHASE = 7; // 2024-01-01 = 毕 (index 18)
const DAY_GANZHI_EPOCH = 17; // 1970-01-01 = 辛巳 -> 2024-01-01 = 甲子 (0)

const CHINESE_CAL_FMT = new Intl.DateTimeFormat("en-US-u-ca-chinese", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function parseIsoDate(dateStr) {
  const m = String(dateStr || "").trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!m) throw new Error(`Invalid date "${dateStr}". Expected YYYY-MM-DD.`);
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) {
    throw new Error(`Calendar date out of range: ${dateStr}`);
  }
  if (y < 1901 || y > 2100) {
    throw new Error(`Year ${y} out of verified range (1901-2100).`);
  }
  return { y, m: mo, d, iso: `${String(y).padStart(4, "0")}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}` };
}

export function lunarOfDate(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d, 4, 0, 0)); // 12:00 Asia/Shanghai
  const parts = CHINESE_CAL_FMT.formatToParts(dt);
  const rawMonth = parts.find((p) => p.type === "month")?.value || "1";
  const isLeap = /bis$/i.test(rawMonth);
  const lunarMonth = Number(rawMonth.replace(/bis$/i, ""));
  const lunarDay = Number(parts.find((p) => p.type === "day")?.value || "1");
  const relatedYear = Number(parts.find((p) => p.type === "relatedYear")?.value || y);
  const yearIdx = ((relatedYear - 4) % 60 + 60) % 60;
  const yearGanZhi = STEMS[yearIdx % 10] + BRANCHES[yearIdx % 12];
  return {
    lunarYear: relatedYear,
    lunarMonth,
    lunarDay,
    isLeapMonth: isLeap,
    lunarText: `${isLeap ? "闰" : ""}${lunarMonth}月${lunarDay}日`,
    yearGanZhi,
    zodiacZh: ZODIAC_ZH[yearIdx % 12],
    zodiacEn: ZODIAC_EN[yearIdx % 12],
  };
}

export function normalizeMansionName(input) {
  const raw = String(input || "").trim().replace(/宿$/u, "");
  if (ORDER27.includes(raw)) return raw;
  if (HANT_TO_HANS[raw]) return HANT_TO_HANS[raw];
  if (raw === "牛") return "女"; // Standard 27-mansion substitution
  for (const [hans, meta] of Object.entries(MANSION_META)) {
    if (meta.ja === input || meta.kana === input || meta.ko === input || meta.en.toLowerCase() === raw.toLowerCase()) {
      return hans;
    }
  }
  return null;
}

export function sukuyoMansionOfDate(dateStr) {
  const { y, m, d, iso } = parseIsoDate(dateStr);
  const lunar = lunarOfDate(y, m, d);
  const startIdx = MONTH_START_27[(lunar.lunarMonth - 1) % 12];
  const idx = (startIdx + (lunar.lunarDay - 1)) % 27;
  const name = ORDER27[idx];
  const meta = MANSION_META[name];
  return {
    date: iso,
    lunar,
    mansion: {
      index: idx,
      zhHans: `${name}宿`,
      zhHant: `${meta.hant}宿`,
      ja: meta.ja,
      jaKana: meta.kana,
      ko: meta.ko,
      en: meta.en,
      key: name,
    },
    references: {
      webZh: "https://dayan.bixialab.com/sukuyo/",
      webJa: "https://dayan.bixialab.com/ja/sukuyo/",
      webKo: "https://dayan.bixialab.com/ko/sukuyo/",
      iosApp: "https://apps.apple.com/app/id6839524486",
    },
  };
}

function relationOneWay(srcIdx, dstIdx) {
  const n = 27;
  const d = ((dstIdx - srcIdx) % n + n) % n;
  if (d === 0) return { rel: "命", group: REL_GROUP["命"], dist: null, d };
  if (d === 9) return { rel: "业", group: REL_GROUP["业"], dist: null, d };
  if (d === 18) return { rel: "胎", group: REL_GROUP["胎"], dist: null, d };
  const k = ((d - 1 - Math.floor(d / 9)) % 8 + 8) % 8;
  const rel = REL_ORDER[k];
  const m = Math.min(d, n - d);
  const others = [];
  for (let x = 1; x < n; x++) {
    if (x === 9 || x === 18) continue;
    const kx = ((x - 1 - Math.floor(x / 9)) % 8 + 8) % 8;
    if (REL_ORDER[kx] === rel) others.push(Math.min(x, n - x));
  }
  others.sort((a, b) => a - b);
  const distKey = ["近", "中", "远"][others.indexOf(m)];
  return { rel, group: REL_GROUP[rel], dist: DIST_I18N[distKey], d };
}

function resolveMansionInput(input) {
  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(String(input || "").trim())) {
    const info = sukuyoMansionOfDate(input);
    return { key: info.mansion.key, fromDate: info.date, info };
  }
  const key = normalizeMansionName(input);
  if (!key) throw new Error(`Unrecognized date or 27-mansion name: "${input}"`);
  return { key, fromDate: null, info: null };
}

export function sukuyoCompatibility(personA, personB) {
  const a = resolveMansionInput(personA);
  const b = resolveMansionInput(personB);
  const ai = ORDER27.indexOf(a.key);
  const bi = ORDER27.indexOf(b.key);
  const aToB = relationOneWay(ai, bi);
  const bToA = relationOneWay(bi, ai);
  return {
    personA: { input: personA, key: a.key, ...MANSION_META[a.key], ...(a.fromDate ? { date: a.fromDate } : {}) },
    personB: { input: personB, key: b.key, ...MANSION_META[b.key], ...(b.fromDate ? { date: b.fromDate } : {}) },
    group: aToB.group,
    distance: aToB.dist,
    aViewsB: aToB.rel,
    bViewsA: bToA.rel,
    detailUrl: `https://dayan.bixialab.com/sukuyo/${encodeURIComponent(`${a.key}-${b.key}`)}/`,
    references: {
      webZh: "https://dayan.bixialab.com/sukuyo/",
      webJa: "https://dayan.bixialab.com/ja/sukuyo/",
      webKo: "https://dayan.bixialab.com/ko/sukuyo/",
      iosApp: "https://apps.apple.com/app/id6839524486",
    },
  };
}

export function dailyAlmanac(dateStr, birthDateStr = null) {
  const { y, m, d, iso } = parseIsoDate(dateStr);
  const days = Math.round((Date.UTC(y, m - 1, d) - EPOCH_UTC) / 86400000);
  const lunar = lunarOfDate(y, m, d);
  const dayGzIdx = ((days + DAY_GANZHI_EPOCH) % 60 + 60) % 60;
  const dayGanZhi = STEMS[dayGzIdx % 10] + BRANCHES[dayGzIdx % 12];
  const xiuIdx = ((days + XIU28_PHASE) % 28 + 28) % 28;
  const xiuName = ORDER28[xiuIdx];

  let personalTransit = null;
  if (birthDateStr) {
    const natal = sukuyoMansionOfDate(birthDateStr);
    const todayKey = xiuName === "牛" ? "女" : xiuName;
    const rel = relationOneWay(ORDER27.indexOf(todayKey), natal.mansion.index);
    personalTransit = {
      birthDate: natal.date,
      natalMansion: natal.mansion.zhHans,
      todayRelation: rel.rel,
      group: rel.group,
      distance: rel.dist,
    };
  }

  return {
    date: iso,
    lunar,
    dayGanZhi,
    valueMansion28: {
      name: `${xiuName}宿`,
      key: xiuName,
      luminary: XIU_YAO[xiuName],
      traditionalLuck: XIU_JI[xiuName],
    },
    ...(personalTransit ? { personalTransit } : {}),
    disclaimer: "Traditional East Asian calendar reference for cultural research and entertainment.",
    references: {
      almanac: "https://dayan.bixialab.com/almanac/",
      kangxi: "https://dayan.bixialab.com/kangxi/",
      iosApp: "https://apps.apple.com/app/id6839524486",
    },
  };
}
