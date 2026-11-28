---
title: 太空船如何排除廢熱
kind: tech
era: null
status: draft
grounding: established
depends_on: []
---

# 太空船如何排除廢熱

## 摘要

太空船的電子設備產生熱量，靠熱傳導、熱管或泵送流體將熱帶到外部散熱器。散熱器在真空中以輻射和環境交換熱量。太陽直射、地球反射的陽光、地球放出的紅外線，以及旁邊溫暖的船體，都可能降低它能排走的淨熱量。[NASA 小型太空船熱控制專章](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)

## 驗證

若輻射面溫度均勻，能無遮蔽地朝向低溫背景，且入射熱量可忽略，依史蒂芬－波茲曼定律，穩態下單位面積的輻射功率為 **εσT⁴**。其中 ε 為表面放射率，T 是絕對溫度，σ 約為 5.6704 × 10⁻⁸ W m⁻² K⁻⁴。假設放射率為 0.9，在 350 K 時每平方公尺輻射約 766 W，在 300 K 時約 413 W。要排走相同熱量，後者所需的有效輻射面積約為前者的 1.85 倍。[NIST 2022 年基本物理常數表](https://physics.nist.gov/cuu/pdf/wallet_2022.pdf)

散熱板的每一面都要按實際溫度與朝向計算。雙面板若有一面朝向溫暖船體，兩面的淨散熱量就可能不同。設計電子設備時，晶片容許的溫度，以及晶片到散熱面的溫差，也限制散熱器可維持的溫度。要算散熱板質量或冷卻迴路可搬運的尖峰熱量，還需要材料和熱傳設計資料。[NASA 熱設計與散熱器說明](https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/)
