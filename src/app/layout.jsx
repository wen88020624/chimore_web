import { Footer, Header } from "@components";
import { SITE_URL } from "@utils/site-url";
import localFont from "next/font/local";
import Providers from "./providers";
import "./globals.scss";

// 標題明體只含網站用到的字；沒收錄的字由 Providers 載入的完整字型補上
const headingFont = localFont({
  src: "../fonts/noto-serif-tc-subset.woff2",
  weight: "700",
  variable: "--font-serif",
  adjustFontFallback: false,
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "奇模工程有限公司｜都市更新・都市計畫顧問",
    template: "%s | 奇模工程有限公司",
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "奇模工程有限公司",
  },
  description:
    "奇模工程 2006 年成立於台北，辦理都市更新事業計畫、權利變換計畫與核定後變更，從前期評估到審議、施工全程協助。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-TW" className={headingFont.variable}>
      <body>
        <Providers>
          <a href="#main" className="skip-link">
            跳到主要內容
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
