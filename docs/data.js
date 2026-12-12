"use strict";

const city = "https://www.city.inuyama.aichi.jp";
const aichi = "https://www.pref.aichi.jp";
const cityPdf = city + "/_res/projects/default_project/_page_/";

const sources = {
  estimateNov: ["人口・世帯", "あいちの人口 2026年11月1日（PDF）", "愛知県", aichi + "/uploaded/attachment/637982.pdf#page=3", "第1表。国勢調査を基にした犬山市の推計人口、世帯数、前月からの増減"],
  surveyMethod: ["総合", "2026年市民アンケートの調査方法（PDF）", "犬山市", cityPdf + "001/013/191/1.pdf", "18歳以上の市民3,000人を無作為抽出。回収1,658票、回収率55.3％"],
  stayIntent: ["総合", "市民アンケート 問8・定住意向（PDF）", "犬山市", cityPdf + "001/013/191/1-1.pdf#page=17", "2026年速報。これからも犬山市に住み続けたいか"],
  stayFactors: ["総合", "市民アンケート 問8×問9・住み続けたい理由（PDF）", "犬山市", cityPdf + "001/013/191/1-1.pdf#page=20", "2026年速報。定住意向別のクロス集計"],
  leaveFactors: ["総合", "市民アンケート 問10・市外に移りたい理由（PDF）", "犬山市", cityPdf + "001/013/191/1-1.pdf#page=24", "2026年速報。問8で他の市町村へ移りたいと答えた128人が対象"],
  migrationReasons: ["人口・世帯", "転入・転出者アンケート（PDF）", "犬山市", cityPdf + "001/009/687/006_sankoushiryou.pdf#page=29", "2020年の転入・転出の理由。就職・転職・転勤、結婚、住宅の都合など"],
  commutingTrend: ["交通・住宅", "国勢調査 第3表・市町村間の流出入（PDF）", "愛知県", aichi + "/uploaded/attachment/459439.pdf#page=30", "犬山市の男女別の通勤・通学による流出入。2015年と2020年"],
  childcareSurvey: ["子育て・福祉", "子ども・子育て支援事業に関するアンケート（PDF）", "犬山市", cityPdf + "001/004/968/r5_2_1.pdf#page=7", "2023年調査。就学前の子どもを預けられる親族・知人等の有無、母親の就労状況"],
  census: ["人口・世帯", "令和7年国勢調査 人口等基本集計", "愛知県", aichi + "/soshiki/toukei/kokucho2025.html", "2025年10月1日・人口と世帯の確定値"],
  censusTable: ["人口・世帯", "国勢調査 第2表 市区町村別人口・世帯数（PDF）", "愛知県", aichi + "/uploaded/attachment/635261.pdf#page=32", "2020年・2025年の比較。町村は次ページ"],
  censusAge: ["人口・世帯", "国勢調査 第4表 年齢3区分別人口（PDF）", "愛知県", aichi + "/uploaded/attachment/635261.pdf#page=40", "2025年・不詳補完値"],
  youthCensus2015: ["人口・世帯", "2015年国勢調査 第4表 年齢5歳階級・男女別人口（PDF）", "愛知県", aichi + "/uploaded/attachment/418113.pdf#page=39", "2015年10月1日。犬山市の年齢5歳階級別人口"],
  youthCensus2020: ["人口・世帯", "2020年国勢調査 第4表 年齢5歳階級・男女別人口（PDF）", "愛知県", aichi + "/uploaded/attachment/402564.pdf#page=39", "2020年10月1日。犬山市・江南市・小牧市の年齢5歳階級別人口"],
  youthCensus2025: ["人口・世帯", "2025年国勢調査 第4表 年齢5歳階級・男女別人口（PDF）", "愛知県", aichi + "/uploaded/attachment/635261.pdf#page=39", "2025年10月1日。犬山市・江南市・小牧市の年齢5歳階級別人口"],
  migrationByAge: ["人口・世帯", "住民基本台帳人口移動報告 参考表", "総務省統計局", "https://www.stat.go.jp/data/idou/sankouhyo.htm", "年齢10歳階級・男女・転入元と転出先の市区町村別結果"],
  history: ["人口・世帯", "第6次犬山市総合計画 序論（PDF）", "犬山市", cityPdf + "001/009/477/00_01_hyoushitojyoron.pdf#page=11", "1980〜2020年の国勢調査人口とまちづくりの主要課題"],
  movement: ["人口・世帯", "愛知県人口動向調査 年報一覧", "愛知県", aichi + "/site/aichitoukei/tokushu.html", "各年報の第2表・第3表。出生、死亡、転入、転出、その他増減"],
  movementLatest: ["人口・世帯", "2025年 人口動向調査結果", "愛知県", aichi + "/soshiki/toukei/0000077337.html", "2024年10月～2025年9月の人口動態。第3表は統計表・続き"],
  strategy: ["人口・世帯", "いいね！いぬやま総合戦略2025–2030（PDF）", "犬山市", cityPdf + "001/011/692/sogosennryaku20252030.pdf#page=8", "人口ビジョン・基本推計・目標シナリオ。市の地域課題は前ページ"],
  districts: ["人口・世帯", "2026年10月31日 地区別人口・世帯", "犬山市", city + "/shisei/toukei/1001279.html", "住民基本台帳。市内5地区の人口"],
  gifu: ["人口・世帯", "令和7年国勢調査 人口等基本集計", "岐阜県", "https://www.pref.gifu.lg.jp/page/10234.html", "2025年10月1日・近隣4市町の確定値"],
  censusNational: ["人口・世帯", "2025年国勢調査 市町村別人口 表1-1-1", "総務省統計局（e-Stat）", "https://www.e-stat.go.jp/dbview?sid=0004065881", "都道府県をまたぐ2025年確定値の確認"],
  gifu2020: ["人口・世帯", "2020年国勢調査 岐阜県の人口（PDF）", "岐阜県", "https://www.pref.gifu.lg.jp/uploaded/attachment/347383.pdf#page=56", "岐阜県内の2020年確定値"],
  cityPlanning: ["人口・世帯", "犬山市都市計画マスタープラン 社会的条件（PDF）", "犬山市", cityPdf + "001/001/201/midori.pdf#page=15", "2020年国勢調査人口・世帯数と人口の推移"],
  smallAreas: ["人口・世帯", "令和7年国勢調査 愛知県・小地域集計", "総務省統計局（e-Stat）", "https://www.e-stat.go.jp/stat-search/files?cycle=0&layout=datalist&page=1&tclass1=000001230926&tclass2=000001250569&tclass3=000001250592&tclass4val=0&toukei=00200521&tstat=000001230925", "町丁・字等を単位とする年齢・世帯・住宅の公表表"],
  stats: ["総合", "犬山市の統計（令和7年度刊）", "犬山市", city + "/shisei/toukei/1001280.html", "人口、教育、福祉、環境、駅別乗降、観光、災害、財政など13分野。Excel"],
  openData: ["総合", "犬山市の統計 オープンデータ", "犬山市", city + "/shisei/toukei/1004741/1004701.html", "分野別の公開データ"],
  dxPlan: ["デジタル化・DX", "犬山市DX推進指針・成果報告", "犬山市", city + "/shisei/keikaku/1011969/1012054.html", "2025〜2029年度の6施策と2025年度の業務成果報告"],
  dxSurvey: ["デジタル化・DX", "2025年度DX推進業務成果報告 市民アンケート（PDF）", "犬山市", cityPdf + "001/012/054/r7seika.pdf.pdf#page=45", "電子申請の認知と利用経験。調査概要はPDF43ページ、問い合わせ手段は51ページ"],
  dxApplication: ["デジタル化・DX", "オンライン申請（otetsuzuki）", "犬山市", city + "/online/zunshi/index.html", "利用できる手続きの検索方法と本人確認等の条件"],
  dxCertificates: ["デジタル化・DX", "証明書のコンビニ交付", "犬山市", city + "/kurashi/koseki/1000025/1007125.html", "利用資格、取得できる証明書と手数料"],
  dxOpenData: ["デジタル化・DX", "施設・交通などのオープンデータ", "犬山市", city + "/shisei/toukei/1004741/1004746.html", "避難所、AED、子育て施設、コミュニティバスなどの公開データと改正日"],
  dxBusiness: ["デジタル化・DX", "市内中小企業へのDX推進支援", "犬山市", city + "/jigyo/kougyou/1012432.html", "STATION Ai入居企業などによるセミナー、ソフトウェアやクラウド導入の支援"],
  dxBusinessGrant: ["デジタル化・DX", "事業継続支援補助金", "犬山市", city + "/jigyo/kougyou/1007848.html", "補助の対象や受付状況。2026年度の相談受付は予算上限に達し終了"],
  plan: ["総合", "第6次犬山市総合計画", "犬山市", city + "/shisei/keikaku/1005910/1008074/1009687/index.html", "2023年3月策定。基本構想・基本計画・土地利用"],
  survey: ["総合", "総合計画改訂に向けた市民アンケート速報（PDF）", "犬山市", cityPdf + "001/013/191/1-1.pdf#page=5", "2026年公表。指標32・35に買い物と公共交通の比較。調査概要は3ページ"],
  kpi: ["総合", "第6次総合計画 指標一覧（PDF）", "犬山市", cityPdf + "001/012/095/r7_shiryo1.pdf#page=2", "2024年度実績等と2026年目標。観光の指標はNo.27〜29"],
  draft: ["総合", "第6次総合計画 後期基本計画素案（PDF）", "犬山市", cityPdf + "001/013/191/3-3.pdf#page=19", "審議会資料。観光の課題・最新指標など"],
  finance: ["財政・公共施設", "財政状況資料集", "犬山市", city + "/shisei/1001281/1005028/1001287.html", "普通会計・全国共通様式の年度別Excel"],
  audit: ["財政・公共施設", "2025年度決算審査意見の要旨（PDF）", "犬山市", cityPdf + "001/013/096/2026.11.pdf#page=4", "2025年度の実質収支・経常収支比率と監査委員の見解"],
  financeBook: ["財政・公共施設", "犬山市の財政・予算と決算の冊子", "犬山市", city + "/shisei/1001281/1005015.html", "直近の決算と予算を年度別に掲載"],
  financeHistory: ["財政・公共施設", "令和7年9月定例会会議録（PDF）", "犬山市議会", cityPdf + "001/000/468/r070912.pdf#page=44", "2021〜2024年度の経常収支比率"],
  financePeer: ["財政・公共施設", "2024年度 市町村別決算・財政運営指標（PDF）", "愛知県", aichi + "/uploaded/attachment/585168.pdf#page=24", "愛知県内の普通会計指標を同一年度で比較"],
  localAllocation2022: ["財政・公共施設", "2022年度決算審査意見書（PDF）", "犬山市", cityPdf + "001/001/292/r5ikensho.pdf#page=52", "2021〜2022年度の地方交付税収入額"],
  localAllocation2024: ["財政・公共施設", "2024年度決算審査意見書（PDF）", "犬山市", cityPdf + "001/001/292/r6ikensho.pdf#page=52", "2023〜2024年度の地方交付税収入額"],
  localAllocation2025: ["財政・公共施設", "2025年度決算審査意見書（PDF）", "犬山市", cityPdf + "001/001/292/01_hpup.pdf#page=45", "2025年度の地方交付税収入額と一般会計歳入の構成比"],
  localAllocationDetails: ["財政・公共施設", "2025年度一般会計決算書（PDF）", "犬山市", cityPdf + "001/008/085/r7_kessan_ippan.pdf#page=73", "2025年度の普通交付税と特別交付税の内訳"],
  ordinaryAllocation2026: ["財政・公共施設", "2026年度普通交付税決定額（PDF）", "愛知県", aichi + "/uploaded/attachment/624915.pdf", "2026年7月公表。市町村別の普通交付税決定額"],
  localAllocationLaw: ["財政・公共施設", "地方交付税法", "e-Gov法令検索", "https://laws.e-gov.go.jp/law/325AC0000000211", "第3条の使途、第10条の普通交付税、第15条の特別交付税"],
  facilities: ["財政・公共施設", "2026年3月改訂 公共施設等総合管理計画（PDF）", "犬山市", cityPdf + "001/003/949/sougoukanrikeikaku_202603.pdf#page=43", "計画対象の延床面積・費用、翌ページに更新費の試算"],
  tourism: ["観光・産業・農業", "観光レクリエーション利用者統計", "愛知県", aichi + "/soshiki/kanko/recreation.html", "各暦年の参考資料・利用者数月別表"],
  tourismLatest: ["観光・産業・農業", "2025年 観光レクリエーション利用者統計 参考資料（PDF）", "愛知県", aichi + "/uploaded/attachment/633404.pdf#page=8", "施設別の暦年集計。犬山城の行"],
  tourismPlan: ["観光・産業・農業", "犬山市観光戦略", "犬山市", city + "/shisei/keikaku/1005929/1008650.html", "日帰り中心の構造、市民生活への影響、観光の恩恵の地域偏在"],
  economy: ["観光・産業・農業", "愛知県市町村民経済計算", "愛知県", aichi + "/soshiki/toukei/shichosonminkeizai-1.html", "年度別の市町村内総生産・市町村民所得"],
  economyTable: ["観光・産業・農業", "2023年度 市町村民経済計算 概要（PDF）", "愛知県", aichi + "/uploaded/attachment/605414.pdf#page=14", "市町村別の名目総生産・市町村民所得"],
  business: ["観光・産業・農業", "2021年経済センサス 活動調査（PDF）", "愛知県", aichi + "/uploaded/attachment/473269.pdf#page=21", "市町村別事業所数。従業者数はPDFの23ページ"],
  manufacturingSurvey2023: ["観光・産業・農業", "2023年経済構造実態調査 地域別統計表（e-Stat）", "総務省・経済産業省", "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040194121", "製造業事業所調査・市区町村別の原表。出荷額は2022年実績"],
  manufacturingSurvey2024: ["観光・産業・農業", "2024年経済構造実態調査 地域別統計表（e-Stat）", "総務省・経済産業省", "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040312314", "製造業事業所調査・市区町村別の原表。出荷額は2023年実績"],
  manufacturing2022: ["観光・産業・農業", "2022年実績の掲載表 愛知県内各市の工業（PDF）", "東海市", "https://www.city.tokai.aichi.jp/_res/projects/default_project/_page_/001/004/124/r6_05.pdf#page=2", "東海市の統計・表47。犬山市の行を参照"],
  manufacturing2023: ["観光・産業・農業", "2023年実績の掲載表 愛知県内各市の工業（PDF）", "東海市", "https://www.city.tokai.aichi.jp/_res/projects/default_project/_page_/001/004/124/r7_05.pdf#page=2", "東海市の統計・表47。犬山市の行を参照"],
  industryPlan: ["観光・産業・農業", "令和8年度施政方針", "犬山市", city + "/shisei/1009253/1009677/1012690.html", "中小企業の人手不足、DX、人材確保と定着"],
  employmentStrategy: ["観光・産業・農業", "総合戦略 犬山市の就業構造（PDF）", "犬山市", cityPdf + "001/011/692/sogosennryaku20252030.pdf#page=7", "2020年国勢調査を用いた男女別就業構造、近隣への人口移動"],
  employmentAgreement: ["観光・産業・農業", "2026年度 犬山市雇用対策協定に基づく事業計画（PDF）", "犬山市・愛知労働局", cityPdf + "001/007/491/r80729_keikaku.pdf", "求人・事業所情報の提供、就職相談、研修支援"],
  muratecInuyama: ["観光・産業・農業", "拠点紹介 犬山事業所", "村田機械", "https://recruit.muratec.jp/career/company/workplace/", "犬山事業所の事業分野と機能"],
  amrcTraining: ["観光・産業・農業", "AMRC Training Centreの事業評価（英語）", "シェフィールド大学 AMRC Training Centre", "https://amrctraining.co.uk/economic-impact-summary", "2018/19〜2022/23年度の訓練実績と訓練生を採用した企業数"],
  farm: ["観光・産業・農業", "2025年農林業センサス 確定値（PDF）", "愛知県", aichi + "/uploaded/attachment/625607.pdf#page=33", "表1 経営体数。PDF37ページに経営耕地、57ページに基幹的農業従事者"],
  farm2020: ["観光・産業・農業", "2020年農林業センサス 愛知県の結果", "愛知県", aichi + "/soshiki/toukei/nourincensus2020kakuteiti.html", "県が掲載する確定値。統計表（Excel）に市区町村別の農業経営体数"],
  farmPlan: ["観光・産業・農業", "農業経営基盤強化の地域計画", "犬山市", city + "/jigyo/nouti/1011351.html", "担い手の減少、遊休農地、6地区の計画と目標地図"],
  housing: ["交通・住宅", "2026年3月 犬山市空家等対策計画（PDF）", "犬山市", cityPdf + "001/002/811/keikaku.pdf#page=14", "住宅・土地統計調査に基づく空き家数・率"],
  commuting: ["交通・住宅", "2020年国勢調査 市町村別の通勤・通学先（PDF）", "愛知県", aichi + "/uploaded/attachment/459439.pdf#page=11", "常住する市区町村を基準とした通勤・通学先の内訳"],
  commutingFlows: ["交通・住宅", "第6次総合計画 犬山と近隣市町の通勤・通学（PDF）", "犬山市", cityPdf + "001/009/477/00_01_hyoushitojyoron.pdf#page=26", "図1-19。2020年の犬山から名古屋、小牧などへの移動"],
  komakiCommuting: ["交通・住宅", "小牧市 総合戦略策定に関する調査報告 昼間人口（PDF）", "小牧市", "https://www.city.komaki.aichi.jp/material/files/group/1/R61126_shidai_siryo_hokoku.pdf#page=25", "2020年国勢調査に基づく小牧市への流入元と人数"],
  railAccess: ["交通・住宅", "犬山市への鉄道アクセス", "犬山市", city + "/sc/access/1005466.html", "名古屋駅から犬山駅への所要時間の目安"],
  konanShuttle: ["交通・住宅", "江南市地域公共交通基礎調査 企業等送迎バスの実態（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/019/448/houkokusyo.pdf#page=133", "2025年11月の江南駅・布袋駅の朝の企業送迎"],
  kuzeShuttle: ["交通・住宅", "京都府久世工業団地の送迎共同委託（PDF）", "国土交通省", "https://www.mlit.go.jp/sogoseisaku/transport/content/001745864.pdf#page=23", "参加企業、運行費の負担、運行実績"],
  kiyamaHousing: ["交通・住宅", "基山町の子育て・若者世帯向け定住促進住宅（PDF）", "基山町（国土交通省掲載）", "https://www.mlit.go.jp/sogoseisaku/kanminrenkei/content/001967854.pdf#page=7", "整備した30戸の入居状況と町外からの転入世帯"],
  toyoakeRide: ["交通・住宅", "チョイソコとよあけの運行事例（PDF）", "国土交通省", "https://www.mlit.go.jp/jutakukentiku/house/content/001979938.pdf#page=29", "地域事業者の協賛、2024年の登録者数と利用目的"],
  housingSupport: ["交通・住宅", "犬山市居住誘導区域定住促進奨励金", "犬山市", city + "/kurashi/sumai/1012739.html", "区域内に住宅を取得する子育て世帯への奨励金。対象と要件"],
  transit: ["交通・住宅", "犬山市地域公共交通計画", "犬山市", city + "/shisei/keikaku/1006600/1010697.html", "地域交通の課題、方針と事業"],
  bus: ["交通・住宅", "わん丸君バス 2025年度の運行実績（PDF）", "犬山市", cityPdf + "001/013/117/shiryou8-1-6.pdf#page=1", "2024・2025年度の乗車人数、運行日数、収支"],
  busReform: ["交通・住宅", "わん丸君バス 2026年12月 路線・ダイヤ改正", "犬山市", city + "/kurashi/bus/1013199.html", "扶桑高雄など7か所の停留所新設"],
  ride: ["交通・住宅", "楽田地区の公共ライドシェア", "犬山市", city + "/kurashi/bus/1013347.html", "つつじヶ丘団地・倉曽団地での予約型の移動支援"],
  children: ["子育て・福祉", "犬山市子ども・子育て支援事業計画（PDF）", "犬山市", cityPdf + "001/001/404/070401kodomoplan.pdf#page=25", "0〜14歳人口の実績と計画策定時の将来推計"],
  care: ["子育て・福祉", "介護保険の運営状況（PDF）", "犬山市", cityPdf + "001/012/224/r7-1siryou4.pdf#page=2", "2020〜2024年度末の要支援・要介護認定者数"],
  elderly: ["子育て・福祉", "高齢者見守り事業の状況（PDF）", "犬山市", cityPdf + "001/013/152/shiryou05.pdf#page=2", "一人暮らし高齢者、市民調査、見守り施策の周知"],
  water8: ["水道・環境・防災", "令和8年度版 水道事業概要（PDF）", "犬山市", cityPdf + "001/000/697/r8jigyougaiyou.pdf#page=21", "2023〜2025年度の配水、有収水量、水道事業の収支"],
  water7: ["水道・環境・防災", "令和7年度版 水道事業概要（PDF）", "犬山市", cityPdf + "001/000/697/r7jigyougaiyou.pdf#page=23", "2022年度を含む配水・有収水量"],
  waterPlan: ["水道・環境・防災", "2026〜2035年度 水道事業経営戦略 概要版（PDF）", "犬山市", cityPdf + "001/000/697/r08_keieisenryaku_gaiyou.pdf#page=1", "管路更新、漏水調査、有収率目標"],
  waterPrice: ["水道・環境・防災", "水道料金の見直し", "犬山市", city + "/kurashi/shinyou/1000688/1013323.html", "2027年の料金改定、需要の減少、物価高と施設老朽化"],
  waste: ["水道・環境・防災", "犬山市一般廃棄物処理基本計画（PDF）", "犬山市", cityPdf + "001/000/649/2025.honpen.pdf#page=41", "図Ⅱ.1-23 事業系ごみ排出量の推移"],
  wasteGoal: ["水道・環境・防災", "一般廃棄物処理基本計画 概要版（PDF）", "犬山市", cityPdf + "001/000/649/2025.gaiyou.pdf#page=2", "事業系ごみの2029年度中間目標・2034年度最終目標"],
  jointWaste: ["水道・環境・防災", "新ごみ処理施設整備事業", "江南市", "https://www.city.konan.lg.jp/1006195/1016474.html", "犬山・江南・大口・扶桑による施設。2028年4月供用予定"],
  hazard: ["防災", "ハザードマップ", "犬山市", city + "/kurashi/1007140/1007145/1005791.html", "南海トラフ地震、河川の氾濫、内水、土砂災害、入鹿池の想定"],
  disasterPlan: ["防災", "犬山市地域防災計画", "犬山市", city + "/shisei/keikaku/1006600/1001255.html", "2026年2月修正。風水害、地震、原子力災害等への対応"],
  disasterResilience: ["防災", "犬山市国土強靱化地域計画（PDF）", "犬山市", cityPdf + "001/007/181/r7keikaku.pdf#page=25", "2025年12月改訂。住宅耐震化、自主防災組織の実績・目標"],
  disasterAlertPlan: ["防災", "国土強靱化地域計画 災害情報の伝達（PDF）", "犬山市", cityPdf + "001/007/181/r7keikaku.pdf#page=27", "リスクシナリオ1-5。避難情報の伝達方針とあんしんメールの目標"],
  disasterSeismic: ["防災", "第3次犬山市建築物耐震改修促進計画（PDF）", "犬山市", cityPdf + "001/001/243/r7sokushinkeikaku.pdf", "図2.6。住宅・土地統計調査などを基に市が推計した住宅耐震化率"],
  disasterAlerts: ["防災", "犬山市の災害用情報サービス一覧", "犬山市", city + "/kurashi/1007140/1007143/1007494.html", "あんしんメール、公式LINE、緊急速報メール、対象者向けのあんしん電話など"],
  disasterShelters: ["防災", "市内避難所・避難場所", "犬山市", city + "/shisetsu/hinanjyo/index.html", "指定緊急避難場所・指定避難所の区別と、施設ごとに対応する災害"],
  disasterEvacuation: ["防災", "避難行動要支援者支援制度", "犬山市", city + "/kurashi/kaigo/1005154.html", "制度の対象、同意者名簿、個別避難計画の様式・記入例"],
  disasterOutcomes: ["防災", "障害者基本計画 2024・2025年度の実績（PDF）", "犬山市", cityPdf + "001/004/905/10_20261002_shiryou07.pdf#page=9", "施策番号95。あんしんメール・電話と避難行動要支援者支援制度の登録状況"],
  agreement: ["水道・環境・防災", "各務原市・犬山市・江南市の災害時相互応援協定", "犬山市", city + "/kurashi/1007140/1007149/1008000.html", "2026年7月締結。避難者受け入れ、応急給水など"],
};

