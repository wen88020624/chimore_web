import { Footer, Header } from "@components";
// 字型隨網站打包；next/font/google 在建置時連 Google 會偶發失敗
import "@fontsource-variable/noto-sans-tc";
import "@fontsource-variable/noto-serif-tc";
import Providers from "./providers";
import "./globals.scss";

export const metadata = {
  title: "奇模工程有限公司",
  description:
    "奇模成立於2006年，主要營業項目包括區域計畫、都市計畫、都市更新以及各種主題之規劃研究。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-TW">
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
