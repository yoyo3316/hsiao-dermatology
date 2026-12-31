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
export const aesthetic = "06-263-4948",
  beautyCall = "tel:+88662634948",
  ig = "https://www.instagram.com/chia_jung0628/",
  city = "https://medicaltour-tainan.tncghb.gov.tw/medical/zh/hospital/43/",
  landscape = process.env.NEXT_PUBLIC_LANDSCAPE || "",
  portrait = process.env.NEXT_PUBLIC_PORTRAIT || "";
const interview =
  "https://www.tatlerasia.com/style/beauty/beautyskin-natural-sylfirmx-zh-hant";
export const tech = [
  {
    slug: "onda",
    title: "ONDA PRO 二代昂達超微波",
    group: "微波",
    need: [1, 2],
    lead: "診所於 2026 年 9 月在粉專介紹 ONDA PRO。依 DEKA 產品資料，設備使用 2.45 GHz 微波，與聚焦超音波的能量形式不同。",
    ask: "想討論下顎線時，可以先指出在意的位置。請醫師說明哪些部位符合器材核准用途、有哪些限制，以及如何評估皮膚和皮下組織。",
    source: "DEKA 產品資料",
    url: "https://dekalaser.com/products/onda-pro/",
  },
  {
    slug: "sylfirm",
    title: "矽谷電波 X",
    group: "電波",
    need: [3, 4],
    lead: "蕭嘉蓉醫師在 2024 年專訪中談到矽谷電波 X，診所 2026 年公開項目也列有這項療程。",
    ask: "若同時在意泛紅、斑點或痘疤，請先和醫師確認各自成因。諮詢時可詢問是否使用微針、如何處理術後紅腫，以及哪些保養品需要暫停。",
    source: "Tatler Asia 專訪 · 2024-01-10",
    url: interview,
  },
  {
    slug: "ultrasound",
    title: "二代渦漩音波",
    group: "音波",
    need: [1, 2],
    lead: "「二代渦漩音波」是診所公開清單使用的名稱。單看「二代」無法判斷實際機型、探頭或使用深度。",
    ask: "諮詢時可以詢問設備的許可證名稱、探頭種類和預計施作範圍，並請醫師說明哪些區域需要避開。",
    source: "診所 Facebook",
    url: facebook,
  },
  {
    slug: "thermage",
    title: "鳳凰電波",
    group: "電波",
    need: [0, 1],
    lead: "診所曾介紹鳳凰電波。討論電波療程時，除了儀器名稱，也要分清楚要評估的是細紋、皮膚鬆弛，或其他輪廓變化。",
    ask: "可以詢問接觸皮膚的探頭、溫度控制與可能的不適。若有植入式電子裝置，請事先告訴醫師。",
    source: "醫師 Instagram 公開貼文",
    url: "https://www.instagram.com/p/CdbSSQCBQqU/",
  },
  {
    slug: "focused-ultrasound",
    title: "美國極線音波",
    group: "音波",
    need: [1, 2],
    lead: "診所的公開療程清單列有美國極線音波。即使同屬音波，實際使用的設備和部位仍需要分別確認。",
    ask: "就診時可指出最在意的臉頰或下顎部位，並詢問治療層次、可能的觸痛或感覺變化，以及需要回診的情形。",
    source: "醫師 Instagram 公開貼文",
    url: "https://www.instagram.com/p/CdbSSQCBQqU/",
  },
  {
    slug: "injectables",
    title: "微整注射｜洢蓮絲與玻尿酸",
    group: "注射",
    need: [0, 2],
    lead: "診所曾介紹洢蓮絲與玻尿酸。兩者的材料與處理方式有別，討論時應確認實際產品與施作部位。",
    ask: "請帶上過去注射的產品名稱、日期與位置。事前可詢問材料能否移除、常見反應、血管相關風險及緊急聯絡方式。",
    source: "診所 Facebook",
    url: facebook,
  },
  {
    slug: "laser",
    title: "雷射與光療",
    group: "光療",
    need: [3, 4],
    lead: "診所公開項目包含飛梭雷射及脈衝光。脈衝光與雷射的光源不同，斑點、泛紅和凹疤也需要分開評估。",
    ask: "可以向醫師說明近期日曬、用藥、過去是否容易出現色素沉澱，並詢問治療後的防曬與照護安排。",
    source: "診所 Facebook",
    url: facebook,
  },
  {
    slug: "curejet",
    title: "CureJet 酷捷",
    group: "膚質",
    need: [3],
    lead: "診所曾公開介紹 CureJet 酷捷。若想了解痘疤處理方式，先釐清疤痕的形態和分布，比單看設備名稱更有幫助。",
    ask: "可詢問醫師操作方式、使用材料、是否合併其他處置，以及需要預留多少時間觀察皮膚反應。",
    source: "診所 Facebook",
    url: facebook,
  },
  {
    slug: "skin-care",
    title: "膚質照護｜海菲秀與煥膚",
    group: "膚質",
    need: [3, 5],
    lead: "海菲秀與煥膚都曾出現在診所公開清單中。清潔、去角質和保濕是不同的需求，建議先說明皮膚目前的感受。",
    ask: "若最近容易刺痛或脫屑，請告知醫師正在使用的酸類、外用藥和保養品，並詢問是否需要調整原有照護。",
    source: "診所 Facebook",
    url: facebook,
  },
];
export const articles = [
  {
    slug: "consultation",
    tag: "專訪筆記",
    title: "想改善膚況，先從哪個問題談起？",
    need: [0, 1, 2, 5],
    lead: "蕭嘉蓉醫師在 Tatler Asia 專訪中提到，忙碌的生活讓不少人難以維持保養習慣，到了診間，暗沉、斑點和細紋往往一起被提出。",
    body: [
      [
        "先選一件最在意的事",
        "試著把「看起來很累」說得更具體。是最近兩頰的顏色不均，還是微笑時眼尾的紋路？再描述它何時出現、是否反覆，以及自己嘗試過哪些方法。",
      ],
      [
        "把生活安排帶進諮詢",
        "專訪也談到消費者對恢復期和實證的重視。可以把下一次出差或重要活動的時間告訴醫師，詢問可能的反應、多久需要追蹤，以及暫時不做療程有哪些照護選擇。",
      ],
      [
        "看懂訪談的限制",
        "這篇訪談含品牌合作內容。個人經驗不能代表每個人的結果，也無法單獨證明設備適合某種膚況。",
      ],
    ],
    src: interview,
    by: "Tatler Asia 合作專訪",
    date: "2024-01-10",
  },
  {
    slug: "scar-guide",
    tag: "毛孔與痘疤",
    title: "痘痘還在長，什麼時候談痘疤？",
    need: [3],
    lead: "同一片臉頰上，可能同時有新冒出的痘痘、平坦的色印和凹凸的疤痕。看診時把這三件事分開描述，有助於討論處理順序。",
    body: [
      [
        "記下最近一次發炎的時間",
        "美國皮膚科醫學會指出，處理痘疤前通常先要控制持續發生的痤瘡，減少形成新疤的機會。若仍在治療，請帶著目前與過去使用的口服藥及外用藥紀錄。",
      ],
      [
        "同樣是疤，問題可能不同",
        "隆起與凹陷的疤痕需要不同的評估。除了外觀，也可以記下疼痛、搔癢和對日常生活的影響，請醫師解釋每個選項的限制及照護時間。",
      ],
    ],
    src: "https://www.aad.org/public/diseases/acne/derm-treat/scars/treatment",
    by: "美國皮膚科醫學會 · 痘疤諮詢與治療",
    date: "2023-12-08",
  },
  {
    slug: "pigment",
    tag: "斑點照護",
    title: "臉頰出現斑點，如何整理變化紀錄？",
    need: [4],
    lead: "顏色相近的斑點不一定有相同成因。以肝斑為例，醫師評估時可能會詢問日曬、荷爾蒙變化與用藥。",
    body: [
      [
        "用時間軸說明變化",
        "先記下最早出現的位置，再回想顏色何時變深、範圍是否擴大。若有不同時期的照片，可挑選角度與光線相近、未套用濾鏡的原圖，在診間給醫師參考。",
      ],
      [
        "別忽略日常防護",
        "日光可能使肝斑加深。除了遮蔭和寬邊帽，也可詢問含氧化鐵的有色防曬品是否適合自己，了解可見光防護與日常補擦方式。",
      ],
    ],
    src: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
    by: "美國皮膚科醫學會 · 肝斑診斷與治療",
    date: "2022-02-15",
  },
];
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
