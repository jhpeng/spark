---
title: 軌道資料中心
kind: tech
era: null
status: draft
grounding: speculative
depends_on:
  - "[canon/laws-tw](../../canon/laws-tw.md)"
---

# 軌道資料中心

## 摘要

軌道資料中心整合運算硬體、能源收集、散熱與通訊，從軌道服務地球上的付費客戶。這種候選工程架構可能在不先建立大型地外人口的情況下，為太空運輸、組裝與維修提供初期需求。對所討論的工業規模而言，具競爭力的生命週期成本、可擴充工程與適合的工作負載，都還沒有獲得證實。

## 推論

### 範圍與分支

以下物理收支適用於所有考慮此架構的情境；沒有任何分支自動假設它會部署。在下列條件式應用中，大規模部署都維持 `speculative`：

- `ai-industrial-expansion`：[AI 推動的工業需求](../concepts/ai-driven-industrial-demand.md)中的客戶購買足夠的有效運算服務，使軌道投資在與地面及本地端替代方案比較後成立。
- `earth-development-limits`：[地球開發上限](../concepts/earth-development-limits.md)限制新增地面環境負荷，同時明確允許符合條件的地外設施。政策必須計入地球端製造、發射、汰換與處置，不能只改變營運地址。
- `climate-adaptation-pressure`：[氣候調適壓力](../concepts/climate-adaptation-pressure.md)中的需求可能包含運算服務，但調適需求本身不能證明軌道方案有優勢。
- `state-funded-expansion`：[國家資助的太空工業](../society/state-funded-space-industry.md)中的公共採購可能支持初期服務或研究。持續補貼與獨立商業需求是不同的可能性。

這些應用是可選擇組合的情境，不是跨分支自動繼承的前提。如果地面效率、供應或消費改變消除了優勢，[太空擴張動機](../concepts/space-expansion-motives.md)所討論的 `earth-centered-development` 仍然成立。

### 客戶與商業理由

雲端業者或專門供應商透過投資與客戶合約籌措設施資金；政府也可能是早期買方。客戶購買應用或有效算力，不一定在意伺服器的位置。只要通訊容量、延遲、可靠性與資料處理要求能夠滿足，以資訊而非大宗實體產品回傳地球，可能適合這種業務。

比較基準是每份可交付有效工作負載的生命週期成本，包含融資、供電與熱管理設備、發射、通訊、輻射相關故障、維修、硬體汰換與處置。地面容量延遲時，提早供應可能有價值，但軌道設施能更快建成也是未驗證假設。便宜算力本身不能證明模型、軟體或客戶服務更好。

重複訂單可能支持組裝與維修服務，之後再支持部分當地材料生產。這條供應鏈必須保有外部付費用途；礦場與運輸業者不能只靠彼此下單來證明需求。即使部分笨重結構最終改在地外製造，先進處理器仍可能持續由地球供應。

## 驗證

### 物理：供電與散熱

採用示意性的 **10 MW 運算負載**，並非已批准規格。地球與太陽的距離上，垂直入射的日照約為 **1,361 W/m²**。假設**電力轉換效率 30%**、持續受光且沒有其他損失：

**A_solar = 10,000,000 / (1,361 × 0.30) ≈ 24,500 m²。**