// 年齢階級は15〜19歳、20〜24歳、25〜29歳、30〜34歳、35〜39歳の順。
const youthCensus = [
  { year: 2015, men: [2020, 1825, 1864, 1960, 2527], women: [1825, 1571, 1574, 1789, 2388], ref: "youthCensus2015" },
  { year: 2020, men: [1935, 2046, 1825, 1835, 1939], women: [1779, 1816, 1475, 1554, 1868], ref: "youthCensus2020" },
  { year: 2025, men: [1813, 2015, 1794, 1707, 1833], women: [1764, 1654, 1562, 1400, 1588], ref: "youthCensus2025" },
];
const [census2015, census2020, census2025] = youthCensus;
const youthSexes = [["men", "男性"], ["women", "女性"]];
const cohortAges = ["15〜19歳", "20〜24歳", "25〜29歳", "30〜34歳", "35〜39歳"];
const cohortLabels = cohortAges.slice(1).map((age, index) => cohortAges[index] + " → " + age);
const cohortDatasets = [[census2015, census2020], [census2020, census2025]].map(([before, after]) => ({
  id: "youth-cohort-" + after.year, group: "若者の定着", title: "同じ世代の5年後の人口増減（" + before.year + "〜" + after.year + "年）",
  period: before.year + "年・" + after.year + "年の国勢調査",
  unit: "人", kind: "bar", range: [-300, 100], step: 100, column: "年齢の変化",
  labels: cohortLabels, axisLabels: cohortAges.slice(1).map((age) => age.replace("歳", "")),
  series: youthSexes.map(([key, name]) => ({
    name, values: after[key].slice(1).map((later, index) => later - before[key][index]),
  })),
  refs: [before.ref, after.ref],
  note: "横軸は5年後の年齢（歳）。たとえば20〜24は、前回の15〜19歳との差です。人口の差には転入・転出や死亡、調査での把握の差が含まれます。",
  callout: after.year === 2025 ? "20代後半に入る世代は男女とも250人以上減少" : "同じ年齢でも時期によって変化が異なる",
  insight: "同じ出生世代に当たる年齢帯の人口を比較。転職や進学などの理由は、人口の増減からは特定できません。",
  policy: "youth-rentals",
}));

