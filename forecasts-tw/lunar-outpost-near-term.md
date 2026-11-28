---
title: "月球南極前哨建置：未來五年逐年推演（2027–2031）"
id: "lunar-outpost-near-term"
period: "2026-11-24/2031-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# 月球南極前哨建置：未來五年逐年推演（2027–2031）

基準：[forecasts-tw/index](./index.md) · 長期伴隨預測樹：[forecasts-tw/lunar-expansion](./lunar-expansion.md)

這是滾動式 125 年預測的逐年層，從極區著陸與探勘，推演至多個計畫共用一套設施。各國政府已在購買科研與運輸服務。月球能否持續生產物資，還取決於客戶的實際用量及從地球運送的替代成本。

## 樹狀總覽

11 個葉節點的精確機率合計 100%。有兩條路徑在 2031 年底前取得涵蓋 2032–2036 年的合約。各年均如期達標的路徑占 6.2%，到 2029 年才補齊極區運輸、之後設施運作且取得客戶承諾的路徑占 19.0%。兩者合計約占全部歷史的 **25.2%**。其他尚未展開的路徑也可能簽約。[中程樹](./lunar-industrial-mid-term.md)涵蓋所有歷史，並要求設施在 2031 年底仍運作。

```text
2026 基準 (index)
├── 2027 · 可重複無人南極軟著陸與中繼到位：south-pole-access-2027 (35% | 路徑 35.0%) [pending]
│   ├── 2028 · 載人重返月球或極區探勘車發射：crewed-or-recon-2028 (70% | 路徑 24.5%) [pending]
│   │   ├── 2029 · 極區揮發分原位實測與基礎越夜存活：polar-survey-night-survival-2029 (65% | 路徑 15.9%) [pending]
│   │   │   ├── 2030 · 首座初期月面公用設施部署（電／訊／移動）：initial-utility-deployed-2030 (60% | 路徑 9.6%) [pending]
│   │   │   │   ├── 2031 · 鎖定多年期共用公用設施合約：shared-service-contracts-2031 (65% | 路徑 6.2%) [pending] *
│   │   │   │   └── 2031 · 未達成符合條件的多年期共用服務承諾：isolated-missions-only-2031 (35% | 路徑 3.3%) [pending] *
│   │   │   └── 2030 · 2030 年前未部署初期月面公用設施：no-initial-utility-2030 (40% | 路徑 6.4%) [pending]
│   │   │       ├── 2031 · 2031 年前補完初期公用設施部署：delayed-utility-2031 (60% | 路徑 3.8%) [pending] *
│   │   │       └── 2031 · 至 2031 年底仍無符合條件的多任務月面設施：flags-and-footprints-only-2031 (40% | 路徑 2.5%) [pending] *
│   │   └── 2029 · 極區探勘數據或越夜存活示範未達標：no-polar-survey-2029 (35% | 路徑 8.6%) [pending]
│   │       ├── 2031 · 2031 年前補齊極區探勘與越夜存活：delayed-survey-2031 (60% | 路徑 5.1%) [pending] *
│   │       └── 2031 · 極區運作瓶頸持續至 2031 年：polar-ops-bottleneck-2031 (40% | 路徑 3.4%) [pending] *
│   └── 2028 · 載人著陸與極區探勘發射均未達成：no-crewed-or-recon-2028 (30% | 路徑 10.5%) [pending]
│       ├── 2030 · 2030 年前恢復載人登月或極區探勘：delayed-crewed-or-recon-2030 (65% | 路徑 6.8%) [pending] *
│       └── 2030 · 至 2030 年底仍未達成載人著陸或極區探勘發射：program-stretchout-2030 (35% | 路徑 3.7%) [pending] *
└── 2027 · 極區著陸次數、酬載量或中繼未達門檻：no-south-pole-access-2027 (65% | 路徑 65.0%) [pending]
    ├── 2029 · 2029 年前恢復南極無人著陸（延遲 2 年）：delayed-access-recovery-2029 (65% | 路徑 42.3%) [pending]
    │   ├── 2031 · 補上著陸進度後，月面設施運作且兩個計畫已取得使用經費：late-access-utility-buyers-2031 (45% | 路徑 19.0%) [pending] *
    │   └── 2031 · 月面設施運作或兩筆使用承諾未達標：late-access-no-utility-buyers-2031 (55% | 路徑 23.2%) [pending] *
    └── 2029 · 至 2029 年底仍未達成極區運輸與中繼門檻：chronic-access-stall-2029 (35% | 路徑 22.8%) [pending] *
```

