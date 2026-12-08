"use strict";

globalThis.townProfiles ??= {};
globalThis.townProfiles.konan = {
  name: "江南市",
  lead: "江南駅・布袋駅を起点とする生活圏と木曽川沿いの暮らし。人口や世帯の変化を確かめ、移動、住宅、公共施設をどう支えるかを考えます。",
  landmark: "木曽川・江南駅・布袋駅",
  metrics: [
    {label: "国勢調査人口", value: "94,138", unit: "人", context: "2025年10月1日 · 2020年比 4.2％減", dataset: "population"},
    {label: "65歳以上の割合", value: "29.7", unit: "％", context: "2025年10月1日 · 年齢不詳補完値", dataset: "age"},
    {label: "予約型交通の利用者", value: "2,646", unit: "人", context: "2025年度 · いこまいCAR予約便", dataset: "transit"},
  ],
  sources: {
    census: ["人口・世帯", "2025年国勢調査 第2表 市区町村別人口・世帯数（PDF）", "愛知県", "https://www.pref.aichi.jp/uploaded/attachment/635261.pdf#page=32", "市の表はPDF32ページ、町村は33ページ。人口は2020・2025年の比較"],
    age: ["人口・世帯", "2025年国勢調査 第4表 年齢3区分別人口（PDF）", "愛知県", "https://www.pref.aichi.jp/uploaded/attachment/635261.pdf#page=40", "江南市の年齢不詳補完値"],
    national: ["人口・世帯", "2025年国勢調査 市区町村別人口 表1-1-1", "総務省統計局（e-Stat）", "https://www.e-stat.go.jp/dbview?sid=0004065881", "県境をまたぐ自治体の確定人口"],
    gifu2020: ["人口・世帯", "令和6年度 市町村財政の状況 公共施設台帳編（PDF）", "岐阜県", "https://www.pref.gifu.lg.jp/uploaded/attachment/491476.pdf#page=3", "各務原市の2020年国勢調査人口を併載"],
    history: ["人口・世帯", "こうなんの統計 令和7年版 B 人口（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/004/519/r7/toukei_r7_b.pdf#page=4", "表4 人口動態、表5 国勢調査人口・世帯数"],
    stats: ["総合", "こうなんの統計", "江南市", "https://www.city.konan.lg.jp/shisei/toukei/1004519.html", "土地、人口、事業所、運輸、社会福祉、財政などの分野別統計"],
    outline: ["総合", "江南市の概要", "江南市", "https://www.city.konan.lg.jp/shisei/kounancity/1004553.html", "江南市の位置、沿革、鉄道・木曽川を介した地域とのつながり"],
    plan: ["総合", "第6次江南市総合計画", "江南市", "https://www.city.konan.lg.jp/shisei/shisaku/1005454/1003705/index.html", "基本構想、後期基本計画、達成状況報告"],
    vision: ["人口・世帯", "江南市人口ビジョン・まち・ひと・しごと創生総合戦略", "江南市", "https://www.city.konan.lg.jp/shisei/shisaku/1005454/1004571.html", "人口減少と地域経済の課題、戦略の進捗状況"],
    child: ["子育て・福祉", "第3期 江南市子ども・子育て支援事業計画（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/016/229/dai3ki_jigyou_keikaku.pdf#page=8", "子育て環境の現状と教育・保育の提供体制"],
    finance: ["財政・公共施設", "2024年度決算審査意見書 経常収支比率（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/005/745/6ikensyo.pdf#page=11", "普通会計の2020〜2024年度実績"],
    financeOpinion: ["財政・公共施設", "2024年度決算審査意見書 むすび（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/005/745/6ikensyo.pdf#page=69", "監査委員の財源確保・重点配分に関する意見"],
    accounts: ["財政・公共施設", "決算書・事業報告書", "江南市", "https://www.city.konan.lg.jp/shisei/zaisei/1004995/1014212.html", "2025年度を含む一般会計・特別会計、水道・下水道事業会計の決算書"],
    assets: ["財政・公共施設", "公共施設等総合管理計画 図表2-5（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/005/006/sougoukanri2.pdf#page=11", "2017〜2022年度各4月の施設分類別延床面積"],
    assetsPlan: ["財政・公共施設", "江南市公共施設等総合管理計画", "江南市", "https://www.city.konan.lg.jp/shisei/shisaku/1005454/1005006.html", "計画本体と修正資料。更新・統廃合・長寿命化"],
    housing: ["交通・住宅", "空家等対策協議会資料 住宅・土地統計調査（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/002/161/r06-01.kaigisiryou.pdf#page=4", "図2。2003〜2023年の空き家数と空き家率"],
    housingPlan: ["交通・住宅", "江南市空家等対策計画", "江南市", "https://www.city.konan.lg.jp/kurashi/juutaku/1004324/1004329.html", "空き家に関する問い合わせ、適正管理と活用の課題"],
    transit: ["交通・住宅", "2025年度 地域公共交通の利用状況（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/003/893/riyoujyoukyou.pdf#page=3", "いこまいCAR予約便の登録者・利用者・市負担額の推移"],
    transitAudit: ["交通・住宅", "2025年度 地域公共交通の自己評価（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/003/893/tyuubuyousiki.pdf#page=9", "利用回数、運行費、2026年度の課題・対応方針"],
    transitPlan: ["交通・住宅", "江南市地域公共交通計画の策定に向けた基礎調査", "江南市", "https://www.city.konan.lg.jp/kurashi/machizukuri/1003887/1003888/1019448.html", "2026年3月の基礎調査。現状、利用実態、利用者ニーズ"],
    economy: ["産業・雇用", "2023年度 愛知県市町村民経済計算 概要（PDF）", "愛知県", "https://www.pref.aichi.jp/uploaded/attachment/605414.pdf#page=14", "市町村内総生産と1人当たり市町村民所得"],
    economyIndex: ["産業・雇用", "愛知県市町村民経済計算", "愛知県", "https://www.pref.aichi.jp/soshiki/toukei/shichosonminkeizai-1.html", "年度別の経済計算と推計方法"],
    waste: ["環境・防災", "ごみ処理基本計画 概要版（PDF）", "江南市", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/017/523/123.pdf#page=2", "家庭系・事業系ごみ等の実績値と目標、分別収集上の課題"],
    jointWaste: ["環境・防災", "尾張北部環境組合だより（PDF）", "尾張北部環境組合", "https://www.city.konan.lg.jp/_res/projects/default_project/_page_/001/019/468/r8_04_owarihokubukankyokumiai.pdf#page=1", "2市2町の共同ごみ処理施設。2028年4月稼働予定"],
    hazard: ["環境・防災", "江南市ハザードマップ", "江南市", "https://www.city.konan.lg.jp/kurashi/bousai/1004370/1008000/1020092.html", "木曽川などの洪水、内水、避難所・避難場所"],
  },
  datasets: [
    {
      id: "population", group: "人口・世帯", title: "江南市の人口推移", period: "1990〜2025年・国勢調査",
      unit: "人", axisUnit: "万人", factor: 10000, range: [90000, 102000], step: 3000, column: "調査年",
      labels: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025],
      series: [{name: "総人口", values: [93837, 95521, 97923, 99055, 99730, 98359, 98255, 94138]}],
      refs: ["history", "census"], note: "各年10月1日現在の国勢調査人口。縦軸は9万人から表示。",
      callout: "2020年から4,117人減", insight: "掲載期間の人口は2010年の99,730人を頂点に減少し、2025年には94,138人でした。人口と世帯数では動きが異なります。", policy: "settlement"
    },
    {
      id: "households", group: "人口・世帯", title: "国勢調査の総世帯数", period: "1990〜2025年・国勢調査",
      unit: "世帯", range: [25000, 42500], step: 2500, column: "調査年",
      labels: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2025],
      series: [{name: "総世帯数", values: [27989, 29870, 32265, 34239, 35768, 37130, 38697, 39810]}],
      refs: ["history", "census"], note: "各年10月1日、一般世帯と施設等の世帯を含む総数。縦軸は2万5,000世帯から表示。",
      callout: "5年間で1,113世帯増", insight: "2020〜2025年に人口は4.2％減り、世帯数は2.9％増えました。住宅、防災、ごみ収集などは世帯数、構成、立地も踏まえて需要を見通す必要があります。", policy: "housing-policy"
    },
    {
      id: "movement", group: "人口・世帯", title: "自然増減・社会増減", period: "2020〜2024年度・住民基本台帳",
      unit: "人", range: [-1000, 500], step: 250, column: "年度",
      labels: [2020, 2021, 2022, 2023, 2024],
      series: [
        {name: "自然増減", values: [-427, -529, -690, -683, -737]},
        {name: "社会増減", pattern: "8 5", values: [-129, -82, 109, 287, 279]},
      ],
      refs: ["history"], note: "自然増減は出生から死亡を差し引いた値。社会増減は転入、転出に加え、その他の増減を含みます。",
      callout: "2024年度は自然減737人", insight: "2024年度は社会増279人で、自然減を補い切れませんでした。年代や居住地区による転出入の違いを見ないと、必要な支援の対象は分かりません。", policy: "settlement"
    },
    {
      id: "age", group: "人口・世帯", title: "年齢3区分別の人口", period: "2025年10月1日・国勢調査",
      unit: "人", axisUnit: "万人", factor: 10000, kind: "bar", range: [0, 60000], step: 15000, column: "年齢区分",
      labels: ["0〜14歳", "15〜64歳", "65歳以上"],
      series: [{name: "人口", values: [10300, 55865, 27964]}],
      refs: ["age", "census"], note: "不詳補完後も年齢不詳9人が残り、3区分の合計は総人口94,138人と一致しません。",
      callout: "65歳以上は約3割", insight: "65歳以上は27,964人、0〜14歳は10,300人です。通院・買い物の移動支援と、若い世帯が使いやすい子育てサービスの配置を地区単位で検討します。", policy: "mobility"
    },
    {
      id: "transit", group: "交通・住宅", title: "いこまいCAR予約便の登録者と利用者", period: "2019〜2025年度・江南市の利用状況",
      unit: "人", range: [0, 12000], step: 3000, column: "年度",
      labels: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      series: [
        {name: "年度末登録者数", values: [8398, 8501, 8637, 8788, 8881, 9089, 9990]},
        {name: "実際に利用した登録者数", pattern: "8 5", values: [2405, 2118, 2351, 2408, 2455, 2475, 2646]},
      ],
      refs: ["transit", "transitAudit"], note: "利用者数は登録者のうち年度内に利用した人数。延べ利用回数や利用便数とは異なります。",
      callout: "2025年度の利用者は前年比6.9％増", insight: "市の自己評価では登録者・利用便数に加え市の負担も増加傾向です。迎車料金の負担方法や、福祉タクシー助成との並行登録などの変更も踏まえ、移動の確保と費用を確認します。", policy: "mobility"
    },
    {
      id: "housing", group: "交通・住宅", title: "江南市の空き家率", period: "2003〜2023年・住宅・土地統計調査",
      unit: "％", digits: 1, range: [0, 12], step: 3, column: "調査年",
      labels: [2003, 2008, 2013, 2018, 2023],
      series: [
        {name: "空き家率", values: [8.0, 7.4, 9.2, 9.4, 10.5]},
        {name: "賃貸・売却用と二次的住宅を除く空き家率", pattern: "8 5", values: [3.5, 4.0, 3.7, 4.0, 4.5]},
      ],
      refs: ["housing", "housingPlan"], note: "総住宅数を分母とした割合。住宅・土地統計調査の標本推計で、戸数や割合には丸めがあります。",
      callout: "2023年の空き家は4,570戸", insight: "2018年より670戸増加。賃貸・売却用や二次的住宅を除く空き家は1,960戸で、所有者が管理や活用の方針を決められる仕組みが重要です。", policy: "housing-policy"
    },
    {
      id: "finance", group: "財政・公共施設", title: "経常収支比率", period: "2020〜2024年度・普通会計決算",
      unit: "％", digits: 1, range: [75, 100], step: 5, column: "年度",
      labels: [2020, 2021, 2022, 2023, 2024],
      series: [{name: "経常収支比率", values: [90.1, 82.5, 85.3, 93.8, 90.0]}],
      refs: ["finance", "financeOpinion", "accounts"], note: "監査委員の審査意見書に掲載の普通会計指標。縦軸は75％から表示。2025年度の決算書は「決算書・事業報告書」から参照できます。",
      callout: "2024年度は90.0％", insight: "2023年度から3.8ポイント低下しました。監査委員は社会保障費の増加や公共施設の老朽化対策を見据え、事業の優先度を見極めるよう求めています。", policy: "assets-policy"
    },
    {
      id: "facilities", group: "財政・公共施設", title: "公共施設の延床面積", period: "2017〜2022年度各4月・総合管理計画対象施設",
      unit: "㎡", axisUnit: "万㎡", factor: 10000, digits: 2, range: [200000, 220000], step: 5000, column: "年度",
      labels: [2017, 2018, 2019, 2020, 2021, 2022],
      series: [{name: "延床面積", values: [207745.3, 217480.9, 212455.2, 212455.2, 211954.2, 211406.68]}],
      refs: ["assets", "assetsPlan"], note: "延床面積が30㎡未満の施設と公営事業会計に属する施設を除く。縦軸は20万㎡から表示。",
      callout: "2022年度は約21.1万㎡", insight: "建物の面積だけでは、必要な改修額や市民に届くサービスを測れません。施設別の長寿命化と、移動しやすい場所への機能集約を一緒に検討します。", policy: "assets-policy"
    },
    {
      id: "economy", group: "産業・雇用", title: "名目市町内総生産の地域比較", period: "2023年度・愛知県市町村民経済計算",
      unit: "百万円", axisUnit: "億円", factor: 100, kind: "bar", range: [0, 1500000], step: 500000, column: "市町",
      labels: ["江南市", "一宮市", "小牧市", "岩倉市", "大口町", "扶桑町"],
      series: [{name: "名目総生産", values: [245628, 1129392, 1388038, 125552, 300489, 94696]}],
      refs: ["economy", "economyIndex"], note: "各市町の区域内で生み出された付加価値の合計。自治体の人口や産業構成の違いを含む名目の総額です。",
      callout: "江南市は約2,456億円", insight: "県推計では江南市の名目総生産は前年度比6.9％増です。通勤先や事業所立地が市境をまたぐため、域内の生産額に加えて住民の通勤や市内の雇用も確認します。", policy: "jobs-policy"
    },
    {
      id: "waste", group: "環境・防災", title: "家庭系可燃ごみ排出量の実績と目標", period: "2023年度実績・2030年度および2034年度の市目標",
      unit: "t", kind: "bar", range: [0, 15000], step: 5000, column: "区分",
      labels: ["2023実績", "2030目標", "2034目標"],
      series: [{name: "家庭系可燃ごみ", values: [13541, 12777, 12597]}],
      refs: ["waste", "jointWaste"], note: "市ごみ処理基本計画の家庭系可燃ごみ。2030・2034年度は実績や推計ではなく計画目標。",
      callout: "2034年度の目標は12,597t", insight: "2023年度実績から944tの削減を目指します。2028年4月稼働予定の広域処理施設とあわせ、発生量、資源化、収集時の負担を追う必要があります。", policy: "waste-policy"
    },
  ],
  peers: [
    ["江南市", "愛知県", 98255, 94138],
    ["一宮市", "愛知県", 380073, 368788],
    ["小牧市", "愛知県", 148831, 144828],
    ["岩倉市", "愛知県", 47983, 47393],
    ["大口町", "愛知県", 24305, 23524],
    ["扶桑町", "愛知県", 34133, 34132],
    ["各務原市", "岐阜県", 144521, 141136],
  ],
  peerNote: "江南市と、周辺の一宮市・小牧市・岩倉市・大口町・扶桑町、木曽川の対岸にある各務原市の国勢調査人口を比べます。",
  peerRefs: ["census", "national", "gifu2020"],
  policies: [
    {
      id: "settlement", category: "人口・子育て", title: "駅周辺と各地区で子育てサービスの使いやすさを測る",
      evidence: "市の人口ビジョンは人口減少や経済縮小への対応を掲げ、子ども・子育て支援事業計画は教育・保育の提供体制を示しています。2024年度は出生485人、死亡1,222人で自然減737人でした。",
      action: "江南・布袋両駅の生活圏とそれ以外の地区で、保育、学童、送迎、通勤の時間を調べます。子育て支援を追加する場合は、希望する園に通えるか、徒歩や公共交通でも使えるかを条件に含めます。",
      trial: "子育て部門と交通部門が、就学前児童がいる世帯を対象に、申込時点の希望時間と実際の利用時間を地区別に集計。空き枠の案内や延長利用の試行を1年度実施します。",
      measure: "地区別の年齢別転入・転出、希望する時間帯に利用できた割合、送迎にかかる時間、試行の追加費用。",
      caveat: "人口動態は住民基本台帳、総人口の比較は国勢調査。指標ごとの調査対象と日付をそろえて見ます。",
      refs: ["vision", "child", "history", "census"],
    },
    {
      id: "mobility", category: "交通・福祉", title: "北部の通院・買い物を支える乗り継ぎを試す",
      evidence: "市の2025年度自己評価は公共交通全体の利用減を挙げ、予約便について乗継拠点を活用する方式への見直しも検討しています。",
      action: "江南厚生病院、江南駅、買い物先を結ぶ交通の到着・出発時刻をそろえ、北部の移動需要をもとに予約交通や路線バスとの乗り継ぎを試します。移動能力に応じて自宅からの移動も確保します。",
      trial: "市、病院、バス・タクシー事業者が、予約できなかった便や通院前後の空き時間を匿名で集計。北部で拠点への接続便を限定的に試行します。",
      measure: "希望時間に予約できた割合、乗り継ぎと全行程の時間、利用者1人当たり公費、外出できた日数。",
      caveat: "登録者数と利用者数、利用便数は別の指標。移動困難者に利用しやすいかも併せて評価します。",
      refs: ["transitPlan", "transit", "transitAudit", "age"],
    },
    {
      id: "housing-policy", category: "住宅・防災", title: "空き家の活用・管理・除却を早い段階で選べるようにする",
      evidence: "市は空き家の問い合わせや苦情の増加、管理不全による生活環境への影響を課題としています。2023年の空き家率は10.5％でした。",
      action: "相続や高齢者の住み替えの段階から、住宅・福祉・不動産の相談先を一つの案内にまとめます。活用の判断には、交通の使いやすさ、住宅の安全性、浸水リスクを使います。",
      trial: "空家等対策協議会の関係機関と、相談時点から意向確認、管理契約、成約、除却までの所要日数を、地区別に試験集計します。",
      measure: "相談後3か月以内に方針が決まった割合、管理改善や流通につながった戸数、再相談・苦情件数。",
      caveat: "住宅・土地統計調査の空き家数は標本推計です。個別住宅には所有者の意向と現地確認が必要です。",
      refs: ["housing", "housingPlan", "hazard", "census"],
    },
    {
      id: "assets-policy", category: "財政・公共施設", title: "建物の更新費と利用者が受ける影響を公開する",
      evidence: "市は更新・統廃合・長寿命化を総合管理計画に位置づけ、監査委員は老朽化対策などを見据えた重点配分を求めています。",
      action: "施設ごとに改修時期、今後の維持更新費、利用目的、移動に要する時間を公開します。集約を検討するときは代替施設の開館時間や利用可能な枠も比べます。",
      trial: "更新期を迎える施設群を対象に、現地維持、複合化、共同利用の費用と運営条件を比較し、地区の利用者と近隣自治体の意見を確認します。",
      measure: "10年間の更新費、利用枠と利用率、代替施設までの移動時間、耐震や老朽化対応の進捗。",
      caveat: "経常収支比率の単年度の上下には収入や費用構成の変化も影響します。基金、負債、複数年度費用も確認します。",
      refs: ["assets", "assetsPlan", "finance", "financeOpinion", "accounts"],
    },
    {
      id: "jobs-policy", category: "産業・雇用", title: "近隣の仕事と市内の生活をつなぐ",
      evidence: "市の総合戦略は人口減少に伴う経済縮小への対応を掲げます。2023年度の名目市町内総生産は江南市約2,456億円、小牧市約1兆3,880億円で、生活圏内でも産業の規模は異なります。",
      action: "近隣市町、商工団体、企業と協力し、地元企業の採用や技能研修、通勤支援を小規模に試します。通勤手段を持たない求職者や、子育てと仕事を両立したい層にも届く形にします。",
      trial: "希望者・事業者の参加を募り、駅から職場までのアクセスと、採用後に仕事を続けられた条件を確認します。",
      measure: "参加企業の採用件数と半年後の継続率、公共交通等で通える職場数、通勤時間、支援費用。",
      caveat: "市内総生産は市域内の生産活動を表します。個々の住民の所得や求人の質は雇用等の指標で確認します。",
      refs: ["vision", "economy", "economyIndex", "stats"],
    },
    {
      id: "waste-policy", category: "環境・広域連携", title: "広域処理への移行に合わせてごみの発生を減らす",
      evidence: "市の基本計画は減量・資源化に加え、年齢や世帯構成に応じた分別収集を課題にしています。犬山市・江南市・大口町・扶桑町の新施設は2028年4月稼働予定です。",
      action: "共同処理施設への移行に向け、家庭には食品ロスと資源分別、事業所には紙類などの資源回収を地区で試行します。市境をまたぐ搬入ルートや排出困難世帯への支援も合わせて確かめます。",
      trial: "組合と4市町で搬入量、組成、収集運搬費の集計方法を合わせ、先行地区での取り組み前後を調べます。",
      measure: "一人一日当たり家庭系可燃ごみ、可燃ごみに含まれる資源の割合、搬入量、収集支援の利用と費用。",
      caveat: "2023年度は計画の基準実績。2030・2034年度の値は市の削減目標です。",
      refs: ["waste", "jointWaste"],
    },
  ],
};
