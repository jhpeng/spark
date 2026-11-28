---
title: "月球工業化與工廠擴張：未來 25 年推演（2031–2051）"
id: "lunar-industrial-mid-term"
period: "2026-11-24/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# 月球工業化與工廠擴張：未來 25 年推演（2031–2051）

基準：[forecasts-tw/index](./index.md) · 未來五年近程樹：[forecasts-tw/lunar-outpost-near-term](./lunar-outpost-near-term.md) · 未來 125 年長程樹：[forecasts-tw/lunar-expansion](./lunar-expansion.md)

本中程主題預測樹涵蓋滾動式 125 年預測網格中的**每 5 年層（`Y0+5` 至 `Y0+25`：`2031`、`2036`、`2041`、`2046`、`2051`）**，銜接國家主導的南極前哨建置（`2027–2031`）與真正的**工業工廠轉型**：檢驗外部付費需求（如 `ai-industrial-expansion` 帶動軌道算力、`earth-development-limits` 或持續的公共工業補貼）是否於 `2036` 出現、「第零號工廠」土建與試驗 ISRU 是否於 `2041` 落地，以及人類能否在 `2046–2051` 由試驗供電擴大到兆瓦級核能／混合供電園區（[wiki-tw/tech/lunar-south-pole-industrial-power](../wiki-tw/tech/lunar-south-pole-industrial-power.md)）。

### 為什麼科研前哨可能維持多年，工廠卻遲遲沒有動工

