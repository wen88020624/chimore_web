import { Footer, Header } from "@components";
// 字型隨網站打包；next/font/google 在建置時連 Google 會偶發失敗
import "@fontsource-variable/noto-sans-tc";
import "@fontsource-variable/noto-serif-tc";
import { SITE_URL } from "@utils/site-url";
import Providers from "./providers";
import "./globals.scss";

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
    <html lang="zh-TW">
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
