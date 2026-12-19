"use client";

import store from "@redux/store";
import { useEffect } from "react";
import { Provider } from "react-redux";

// hydrate 時固定用初始狀態，避免資料先載入完成而與伺服器輸出不一致
const initialState = store.getState();

export default function Providers({ children }) {
  // 完整明體依字分割，只有遇到子集沒收錄的字才會下載
  useEffect(() => {
    import("@fontsource-variable/noto-serif-tc");
  }, []);

  return (
    <Provider store={store} serverState={initialState}>
      {children}
    </Provider>
  );
}
