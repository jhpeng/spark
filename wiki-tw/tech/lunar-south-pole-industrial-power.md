---
title: 月球南極工業分區與混合能源架構
kind: tech
era: null
status: draft
grounding: speculative
depends_on:
  - "[canon/laws-tw](../../canon/laws-tw.md)"
  - "[wiki-tw/concepts/lunar-base-development](../concepts/lunar-base-development.md)"
  - "[wiki-tw/tech/lunar-resource-utilization](./lunar-resource-utilization.md)"
---

# 月球南極工業分區與混合能源架構

## 摘要

一座連續用電 1 MWe 的工廠，所需功率是 NASA 提議的 20 kWe 月面反應爐 LR-1 的 50 倍。實際差距取決於產品、製程，以及前哨站須保留多少電力。本草案探討從南極前進基地向外輻射分區的擴張模式，結合兆瓦級核能園區作為工業基載、軌道雷射輸能供應陰影坑開採，以及月壤儲熱作為直接供熱緩衝。

## 推論

### 知識來源與適用範圍

- **採購進度** — NASA 於 2026 年 11 月 23 日為 LR-1 徵案，規格為輸出 20 kWe，目標為 2030 年達到可發射狀態，部署後至少運轉五年。投標截止日為 2026 年 12 月 21 日。較早的 Fission Surface Power 研究探討的是 40 kWe 概念設計。[NASA LR-1 徵案公告](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/) · [NASA 早期 FSP 研究](https://www.nasa.gov/exploration-systems-development-mission-directorate/fission-surface-power/)
- **場址限制** — 地形與太陽能陣列高度會改變無日照的時間。NASA 於 2023 年發布的月面資料手冊採用南極特定山脊冬季連續約 150 小時無日照的案例。此時若要維持 10 kW 負載，就需要 1.5 MWh 可用儲電量或其他電源。夜間關機的設備有不同需求。JAXA 於 2024 年 8 月確認 SLIM 曾度過三次月夜並恢復通聯，要證明能在整段月夜持續供電給客戶，則須另做驗證。[NASA 月面資料手冊 §6.3](https://ntrs.nasa.gov/citations/20230007818) · [JAXA 任務總結](https://global.jaxa.jp/press/2024/08/20240826-1_e.html)
- **使用者前提：**早期工廠依託 NASA 的南極基地作為前進基地向外逐步擴張，避免在其他地點從零重複建設通訊、導航與起降設施；優先看好核能園區；對太陽能加儲熱抱持保留態度；並將無大氣層衰減的月球軌道輸光／電磁波傳能一併納入評估。
- **Agent 延伸推論：**南極同心四區空間配置；1 MWe 基準下核能、太陽能儲熱與軌道輸能的量化對比；核電 650 K 廢熱用於採冰與原料預熱的熱電共生；繞射極限下軌道近紅外雷射優於微波的分野；兆瓦級軌道雷射的軍民兩用治理風險；以及南極擴張觸頂後將重冶金與電磁彈射外移至高鈦月海平原的遠期分叉。

本條目是 `lunar-local-supply` 以及 `state-funded-expansion` 或商業需求分支下月球工業延伸的候選 `tech` 架構。此處不假設極區水冰已驗證為具商業價值的礦藏，也不確立部署日期或客戶合約。

### 南極前進基地的輻射分區擴張

由於重型登月器羽流會將月壤以 1–2+ km/s 水平噴飛、極區陽光會投射數公里長的水平陰影，加上核反應爐需要輻射隔離，基地成長為工廠時必須進行空間分區：

1. **核心前哨區（高光照山脊）：**既有的政府與合作夥伴居住艙、通訊中繼與初期 10–100 kW 垂直太陽能塔。
2. **共用起降與貨運區（距核心 1–3 km，背靠地形或防爆土堤）：**由「第零號土建工廠」燒結鋪設的停機坪與防爆牆，防止火箭羽流噴砂毀損光電與散熱設備。
3. **核能工業園區（距居住區 0.5–1.5 km，設於淺坑或月壤土堤掩體內）：**兆瓦級核分裂反應爐搭配 24/7 高溫提氧與冶金爐，以就地月壤提供輻射屏蔽。
4. **永久陰影坑採礦飛地（PSR，距山脊 5–20 km，若水冰具開採價值）：**極寒採礦區改由高壓鋁纜（HVDC）或軌道雷射供電，避免把頻繁維修作業放在 40 K 坑底。

### 混合能源分工（1 MWe → 10+ MWe 尺度）

三種候選能源無須互相排斥，在物理上各自對應最適合的負載角色：

| 能源架構 | 分工定位 | 核心優勢 | 主要瓶頸 | 依據等級 |
|---|---|---|---|---|
| **核能園區** | 24/7 工業基載（1–10+ MWe） | 連續供電避免高溫爐斷電熱震；燃料質量極小；高溫散熱翼緊湊；650 K 廢熱可直接兼作採冰或預熱的熱電共生熱源。 | 高度依賴地球濃縮鈾（HALEU）發射審批與補給；運轉 10–15 年後的自動化換料或放射性封存隔離區管理。 | `plausible` |
| **軌道雷射輸能（ELFO 星座）** | 陰影坑遠距精準供電與日食備援 | 無大氣吸收與雲雨衰減；1 公尺軌道反射鏡在 5,000 公里外可聚焦至 ~13 公尺光斑；省去峭壁鋪設 10 公里電纜；若改作直接加熱採冰／燒結，地面吸收效率可逾 85%。 | 須部署 3–6 顆以上大橢圓凍結軌道（ELFO）衛星星座（無同步軌道）；軌道端到月面端電轉電效率僅 ~25–36%，帶來龐大軌道與月面散熱負擔；面臨嚴格的軍民兩用武器化與安全審查。 | `speculative` |
| **太陽能＋月壤儲熱（TES）** | 純保溫與直接供熱緩衝（非主電力） | 本地月壤儲熱（每 400 MWh 熱能約 2,300 噸）可避開沉重進口電池；適合在 100 小時極區黑夜維持管線、居住艙與爐體保溫。 | 月壤導熱率極低，需埋設大量金屬熱交換器；若轉回電力（效率 ~25%）會迫使擁擠的極區山脊把太陽能陣列放大 2–3 倍。 | `plausible`（純供熱）／`speculative`（MW 發電） |

若中後期工廠發展出就地製造低效率（10–15%）月球矽太陽能板的能力，白天批次重載（破碎、燒結）可轉由本地太陽能承擔，以降低對地球鈾礦的依賴。

### 遠期南極飽和與月海分叉

文中 **10–50 MWe** 是情境假設。要判斷何時值得到月海另設工廠，須對同一客戶比較每公噸產品的交付成本。第二個場址每年要多負擔供電、維修與物流的固定成本。如果富礦能節省的每噸成本，在扣除跨據點貨運後仍為正，就可用新增年固定成本除以每噸淨節省額，求得損益兩平所需的年產量。若運費已吃掉全部節省額，單靠提高產量也無法支持遷移。要代入數值，還須取得場址礦樣與客戶訂單。[液氧生產模型對品位的敏感度](https://doi.org/10.1073/pnas.2306146122)

因此，成熟的南極前進基地遠期可能轉型為後勤、水資源與科研樞紐，同時由其提供推進劑與物流支援，在平坦的高鈦月海平原另建第二階段的自動化核能重工業園區（具備鈦鐵礦提氧、鐵鈦冶金、直連地球通訊與電磁彈射條件）。

## 驗證

### 1. 從乾月壤生產液氧需要多少電力？

Leger 等人以**鈦鐵礦質量占 10%** 的月壤為原料，模擬從採掘、氫還原、電解到液化與儲存的整條生產線。2025 年發表的估計為**每公斤液氧耗電 24.3 ± 5.8 kWh**。原礦品位、選礦效率與所用製程都會影響結果，套用到特定地點前須有原料分析。[液氧生產模型，2025 年 2 月 18 日發表](https://doi.org/10.1073/pnas.2306146122)

- 按此能耗的中心值計算，**年產 10 公噸液氧**需要 243 MWh，相當於全年平均 **27.7 kW**。即使假設 LR-1 全年 8,760 小時均以 20 kW 滿載供電，也只有 175.2 MWh。居住艙、探測車與通訊還要分配用電。採用白天太陽能源或縮小試驗廠產量，會得到不同的電力收支。
- 同樣推算，**年產 500 公噸液氧**需 12.15 GWh，平均 **1.39 MW**。這項線性比較只估算能源量級，假設不同廠規模的效率相同，尚未計入備援容量、停機及出槽後的交付損耗。等質量的粗金屬或冰須另算。

### 2. 核能園區（1 MWe 基準）

NASA 於 2026 年 7 月 28 日生效的 NPR 8715.26A，已為其任務訂定分級的核能飛航安全分析、審查與發射核准程序。LR-1 徵案另要求符合美國能源部的核能操作安全標準。這些規範已提供單次任務可依循的審查程序。後續每次部署仍須有經費，月面營運者也須安排設備退役後由誰保管。[NASA 核能飛航安全規範](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_8715_026A_&page_name=main) · [LR-1 徵案公告](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/)

假設連續輸出 **1 MWe**、熱電轉換效率 **28%** → 總熱功率 **3.57 MWth**、廢熱 **2.57 MWth**。

- **10 年燃料質量：**總熱能為 $3.57 \times 10^6\text{ W} \times 3.156 \times 10^8\text{ s} \approx 1.127 \times 10^{15}\text{ J}$（$1,127\text{ TJ}$）。以鈾-235 裂變能（~82 TJ/kg）計，實際裂變消耗的鈾-235 僅 $1,127 / 82 \approx \mathbf{13.7\text{ 公斤}}$。以 20% 濃度 HALEU 燃料、5–10% 燃耗估算，10 年連續運轉所需爐心燃料總重僅 **~0.7–1.4 公噸**。整套系統質量（不含就地月壤屏蔽）約為 **20–50 公噸／MWe**。
- **散熱器面積：**依史蒂芬－波茲曼定律 $q = \varepsilon \sigma (T_{\text{rad}}^4 - T_{\text{env}}^4)$，取 $\sigma = 5.67 \times 10^{-8}\text{ W m}^{-2}\text{ K}^{-4}$、發射率 $\varepsilon = 0.85$、$T_{\text{rad}} = 650\text{ K}$、極區或遮蔭環境 $T_{\text{env}} = 250\text{ K}$：
  單面輻射通量 $q \approx 0.85 \times 5.67 \times 10^{-8} \times (650^4 - 250^4) \approx \mathbf{8.4\text{ kW/m}^2}$（雙面約 16.8 kW/m²）。
  排出 2.57 MWth 廢熱僅需 **~153 m²**（雙面）或 **~306 m²**（單面）。
- **熱電共生：**在 650 K（377°C）排出的 2.57 MWth 廢熱，可直接供應極區水冰昇華（150–300°C）或月壤預熱所需的中低溫製程熱。

### 3. 太陽能＋月壤儲熱與電池對比（撐過 100 小時極區黑夜）

- **電池基準：**100 kW × 100 小時 = 10 MWh。以太空級鋰電池系統比能量 150–200 Wh/kg 計，每 100 kW 連續電力即需 **50–67 公噸電池**（1 MWe 達 500–670 公噸；若在赤道 354 小時月夜，每 100 kW 更高達 177–236 公噸）。
- **月壤儲熱（TES）：**取月壤平均比熱 $c_p \approx 0.9\text{ kJ/(kg}\cdot\text{K)}$、溫差 $\Delta T = 700\text{ K}$（500 K → 1,200 K），每公斤儲熱量為 $0.9 \times 700 = \mathbf{630\text{ kJ/kg} \approx 0.175\text{ kWh}_{\text{th}}\text{/kg}}$。
  若要以 25% 熱電轉換效率輸出 **100 MWh 電能** → 需 **400 MWh 熱能** → 約需 $400,000 / 0.175 \approx \mathbf{2,286\text{ 公噸}}$燒結月壤（以 2.0 t/m³ 計，約為邊長 10.5 公尺的立方體）。雖然原料可就地取得，但鬆散月壤導熱率極低（~$0.01\text{ W/(m}\cdot\text{K)}$；燒結後 ~0.5–1.5 W/(m·K)），若無沉重金屬熱交換器難以快速充放熱，且白天充電須把擁擠山脊上的太陽能陣列放大 2–3 倍。

### 4. 軌道輸能的繞射極限與效率（$L = 5,000\text{ km}$ ELFO 軌道）

月球無大氣層，光波與毫米波均無大氣吸收衰減，波束大小主要由**繞射極限**（$d_{\text{spot}} \approx 2.44 \lambda L / D_{\text{tx}}$）決定：

- **35 GHz 微波（$\lambda = 8.57\text{ mm}$），$D_{\text{tx}} = 100\text{ m}$ 發射天線：**
  $d_{\text{spot}} \approx 2.44 \times 0.00857 \times 5 \times 10^6 / 100 \approx \mathbf{1,045\text{ 公尺}}$（約 1 公里寬接收陣列；若用 2.45 GHz 更高達 ~15 公里），在狹窄極區山脊上不可行。
- **1.06 µm 近紅外雷射（$\lambda = 1.06 \times 10^{-6}\text{ m}$），$D_{\text{tx}} = 1\text{ m}$ 反射鏡：**
  $d_{\text{spot}} \approx 2.44 \times 1.06 \times 10^{-6} \times 5 \times 10^6 / 1.0 \approx \mathbf{12.9\text{ 公尺}}$，可精準打入永久陰影坑採礦點。
- **效率與散熱：**軌道電轉雷射（~50–60%）× 地面專用光電池（~50–60%）→ 軌道匯流排至月面電網的電轉電效率約 **25–36%**。月面每獲得 **1 MWe**，軌道需配 **~3–4 MWe** 太陽能並排出 **~1.5–2 MW** 廢熱，月面接收端亦須排出 **~1 MW** 低溫廢熱（350 K 下約需 **~935–1,870 m²** 散熱面積）。若改採雷射直接加熱採冰或燒結（跳過地面光電轉換），地面吸收效率可達 **>85%**。
- **與月面高壓鋁纜（HVDC）比較：**以 10 kV（10 A）透過鋁導體（$\rho \approx 2.8 \times 10^{-8}\ \Omega\cdot\text{m}$、密度 2,700 kg/m³）傳輸 100 kW、距離 10 公里（往返 20 公里導體）、允許 2% 損耗（$R = 20\ \Omega$），僅需截面積 $28\text{ mm}^2$、導體總重約 **1.5 公噸**（外加絕緣與耐月塵鋪設結構），使固定短中程 PSR 路線仍具競爭力。

### 一致性與來源

已核對 [canon/laws-tw](../../canon/laws-tw.md)、[canon/timeline-tw](../../canon/timeline-tw.md)、[wiki-tw/concepts/lunar-base-development](../concepts/lunar-base-development.md)、[wiki-tw/tech/lunar-resource-utilization](./lunar-resource-utilization.md) 與 [wiki-tw/concepts/geopolitical-drivers-of-space-expansion](../concepts/geopolitical-drivers-of-space-expansion.md)。無正典衝突；所有數值均為條件性設計邊界，並非核准時程或財務可行性證明。

- 來源：[NASA: Fission Surface Power](https://www.nasa.gov/tdm/fission-surface-power/)、[NASA: Moon fact sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html)、[NASA: south polar environment](https://www.nasa.gov/reference/moonbase-environment/)、[USGS: lunar resource assessment](https://pubs.usgs.gov/circ/1507/cir1507.pdf)、[OpenStax: diffraction and Stefan–Boltzmann radiation](https://openstax.org/subjects/science)。

## 影響

- 依託既有南極前哨可降低階段 0–1 的啟動成本，但迫使基地針對火箭羽流、水平陰影與核能輻射採取嚴格的輻射分區設計。
- 核分裂可供應連續工業用電。能否節省登月載重，取決於場址連續無日照的時間、該時段的用電需求，以及各方案的運抵質量與壽命。要把廢熱用於採冰，還須驗證實際輸熱路線。
- 月球無大氣層使 **ELFO 軌道雷射輸能**在物理上遠優於微波，特別適合陰影坑遠距供電，但也帶來軍民兩用定向能治理與安全摩擦（[wiki-tw/concepts/geopolitical-drivers-of-space-expansion](../concepts/geopolitical-drivers-of-space-expansion.md)）。
- 南極地形與地球化學限制可能在長期催生分工：極區維持水資源、後勤與科研樞紐，平坦的高鈦月海平原承接第二階段重工業與電磁彈射外運（[wiki-tw/tech/lunar-earth-cargo-system](./lunar-earth-cargo-system.md)）。

## 待解問題

- 哪些監管、發射安全、自動化換料與除役機制，能讓兆瓦級 HALEU 月面核能園區在政治與工程上皆具永續性？
- 在永久陰影坑供電上，計入軌道發射質量、散熱面積與軍民兩用安全治理後，ELFO 軌道雷射星座在何種距離、坡度與功率門檻下會優於月面高壓鋁纜？
- 當工業規模達到何種電力或年產量門檻時，南極山脊擁擠、地形限制與缺鐵鈦會迫使業者另開高鈦月海重工業園區？

這些檢查項目已追蹤於 [open-questions-tw](../../open-questions-tw.md)。
