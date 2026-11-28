---
title: "Ramses 與 Europa Clipper 到 2031 年的科學觀測成果"
id: "robotic-flyby-science"
period: "2027-01-01/2031-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# Ramses 與 Europa Clipper 到 2031 年的科學觀測成果

Ramses 只有一次機會，在小行星 Apophis 掠過地球前後各觀測一次。Europa Clipper 則規畫多次近飛木衛二。合計所有路徑，我們估計 Ramses 到 2029 年底傳回一組前後對照影像的機率為 **65%**，Clipper 到 2031 年底傳回首次近飛木衛二科學資料的機率為 **85%**。使用者指定的 25 年展望包含這兩項可較早逐一驗證的事件，判定標準與機率均由本次推演提出。[共同基準](./index.md) · [國際太空探索](./international-space-exploration.md)

## 可預知的近地時間與兩項科學里程碑

- **Apophis 於台灣時間 2029 年 4 月 14 日約 05:46 最接近地球（UTC 4 月 13 日 21:46）。** Goldstone 雷達觀測規畫採用的最近距離為距地心約 38,000 公里，相當於距地表約 32,000 公里。JPL 將軌跡誤差界定在數公里內，也已排除此次撞上地球的可能。近地時間由實測軌道推得，任何太空計畫進度均不影響它。[JPL 雷達觀測星曆](https://echo.jpl.nasa.gov/asteroids/apophis.2029.goldstone.planning.html)
- **Ramses，截至 2029 年 12 月 31 日。** 歐日合作的 Ramses 任務須以相機在最接近地球的時刻之前、之後各拍攝至少一張影像並傳回地球。兩張都須能辨識 Apophis 的表面特徵，拍攝時間經任務團隊確認。即使比較結果顯示表面無變化也算達標。只有一個光點、地面望遠鏡影像、或 NASA 另一項任務 OSIRIS-APEX 拍攝的影像均不計入。NASA 的太空器已經在途中，預定於 2029 年中、掠過地球之後與小行星會合。即使 Ramses 錯過時機，這項任務仍可能繪製小行星地圖。[ESA 前後對照觀測目標](https://www.esa.int/articles/second-cubesat-joins-esa-s-ramses-mission-to-asteroid-apophis) · [NASA 2026 年 9 月任務更新](https://svs.gsfc.nasa.gov/15101)
- **Europa Clipper，截至 2031 年 12 月 31 日。** NASA 須確認地面收到至少一筆由 Clipper 在專程近飛木衛二期間取得的木衛二科學儀器資料。計畫時程為 2030 年 4 月進入木星軌道，2031 年春季首次近飛木衛二採集科學資料。巡航時拍攝的遠距影像、單純進入軌道或只有工程遙測，均未達標。冰層、表面或其他有效儀器觀測資料均可計入，不限其科學解讀。[NASA 任務時間表](https://science.nasa.gov/mission/europa-clipper/mission-timeline/)

## 驗證與修訂訊號

ESA 於 2026 年 9 月 23 日報告，Ramses 核心模組首次完成整合通電。接下來仍須結合推進模組與核心模組、執行環境測試，並趕上 2028 年春季的 H3 發射窗口。若硬體延誤，即使之後能與小行星會合，仍可能失去近地前那一半的觀測機會。期限無法順延，是機率只估 65% 的主因。依序檢查整合測試、發射、會合、首張可辨識表面的影像，以及附拍攝時間的第二張影像是否回傳。[ESA 硬體與發射進度](https://www.esa.int/articles/about-us/directorates/operations/first-switch-on-for-esa-jaxa-ramses-asteroid-mission)

Clipper 已經升空，並於 2025 年 3 月完成火星重力助推。JPL 在 2026 年 11 月 25 日報告，團隊正準備同年 12 月 3 日的地球重力助推。12 月的助推、進入木星軌道、在輻射環境中運作，以及儀器資料能否傳回地球，均計入 85% 的估值。首度近飛排在春季，在年底判定前留有一些時間。每次近飛後檢查追蹤紀錄，再確認首筆木衛二觀測資料是否已收到。[JPL 飛行進度](https://www.jpl.nasa.gov/news/nasas-europa-clipper-zooming-by-earth-on-way-to-jupiters-icy-moon/) · [木星系巡航設計](https://www.jpl.nasa.gov/press-kits/europa-clipper/mission/)

近地時間與距離由已知軌道力學推算。兩項任務皆有公共預算，太空器、目標天體與任務操作各自獨立。我們假設單憑 Ramses 的成像結果，很難推斷 Clipper 的成敗，因此兩條歷史路徑均使用 85%。若有跨計畫中斷的新證據，應重估此假設。缺乏可作判定的飛行或科學紀錄時，該組分岔標記為 `unresolved`。[物理定律](../canon/laws-tw.md) · [共同時間軸](../canon/timeline-tw.md) · [有關探測支援的待解問題](../open-questions-tw.md)

## 樹狀總覽

木衛二近飛觀測的總機率為 65% × 85% + 35% × 85% = 85%。兩項任務皆達標的路徑機率為 55.25%，小數用於核對加權。

```text
2026 基準 (index)
├── 2029 · Ramses 傳回最接近地球前後的影像: paired-apophis-images (65% | 路徑 65%) [pending]
│   ├── 2031 · Clipper 傳回近飛木衛二的科學觀測資料: europa-science-after-image-pair (85% | 路徑 55.25%) [pending] *
│   └── 2031 · Clipper 未傳回合格的木衛二近飛觀測資料: no-europa-science-after-image-pair (15% | 路徑 9.75%) [pending] *
└── 2029 · Ramses 未傳回符合條件的一組影像: no-paired-apophis-images (35% | 路徑 35%) [pending]
    ├── 2031 · Clipper 傳回近飛木衛二的科學觀測資料: europa-science-without-image-pair (85% | 路徑 29.75%) [pending] *
    └── 2031 · Clipper 未傳回合格的木衛二近飛觀測資料: no-europa-science-without-image-pair (15% | 路徑 5.25%) [pending] *
```

## 分岔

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

## 修訂紀錄

- **2026-11-28** 首次估計 Apophis 近地前後成像與近飛木衛二的科學資料回傳。[討論紀錄](../sessions/2026-11-28-space-events-to-2051.md)