## 可觀察的里程碑

```spark-visual
{
  "type": "phase-progression",
  "id": "lunar-outpost-near-term-progression",
  "title": "南極前哨站建置逐年里程碑（2027–2031）",
  "scale_mode": "schematic",
  "caption": "示意圖（非等比例）：根據 2026 年 NASA／CNSA 實際時程建立的 2027–2031 探測與初期基礎設施里程碑。此五年視窗內不預期出現商業月球工廠。",
  "params": {
    "stages": [
      {
        "code": "2027",
        "label": "無人著陸與中繼",
        "metric": "≥2 次著陸 · ≥500 kg · ≥1 中繼",
        "summary": "2026–2027 年於南極完成至少 2 次無人軟著陸（累計 ≥500 kg），並有至少 1 個月球通訊／導航中繼節點運作。"
      },
      {
        "code": "2028",
        "label": "載人重返／探勘發射",
        "metric": "載人登月 或 極區探勘車",
        "summary": "完成載人登月著陸，或成功發射專用極區揮發分探勘車（PROMISE／嫦娥七號等級）前往南極。"
      },
      {
        "code": "2029",
        "label": "原位探勘與越夜存活",
        "metric": "實測數據 · 度過 ≥1 次月夜",
        "summary": "回傳南極月壤／揮發分原位實測數據，且至少一套月面設備度過完整月夜或極區黑夜後恢復運作。"
      },
      {
        "code": "2030",
        "label": "首座初期公用設施",
        "metric": "≥1 座電力／通訊／移動節點",
        "summary": "於南極部署並啟用至少一套多任務初期公用設施（數 kW 級電力、月面通訊樞紐或共用移動／貨運載具）。"
      },
      {
        "code": "2031",
        "label": "共用服務合約定案",
        "metric": "≥2 計畫 · 2032–2036 預算",
        "summary": "簽署多年期資助合約，讓至少 2 個獨立計畫共用南極電力、通訊或貨運服務，鋪路通往 2036 里程碑。"
      }
    ]
  }
}
```

所有結果均依 [forecasts-tw/index](./index.md) 的共用判定規範，僅按原訂期限與標準評估；缺乏可核實紀錄時整組維持 `unresolved`。以下里程碑適用於在月球南極運作的任何國家、國際聯盟或商業主體（NASA／Artemis、CNSA／ILRS 或民間業者）。

### 2027–2031 里程碑的證據，查核至 2026-11-28

