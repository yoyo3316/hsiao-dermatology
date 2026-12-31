import { VisitTools } from "../visit-tools";
import { Home, Row, Faq, Compare } from "../ui";
import {
  articles,
  route,
  pagesPreview,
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
  onda: "ONDA PRO",
  ...(!pagesPreview ? { compare: "電波、音波與微波比較" } : {}),
  b: "日光靜物",
  c: "墨綠肖像",
};
export function generateStaticParams() {
  return [...Object.keys(pages), ...articles.map((a) => a.slug)].map(
    (slug) => ({ slug }),
  );
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    a = articles.find((i) => i.slug === slug),
    title = a?.title || pages[slug],
    description = a?.lead || name + "｜" + title;
  return {
    title,
    description,
    alternates: { canonical: ["b", "c"].includes(slug) ? "/" : "/" + slug },
    openGraph: {
      title,
      description,
      images: ["/hero.webp"],
      url: "/" + slug,
      locale: "zh_TW",
    },
  };
}
export default async function Page({ params }: Props) {
  const { slug } = await params,
    a = articles.find((i) => i.slug === slug);
  if (["b", "c"].includes(slug)) return <Home variant={slug} />;
  if (!a && !Object.hasOwn(pages, slug)) notFound();
  return (
    <>
      <article>
        <a className="source" href={route("/")}>
          首頁　／　{name}
        </a>
        <div className="eyebrow">
          {a?.tag ||
            (
              {
                doctor: "PHYSICIAN",
                onda: "EQUIPMENT",
                visit: "DERMATOLOGY",
                compare: "TECHNOLOGY",
              } as Record<string, string>
            )[slug]}
        </div>
        <h1>{a?.title || pages[slug]}</h1>
        {a && (
          <>
            <p>{a.lead}</p>
            {a.body.map(([h, p]) => (
              <section key={h}>
                <h3>{h}</h3>
                <p>{p}</p>
              </section>
            ))}
            <div className="mb-6">{a.tag}　·　肌膚衛教編輯稿，待醫師審閱</div>
            <a className="source" href={"https://www.aad.org/" + a.src}>
              原始資料／美國皮膚科醫學會 ↗
            </a>
          </>
        )}
        {slug === "compare" && (
          <>
            <p>
              選擇想了解的能量技術，比較原理與諮詢重點。以下是一般衛教草稿，並非診所設備或療程清單。
            </p>
            <Compare />
          </>
        )}
        {slug === "visit" && (
          <>
            <p>
              {full}
              提供健保皮膚科門診。可先記下症狀第一次出現的日期、發生部位與近期使用的藥物，方便看診時討論。
            </p>
            <VisitTools />
            <a href="tel:+88662645955" className="pill">
              電話洽詢　{tel}
            </a>
            　
            <a className="source" href={nhi}>
              健保署資料 ↗
            </a>
          </>
        )}
        {slug === "onda" && (
          <>
            <p>
              ONDA PRO
              官方認證診所名錄列有蕭嘉蓉皮膚科專科診所，地址為臺南市南區健康路一段
              417 號。
            </p>
            <a className="source" href="https://onda245.com/location.php">
              查看品牌認證名錄 ↗
            </a>
            <h3>預約前可以先確認什麼？</h3>
            <p>
              請先向診所確認目前服務項目、可預約時段及費用。就診時可以詢問醫師適用部位、可能風險、替代方案及照護方式。
            </p>
            {!pagesPreview && (
              <>
                <h3>技術原理</h3>
                <p>
                  DEKA 的產品資料列出 2.45 GHz
                  微波能量。微波和聚焦超音波的能量來源不同，不能直接以名稱判斷適合的治療方式。
                </p>
                <a
                  className="source"
                  href="https://dekalaser.com/products/onda-pro/"
                >
                  DEKA 原廠資料 ↗
                </a>
                <Row title="比較微波、電波與音波" url="/compare" />
              </>
            )}
          </>
        )}
        {slug === "doctor" && (
          <>
            <p>{full}　／　臺南市南區</p>
            <h3>皮膚科專科醫師</h3>
            <p>蕭嘉蓉醫師於民國 90 年（2001 年）通過皮膚科專科醫師甄審。</p>
            <a
              className="source"
              href="https://www.derma.org.tw/resources/content.php?id=77"
            >
              臺灣皮膚科醫學會甄審名單 ↗
            </a>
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
          {articles
            .filter((b) => b !== a)
            .slice(0, 2)
            .map((b) => (
              <Row title={b.title} url={"/" + b.slug} key={b.slug} />
            ))}
          {pagesPreview ? (
            <Row url="/#contact" title="聯絡診所" />
          ) : (
            <Row url="/#needs" title="依肌膚需求探索" />
          )}
        </div>
      </article>
      {slug === "visit" && <Faq />}
    </>
  );
}
