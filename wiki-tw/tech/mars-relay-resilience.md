---
title: 火星中繼通訊的韌性
kind: tech
era: null
status: draft
grounding: established
depends_on:
  - "[如何比較各自主導的行星探測任務](../concepts/independent-planetary-mission-records.md)"
---

# 火星中繼通訊的韌性

## 摘要

火星軌道器故障時，只要火星車還能發送資料，就有機會由另一具軌道器代傳。若要確認錯過原定中繼時段後，某筆新觀測仍順利傳回，就得核對火星車原先排定的時段、實際接手的時段、新的量測結果和地球接收紀錄。從[各次任務的紀錄](../concepts/independent-planetary-mission-records.md)可看出，規劃須與無人任務共用中繼時段的[火星遠征](./mars-expedition-logistics.md)時，為何需要逐一查證這些環節。

## 哪一段通訊發生故障？

軌道器飛越火星車上空時，雙方有機會通訊。排定中繼時段，表示已把這次機會分配給某輛火星車。雙方建立無線電連線後才開始中繼通訊，地球接收資料則是另一個步驟。以下案例依據截至 2026 年 12 月 12 日的公開紀錄。[NASA 對飛越、中繼通訊與下行傳輸的定義](https://science.nasa.gov/mars/mars-relay-network/)

### MAVEN 失聯

**作業紀錄。** NASA 於 2025 年 12 月 6 日與 MAVEN 失聯。12 月 15 日，NASA 報告好奇號與毅力號團隊已調整作業計畫，NASA 正安排火星奧德賽號、火星勘測軌道器（MRO）和歐洲太空總署（ESA）的 ExoMars 微量氣體軌道探測器（TGO）在接下來兩週增加中繼時段。NASA 後來確認其他軌道器已接手 MAVEN 的中繼工作。[12 月調度安排](https://science.nasa.gov/blogs/maven/2025/12/15/nasa-continues-maven-spacecraft-recontact-efforts/) · [中繼網路運作結果](https://science.nasa.gov/mars/mars-relay-network/)

NASA 於 [2026 年 6 月 3 日](https://www.nasa.gov/news-release/nasa-says-farewell-to-maven-mars-mission-hosts-media-call-today/)宣布任務結束。調查委員會在 [7 月 17 日報告第 1 與 6.3 節](https://assets.science.nasa.gov/content/dam/science/psd/mars/maven/MAVEN%20ARB%20Final%20Reprt%20-%20cleared%20by%20URS.pdf)研判，電腦意外重新啟動，很可能啟用了讀值有誤的慣性感測器。MAVEN 試圖修正感測器誤報的旋轉速率，反而越轉越快。太陽能板偏離太陽方向，電池電力隨之耗盡。由於遙測資料有限，確切原因仍未能判定。

**地球收到了什麼？** 好奇號於 2025 年 12 月 16 日與 20 日以桅杆相機（Mastcam）搜尋 MAVEN。[NASA 於 12 月 23 日報告未能偵測到 MAVEN](https://science.nasa.gov/blogs/maven/2025/12/23/nasa-works-maven-spacecraft-issue-ahead-of-solar-conjunction/)。地面團隊最晚在報告發布時已取得搜尋結果。報告未指出最先錯過 MAVEN 原定中繼時段的是哪輛火星車。仍需查明原定時間、改排給哪具軌道器的哪個時段，以及搜尋影像實際經由哪個時段傳回。地球收到各張影像的確切時間仍不明。

### 奧德賽號第二個反作用輪故障

**作業紀錄。** 2026 年 11 月 4 日至 6 日，奧德賽號處於安全模式。第二個反作用輪停轉後，只剩兩個能運作，少於控制姿態所需的三個。團隊只得靠推進器控制姿態，起初估計剩餘的聯胺可再用一至兩個月。[NASA 11 月 19 日的說明](https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/)將恢復科學與中繼作業的目標訂在 11 月最後一週。12 月 6 日，推進劑槽壓力下降，顯示燃料所剩無幾。[NASA 於 12 月 8 日報告](https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/)已在 7 日送出結束任務的指令。[負責操作的洛克希德馬丁公司在 12 月 9 日確認](https://news.lockheedmartin.com/2026-12-09-Lockheed-Martin-Celebrates-Record-Breaking-25-Year-Mars-Odyssey-Mission)，奧德賽號已於 7 日停止運作。

**地球收到了什麼？** 好奇號以機械臂上的近拍相機（MAHLI）在 [11 月 7 日拍下晶體](https://science.nasa.gov/blog/curiosity-blog-sols-5063-5069-rocks-and-chips/)，[影像紀錄](https://mars.nasa.gov/rss/api/?feed=raw_images&category=msl&feedtype=json&id=5067MH0009180001804584C00_DXXX)所列接收日期為 11 月 8 日。可見故障調查期間仍有新觀測傳回地球。報告未指明哪輛火星車最先錯過奧德賽號的原定時段，也未列出替補安排。無法從預定恢復日或實際停機日推算首次錯過中繼的時間。這張影像也可能經既有的中繼時段傳回，實際路徑仍不明。

### 毅力號的中繼無線電

**作業紀錄。** 2026 年 10 月 30 日，毅力號的主用超高頻（UHF）無線電設備停止向車載電腦回報狀態。備用設備的發射功率只有預期的一半左右。工程人員暫停例行使用這兩部設備，將速率較低、直通地球的 X 頻段連線留給診斷資料。科學作業與拍攝一度暫停，團隊希望能在 11 月底前恢復科學作業。[NASA 11 月 19 日報告](https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/)

團隊開始有限度地使用備用設備，於 **12 月 1 日**恢復科學作業。NASA 估計備用設備以半功率運作時，能傳送平常資料量的 70–80%。**12 月 3 日**以主用設備和 MRO 完成全程中繼測試後，團隊開始有限度地使用主用設備，到 **12 月 9 日**才恢復正常使用。[NASA 12 月 8 日報告](https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/) · [NASA 12 月 11 日報告](https://science.nasa.gov/blogs/mars/2026/12/11/nasas-perseverance-returns-to-normal-radio-operations/)

**地球收到了什麼？** NASA 12 月 11 日的報告刊出[左後方避障相機在 12 月 9 日拍攝的影像](https://mars.nasa.gov/mars2020/multimedia/raw-images/RLF_2063_0850083706_722ECM_N0930254RHAZ02420_01_295J)，可推知地球最晚在公布時已收到影像。[第 2063 火星日的影像紀錄](https://mars.nasa.gov/rss/api/?feed=raw_images&category=mars2020,ingenuity&feedtype=json&id=RLF_2063_0850083706_722ECM_N0930254RHAZ02420_01_295J)將拍攝時間列為 12 月 9 日 10:47:32 UTC，`date_received` 欄位則為同日 12:54:02 UTC。兩輛火星車的影像目錄都無法單憑此欄位確認地面天線實際收訊的精確時刻。這張影像的科學用途、傳送所用的無線電設備與路徑都尚未查明。毅力號切換無線電設備及與 MRO 測試，無法證明這張影像曾錯過某具軌道器的原定時段，或由另一具軌道器代傳。

## 合作夥伴何時能接手？

**平常由哪幾具軌道器中繼？** [好奇號團隊於 2018 年 9 月 4 日說明](https://science.nasa.gov/blog/sols-2159-2162-lots-of-bits/)，平常由 MRO 和奧德賽號提供中繼。為了準備迎接洞察號抵達，團隊也利用 MAVEN 和 TGO 的額外時段傳回積壓的影像。這份紀錄能確認兩具軌道器都負責例行中繼，卻沒有證據顯示團隊因原定時段落空而被迫改道。

**誰出資？** [NASA 於 2026 年 9 月 1 日公布與藍色起源（Blue Origin）的合約](https://www.nasa.gov/news-release/nasa-selects-blue-origin-as-mars-telecommunications-network-provider/)，金額上限約 7 億美元，要求最遲於 2028 年 12 月 31 日交付軌道器。NASA 太空通訊與導航計畫管理這套網路，目標是最遲於 2030 年在火星啟用。[美國政府合約 80GSFC26C0032](https://api.usaspending.gov/api/v2/awards/CONT_AWD_80GSFC26C0032_8000_-NONE-_-NONE-/) 於 8 月 31 日簽訂，10 月 26 日更新紀錄，涵蓋設計、開發、整合、發射與入軌後持續提供通訊服務。目前的履約期間自 2026 年 9 月 1 日至 2030 年 12 月 31 日（`end_date`）。紀錄另列可能的截止日為 2035 年 12 月 31 日（`potential_end_date`）。單憑這個欄位，無法確認是否已承諾提供服務至 2035 年。即使已指定由藍色起源營運，並訂有啟用目標，仍須查明實際啟用日期、時段分配權、各類資料的優先順序，以及後續任務能取得哪些服務。

**誰分配時段？** 火星中繼網路辦公室統籌現有網路。服務協議列出預定服務及頻率。即使有合作夥伴，使用中繼服務的任務團隊仍須負擔相容性測試費用。每一組新搭配的太空船通常都要測試選定的雙向無線電模式，以及經過雙方地面系統的完整傳輸路徑。這項規定無法說明營運費用如何分攤。[JPL 2026 年 4 月 27 日手冊第 2.1、4.1、4.4 節](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)

[NASA 於 2025 年 7 月 1 日發布的參與指南第 3.4、6.6 節](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Participation%20Guide%20-%20v1%20%28release%201%20Jul%202025%29%20%281%29.pdf)指出，每組無線電測試通常約需一個工作週，準備和排除故障另計。團隊通常在測試介面後演練作業流程。後繼團隊或許能沿用規格和經驗，換了太空船仍須查驗相容性，並取得提供時段的承諾。

1. [NASA 火星中繼作業服務（2026 年 8 月 28 日）](https://ammos.nasa.gov/maros/)預測火星車與軌道器相互可見的時段，以及期間可交換的資料量。
2. 火星車團隊提出時段申請，排程衝突由短期規劃作業協調解決。中繼作業系統支援使用者提出申請，也支援軌道器團隊後續承諾提供時段。自 2025 年起，TGO 團隊受理變更申請或臨時新增緊急中繼時段的申請，最晚可到原定最後一次上行傳輸的時刻。緊急中繼仍須避開禁止中繼的時段。[手冊第 3.4.7 節第 3-85 頁、第 4.1–4.5 節與圖 4-1](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)
3. 團隊上傳指令，再沿途逐站核對實際傳輸情形。即使經由 TGO 和 ESA 天線傳送，NASA 火星車的資料仍可能交由 NASA 深空網路（DSN）處理與分送。[傳輸進度追蹤](https://ammos.nasa.gov/maros/) · [手冊第 2.1 節與圖 3-31](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)

無線電設備是否相容，取決於傳輸方向與模式。2016 年 11 月 22 日，TGO 成功以固定速率接收好奇號與機會號的資料。[ESA 於 2017 年 2 月 3 日報告](https://blogs.esa.int/rocketscience/2017/02/03/update-on-tgo-data-relay/)，當時仍待測試自動調整傳輸速率的功能，以及從軌道器傳送檔案給火星車的功能。

[ESA 於 2015 年 3 月 3 日說明與好奇號的例行季度測試](https://blogs.esa.int/mex/2015/03/03/esas-mars-express-transmits-commands-to-nasa-rover/)。雙方已備妥指令，預定由火星快車號傳給火星車並記錄回覆。這能證明雙方合作進行工程測試。計畫中未指出地球收到哪一筆科學資料。

### 鳳凰號如何改用另一具軌道器？

團隊在 [JPL 於 2008 年 6 月 5 日舉辦的電話記者會](https://www.jpl.nasa.gov/audio/nasa-phoenix-media-telecon-june-5/)說明，調查 MRO 的無線電故障時，大部分鳳凰號指令與遙測資料改經奧德賽號傳送。6 月 4 日奧德賽號也進入安全模式，鳳凰號沒收到第 10 火星日的指令。MRO 隨後從鳳凰號傳回約 22 Mbit 資料，並向鳳凰號發送調整中繼計畫的指令。團隊也確認鳳凰號經由 MRO 收到第 11 火星日的計畫。兩具軌道器都屬於 NASA 同一計畫。單看回傳量，無法辨認哪筆是新取得的科學資料、何時量測，以及地球何時接收完畢。

[JPL 於 2010 年 8 月發布的報告第 4.2.2.3、5.3 節](https://descanso.jpl.nasa.gov/DPSummary/PhxArticle_--RC101013DocX_COMPRESSED_AcronFixBU.pdf)記載，團隊原本就安排兩具軌道器支援，**157 個火星日共支援 860 次中繼**，平均每個火星日約 5.5 次。短期任務也能密集使用中繼。報告沒有逐一清點落空的預約。[NASA 2025 年參與指南第 6.5 節](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Participation%20Guide%20-%20v1%20%28release%201%20Jul%202025%29%20%281%29.pdf)指出，團隊極少申請緊急支援。火星車本來就分散預約多具軌道器，臨時加排也常來不及用。既有時段或許足以接手，不必另提申請。中繼次數和緊急申請的多寡，都無法用來推算五年間有多少任務錯過預約，又有多少能靠夥伴代傳科學資料。

### 為什麼要直接把資料傳回地球？

奧德賽號在 2005 年 4 月 2 日進入安全模式，到 7 日已恢復例行 UHF 服務。這段期間，精神號與機會號透過 X 頻段直接回傳資料。若改由火星全球探勘者號（Mars Global Surveyor）中繼，團隊得重編指令序列，還得承受每 16 秒就中斷 1 秒的問題。[JPL 2005 年 10 月報告第 7.5.1 節](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf)

錯過中繼也可能是地球端出了問題。據 [JPL 第 7.5.2 節](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf)記載，2005 年 9 月 14 日 DSN 光纖通訊中斷，兩輛火星車各有一次經奧德賽號回傳的資料未能送達。奧德賽號在傳送後已刪除檔案，若要補傳，就得占用火星車下次傳送新資料的機會。[2016 年 9 月 2 日](https://science.nasa.gov/blog/sols-1450-1453-communication-challenges/)，好奇號團隊也報告因 DSN 故障而錯過一次奧德賽號中繼。由於沒收到作業區影像，團隊只得暫緩移動機械臂。

### 哪筆觀測經由合作夥伴傳回地球？

**實際傳輸。** 歐洲中部時間 2012 年 10 月 6 日清晨，好奇號向火星快車號傳送了 15 分鐘的資料。幾小時後，軌道器開始透過 ESA 位於澳洲新諾西亞（New Norcia）的 35 公尺天線把資料傳回地球，ESA 隨即將資料提供給 JPL。11 月 26 日公布的 [ESA 作業報告](https://www.esa.int/articles/about-us/directorates/operations/esa-ground-stations/fostering-curiosity-mars-express-relays-rocky-images)與 [NASA 的 Rocknest 3 影像說明](https://science.nasa.gov/photojournal/mars-rock-rocknest-3-imaged-by-curiositys-chemcam/)都提到兩張影像。好奇號以化學相機（ChemCam）量測岩石上的五個位置，並用該儀器的遠距顯微成像儀（RMI）在量測前後各拍一張。這次事先排定的示範證實合作夥伴成功傳回資料。這些紀錄無法證明原定中繼落空，導致團隊必須改派。

**兩種拍攝日期。** NASA 和 [ESA 10 月 5 日的計畫](https://blogs.esa.int/mex/2012/10/05/mars-express-to-relay-first-science-data-from-mars-curiosity/)都寫 10 月 3 日，與中繼日相隔三個日曆日。ESA 的作業報告和 [11 月 26 日的任務紀錄](https://blogs.esa.int/mex/2012/11/26/fostering-curiosity-mars-express-relays-first-science-data/)都寫 10 月 4 日，相隔兩個日曆日。兩種說法指的都是同一對影像。下文核對典藏紀錄的時間戳記，可確認這兩筆紀錄的拍攝日期。

## 哪些時期有火星地表任務在運作？

| 五年期間 | 火星地表活動紀錄 |
|---|---|
| 2002–06 年 | [精神號與機會號在 2005 年 4 月直接傳回資料。](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf) |
| 2007–11 年 | [鳳凰號於 2008 年 5 月 25 日著陸，四天內就開始傳回氣象報告。](https://science.nasa.gov/mission/mars-phoenix/) |
| 2012–16 年 | [好奇號在 2012 年 10 月拍攝 Rocknest 3。](https://science.nasa.gov/photojournal/mars-rock-rocknest-3-imaged-by-curiositys-chemcam/) |
| 2017–21 年 | [地球在 2018 年 6 月 10 日收到機會號的最後一次訊號。](https://science.nasa.gov/mission/mer-opportunity/) |
| 2022–26 年 | 毅力號在 [2026 年 12 月 1 日恢復科學作業](https://science.nasa.gov/blogs/mars/2026/12/08/nasas-2001-mars-odyssey-ceases-operations-perseverance-returns-to-science/)，[12 月 9 日恢復正常使用主用無線電設備](https://science.nasa.gov/blogs/mars/2026/12/11/nasas-perseverance-returns-to-normal-radio-operations/)。 |

截至 2026 年 12 月 12 日，前四個期間已結束，第五個仍在進行。每個期間只要有一筆紀錄，就能證明期間內曾有任務在運作。長期任務與 NASA 多次經費決策使各期間彼此相關。例如 NASA 在 [2014 年（第 4、12、17 頁）](https://assets.science.nasa.gov/content/dam/science/psd/resources/senior-review/PMSR14_NASA_Response_Tagged.pdf)審查機會號與好奇號的任務延長案，[2019 年](https://assets.science.nasa.gov/content/dam/science/psd/resources/senior-review/PMSR19_NASA_Response_Tagged.pdf)又一併審查好奇號與提供中繼服務的軌道器。要估計中繼落空及觀測資料送達的頻率，還得用一致的方式追蹤所有使用者，包括沒有備援的任務。應記錄各次預約、落空原因、停滯或失敗的嘗試及地球接收情形。

## 驗證

### 從拍攝到地球接收的時間

**我們對典藏紀錄的比對。** [Blaney 等人（2014）表 1](https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/750da573-8cb9-4249-8d5b-4440096ebf98/content#page=3)指出，第 57 火星日在 Rocknest 3 量測五個位置的序列是 `ccam01057`。我們依照 `SEQUENCE_ID` 和儀器代碼 `CHEMCAM_RMI`，從[第 57 火星日的典藏目錄](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/data/sol00057/)比對出下列兩筆影像。確認由火星快車號中繼的依據來自操作團隊的報告。單靠資料產品編號和時間戳記無法判斷由哪具軌道器、在哪次飛越時傳回。

依[美國行星資料系統 2020 年 7 月資料字典](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/document/pdsdd.ful)，`START_TIME` 是觀測開始時間，`EARTH_RECEIVED_STOP_TIME` 是地球接收遙測資料的結束時間，兩者都用 UTC 表示。後者減去前者，得到下列經過時間。

| 影像標籤 | 2012 年 10 月 3 日開始拍攝 | 2012 年 10 月 6 日接收完畢 | 經過時間 |
|---|---|---|---|
| [第一張，CR0_402549448](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/data/sol00057/cr0_402549448edr_f0043474ccam01057m1.lbl) | 15:20:26.424 | 00:59:46.604 | 57.66 小時 |
| [第二張，CR0_402549984](https://pds-geosciences.wustl.edu/msl/msl-m-chemcam-libs-2-edr-v1/mslccm_0xxx/data/sol00057/cr0_402549984edr_f0043474ccam01057m1.lbl) | 15:29:22.367 | 01:00:23.470 | 57.52 小時 |

兩張影像的拍攝日期都是 **10 月 3 日**。經過時間包括等候軌道器飛越、火星車傳送資料、等待地球追蹤站接手及軌道器下傳資料，也已計入[隨距離而變、約為 4–22 分鐘的單程光行時間](https://www.nasa.gov/podcasts/on-a-mission/how-to-drive-a-mars-rover-s4e8/)。接收完畢後，地面團隊才進一步處理資料供研究使用，並在日後發布成果。[手冊第 4.2 節](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)

### 直接通訊能傳回多少資料？

依 [JPL 第 7.5.1 節記載的 2005 年 4 月計畫](https://descanso.jpl.nasa.gov/DPSummary/MER_article_cmp20051028.pdf)，使用 34 公尺天線的地面站，90 分鐘約可傳回 12.7 Mbit。為關鍵工程資料預留約 7 Mbit 後，科學資料與其他傳輸開銷最多可用 **12.7 − 7 ≈ 5.7 Mbit**。**假設一筆觀測占 5 Mbit**，只剩 **5.7 − 5 ≈ 0.7 Mbit** 可供其他開銷使用。瓶頸在於單次通聯可傳回的位元數。平常透過 UHF 回傳的科學資料就有數十 Mbit。直接通訊有助維持火星車運作，但大部分科學資料可能仍得等待。這也無法證明合作夥伴曾代傳資料。

### TGO 承擔多少傳輸量？

[NASA 在 2026 年 12 月 10 日更新的中繼資料表](https://science.nasa.gov/mars/mars-relay-network/)列出同年 2 月至 5 月的日均資料量。奧德賽號為 107.3 Mb/day，MRO 為 850.6，MAVEN 為 0，TGO 為 2,228.1。火星快車號列為備用，未列資料量。已公布的日均資料量合計為 3,186.0 Mb/day，TGO 占 **2,228.1 ÷ 3,186.0 ≈ 69.9%**。

這些數字合併計算科學與工程資料，統計期間也早於奧德賽號反作用輪故障。單靠實際傳輸量無法推得最大容量、下次飛越時的剩餘頻寬，或成功補傳觀測資料的機率。從[毅力號暫停科學作業的經過](https://science.nasa.gov/blogs/mars/2026/11/19/nasas-perseverance-odyssey-teams-investigate-technical-issues/)可知，操作團隊可能優先傳送診斷資料，因為得先確認哪些設備能安全使用，才能再安排科學作業。

## 影響

**若持續有火星車在運作。** 長期採購服務的單位可以把測試成本分攤到多次中繼，並預留備援時段，以免重演好奇號因缺少作業區影像而延誤機械臂操作的情形。[NASA 2019 年的審查決定](https://assets.science.nasa.gov/content/dam/science/psd/resources/senior-review/PMSR19_NASA_Response_Tagged.pdf)要求 MRO 在預算範圍內優先支援中繼。若預算縮減，測試規模可能受限，[軌道器本身的科學觀測](https://assets.science.nasa.gov/content/dam/science/psd/mars/files/mars-relay-network/MRN%20Handbook_v4_final_URS_cleared.pdf)也可能需要同一時段。若操作團隊不讓火星車優先使用，即使無線電設備相容，火星車還是得等下一次機會。