對 2031 年「設施運轉，且有兩個獨立計畫取得使用經費」，這次將主觀估計由 60% 調為 40%。NASA 在六月公告的四項月面投送案，讓幾家廠商排入航班，但背後是同一個採購者。ESA 規劃的中繼站則有另一種出資方式：NASA 用運輸換取使用權。這兩件事使共用服務更可信。設備仍要落地運作，兩個使用計畫也要各自拿到預算。近程樹逐年達標的路徑，只是這個 40% 綜合判斷可能涵蓋的一條路。[月球貨運買方](../wiki-tw/concepts/lunar-base-development.md) · [中繼使用權與公部門預算](../wiki-tw/society/state-funded-space-industry.md) · [NASA 投送採購](https://www.nasa.gov/news-release/nasa-awards-more-moon-base-science-previews-new-opportunities/) · [ESA 中繼合作](https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/moon/lunar-science-tech-demos/lunar-pathfinder)

若 2031 年達標，我們估計連續三年共用且有人出資建試驗工廠的機率為 25%，連續三年共用但沒有這筆工廠資金為 50%，未能維持三年共用為 25%。目前買家願意為科研、移動、通訊付款。工業買家還要指定產品、驗收品質並承擔交貨成本。地緣衝突可以同時提高自主通訊的價值、分散願意共用設施的客戶。預算妥協也可能保住首次登月，卻延後第二趟貨運招標。若只把 2031 年達標機率從 40% 改為 20% 或 60%，2036 年共用服務的估計便從 51% 變為 43% 或 59%。這是情境敏感度分析。[公共經費](../wiki-tw/society/state-funded-space-industry.md) · [地緣政治的不同路徑](../wiki-tw/concepts/geopolitical-drivers-of-space-expansion.md)

## 樹狀總覽

括號依序列出條件機率與累計路徑機率。證據截點為 2026-11-28，11 個葉節點的精確機率合計 100%。2034–2036 年達到共用服務門檻的估計為 **51%**：及時部署並取得試驗工廠資助占 10%，及時部署但沒有這項資助占 20%，延後部署仍達標占 21%。這最後一組未再區分有無工業買家。

```text
2026 基準 (index)
├── 2031 · 南極初期公用設施部署並鎖定 2032–2036 合約：outpost-utilities-2031 (40% | 路徑 40.0%) [pending]
│   ├── 2036 · 共用月面服務上線且工業需求獲資助：services-and-demand-2036 (25% | 路徑 10.0%) [pending]
│   │   ├── 2041 · 第零號停機坪、≥40 kWe 供電與 ≥1 噸/年試驗 ISRU：pilot-factory-2041 (60% | 路徑 6.0%) [pending]
│   │   │   ├── 2046 · 供電達 0.5 MWe，且年度驗收產量達十公噸：mw-industrial-park-2046 (35% | 路徑 2.1%) [pending]
│   │   │   │   ├── 2051 · 供電達 2 MWe，並向軌道交貨或設立月海分區：scaled-lunar-industry-2051 (40% | 路徑 0.84%) [pending] *
│   │   │   │   └── 2051 · 供電與對外交貨或月海分區未能同時達標：local-supply-cap-2051 (60% | 路徑 1.26%) [pending] *
│   │   │   └── 2046 · 供電或年度驗收產量未達門檻：sub-mw-plateau-2046 (65% | 路徑 3.9%) [pending] *
│   │   └── 2041 · 場地工程、運作供電或試驗產量未達門檻：pilot-delayed-2041 (40% | 路徑 4.0%) [pending]
│   │       ├── 2046 · 2046 年前補完試驗 ISRU 與第零號工廠（延遲 5 年）：late-pilot-2046 (55% | 路徑 2.2%) [pending] *
│   │       └── 2046 · 試驗廠仍有一項以上運作門檻未達標：isru-economics-fail-2046 (45% | 路徑 1.8%) [pending] *
│   ├── 2036 · 共用月面服務上線，工業試驗廠經費未達標：services-science-only-2036 (50% | 路徑 20.0%) [pending]
│   │   ├── 2046 · 工業買家出資的試驗工廠開始達標運作：late-industrial-pivot-2046 (35% | 路徑 7.0%) [pending] *
│   │   └── 2046 · 截至 2046 年仍未建成達標的試驗工廠：permanent-science-outpost-2046 (65% | 路徑 13.0%) [pending] *
│   └── 2036 · 初期公用設施受挫，未能達 3 年共用服務：services-stalled-2036 (25% | 路徑 10.0%) [pending] *
└── 2031 · 2031 年前未部署初期公用設施或鎖定共用承諾：no-outpost-utilities-2031 (60% | 路徑 60.0%) [pending]
    ├── 2036 · 延後復原仍於 2036 年前達成共用月面服務：delayed-services-2036 (35% | 路徑 21.0%) [pending] *
    └── 2036 · 至 2036 年仍未建成共用月面服務：no-services-2036 (65% | 路徑 39.0%) [pending]
        ├── 2051 · 前兩關未達標後，2049–2051 年共用服務運作：shared-services-after-two-misses-2051 (45% | 路徑 17.55%) [pending] *
        └── 2051 · 2049–2051 年共用服務仍未達標：no-shared-services-after-two-misses-2051 (55% | 路徑 21.45%) [pending] *
```

## 可觀察的里程碑

```spark-visual
{
  "type": "phase-progression",
  "id": "lunar-mid-term-progression",
  "title": "月球基地邁向兆瓦級工廠里程碑（2031–2051）",
  "scale_mode": "schematic",
  "caption": "示意圖（非等比例）：2031 至 2051 年五個 5 年期點。從共用科研前哨（2036）跨入兆瓦工廠（2046–2051）必須有明確的外部付費工業需求驅動。",
  "params": {
    "stages": [
      {
        "code": "2031",
        "label": "初期設施與合約",
        "metric": "≥1 公用設施 · 2032–2036 預算",
        "summary": "部署初期數 kW 級南極電力／通訊／移動設施，並有多年期預算支持 ≥2 個計畫共用營運。"
      },
      {
        "code": "2036",
        "label": "共用服務＋工業需求",
        "metric": "≥2 計畫（3 年）＋ 工業買家",
        "summary": "共用南極服務連續運作 3 年，且出現明確付費工業買家或公共工業計畫資助試驗產線。"
      },
      {
        "code": "2041",
        "label": "第零號工廠與試驗 ISRU",
        "metric": "≥40 kWe · ≥1 噸/年產品",
        "summary": "燒結停機坪／防爆堤、≥40 kWe 連續核能／混合供電，以及 ≥1 公噸／年經驗證的月面水、氧或燒結結構件產出。"
      },
      {
        "code": "2046",
        "label": "兆瓦級工業園區",
        "metric": "≥0.5 MWe · ≥10 噸/年產出",
        "summary": "兆瓦級南極核能／混合電力園區（可搭 PSR 雷射或鋁纜）支撐每年 ≥10 公噸耗材或大宗材料產出。"
      },
      {
        "code": "2051",
        "label": "規模化地月工業",
        "metric": "多兆瓦 · 軌道供應／月海分區",
        "summary": "月球工廠突破基地自用限制，開始向軌道客戶常態供貨，或在平坦高鈦月海啟動自動化重工業分區。"
      }
    ]
  }
}
```

所有結果均依 [forecasts-tw/index](./index.md) 的共用判定規範評估；缺乏證據時整組維持 `unresolved`。

| 年份 | 里程碑 | 判定標準 |
|---|---|---|
| **2031** | **初期公用設施與共用合約** | 至少一套數 kW 級南極公用設施（電力、通訊或移動）運作中，且多年期資助合約涵蓋 ≥2 個獨立計畫於 2032–2036 共用營運。 |
| **2036** | **共用服務＋工業需求獲資助** | 達成 3 年共用月面服務標準（2034–2036 連續 3 年、≥2 獨立計畫、≥2 類服務），且有付費工業買家或公共工業計畫資助 ≥1 公噸／年試驗工廠（藉此區分純科研站與工業擴張）。 |
| **2041** | **第零號工廠與試驗 ISRU 運作** | 燒結停機坪與防爆土堤支撐重複重型起降，≥40 kWe 連續核能／混合電網年運轉 ≥180 天，且試驗 ISRU 年產 ≥1 公噸經驗證的月球氧、水或燒結結構件。 |
| **2046** | **兆瓦級工業園區運作** | 南極運作 ≥0.5 MWe 連續核能／混合電力園區（視需要搭 ELFO 軌道雷射或高壓鋁纜供電 PSR），且在地產出達 ≥10 公噸／年合格耗材或大宗材料。 |
| **2051** | **多兆瓦規模化與對外供應** | 月球工業總電力達 ≥2 MWe 連續輸出，且開始向地月／軌道客戶（如軌道算力或燃料站）常態供應推進劑／結構材，或於平坦高鈦月海啟動第二座自動化重工業分區。 |

判定 2041 年及其延後達標的路徑時，在截止日前十二個月內須有一公噸經驗證的產品，且同一段期間至少有 180 天的供電達標。2046 年採截止日前十二個月實際驗收十公噸，且年底具備運作中的連續供電。2051 年須有紀錄證實年底在役的連續電力容量，並向地月或軌道客戶至少完成兩次分別列入裝載清單且通過驗收的交貨，或已有第二處高鈦月海工地實際開工。僅取得訂單或公布選址，該項條件仍待查驗。

## 分岔

### 2031 — 南極初期公用設施部署並鎖定 2032–2036 合約

- **承接路徑**：`index`（2026 基準；涵蓋所有歷程，亦含五年近程樹未展開的路徑 [forecasts-tw/lunar-outpost-near-term](./lunar-outpost-near-term.md)）
- **問題**：能否在 `2031-12-31` 前部署南極初期公用設施並鎖定 2032–2036 共用營運承諾？
- **期限**：`2031-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `outpost-utilities-2031` | 南極初期公用設施部署並鎖定 2032–2036 合約 | 40% | 40.0% | `low` | `pending` | `active` |
| `no-outpost-utilities-2031` | 2031 年前未部署初期公用設施或鎖定共用承諾 | 60% | 60.0% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`outpost-utilities-2031`（40%）**：涵蓋 2027–2031 準時與輕微遞延路徑，NASA（CLPS 2／月面設施部署）與／或中國（ILRS 基本組件）完成初期數 kW 設施並編列 2032–2036 預算。
  - **`no-outpost-utilities-2031`（60%）**：反映重型登月器（Starship／Blue Moon）嚴重延期、連續失敗或載人登月後政治降溫退回插旗造訪。
- **驗證與修訂訊號**：核對在役設備、兩份可獨立續訂的計畫預算與雙方的使用合約。近程樹有些分支止於著陸復原，仍須追蹤其 2031 年採購結果。[五年近程樹](./lunar-outpost-near-term.md)

---

### 2036（復原分岔）— 錯過 2031 後的共用月面服務

- **承接路徑**：`index` → `no-outpost-utilities-2031`
- **問題**：錯過 2031 門檻後，延後計畫能否仍在 `2036-12-31` 前達成 3 年共用月面服務？
- **期限**：`2036-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `delayed-services-2036` | 延後復原仍於 2036 年前達成共用月面服務 | 35% | 21.0% | `low` | `pending` | `active` |
| `no-services-2036` | 至 2036 年仍未建成共用月面服務 | 65% | 39.0% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`delayed-services-2036`（35%）**：2032–2033 快速補建（例如 ILRS 2035 基本站或恢復部署的 NASA 月面設施）仍趕上 2034–2036 的 3 年紀錄。
  - **`no-services-2036`（65%）**：錯過 2031 後只剩 2 年部署期即須在 2034 啟動連續 3 年服務，實務上極易錯過 2036。
- **驗證與修訂訊號**：追蹤 2032–2034 公用設施部署與跨計畫共用協議。

---

### 2036 — 共用月面服務上線與外部工業需求驗證

- **承接路徑**：`index` → `outpost-utilities-2031`
- **問題**：至 `2036-12-31`，南極共用服務是伴隨獲資助的工業需求上線、已共用但試驗廠經費未達標，或共用服務未達門檻？
- **期限**：`2036-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `services-and-demand-2036` | 共用月面服務上線且工業需求獲資助 | 25% | 10.0% | `low` | `pending` | `active` |
| `services-science-only-2036` | 共用月面服務上線，工業試驗廠經費未達標 | 50% | 20.0% | `low` | `pending` | `active` |
| `services-stalled-2036` | 初期公用設施受挫，未能達 3 年共用服務 | 25% | 10.0% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`services-and-demand-2036`（25%）**：最核心的**動機門檻**——`ai-industrial-expansion`（如具備商業競爭力的軌道算力下訂推進劑與結構）、`earth-development-limits` 或持續的 `state-funded-expansion` 戰略後勤，實際出資啟動 ≥1 噸／年試驗工廠。
  - **`services-science-only-2036`（50%）**：科研、通訊或運輸客戶可以支撐共用據點，工業客戶則可能繼續進口、缺乏預算，或僅出資進行較小規模的試驗。
  - **`services-stalled-2036`（25%）**：預算撤回、硬體磨損或地緣分裂導致無法維持連續 3 年共用服務。
- **驗證與修訂訊號**：追蹤商業軌道算力經濟性（[wiki-tw/tech/orbital-data-centers](../wiki-tw/tech/orbital-data-centers.md)）、AI 能源與供應趨勢（[wiki-tw/concepts/ai-driven-industrial-demand](../wiki-tw/concepts/ai-driven-industrial-demand.md)）及具約束力的 ISRU 採購合約。

---

### 2046（需求轉向分岔）— 尚無工廠資助的前哨能否吸引後續工業投資

- **承接路徑**：`index` → `outpost-utilities-2031` → `services-science-only-2036`
- **問題**：若 2036 年的試驗產線尚未取得達標規模的資金，是否有取得工業經費的試驗廠在 `2046-12-31` 前達到 2041 年的運作標準？
- **期限**：`2046-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `late-industrial-pivot-2046` | 工業買家出資的試驗工廠開始達標運作 | 35% | 7.0% | `very-low` | `pending` | `active` |
| `permanent-science-outpost-2046` | 截至 2046 年仍未建成達標的試驗工廠 | 65% | 13.0% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`late-industrial-pivot-2046`（35%）**：政府後勤計畫、商業飛行業者或軌道產業都可出資，讓試驗廠在 2046 年前達到 2041 年的場地、供電與產量標準。分別查核授標、發射與啟用紀錄。
  - **`permanent-science-outpost-2046`（65%）**：若地球製造與運輸更便宜，月面可能只維持小型科研前哨。這個結果也包含前哨後來關閉的情況。
- **驗證與修訂訊號**：比較 2040 年代地球入軌運費與地月推進劑需求。

---

### 2041 — 第零號工廠土建、≥40 kWe 供電與 ≥1 噸／年試驗 ISRU

- **承接路徑**：`index` → `outpost-utilities-2031` → `services-and-demand-2036`
- **問題**：能否在 `2041-12-31` 前讓燒結停機坪／防爆堤、≥40 kWe 連續核能／混合供電與 ≥1 公噸／年試驗 ISRU 上線運作？
- **期限**：`2041-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `pilot-factory-2041` | 第零號停機坪、≥40 kWe 供電與 ≥1 噸/年試驗 ISRU | 60% | 6.0% | `very-low` | `pending` | `active` |
| `pilot-delayed-2041` | 場地工程、運作供電或試驗產量未達門檻 | 40% | 4.0% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`pilot-factory-2041`（60%）**：若工業贊助者出資擴充電源並支持多次投送，五年內可能建成試驗級供電、穩固著陸場，並驗證公噸級的產量（[wiki-tw/tech/lunar-resource-utilization](../wiki-tw/tech/lunar-resource-utilization.md)）。
  - **`pilot-delayed-2041`（40%）**：核發射審批卡關、月塵卡死挖土機或高溫坩堝／電極耗損，使試驗產量延過 2041。
- **驗證與修訂訊號**：NASA 於 2026-11-23 為 20 kWe 的 LR-1 徵案，目標是 2030 年達可發射狀態。追蹤實際交付功率、可用時數、其他電源是否到位，以及重型降落後鋪面與試驗產線能否繼續使用。[極區供電採購](../wiki-tw/tech/lunar-south-pole-industrial-power.md) · [NASA 徵案](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/)

---

### 2046（復原分岔）— 錯過 2041 試驗 ISRU 的後果

- **承接路徑**：`index` → `outpost-utilities-2031` → `services-and-demand-2036` → `pilot-delayed-2041`
- **問題**：錯過 2041 後，試驗 ISRU 能否在 `2046-12-31` 前補完，並符合相同的場地、供電和產量門檻？
- **期限**：`2046-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `late-pilot-2046` | 2046 年前補完試驗 ISRU 與第零號工廠（延遲 5 年） | 55% | 2.2% | `very-low` | `pending` | `active` |
| `isru-economics-fail-2046` | 試驗廠仍有一項以上運作門檻未達標 | 45% | 1.8% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`late-pilot-2046`（55%）**：工程改良克服早期磨損與坩堝壽命問題，延續通往 `local-consumables-2076` 的路線。
  - **`isru-economics-fail-2046`（45%）**：即使生產成本可能低於進口，採購延誤、運輸失敗或資金撤出仍可能讓試驗廠未達門檻。比較備品與合格產品成本時，須取得實際運作數據。
- **驗證與修訂訊號**：衡量進口備品質量比與在地液氧 vs. 地球運入液氧的完整單價。

---

### 2046 — 兆瓦級南極核能／混合工業園區運作

- **承接路徑**：`index` → `outpost-utilities-2031` → `services-and-demand-2036` → `pilot-factory-2041`
- **問題**：能否在 `2046-12-31` 前於南極運作 ≥0.5 MWe 連續核能／混合電力園區，並支撐 ≥10 公噸／年在地產出？
- **期限**：`2046-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `mw-industrial-park-2046` | 供電達 0.5 MWe，且年度驗收產量達十公噸 | 35% | 2.1% | `very-low` | `pending` | `active` |
| `sub-mw-plateau-2046` | 供電或年度驗收產量未達門檻 | 65% | 3.9% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`mw-industrial-park-2046`（35%）**：從 2041 年門檻算起，供電須提高至 500/40 = 12.5 倍，產品則須由每年一公噸經驗證的產量，增加至每年十公噸通過驗收。500 kWe 相當於 NASA 2026 年 11 月 LR-1 徵案功率 20 kWe 的 25 倍。大型機組或混合供電可提供此功率。下一座廠仍須另籌經費並取得數次貨運機會。在五年內同時達到這些條件，主觀估計為 35%。[反應爐與混合供電規模](../wiki-tw/tech/lunar-south-pole-industrial-power.md) · [NASA 徵案](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/)
  - **`sub-mw-plateau-2046`（65%）**：這也包括已供應 500 kWe 但當年客戶實收不到十公噸、小型試驗廠、停工與關閉。後續應查電表讀值、收貨憑證及設備汰換預算。
- **驗證與修訂訊號**：追蹤兆瓦級太空核分裂研發、HALEU 發射許可與每年十噸級 ISRU 實產紀錄。

---

### 2051 — 多兆瓦製造、地月軌道供應或高鈦月海分區

- **承接路徑**：`index` → `outpost-utilities-2031` → `services-and-demand-2036` → `pilot-factory-2041` → `mw-industrial-park-2046`
- **問題**：至 `2051-12-31`，月球工業是否達到 ≥2 MWe 並進入常態軌道供應（或開啟高鈦月海重工業分區）？
- **期限**：`2051-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `scaled-lunar-industry-2051` | 供電達 2 MWe，並向軌道交貨或設立月海分區 | 40% | 0.84% | `very-low` | `pending` | `active` |
| `local-supply-cap-2051` | 供電與對外交貨或月海分區未能同時達標 | 60% | 1.26% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`scaled-lunar-industry-2051`（40%）**：如果 2046 年剛好達標，五年內還須將連續供電提高四倍，並取得付費的軌道客戶或增設另一處工地。40% 的主觀估計納入政府作為主要買家、為初期交貨或擴建付費的情境。收到重複交貨訂單，或有資金的月海施工設備已送抵時，應調高估計。
  - **`local-supply-cap-2051`（60%）**：基地雖可節省進口，對外買家仍可能不足。這個結果也包含原廠停運、分區工程停滯，或供電充足卻只服務本地。獲利與否須另查實際營運帳目。
- **驗證與修訂訊號**：追蹤地月推進劑／結構交貨紀錄、月球自製太陽能板／金屬驗證，以及月海重工業選址承諾（[wiki-tw/tech/lunar-earth-cargo-system](../wiki-tw/tech/lunar-earth-cargo-system.md)）。

### 2051 — 連續錯過兩次期限後能否建成共用服務

- **承接路徑**：`no-services-2036`
- **問題**：錯過 2031 與 2036 年門檻後，是否有任一月面系統達到長程樹對 2049–2051 年共用服務的要求，並在年底仍運作？
- **期限**：`2051-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `shared-services-after-two-misses-2051` | 前兩關未達標後，2049–2051 年共用服務運作 | 45% | 17.55% | `very-low` | `pending` | `active` |
| `no-shared-services-after-two-misses-2051` | 2049–2051 年共用服務仍未達標 | 55% | 21.45% | `very-low` | `pending` | `active` |

同一系統須在三年觀察期間為兩個獨立出資的計畫提供至少兩類服務。新的科研或運輸預算可能在十五年間促成補建，但連續兩次未達標也可能源自持續的需求、運輸或治理限制，因此給復原 45%。其他情境包括各國分別設站、短期試辦或年底前停辦。查核每個計畫的付款、使用協議與服務紀錄。南極以外的月面設施也可達標。[2051 年共用服務標準](./lunar-expansion.md)

## 依賴與未決驗證

- **核心技術與經濟依賴**：[wiki-tw/tech/lunar-south-pole-industrial-power](../wiki-tw/tech/lunar-south-pole-industrial-power.md)、[wiki-tw/tech/lunar-resource-utilization](../wiki-tw/tech/lunar-resource-utilization.md)、[wiki-tw/concepts/ai-driven-industrial-demand](../wiki-tw/concepts/ai-driven-industrial-demand.md) 與 [wiki-tw/concepts/earth-development-limits](../wiki-tw/concepts/earth-development-limits.md)。
- **未解檢查**：HALEU 發射審批、月塵磨損壽命、ELFO 雷射與鋁纜交叉門檻及外部付費需求，持續追蹤於 [open-questions-tw](../open-questions-tw.md)。

## 修訂紀錄

- `2026-11-28` 原有「≥40–100 kWe」與「≥0.5–1 MWe」範圍不明，現以各自下限作判準，並說明營運與對外交貨所需紀錄。複核供電與產量擴大幅度後，將 2046、2051 年條件機率由各 55% 改為 35%、40%，如期擴張路徑的精確機率由 1.815% 降至 0.84%。在原占 39% 的葉節點下新增 2051 年復原分岔。 [複核紀錄](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` 將 2031 年估計從 60/40 改為 40/60。給定 2031 年及時建成前哨，2036 年「共用且工廠獲資助／共用但工廠未獲資助／共用未達標」由 55/30/15 改為 25/50/25。2031 年未達標後的復原機率沿用 35%，加權後 2036 年共用服務總機率由 65% 改為 51%。前版各期數值可查 Git 歷史。 [討論紀錄](../sessions/2026-11-28-lunar-development-outlook.md)

- `2026-11-24`：建立 25 年中程月球工業化預測樹（`2031–2051`，每 5 年一期），銜接 [forecasts-tw/lunar-outpost-near-term](./lunar-outpost-near-term.md)（`2027–2031`）與 [forecasts-tw/lunar-expansion](./lunar-expansion.md)（`2051–2151`）。
