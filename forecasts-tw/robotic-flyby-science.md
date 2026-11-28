---
title: "從小行星阿波菲斯與木衛二的飛掠觀測到木衛二地表量測"
id: "robotic-flyby-science"
period: "2027-01-01/2051-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# 從小行星阿波菲斯與木衛二的飛掠觀測到木衛二地表量測

Ramses 只有一次機會，在小行星 Apophis 掠過地球前後各觀測一次。Europa Clipper 則規畫多次近飛木衛二。合計所有路徑，我們估計 Ramses 到 2029 年底傳回一組前後對照影像的機率為 **65%**，Clipper 到 2031 年底傳回首次近飛木衛二科學資料的機率為 **85%**。我們估計到 2051 年底，由機器人著陸木衛二後傳回首筆地表量測的機率約 **19%**。使用者指定了二十五年的範圍，各項門檻和機率均由本次推演提出。[共同基準](./index.md) · [國際太空探索](./international-space-exploration.md)

[短期（5 年內，逐年）](#短期預測) · [中期（25 年內，每 5 年）](#中期預測)

## 樹狀總覽

木衛二近飛觀測的總機率為 65% × 85% + 35% × 85% = 85%。兩項任務皆達標的路徑機率為 55.25%，地表科學資料回傳的總機率為 85% × 20% + 15% × 10% = 18.5%。

```text
2026 基準 (index)
├── 2029 · Ramses 傳回最接近地球前後的影像: paired-apophis-images (65% | 路徑 65%) [pending]
│   ├── 2031 · Clipper 傳回近飛木衛二的科學觀測資料: europa-science-after-image-pair (85% | 路徑 55.25%) [pending]
│   │   ├── 2051 · 地球收到木衛二地表量測: landed-science-after-both-flybys (20% | 路徑 11.05%) [pending] *
│   │   └── 2051 · 未取得合格的木衛二地表量測: no-landed-science-after-both-flybys (80% | 路徑 44.2%) [pending] *
│   └── 2031 · Clipper 未傳回合格的木衛二近飛觀測資料: no-europa-science-after-image-pair (15% | 路徑 9.75%) [pending]
│       ├── 2051 · 地球收到木衛二地表量測: landed-science-after-apophis-only (10% | 路徑 0.975%) [pending] *
│       └── 2051 · 未取得合格的木衛二地表量測: no-landed-science-after-apophis-only (90% | 路徑 8.775%) [pending] *
└── 2029 · Ramses 未傳回符合條件的一組影像: no-paired-apophis-images (35% | 路徑 35%) [pending]
    ├── 2031 · Clipper 傳回近飛木衛二的科學觀測資料: europa-science-without-image-pair (85% | 路徑 29.75%) [pending]
    │   ├── 2051 · 地球收到木衛二地表量測: landed-science-after-europa-only (20% | 路徑 5.95%) [pending] *
    │   └── 2051 · 未取得合格的木衛二地表量測: no-landed-science-after-europa-only (80% | 路徑 23.8%) [pending] *
    └── 2031 · Clipper 未傳回合格的木衛二近飛觀測資料: no-europa-science-without-image-pair (15% | 路徑 5.25%) [pending]
        ├── 2051 · 地球收到木衛二地表量測: landed-science-after-missed-flybys (10% | 路徑 0.525%) [pending] *
        └── 2051 · 未取得合格的木衛二地表量測: no-landed-science-after-missed-flybys (90% | 路徑 4.725%) [pending] *
```

## 可預知的近地時間與三項科學里程碑

- **Apophis 於台灣時間 2029 年 4 月 14 日約 05:46 最接近地球（UTC 4 月 13 日 21:46）。** Goldstone 雷達觀測規畫採用的最近距離為距地心約 38,000 公里，相當於距地表約 32,000 公里。JPL 將軌跡誤差界定在數公里內，也已排除此次撞上地球的可能。近地時間由實測軌道推得，任何太空計畫進度均不影響它。[Apophis 近地幾何](../wiki-tw/tech/apophis-encounter-observations.md) · [JPL 雷達觀測星曆](https://echo.jpl.nasa.gov/asteroids/apophis.2029.goldstone.planning.html)
- **Ramses，截至 2029 年 12 月 31 日。** 歐日合作的 Ramses 任務須以相機在最接近地球的時刻之前、之後各拍攝至少一張影像並傳回地球。兩張都須能辨識 Apophis 的表面特徵，拍攝時間經任務團隊確認。即使比較結果顯示表面無變化也算達標。只有一個光點、地面望遠鏡影像、或 NASA 另一項任務 OSIRIS-APEX 拍攝的影像均不計入。NASA 的太空器已經在途中，預定於 2029 年中、掠過地球之後與小行星會合。即使 Ramses 錯過時機，這項任務仍可能繪製小行星地圖。[ESA 前後對照觀測目標](https://www.esa.int/articles/second-cubesat-joins-esa-s-ramses-mission-to-asteroid-apophis) · [NASA 2026 年 9 月任務更新](https://svs.gsfc.nasa.gov/15101)
- **Europa Clipper，截至 2031 年 12 月 31 日。** NASA 須確認地面收到至少一筆由 Clipper 在專程近飛木衛二期間取得的木衛二科學儀器資料。計畫時程為 2030 年 4 月進入木星軌道，2031 年春季首次近飛木衛二採集科學資料。巡航時拍攝的遠距影像、單純進入軌道或只有工程遙測，均未達標。冰層、表面或其他有效儀器觀測資料均可計入，不限其科學解讀。[NASA 任務時間表](https://science.nasa.gov/mission/europa-clipper/mission-timeline/)

- **木衛二地表，截至 2051 年 12 月 31 日。** 在 2027–2051 年間，任何計畫的無人太空器首次可控著陸木衛二後，科學儀器在表面量得至少一筆當地環境資料，並於期限內由任務團隊確認地球收到。地表溫度或成分均可計入，未偵測到目標物質也可。軌道遙測、撞擊時訊號中斷、單純著陸狀態電文均未達門檻。[JPL 木衛二著陸任務構想](https://www.jpl.nasa.gov/missions/europa-lander/)

## 驗證與修訂訊號

ESA 於 2026 年 9 月 23 日報告，Ramses 核心模組首次完成整合通電。接下來仍須結合推進模組與核心模組、執行環境測試，並趕上 2028 年春季的 H3 發射窗口。若硬體延誤，即使之後能與小行星會合，仍可能失去近地前那一半的觀測機會。期限無法順延，是機率只估 65% 的主因。依序檢查整合測試、發射、會合、首張可辨識表面的影像，以及附拍攝時間的第二張影像是否回傳。[Ramses 準備進度與觀測窗口](../wiki-tw/tech/apophis-encounter-observations.md) · [ESA 硬體與發射進度](https://www.esa.int/articles/about-us/directorates/operations/first-switch-on-for-esa-jaxa-ramses-asteroid-mission)

Clipper 已經升空，並於 2025 年 3 月完成火星重力助推。JPL 在 2026 年 11 月 25 日報告，團隊正準備同年 12 月 3 日的地球重力助推。12 月的助推、進入木星軌道、在輻射環境中運作，以及儀器資料能否傳回地球，均計入 85% 的估值。首度近飛排在春季，在年底判定前留有一些時間。每次近飛後檢查追蹤紀錄，再確認首筆木衛二觀測資料是否已收到。[Clipper 航線與輻射暴露](../wiki-tw/tech/europa-flyby-and-lander-science.md) · [JPL 飛行進度](https://www.jpl.nasa.gov/news/nasas-europa-clipper-zooming-by-earth-on-way-to-jupiters-icy-moon/) · [木星系巡航設計](https://www.jpl.nasa.gov/press-kits/europa-clipper/mission/)

近地時間與距離由已知軌道力學推算。兩項任務皆有公共預算，太空器、目標天體與任務操作各自獨立。我們假設單憑 Ramses 的成像結果，很難推斷 Clipper 的成敗，因此兩條歷史路徑均使用 85%。若有跨計畫中斷的新證據，應重估此假設。缺乏可作判定的飛行或科學紀錄時，該組分岔標記為 `unresolved`。[物理定律](../canon/laws-tw.md) · [共同時間軸](../canon/timeline-tw.md) · [有關探測支援的待解問題](../open-questions-tw.md)

Hera 在 2026 年 11 月抵達目標時取得影像，為 Ramses 沿用的設計提供飛行實績。Ramses 仍得搭乘不同的火箭，且近地日期固定，我們保留 65% 的估計。若時程延後，把前後影像的機率下修至 45%，而 Clipper 維持 85%，兩項科學資料都收到的機率會從 55.25% 降至 38.25%。木衛二地表量測仍為 18.5%，因為該分岔的經費與地形資訊假設取決於 Clipper 的結果。[Hera 與 Ramses 的設計沿革](../wiki-tw/tech/apophis-encounter-observations.md)

## 為什麼近飛之後還需要另一筆預算？

NASA 在 2017 年公布木衛二著陸器構想。JPL 於 2022 年的一項設計研究估計，從發射到木星需五年以上，入軌後再用兩年抵達木衛二地表。若走這條航線且要在 2051 年內取得地表資料，約在 2044 年或更早就須發射，且之前要完成研發。即使近飛發現有科學價值的地點，國家預算也可能轉向其他目標。美國國家科學院等機構的十年調查將天王星列為優先，並建議資源許可時啟動土衛二任務。[著陸器飛行時間與科學優先順序](../wiki-tw/tech/europa-flyby-and-lander-science.md) · [NASA 2017 年研究](https://science.nasa.gov/missions/europa-clipper/europa-clipper-resources/europa-lander-study-2016-report/) · [JPL 2022 年任務時程，第 3 頁](https://www.nasa.gov/wp-content/uploads/2024/01/development-and-evaluation-of-licf-x-primary-batteries-fordeep-space-missions.pdf) · [十年調查建議](https://www.nationalacademies.org/read/27209/chapter/7)

若 Clipper 如期傳回觀測，後續可能有足夠影像讓出資者選址，2051 年地表量測的條件機率估 20%。若早期近飛門檻未達，之後仍能補測，但少了部分選址時間，估 10%。除非有共同預算中斷的證據，兩組估計都不隨 Ramses 的結果變動。2036 年查是否已有適合選址的地形圖，2041 年查有無出資者編列預算並訂購飛行硬體，2046 年查實際航線、抵達日期與資料中繼能力。

## 短期預測

### 2029 — 近地前後的影像

- **前置路徑**: `index`
- **問題**: Ramses 能否傳回一組最接近地球前後的合格影像？
- **期限**: `2029-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `paired-apophis-images` | Ramses 傳回最接近地球前後的影像 | 65% | 65% | `low` | `pending` | `active` |
| `no-paired-apophis-images` | Ramses 未傳回符合條件的一組影像 | 35% | 35% | `low` | `pending` | `active` |

核心模組已整合，有利於及時抵達。若延誤到近地之後，事前影像的機會就永遠錯過。須查核兩張影像的拍攝時間與接收紀錄。

### 2031 — 取得 Apophis 前後影像後的木衛二觀測

- **前置路徑**: `paired-apophis-images`
- **問題**: Clipper 能否傳回至少一筆專程近飛木衛二時取得的合格科學觀測資料？
- **期限**: `2031-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `europa-science-after-image-pair` | Clipper 傳回近飛木衛二的科學觀測資料 | 85% | 55.25% | `medium` | `pending` | `active` |
| `no-europa-science-after-image-pair` | Clipper 未傳回合格的木衛二近飛觀測資料 | 15% | 9.75% | `medium` | `pending` | `active` |

即使 Ramses 成功完成觀測，Clipper 仍須自行入軌、近飛並傳回資料。應核對儀器、目標、近飛及首次接收紀錄。

### 2031 — 未取得 Apophis 前後影像時的木衛二觀測

- **前置路徑**: `no-paired-apophis-images`
- **問題**: Clipper 能否傳回至少一筆專程近飛木衛二時取得的合格科學觀測資料？
- **期限**: `2031-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `europa-science-without-image-pair` | Clipper 傳回近飛木衛二的科學觀測資料 | 85% | 29.75% | `medium` | `pending` | `active` |
| `no-europa-science-without-image-pair` | Clipper 未傳回合格的木衛二近飛觀測資料 | 15% | 5.25% | `medium` | `pending` | `active` |

即使 Ramses 錯過窗口，獨立發射的 Clipper 仍有其既定航線。取得木星入軌、儀器狀態或資料回傳證據時再重估。

## 中期預測

### 2051 — 兩次早期觀測均成功之後的木衛二地表量測

- **前置路徑**: `europa-science-after-image-pair`
- **問題**: 一艘太空器能否著陸木衛二並傳回合格的地表量測？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `landed-science-after-both-flybys` | 地球收到木衛二地表量測 | 20% | 11.05% | `very-low` | `pending` | `active` |
| `no-landed-science-after-both-flybys` | 未取得合格的木衛二地表量測 | 80% | 44.2% | `very-low` | `pending` | `active` |

早期木衛二量測可幫助研究人員挑選後續著陸地區。為著陸任務撥款及接受地表作業風險，仍須另作決定。

### 2051 — 取得小行星影像、尚缺木衛二近飛資料之後的木衛二地表量測

- **前置路徑**: `no-europa-science-after-image-pair`
- **問題**: 一艘太空器能否著陸木衛二並傳回合格的地表量測？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `landed-science-after-apophis-only` | 地球收到木衛二地表量測 | 10% | 0.975% | `very-low` | `pending` | `active` |
| `no-landed-science-after-apophis-only` | 未取得合格的木衛二地表量測 | 90% | 8.775% | `very-low` | `pending` | `active` |

小行星影像可用於研究小天體。木衛二任務的出資者仍須取得冰面的偵察資料。若 Clipper 仍可運作，後續近飛還有機會補足。

### 2051 — 取得木衛二近飛資料、缺少小行星對照影像之後的木衛二地表量測

- **前置路徑**: `europa-science-without-image-pair`
- **問題**: 一艘太空器能否著陸木衛二並傳回合格的地表量測？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `landed-science-after-europa-only` | 地球收到木衛二地表量測 | 20% | 5.95% | `very-low` | `pending` | `active` |
| `no-landed-science-after-europa-only` | 未取得合格的木衛二地表量測 | 80% | 23.8% | `very-low` | `pending` | `active` |

即使錯過小行星窗口，既有木衛二觀測仍可用於評估場址。其他旗艦任務也可能在 Clipper 取得成果後獲得這筆經費。

### 2051 — 兩項早期觀測均錯過期限之後的木衛二地表量測

- **前置路徑**: `no-europa-science-without-image-pair`
- **問題**: 一艘太空器能否著陸木衛二並傳回合格的地表量測？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `landed-science-after-missed-flybys` | 地球收到木衛二地表量測 | 10% | 0.525% | `very-low` | `pending` | `active` |
| `no-landed-science-after-missed-flybys` | 未取得合格的木衛二地表量測 | 90% | 4.725% | `very-low` | `pending` | `active` |

延後的近飛或另一艘太空器仍可能送回地形資料。若失去太空器或採購停頓多年，可用來完成著陸的時間就會縮短。

## 修訂紀錄

- **2026-11-28** 獨立複核硬體進度、不可延後的小行星窗口與 Clipper 已完成的飛行，保留兩項早期估計。將四條歷史路徑分別延長至 2051 年，評估能否完成木衛二地表量測。[複核紀錄](../sessions/2026-11-28-space-exploration-reassessment.md)

- **2026-11-28** 首次估計 Apophis 近地前後成像與近飛木衛二的科學資料回傳。[討論紀錄](../sessions/2026-11-28-space-events-to-2051.md)

- **2026-11-28** 核對 Hera 的設計實績、Clipper 飛行時程和木衛二登陸器的開發窗口，保留三項里程碑的估計。[工作紀錄](../sessions/2026-11-28-space-exploration-stress-test.md)
