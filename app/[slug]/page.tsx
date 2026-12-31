import { VisitTools } from "../visit-tools";
import { Home, Row, Faq, Directory } from "../ui";
import {
  articles,
  route,
  aesthetic,
  beautyCall,
  tech,
  landscape,
  portrait,
  ig,
  city,
  full,
  tel,
  address,
  nhi,
  map,
  name,
} from "../data";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
const pages: Record<string, string> = {
  visit: "皮膚科門診",
  doctor: "蕭嘉蓉醫師",
  treatments: "療程與設備",
  cases: "療程案例",
  b: "日光靜物",
  c: "墨綠肖像",
};
export function generateStaticParams() {
  return [
    ...Object.keys(pages),
    ...tech.map((t) => t.slug),
    ...articles.map((a) => a.slug),
  ].map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    t = tech.find((i) => i.slug === slug),
    a = articles.find((i) => i.slug === slug),
    title = t?.title || a?.title || pages[slug],
    description = t?.lead || a?.lead || name + "｜" + title;
  return {
    title,
    description,
    alternates: { canonical: ["b", "c"].includes(slug) ? "/" : "/" + slug },
    openGraph: {
      title,
      description,
      images: ["/" + (landscape || "hero.webp")],
      url: "/" + slug,
      locale: "zh_TW",
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    t = tech.find((i) => i.slug === slug),
    a = articles.find((i) => i.slug === slug);
  if (["b", "c"].includes(slug)) return <Home variant={slug} />;
  if (!t && !a && !Object.hasOwn(pages, slug)) notFound();
  return (
    <>
      <article>
        <a className="source" href={route("/")}>
          首頁　／　{name}
        </a>
        <div className="eyebrow">
          {(t ? "TREATMENT · " + t.group : "") ||
            a?.tag ||
            (
              {
                doctor: "PHYSICIAN",
                treatments: "TREATMENTS",
                cases: "CASE JOURNAL",
                visit: "DERMATOLOGY",
                compare: "TECHNOLOGY",
              } as Record<string, string>
            )[slug]}
        </div>
        <h1>{t?.title || a?.title || pages[slug]}</h1>
        {a && (
          <>
            <p>{a.lead}</p>
            {a.body.map(([h, p]) => (
              <section key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </section>
            ))}
            <p className="reference">
              延伸閱讀　
              <a className="source" href={a.src} target="_blank" rel="noreferrer">
                {a.by} ↗
              </a>
              <br />
              來源日期　<time dateTime={a.date}>{a.date}</time>
            </p>
          </>
        )}
        {slug === "treatments" && (
          <>
            <p>
              依技術類別瀏覽診所公開介紹的項目。點選名稱，查看諮詢前可以先了解的問題。
            </p>
            <Directory />
            <Row title="療程案例" url="/cases" />
          </>
        )}
        {slug === "cases" && (
          <section className="case-note">
            <h3>案例整理中</h3>
            <p>
              目前沒有完成授權及審查、可供公開的案例。若想了解個人膚況與療程選擇，歡迎先洽醫美諮詢專線。
            </p>
            <a className="pill" href={beautyCall}>
              醫美諮詢　{aesthetic}
            </a>
            <Row title="術前術後照片怎麼看？" url="/#photo-guide" />
            <Row title="瀏覽療程與設備" url="/treatments" />
          </section>
        )}
        {t && (
          <>
            <p>{t.lead}</p>
            <h3>諮詢時可以問什麼？</h3>
            <p>{t.ask}</p>
            <p>
              請向醫師確認適用範圍、可能副作用、施作時間與恢復期。若有用藥、過敏或過往療程紀錄，可在諮詢時一併提供。
            </p>
            <div className="reference">
              實際{t.group === "注射" ? "產品規格" : "機型"}
              與原廠認證狀態待確認。
              <br />
              資料參考　
              <a className="source" href={t.url} target="_blank" rel="noreferrer">
                {t.source} ↗
              </a>
            </div>
            <a className="pill" href={beautyCall}>
              醫美諮詢　{aesthetic}
            </a>
            <Row title="所有療程與設備" url="/treatments" />
            <Row title="療程案例" url="/cases" />
          </>
        )}
        {slug === "visit" && (
          <>
            <p>
              {full}
              提供健保皮膚科門診。可先記下症狀第一次出現的日期、發生部位與近期使用的藥物，方便看診時討論。
            </p>
            <VisitTools />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-3">
              <a href={beautyCall} className="outline">
                醫美諮詢　{aesthetic}
              </a>
              <a
                className="source"
                href={city}
                target="_blank"
                rel="noreferrer"
              >
                電話來源／臺南觀光醫療網 ↗
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a href="tel:+88662645955" className="pill">
                電話洽詢　{tel}
              </a>
              <a className="source" href={nhi} target="_blank" rel="noreferrer">
                健保署資料 ↗
              </a>
            </div>
          </>
        )}
        {slug === "doctor" && (
          <>
            <div className={portrait ? "bio" : ""}>
              {portrait && (
                <img
                  className="portrait"
                  src={route("/" + portrait)}
                  alt="蕭嘉蓉醫師"
                />
              )}
              <div>
                <p>{full}　／　臺南市南區</p>
                <a
                  className="source"
                  href={ig}
                  target="_blank"
                  rel="noreferrer"
                >
                  醫師個人 Instagram · @chia_jung0628（未驗證）↗
                </a>
                <h3>皮膚科專科醫師</h3>
                <p>蕭嘉蓉醫師於民國 90 年（2001 年）通過皮膚科專科醫師甄審。</p>
                <a
                  className="source"
                  href="https://www.derma.org.tw/resources/content.php?id=77"
                  target="_blank"
                  rel="noreferrer"
                >
                  臺灣皮膚科醫學會甄審名單 ↗
                </a>
              </div>
            </div>
            <h3>與醫師討論肌膚變化</h3>
            <p>
              哪些變化最讓你在意？從什麼時候開始？看診前，把這兩個問題記下來。若遇到反覆出現、到診間卻已經消退的狀況，可以準備發作時的照片，向醫師說明。
            </p>
          </>
        )}
        <div className="mt-14">
          {slug !== "visit" && (
            <Row title="皮膚科門診與電話洽詢" url="/visit" />
          )}
          {a &&
            tech
              .filter((item) => item.need.some((id) => a.need.includes(id)))
              .slice(0, 2)
              .map((item) => (
                <Row key={item.slug} title={item.title} url={"/" + item.slug} />
              ))}
          {articles
            .filter(
              (b) =>
                b !== a && (!t || t.need.some((id) => b.need.includes(id))),
            )
            .slice(0, 2)
            .map((b) => (
              <Row title={b.title} url={"/" + b.slug} key={b.slug} />
            ))}
          <Row url="/#contact" title="聯絡診所" />
        </div>
      </article>
      {slug === "visit" && <Faq />}
    </>
  );
}
