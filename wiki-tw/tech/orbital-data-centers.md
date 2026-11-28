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

這是總有效輻射表面積，不是平面占地。只有在兩面都符合假設的熱條件與視野時，才能把兩面都計入。實際設計必須納入吸收的日照與地球輻射、視角因子、處理器到散熱器的熱傳輸、溫差、輔助設備廢熱、備援與劣化。真空中沒有外界空氣能提供對流散熱，因此仍需要完整的熱管理系統。面積計算不能證明可部署質量或可靠性。[NASA：熱控制](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)、[NIST：史蒂芬－波茲曼常數](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)

尚未選定軌道、屏蔽、通訊架構或維修路線。因此輻射暴露、完整延遲、碰撞風險、供電中斷與運輸收支仍未量化，不能視為已通過的檢查。

### 一百萬瓦的付費負載需要多少容量？

365 天的年度中，資訊設備持續使用 1 MW，一年耗電為 1 MW × 8,760 小時 = **8.76 GWh**。依上文的日照與轉換效率，太陽能板面積約需 **2,450 m²**。在放射率 0.9 下，單位面積輻射功率與絕對溫度的四次方成正比，所需散熱面積從 **350 K 的 1,310 m²** 增為 **300 K 的 2,420 m²**。這是整個星系的理想總面積，未計儲能、輔助負載及來自地球的熱。[NIST 物理常數](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf) · [輻射散熱原理](./spacecraft-heat-rejection.md)

