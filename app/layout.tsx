import "@fontsource/noto-serif-tc/400.css";
import "./style.css";
import { Header, Footer } from "./ui";
import { origin, landscape, pagesPreview, name, full, address } from "./data";
export const metadata = {
  metadataBase: new URL(origin),
  title: {
    default: name + "｜臺南市南區皮膚科門診",
    template: "%s ｜ " + name,
  },
  description:
    "蕭嘉蓉皮膚科專科診所位於臺南市南區健康路一段。查詢門診時段、電話、交通與肌膚照護資訊。",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
  openGraph: {
    title: name,
    locale: "zh_TW",
    images: ["/" + (landscape || "hero.webp")],
    description: "臺南市南區皮膚科門診與肌膚衛教",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <body>
        <a className="skip" href="#content">
          跳到內容
        </a>
        {pagesPreview && (
          <div className="text-center bg-[#ede5da] py-1 text-xs tracking-widest">
            網站設計預覽　｜　門診異動請以診所公告為準
          </div>
        )}
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              name: full,
              alternateName: name,
              medicalSpecialty: "https://schema.org/Dermatology",
              telephone: "+88662645955",
              address: {
                "@type": "PostalAddress",
                streetAddress: address.slice(5),
                addressLocality: "南區",
                addressRegion: "臺南市",
                addressCountry: "TW",
              },
              url: origin,
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
