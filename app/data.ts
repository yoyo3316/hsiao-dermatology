export const name = "蕭嘉蓉皮膚科診所",
  full = "蕭嘉蓉皮膚科專科診所",
  tel = "06-264-5955",
  address = "臺南市南區健康路一段415號1、2樓、417號1樓",
  map = "https://maps.app.goo.gl/FEFBg1uTqu3HFVYm7",
  facebook =
    "https://www.facebook.com/p/蕭嘉蓉皮膚科-醫美暨整形外科-100063692235422/?locale=zh_TW",
  nhi = "https://data.gov.tw/dataset/39283";
export const origin = process.env.SITE_URL || "http://localhost:3000";
export const concerns = [
  "細紋與老化",
  "臉部鬆弛",
  "雙下巴與輪廓",
  "毛孔與痘疤",
  "斑點與膚色不均",
  "乾燥與暗沉",
];
export const tech: string[][] = [];
export const articles: {
  slug: string;
  tag: string;
  title: string;
  lead: string;
  need: number[];
  body: string[][];
  src: string;
}[] = [];
export const faq = [
  [
    "第一次看診要帶什麼？",
    "建議攜帶健保卡、目前使用的藥物和保養品清單。若皮膚狀況時好時壞，也可帶著發作時的照片。",
  ],
  [
    "如何確認當天的看診時間？",
    "健保署列示週一至週六上午、下午及晚上有門診，週日休診。出發前請致電 06-264-5955 確認當日醫師、掛號方式與截止時間。",
  ],
  [
    "已預約還需要到櫃檯報到嗎？",
    "需要。請在預約最後報到時間前到櫃檯掛號。若已完成掛號後暫時離開，一診建議提前 5 至 6 號返回。",
  ],
  [
    "可以直接指定儀器嗎？",
    "不同儀器的核准用途和限制各異。請先向診所確認服務內容，並由醫師評估膚況、用藥與個人病史。",
  ],
];

export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const pagesPreview = true;
export function route(url: string) {
  if (!base || !url.startsWith("/")) return url;
  const path = url.split(/[?#]/)[0];
  return (
    base +
    path +
    (path === "/" || path.includes(".") ? "" : "/") +
    url.slice(path.length)
  );
}
