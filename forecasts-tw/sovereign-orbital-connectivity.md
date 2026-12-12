---
title: "歐洲公共衛星通訊"
id: "sovereign-orbital-connectivity"
period: "2026-11-28/2051-12-31"
evidence_cutoff: "2026-12-10"
updated: "2026-12-10"
lifecycle: "active"
---

# 歐洲公共衛星通訊

公共機關在洪災期間可以調用衛星頻寬，即使自己沒有衛星。歐洲各國會持續聯合採購這項服務嗎？歐盟境外的夥伴能否長期共用？使用者要求從政治與經濟推演未來 25 年。我們選取已有使用紀錄的歐洲民用案例，以下判準與機率為研究者的推估。[共用基準](./index.md) · [國家資助的太空產業](../wiki-tw/society/state-funded-space-industry.md)

[短期（5 年內，逐年）](#短期預測) · [中期（25 年內，每 5 年）](#中期預測)

## 樹狀總覽

我們估計，至 2031 年底，至少一個會員國的民政機關使用已啟用 IRIS² 衛星執行公務的機率為 **60%**。若這段期間確實未達標，其後至 2036 年底首度達標的條件機率為 **60%**。合計所有路徑，至 2036 年底已經使用的機率為 **84%**（60% ＋ 40% × 60%）。民用服務是使用者選定的問題，這些機率則是研究者的判斷。

```text
2026 年基準（index）
├── 2031 · 會員國民政機關使用 IRIS² 衛星: civil-use (60% | 路徑 60%) [pending]
│   ├── 2041 · 新增公款訂單交付民用服務: funded-early (80% | 路徑 48%) [pending]
│   │   ├── 2051 · 會員國與境外夥伴均連用兩年: cross-border-funded-early (70% | 路徑 33.6%) [pending]
│   │   │   ├── 2051 · 連年使用服務的境外夥伴在實際緊急事件中用到保留容量: external-crisis-funded-early (40% | 路徑 13.44%) [pending] *
│   │   │   └── 2051 · 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額: no-external-crisis-funded-early (60% | 路徑 20.16%) [pending] *
│   │   ├── 2051 · 有會員國連用兩年，未有境外夥伴連用兩年: member-use-funded-early (20% | 路徑 9.6%) [pending] *
│   │   └── 2051 · 沒有會員國連用兩年: no-member-use-funded-early (10% | 路徑 4.8%) [pending] *
│   └── 2041 · 至 2041 年尚無後續訂單交付達標: unfunded-early (20% | 路徑 12%) [pending]
│       ├── 2051 · 會員國與境外夥伴均連用兩年: cross-border-unfunded-early (35% | 路徑 4.2%) [pending]
│       │   ├── 2051 · 連年使用服務的境外夥伴在實際緊急事件中用到保留容量: external-crisis-unfunded-early (25% | 路徑 1.05%) [pending] *
│       │   └── 2051 · 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額: no-external-crisis-unfunded-early (75% | 路徑 3.15%) [pending] *
│       ├── 2051 · 有會員國連用兩年，未有境外夥伴連用兩年: member-use-unfunded-early (35% | 路徑 4.2%) [pending] *
│       └── 2051 · 沒有會員國連用兩年: no-member-use-unfunded-early (30% | 路徑 3.6%) [pending] *
└── 2031 · 至 2031 年尚無民用達標: civil-delay (40% | 路徑 40%) [pending]
    ├── 2036 · 2032–2036 年首次達成民用: civil-recovery-2036 (60% | 路徑 24%) [pending]
    │   ├── 2041 · 新增公款訂單交付民用服務: funded-recovered (70% | 路徑 16.8%) [pending]
    │   │   ├── 2051 · 會員國與境外夥伴均連用兩年: cross-border-funded-recovered (70% | 路徑 11.76%) [pending]
    │   │   │   ├── 2051 · 連年使用服務的境外夥伴在實際緊急事件中用到保留容量: external-crisis-funded-recovered (40% | 路徑 4.704%) [pending] *
    │   │   │   └── 2051 · 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額: no-external-crisis-funded-recovered (60% | 路徑 7.056%) [pending] *
    │   │   ├── 2051 · 有會員國連用兩年，未有境外夥伴連用兩年: member-use-funded-recovered (20% | 路徑 3.36%) [pending] *
    │   │   └── 2051 · 沒有會員國連用兩年: no-member-use-funded-recovered (10% | 路徑 1.68%) [pending] *
    │   └── 2041 · 至 2041 年尚無後續訂單交付達標: unfunded-recovered (30% | 路徑 7.2%) [pending]
    │       ├── 2051 · 會員國與境外夥伴均連用兩年: cross-border-unfunded-recovered (35% | 路徑 2.52%) [pending]
    │       │   ├── 2051 · 連年使用服務的境外夥伴在實際緊急事件中用到保留容量: external-crisis-unfunded-recovered (25% | 路徑 0.63%) [pending] *
    │       │   └── 2051 · 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額: no-external-crisis-unfunded-recovered (75% | 路徑 1.89%) [pending] *
    │       ├── 2051 · 有會員國連用兩年，未有境外夥伴連用兩年: member-use-unfunded-recovered (35% | 路徑 2.52%) [pending] *
    │       └── 2051 · 沒有會員國連用兩年: no-member-use-unfunded-recovered (30% | 路徑 2.16%) [pending] *
    └── 2036 · 至 2036 年底仍未達成民用: civil-delay-2036 (40% | 路徑 16%) [pending]
        ├── 2041 · 新增公款訂單交付民用服務: funded-still-delayed (25% | 路徑 4%) [pending]
        │   ├── 2051 · 會員國與境外夥伴均連用兩年: cross-border-funded-still-delayed (70% | 路徑 2.8%) [pending]
        │   │   ├── 2051 · 連年使用服務的境外夥伴在實際緊急事件中用到保留容量: external-crisis-funded-still-delayed (40% | 路徑 1.12%) [pending] *
        │   │   └── 2051 · 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額: no-external-crisis-funded-still-delayed (60% | 路徑 1.68%) [pending] *
        │   ├── 2051 · 有會員國連用兩年，未有境外夥伴連用兩年: member-use-funded-still-delayed (20% | 路徑 0.8%) [pending] *
        │   └── 2051 · 沒有會員國連用兩年: no-member-use-funded-still-delayed (10% | 路徑 0.4%) [pending] *
        └── 2041 · 至 2041 年尚無後續訂單交付達標: unfunded-still-delayed (75% | 路徑 12%) [pending]
            ├── 2051 · 會員國與境外夥伴均連用兩年: cross-border-unfunded-still-delayed (35% | 路徑 4.2%) [pending]
            │   ├── 2051 · 連年使用服務的境外夥伴在實際緊急事件中用到保留容量: external-crisis-unfunded-still-delayed (25% | 路徑 1.05%) [pending] *
            │   └── 2051 · 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額: no-external-crisis-unfunded-still-delayed (75% | 路徑 3.15%) [pending] *
            ├── 2051 · 有會員國連用兩年，未有境外夥伴連用兩年: member-use-unfunded-still-delayed (35% | 路徑 4.2%) [pending] *
            └── 2051 · 沒有會員國連用兩年: no-member-use-unfunded-still-delayed (30% | 路徑 3.6%) [pending] *
```

### 延誤會怎樣影響後續採購？

合計所有路徑，2037–2041 年有新增公款訂單交付的機率為 **68.8%**。早期使用貢獻 0.60 × 0.80 ＝ 0.48，較晚恢復使用貢獻 0.40 × 0.60 × 0.70 ＝ 0.168，其餘路徑貢獻 0.40 × 0.40 × 0.25 ＝ 0.04。三項合計 0.688，原估為 0.68。若只看 2031 年未達標者，2041 年交付的機率從 50% 變為 52%（0.60 × 0.70 ＋ 0.40 × 0.25）。平均只差兩個百分點，兩種延誤歷史的條件機率卻差了 45 個百分點。[條件機率](../wiki-tw/concepts/conditional-and-joint-probability.md)

| 合計所有路徑的結果 | 新權重的計算式 | 先前 | 現行 |
|---|---|---:|---:|
| 新增公款訂單交付 | 0.48 ＋ 0.168 ＋ 0.04 | 68% | 68.8% |
| 會員國與境外夥伴皆持續使用 | 0.688 × 0.70 ＋ 0.312 × 0.35 | 58.8% | 59.08% |
| 僅會員國持續使用 | 0.688 × 0.20 ＋ 0.312 × 0.35 | 24.8% | 24.68% |
| 沒有會員國持續使用 | 0.688 × 0.10 ＋ 0.312 × 0.30 | 16.4% | 16.24% |
| 跨境持續使用且境外夥伴動用危機配額 | 0.688 × 0.70 × 0.40 ＋ 0.312 × 0.35 × 0.25 | 21.84% | 21.994% |

三類使用情形合計 100%。動用危機配額是跨境持續使用的子集，其機率包含任一年發生合格緊急事件的機會。若要知道**已發生事件時**能否可靠供應，須另選分母。表中小數僅表示以粗略估計值運算的結果。

**續購之後，早用和晚用還有差別嗎？** 中央估計假設，只要知道 2041 年續購結果，就足以估算 2051 年的使用情況。在跨境持續使用的前提下，也依相同的續購結果沿用危機配額權重。延遲啟用但有續購的服務，仍可能缺少受訓的境外用戶。以「至 2036 年尚未使用，之後有採購交付」這條占總體 4% 的路徑為例，將跨境持續使用從 70% 降至 50%，差額全數改列為僅會員國持續使用。這是假設延誤使機率減少 20 個百分點，仍高於續購未交付時所估的 35%。在 50% 的情境下，整體跨境持續使用降至 58.28%，僅會員國使用升至 25.48%，跨境持續使用且境外夥伴動用危機配額降至 21.674%。若只知道已續購者平均 70% 跨境持續使用，該小組的數學界線仍為 0–100%。在已續購的路徑中，跨境與其餘情形分占總體 48.16% 及 20.64%，任一類都足以容納這個 4% 的小組。這個界線與上面的 50–70% 情境範圍所回答的問題不同。[共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [條件機率](../wiki-tw/concepts/conditional-and-joint-probability.md)

**敏感度。** 其他條件機率固定時，若把 2031 年確實未達標者中已有合格衛星的比例從二分之一降為四分之一，2036 年恢復使用的條件機率為 50%，整體續購交付機率為 67%。若只將恢復使用者的續購交付機率從 70% 降到 50%，整體交付降至 64%。若早期使用從 60% 降至 40%，新樹所得的續購交付機率為 63.2%，跨境持續使用為 57.12%。若只將兩種情形的危機配額動用機率各自減半，合計動用機率為 10.997%。每次試算只更動一項假設。[條件機率](../wiki-tw/concepts/conditional-and-joint-probability.md)

## 證據截點時的觀察

- 執委會於 2024 年 12 月 16 日宣布簽訂 12 年特許合約，當時以 2030 年提供服務為目標。2026 年 8 月的執行協議分配營運及試用終端任務。西班牙於 11 月 30 日公布閘道站選址。12 月 1 日，歐盟太空計畫署說明預定 2029 年起發射，未來將透過既有中心取得 IRIS² 服務。這些進度都在民政機關驗收之前。[啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md)
- 至 2026 年 3 月 10 日，賽普勒斯已透過 GOVSATCOM 使用希臘提供的既有容量。共用池由五個會員國提供容量。同月稍後的協議使挪威、冰島取得參與資格。等待新容量的買方已有可用的替代服務。第一期共用池的危機餘裕設為零，供應合約排除危機預留容量。一般危機裕度條款與 IRIS² 的緊急容量規劃，仍須另以未來實際交付紀錄驗證境外夥伴有無動用配額。[共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)
- 歐洲資料中繼系統 2015 年的兩份協議共用買方與設施。哨兵衛星在簽約後相隔 21 個曆月啟用服務。哥倫布實驗艙則在簽約後 2,507–2,523 天首次使用。執委會後來確認 2021 年有一筆採購，也證實哨兵衛星已用於資料下傳。該訂單與原選擇權的關係仍待查證。兩例可見啟用及撥款的先後。若要估計頻率，須從可比案件的起點一路追蹤至取消、交付或觀察期結束。[共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [參照類別與取樣](../wiki-tw/concepts/reference-class-evidence.md)
- Eutelsat 公布截至 2026 年 6 月的一年內低軌營收為 2.97 億歐元，並推估 2027–2034 年在 IRIS² 共用與商業基礎設施上的投資合計 33.9 億歐元。民營服務也在爭取民用客戶，例如馬士基下單供船隊使用，赫伯羅德也已在船上使用。續約價格、利潤與汰換出資仍待查證。[共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

## 判定規則

1. **首次民用。** 2027–2031 年，以及確定未達標後的 2032–2036 年，採用同一判準。就同一次交付，核對歐盟會員國民政機關、服務日期、日常公務或真實緊急事件，以及是否由已啟用的 IRIS² 衛星承載。一條經確認的服務線路即足夠。事後公開的報告可用於認定使用日期。若防洪機關與業者能指認同一次公務連線，且證實使用已啟用的 IRIS² 容量，即可達標。賽普勒斯使用希臘既有容量僅能證明用過共用服務。測試時即使傳送真實影像，也只能證明系統具備連線能力。同時供應新舊容量的中心若未指明承載來源，仍無法判定。判定一整期未達標須有涵蓋所有合格用戶及日期的完整紀錄，或由權責機構就整個計畫公布首次服務日期，足以排除該期所有合格使用。單筆不合格簽收或紀錄未公開，都無法判定整體未達標。[啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md)
2. **新增公款訂單交付。** 三種歷史採用同一判準。歐盟機構或參與國政府另行承諾公款，購買原特許義務以外的 IRIS² 或歐盟治理後繼系統服務，且有會員國民政機關在 2037–2041 年實際驗收這筆服務。可更換供應商，也可行使選擇權增購。須核對原合約範圍、新增款項、購買範圍、用戶與交付日期。原義務延後履行可達成首次民用，但續購仍可未達標。2036 年後新增的訂單也可能帶來首次使用。要判定未達標，須有涵蓋所有合格買方、承諾與期間內交付的權威紀錄，足以確定沒有任何一筆同時符合兩項條件，例如總結查核確認期間內僅交付原合約範圍的服務。只有預算、單一訂單失敗或驗收紀錄未公開時，若無其他決定性證據，應維持未決。[共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md)

3. **2050、2051 兩年都回來使用的民政機關是哪幾國？** 同一國的民政機關須連續兩個曆年每年至少一次實際使用此歐盟計畫的服務，通訊經過為 IRIS² 或後繼系統部署的衛星。會員國或境外夥伴須在這兩年均具備該身分。先看是否有至少一個會員國與一個境外參與國都達標。其餘情形再分為至少一個會員國持續使用、沒有會員國持續使用。向業者購買零售服務或向歐盟計畫以外的國家網路採購，都是其他可行選擇。同一筆公共預算也可能支應兩類國家的用戶。
4. **境外夥伴動用危機預留容量。** 僅對已在 2050、2051 兩年均有會員國與境外夥伴民用的路徑，再查持續使用的境外國家中，是否至少一國的民政機關在這兩年任一年，因具名的真實緊急事件，啟用該歐盟計畫明定的危機預留容量或後繼配額，並收到服務。一般優先權或演習各自登記。須有值勤紀錄或買方驗收可連結事件、境外使用者與額外配額。若可能左右判定的紀錄保密，記為 `unresolved`。
5. 以服務報告、用戶或採購驗收及預算或查核紀錄判定。若匿名報告無法辨識用戶國別或使用的衛星容量，分岔可維持 `unresolved`。判定未達標也須有可佐證其餘結果的資料。

## 短期預測

### 2031 — 首次由 IRIS² 衛星交付民用服務

- **前置路徑**: `index`
- **問題**: 本期內是否有會員國民政機關實際取得符合判準的服務？
- **期限**: `2031-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `civil-use` | 會員國民政機關使用 IRIS² 衛星 | 60% | 60% | `low` | `pending` | `active` |
| `civil-delay` | 至 2031 年尚無民用達標 | 40% | 40% | `low` | `pending` | `active` |

維持 60/40。只需一條可用線路與一名獲准的用戶即可達標。原訂 2030 年提供服務、中心已運作，以及 11 月公布閘道站選址，都有利於如期使用。12 月更新仍預計 2029 年起發射並逐步提供服務。完成選址或取得試用終端認證，仍須等到衛星驗收及公務使用。用戶也可調用原有容量。這些進展讓服務途徑更明確，尚不足以縮短估計工期。取得啟用紀錄及可相互核對的用戶簽收後再修訂。 [啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md) · [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

## 中期預測

### 2036 — 2031 年未達標後的首次民用

- **前置路徑**: `index` → `civil-delay`
- **問題**: 本期內是否有會員國民政機關實際取得符合判準的服務？
- **期限**: `2036-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `civil-recovery-2036` | 2032–2036 年首次達成民用 | 60% | 24% | `low` | `pending` | `active` |
| `civil-delay-2036` | 至 2036 年底仍未達成民用 | 40% | 16% | `low` | `pending` | `active` |

假設在 2031 年確實未達標的情形中，有一半至少有一顆 IRIS² 衛星已通過政府服務啟用程序。這一組五年內補上民用的機率估為 80%，因為即使其他衛星仍在部署，存取核准、終端設備、配額或用戶任一環節仍可陸續就緒。其餘一半仍缺少這樣的衛星，也包括同時缺少用戶或地面服務的情形。後者估為 40%，因為須先有可用容量，再完成民用交付。合計為 0.50 × 0.80 ＋ 0.50 × 0.40 ＝ 0.60。兩類各占一半是因資料不足而採用的假設。單憑缺少簽收無法判定是否延誤或找出其原因。哨兵衛星從傳回測試影像到正式服務隔了 176 天，哥倫布實驗艙從簽約到首次使用同一中繼系統則接近七年。兩案可說明不同延誤來源，無法估出上述頻率。日後可根據啟用驗收紀錄修正分組比例，再依從簽約日起持續追蹤的可比案例修正條件機率。 [啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md) · [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [參照類別與取樣](../wiki-tw/concepts/reference-class-evidence.md)

### 2041 — 後續採購交付情境：至 2031 年底已民用

- **前置路徑**: `index` → `civil-use`
- **問題**: 2037–2041 年是否有新增公款承諾交付民用服務？
- **期限**: `2041-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `funded-early` | 新增公款訂單交付民用服務 | 80% | 48% | `low` | `pending` | `active` |
| `unfunded-early` | 至 2041 年尚無後續訂單交付達標 | 20% | 12% | `low` | `pending` | `active` |

早期已使用時維持 80%。已有受訓人力及可用終端的買方，有數年可安排續購。其餘 20% 涵蓋原合約仍能滿足需求或競爭服務取得預算。哥白尼案有後續採購紀錄，與原選擇權的關係仍待查證。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md)

### 2041 — 後續採購交付情境：2032–2036 年首次民用

- **前置路徑**: `index` → `civil-delay` → `civil-recovery-2036`
- **問題**: 2037–2041 年是否有新增公款承諾交付民用服務？
- **期限**: `2041-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `funded-recovered` | 新增公款訂單交付民用服務 | 70% | 16.8% | `low` | `pending` | `active` |
| `unfunded-recovered` | 至 2041 年尚無後續訂單交付達標 | 30% | 7.2% | `low` | `pending` | `active` |

恢復使用後估為 70%。民政單位現有值得維持的服務，但下一輪預算決策可參考的使用經驗較短。其餘 30% 包含剛啟用的服務仍屬原合約義務，或買方沿用既有共用容量。查驗簽約後是否增購服務，再核對交付。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md)

### 2041 — 後續採購交付情境：至 2036 年底仍無民用

- **前置路徑**: `index` → `civil-delay` → `civil-delay-2036`
- **問題**: 2037–2041 年是否有新增公款承諾交付民用服務？
- **期限**: `2041-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `funded-still-delayed` | 新增公款訂單交付民用服務 | 25% | 4% | `low` | `pending` | `active` |
| `unfunded-still-delayed` | 至 2041 年尚無後續訂單交付達標 | 75% | 12% | `low` | `pending` | `active` |

兩期皆未使用時估為 25%。在歐盟治理下縮小規模或更換業者，仍可能爭取到新增公款，於 2037–2041 年首次交付民用。其餘 75% 涵蓋持續延遲、沿用既有容量，或首次交付仍屬原有義務等情形。追蹤首次驗收的連線及其付款依據。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md) · [啟用與首次交付紀錄](../wiki-tw/tech/governmental-satellite-service-commissioning.md)

### 2051 — 期末夥伴使用情境：至 2031 年底已民用，有續購交付

- **前置路徑**: `index` → `civil-use` → `funded-early`
- **問題**: 哪些民政用戶在 2050、2051 兩年都持續使用？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-early` | 會員國與境外夥伴均連用兩年 | 70% | 33.6% | `very-low` | `pending` | `active` |
| `member-use-funded-early` | 有會員國連用兩年，未有境外夥伴連用兩年 | 20% | 9.6% | `very-low` | `pending` | `active` |
| `no-member-use-funded-early` | 沒有會員國連用兩年 | 10% | 4.8% | `very-low` | `pending` | `active` |

有續購交付時，可用容量及重複預訂有利境外夥伴持續使用（70%）。夥伴成本或優先權爭議可能使連用兩年的僅剩會員國（20%）。汰換或需求也可能中斷（10%）。核對兩年的資格及實際交付紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 境外危機容量情境：至 2031 年底已民用，有續購交付

- **前置路徑**: `index` → `civil-use` → `funded-early` → `cross-border-funded-early`
- **問題**: 持續使用服務的境外民政機關是否在實際緊急事件中取得危機配額？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-early` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 40% | 13.44% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-early` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 60% | 20.16% | `very-low` | `pending` | `active` |

有 2041 年交付時，延續營運可支應訓練與合格的預備容量。在跨境持續使用的前提下，估 40% 有具名緊急事件且確實交付，其餘 60% 包含普通配額或未發生緊急事件。須一併核對事件及配額啟用紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 期末夥伴使用情境：至 2031 年底已民用，續購未交付

- **前置路徑**: `index` → `civil-use` → `unfunded-early`
- **問題**: 哪些民政用戶在 2050、2051 兩年都持續使用？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-early` | 會員國與境外夥伴均連用兩年 | 35% | 4.2% | `very-low` | `pending` | `active` |
| `member-use-unfunded-early` | 有會員國連用兩年，未有境外夥伴連用兩年 | 35% | 4.2% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-early` | 沒有會員國連用兩年 | 30% | 3.6% | `very-low` | `pending` | `active` |

2041 年續購尚未交付時，後來重啟仍可能同時服務兩類用戶（35%），或集中服務會員國（35%）。經費持續不足或國家級替代方案可使會員國均未連用兩年（30%）。核對汰換採購及各國的服務簽收紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 境外危機容量情境：至 2031 年底已民用，續購未交付

- **前置路徑**: `index` → `civil-use` → `unfunded-early` → `cross-border-unfunded-early`
- **問題**: 持續使用服務的境外民政機關是否在實際緊急事件中取得危機配額？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-early` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 25% | 1.05% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-early` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 75% | 3.15% | `very-low` | `pending` | `active` |

較晚重啟使夥伴建置終端與備援的時間較少。在跨境持續使用的前提下，估 25% 有合格緊急交付，其餘 75% 包含普通配額或未發生緊急事件。須一併核對事件及配額啟用紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 期末夥伴使用情境：2032–2036 年首次民用，有續購交付

- **前置路徑**: `index` → `civil-delay` → `civil-recovery-2036` → `funded-recovered`
- **問題**: 哪些民政用戶在 2050、2051 兩年都持續使用？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-recovered` | 會員國與境外夥伴均連用兩年 | 70% | 11.76% | `very-low` | `pending` | `active` |
| `member-use-funded-recovered` | 有會員國連用兩年，未有境外夥伴連用兩年 | 20% | 3.36% | `very-low` | `pending` | `active` |
| `no-member-use-funded-recovered` | 沒有會員國連用兩年 | 10% | 1.68% | `very-low` | `pending` | `active` |

有續購交付時，可用容量及重複預訂有利境外夥伴持續使用（70%）。夥伴成本或優先權爭議可能使連用兩年的僅剩會員國（20%）。汰換或需求也可能中斷（10%）。核對兩年的資格及實際交付紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 境外危機容量情境：2032–2036 年首次民用，有續購交付

- **前置路徑**: `index` → `civil-delay` → `civil-recovery-2036` → `funded-recovered` → `cross-border-funded-recovered`
- **問題**: 持續使用服務的境外民政機關是否在實際緊急事件中取得危機配額？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-recovered` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 40% | 4.704% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-recovered` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 60% | 7.056% | `very-low` | `pending` | `active` |

有 2041 年交付時，延續營運可支應訓練與合格的預備容量。在跨境持續使用的前提下，估 40% 有具名緊急事件且確實交付，其餘 60% 包含普通配額或未發生緊急事件。須一併核對事件及配額啟用紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 期末夥伴使用情境：2032–2036 年首次民用，續購未交付

- **前置路徑**: `index` → `civil-delay` → `civil-recovery-2036` → `unfunded-recovered`
- **問題**: 哪些民政用戶在 2050、2051 兩年都持續使用？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-recovered` | 會員國與境外夥伴均連用兩年 | 35% | 2.52% | `very-low` | `pending` | `active` |
| `member-use-unfunded-recovered` | 有會員國連用兩年，未有境外夥伴連用兩年 | 35% | 2.52% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-recovered` | 沒有會員國連用兩年 | 30% | 2.16% | `very-low` | `pending` | `active` |

2041 年續購尚未交付時，後來重啟仍可能同時服務兩類用戶（35%），或集中服務會員國（35%）。經費持續不足或國家級替代方案可使會員國均未連用兩年（30%）。核對汰換採購及各國的服務簽收紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 境外危機容量情境：2032–2036 年首次民用，續購未交付

- **前置路徑**: `index` → `civil-delay` → `civil-recovery-2036` → `unfunded-recovered` → `cross-border-unfunded-recovered`
- **問題**: 持續使用服務的境外民政機關是否在實際緊急事件中取得危機配額？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-recovered` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 25% | 0.63% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-recovered` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 75% | 1.89% | `very-low` | `pending` | `active` |

較晚重啟使夥伴建置終端與備援的時間較少。在跨境持續使用的前提下，估 25% 有合格緊急交付，其餘 75% 包含普通配額或未發生緊急事件。須一併核對事件及配額啟用紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 期末夥伴使用情境：至 2036 年底仍無民用，有續購交付

- **前置路徑**: `index` → `civil-delay` → `civil-delay-2036` → `funded-still-delayed`
- **問題**: 哪些民政用戶在 2050、2051 兩年都持續使用？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `cross-border-funded-still-delayed` | 會員國與境外夥伴均連用兩年 | 70% | 2.8% | `very-low` | `pending` | `active` |
| `member-use-funded-still-delayed` | 有會員國連用兩年，未有境外夥伴連用兩年 | 20% | 0.8% | `very-low` | `pending` | `active` |
| `no-member-use-funded-still-delayed` | 沒有會員國連用兩年 | 10% | 0.4% | `very-low` | `pending` | `active` |

有續購交付時，可用容量及重複預訂有利境外夥伴持續使用（70%）。夥伴成本或優先權爭議可能使連用兩年的僅剩會員國（20%）。汰換或需求也可能中斷（10%）。核對兩年的資格及實際交付紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 境外危機容量情境：至 2036 年底仍無民用，有續購交付

- **前置路徑**: `index` → `civil-delay` → `civil-delay-2036` → `funded-still-delayed` → `cross-border-funded-still-delayed`
- **問題**: 持續使用服務的境外民政機關是否在實際緊急事件中取得危機配額？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `external-crisis-funded-still-delayed` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 40% | 1.12% | `very-low` | `pending` | `active` |
| `no-external-crisis-funded-still-delayed` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 60% | 1.68% | `very-low` | `pending` | `active` |

有 2041 年交付時，延續營運可支應訓練與合格的預備容量。在跨境持續使用的前提下，估 40% 有具名緊急事件且確實交付，其餘 60% 包含普通配額或未發生緊急事件。須一併核對事件及配額啟用紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 期末夥伴使用情境：至 2036 年底仍無民用，續購未交付

- **前置路徑**: `index` → `civil-delay` → `civil-delay-2036` → `unfunded-still-delayed`
- **問題**: 哪些民政用戶在 2050、2051 兩年都持續使用？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `cross-border-unfunded-still-delayed` | 會員國與境外夥伴均連用兩年 | 35% | 4.2% | `very-low` | `pending` | `active` |
| `member-use-unfunded-still-delayed` | 有會員國連用兩年，未有境外夥伴連用兩年 | 35% | 4.2% | `very-low` | `pending` | `active` |
| `no-member-use-unfunded-still-delayed` | 沒有會員國連用兩年 | 30% | 3.6% | `very-low` | `pending` | `active` |

2041 年續購尚未交付時，後來重啟仍可能同時服務兩類用戶（35%），或集中服務會員國（35%）。經費持續不足或國家級替代方案可使會員國均未連用兩年（30%）。核對汰換採購及各國的服務簽收紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

### 2051 — 境外危機容量情境：至 2036 年底仍無民用，續購未交付

- **前置路徑**: `index` → `civil-delay` → `civil-delay-2036` → `unfunded-still-delayed` → `cross-border-unfunded-still-delayed`
- **問題**: 持續使用服務的境外民政機關是否在實際緊急事件中取得危機配額？
- **期限**: `2051-12-31` · **證據截點**: `2026-12-10`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `external-crisis-unfunded-still-delayed` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 25% | 1.05% | `very-low` | `pending` | `active` |
| `no-external-crisis-unfunded-still-delayed` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 75% | 3.15% | `very-low` | `pending` | `active` |

較晚重啟使夥伴建置終端與備援的時間較少。在跨境持續使用的前提下，估 25% 有合格緊急交付，其餘 75% 包含普通配額或未發生緊急事件。須一併核對事件及配額啟用紀錄。 [共用容量與採購紀錄](../wiki-tw/society/pooled-satellite-connectivity.md)

## 檢查點與依賴條件

2029–2031 年分別追蹤首次發射、地面終端認證與第一筆民用服務簽收。2036 年核對原特許合約還有哪些未履行的義務。到 2046 年比對汰換訂單與各國民用紀錄，並查其他用戶優先時，民政機關還能否取得服務。若共用網路可用性差、資格受限，各國可能改為自行採購備援通訊。若業者找到其他客群，即使沒有歐盟訂單，衛星營收也可能成長。

**汰換數量估算。** 若採用規劃中的 330 顆較高軌位低軌衛星，並假設平均服役五至十年，待星群服役年齡均勻分布後，每年約須汰換 33–66 顆（330 除以服役年數）。這是情境假設，IRIS² 的實際平均壽命仍待測量。若首批衛星年齡集中，日後數年的發射需求也可能集中。可追蹤退役年齡、產能、發射批次與汰換出資者。上述使用機率容許 2051 年規模與原定不同，也容許消費者寬頻未能獲利。[衛星汰換量與出資方式](../wiki-tw/society/pooled-satellite-connectivity.md) · [物理限制](../canon/laws-tw.md) · [買家與成本回收的待解問題](../open-questions-tw.md)

## 修訂紀錄

**2026-12-10。** 保留 2031 年估計，以及早期使用路徑上 2041、2051 年的條件機率。首次使用的新判準明列判定未達標所需的證據。舊樹將所有 2031 年延誤合為一組，直接接到 50/50 的採購分岔。新增的 2036 年分岔區分已恢復與仍延誤兩種歷史，各自估算 2041 年的交付機率。2051 年使用及緊急配額的判準沿用於各路徑。下表保留 11 月 28 日估計（11 月 30 日釐清付款者），已撤下的 ID 不計入現行機率總和。2041 年的新結果各承接對應的 2036 年歷史，使用情形承接相應的採購結果，危機配額則承接相應的跨境連續使用。[工作紀錄](../sessions/2026-12-10-iris2-civil-service.md)

| 撤下結果與原上層結果 | 原判準 | 舊條件機率／路徑機率 | 現行承接結果 |
|---|---|---:|---|
| `funded-late` ← `civil-delay` | 新增公款訂單交付民用服務 | 50% / 20% | `funded-recovered`, `funded-still-delayed` |
| `unfunded-late` ← `civil-delay` | 至 2041 年尚無後續訂單交付達標 | 50% / 20% | `unfunded-recovered`, `unfunded-still-delayed` |
| `cross-border-funded-late` ← `funded-late` | 會員國與境外夥伴均連用兩年 | 70% / 14% | `cross-border-funded-recovered`, `cross-border-funded-still-delayed` |
| `member-use-funded-late` ← `funded-late` | 有會員國連用兩年，未有境外夥伴連用兩年 | 20% / 4% | `member-use-funded-recovered`, `member-use-funded-still-delayed` |
| `no-member-use-funded-late` ← `funded-late` | 沒有會員國連用兩年 | 10% / 2% | `no-member-use-funded-recovered`, `no-member-use-funded-still-delayed` |
| `cross-border-unfunded-late` ← `unfunded-late` | 會員國與境外夥伴均連用兩年 | 35% / 7% | `cross-border-unfunded-recovered`, `cross-border-unfunded-still-delayed` |
| `member-use-unfunded-late` ← `unfunded-late` | 有會員國連用兩年，未有境外夥伴連用兩年 | 35% / 7% | `member-use-unfunded-recovered`, `member-use-unfunded-still-delayed` |
| `no-member-use-unfunded-late` ← `unfunded-late` | 沒有會員國連用兩年 | 30% / 6% | `no-member-use-unfunded-recovered`, `no-member-use-unfunded-still-delayed` |
| `external-crisis-funded-late` ← `cross-border-funded-late` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 40% / 5.6% | `external-crisis-funded-recovered`, `external-crisis-funded-still-delayed` |
| `no-external-crisis-funded-late` ← `cross-border-funded-late` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 60% / 8.4% | `no-external-crisis-funded-recovered`, `no-external-crisis-funded-still-delayed` |
| `external-crisis-unfunded-late` ← `cross-border-unfunded-late` | 連年使用服務的境外夥伴在實際緊急事件中用到保留容量 | 25% / 1.75% | `external-crisis-unfunded-recovered`, `external-crisis-unfunded-still-delayed` |
| `no-external-crisis-unfunded-late` ← `cross-border-unfunded-late` | 連年使用服務的境外夥伴未在實際緊急事件中動用合格配額 | 75% / 5.25% | `no-external-crisis-unfunded-recovered`, `no-external-crisis-unfunded-still-delayed` |

- `2026-11-30` 區分緊急配額的實際動用與就緒狀態，並區別續購出資者與境外使用者。 [修訂紀錄](../sessions/2026-11-30-forecast-paths.md)

- **2026-11-28** 初次推估民用服務、後續公款採購與境外夥伴持續使用。 [工作階段紀錄](../sessions/2026-11-28-space-events-to-2051.md)
- **2026-11-28** 保留民用首發、續購、境外持續使用的權重。在四條跨境民用路徑加入緊急事件中實際動用危機預留容量的條件。 [複核紀錄](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** 依特許經營合約及夥伴存取規則複核兩種續約歷史、各種持續使用結果與危機備援動用情境。保留權重，補入部署時程及應急分配的敏感度試算。[工作紀錄](../sessions/2026-11-28-space-exploration-stress-test.md)
