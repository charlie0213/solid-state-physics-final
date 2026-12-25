# 固態物理（一）期末考互動教學網站（CH6-1 ～ CH8-5）

依據成功大學物理學系黃建龍老師《固態物理（一）》（YouTube 播放清單：`PLfh1vQ9Ivbmk`）CH6-1 至 CH8-5 共 18 支課程影片所整理的互動式複習網站。

網站：<https://charlie0213.github.io/solid-state-physics-final/>（舊的 `/new/` 連結會自動轉過來）

## 特色
- **白話引導式教學**：每集拆解為多個小單元，先講物理直覺再展開推導，保留英文專有名詞與課本符號。
- **完整板書重排**：以 KaTeX 清晰數學公式與 SVG 示意圖完整呈現板書內容（不含原始截圖）。
- **老師考點雷達**：每集獨立整理老師口頭強調的必考重點、常考陷阱與注意事項，附 YouTube 時間戳直連。
- **即時觀念測驗**：每小段讀完馬上練習 2–4 題選擇題，答題即時顯示白話解析。
- **畫重點**：選取文字或公式即可標成重點、必背或不懂，並集中在「重點」頁搜尋；登入後以 Firebase Realtime Database 跨裝置同步（網址設定在 `src/config.js`）。
- **考前速刷模式**、**錯題本（localStorage）**、**全站搜尋**、**深淺護眼主題** 與 **手機／iPad 響應式排版**。

## 本機開發與驗證
```bash
npm install
npm run validate   # 檢查全站 KaTeX 公式語法與選擇題 schema
npm run build      # 建置 dist/
npm run preview    # 預覽建置結果
```
