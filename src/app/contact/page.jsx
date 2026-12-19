import ContactContent from "./content";

export const metadata = {
  title: "聯絡我們",
  description: "奇模工程有限公司的地址、地圖，以及聯絡前可以先準備的資料。",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactContent />;
}