Google 的 2025 年研究以一款壽命五年的太空器試算，發射價每公斤 200 或 3,600 美元，每 kW 裝設容量分攤的年發射費分別約為 810 或 14,700 美元。研究亦列出地面每 kW 每年 570–3,000 美元的電費範圍。折算成服務付費工作的成本，還須除以裝設容量實際供應付費工作的比例。若假設付費使用率為 50%，平均 1 MW 的付費負載就要裝設 2 MW，每年每 kW 平均付費負載分攤的發射費便為 1,620 或 29,400 美元。每份驗收成果的成本還須計入硬體、地面鏈路、營運、融資、失敗工作與汰換。[Google 系統研究第 4.4 節與表 1](https://services.google.com/fh/files/misc/suncatcher_paper.pdf)

### 各星獨立運算與跨星共同訓練

**飛行實績。** 國星宇航於 2026 年 11 月 25 日公布由中國信息通信研究院進行的第三方測試。星算計畫 02 組的一顆衛星完成通義千問 Qwen3-32B 的訓練與推論驗證。公告另記載在一圈軌道內連續進行 45 分 33 秒的全參數訓練，以及可支援 10 kW 級酬載的液冷迴路與展開式散熱翼。要評估訓練能力，還須查驗實際工作、參與的處理器、訓練結果的品質與跨多圈的可用率。[國星宇航港交所公告，第 1、2 頁](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/1125/2026112501472_c.pdf)

**星系規模試算。** 假設每顆衛星裝設 10 kW 資訊設備容量，平均 50% 用於付費工作，達到平均 1 MW 的付費負載須有 1,000 kW ÷（10 kW × 0.5）＝ **200 顆衛星**。如果每件工作能在一顆衛星上完成，買方也能等候資料上傳及結果下傳，便可以逐顆增加批次運算容量。一顆衛星故障會影響分配到該星的工作，有備用算力時可重新排程。共用地面閘道或星系的軟體故障仍可能同時影響多件工作。

**共同運算的鏈路預算。** Amazon 於 2023 年 12 月公布，兩顆 Kuiper 原型衛星在相距近 1,000 公里時，於一小時以上的測試時段維持 100 Gbit/s 光鏈路。Google 的 2025 年 Suncatcher 研究在實驗室的短距離自由空間路徑上，達到每個方向 800 Gbit/s。假設一項工作每個步驟運算 10 秒，且須單向傳完 100 GB 才能繼續。800 Gbit 的資料以 100 Gbit/s 傳輸至少需 **8 秒**，以 800 Gbit/s 傳輸至少需 **1 秒**，處理器用於實際運算的時間最多分別約 **56%** 和 **91%**。試算假設鏈路全速都為這項工作所用，未計入光傳播時間、協定開銷與中斷。實際測試可量測每步驟須等候完成的傳輸量、持續有效傳輸率，以及故障復原所失去的時間。[Kuiper 飛行測試](https://www.aboutamazon.com/news/innovation-at-amazon/amazon-project-kuiper-oisl-space-laser-december-2023-update) · [Google 系統研究第 2.1 節](https://services.google.com/fh/files/misc/suncatcher_paper.pdf)

**故障復原。** Meta 的 Llama 3 405B 在地面預訓練的 54 天內，記錄到 419 次非預期中斷。團隊報告有效訓練時間仍超過 90%，並列出縮短檢查點儲存時間、自動復原等做法。對使用多顆衛星的工作，可以測試一顆衛星失去連線後，損失了多少進度，以及需要多久才能恢復。[Meta 訓練紀錄第 3.3.4 節](https://arxiv.org/html/2407.21783v3#S3.SS3.SSS4)

### 工程先例與限制

Google 的 Project Suncatcher 研究在太陽能衛星上搭載張量處理器（TPU），並以光通訊連接各衛星。Google 公布，首顆原型衛星已於 2026 年 10 月 1 日發射，當月底也收到星上 TPU 產生的模型回覆。後續將測試熱應力與輻射影響，目標為 2027 年進行雙星互連試驗。Starcloud 也報告曾於 2025 年使用在軌的 NVIDIA H100 示範 AI 運算。要擴大規模，還得量測晶片故障前能完成多少有效工作、晶片互連的耗電量，以及替換設備何時有航班可搭。[Google 系統設計](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/) · [Google 在軌測試紀錄](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) · [Starcloud-1](https://www.starcloud.com/starcloud-1)

Google 與 Planet 合作製造首顆原型衛星，搭乘 SpaceX 火箭發射。Google 於 2026 年 11 月 19 日宣布，已向 Blue Origin 預訂航班，預計 2029 年初發射更多衛星，每顆算力約相當於一座機櫃。另一份 2025 年 10 月的協議中，Crusoe 與 Starcloud 規劃向雲端客戶供應 GPU 時數。發射訂位與雲端服務合作各自列出供應商，兩者都未揭露由獨立客戶付費且已交付的運算工作。[Google 與 Planet 飛行紀錄](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/) · [Google 與 Blue Origin 發射公告](https://blog.google/innovation-and-ai/models-and-research/google-research/blue-origin-project-suncatcher-partnership/) · [Crusoe 合作協議](https://www.crusoe.ai/resources/newsroom/crusoe-to-become-first-cloud-operator-in-space-through-partnership-with-starcloud)

國星宇航 2026 年 11 月的招股章程列出商湯科技下單委託研製兩顆運算衛星。這筆採購的標的是設備研製。要評估處理需求，還須追蹤設備投入服務後，完成哪些工作、款項是否來自終端買方。[國星宇航招股章程摘要](https://www.hkexnews.hk/listedco/listconews/sehk/2026/1105/2026110500056_c.pdf)

無人通訊衛星也能搭載運算設備。Axiom Space 於 2026 年 10 月公布，由德州太空委員會補助、搭載於 Kepler 衛星上的兩個運算節點已完成相互通訊及對地通訊。能否獲利，取決於補助結束後誰願意支付資料處理、設備更換與通訊時段的費用。[Axiom 與 Kepler 飛行紀錄](https://www.axiomspace.com/release/axiom-space-kepler-ready-orbital-computing-for-quantum-era)

2026 年 11 月 25 日，美國聯邦通訊委員會（FCC）附條件核准 SpaceX 的部分申請。Starmind 計畫的規模上限為一百萬顆軌道資料中心衛星，許可涵蓋遙測、追蹤與指令所需的備援及緊急無線電鏈路。SpaceX 計畫以光鏈路傳輸日常資料，也會與 Starlink 衛星互連。部署任何預定在高度超過 600 公里處運作的衛星之前，SpaceX 必須申請變更許可，並提交最終軌道碎片減緩計畫。[FCC 命令 DA 26-1273，授權條件與第 11 段](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf)

許可要求衛星在各里程碑年份的 11 月 25 日前進入指定軌道並投入運作。2033 年須有 1 顆、2035 年 10 萬顆、2038 年 50 萬顆，2040 年須達全部 100 萬顆。若從核准當天的零顆起算，光是達到最終門檻，14 年間就得平均每天淨增約 196 顆運作中的衛星。實際進度可由業者每半年提交的部署報告追蹤。[FCC 命令第 6、10 項條件](https://docs.fcc.gov/public/attachments/DA-26-1273A1.pdf)

要判斷商業服務能否成立，可查獨立客戶的續約、實際交付的可用運算時數，以及每份有效結果的完整成本。若要進一步把這套系統算作月球工業的客戶，還須看到業者採購具體的月產貨物、指定交付軌道，並證明到貨成本可與地球發射競爭。

若輸入資料由星上感測器取得，在軌成像能節省下行容量。客戶若須先將地面資料上傳，就沒有這項下傳原始觀測資料的節省效益。[星上處理與 QPS-SAR 實測結果](./onboard-earth-observation-processing.md)

### 一致性與環境核算

在[2026-11-19 太空擴張動機討論](../../sessions/2026-11-19-drivers-of-space-expansion.md)期間，已檢查[物理定律](../../canon/laws-tw.md)、[時間軸](../../canon/timeline-tw.md)與儲存庫相關條目。能量守恆、輻射散熱、光速限制與軌道運輸成本都予以保留；沒有新增正史部署或日期。既有的[軌道運輸網路](./orbital-transportation-network.md)與[模組化軌道加速器](./modular-orbital-accelerator.md)仍是獨立的推測方案，不是必要基礎設施或已證實的降本來源。

把運作搬離地球，不會消除地球端排放或許可要求。例如美國的衛星規則包含軌道碎片與任務結束處置要求。主張環境效益的分支必須比較完整生命週期，並界定能源在哪裡使用、廢熱在哪裡排出。[FCC：衛星規則](https://docs.fcc.gov/public/attachments/FCC-25-69A1.pdf)

## 影響

- 若客戶續購可獨立執行的批次工作，供應商可用續單籌資增購能獨立運算的衛星，並把替換設備標準化。共同使用同一叢集的客戶，則須支付足以支應高速互連、編隊控制及工作復原的價格。
- 如果完整成本有競爭力，持續需求可能支持運輸、組裝、維修與部分材料生產。
- 如果公共服務同時仰賴一家業者的算力與對地通訊，這家業者就可能取得議價權。無人衛星網就能從軌道服務這些客戶。要治理居民，還須有長期定居的動機、維持聚落的物資，以及決定當地公共事務的權力。[企業治理聚落](../society/company-government.md)
- 早期業者可能累積客戶關係與操作經驗；競爭者、標準化或投資閒置也都可能發生。政策推動的競爭詳見[地球開發上限](../concepts/earth-development-limits.md)。
- 地面效率、本地端推論、供電改善或需求減弱，都可能使運算主要留在地球。

## 待解問題

- 對上述適用分支而言，哪些付費工作負載能接受軌道通訊條件？何種使用率與合約足以支持投資？
- 何種軌道、供電、熱管理、屏蔽、故障復原與維修設計，能滿足可用性與硬體汰換週期要求？
- 每份有效工作負載的生命週期成本，能否優於地面升級、本地端運算與合法可取得的替代容量？
- 在 `earth-development-limits` 中，完整生命週期的環境負荷是多少，又如何納入協議核算？
- 哪些服務或材料能在當地供應並具有實際優勢，而不假設既有加速器方案已經可行？

這些未解檢查記錄於[待解問題](../../open-questions-tw.md)。