// 2020年20〜24歳、2025年25〜29歳。各年の配列は男性、女性の順。
const youthPeerCohorts = [
  ["犬山市", [census2020.men[1], census2020.women[1]], [census2025.men[2], census2025.women[2]]],
  ["江南市", [2320, 2287], [2179, 2157]],
  ["小牧市", [4600, 4016], [4622, 3764]],
];
const youthDatasets = [
  {
    id: "youth-population", group: "若者の定着", title: "20〜34歳の男女別人口",
    period: "2015・2020・2025年の国勢調査", unit: "人", range: [4000, 6000], step: 500, column: "調査年",
    labels: youthCensus.map(({ year }) => year),
    series: youthSexes.map(([key, name]) => ({
      name, values: youthCensus.map((item) => item[key].slice(1, 4).reduce((sum, count) => sum + count, 0)),
    })),
    refs: youthCensus.map(({ ref }) => ref),
    note: "同じ年齢帯を各年で比較。縦軸は4,000人から表示。2020年・2025年は不詳補完値です。",
    callout: "2025年の男女差は900人",
    insight: "20〜34歳の男性は2015年の5,649人から2025年の5,516人、女性は4,934人から4,616人に減少しました。",
    policy: "youth-rentals",
  },
  ...cohortDatasets,
  {
    id: "youth-peer-cohort", group: "若者の定着", title: "20代後半に入る世代の近隣比較",
    period: "2020年の20〜24歳と2025年の25〜29歳", unit: "％", digits: 1,
    kind: "bar", range: [-16, 4], step: 4, column: "市",
    labels: youthPeerCohorts.map(([name]) => name),
    series: youthSexes.map(([, name], index) => ({
      name, values: youthPeerCohorts.map(([, before, after]) => Number(((after[index] - before[index]) / before[index] * 100).toFixed(1))),
    })),
    refs: ["youthCensus2020", "youthCensus2025"],
    note: "2020年の各性別・年齢帯の人口を分母とした増減率。国勢調査の不詳補完値を用い、小数第1位に丸めています。",
    callout: "犬山市は男性12.3％減、女性14.0％減",
    insight: "江南市は男性6.1％減・女性5.7％減、小牧市は男性0.5％増・女性6.3％減で、犬山市は両市より男女とも減少幅が大きくなっています。",
    policy: "youth-rentals",
  },
];

