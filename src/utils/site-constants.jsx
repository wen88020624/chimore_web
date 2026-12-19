export const PLACEHOLDER_IMAGE = "/assets/office.jpg";

export const COMPANY_NAME = "奇模工程有限公司";

export const FOUNDED_YEAR = 2006;

// 粉專網址；留空時全站不顯示 Facebook 連結
export const FACEBOOK_URL = "";

// 後端有 POST /api/contact 之後才開啟，避免訪客填完卻送不出去
export const IS_CONTACT_FORM_ENABLED =
  process.env.NEXT_PUBLIC_CONTACT_FORM_ENABLED === "true";

// phone、fax、email 留空時不顯示該欄
export const OFFICES = [
  {
    id: "taipei",
    name: "台北辦公室",
    address: "台北市復興南路一段34號10樓",
    mapQuery: "台北市復興南路一段34號10樓",
    phone: "",
    fax: "",
    email: "",
  },
];
