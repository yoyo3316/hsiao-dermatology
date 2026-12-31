"use client";
import { useState, useRef, useEffect } from "react";
import {
  Search,
  CalendarDays,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Phone,
  Menu,
  X,
  ArrowLeft,
  MapPin,
  Clock3,
  ListOrdered,
  Plus,
  Check,
} from "lucide-react";
import {
  name,
  facebook,
  route,
  aesthetic,
  beautyCall,
  ig,
  city,
  landscape,
  portrait,
  full,
  address,
  map,
  tel,
  nhi,
  articles,
  concerns,
  tech,
  faq,
} from "./data";
import { queue } from "./visit-tools";
const call = "tel:+88662645955";
function Brand() {
  return (
    <a href={route("/")} className="brand">
      <img src={route("/icon.svg")} width="50" height="50" alt="" />
      <span>
        {name}
        <small>HSIAO DERMATOLOGY CLINIC</small>
      </span>
    </a>
  );
}
const nav = [
  ["醫師介紹", "/doctor"],
  ["療程設備", "/treatments"],
  ["肌膚需求", "/#needs"],
  ["衛教專欄", "/#journal"],
  ["療程案例", "/cases"],
  ["門診資訊", "/visit"],
];
const sub: Record<string, string[][]> = {};
const index = [
  ...nav,
  ...tech.map((t) => [t.title, "/" + t.slug, t.group + " " + t.lead]),
  ...articles.map((a) => [a.title, "/" + a.slug, a.tag + " " + a.lead]),
  ...concerns.map((v, i) => [v, "/?need=" + i + "#needs"]),
  ["蕭嘉蓉醫師", "/doctor"],
  ["一診候診進度", queue, "叫號 排隊"],
  ["門診時間與交通", "/visit#hours", "掛號 地圖 地址 台南"],
  ["聯絡診所", "/#contact", "電話 醫美專線 Facebook IG LINE"],
  ["常見問題", "/#faq"],
  ["如何閱讀術前術後照片", "/#photo-guide", "案例 對照"],
];
export function Header() {
  const dialog = useRef<HTMLDialogElement>(null),
    [mode, set] = useState(""),
    [q, query] = useState(""),
    [drop, show] = useState("");
  function open(v: string) {
    set(v);
    query("");
    show("");
    dialog.current?.showModal();
    if (v === "搜尋")
      requestAnimationFrame(() =>
        dialog.current?.querySelector("input")?.focus(),
      );
  }
  useEffect(() => {
    function close() {
      show("");
    }
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  const results = index.filter((i) =>
    i.join("").toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") show("");
        }}
      >
        <Brand />
        <nav>
          {nav.map(([v, url]) => (
            <div
              key={v}
              onMouseLeave={() => show("")}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) show("");
              }}
            >
              {sub[v] ? (
                <button
                  aria-expanded={drop === v}
                  onClick={(e) => {
                    e.stopPropagation();
                    show(drop === v ? "" : v);
                  }}
                >
                  {v}
                  <ChevronDown size={13} />
                </button>
              ) : (
                <a href={route(url)}>{v}</a>
              )}
              {drop === v && (
                <div className="pop">
                  {sub[v].map(([t, h]) => (
                    <a key={h} href={route(h)}>
                      {t}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="tools">
          <button aria-label="搜尋" onClick={() => open("搜尋")}>
            <Search size={22} />
          </button>
          <i />
          <button
            id="booking"
            className="pill"
            onClick={() => open("電話諮詢")}
          >
            <CalendarDays size={17} />
            電話諮詢
          </button>
          <button
            className="mobile"
            aria-label="選單"
            onClick={() => open("選單")}
          >
            <Menu />
          </button>
        </div>
      </header>
      <dialog
        ref={dialog}
        aria-label={mode}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div
          className="inside"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) dialog.current?.close();
          }}
        >
          <button
            className="close"
            aria-label="關閉"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h2>{mode}</h2>
          {mode === "搜尋" ? (
            <>
              <input
                autoFocus
                placeholder="搜尋診療項目、肌膚需求或文章"
                aria-label="搜尋內容"
                value={q}
                onChange={(e) => query(e.target.value)}
              />
              {!results.length && (
                <p>找不到相符內容，請更換關鍵字或致電診所。</p>
              )}
              {(q ? results : index.slice(6, 11)).map(([v, h]) => (
                <Row key={v + h} title={v} url={h} />
              ))}
            </>
          ) : mode === "選單" ? (
            [...nav, ["常見問題", "/#faq"], ["聯絡診所", "/#contact"]].map(
              ([v, h]) => <Row key={v + h} title={v} url={h} />,
            )
          ) : (
            <>
              <p>門診掛號與當日看診時段，請洽總機。</p>
              <a className="pill" href={call}>
                <Phone size={18} />
                總機　{tel}
              </a>
              <p>
                週一至週六　上午、下午、晚上
                <br />
                週日休診
              </p>
              <a className="outline mt-3" href={beautyCall}>
                醫美諮詢　{aesthetic}
              </a>
              <br />
              <a
                className="source"
                href={city}
                target="_blank"
                rel="noreferrer"
              >
                電話來源 · 臺南觀光醫療網 ↗
              </a>
              <Row title="查看一診候診進度" url={queue} />
              <Row title="看診時間與出發前清單" url="/visit#hours" />
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
export function Row({ title, url }: { title: string; url: string }) {
  const external = /^https?:\/\//.test(url);
  return (
    <a
      className="row"
      href={route(url)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {title}
      <ArrowUpRight size={19} />
    </a>
  );
}
export function Heading({ en, title }: { en: string; title: string }) {
  return (
    <div className="heading">
      <div className="eyebrow">{en}</div>
      <h2>{title}</h2>
    </div>
  );
}
const slides = [
  [
    "專業醫學，",
    "成就自然之美。",
    "HSIAO DERMATOLOGY",
    "探索療程",
    "/treatments",
  ],
  ["日常保養，", "從了解肌膚開始。", "SKIN JOURNAL", "閱讀專欄", "/#journal"],
  ["認識我們，", "蕭嘉蓉醫師。", "DERMATOLOGY", "醫師介紹", "/doctor"],
];
export function Home({ variant }: { variant: string }) {
  const [i, set] = useState(variant === "b" ? 1 : variant === "c" ? 2 : 0);
  const [l, t, en, btn, url] = slides[i];
  return (
    <div className={"design " + variant}>
      <section
        className={
          "hero slide" + i + (portrait && i !== 1 ? " with-photo" : "")
        }
        aria-label="品牌焦點"
      >
        <div className="visual">
          {[
            landscape || "hero.webp",
            "still.webp",
            portrait || "hero.webp",
          ].map((s, j) => (
            <picture key={j} aria-hidden={i !== j}>
              {j === 0 && portrait && landscape !== portrait && (
                <source
                  media="(max-width: 700px)"
                  srcSet={route("/" + portrait)}
                />
              )}
              <img
                className={i === j ? "on" : ""}
                fetchPriority={i === j ? "high" : "low"}
                src={route("/" + s)}
                alt={portrait && j !== 1 ? "蕭嘉蓉醫師" : ""}
              />
            </picture>
          ))}
        </div>
        {(!portrait || i === 1) && (
          <small className="art-note">
            {i === 1 ? "AI 靜物示意" : "AI 形象示意，非醫師本人"}
          </small>
        )}
        <div className="copy" aria-live="polite" key={i}>
          <div className="eyebrow">{en}</div>
          <h1>
            {l}
            <br />
            {t}
          </h1>
          <div className="actions">
            <a className="pill" href={route(url)}>
              {btn}
              <ArrowRight size={19} />
            </a>
            <button
              className="outline"
              onClick={() => document.getElementById("booking")?.click()}
            >
              <CalendarDays size={18} />
              電話諮詢
            </button>
          </div>
        </div>
        <div className="slider">
          <button aria-label="上一張" onClick={() => set((i + 2) % 3)}>
            <ArrowLeft size={19} />
          </button>
          <button aria-label="下一張" onClick={() => set((i + 1) % 3)}>
            <ArrowRight size={19} />
          </button>
          <span>0{i + 1}</span>
          <div>
            {slides.map((s, j) => (
              <button
                key={s[0]}
                aria-label={"第" + (j + 1) + "張"}
                aria-pressed={i === j}
                onClick={() => set(j)}
              />
            ))}
          </div>
          03
        </div>
        <a
          className="scroll"
          href={
            variant === "c"
              ? "#clinic"
              : variant === "b"
                ? "#journal"
                : "#needs"
          }
        >
          SCROLL
          <ChevronDown size={17} />
        </a>
      </section>
      {variant === "c" && <VisitIntro photo="" />}
      {variant === "b" && <Journal />}
      <Needs />
      <section className="wrap menu-tech">
        <Heading en="TREATMENTS" title="療程與設備" />
        <Directory />
      </section>
      {variant !== "c" && <VisitIntro />}
      {variant !== "b" && <Journal />}
      <PhotoGuide />
      <Faq />
    </div>
  );
}
function Face({ id }: { id: number }) {
  const path = [
    "M31 34q6 -4 12 0m-12 4q6 -4 12 0M14 35l5 3m-6 3h5m-3 6 5-3",
    "M14 52Q6 45 9 33m-5 6 5-7 4 8M59 52q8-7 5-19m-4 7 4-8 5 7",
    "M14 49Q36 86 58 49M36 63v8",
    "M22 44h1m4 2h1m-6 3h1m3 2h1m24-7h1m-6 2h1m4 3h1m-6 2h1",
    "M18 43q6-3 10 2t-4 5q-6-1-6-7m27 1 3-2 4 4-5 3z",
    "M55 13q-10 15 0 16q10-1 0-16M64 6q-6 10 0 11q7-1 0-11",
  ][id];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 74 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 32C13 8 26 4 37 4S61 11 59 32M16 34Q17 53 32 60Q37 63 42 60Q57 51 58 34M15 34Q14 24 31 18Q40 15 42 11Q43 20 51 23M21 31q4-3 10 0m10 0q5-3 10 0M21 36q4 4 9 0m12 0q4 4 9 0M36 37l-1 7 3 1m-7 6q5 3 11 0M26 57q1 10-8 13m29-13q-1 10 8 13" />
      <path strokeDasharray={id === 2 ? "2 3" : ""} d={path} />
    </svg>
  );
}
function PhotoGuide() {
  const steps = [
    [
      "拍攝條件",
      "角度、距離和光線相同嗎？",
      "例如比較下顎線時，頭部稍微抬高，就可能讓輪廓看起來不同。先看耳朵和鼻尖的相對位置，再留意光源、表情與妝容。",
    ],
    [
      "追蹤時間",
      "兩張照片相隔多久？",
      "留意照片標示的是當天、數週後，還是更長時間的追蹤。貼文發布日不一定是拍照日，沒有時間標記時，無法從照片推斷變化維持多久。",
    ],
    [
      "療程紀錄",
      "這段時間還做了什麼？",
      "確認原文是否提到療程次數、合併項目或居家照護。單一個案的照片無法預測你的結果，諮詢時也可以一併詢問風險與其他選擇。",
    ],
  ];
  const [step, choose] = useState(0);
  return (
    <section id="photo-guide" className="wrap">
      <Heading en="PHOTO GUIDE" title="術前術後照片怎麼看？" />
      <div className="guide-inner">
        <div className="steps" role="group" aria-label="選擇照片比較重點">
          {steps.map(([v], i) => (
            <button key={v} aria-pressed={step === i} onClick={() => choose(i)}>
              <span>0{i + 1}</span>
              {v}
            </button>
          ))}
        </div>
        <div className="guide-text" aria-live="polite">
          <h3>{steps[step][1]}</h3>
          <p>{steps[step][2]}</p>
          <a className="source" href={route("/visit#hours")}>
            查看就診準備清單 ↗
          </a>
        </div>
      </div>
    </section>
  );
}
function Needs() {
  const [pick, set] = useState(-1);
  useEffect(() => {
    let n = new URLSearchParams(location.search).get("need");
    if (n && /^[0-5]$/.test(n)) set(+n);
  }, []);
  return (
    <section id="needs" className="wrap">
      <Heading en="SKIN CONCERNS" title="依肌膚需求探索" />
      <p className="guide-note">
        選擇在意的部位或膚況，查看看診前可以準備的資訊。
      </p>
      <div className="needs">
        {concerns.map((v, j) => (
          <button
            key={v}
            aria-expanded={pick === j}
            onClick={() => set(j === pick ? -1 : j)}
          >
            <Face id={j} />
            {v}
          </button>
        ))}
      </div>
      {pick >= 0 && (
        <div aria-live="polite" className="selection">
          <h3>{concerns[pick]}</h3>
          <p>
            {
              [
                "想和醫師討論眼周或額頭的紋路嗎？可以先記下紋路在放鬆、微笑或皺眉時有什麼不同。",
                "你在意的是臉頰、嘴角，還是下顎線？若想帶照片到診間，請盡量選擇頭部角度和表情相近的照片。",
                "拍側面照時，抬頭或低頭都會改變下巴線條。自然平視，再比較同一側、相近距離的照片。",
                "同一處皮膚在側光和正面光下，陰影深淺會不同。可以記下最在意的部位，以及近期是否持續長痘。",
                "拍照時的光源和相機白平衡會影響膚色。可以帶同一地點、相近時段拍攝的原圖，和醫師討論變化。",
                "可以記下緊繃或脫屑出現的時間、近期更換的產品，以及洗臉後的感受。這些細節有時很難從照片看出。",
              ][pick]
            }
          </p>
          <Row title="術前術後照片怎麼看？" url="#photo-guide" />
          {tech
            .filter((t) => t.need.includes(pick))
            .map((t) => (
              <Row key={t.slug} title={t.title} url={"/" + t.slug} />
            ))}
          {articles
            .filter((a) => a.need.includes(pick))
            .map((a) => (
              <Row key={a.slug} title={a.title} url={"/" + a.slug} />
            ))}
          <Row title="皮膚科門診" url="/visit" />
        </div>
      )}
    </section>
  );
}
export function Faq() {
  return (
    <section className="wrap" id="faq">
      <Heading en="FAQ" title="常見問題" />
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={20} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
export function Directory() {
  const [group, set] = useState("全部");
  const filtered = tech.filter((t) => group === "全部" || t.group === group);
  return (
    <div className="directory">
      <div role="group" className="categories" aria-label="依技術篩選">
        {["全部", ...Array.from(new Set(tech.map((t) => t.group)))].map((v) => (
          <button key={v} aria-pressed={v === group} onClick={() => set(v)}>
            {v}
          </button>
        ))}
      </div>
      <div className="list" aria-live="polite">
        {filtered.map((t) => (
          <a key={t.slug} href={route("/" + t.slug)}>
            <small>{t.group}</small>
            {t.title}
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <p className="guide-foot">
        依診所公開介紹整理。實際提供項目、機型及費用請洽醫美專線{" "}
        <a href={beautyCall}>{aesthetic}</a>。
      </p>
    </div>
  );
}
function ContactLinks() {
  return (
    <>
      <a
        href={queue}
        target="_blank"
        rel="noreferrer"
        aria-label="門診叫號，查看一診候診進度（另開視窗）"
      >
        <ListOrdered />
        門診叫號
      </a>
      <a href={call}>
        <Phone />
        電話洽詢
      </a>
    </>
  );
}

export function Footer() {
  return (
    <>
      <footer id="contact">
        <div>
          <Brand />
          <p>
            {full}
            <br />
            健保特約醫事機構　3505330239
          </p>
        </div>
        <div>
          <h3>門診資訊</h3>
          <a href={call}>
            <Phone />
            門診總機　{tel}
          </a>
          <a href={beautyCall}>
            <Phone />
            醫美諮詢　{aesthetic}
          </a>
          <a href={map} target="_blank" rel="noreferrer">
            <MapPin />
            {address} ↗
          </a>
          <p>
            <Clock3 />
            週一至週六　上午、下午、晚上
            <br />
            週日休診，實際掛號時間請來電確認。
          </p>
        </div>
        <div>
          <div className="contact-actions">
            <ContactLinks />
          </div>
          <a
            className="source"
            href={facebook}
            target="_blank"
            rel="noreferrer"
          >
            診所 Facebook ↗
          </a>
          <a className="source" href={ig} target="_blank" rel="noreferrer">
            醫師個人 IG（未驗證）↗
          </a>
          <span className="line-state">LINE 官方帳號待確認</span>
          <a className="source" href={city} target="_blank" rel="noreferrer">
            電話來源 · 臺南觀光醫療網 ↗
          </a>
          <a className="source" href={nhi} target="_blank" rel="noreferrer">
            資料來源／健保署開放資料
          </a>
        </div>
      </footer>
      <div className="credit">
        {portrait
          ? "保養靜物為 AI 示意。"
          : "形象與靜物為 AI 示意，非患者或醫師。"}
        衛教內容供參考，不能取代診療。
      </div>
      <div className="dock mobile">
        <a href={route("/#contact")}>
          <MapPin />
          門診資訊
        </a>
        <ContactLinks />
      </div>
    </>
  );
}

function VisitIntro({ photo = portrait }: { photo?: string }) {
  return (
    <section id="clinic" className="feature">
      <img
        loading="lazy"
        src={route(photo ? "/" + photo : "/still.webp")}
        alt={photo ? "蕭嘉蓉醫師" : "AI 保養靜物示意"}
        className={photo ? "doctor-image" : ""}
      />
      <div>
        <Heading en="DERMATOLOGY" title="皮膚科門診" />
        <p>
          看診前，可以先記下肌膚變化的時間、部位，以及最近使用過的藥物和保養品。從這些日常細節開始，和醫師一起釐清最在意的問題。
        </p>
        <Row title="看診時間與就醫準備" url="/visit" />
        <Row title="查看一診候診進度" url={queue} />
        <Row title="瀏覽療程與設備" url="/treatments" />
        <Row title="認識蕭嘉蓉醫師" url="/doctor" />
      </div>
    </section>
  );
}
function Journal() {
  return (
    <section id="journal" className="wrap">
      <Heading en="SKIN JOURNAL" title="肌膚知識專欄" />
      <div className="list">
        {articles.map((a) => (
          <a key={a.slug} href={route("/" + a.slug)}>
            <small>{a.tag}</small>
            {a.title}
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