const datasets = [
  {
    id: "stay-intent", group: "定住意向", title: "これからも犬山市に住み続けたいですか", period: "2026年市民アンケート速報・問8（1,658人）",
    unit: "％", kind: "percentBars", digits: 1, column: "回答",
    labels: ["これからも住み続けたい", "住み続けたいが、他の市町村に移るかもしれない", "市内の他の場所に移りたい", "他の市町村へ移りたい", "無回答"],
    series: [{name: "回答割合", values: [67.9, 20.4, 1.9, 7.7, 2.0]}],
    refs: ["stayIntent", "surveyMethod"], note: "市内在住の18歳以上3,000人を無作為に抽出。回収率55.3％。単一回答で、端数処理により合計は100％からずれます。",
    callout: "住み続けたいが、市外に移るかもしれない人は20.4％",
    insight: "この人たちに市が尋ねたのは、犬山に住み続けたい理由です。転居の可能性がある事情は、仕事や家族の状況、通勤時間などを別に確かめる必要があります。",
    policy: "youth-commuting"
  },
  {
    id: "stay-reasons", group: "定住意向", title: "住み続けたい理由はどう違うか", period: "2026年市民アンケート速報・問8と問9のクロス集計",
    unit: "％", kind: "percentBars", digits: 1, column: "理由",
    labels: ["豊かな自然", "歴史遺産・文化財・観光施設の多さ", "学校や仕事、家族の都合", "まちへの愛着", "公共交通の便利さ"],
    series: [
      {name: "住み続けたい（1,114人）", values: [55.6, 30.5, 20.1, 38.5, 25.9]},
      {name: "住み続けたいが市外転居の可能性あり（326人）", values: [42.3, 34.4, 32.5, 26.4, 26.1]},
    ],
    refs: ["stayFactors", "surveyMethod"], note: "市のクロス集計にある2群と5項目を抜粋。各群の人数を分母とし、1人5つまで回答。各項目は上段が「住み続けたい」、下段が「市外転居の可能性あり」です。",
    callout: "学校・仕事・家族の都合に12.4ポイントの差",
    insight: "市外に移る可能性がある人の32.5％が、学校・仕事・家族の都合を犬山に残りたい理由に挙げました。通勤先や家族の予定が変わるときにも暮らせる条件を探ります。",
    policy: "youth-commuting"
  },
  {
    id: "leave-reasons", group: "定住意向", title: "市外に移りたい人が挙げた理由", period: "2026年市民アンケート速報・問10（128人）",
    unit: "％", kind: "percentBars", digits: 1, column: "理由",
    labels: ["買い物や外食が不便", "電車・バスなどの公共交通が不便", "医療サービスが充実していない", "公共施設が充実していない"],
    series: [{name: "回答割合", values: [71.1, 58.6, 33.6, 24.2]}],
    refs: ["leaveFactors", "stayIntent", "surveyMethod"], note: "問8で「他の市町村へ移りたい」を選んだ128人が対象。5つまで選べる設問から上位4項目を掲載。実際に転出した人の理由は、別の調査で確認します。",
    callout: "128人のうち91人が買い物・外食の不便さを指摘",
    insight: "公共交通は75人、医療は43人が挙げました。複数回答のため同じ人が両方を選ぶこともあります。買い物や通院を終えて帰れる便があるか、地区別に調べる手がかりになります。",
    policy: "budget"
  },
  {
    id: "population", group: "人口・世帯", title: "犬山市の人口推移", period: "1980〜2025年・国勢調査",
    unit: "人", axisUnit: "万人", factor: 10000, range: [60000, 80000], step: 5000, column: "調査年",
    labels: [1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025],
    series: [{name: "総人口", values: [64614, 68723, 69801, 71342, 72583, 74294, 75198, 74308, 73090, 69953]}],
    refs: ["history", "censusTable"], note: "各年10月1日現在の国勢調査人口。縦軸は6万人から表示。住民基本台帳人口は「地区別人口」に掲載しています。",
    callout: "5年間で3,137人減", insight: "2010年の75,198人から減少が続き、2025年は7万人を下回りました。同時期の世帯数や、地区ごとの暮らしの需要も併せて見る必要があります。", policy: "youth-rentals"
  },
  {
    id: "households", group: "人口・世帯", title: "国勢調査の総世帯数", period: "2020年・2025年の各10月1日",
    unit: "世帯", kind: "bar", range: [0, 35000], step: 10000, column: "調査年", labels: [2020, 2025],
    series: [{name: "総世帯数", values: [29453, 30021]}],
    refs: ["cityPlanning", "censusTable"], note: "国勢調査の総世帯数。一般世帯数を含む区分です。",
    callout: "人口減の一方で568世帯増", insight: "この5年間に人口が4.3％減る一方、世帯数は1.9％増加しました。住宅、水道、ごみなどの需要は、世帯数とその構成を併せて見通します。", policy: "budget"
  },
  {
    id: "movement", group: "人口・世帯", title: "自然増減・社会増減", period: "2021〜2025年報・愛知県人口動向調査",
    unit: "人", range: [-1000, 250], step: 250, column: "年報", labels: [2021, 2022, 2023, 2024, 2025],
    series: [
      {name: "自然増減", values: [-369, -499, -469, -550, -560]},
      {name: "社会増減", values: [141, 108, -179, -259, 181]},
      {name: "総増減", values: [-228, -391, -648, -809, -379]},
    ],
    refs: ["movement", "movementLatest"], note: "対象は前年10月1日から当年9月30日。自然増減は出生−死亡。社会増減は転入−転出にその他増減を加えています。",
    callout: "自然減が5年続く", insight: "2025年報は出生341人、死亡901人。社会増181人では自然減560人を補えませんでした。全年齢の転入超過と、若い世代の移動は分けて確かめます。", policy: "youth-rentals"
  },
  {
    id: "projection", group: "人口・世帯", title: "市の将来人口推計と目標シナリオ", period: "2020年実績・2025〜2060年推計",
    unit: "人", axisUnit: "万人", factor: 10000, range: [50000, 75000], step: 5000, column: "年",
    labels: [2020, 2025, 2030, 2035, 2040, 2045, 2050, 2055, 2060],
    series: [
      {name: "市の基本推計", pattern: "8 5", values: [73090, 71047, 68330, 65409, 62585, 60002, 57404, 54516, 51305]},
      {name: "市の目標シナリオ", pattern: "2 5", values: [73090, 71681, 69818, 68139, 66500, 65113, 63745, 62138, 60250]},
      {name: "国勢調査実績", values: [73090, 69953, null, null, null, null, null, null, null]},
    ],
    refs: ["strategy", "censusTable"], note: "市の計画策定時の推計。市が掲げる2060年目標は6万人で、グラフはシナリオの計算値60,250人を使用。縦軸は5万人から表示。",
    callout: "2025年実績は推計より1,094人少ない", insight: "2025年の確定値69,953人は、市の基本推計71,047人を下回りました。将来像は定期的に実績で点検し、交通・施設・水道の需要見通しにつなげます。", policy: "budget"
  },
  {
    id: "age", group: "人口・世帯", title: "年齢3区分別の人口", period: "2025年10月1日・国勢調査",
    unit: "人", axisUnit: "万人", factor: 10000, kind: "bar", range: [0, 50000], step: 10000, column: "年齢区分",
    labels: ["0〜14歳", "15〜64歳", "65歳以上"],
    series: [{name: "人口", values: [7401, 41671, 20881]}],
    refs: ["censusAge"], note: "年齢不詳を補完した集計。各区分の人口割合を小数第1位に丸めると、合計が100％と一致しないことがあります。",
    callout: "65歳以上は29.9％", insight: "年齢3区分では、0〜14歳が7,401人（10.6％）、65歳以上が20,881人。介護や通院の需要は、年齢だけでなく一人暮らしや交通手段にも左右されます。", policy: "care-policy"
  },
  ...youthDatasets,
  {
    id: "commuting-flow", group: "交通・住宅", title: "通勤・通学で市境を越える人", period: "2015・2020年の国勢調査",
    unit: "人", kind: "bar", range: [0, 25000], step: 5000, column: "調査年", labels: [2015, 2020],
    series: [
      {name: "犬山市から市外へ", values: [23395, 23810]},
      {name: "市外から犬山市へ", values: [21067, 21600]},
    ],
    refs: ["commutingTrend", "commuting"], note: "通勤者と通学者を含む人数。昼間の移動を示す統計で、住所を移した人は「自然増減・社会増減」で扱います。",
    callout: "2020年は市外へ通う人が2,210人多い",
    insight: "市外から犬山に通う人も21,600人います。犬山に住んで市外へ通う場合と、市外から犬山へ通う場合の両方で、鉄道と企業送迎をどう接続するかが論点です。",
    policy: "youth-commuting"
  },
  {
    id: "commuting-sex", group: "交通・住宅", title: "市外へ通勤・通学する市民の男女別推移", period: "2015・2020年の国勢調査",
    unit: "人", kind: "bar", range: [0, 16000], step: 4000, column: "調査年", labels: [2015, 2020],
    series: [
      {name: "男性", values: [14861, 14721]},
      {name: "女性", values: [8534, 9089]},
    ],
    refs: ["commutingTrend"], note: "犬山市に住み、市外で働くか通学する人の数。年齢や子どもの有無による絞り込みはしていません。",
    callout: "女性は555人増、男性は140人減",
    insight: "市外に通う人の合計は415人増えました。子育て中の世帯への影響を調べるには、通勤経路と勤務時間に加え、迎えを交代できる人がいるかも重要です。",
    policy: "youth-commuting"
  },
  {
    id: "districts", group: "人口・世帯", title: "市内5地区の人口", period: "2026年10月31日・住民基本台帳",
    unit: "人", axisUnit: "万人", factor: 10000, kind: "bar", range: [0, 35000], step: 10000, column: "地区",
    labels: ["犬山", "城東", "羽黒", "楽田", "池野"],
    series: [{name: "人口", values: [30631, 12762, 14007, 12211, 1260]}],
    refs: ["districts"], note: "市内合計70,871人、32,739世帯。地区名は市の集計表に準拠しています。",
    callout: "池野地区は1,260人", insight: "地区で人口規模は大きく異なります。人口を分母にした事業効率に加え、暮らしに欠かせない施設への所要時間を地区ごとに確認します。", policy: "budget"
  },
  {
    id: "finance", group: "財政・公共施設", title: "犬山市の経常収支比率", period: "2021〜2025年度決算",
    unit: "％", range: [85, 100], step: 5, digits: 1, column: "年度",
    labels: [2021, 2022, 2023, 2024, 2025],
    series: [{name: "経常収支比率", values: [88, 91.4, 92.2, 95.3, 98.6]}],
    refs: ["financeHistory", "audit", "finance"], note: "人件費・扶助費・公債費などに充てる経常一般財源の割合を測る指標。縦軸は85％から表示。",
    callout: "4年間で10.6ポイント上昇", insight: "2025年度の監査意見は扶助費・人件費等を背景に財政の柔軟性が低下したと指摘。一方、一般会計の実質収支は約11.9億円の黒字です。", policy: "budget"
  },
  {
    id: "finance-peer", group: "財政・公共施設", title: "経常収支比率の地域比較", period: "2024年度・普通会計決算",
    unit: "％", digits: 1, kind: "bar", range: [0, 100], step: 25, column: "市町",
    labels: ["犬山市", "春日井市", "江南市", "小牧市", "大口町", "扶桑町"],
    series: [{name: "経常収支比率", values: [95.3, 98.2, 90, 91.2, 77.6, 93]}],
    refs: ["financePeer"], note: "愛知県の同じ年度・普通会計の集計で比較。県内の隣接市町と生活圏の江南市を掲載。",
    callout: "犬山市は2024年度95.3％", insight: "大口町とは17.7ポイント差があります。業務ごとの広域連携や施設の更新を検討する際は、税収、人口構成、担うサービス、施設の保有状況なども確認します。", policy: "budget"
  },
  {
    id: "local-allocation-tax", group: "財政・公共施設", title: "犬山市の地方交付税", period: "2021〜2025年度・一般会計決算",
    unit: "億円", range: [0, 30], step: 5, digits: 2, kind: "bar", column: "年度",
    labels: [2021, 2022, 2023, 2024, 2025],
    series: [{name: "地方交付税", values: [21.44873, 22.00829, 22.76889, 24.63757, 25.84041]}],
    refs: ["localAllocation2022", "localAllocation2024", "localAllocation2025", "localAllocationDetails", "ordinaryAllocation2026", "localAllocationLaw"],
    note: "決算の収入済額。普通交付税と特別交付税の合計を、小数第2位まで表示しています。",
    callout: "2025年度は25.84億円、歳入の7.6％",
    insight: "地方交付税は自治体が使い道を決められる一般財源です。普通交付税は標準的な行政に必要な額と標準的な税収等との差をもとに配分され、特別交付税は災害などの特別な財政需要を反映します。2025年度の内訳は普通22.81億円、特別3.03億円です。2026年度は、7月公表時点の普通交付税が20.60億円です。",
    policy: "budget"
  },
  {
    id: "renewal-cost", group: "財政・公共施設", title: "公共施設をどう更新するかで変わる費用", period: "2026年3月改訂の市計画・今後30年間の試算",
    unit: "億円", kind: "bar", range: [0, 500], step: 100, digits: 1, column: "更新方法",
    labels: ["耐用年数に合わせて単純更新", "長寿命化・統廃合を反映"], axisLabels: ["単純更新", "対策を反映"],
    series: [{name: "更新経費", values: [455.73502, 372.56529]}],
    refs: ["facilities"], note: "市の試算表の千円単位を億円に換算。建物が対象で、道路などのインフラを除きます。表とグラフは小数第1位まで表示します。",
    callout: "2案の差は30年で約83億円",
    insight: "施設ごとの計画や近年の統廃合を反映した場合に見込む差です。実際の予算は工事の年度や物価に左右されます。再編で新たに必要になる送迎や避難先の確保も含めて比較します。",
    policy: "budget"
  },
  {
    id: "facilities", group: "財政・公共施設", title: "公共施設の延床面積", period: "2016〜2024年度・市の計画対象施設",
    unit: "㎡", axisUnit: "万㎡", factor: 10000, digits: 2, range: [170000, 185000], step: 5000, column: "年度",
    labels: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    series: [{name: "延床面積", values: [182304.95, 182218.27, 182814.26, 182793.49, 176483.03, 175624.34, 175313.24, 174173.62, 175641.41]}],
    refs: ["facilities"], note: "計画の対象施設の延床面積。縦軸は17万㎡から表示。",
    callout: "更新費の30年試算は約373億円", insight: "市は建物の単純更新を約456億円、長寿命化・統廃合を反映したケースを約373億円と推計。約83億円の差は、計画の条件に基づく試算です。", policy: "budget"
  },
  {
    id: "castle", group: "観光・産業・農業", title: "犬山城の利用者数", period: "2019〜2025年・暦年",
    unit: "人", axisUnit: "万人", factor: 10000, range: [0, 800000], step: 200000, column: "年",
    labels: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
    series: [{name: "犬山城 利用者数", values: [590344, 263923, 288940, 444496, 582447, 652385, 692852]}],
    refs: ["tourism", "tourismLatest"], note: "愛知県の各年参考資料にある「犬山城」1地点の利用者数。市の観光入込客数は主要施設を合算する別指標です。",
    callout: "2019年比で17.4％増", insight: "2025年の犬山城利用は約69万人。犬山城での利用の増加が、宿泊や城下町の外での消費、住民の暮らしにどう影響したかは別の指標で把握します。", policy: "visitor"
  },
  {
    id: "economy", group: "観光・産業・農業", title: "市町内総生産の地域比較", period: "2023年度・愛知県市町村民経済計算",
    unit: "百万円", axisUnit: "億円", factor: 100, range: [0, 1500000], step: 500000, kind: "bar", column: "市町",
    labels: ["犬山市", "春日井市", "江南市", "小牧市", "大口町", "扶桑町"],
    series: [{name: "名目総生産", values: [389239, 1179248, 245628, 1388038, 300489, 94696]}],
    refs: ["economy", "economyTable"], note: "県内の隣接市町と生活圏の江南市を掲載。市町村内で生産された付加価値の合計で、金額は名目。市町村民所得には企業所得・財産所得等も含まれます。",
    callout: "犬山市は約3,892億円", insight: "2023年度の犬山市の名目総生産は前年度比5.2％増。住民の手取りや生活費の変化を調べる際には別の指標を使います。", policy: "youth-careers"
  },
  {
    id: "satisfaction", group: "交通・住宅", title: "買い物・公共交通の便利さを感じる割合", period: "2021・2024・2026年 市民アンケート",
    unit: "％", range: [0, 50], step: 10, digits: 1, kind: "bar", column: "調査年", labels: [2021, 2024, 2026],
    series: [
      {name: "買い物が便利", values: [28.3, 33.2, 33.4]},
      {name: "公共交通が便利", values: [34.7, 37.8, 40.0]},
    ],
    refs: ["survey", "kpi"], note: "「そう思う」「ややそう思う」の合計。2024年は市の指標一覧、2021・2026年は市民アンケートの概略版を参照。2026年は速報です。",
    callout: "公共交通の便利さは40.0％", insight: "2024年から2026年に、買い物に肯定的な回答は33.2％から33.4％、公共交通は37.8％から40.0％になりました。回答者の構成も割合に影響します。", policy: "budget"
  },
  {
    id: "manufacturing", group: "観光・産業・農業", title: "犬山市の製造品出荷額等", period: "2022・2023年実績",
    unit: "万円", axisUnit: "億円", factor: 10000, range: [0, 70000000], step: 20000000, kind: "bar", column: "出荷年",
    labels: [2022, 2023],
    series: [{name: "犬山市", values: [59204908, 60147081]}],
    refs: ["manufacturingSurvey2023", "manufacturingSurvey2024", "manufacturing2022", "manufacturing2023"], note: "国の経済構造実態調査を転載した東海市の統計・表47から、犬山市の行を収録。横軸は出荷の実績年で、調査年の前年です。金額は名目。",
    callout: "製造業の従業者は12,537人", insight: "2023年の製造品出荷額等は約6,015億円。2024年調査の掲載表では、製造業の事業所は237、従業者は12,537人です。", policy: "youth-careers"
  },
  {
    id: "farm", group: "観光・産業・農業", title: "農業経営体数", period: "2020年・2025年 農林業センサス",
    unit: "経営体", range: [0, 400], step: 100, kind: "bar", column: "調査年", labels: [2020, 2025],
    series: [{name: "農業経営体数", values: [371, 263]}],
    refs: ["farm2020", "farm"], note: "農林業センサスの農業経営体数。2025年は確定値。従事者の年齢別内訳は愛知県資料のPDF57ページ。",
    callout: "5年間で108経営体減", insight: "2025年の基幹的農業従事者238人のうち65歳以上は197人（82.8％）。市は担い手減少と遊休農地を課題に挙げ、6地区の地域計画を示しています。", policy: "farm-policy"
  },
  {
    id: "housing", group: "交通・住宅", title: "空き家率の推移", period: "2008〜2023年・住宅・土地統計調査",
    unit: "％", digits: 1, range: [0, 16], step: 4, column: "調査年", labels: [2008, 2013, 2018, 2023],
    series: [
      {name: "空き家率", values: [10, 12, 11.9, 13.8]},
      {name: "賃貸・売却用と二次的住宅を除く空き家率", values: [4.6, 4.8, 6.1, 6.8]},
    ],
    refs: ["housing"], note: "各割合は総住宅数に対するもの。住宅・土地統計調査の推計値を市の計画から転記しています。",
    callout: "空き家は2023年に4,510戸", insight: "2008年の2,970戸から増加。賃貸・売却用と二次的住宅を除く空き家率は犬山市6.8％で、愛知県の4.3％を上回ります。", policy: "housing-policy"
  },
  {
    id: "bus", group: "交通・住宅", title: "わん丸君バスの乗車人数", period: "2024・2025年度",
    unit: "人", axisUnit: "万人", factor: 10000, kind: "bar", range: [0, 120000], step: 40000, column: "年度", labels: [2024, 2025],
    series: [{name: "延べ乗車人数", values: [110747, 115522]}],
    refs: ["bus", "busReform"], note: "両年度とも運行日数は256日。運賃収入による回収割合は、市資料の運行負担金基礎額に対する割合で、定期券分を除きます。",
    callout: "乗車人数は4.3％増", insight: "運賃収入による回収割合は8.48％から8.86％に上昇。2026年12月の再編で、扶桑高雄を含む7か所の停留所が加わりました。", policy: "budget"
  },
  {
    id: "children", group: "子育て・福祉", title: "0〜14歳人口の実績と市の推計", period: "2020〜2024年実績・2025〜2029年推計",
    unit: "人", range: [6000, 10000], step: 1000, column: "年", labels: [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029],
    series: [
      {name: "実績", values: [8944, 8709, 8453, 8127, 7786, null, null, null, null, null]},
      {name: "市計画の推計", pattern: "8 5", values: [null, null, null, null, null, 7515, 7273, 7046, 6820, 6664]},
    ],
    refs: ["children"], note: "各年9月30日基準。2025年以降は子育て支援事業計画の策定時推計。縦軸は6,000人から表示。",
    callout: "2024年実績は7,786人", insight: "市計画は2029年に6,664人と推計。保育・学校の需要は、全市の子どもの数に加え、住宅供給や園・学区別の変化も見て判断します。", policy: "youth-commuting"
  },
  {
    id: "care", group: "子育て・福祉", title: "要支援・要介護認定者数", period: "2020〜2024年度末",
    unit: "人", range: [3000, 3800], step: 200, column: "年度", labels: [2020, 2021, 2022, 2023, 2024],
    series: [{name: "認定者数", values: [3283, 3357, 3384, 3451, 3634]}],
    refs: ["care", "elderly"], note: "第1号および第2号被保険者の認定者数合計。縦軸は3,000人から表示。",
    callout: "4年度で351人増", insight: "一人暮らし高齢者は2024年3月末の3,137人から2026年3月末の3,334人へ増加。市の資料は見守り制度の周知を課題に挙げています。", policy: "care-policy"
  },
  {
    id: "water", group: "水道・環境・防災", title: "水道の有収水量", period: "2022〜2025年度",
    unit: "㎥", axisUnit: "万㎥", factor: 10000, range: [8000000, 10000000], step: 500000, column: "年度", labels: [2022, 2023, 2024, 2025],
    series: [{name: "有収水量", values: [9096329, 9017674, 8871470, 8846177]}],
    refs: ["water7", "water8", "waterPlan"], note: "料金収入の対象となる水量。縦軸は800万㎥から表示。",
    callout: "有収率は84.3％", insight: "2025年度の有収率は84.3％。市の戦略は2035年度の91％を目標とし、管路更新や漏水調査を位置づけています。県営水道の受水費なども収支に影響します。", policy: "infrastructure"
  },
  {
    id: "dx-awareness", group: "デジタル化・DX", title: "市の電子申請を知らないと答えた割合", period: "2025年12月5〜22日・市民アンケート",
    unit: "％", range: [0, 100], step: 20, digits: 1, kind: "bar", column: "年代",
    labels: ["10代", "20代", "30代", "40代", "50代", "60代", "70代以上"], axisLabels: ["10代", "20代", "30代", "40代", "50代", "60代", "70代+"],
    series: [{ name: "otetsuzukiを知らないと回答", values: [60.0, 86.7, 78.1, 68.3, 62.7, 52.8, 62.4] }],
    refs: ["dxSurvey"], note: "アンケート全体は888件。年代別の回答者数は10代5、20代105、30代96、40代123、50・60代各142、70代以上266。年代不明9件はグラフの対象外です。割合は各年代の回答者に基づきます。",
    callout: "回答者の利用経験は7.2％", insight: "20代の回答者の86.7％がサービスを知らないと回答しました。市の報告では、70代以上が手続きを調べるとき、窓口・電話が市のウェブサイトを上回ります。利用案内とサポートは年代による違いも踏まえて考えます。", policy: "digital-service"
  },
  {
    id: "disaster-alerts", group: "防災", title: "犬山市あんしんメール登録者数", period: "2024・2025年度末",
    unit: "人", axisUnit: "万人", factor: 10000, range: [0, 20000], step: 5000, kind: "bar", column: "年度末", labels: [2024, 2025],
    series: [{ name: "あんしんメール登録者数", values: [17563, 16784] }],
    refs: ["disasterOutcomes", "disasterAlertPlan"], note: "年度間の比較には障害者基本計画の同じ実績表を使用。国土強靱化地域計画では2024年度の値が17,399人と記載されており、資料によって数値が異なります。",
    callout: "年度末の登録者は779人減", insight: "2025年度末のあんしんメール登録は16,784人、あんしん電話は584人でした。電話は申請対象が設定されています。複数の通知手段がある中で、実際に情報を受け取れたかを確かめる余地があります。", policy: "disaster-readiness"
  },
  {
    id: "disaster-organizations", group: "防災", title: "自主防災組織設置率の実績と目標", period: "2024年度実績・2029年度と2034年度の市の目標",
    unit: "％", range: [0, 100], step: 20, digits: 1, kind: "bar", column: "年度・区分",
    labels: ["2024年度 実績", "2029年度 目標", "2034年度 目標"], axisLabels: ["24実績", "29目標", "34目標"],
    series: [{ name: "自主防災組織設置率", values: [87.4, 91.2, 95.0] }],
    refs: ["disasterResilience"], note: "2025年12月改訂の犬山市国土強靱化地域計画の指標。2029年度と2034年度は市が掲げる目標です。",
    callout: "市計画での2024年度実績は87.4％", insight: "市は2034年度に95％を目指しています。組織の設置に加え、通知が届かないときの連絡や、支援が必要な人と一緒に避難を練習できるかも確認します。", policy: "disaster-readiness"
  },
  {
    id: "disaster-seismic", group: "防災", title: "住宅の耐震化率の推移", period: "2007・2015・2021年度の市の推計",
    unit: "％", range: [0, 100], step: 20, digits: 1, kind: "bar", column: "年度", labels: [2007, 2015, 2021],
    series: [{ name: "住宅の耐震化率（推計）", values: [76.2, 82.6, 86.4] }],
    refs: ["disasterSeismic"], note: "居住世帯のある住宅が対象。第3次建築物耐震改修促進計画の図2.6に掲載された推計値です。",
    callout: "2022年3月時点の推計は86.4％", insight: "市は居住世帯のある住宅のうち3,894戸で耐震性が不十分と推計しました。空き家の活用や住宅の改修では、立地の災害リスクと建物の安全性を個別に確認します。", policy: "housing-policy"
  },
  {
    id: "waste", group: "水道・環境・防災", title: "事業系ごみ排出量", period: "2014〜2023年度実績",
    unit: "t", range: [4000, 6000], step: 500, column: "年度", labels: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023],
    series: [{name: "事業系ごみ排出量", values: [5454, 5584, 5542, 5589, 5511, 5354, 5139, 5053, 5167, 4850]}],
    refs: ["waste", "wasteGoal"], note: "市一般廃棄物処理基本計画の事業系ごみ。目標は2029年度4,562t、2034年度4,331t。縦軸は4,000tから表示。",
    callout: "2023年度は4,850t", insight: "犬山・江南・大口・扶桑の新ごみ処理施設は2028年4月の供用予定。施設整備後も、観光や事業活動に伴う排出量を継続して測る必要があります。", policy: "infrastructure"
  },
];

