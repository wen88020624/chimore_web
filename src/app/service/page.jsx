import ServiceContent from "./content";

export const metadata = {
  title: "服務項目",
  description:
    "奇模的都市更新、都市計畫、區域計畫服務，以及都更六個階段與常見問題說明。",
  alternates: { canonical: "/service" },
};

export default function ServicePage() {
  return <ServiceContent />;
}
