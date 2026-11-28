---
title: "誰會付費清除老舊衛星與火箭上面級？"
id: "orbital-debris-removal"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# 誰會付費清除老舊衛星與火箭上面級？

使用者希望從政治、商業及環境面向推演至 2051 年。低地球軌道的清除服務帶來公共利益。政府可為培養國內產業資助示範任務；下一具廢棄物能否獲得清理，仍取決於誰有預算且願意付費。以下是依[共同基準](./index.md)提出的主觀估計。

[中期（25 年內，每 5 年）](#中期預測)

## 樹狀總覽

```text
2026 基準 (index)
├── 2036 · 一件既有廢棄物經授權移除後重返大氣層: legacy-reentry (75% | 路徑 75%) [pending]
│   ├── 2051 · 清除服務持續，且有民間出資為主的訂單: private-order-after-reentry (20% | 路徑 15%) [pending] *
│   ├── 2051 · 清除服務持續，各筆訂單的民間出資都未過半: other-orders-after-reentry (40% | 路徑 30%) [pending]
│   │   ├── 2051 · 兩國公部門分攤同一筆清除費: shared-public-order-after-reentry (25% | 路徑 7.5%) [pending] *
│   │   └── 2051 · 所有清除訂單均未達兩國分攤門檻: no-shared-public-order-after-reentry (75% | 路徑 22.5%) [pending] *
│   └── 2051 · 最後五年的清除件數或續購不足: few-orders-after-reentry (40% | 路徑 30%) [pending] *
└── 2036 · 截至 2036 年仍未達成再入: no-legacy-reentry (25% | 路徑 25%) [pending]
    ├── 2051 · 延遲後清除服務持續，且有民間出資為主的訂單: private-order-after-delay (5% | 路徑 1.25%) [pending] *
    ├── 2051 · 延遲後清除服務持續，各筆訂單的民間出資都未過半: other-orders-after-delay (20% | 路徑 5%) [pending]
    │   ├── 2051 · 兩國公部門分攤同一筆清除費: shared-public-order-after-delay (15% | 路徑 0.75%) [pending] *
    │   └── 2051 · 所有清除訂單均未達兩國分攤門檻: no-shared-public-order-after-delay (85% | 路徑 4.25%) [pending] *
    └── 2051 · 延遲後清除件數或續購仍不足: few-orders-after-delay (75% | 路徑 18.75%) [pending] *
```

納入兩條早期路徑，最後五年達成續購的機率為 75% × 60% + 25% × 25% = **51.25%**。其中，至少一筆訂單由民間出資過半的路徑合計占全部情境的 **16.25%**；達成續購且所有訂單的民間出資均未過半占 **35%**；其餘 **48.75%** 未達續購門檻。單獨把早期清除成功率上、下調十個百分點，續購率就跟著上、下移動 3.5 個百分點。

在「已達續購且沒有民間出資過半的訂單」這類路徑上，再分出兩國公部門各負擔同一單至少兩成的情景。符合所有條件的路徑占總體 30% × 25% ＋ 5% × 15% ＝ **8.25%**；其他付款結構也可能出現在含民間大單的路徑，這裡未做分類。

## 有日期的證據

- 日本首趟 ADRAS-J 任務已觀測一具老舊火箭上面級。承包商於 2026 年 9 月為清除任務選定發射商，目標是 2027 年 4 月至 2028 年 3 月發射。ESA 於 2026 年 11 月 17 日簽訂 ClearSpace-1 製造階段合約，發射目標為 2030 年。英國宣布投入逾 6,000 萬英鎊，目標是 2032 年前清除兩顆退役衛星。英國和 ESA 的團隊均有 ClearSpace 參與，兩者的風險有所重疊。[民用清除訂單與交付條件](../wiki-tw/society/orbital-debris-removal-procurement.md) · [JAXA 任務紀錄](https://www.ard.jaxa.jp/eng/crd2/) · [ADRAS-J2 發射商選定](https://www.astroscale.com/en/news/astroscale-japan-selects-isar-aerospace-to-launch-adras-j2) · [ESA 製造合約](https://www.esa.int/articles/about-us/directorates/operations/space-safety/clean-space/clearspace-1-ready-to-be-built) · [英國經費公告](https://www.gov.uk/government/news/world-first-mission-puts-uk-expertise-to-work-to-help-clean-up-space)
- 2026 年 10 月，英國政府向國會說明，若操作可能損壞目標就會中止。因此，同一次任務可能成功完成觀測，卻因安全理由放棄清除。[國會答覆](https://questions-statements.parliament.uk/written-questions/detail/2026-10-19/36100)

- Astroscale 於 2024 年 8 月公布，日本宇宙航空研究開發機構（JAXA）的第二階段示範合約含稅約 132 億日圓，目標仍是首階段觀測的同一具火箭上面級。這給出了單次示範的買家與合約金額，簽約時尚未完成再入。NASA 於 2025 年評估各種降低碎片風險措施的組合，指出預防新碎片、追蹤與清除既有碎片的經濟效益會相互影響。公部門有理由同時評估多種用錢方式。[示範合約價格與資金的其他用途](../wiki-tw/society/orbital-debris-removal-procurement.md) · [日本第二階段訂單](https://www.astroscale.com/en/news/astroscale-japan-secures-contract-for-phase-ii-of-jaxas-commercial-removal) · [NASA 經濟分析](https://ntrs.nasa.gov/citations/20250005977)

## 可觀察的里程碑

**2036 年底前完成清除。** 自 2026 年 11 月 29 日起，獲授權的民用任務使低地球軌道上一件完整、已失去功能的酬載或火箭上面級實際重返大氣層。目標原先因其他任務入軌，且未設專用清除介面。以買方或主管機構的任務紀錄，配合追蹤或官方再入報告判定。只有推估的衰減日期、清除器自身再入，或專為測試打造的目標，均未達門檻。

**2047–2051 年間的續購。** 這五個曆年內至少有三件相異且合格的物體再入，分屬至少兩筆有經費的訂單。其中至少一筆必須在基準日後已有合格物體再入之後才具約束力。買方原可放棄而後執行的選擇權可計入；一筆多目標合約只算一單。在此期間交付的所有合格訂單中，檢查有無任何一筆由獨立民間終端買方自有經費負擔過半。經民間機構轉付的公款及供應商股本均排除於民間占比之外。若飛行或付款紀錄無法辨別結果，判定為資料不足。

**跨國分攤同一筆清除費。** 在符合續單頻率、且所有訂單民間出資均未過半的兩條路徑上，再查 2047–2051 年完成交付的訂單。其中至少一筆須有分屬兩個不同國家的公部門買家，各自承擔該筆訂單價格至少 20%，並有明確列出目標及出資額的承諾紀錄。這個門檻可區分實質分攤與象徵性贊助。跨國承包團隊、一般組織會費或另一受益國的口頭同意均無法證明出資比例。其他結果包含單一機構出資及成本分攤低於門檻。未公開金額而無法判定時，記為 `unresolved`。

## 中期預測

### 2036 — 首次確認清除成功

- **前置路徑**: `index`
- **問題**: 是否在期限內有合格的既有廢棄物再入？
- **期限**: `2036-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `legacy-reentry` | 一件既有廢棄物經授權移除後重返大氣層 | 75% | 75% | `medium` | `pending` | `active` |
| `no-legacy-reentry` | 截至 2036 年仍未達成再入 | 25% | 25% | `medium` | `pending` | `active` |

- **`legacy-reentry`**: 三項已獲資助的計畫讓不同所有者都有執行機會；期限也比目前各自的目標多出數年。
- **`no-legacy-reentry`**: 發射延誤、安全中止或降軌後遲遲未再入，都可能讓觀測成為期限內完成度最高的工作。
- **驗證與修訂訊號**: 於 2031 年檢查發射與任務結果，另查目標實際再入的日期。

### 2051 — 如期示範後的買家

- **前置路徑**: `legacy-reentry`
- **問題**: 依五年判準，哪些買家能持續採購清除服務？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `private-order-after-reentry` | 清除服務持續，且有民間出資為主的訂單 | 20% | 15% | `very-low` | `pending` | `active` |
| `other-orders-after-reentry` | 清除服務持續，各筆訂單的民間出資都未過半 | 40% | 30% | `low` | `pending` | `active` |
| `few-orders-after-reentry` | 最後五年的清除件數或續購不足 | 40% | 30% | `low` | `pending` | `active` |

- **`private-order-after-reentry`**: 飛行實績可讓星系營運商或保險公司為可辨認的損失風險付費，但避免碰撞的效益仍可能以其他業者獲得的部分居多。
- **`other-orders-after-reentry`**: 即使業者偏好花錢在預防設計上，各國機構仍可多次清除自家廢棄物並共享成果。
- **`few-orders-after-reentry`**: 成功的示範任務也可能用光示範預算；後續經費可能轉向自行離軌或預先設有清除介面的衛星。
- **驗證與修訂訊號**: 於 2041、2046 年檢查新增的採購義務、負責驗收的買方與發票的實際付款者。

### 2051 — 示範延遲後的買家

- **前置路徑**: `no-legacy-reentry`
- **問題**: 2036 年落後後，哪些買家能在最後五年持續採購？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `private-order-after-delay` | 延遲後清除服務持續，且有民間出資為主的訂單 | 5% | 1.25% | `very-low` | `pending` | `active` |
| `other-orders-after-delay` | 延遲後清除服務持續，各筆訂單的民間出資都未過半 | 20% | 5% | `very-low` | `pending` | `active` |
| `few-orders-after-delay` | 延遲後清除件數或續購仍不足 | 75% | 18.75% | `low` | `pending` | `active` |

- **`private-order-after-delay`**: 即使示範較晚成功，若大型星系有足夠資產直接面臨損失，期限內仍可能出現自付的訂單。
- **`other-orders-after-delay`**: 政府仍可能出資讓任務重新設計，再加購後續服務；十五年也給了業者追趕的時間。
- **`few-orders-after-delay`**: 若長期沒有飛行實績，團隊較難留住發射經費與人員，並趕在最後期限前取得第二筆訂單。
- **驗證與修訂訊號**: 於 2041 年查看重新設計或替代任務是否有發射經費，並查核後續訂單及再入能否趕上 2051 年期限。

### 2051 — 如期示範後，誰共同負擔清除費？

- **前置路徑**: `other-orders-after-reentry`
- **問題**: 兩國公部門是否對同一筆清除訂單各出資至少 20%？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `shared-public-order-after-reentry` | 兩國公部門分攤同一筆清除費 | 25% | 7.5% | `very-low` | `pending` | `active` |
| `no-shared-public-order-after-reentry` | 所有清除訂單均未達兩國分攤門檻 | 75% | 22.5% | `very-low` | `pending` | `active` |

- **`shared-public-order-after-reentry`**: 已有飛行實績，兩國有時間談妥授權與經費。
- **`no-shared-public-order-after-reentry`**: 各國更容易說明為何替自家物體付費；受益國分散，個別出資誘因較低。
- **驗證與修訂訊號**: 核對目標再入報告、分項出資義務與訂單價格。兩條路徑的 25% 與 15% 是對議約時間的主觀估計。

### 2051 — 延遲示範後，誰共同負擔清除費？

- **前置路徑**: `other-orders-after-delay`
- **問題**: 兩國公部門是否對同一筆清除訂單各出資至少 20%？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `shared-public-order-after-delay` | 兩國公部門分攤同一筆清除費 | 15% | 0.75% | `very-low` | `pending` | `active` |
| `no-shared-public-order-after-delay` | 所有清除訂單均未達兩國分攤門檻 | 85% | 4.25% | `very-low` | `pending` | `active` |

- **`shared-public-order-after-delay`**: 兩國若面臨同一片軌道的風險，可在首次成功後以共同出資加快第二次採購。
- **`no-shared-public-order-after-delay`**: 首次成功延後使共同編列預算與簽訂採購協議的時間更短，單一買家仍可續購。
- **驗證與修訂訊號**: 核對目標再入報告、分項出資義務與訂單價格。兩條路徑的 25% 與 15% 是對議約時間的主觀估計。

## 依賴條件

本樹可獨立於 NASA 與月球採購發展。物主、清除業者與受益者可能各不相同。較低的發射成本能幫助清除業者，也會降低星系業者替換衛星的成本。應分別查核實際再入、追加採購及款項來源。[軌道廢棄物清除服務的採購](../wiki-tw/society/orbital-debris-removal-procurement.md) · [待解問題](../open-questions-tw.md)

## 修訂紀錄

- `2026-11-28` 建立既有廢棄物再入與後續清除訂單預測。[討論紀錄](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** 查明日本示範合約金額，並在兩條公部門主導續購路徑下，以同一筆訂單的兩國出資比例建立分岔。三個原有分岔的條件機率予以保留。 [複核紀錄](../sessions/2026-11-28-space-exploration-reassessment.md)