const peers = [
  ["犬山市", "愛知県", 73090, 69953],
  ["春日井市", "愛知県", 308681, 302914],
  ["小牧市", "愛知県", 148831, 144828],
  ["大口町", "愛知県", 24305, 23524],
  ["扶桑町", "愛知県", 34133, 34132],
  ["各務原市", "岐阜県", 144521, 141136],
  ["坂祝町", "岐阜県", 8071, 8096],
  ["可児市", "岐阜県", 99968, 97153],
  ["多治見市", "岐阜県", 106732, 101453],
];

const policies = [
  {
    id: "youth-rentals", aliases: ["settlement"], topic: "major", title: "20代の定着と最初の住まい",
    problem: "20代後半に入る世代が、5年で506人減った",
    evidence: "2020年の20〜24歳は3,862人。2025年に同じ世代が25〜29歳になると3,356人でした。男性は252人減（12.3％減）、女性は254人減（14.0％減）。男女とも江南・小牧より減少率が大きくなっています。",
    context: "市の2020年の転入・転出者調査では、仕事、結婚、住宅の都合が主な理由でした。市の定住促進奨励金は、対象区域で住宅を取得する子育て世帯向けです。就職時にまず賃貸を探す人には、どんな選択肢があるでしょうか。",
    hypothesis: "就職先への返答までに家賃、入居日、通勤経路が分かれば、犬山に住み続ける選択をしやすくなるのではないか。",
    proposal: "内定の返答期限まで、駅周辺の賃貸を仮押さえ",
    action: "市と不動産事業者が、入居できる日、初期費用の総額、家賃、職場への所要時間を同じ形式で示します。市外で働く人も物件を仮押さえでき、契約は本人と貸主が結びます。",
    rationale: "就職と引っ越しの期限が重なると、比較する時間が足りません。条件をそろえ、短期間だけ物件を確保できるようにすれば、決断を急ぐ負担を軽くできます。",
    precedent: "佐賀県基山町の若者・子育て世帯向け住宅は30戸が満室で始まり、町外から15世帯40人が入居しました。官民で住宅を確保した例です。犬山での仮押さえの効果は別途検証します。",
    trial: "犬山駅周辺で既存の賃貸30戸程度を募集。貸主と仮押さえ期間、解約条件、空室期間の費用負担を事前に決め、学校と企業を通じて案内します。",
    measure: "申込から成約に進んだ割合、市内からの住み替えと市外からの転入、1年後・3年後の市内居住率を追います。応募超過時は公平に抽選し、本人の同意を得て当選者と落選者の居住状況を比較します。",
    caveat: "506人は世代人口の差で、転入・転出、死亡や調査上の差を含みます。2023年の賃貸用空き家推計1,950戸は市全体の値です。駅周辺の募集可能戸数を確認してから規模を決めます。",
    charts: ["youth-peer-cohort", "housing"],
    refs: ["youthCensus2020", "youthCensus2025", "migrationReasons", "housing", "housingSupport", "kiyamaHousing", "migrationByAge"]
  },
  {
    id: "youth-commuting", topic: "major", title: "市外への通勤と子育ての両立",
    problem: "市外で働く日に、子どもの迎えに間に合うか",
    evidence: "2020年の国勢調査では、犬山から市外に通勤・通学した人は23,810人。市内で働くか通学した22,550人を上回りました。市外へ通う女性は2015年から555人増え、男性は140人減りました。",
    context: "市の2023年の子育て調査で、就学前の子どもを預けられる親族や知人などがいないと答えた保護者は10.6％でした。通勤・通学者の統計から、迎えに困っている世帯数までは分かりません。",
    hypothesis: "帰りの送迎と終業時刻を先に調整できれば、迎えのために諦めていた勤務先も選べるのではないか。",
    proposal: "企業の共同送迎と時差勤務を一緒に提示",
    action: "小牧・大口方面の企業が送迎バスの座席を共同で確保。採用時に、利用できる列車とバス、始業・終業時刻をまとめて提示します。たとえば一人が名古屋へ通い、もう一人が布袋駅から共同便を使う家庭なら、迎えの日から逆算して帰りの便を選べます。",
    rationale: "保育園の迎えに間に合うかは、最後の乗り継ぎで決まることがあります。企業が座席を融通すれば、単独で便を出しにくい職場も参加でき、採用できる範囲が広がります。",
    precedent: "江南市は2025年に布袋駅から小牧・大口方面への朝の企業送迎を確認しています。京都の久世工業団地では約20社が共同で送迎を委託し、事業所が運行費を負担しています。",
    trial: "布袋駅と小牧・大口方面を結ぶ1経路を候補に、犬山市と近隣自治体、企業、交通事業者が既存便の空席と夕方の便を確認します。園・学童の終了時刻と照合し、参加企業は確保する座席数に応じた費用分担を協議します。",
    measure: "送迎先に間に合う勤務枠、車を買い足さずに通える事業所数、乗り継ぎの待ち時間、利用者1人あたりの運行費、採用後の就業・居住継続を追います。",
    caveat: "朝の送迎実績から夕方の空席は判断できません。通常時と乗り継ぎが一便遅れた場合の両方で、迎えに間に合う勤務枠を数えます。",
    charts: ["commuting-flow", "commuting-sex", "stay-reasons"],
    refs: ["commuting", "commutingTrend", "commutingFlows", "childcareSurvey", "konanShuttle", "kuzeShuttle", "transit"]
  },
  {
    id: "budget", aliases: ["mobility"], topic: "major", title: "公共施設の更新負担と日常の移動",
    problem: "施設を集約した後も、買い物や通院の足を確保できるか",
    evidence: "市は公共施設の更新に、長寿命化や統廃合を織り込んでも今後30年で約373億円かかると試算しています。2025年度の経常収支比率は98.6％。監査委員は人件費や扶助費の増加で財政運営の余地が狭まっていると指摘しました。",
    context: "2026年の市民アンケート速報で、市外に移りたいと答えた128人のうち91人が買い物・外食、75人が公共交通の不便さを挙げました。複数回答で、両方を選んだ人の数はこの集計からは分かりません。",
    hypothesis: "施設の集約で建物の費用が下がっても、代わりの交通費や住民の移動時間が増え、地域全体の負担は重くなる場合があります。",
    proposal: "施設の再編案に、往復できる交通計画を添える",
    action: "改修・複合化・近隣市町との共同利用の各案について、建物の費用と運行費、住民の移動時間、災害別の避難先を並べます。食料品店や診療所まで当日中に往復できる便を設け、行きと帰りを電話で一緒に予約できるようにします。",
    rationale: "帰りの手段が決まっていれば、車を使えない人も外出を計画しやすくなります。利用者の時間と自治体の支出を別々に示すと、再編による負担がどの地区に集中するかも把握できます。",
    precedent: "豊明市の予約型乗合交通「チョイソコとよあけ」は地域の事業者が協賛しています。国土交通省の資料では2024年に2,500人以上が登録し、利用目的の約6割が医療・買い物でした。",
    trial: "楽田地区の一部で運行する公共ライドシェアを起点に、週2日を目安に往復予約を試します。需要の多い時間は乗合便、少ない時間は既存タクシーの予約枠を検討し、施設再編を決める前に利用状況と費用を議会に示します。",
    measure: "地区別に買い物・通院を往復できた件数、予約不成立率、帰りの待ち時間、利用1件あたりの公費を確認。各案で施設と交通の20〜30年総費用を比較します。",
    caveat: "市の更新費試算は建物が対象です。2025年度の一般会計歳入の7.6％を占める地方交付税と市税が想定を下回る場合も試算します。運転手の確保や避難所の代替が難しい地区は、施設の集約時期を再検討します。",
    charts: ["renewal-cost", "local-allocation-tax", "finance", "leave-reasons"],
    refs: ["audit", "localAllocation2025", "facilities", "leaveFactors", "busReform", "ride", "toyoakeRide", "disasterShelters"]
  },
  {
    id: "digital-service", category: "行政DX", title: "電子申請を見つけ、途中で迷わず終えられるようにする",
    evidence: "2025年12月の市のアンケートでは、電子申請サービスotetsuzukiを使ったことがある人は回答者の7.2％で、66.9％が知らないと回答しました。20代では86.7％が知らないと回答しています。市の調査では、70代以上が手続きの情報を調べる手段として窓口と電話が市ウェブサイトを上回りました。",
    action: "引っ越しなど生活の場面ごとに、対象者・必要な書類・料金と、その手続きの申請先を1ページに示します。転入受付などの案内から対象フォームへ直接進めるようにし、希望者には窓口で最初の申請操作を一緒に確認します。電話での相談と対面受付も案内します。",
    trial: "上下水道の使用開始などから始めます。情報政策課と担当課が、フォームへの到達、送信、職員の確認と差し戻しまでの流れを記録し、案内と画面を改善する前後で比べます。",
    measure: "手続き別の完了率、書類不足での差し戻し率、利用者と職員の所要時間、窓口・電話で支援を受けた申請件数。無理なく完了できるかを受付方法別に確かめます。",
    caveat: "7.2％はアンケート回答者の利用経験で、全市民や全申請に占める割合ではありません。集計は個人が識別されない単位で行います。",
    refs: ["dxSurvey", "dxPlan", "dxApplication"]
  },
  {
    id: "disaster-readiness", category: "防災・避難支援", title: "通知が届いた後に避難へ移れるかを地区で確かめる",
    evidence: "市の国土強靱化地域計画は、情報伝達の不備による避難の遅れをリスクに挙げています。同じ実績報告で、あんしんメールの登録は2024年度末17,563人から2025年度末16,784人へ減りました。避難行動要支援者支援制度の2025年度の登録は178人です。",
    action: "転入時や福祉相談の際に、希望者に災害情報の受け取り方と災害別の避難先を案内します。地区の訓練で、通知が届くか、紙の案内や地域の連絡へ切り替えられるか、支援を希望する人の個別避難計画に沿って役割を引き継げるかを確認します。避難場所の公式一覧と公開データには、同じ施設台帳を使い、基準日と災害別の対応をそろえることを提案します。",
    trial: "洪水・内水や土砂災害の想定がある地区を候補に、防災・福祉部門と自主防災組織が訓練の通知から避難所受付までを試します。通信が使えない想定でも代替の連絡が回るかを点検します。",
    measure: "訓練参加世帯の通知確認率、代替手段で連絡できた割合、対象者のうち希望者の計画作成状況、訓練で判明した移動・受付の支障を地区別に追います。",
    caveat: "メール等の登録数と通知の到達率、制度への登録者数と個別避難計画の作成数は別の指標です。支援情報の共有は本人の同意を得た関係者に限り、公表は集計値とします。",
    refs: ["disasterAlertPlan", "disasterOutcomes", "disasterAlerts", "disasterEvacuation", "disasterShelters", "dxOpenData"]
  },
  {
    id: "youth-careers", aliases: ["jobs"], category: "産業・雇用", title: "給与を得ながら専門職に育つ広域採用コースをつくる",
    evidence: "2020年国勢調査を使った市の分析では、犬山に住む就業者の最多産業は男性が製造業（7,023人）、女性が医療・福祉（2,934人）です。犬山には村田機械の開発・生産拠点があり、市は中小企業の人材確保・定着とDXを支援する方針です。",
    action: "犬山・大口・小牧の企業を募り、機械設計、制御ソフト、品質保証などの専門職で、新卒や若手の転職者を対象に共同募集します。採用企業が初日から給与を支払い、勤務時間の一部を教育機関での実習や企業横断の研修に充てます。初任給、3年後に想定する担当業務と給与帯、勤務地を示し、修了時には習得した技能を他社にも示せる形にします。",
    precedent: "英国のシェフィールド大学 AMRC Training Centreでは、企業が雇用した訓練生に製造技術の教育を提供しています。大学の事業評価では、訓練生を採用した企業は約290社です。",
    trial: "市は既存の雇用対策協定を活かし、近隣自治体、企業、教育機関で職種ごとの研修内容を決めます。合同の職場見学を行い、企業が給与と研修費を負担できる職種から、現場のデジタル化も含めて研修を試します。",
    measure: "職種別の応募・採用・修了人数、専門職への配属、1年後と3年後の給与、通勤圏内での就業継続、犬山への転入・居住継続を追います。応募・採用・修了は性別でも確認します。",
    caveat: "産業別の人数は居住者の就業先を示す集計です。参加企業の採用・居住実績は個人が特定されない形で集計し、市全体の若年層の転出入と合わせて確認します。",
    refs: ["employmentStrategy", "employmentAgreement", "industryPlan", "muratecInuyama", "amrcTraining", "migrationByAge"]
  },
  {
    id: "visitor", category: "観光", title: "観光の消費を広げ、混雑の負担を計る",
    evidence: "市の観光戦略は、日帰り中心で消費が伸びにくいこと、観光の恩恵が市域全体に広がりにくいこと、市民生活への影響を挙げています。県統計では2025年の犬山城利用は692,852人でした。",
    action: "鉄道・バスで行ける市内の複数拠点を結ぶ周遊企画を試し、来訪者の移動や消費を調べます。混雑日の案内や誘導は住民の生活道路への影響も見ながら調整します。",
    trial: "観光部門と事業者が、対象日と比較日を設定。既存の店舗・宿泊施設の協力を得て、地区別の消費と時間帯別の混雑を測ります。",
    measure: "宿泊率、一人あたり観光消費額、城下町以外への訪問割合、住民から寄せられた交通・生活環境の相談件数。",
    caveat: "犬山城の入場、県の施設別延べ利用、市の主要施設集計は、それぞれの定義で追跡します。",
    refs: ["tourismPlan", "tourismLatest", "draft", "kpi"]
  },
  {
    id: "farm-policy", category: "農業・土地利用", title: "農地と機械を引き継げる単位にまとめる",
    evidence: "農業経営体は2020年の371から2025年の263に減少。市は担い手減少や遊休農地を課題に挙げ、6地区の地域計画を公表しています。",
    action: "地域計画の目標地図を使い、まとまりのある農地を受け手に引き継ぎます。農道・水利・共同機械の条件をあわせて整理し、営農を続けられるかを地区で確認します。",
    trial: "農業委員会・農協・農地中間管理機構と地区単位で候補地を確認し、離農意向と担い手の希望を早めに照合します。",
    measure: "担い手に引き継いだ面積、まとまった農地の区画数、引き継ぎ3年後の営農継続、共同機械の利用費。",
    caveat: "件数だけで判断せず、水利、接道、分散した区画間の移動といった営農上の制約を記録します。",
    refs: ["farm", "farm2020", "farmPlan"]
  },
  {
    id: "housing-policy", category: "住宅・空き家", title: "空き家が長期化する前に相談につなぐ",
    evidence: "市の計画では、賃貸・売却用などを除く空き家率が2008年4.6％から2023年6.8％に上昇。管理が行き届かない空き家は安全・衛生・景観に影響します。",
    action: "住み替えや相続の相談を住宅・福祉部門から案内し、所有者が早期に管理、賃貸、売却、除却を選べるようにします。改修支援は交通利便性、災害リスク、物件の状態を勘案します。",
    trial: "住宅部門と宅建・司法書士などの関係者が、地区ごとの相談案件を匿名化して集計し、手続きが長引く理由を把握します。",
    measure: "相談から方針決定までの期間、再利用・管理改善・除却に進んだ件数、相談後に動きが止まった理由。",
    caveat: "住宅・土地統計調査は標本調査の推計値です。個別物件の支援には市の現地確認などを用います。",
    refs: ["housing", "hazard", "disasterSeismic", "districts"]
  },
  {
    id: "care-policy", category: "高齢者・福祉", title: "見守りと生活支援を必要な人に届ける",
    evidence: "一人暮らし高齢者は2024年3月末3,137人から2026年3月末3,334人へ増加。市の資料では見守り事業の認知と利用方法の周知が課題になっています。",
    action: "地域包括支援センターを窓口に、本人の同意を得たうえで見守り、買い物、通院の相談を一度に受け付けます。電話や対面でも申請できるようにします。",
    trial: "福祉部門、地域包括支援センター、民生委員、交通部門が、既存の相談から支援が途切れた理由を確認し、地区を絞って連絡手順を試します。",
    measure: "制度の認知率、相談から支援開始までの日数、相談後に支援につながった割合、支援の継続率。",
    caveat: "本人の意向や個人情報の取扱いを確認しながら、支援に必要な範囲で情報を共有します。",
    refs: ["elderly", "care", "survey"]
  },
  {
    id: "infrastructure", category: "水道・防災・広域連携", title: "水道・ごみ・災害対応の共同運用を深める",
    evidence: "市水道事業は需要減、施設老朽化、耐震化を課題に挙げています。ごみ処理は犬山・江南・大口・扶桑で共同施設を整備中。災害対応では犬山・江南・各務原が応援協定を締結しています。",
    action: "既存の広域枠組みを活かし、漏水調査や緊急資材の共同確保、断水時の応急給水・越境避難の訓練を進めます。新ごみ処理施設の稼働後も広域の排出量を追跡します。",
    trial: "水道・環境・防災部門が、共同調達や応援出動の費用分担と現場の手順を決め、年1回、断水と道路寸断を想定して確認します。",
    measure: "水道有収率、管路更新率、応急給水開始までの時間、訓練で判明した対応課題、ごみ排出量と処理原価。",
    caveat: "ごみ処理と災害応援で参加自治体が異なるため、協定や事業ごとに役割と連絡先を明確にします。",
    refs: ["waterPlan", "waterPrice", "jointWaste", "agreement", "wasteGoal"]
  },
];
