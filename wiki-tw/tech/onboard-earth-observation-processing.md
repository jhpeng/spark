---
title: "地球觀測資料的星上處理"
kind: tech
era: null
status: draft
grounding: established
depends_on:
  - "[已知物理定律](../../canon/laws-tw.md)"
---

# 地球觀測資料的星上處理

## 摘要

地球觀測衛星可在下傳前先將量測資料製成產品。若買方急需的是雷達影像或火點位置，星上處理能減少占用下行鏈路的時間。若買方需要原始觀測值，仍須傳送較大的資料量。

## 驗證

- **雷達成像。** 日本 2024 年 8 月的評估記載，兩枚 QPS-SAR 衛星在軌將雷達資料製成影像並壓縮，該次示範的產品資料量降為原始資料的約千分之一。在傳輸率相同且忽略額外開銷的條件下，下傳時間也約為原來的 0.1%。成像、等待地面站進入通訊範圍及把產品交到使用者手上，另需時間。[JAXA 2023 會計年度評估，內文第 105 頁](https://www.jaxa.jp/about/finance/pdf/2023dokuhouhyoukakekka.pdf#page=106)
- **雲層篩選。** ESA 在 2020 年報告 Φ-sat-1 已能在軌分辨有雲和晴空場景。後繼衛星 Φsat-2 於 2025 年 7 月完成試運轉並開始科學作業。篩選可以節省頻寬，也可能因誤判而捨棄研究者需要的影像。[Φ-sat-1 飛行結果](https://indico.esa.int/event/338/contributions/5692/) · [ESA Φsat-2 試運轉紀錄](https://www.esa.int/articles/phsat-2-begins-science-phase-for-ai-earth-images)
- **火點偵測。** 希臘以歐盟復甦基金建置國家系統，ESA 於 2026 年 7 月公布其四枚火災監測衛星的首批影像。另有 OroraTech 的封閉測試，使用該公司自己的八枚衛星在軌偵測火點。前者有公共買家與已交付影像的紀錄，後者說明了警報的產生方式。續購及每筆獲驗收警報的價格，仍須買方紀錄才能確認。[ESA 首批影像報告](https://www.esa.int/Applications/Observing_the_Earth/Hellenic_Fire_System_achieves_first_light) · [OroraTech 測試說明](https://help.ororatech.com/nrt-data-beta-info)
- **實際使用者與時效。** 新南威爾斯州林業公司與 OroraTech 於 2023 年 9 月公布延長服務合約，涵蓋早期火點偵測及按需指定觀測任務。公告未列出星上警報的驗收或價格紀錄。另有一項供哥白尼緊急製圖團隊評估的試行服務。OroraTech 回報 FOREST-09 於 15:28 UTC 偵測到義大利拉韋諾蒙貝洛的火災，Aqua 在 15 分鐘後確認。兩次觀測來自不同衛星的過境。要量出星上處理節省的時間，仍須取得處理及使用者收報時間。[新南威爾斯續約公告](https://ororatech.com/resources/news-blog/ororatech-forestry-corporation-new-south-wales-contract-win) · [拉韋諾火災紀錄](https://ororatech.com/resources/news-blog/otc-p1-proving-early-detection-in-the-real-world-the-laveno-fire)
- **替代下行方式與計畫風險。** OroraTech 於 2026 年 11 月宣布再訂十具由 Kepler 衛星搭載的感測器，並以現有系統示範即時熱影像串流。透過中繼快速下傳影像，可縮短地面處理的等待時間。加拿大政府則在 2026 年 4 月以便利終止條款解除另一項與 Spire 簽訂的 WildFireSat 星系開發合約。該約所列的 7,180 萬加幣含稅，以完成所有里程碑為前提。採購衛星或搭載酬載、以及驗收並支付警報服務，各自回答不同的採購問題。[搭載酬載採購與中繼示範](https://ororatech.com/resources/news-blog/ororatech-books-10-more-thermal-payloads-on-kepler-s-tranche-2-taking-its-hosted-fleet-on-the-optical-relay-operator-to-15) · [Spire 終止合約申報](https://www.sec.gov/Archives/edgar/data/1816017/000119312526177130/spir-20260423.htm)

比較星上與地面處理時，可量測從觀測到使用者收到可採取行動的警報所需的時間、節省的下行容量、漏報與誤報，以及每份驗收成果的完整成本。若輸入資料來自地面，客戶還須先將資料上傳，鏈路需求也會改變。[軌道資料中心](./orbital-data-centers.md)