| 計畫 | 已觀察到的承諾或試驗 | 對分岔的意義 |
|---|---|---|
| NASA、SpaceX 與 Blue Origin | NASA 11 月 4 日的更新將 Artemis III 訂為 2027 年近地軌道交會與對接試驗，Artemis IV 的載人登月目標為 2028 年。[載人試飛時序](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [NASA 任務架構](https://www.nasa.gov/missions/artemis/nasa-shares-plans-to-accelerate-artemis-return-to-moon/) | 承包商試驗可降低載人任務風險。地球軌道試飛對 2027 月面交貨門檻的貢獻為零。 |
| 月面運送 | Voyager 11 月 24 日報告 Griffin-1 已完成環境測試，目標於 2027 年 1 月發射。NASA 將 IM-3 的著陸區列為 Reiner Gamma，另規劃部署中繼衛星。[登月器選址與任務清單](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [Voyager 試驗報告](https://voyagertechnologies.com/insights/testing-like-we-fly/) · [NASA 任務說明](https://www.nasa.gov/moonbase-phases/) | Griffin 的落點目標在穆頓山附近。[場址選擇](https://voyagertechnologies.com/insights/how-voyager-chose-griffins-lunar-landing-site/)IM-3 可協助部署中繼，預定著陸區則在南緯 80 度以北。每次任務須按實際著陸座標與驗收酬載質量計算。 |
| 中國探月計畫 | 中國載人航天工程辦公室 8 月 23 日公告嫦娥七號錯過 2026 年預定窗口，未給出替代日期。國家航天局於 2025 年 4 月選定嫦娥八號國際合作酬載，目標為 2029 年前後發射。[中國極區任務進度](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [嫦娥七號公告](https://www.cmse.gov.cn/xwzx/202608/t20260823_57750.html) · [嫦娥八號遴選公告](https://www.cnsa.gov.cn/n6758823/n6758838/c10663391/content.html) | 仍保留七號於 2027 年極區著陸的可能。八號可支援資源探勘，並測試行動充電站等可供共用的設備。 |
| NASA 貨運與供電 | NASA 於 11 月 7 日宣布八家業者可競爭 CLPS 2 訂單，十年總額上限為 100 億美元。另授予 Blue Origin 運送 PROMISE 的 9,400 萬美元基本合約，另有 1.4 億美元選擇權，並選定 miniCAST 的零組件供應商。[探測車與零組件採購](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [NASA 採購公告](https://www.nasa.gov/news-release/nasa-awards-moon-base-transportation-technology-science-projects/) | PROMISE 目標於 2028 年底發射。應追蹤選擇權行使、整合與實際部署。從採購案總額無法得出商用貨運的每噸運價。 |
| ESA、JAXA 與 ispace | ESA 與 ispace 於 9 月 2 日公布 MAGPIE 極區探勘車簽約消息。ESA 支持探勘車，JAXA 支持的 ispace 第四次任務登月器目標於 2029 年出發。[國際合作探測車](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [ESA 簽約紀錄](https://www.esa.int/ESA_Multimedia/Images/2026/09/MAGPIE_signing_ceremony) · [ispace 任務範圍](https://www.ispace-inc.com/2026/09/02/esa-and-ispace-europe-mark-official-signing-of-europes-first-lunar-polar-ice-exploration-rover-mission/) | 這為揮發分實測增加一條有資金的路徑，探勘車仍可能因搭載它的登月器延期而一起延後。 |
| 工業買家 | Bluefors 已宣布與 Interlune 簽訂氦-3 供應協議，後者也已示範從地球氦氣原料分離氦-3。[買家與地球替代來源](../wiki-tw/concepts/lunar-base-development.md) | 高價氣體的買家可能支持先導探勘，月球產氣運返地球的成本仍待查證。 |

| 年份 | 里程碑 | 為什麼放在這一年（現實依據） | 判定標準 |
|---|---|---|---|
| **2027** | **無人南極著陸與中繼到位** | Griffin-1、嫦娥七號與以沙克爾頓連接山脊為目標的 Blue Moon Mark 1，都是可能的極區著陸任務。既有中繼若在期限時仍可運作，也能達成中繼條件。 | 2026–2027 年於南極區（南緯 80° 以南）完成 ≥2 次無人軟著陸（累計酬載 ≥500 kg），且 ≥1 個月球通訊／導航中繼節點運作。 |
| **2028** | **載人重返或極區探勘車發射** | Artemis IV 載人著陸或 PROMISE 等專用探勘任務均可能達標。 | 完成載人登月著陸，或專用極區揮發分探勘／ISRU 驗證載具成功發射進入地月轉移軌道。 |
| **2029** | **極區揮發分實測與基礎越夜存活** | 若 PROMISE 於 2028 年底發射，預定 18 個月任務期間可能回傳資料。越夜條件也可由另一套設備獨立達成。 | 回傳南極地表月壤／揮發分原位實測成分數據，且至少一套月面設備度過完整月夜或數日極區日食並恢復運作。 |
| **2030** | **首座初期月面公用設施部署** | NASA 第二階段涵蓋 2029–2032 年。11 月 23 日徵案要求 20 kW 電功率的反應爐於 2030 年達可發射狀態。此里程碑須以月面運作判定。[極區月面供電](../wiki-tw/tech/lunar-south-pole-industrial-power.md) · [NASA 徵案](https://www.nasa.gov/directorates/rtmd/nasa-seeks-partners-to-design-first-nuclear-reactor-for-the-moon/) | 至少一套專為多任務設計的初期公用設施（數 kW 級電力站、月面通訊樞紐或共用加壓／貨運移動載具）於南極部署運作。 |
| **2031** | **鎖定多年期共用公用設施合約** | 若有兩個獨立編列預算的計畫承諾使用，反覆採購就可能發展成月面共用服務。 | 有正式多年期合約或預算核准 ≥2 個獨立計畫於 2032–2036 年共用南極電力、通訊或貨物處理。（**不要求**工廠或 ISRU 產線。） |

## 分岔

### 2027 — 可重複無人南極軟著陸與中繼到位

- **承接路徑**：`index`（2026 基準）
- **問題**：能否在 `2027-12-31` 前建立可重複的南極無人軟著陸（≥2 次、≥500 kg）與運作中的中繼節點？
- **期限**：`2027-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `south-pole-access-2027` | 可重複無人南極軟著陸與中繼到位 | 35% | 35.0% | `low` | `pending` | `active` |
| `no-south-pole-access-2027` | 極區著陸次數、酬載量或中繼未達門檻 | 65% | 65.0% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`south-pole-access-2027`（35%）**：Griffin-1 的地面試驗與中國的極區任務硬體，讓達標仍有可能。鵲橋二號於 2024 年完成在軌中繼測試，若期限屆滿時仍在服役，既有中繼也可滿足運作條件。[中繼衛星飛行紀錄](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [中繼測試紀錄](https://english.www.gov.cn/news/202404/12/content_WS6618a4a4c6d0868f4e8e5f98.html)
  - **`no-south-pole-access-2027`（65%）**：兩次著陸都須達南緯 80 度或更南、合計酬載達 500 公斤，且有中繼可用。即使其他緯度有多次任務，只要再錯過發射窗口或送抵酬載質量不足，此分岔仍會未達標。35%／65% 是低信心的主觀判斷。
可用一組假設檢查估計。假設有三個候選任務，各自在期限前完成合格軟著陸的機率為 45%，且彼此獨立，則至少兩次成功的機率為 3 × 0.45² × 0.55 + 0.45³ = 42.525%。若這些歷史另有 80% 同時通過合計質量與中繼門檻，整體約為 34%。兩個機率都是示例。硬體與時程延誤可能同時影響多個任務。NASA 在 2019、2020 年購買的任務有延期紀錄，而本輪 Griffin 已做地面試驗，中繼也有實測。後續應用實際裝載清單、發射機會與共同延期紀錄取代這些假設。[月球服務採購紀錄](../wiki-tw/society/state-funded-space-industry.md)[比較月面運送採購的基準](../wiki-tw/concepts/reference-class-evidence.md)

- **驗證與修訂訊號**：追蹤 CLPS、Artemis 前導與嫦娥七號著陸結果、實送質量與中繼可用率。

---

### 2029（復原分岔）— 錯過 2027 無人著陸門檻的後果

- **承接路徑**：`index` → `no-south-pole-access-2027`
- **問題**：若 2027 年未達標，能否在 `2029-12-31` 前恢復可重複的南極無人著陸？
- **期限**：`2029-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `delayed-access-recovery-2029` | 2029 年前恢復南極無人著陸（延遲 2 年） | 65% | 42.3% | `low` | `pending` | `active` |
| `chronic-access-stall-2029` | 至 2029 年底仍未達成極區運輸與中繼門檻 | 35% | 22.8% | `low` | `pending` | `active` |

判定 2029 年是否補齊運輸門檻時，自 2026 年初累計至 2029 年底的合格著陸與酬載，並查核中繼在 2029 年底是否運作。

- **理由與情境**：
  - **`delayed-access-recovery-2029`（65%）**：多兩年可讓有資金的後續任務驗證修正並完成極區交貨。補上著陸與中繼門檻後，後續需求與設施合約仍待驗證。
  - **`chronic-access-stall-2029`（35%）**：即使繼續飛行，搭載的貨量偏少或一次極區著陸延期，仍足以使整組門檻落空，撤資只是可能原因之一。
- **驗證與修訂訊號**：觀察登月器失事調查、商業合約續約與預算變動。

---

### 2028 — 載人重返月球或極區探勘車發射

- **承接路徑**：`index` → `south-pole-access-2027`
- **問題**：能否在 `2028-12-31` 前完成載人登月著陸，或成功發射專用極區揮發分探勘車？
- **期限**：`2028-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `crewed-or-recon-2028` | 載人重返月球或極區探勘車發射 | 70% | 24.5% | `low` | `pending` | `active` |
| `no-crewed-or-recon-2028` | 載人著陸與極區探勘發射均未達成 | 30% | 10.5% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`crewed-or-recon-2028`（70%）**：若 2027 年已達運輸門檻，2028 年有兩條達標路徑：Artemis IV 的載人著陸或 PROMISE 等專用探勘載具的發射。兩者都可能受發射、登月器整備與預算影響而延遲。
  - **`no-crewed-or-recon-2028`（30%）**：重型載人登月器（HLS）研發延誤加上探勘車酬載延期，可能使兩者雙雙滑過 2028。
- **驗證與修訂訊號**：追蹤 HLS 無人試飛、Artemis 載人整備與 PROMISE 整合進度（[wiki-tw/concepts/lunar-base-development](../wiki-tw/concepts/lunar-base-development.md)）。

---

### 2030（復原分岔）— 錯過 2028 載人或探勘門檻的後果

- **承接路徑**：`index` → `south-pole-access-2027` → `no-crewed-or-recon-2028`
- **問題**：錯過 2028 年後，到 `2030-12-31` 是否已完成載人登月或極區探勘發射？
- **期限**：`2030-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `delayed-crewed-or-recon-2030` | 2030 年前恢復載人登月或極區探勘 | 65% | 6.8% | `low` | `pending` | `active` |
| `program-stretchout-2030` | 至 2030 年底仍未達成載人著陸或極區探勘發射 | 35% | 3.7% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`delayed-crewed-or-recon-2030`（65%）**：美中並行登月計畫提供強烈政治動機在兩年內復原（對齊中國 2030 前載人目標）。
  - **`program-stretchout-2030`（35%）**：載具重大重設計、財政緊縮或政治優先序轉移，將時程拉長至 2030 年代中期。
- **驗證與修訂訊號**：追蹤美中載人登月器試飛與跨年度預算撥款。

---

### 2029 — 極區揮發分原位實測與基礎越夜存活

- **承接路徑**：`index` → `south-pole-access-2027` → `crewed-or-recon-2028`
- **問題**：能否在 `2029-12-31` 前回傳南極原位月壤／揮發分實測數據，且至少一套設備度過完整月夜或極區黑夜？
- **期限**：`2029-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `polar-survey-night-survival-2029` | 極區揮發分原位實測與基礎越夜存活 | 65% | 15.9% | `low` | `pending` | `active` |
| `no-polar-survey-2029` | 極區探勘數據或越夜存活示範未達標 | 35% | 8.6% | `low` | `pending` | `active` |

- **理由與情境**：
  - **`polar-survey-night-survival-2029`（65%）**：探勘任務若及時運作，可測得採樣點與採樣深度的月壤成分。恢復運作的遙測可驗證硬體度過當地實際黑暗時段。礦床的連續分布與工廠可用率仍需其他實測。
  - **`no-polar-survey-2029`（35%）**：<40 K 極寒陷阱、月塵磨損或電池壽命不足，可能導致探勘或越夜失敗。[月球極區地表環境](../wiki-tw/tech/lunar-landing-and-relay-missions.md)
- **驗證與修訂訊號**：追蹤 PROMISE／極區探勘車遙測、揮發分分析論文與黑夜後喚醒紀錄。

---

### 2031（復原分岔）— 錯過 2029 探勘或越夜存活的後果

- **承接路徑**：`index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `no-polar-survey-2029`
- **問題**：錯過 2029 後，能否在 `2031-12-31` 前補齊探勘與越夜存活，還是極區運作瓶頸持續？
- **期限**：`2031-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `delayed-survey-2031` | 2031 年前補齊極區探勘與越夜存活 | 60% | 5.1% | `very-low` | `pending` | `active` |
| `polar-ops-bottleneck-2031` | 極區運作瓶頸持續至 2031 年 | 40% | 3.4% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`delayed-survey-2031`（60%）**：後續機器人任務晚約 2 年補齊揮發分數據與越夜能力，選址與設施決策順延至 2030 年代初期。
  - **`polar-ops-bottleneck-2031`（40%）**：月塵汙染與極寒機械故障讓極區資產壽命過短，無法從單次任務過渡到常設基礎設施。
- **驗證與修訂訊號**：追蹤放射性加熱器／電池越夜成功率與防塵機構測試結果。

---

### 2030 — 首座初期月面公用設施部署（電力、通訊或移動）

- **承接路徑**：`index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029`
- **問題**：能否在 `2030-12-31` 前於南極部署並啟用至少一套多任務初期公用設施（數 kW 級電力、月面通訊樞紐或共用移動載具）？
- **期限**：`2030-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `initial-utility-deployed-2030` | 首座初期月面公用設施部署（電／訊／移動） | 60% | 9.6% | `very-low` | `pending` | `active` |
| `no-initial-utility-2030` | 2030 年前未部署初期月面公用設施 | 40% | 6.4% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`initial-utility-deployed-2030`（60%）**：對齊 NASA 2029–2032 初期基礎設施部署期（例如 miniCAST 延伸電力／通訊節點、垂直太陽能塔或加壓月球車）與早期 ILRS 基本站組件。仍屬科研前哨等級（數 kW），而非工業工廠。
  - **`no-initial-utility-2030`（40%）**：重型貨運登月器可用性與整合供電採購即使在探勘成功後仍可能延後至 2030 年之後。
- **驗證與修訂訊號**：追蹤整合供電合約授標、加壓月球車交付時程與重型貨運登月器發射。

---

### 2031（復原分岔）— 錯過 2030 初期公用設施部署的後果

- **承接路徑**：`index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029` → `no-initial-utility-2030`
- **問題**：錯過 2030 年後，到 `2031-12-31` 是否已有符合條件的多任務月面設施運作？
- **期限**：`2031-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `delayed-utility-2031` | 2031 年前補完初期公用設施部署 | 60% | 3.8% | `very-low` | `pending` | `active` |
| `flags-and-footprints-only-2031` | 至 2031 年底仍無符合條件的多任務月面設施 | 40% | 2.5% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`delayed-utility-2031`（60%）**：給整合與交貨多一年，仍落在 NASA 第二階段的時間窗。補建的設施可以暫供單一任務使用，也可能承接後來的共用需求。
  - **`flags-and-footprints-only-2031`（40%）**：若只有短期科研、單一用途設備，或硬體再次延期，共用設施到期時仍可能尚未部署。
- **驗證與修訂訊號**：區分載人登月宣傳預算與持續性月面基礎設施預算科目。

---

### 2031 — 鎖定 2032–2036 多年期共用公用設施合約

- **承接路徑**：`index` → `south-pole-access-2027` → `crewed-or-recon-2028` → `polar-survey-night-survival-2029` → `initial-utility-deployed-2030`
- **問題**：能否在 `2031-12-31` 前簽署有資金支持的多年期合約，讓 ≥2 個獨立計畫於 2032–2036 年共用南極電力、通訊或貨運服務？
- **期限**：`2031-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `shared-service-contracts-2031` | 鎖定多年期共用公用設施合約 | 65% | 6.2% | `very-low` | `pending` | `active` |
| `isolated-missions-only-2031` | 未達成符合條件的多年期共用服務承諾 | 35% | 3.3% | `very-low` | `pending` | `active` |

- **理由與情境**：
  - **`shared-service-contracts-2031`（65%）**：一套已運作的月面設施，可能吸引兩個有預算且需要相容電力、通訊或貨物處理服務的計畫簽約。之後能否持續供應、能否吸引付費工業買家，在[中程樹](./lunar-industrial-mid-term.md)另行評估。
  - **`isolated-missions-only-2031`（35%）**：地緣政治對立或安全限制阻礙跨計畫共用，迫使各國各自重複建設孤立設備。
- **驗證與修訂訊號**：追蹤跨計畫服務協議、介面標準、解約條款，並另行追蹤 2031 年後地球 AI／能源趨勢與軌道算力經濟性是否開始支持地外供應（[wiki-tw/concepts/ai-driven-industrial-demand](../wiki-tw/concepts/ai-driven-industrial-demand.md)）。

### 2031 — 極區著陸延後達標，共用設施能否找到使用者

- **承接路徑**：`delayed-access-recovery-2029`
- **問題**：年底時，南極是否有運作中的專用設施，並有具約束力的多年合約或撥款，讓兩個經費獨立的計畫在 2032–2036 年共用？
- **期限**：`2031-12-31` · **證據截點**：`2026-11-28`

| 結果 ID | 結果 | 條件機率 | 累計路徑機率 | 信心度 | 判定 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `late-access-utility-buyers-2031` | 補上著陸進度後，月面設施運作且兩個計畫已取得使用經費 | 45% | 19.0% | `very-low` | `pending` | `active` |
| `late-access-no-utility-buyers-2031` | 月面設施運作或兩筆使用承諾未達標 | 55% | 23.2% | `very-low` | `pending` | `active` |

ESA 於 2025 年 11 月簽訂 Argonaut 工業合約，這是另一個有自主經費的貨運系統，設計上每趟最多可送 1.5 公噸。共同建造一艘 ESA 登月器的多家廠商仍屬同一客戶預算。補齊著陸進度後剩下兩年讓設施運作並爭取第二個使用者，因此給 45% 的條件機率。看到已簽使用承諾、獨立撥款與啟用紀錄時應重估。[Argonaut 貨運設計與經費來源](../wiki-tw/tech/lunar-landing-and-relay-missions.md) · [ESA Argonaut 合約](https://www.esa.int/media/argonaut-lunar-lander)

## 從前哨站到工業買家

已有資金的運輸、探勘車及零組件案可支援探勘與初期設施。Bluefors 的協議指認了地球端的氦-3 買家。要從月面出口高價材料，還須完成返運服務，並在買家驗收的純度下與地球來源競爭。若供應月面水或氧，可以獨立編列預算的載具或居住艙計畫實際驗收的採購量來查核需求。[中程樹](./lunar-industrial-mid-term.md)另行檢驗試驗工廠的資金與後續擴產。[氦-3 買方與返地物流](../wiki-tw/concepts/lunar-earth-cargo.md)

## 依賴與未決驗證

- **借用的世界觀前提**：以 `state-funded-expansion` 與地緣政治競爭作為 2027–2031 年主要付款者（[wiki-tw/concepts/geopolitical-drivers-of-space-expansion](../wiki-tw/concepts/geopolitical-drivers-of-space-expansion.md)）；不假設 `ai-industrial-expansion`、`earth-development-limits` 或極區商業冰礦已經成立。
- **未解檢查**：極區礦床品質、共用服務合約連續性與 2031 年後的工業需求，持續追蹤於 [open-questions-tw](../open-questions-tw.md)。

## 修訂紀錄

- `2026-11-28` 將原占 42.25% 的極區運輸復原路徑延伸至 2031 年，重算原九個分岔後保留其條件機率。第一關同時要求著陸次數、酬載質量與中繼，主觀估計仍是低信心的 35%。 [複核紀錄](../sessions/2026-11-28-space-exploration-reassessment.md)

- `2026-11-28` 查核符合緯度條件的場址、嫦娥七號延期與貨運訂單狀態後，將 2027 年複合門檻由 60% 調為 35%。下游條件機率沿用 2026-11-24 的估計。重算路徑乘積後，逐年如期達標並簽約的機率由 10.6% 降至 6.2%。舊版將不同復原結果相加所得的 63.7%，無法用來估計 2036 年服務運作機率。[討論紀錄](../sessions/2026-11-28-lunar-development-outlook.md)
- `2026-11-24`：建立符合 2026 年 NASA／CNSA 實際時程與國家探測動機的南極前哨五年逐年預測樹（`2027–2031`），並明確將工業工廠推演置於 2036–2051+（以 AI／軌道算力等外部付費需求為條件）。
