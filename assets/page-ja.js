window.localizePage = function localizePage(jp) {
  jp.about.description = "ThinkInnov Solution NEXGEN Technology（KK）は、インドのThinkInnov Solution Technologies Pvt. Ltd.と日本のNEXGENによる合弁会社です。デジタルエンジニアリング、テクノロジー、ビジネス変革の専門性を組み合わせています。";
  jp.about.title = "会社概要";
  jp.about.intro = "ThinkInnov Solution NEXGEN Technologyは、ThinkInnov SolutionsとNEXGENによる2026年設立の日本合弁会社です。<span class=\"mob-break\"></span>2026年、東京で設立されました。<span class=\"mob-break\"></span>ThinkInnov Solutionsは11年以上、<span class=\"mob-break\"></span>NEXGENは<span class=\"mob-break\"></span>12年以上の経験があります。";
  jp.about.sections[0].title = "私たちについて";
  jp.about.sections[0].headline = "日本における<span class=\"mark\">PLM</span>と<wbr><span class=\"mark\">デジタルエンジニアリング</span><wbr>のパートナーです。";
  jp.about.sections[0].badge = "2026年設立 · 東京";
  jp.about.sections[0].photoAlt = "オフィスでのThinkInnov Solution NEXGEN Technologyのチーム";
  jp.about.sections[0].paragraphs = [
    "ThinkInnov Solution NEXGEN Technology（KK）は、インドのThinkInnov Solution Technologies Pvt. Ltd.と、日本のNEXGENによる合弁会社です。デジタルエンジニアリング、テクノロジー、ビジネス変革の専門性を組み合わせています。",
    "ThinkInnov Solution Technologies Pvt. Ltd.は、PLM、デジタルエンジニアリング、製品設計、シミュレーション、製造ソリューション、エンタープライズエンジニアリングサービスで11年以上の経験があります。",
    "NEXGENは、12年以上の経験と日本での確かなプレゼンスを持ち、ITコンサルティング、ソフトウェア開発、クラウド、AI、IoT、SAP、エンジニアリングサービス、ビジネス変革の能力を担います。",
    "私たちは、製品設計とエンジニアリングから、PLM、シミュレーション、製造、ソフトウェア開発、システム連携、定着まで、統合されたデジタルエンジニアリングとテクノロジーのソリューションを提供します。",
    "確かな技術力と現地市場への理解により、日本企業のイノベーションの加速、業務効率の向上、デジタルトランスフォーメーションの目標達成を支えます。"
  ];
  jp.about.sections[0].parents[0][3] = "年以上";
  jp.about.sections[0].parents[0][5] = "PLM、デジタルエンジニアリング、製品設計、シミュレーション、製造ソリューション。";
  jp.about.sections[0].parents[1][3] = "年以上";
  jp.about.sections[0].parents[1][5] = "日本でのITコンサルティング、ソフトウェア開発、クラウド、AI、IoT、SAP、ビジネス変革。";
  const think = '<a class="partner-link" href="https://www.thinkinnovsolution.com/" target="_blank" rel="noopener">ThinkInnov Solutions</a>';
  const legal = '<a class="partner-link" href="https://www.thinkinnovsolution.com/" target="_blank" rel="noopener">ThinkInnov Solution Technologies Pvt. Ltd.</a>';
  const nex = '<a class="partner-link" href="https://www.nexgen-global.com/" target="_blank" rel="noopener">NEXGEN</a>';
  jp.about.sections[1].title = "ビジョン・ミッション・価値観";
  jp.about.sections[1].cards = [
    ["ビジョン", "企業のお客様に、革新的で品質の高いソリューションを提供します。"],
    ["ミッション", "製品ライフサイクルで得た知識を革新的なデジタルソリューションで再活用し、お客様がより多く、より速くイノベーションできるよう支援します。"],
    ["価値観", "Head, Heart and Hand（頭・心・手）。明確な考え、誠実な姿勢、着実な実行を、お客様とチーム、合弁会社の仕事に生かします。"]
  ];
  jp.about.sections[2].title = "ギャラリー";
  jp.about.sections[2].text = "ThinkInnov Solution NEXGEN Technologyの空間、協業、仕事の様子です。";
  jp.about.sections[3].title = "経営陣";
  jp.about.sections[3].text = "";
  const leaderNamesJa = {
    "Mohan Govindasamy": "ゴビンダサミ モハン（Mohan Govindasamy）",
    "Rajeshkumar Sankarlingam": "サンカラリンガム ラジェシュクマル（Rajeshkumar Sankarlingam）",
    "Bala Sabari Dhandapani": "バラサバリダンダパニ（Bala Sabari Dhandapani）",
    "Kazuyuki Ienaga": "家永 数行（Kazuyuki Ienaga）",
    "Taku Ebuchi": "江渕 拓（Taku Ebuchi）",
    "Masao Hayakawa": "早川 正夫（Masao Hayakawa）"
  };
  jp.about.sections[3].leaders.forEach((leader) => {
    leader[2] = window.jpText[leader[2]] || leader[2];
    if (leaderNamesJa[leader[1]]) leader[1] = leaderNamesJa[leader[1]];
  });
  jp.plm.description = "スタートアップから大企業まで使えるPLMです。既存の工程を理解し、小さい企業にも実用的にします。";
  jp.plm.title = "誰でも使えるPLM";
  jp.plm.kicker = "";
  jp.plm.tagline = "小さなスタートアップから<span class=\"mob-break\"></span>グローバル企業まで使える、<span class=\"mob-break\"></span>スマートなPLMツールです。";
  jp.plm.heroSubtitle = "私たちは、製品ライフサイクル管理（PLM）は、中小企業、小規模事業者、大企業を含む、あらゆる規模の企業が使えるべきだと考えています。";
  jp.plm.intro = "従来、PLMは大企業向けの仕組みと見られてきました。ThinkInnov Solution NEXGEN Technologyは、既存の工程を理解したうえで、より小さい企業にも手の届く実用的なものにします。";
  jp.plm.sections[0].title = "PLMの導入形態";
  jp.plm.sections[0].text = "チームに合う運用の形を選べます。";
  jp.plm.sections[0].cards = [
    ["オンプレミス", "自社ITチームでPLMソフトウェアをホスト、管理、サポートできます。"],
    ["クラウド", "クラウドプロバイダーを選択し、自社ITチームで管理できます。"],
    ["Siemens SaaSクラウド", "SaaSとして素早く開始でき、運用、保守、アップグレードも含まれます。"]
  ];
  jp.plm.sections[1].title = "PLMの利点";
  jp.plm.sections[1].text = "PLMソフトウェアにより、市場投入までの時間、品質、持続性、効率、コストを、より確かな判断で改善できます。";
  jp.plm.sections[1].cards = [
    ["つなぐ", "製品とプロセスの情報を集め、別々のシステムやデータベースに分かれた知識をつなぎます。"],
    ["同期する", "関係者が製品データを探し、共有し、再活用し、プロセスを同期し、自動化できるようにします。"],
    ["統合する", "システムとサブシステムを統合し、後工程の問題を減らし、最初から正確な製品定義をつくります。"],
    ["協業する", "領域とチームを越えて協業し、複雑さに対応し、製品判断とイノベーションを速くします。"]
  ];
  jp.plm.sections[2].title = "製品開発の流れを整える";
  jp.plm.sections[2].text = "PLMは、イノベーション、協業、製品品質を支えます。スタートアップからグローバル企業まで、構想から市場までの製品の流れを管理できます。";
  jp.plm.sections[3].title = "PLMを選ぶ理由";
  jp.plm.sections[3].text = "市場投入を速くする。運用コストを下げる。資源の効率を高める。";
  jp.plm.sections[4].title = "あらゆる規模の企業へのPLM";
  jp.plm.sections[4].cards = [
    ["スタートアップ", "製品データを整え、協業し、品質を守り、全体を追えます。"],
    ["中小企業", "データ管理を簡素化し、コミュニケーションをよくし、市場投入を速めます。"],
    ["大企業", "全体の見える化、グローバルな協業、コンプライアンスとリスク管理、規模に応じたイノベーションです。"]
  ];
  jp.plm.sections[5].title = "新製品開発プロセス";
  jp.plm.sections[5].text = "誰でも使えるPLMは、構想から事業化まで、新製品開発をより協業的で、整理され、無駄の少ない形に導くためのものです。";
  jp.plm.sections[5].cards = [
    ["構想を整える", "アイデアを残し、製品判断までの道筋を繰り返せる形にします。"],
    ["一緒に設計する", "設計、レビュー、製品定義を共有できる場をつくります。"],
    ["進捗を追う", "マイルストーンと上市の準備を追えます。"],
    ["品質管理", "開発の過程で、品質管理をまとめて行えます。"]
  ];
  jp.plm.sections[6].title = "PLMにThinkInnov Solution NEXGEN Technologyを選ぶ理由";
  jp.plm.sections[6].text = "初めての製品でも、複雑なグローバルな仕事でも、運用の形に合わせ、より良い製品をより速く届けるための取り組みです。";
  jp.plm.sections[6].cards = [
    ["導入と統合", "業界と既存の工程に合わせたPLMです。ERP、CAD、その他の業務システムとの統合を含み、ライフサイクルを通じてデータを正確に保ちます。"],
    ["事業上の効果", "市場投入の短縮、製品品質、コスト削減、イノベーション、規制対応、コスト管理、サプライチェーンの協業です。"],
    ["協業とコミュニケーション", "部門を越えた協業、リアルタイムの情報共有、タスク管理で、チームの足並みをそろえます。"]
  ];

  jp.icx.title = "Intelligence Center Xが重要な理由";
  jp.icx.kicker = "";
  jp.icx.description = "Intelligence Center Xは、エンジニアリング、オペレーション、事業のデータをつなぎ、人とAIエージェントが同じ製品と工場の姿を見て動けるようにします。";
  jp.icx.bannerBenefits = ["より賢い判断", "より高い生産性", "より大きな俊敏性", "持続可能な成長"];
  jp.icx.sections[0].title = "仕事の全体像";
  jp.icx.sections[0].paragraphs = [
    "AIが価値を生むのは、人、データ、アプリ、ガバナンスが一体となって機能するときです",
    "SiemensのIntelligence Center Xは、メーカーがすでに持っているエンジニアリング、オペレーション、事業の記録をつなぎます。人とAIエージェントは、分断されたファイルから推測するのではなく、その共有された姿に基づいて動きます。",
    "狙いは、問題をより早く見つけ、既存の情報を行動に変えることです。別のデータ置き場を新たに作る必要はありません。"
  ];
  jp.icx.sections[0].outLink[0] = "Siemens Intelligence Center Xを見る";
  jp.icx.sections[1].title = "人 + AIの知能 = より賢い働き方";
  jp.icx.sections[1].text = "主導するのは人です。AIエージェントはつながった仕事を助け、より多くを見て、より早く動ける働き方になります。";

  jp.services.description = "PLMとデジタルエンジニアリングのコンサルティング、導入、継続支援です。";
  jp.services.title = "サービス";
  jp.services.kicker = "コンサルティングから定着まで";
  jp.services.intro = "スタートアップから大企業まで、<span class=\"mob-break\"></span>適切な<span class=\"ja-keep\">ソフトウェア</span>の選定、<span class=\"mob-break\"></span>導入、定着を支援します。";
  jp.services.sections[0].title = "サービス";
  jp.services.sections[0].text = "";
  jp.services.sections[0].services = [
    ["導入前", [["コンサルティング", ["戦略ビジネスコンサルティング", "業務プロセスの再設計", "ソリューション評価コンサルティング"]], ["営業", ["ソリューションマッピング", "サービスポジショニング", "概念実証"]], ["先進サービス", ["クラウド移行とアップグレード", "教育によるユーザー定着"]]]],
    ["導入", [["開発", ["ソリューションアーキテクチャ", "技術アーキテクチャ", "プロジェクト管理", "カスタマイズ", "コンフィグレーション"]], ["性能最適化", ["性能チューニング"]], ["インフラ管理", ["展開アーキテクチャ", "システムセットアップ"]]]],
    ["導入後", [["継続支援", []], ["サポート", ["L1サポート", "L2サポート", "L3サポート"]], ["機能強化", ["要件分析", "設計", "開発", "受入テスト", "本番環境に向けた開発"]]]]
  ];

  jp["digital-transformation"].description = "製品データ成熟度モデルと、つながる製品データによるデジタルトランスフォーメーションです。";
  jp["digital-transformation"].title = "デジタルトランスフォーメーション";
  jp["digital-transformation"].kicker = "デジタルを進める";
  jp["digital-transformation"].intro = "製品データ成熟度モデルによる<span class=\"mob-break\"></span>戦略と<span class=\"ja-keep\">ロードマップ</span>、<span class=\"mob-break\"></span>つながる製品データ基盤で<span class=\"mob-break\"></span><span class=\"ja-keep\">デジタルトランスフォーメーション</span><span class=\"mob-break\"></span>を支えます。";
  jp["digital-transformation"].sections[0].title = "製品データ成熟度モデル";
  jp["digital-transformation"].sections[0].text = "PDMMは、企業が管理する製品データの成熟度を定義し、PLMの戦略とロードマップづくりを助けます。";
  jp["digital-transformation"].sections[0].cards = [
    ["PDMM L1", "システム定義。製品のために集め、管理すべきデータと情報を定めます。"],
    ["PDMM L2", "システムからデジタルへ。構造化され、つながったデータ管理の土台です。"],
    ["PDMM L3", "拡張知能の基盤。既存の製品データを活かし、市場投入までの時間とコストを下げます。"],
    ["PDMM L4", "イノベーション基盤。製品に必要な機能の組み合わせを支える、エンジニアリング起点の予測層です。"]
  ];
  jp["digital-transformation"].sections[1].title = "デジタルで得られること";
  jp["digital-transformation"].sections[1].cards = [
    ["クローズドループ設計", "製品データと品質のフィードバックを、再活用できるデジタルスレッドにつなぎます。"],
    ["プロセスデータ", "プロセスの知識を構造化し、より速くよい判断ができるようにします。"],
    ["予測するイノベーション", "拡張知能でパターンを見つけ、製品の選択をよくします。"]
  ];

  jp.products.description = "東京のThinkInnov Solution NEXGEN Technologyが扱うSiemens Designcenter NX、Solid Edge、Simcenter、Capital、Teamcenter、Tecnomatix、Mendixです。";
  jp.products.title = "製品";
  jp.products.kicker = "";
  jp.products.intro = "設計、<span class=\"ja-keep\">シミュレーション</span>、<span class=\"mob-break\"></span><span class=\"ja-keep\">ライフサイクル管理</span>、製造、<span class=\"mob-break\"></span>ローコードのための<span class=\"mob-break\"></span>Siemens製品です。";
  jp.products.sections[0].title = "製品カタログ";
  jp.products.sections[0].cards = [
    ["Designcenter NX", "設計ソリューション"],
    ["Designcenter Solid Edge", "3Dモデリング"],
    ["Simcenter", "シミュレーション"],
    ["Capital", "電気設計"],
    ["Teamcenter", "ライフサイクル管理"],
    ["Tecnomatix", "プロセス自動化"],
    ["Mendix", "ローコード開発"]
  ];

  jp.solutions.description = "CAD、CAM、CAE、PLM、ALM、デジタルツイン、デジタルスレッド、製造、Mendix、SAP、産業サイバーセキュリティです。";
  jp.solutions.title = "ソリューション";
  jp.solutions.kicker = "エンジニアリングの成果";
  jp.solutions.intro = "各項目は該当するSiemensのページへ<span class=\"mob-break\"></span>移動します。<span class=\"mob-break\"></span>合弁会社の能力としてこのページ内で<span class=\"mob-break\"></span>説明するテーマは、<span class=\"mob-break\"></span>該当する節を開きます。";
  jp.solutions.sections[0].title = "ソリューション一覧";
  jp.solutions.sections[0].cards = jp.solutions.sections[0].cards.map(([title, body, href]) => [window.jpText[title] || title, window.jpText[body] || body, href]);

  jp.industries.description = "自動車、航空宇宙、電子、船舶、消費財、バッテリー、産業機械向けのPLMです。";
  jp.industries.title = "業界";
  jp.industries.kicker = "業界別PLM";
  jp.industries.intro = "イノベーションと<span class=\"mob-break\"></span><span class=\"ja-keep\">デジタルトランスフォーメーション</span>を支える、<span class=\"mob-break\"></span>業界別のPLMです。";
  jp.industries.sections[0].title = "業界別PLM";
  const industryTitles = [
    "部品メーカー向けPLM",
    "PDMからPLMへ",
    "Teamcenter X（航空宇宙・防衛）",
    "Teamcenter X（産業機械）",
    "Teamcenter X（自動車）",
    "Teamcenter X（バッテリー）",
    "Teamcenter X（バッテリー製造装置）",
    "Teamcenter X（消費財）",
    "Teamcenter X（電子）",
    "Teamcenter X（船舶）",
    "Teamcenter X、クラウドSaaS型PLMの事業価値"
  ];
  const industryBodies = [
    "部品設計、再活用、取引先との協業のためのPLMの基礎です。",
    "製品データ管理から、つながるPLMの実践への移行です。",
    "規制の多い航空宇宙・防衛プログラム向けのクラウドPLMです。",
    "高度な製造エンジニアリングと産業機械向けのライフサイクル管理です。",
    "自動車の開発、協業、上市を支えるクラウドPLMです。",
    "バッテリー製品の開発を支えるクラウドPLMです。",
    "バッテリー製造装置と生産エコシステム向けのPLMです。",
    "設計から上市まで、消費財の複雑さを管理します。",
    "電子製品のライフサイクルと領域を越えた製品データです。",
    "船舶の製品開発向けPLMです。",
    "Teamcenter Xによる、クラウドSaaS型PLMの事業価値です。"
  ];
  jp.industries.sections[0].cards = industryTitles.map((title, index) => [title, industryBodies[index]]);

  const brand = jp["behind-the-brand"];
  brand.description = "ThinkInnov Solution NEXGEN Technologyは、ThinkInnov SolutionsとNEXGENによる2026年設立の日本合弁会社です。長い実績は親会社のものです。";
  brand.title = "ブランドの裏側";
  brand.intro = `ThinkInnov Solution NEXGEN Technology（KK）は、${think}と${nex}による<span class="mob-break"></span>2026年設立の<span class="mob-break"></span><span class="ja-keep">日本合弁会社</span>です。<span class="mob-break"></span>${think}は<span class="ja-keep">11年以上</span>、<span class="mob-break"></span>${nex}は<span class="mob-break"></span><span class="ja-keep">12年以上の経験があります。</span>`;
  brand.sections[0].title = "合弁会社がもたらすもの";
  brand.sections[0].text = "合弁会社は2026年の設立です。長い実績は親会社のものです。";
  brand.sections[0].problems = [
    ["合弁会社", `ThinkInnov Solution NEXGEN Technology（KK）は、${think}と${nex}を、デジタルエンジニアリング、テクノロジー、ビジネス変革で結びます。`],
    ["ThinkInnov Solutions", `PLM、デジタルエンジニアリング、製品設計、シミュレーション、製造ソリューション、エンタープライズエンジニアリングで11年以上の経験があります。登録名は${legal}です。`],
    ["NEXGEN", "日本で12年以上、ITコンサルティング、ソフトウェア開発、クラウド、AI、IoT、SAP、エンジニアリングサービス、ビジネス変革に取り組んでいます。"],
    ["お客様が受け取るもの", "製品設計とエンジニアリングから、PLM、シミュレーション、製造、ソフトウェア開発、システム連携、定着までの一体支援です。"]
  ];
  brand.sections[1].title = "チーム";
  brand.sections[1].text = "";
  brand.sections[2].team.forEach((person) => {
    person[2] = window.jpText[person[2]] || person[2];
    if (leaderNamesJa[person[1]]) person[1] = leaderNamesJa[person[1]];
  });
  brand.sections[1].team.forEach((person) => { person[2] = window.jpText[person[2]] || person[2]; });
  brand.sections[2].title = "日本チーム";
  brand.sections[2].text = "";

  jp.careers.description = "日本のThinkInnov Solution NEXGEN Technologyの採用です。具体的な募集は近日中に発表します。興味をお寄せください。";
  jp.careers.title = "採用情報";
  jp.careers.bannerLine = "未来を築く。<span class=\"mob-break\"></span>次のかたちをつくる。<span class=\"mob-break\"></span>アイデアを知的な<span class=\"mob-break\"></span>エンジニアリングソリューションに変える<span class=\"mob-break\"></span>チームの一員になりませんか。";
  jp.careers.intro = "ThinkInnov Solution NEXGEN Technology（KK）は日本の合弁会社として採用します。対象は、両社の能力であるデジタルエンジニアリング、PLM、シミュレーション、製造、ソフトウェア開発、システム連携、定着です。";
  jp.careers.sections[0].title = "日本の合弁会社で働く";
  jp.careers.sections[0].text = "日本企業を支援する役割です。ThinkInnov SolutionsはPLM、製品設計、シミュレーション、製造の経験を、NEXGENは日本でのITコンサルティング、ソフトウェア開発、クラウド、AI、IoT、SAP、ビジネス変革の経験をもたらします。";
  jp.careers.sections[0].cards = [
    ["デジタルエンジニアリング", "製品設計、エンジニアリング、シミュレーション、製造ソリューションです。"],
    ["PLMと定着", "PLM、システム連携、定着により、ライフサイクルの知識を再活用します。"],
    ["テクノロジー", "合弁会社の一部として、ソフトウェア開発、クラウド、AI、IoT、SAPを扱います。"]
  ];
  jp.careers.sections[1].title = "募集";
  jp.careers.sections[1].text = "ThinkInnov Solution NEXGEN Technology（KK）の具体的な募集は、近日中に発表します。興味をお寄せいただければ、該当する役割が決まり次第ご連絡します。";
  jp.careers.sections[1].cta = ["具体的な募集は近日中に発表します。", "興味を伝える"];

  jp.events.description = "ThinkInnov Solution NEXGEN Technologyの展示会、ウェビナー、会社のイベントです。今後の予定は近日中に発表します。";
  jp.events.title = "今後のイベント";
  jp.events.intro = "ThinkInnov Solution NEXGEN Technology（KK）の展示会、ウェビナー、会社のイベントです。";
  jp.events.sections[0].title = "今後のイベント";
  jp.events.sections[0].text = "今後のイベントは近日中に発表します。";

  jp.privacy.title = "プライバシーに関する通知";
  jp.privacy.kicker = "ThinkInnov Solution NEXGEN Technology";
  jp.privacy.description = "このウェブサイトが ThinkInnov Solution NEXGEN Technology KK に送られる情報をどのように扱うかの説明です。";
  jp.privacy.intro = "このウェブサイトが、ThinkInnov Solution NEXGEN Technology KK に送られる情報をどのように扱うかを説明します。";
  jp.privacy.sections[0].title = "このウェブサイトの運営者";
  jp.privacy.sections[0].paragraphs = [
    "このウェブサイトは、ThinkInnov Solution NEXGEN Technology KK（ThinkInnov Solution NEXGEN Technology）が運営しています。所在地は東京都中央区晴海2-1-40 晴海プライムスクエア15階です。",
    "この通知についてのご質問は、info@thinkinnovnexgen.com または 03-3525-8197 までご連絡ください。"
  ];
  jp.privacy.sections[1].title = "送信されるメッセージ";
  jp.privacy.sections[1].paragraphs = [
    "thinkinnovnexgen.co.jp のお問い合わせフォームは、メッセージを ThinkInnov Solution NEXGEN Technology の担当者へメールします。このウェブサイト上には保存しません。採用応募フォームも、このウェブサイト上にメッセージを保存しません。送信するとメールソフトが開き、宛先は info@thinkinnovnexgen.com です。そのメールはご自身で送信します。",
    "このサイトは、次に同じ言語で表示できるよう、英語か日本語かの選択をこのブラウザに保存します。"
  ];
  jp.privacy.sections[2].title = "この通知の範囲";
  jp.privacy.sections[2].paragraphs = [
    "この通知は、このウェブサイトについてのみです。ウェブサイト以外で会社が保有する記録のすべてを説明するものではありません。"
  ];

  jp.accessibility.title = "アクセシビリティ";
  jp.accessibility.kicker = "ThinkInnov Solution NEXGEN Technology";
  jp.accessibility.description = "ThinkInnov Solution NEXGEN Technologyのウェブサイトをキーボードで使う方法と、使いにくいページの連絡先です。";
  jp.accessibility.intro = "ThinkInnov Solution NEXGEN Technologyは、このウェブサイトをキーボード、スクリーンリーダー、スマートフォンから使えるようにしたいと考えています。";
  jp.accessibility.sections[0].title = "ご利用方法";
  jp.accessibility.sections[0].paragraphs = [
    "英語と日本語で読めます。言語の切り替えはヘッダーにあり、小さい画面ではメニューの中にあります。",
    "メニュー、検索、フォームはキーボードで操作できます。選択中の項目にはフォーカスリングが表示されます。Escapeキーで、開いているメニューや検索を閉じます。",
    "使いにくいページがある場合は、ページのアドレスと、行おうとしていたことを info@thinkinnovnexgen.com までお知らせください。ThinkInnov Solution NEXGEN Technology KK、東京都中央区晴海2-1-40 晴海プライムスクエア15階。"
  ];

  jp.sitemap.title = "サイトマップ";
  jp.sitemap.kicker = "ThinkInnov Solution NEXGEN Technology";
  jp.sitemap.description = "ThinkInnov Solution NEXGEN Technologyのウェブサイトにあるページです。";
  jp.sitemap.intro = "ThinkInnov Solution NEXGEN Technologyのウェブサイトにあるページです。";
  jp.sitemap.sections[0].title = "ページ";
  jp.sitemap.sections[0].links = [
    ["ホーム", "index.html"],
    ["会社概要", "about.html"],
    ["誰でも使えるPLM", "plm.html"],
    ["Intelligence Center X", "icx.html"],
    ["サービス", "services.html"],
    ["デジタルトランスフォーメーション", "digital-transformation.html"],
    ["製品", "products.html"],
    ["ソリューション", "solutions.html"],
    ["業界", "industries.html"],
    ["採用情報", "careers.html"],
    ["今後のイベント", "events.html"],
    ["お問い合わせ", "index.html#contact"],
    ["プライバシーに関する通知", "privacy.html"],
    ["アクセシビリティ", "accessibility.html"],
    ["検索", "search.html"],
    ["サイトマップ", "sitemap.html"],
    ["採用応募", "application.html"],
    ["求人詳細", "jobdetails.html"]
  ];
};
