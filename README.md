# 固態物理（一）期末考互動教學網站（CH6-1 ～ CH8-5）

依據成功大學物理學系黃建龍老師《固態物理（一）》（YouTube 播放清單：`PLfh1vQ9Ivbmk`）CH6-1 至 CH8-5 共 18 支課程影片所整理的互動式複習網站。

## 兩個版本
- 原版：<https://charlie0213.github.io/solid-state-physics-final/>（程式在 `src/`）
- 新版：<https://charlie0213.github.io/solid-state-physics-final/new/>（程式在 `new/`）

兩版共用 `src/data/lectures/` 的課程內容與同一份瀏覽器作答紀錄，改內容只要改一次。

## 特色
- **白話引導式教學**：每集拆解為多個小單元，先講物理直覺再展開推導，保留英文專有名詞與課本符號。
- **完整板書重排**：以 KaTeX 清晰數學公式與 SVG 示意圖完整呈現板書內容（不含原始截圖）。
- **老師考點雷達**：每集獨立整理老師口頭強調的必考重點、常考陷阱與注意事項，附 YouTube 時間戳直連。
- **即時觀念測驗**：每小段讀完馬上練習 2–4 題選擇題，答題即時顯示白話解析。
- **考前速刷模式**、**錯題本（localStorage）**、**全站搜尋**、**深淺護眼主題** 與 **手機／iPad 響應式排版**。

## 本機開發與驗證
```bash
npm install
npm run validate   # 檢查全站 KaTeX 公式語法與選擇題 schema
npm run build      # 建置 dist/
npm run preview    # 預覽建置結果
```
