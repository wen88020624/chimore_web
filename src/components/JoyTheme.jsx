"use client";

import { CssVarsProvider, extendTheme } from "@mui/joy/styles";

// Joy 元件（Button、Chip…）的 primary 色系對齊 styles/variables.module.scss
const FONT_SANS =
  "-apple-system, 'PingFang TC', 'Noto Sans TC', 'Noto Sans CJK TC', 'Microsoft JhengHei', system-ui, sans-serif";

const theme = extendTheme({
  fontFamily: {
    body: FONT_SANS,
    display: FONT_SANS,
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          50: "#f2f8f5",
          100: "#e6f1ec",
          200: "#c6e0d5",
          300: "#98c8b6",
          400: "#5ea893",
          500: "#2e7d6b",
          600: "#23604f",
          700: "#1d4f42",
          800: "#173f35",
          900: "#112f28",
        },
      },
    },
  },
});

// 只包住用到 Joy 元件的區塊；若包住全站，emotion 會搬動 <body> 裡的樣式，
// 造成公開頁面偶發 hydration 錯誤
export default function JoyTheme({ children }) {
  return (
    <CssVarsProvider theme={theme} defaultMode="light">
      {children}
    </CssVarsProvider>
  );
}