這是有效受光的面板面積，未包含輔助負載、電力轉換損失、儲能、劣化、遮蔽、指向損失與備援容量。持續日照是取決於軌道的設計選擇，不是所有軌道的共同特性。[NASA：太陽輻照度](https://data.giss.nasa.gov/modelforce/solar.irradiance/)

假設約 **10 MW 成為設施內的廢熱**，散熱面溫度 **350 K**（約 **77°C**）、放射率 **0.9**，並能無遮蔽地朝向入射熱可忽略的低溫熱沉。理想化輻射收支為 **P = εσAT⁴**，其中 **σ = 5.670374419 × 10⁻⁸ W m⁻² K⁻⁴**：

**A_radiator = 10,000,000 / (0.9 × 5.670374419 × 10⁻⁸ × 350⁴) ≈ 13,100 m²。**

這是總有效輻射表面積，不是平面占地。只有在兩面都符合假設的熱條件與視野時，才能把兩面都計入。實際設計必須納入吸收的日照與地球輻射、視角因子、處理器到散熱器的熱傳輸、溫差、輔助設備廢熱、備援與劣化。真空中沒有外界空氣能提供對流散熱，因此仍需要完整的熱管理系統。面積計算不能證明可部署質量或可靠性。[NASA：熱控制](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)、[NIST：史蒂芬－波茲曼常數](https://physics.nist.gov/cgi-bin/cuu/Value?sigma)

尚未選定軌道、屏蔽、通訊架構或維修路線。因此輻射暴露、完整延遲、碰撞風險、供電中斷與運輸收支仍未量化，不能視為已通過的檢查。

### 工程先例與限制

Google 的 Project Suncatcher 研究在太陽能衛星上搭載張量處理器（TPU），並以光通訊連接各衛星。Google 公布，首顆原型衛星已於 2026 年 10 月 1 日發射，當月底也收到星上 TPU 產生的模型回覆。後續將測試熱應力與輻射影響，目標為 2027 年進行雙星互連試驗。Starcloud 也報告曾於 2025 年使用在軌的 NVIDIA H100 示範 AI 運算。要擴大規模，還得量測晶片故障前能完成多少有效工作、晶片互連的耗電量，以及替換設備何時有航班可搭。[Google 系統設計](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/) · [Google 在軌測試紀錄](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) · [Starcloud-1](https://www.starcloud.com/starcloud-1)

先在衛星上處理儀器自己取得的資料，可以量出效益。ESA 於 2020 年公布，Φ-sat-1 已在軌道上辨別出受雲遮蔽與晴空的影像。至 2025 年 7 月，後繼的 Φsat-2 已完成試運轉，開始交付科學資料。任務團隊可以衡量省下的下傳容量、使用者等候有用警報的時間，以及分類錯誤而漏傳影像的代價。無人通訊衛星也能搭載運算設備。Axiom Space 於 2026 年 10 月公布，由德州太空委員會補助、搭載於 Kepler 衛星上的兩個運算節點已完成相互通訊及對地通訊。能否獲利，取決於補助結束後誰願意支付資料處理、設備更換與通訊時段的費用。[Φ-sat-1 飛行結果](https://indico.esa.int/event/338/contributions/5692/) · [ESA Φsat-2 科學運作](https://www.esa.int/articles/phsat-2-begins-science-phase-for-ai-earth-images) · [Axiom 與 Kepler 飛行紀錄](https://www.axiomspace.com/release/axiom-space-kepler-ready-orbital-computing-for-quantum-era)

2026 年 11 月 25 日，美國聯邦通訊委員會（FCC）附條件核准 SpaceX 的 Starmind 部分申請，規模上限為一百萬個軌道運算模組。要判斷商業服務能否成立，可查獨立客戶的續約、實際交付的可用運算時數，以及每份有效結果的完整成本。若要進一步把這套系統算作月球工業的客戶，還須看到業者採購具體的月產貨物、指定交付軌道，並證明到貨成本可與地球發射競爭。[FCC 命令 DA 26-1273](https://eu-assets.contentstack.com/v3/assets/blt23eb5bbc4124baa6/bltf4cdf2af47159e12/6b071c5f5506bb38bca5b0ec/FCC_report_and_order_on_SpaceX_Starmind_AI_constellation_11-25-2026.pdf)

日本 2023 會計年度的評估記載了一項具體產品的工程實績。兩顆 QPS-SAR 衛星在軌將雷達資料製成影像並壓縮，回傳資料量降至原來的約千分之一。需要原始觀測資料的買家無法獲得同樣的效益。[軌道運算市場預測](../../forecasts-tw/orbital-computing-market.md)先看處理後的觀測產品有無續購，再追蹤源自地面的付費工作及其實際用電量。[JAXA 績效評估，第 105 頁](https://www.jaxa.jp/about/finance/pdf/2023dokuhouhyoukakekka.pdf#page=106)

### 一致性與環境核算

在[2026-11-19 太空擴張動機討論](../../sessions/2026-11-19-drivers-of-space-expansion.md)期間，已檢查[物理定律](../../canon/laws-tw.md)、[時間軸](../../canon/timeline-tw.md)與儲存庫相關條目。能量守恆、輻射散熱、光速限制與軌道運輸成本都予以保留；沒有新增正史部署或日期。既有的[軌道運輸網路](./orbital-transportation-network.md)與[模組化軌道加速器](./modular-orbital-accelerator.md)仍是獨立的推測方案，不是必要基礎設施或已證實的降本來源。

把運作搬離地球，不會消除地球端排放或許可要求。例如美國的衛星規則包含軌道碎片與任務結束處置要求。主張環境效益的分支必須比較完整生命週期，並界定能源在哪裡使用、廢熱在哪裡排出。[FCC：衛星規則](https://docs.fcc.gov/public/attachments/FCC-25-69A1.pdf)

## 影響

- 如果完整成本有競爭力，持續需求可能支持運輸、組裝、維修與部分材料生產。
- 大型無人設施可以與極少量人類人口並存。永久定居需要另外的動機與支持系統。
- 早期業者可能累積客戶關係與操作經驗；競爭者、標準化或投資閒置也都可能發生。政策推動的競爭詳見[地球開發上限](../concepts/earth-development-limits.md)。
- 地面效率、本地端推論、供電改善或需求減弱，都可能使運算主要留在地球。

## 待解問題

- 對上述適用分支而言，哪些付費工作負載能接受軌道通訊條件？何種使用率與合約足以支持投資？
- 何種軌道、供電、熱管理、屏蔽、故障復原與維修設計，能滿足可用性與硬體汰換週期要求？
- 每份有效工作負載的生命週期成本，能否優於地面升級、本地端運算與合法可取得的替代容量？
- 在 `earth-development-limits` 中，完整生命週期的環境負荷是多少，又如何納入協議核算？
- 哪些服務或材料能在當地供應並具有實際優勢，而不假設既有加速器方案已經可行？

這些未解檢查記錄於[待解問題](../../open-questions-tw.md)。
