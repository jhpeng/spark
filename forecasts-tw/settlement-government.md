---
title: "誰有權替地外聚落制定對居民有約束力的規則？"
id: "settlement-government"
period: "2026-11-28/2076-12-31"
evidence_cutoff: "2026-11-28"
updated: "2026-11-28"
lifecycle: "active"
---

# 誰有權替地外聚落制定對居民有約束力的規則？

一家業者可以賣出太空站的每一個座位，居留資格仍由地球上的公家機關決定。這棵樹追蹤全球兩件可查證的事。第一，有沒有人把民營太空設施當作主要住所？第二，是否有公司行使受委託的公權力，把自己訂的規則用在非員工居民身上？任何業者都可能符合，包括今天還沒成立的公司。[共同基準](./index.md) · [公司治理與聚落的其他選擇](../wiki-tw/society/company-government.md)

## 證據與判定

- **居住。** 至少一人在地球以外，由民營公司營運的軌道或天體表面設施，以不定期或可續期的居住身分，連續滿 12 個月以此為主要住所。員工、眷屬都可計入。須同時有居住身分證明及實際入住紀錄。延長任務或接連輪值，只能確認值勤時間。NASA 完成的 Ax-4 任務與 Vast 為 Haven-1 規劃的兩週訪問，提供了任務紀錄的對照。[太空站任務訪問與居留紀錄](../wiki-tw/society/space-station-occupancy.md) · [NASA 任務紀錄](https://www.nasa.gov/humans-in-space/fourth-nasa-enabled-private-flight-to-space-station-completes-safely/) · [Vast 設施設計](https://www.vastspace.com/haven-1)
- **受委託的公共治理權。** 在作成決定前，該設施已符合上述居住門檻。公法上的授權允許公司自行制定普遍適用的續居規則，或對聚落居民課徵強制性公費。須找到授權文件、公司訂定的規則，以及至少一位非該公司員工的居民實際適用的紀錄。收租、事故時的安全命令、公司主管以民選市長身分行事、公家機關訂好費率再交由公司代收，都不能單獨滿足判準。公司作的決定仍可接受司法審查。德州 Starbase 的實例說明，查明一個人以哪個職務作決定很重要。[公司城鎮與授權治理](../wiki-tw/society/company-government.md) · [Starbase 市府官員名錄](https://www.starbase.texas.gov/city-commission-and-staff) · [《外太空條約》第六、八條](https://treaties.un.org/doc/Publication/UNTS/Volume%20610/volume-610-I-8843-English.pdf)
- 計入證據截點後至期限當日發生的事，即使該設施後來關閉或治理權移轉。兩次里程碑可以分別出現在不同聚落，但實際行使公權力的地點本身也須符合居住門檻。判為未達時，須有足以涵蓋候選聚落與其治理安排的資料。若關鍵紀錄有缺口，兩個結果均保留為 `unresolved`。

## 預測樹總覽

```text
2026 基準（總覽）
├── 2051 · 有人在民營設施以居民身分住滿一年: resident-by-2051 (20% | 路徑 20%) [pending]
│   ├── 2076 · 公司制定的公共規則實際適用於非員工居民: company-rule-after-residence (30% | 路徑 6%) [pending] *
│   └── 2076 · 未有公司行使此項公權力: no-company-rule-after-residence (70% | 路徑 14%) [pending] *
└── 2051 · 未有人符合居住一年的門檻: no-resident-by-2051 (80% | 路徑 80%) [pending]
    ├── 2076 · 公司在較晚形成的聚落實際行使此項公權力: company-rule-after-delay (5% | 路徑 4%) [pending] *
    └── 2076 · 未有公司行使此項公權力: no-company-rule-after-delay (95% | 路徑 76%) [pending] *
```

## 分岔

### 2051 — 民營設施成為主要住所

- **前置路徑**: `index`
- **問題**: 是否有人以居民身分在民營設施住滿一年，符合上述判準？
- **期限**: `2051-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `resident-by-2051` | 有人在民營設施以居民身分住滿一年 | 20% | 20% | `low` | `pending` | `active` |
| `no-resident-by-2051` | 未有人符合居住一年的門檻 | 80% | 80% | `low` | `pending` | `active` |

- **`resident-by-2051`**: 一處設施、一位居民即可成立。即使聚落距離自給自足還很遠，富裕家戶或想留住熟手的出資者也可能付得起床位與返航費用。
- **`no-resident-by-2051`**: 目前買家採購的是有期限的訪問。維持輪班人員的健康、補給與保險已需要持續支出。出資者透過輪調就能取得相同的工作成果。20% 是對未來 25 年有人出資購買長居服務的主觀估計。[商業服務預測](./commercial-space-services.md)另行追蹤付費造訪與站務收入。
- **驗證與修訂訊號**: 查可續期的居住條款、實際居住期間、醫療保障、返程座位，以及任務結束後能否留下。[移民契約與離開的權利](../wiki-tw/society/migration-contracts-and-resident-rights.md)

### 2076 — 較早出現居民之後的公權力

- **前置路徑**: `resident-by-2051`
- **問題**: 到期限為止，是否有合格公司制定並實際適用上述公共規則？
- **期限**: `2076-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `company-rule-after-residence` | 公司制定的公共規則實際適用於非員工居民 | 30% | 6% | `low` | `pending` | `active` |
| `no-company-rule-after-residence` | 未有公司行使此項公權力 | 70% | 14% | `low` | `pending` | `active` |

- **`company-rule-after-residence`**: 公部門可能委託負擔共同維生成本的業者訂定公費。較早有家戶入住，也給其他雇主、非員工居民及民事爭議留下發展時間。
- **`no-company-rule-after-residence`**: 政府或居民議會可以保留定費權。挪威隆雅市曾長期仰賴礦業公司，後來逐漸發展成家庭社區，也設立地方議會。這個先例顯示一種可行路徑，尚不足以估算發生頻率。[公司城鎮的歷史先例](../wiki-tw/society/company-government.md) · [挪威政府白皮書第 2.3 節](https://www.regjeringen.no/en/documents/meld.-st.-32-20152016/id2499962/?ch=2)
- **驗證與修訂訊號**: 查誰能修改規則、非員工是否也受約束，以及受影響的居民能向誰申訴。

### 2076 — 較晚形成的聚落如何行使公權力

- **前置路徑**: `no-resident-by-2051`
- **問題**: 是否有較晚出現的合格聚落，由公司在期限前制定並實際適用公共規則？
- **期限**: `2076-12-31` · **證據截點**: `2026-11-28`

| 結果 ID | 結果 | 條件機率 | 路徑機率 | 信心度 | 判定狀態 | 生命週期 |
|---|---|---:|---:|---|---|---|
| `company-rule-after-delay` | 公司在較晚形成的聚落實際行使此項公權力 | 5% | 4% | `low` | `pending` | `active` |
| `no-company-rule-after-delay` | 未有公司行使此項公權力 | 95% | 76% | `low` | `pending` | `active` |

- **`company-rule-after-delay`**: 新的特許契約可以從頭就為住居與地方行政編列經費。設施達到居住門檻後，公司仍須實際行使授予的權力。
- **`no-company-rule-after-delay`**: 剩下 25 年要先後達到兩項門檻。這段期間可能持續採取自動化、輪班或公部門直接治理。
- **驗證與修訂訊號**: 查已獲資金的住居計畫、生效的授權及實際決定。追查業者倒閉時誰接手維生服務。[居民主導的制度](../wiki-tw/society/community-led-settlement.md) · [待解問題](../open-questions-tw.md)

## 解讀與修訂

按這組主觀權重，到 2076 年出現上述受委託公共治理權的機率為 20% × 30% + 80% × 5% = **10%**。分母包括從未形成聚落的未來。公司非正式支配居民生活、居民自治、國際承認，各自需要不同證據。目前沒有地外聚落的歷史樣本能用來校準這些估計。[條件機率與聯合機率](../wiki-tw/concepts/conditional-and-joint-probability.md)

- `2026-11-28` 依使用者的商業帝國假說建立此樹。判準、期限與機率來自本次推論。Starmind 許可已列入[軌道運算的既有證據](../wiki-tw/tech/orbital-data-centers.md)。該許可沒有提供常住居民或授予公司公權力的實例。[討論紀錄](../sessions/2026-11-28-company-government.md)
