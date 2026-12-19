// Vercel 會自動提供正式網域；綁定自訂網域後不需改程式
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = domain ? `https://${domain}` : "http://localhost:3000";
