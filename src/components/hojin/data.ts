import type { IconName } from "./Icon";

export type CaseItem = {
  number: string;
  title: string;
  subTitle: string;
  image: string;
  tone: "navy" | "green" | "brown";
  next?: string;
  items: readonly string[];
};

export const cases: readonly CaseItem[] = [
  {
    number: "01",
    title: "施設長・管理者の方へ",
    subTitle: "入退去・設備・緊急対応など施設運営をトータル支援",
    image: "/sisetu-tyo.webp",
    tone: "navy",
    next: "/hojin-detail",
    items: [
      "急な退去で部屋を空けたい",
      "残置物の片付け・原状回復",
      "設備の修繕・清掃・メンテナンス",
      "ゴミ屋敷状態の片付け・緊急対応",
      "イベント・人手不足のサポート",
    ],
  },
  {
    number: "02",
    title: "ケアマネジャーの方へ",
    subTitle: "利用者様・ご家族からの相談に安心して対応",
    image: "/care-manager.webp",
    tone: "green",
    next: "/care-manager",
    items: [
      "施設入居に伴う家財整理・引越し",
      "空き家の管理・片付け",
      "保険外サービス（付き添い・同行など）",
      "家族への現状説明・各種サポート",
      "相談先に困った時のパートナーとして",
    ],
  },
  {
    number: "03",
    title: "民生委員・自治体・士業の方へ",
    subTitle: "地域・相続・住まいに関する実際のお困りごとをお手伝い",
    image: "/minsei-iin.webp",
    tone: "brown",
    items: [
      "独居高齢者の生活環境のお困りごと",
      "相続に伴う家財整理・遺品整理",
      "空き家の片付け・管理",
      "行政からの依頼・地域事業のサポート",
      "士業の案件に関する現場対応のサポート",
    ],
  },
];

export const services: ReadonlyArray<{
  icon: IconName;
  title: string;
  sub: string;
}> = [
  {
    icon: "clean",
    title: "清掃・クリーニング",
    sub: "退去時の居室内クリーニングはもちろん。普通エアコンの分解清掃や業務用エアコンの分解清掃に加え、施設内のクリーニングもお受けいたします。",
  },
  {
    icon: "home",
    title: "家財整理・遺品整理",
    sub: "入居される際に手放されるご自宅の整理を行います。家具・家電・日用品などの仕分けから、貴重品や思い出の捜索、不用品の処分手配まで幅広く対応。一部屋から一軒家まるごとまで、ご本人やご家族の気持ちに寄り添いながら丁寧に整理いたします。さらに、お引越しやクリーニングとご一緒に依頼されることで、お得になります。",
  },
  {
    icon: "truck",
    title: "入、退去時の引っ越し",
    sub: "利用者様のお家から、施設へのお引越しをサポート。箱詰め、積み込み、運搬、搬入、荷解きなどお客様のニーズに合わせてお手伝いします。もちろん施設間の引っ越しも行います。",
  },
  {
    icon: "people",
    title: "介護保険外サービス",
    sub: "外出付き添いサービス/日常生活のサポート(買い物代行など)/ご家族に代わるサポート(お墓参りの代行、空き家管理の手伝いなど)/楽しみのサポート(趣味やイベントの付き添い、思い出の場所への訪問など)※車いすが乗れる車両があります。",
  },
  {
    icon: "document",
    title: "その他",
    sub: "提携している専門業者との連携で、幅広い依頼に対応可能。退去時のクリーニング、壁紙の補修なども可能です。一括でご負担も少なくご依頼いただけます。その他にも、設備の補修や増設、塗装から士業への相談にも対応させていただいております。",
  },
];

export const prices:{
  title:string;
  prices:{
    title:string;
    price:string;
    img?:string
  }[];
  sub?:string;
}[] = [
  {
    title: "クリーニング",
    prices: [
      {
        title: "一部屋",
        price:
          "30000円～ +税(エアコン分解洗浄も込み)(特殊清掃や、強い汚れは別途料金お見積り)",
      },
      { title: "普通エアコン洗浄", price: "10000円 +税" },
      { title: "業務用エアコン洗浄", price: "23000円 +税" },
      { title: "施設内クリーニング", price: "要見積もり" },
    ],
    sub: "「 現地確認のうえ個別にお見積りいたします 」",
  },
  {
    title: "軽トラックでの不用品回収",
    prices: [
      {
        title: "1台(背板付き)",
        price: "30000円 +税",
        img: "/img-hojin/truck_1.webp",
      },
      {
        title: "半分(背板なし)",
        price: "15000円 +税",
        img: "/img-hojin/truck_2.webp",
      },
      { title: "少量",
        price: "8000円 +税",
        img: "/img-hojin/truck_3.webp" },
    ],
    sub: "※冷蔵庫、洗濯機、テレビなどは別途リサイクル料金がかかります。",
  },
  {
    title: "引っ越し",
    prices: [
      {
        title: "少量のお引越し(ダンボール数箱/衣類/日用品など)",
        price: "15000円～ +税 ",
      },
      {
        title: "基本プラン(軽トラック1台分/作業員2名)",
        price: "30000円～ +税",
      },
      {
        title: "荷物が多いお引越し(軽トラック2台分/作業員2名)",
        price: "45000円～ +税 ",
      },
    ],
    sub: "※高速道路料金/有料駐車場等は別途料金。※お引越しの作業は必ず見積書を発行いたします。",
  },
] as const;

export const reasons = [
  {
    icon: "clock" as const,
    title: "迅速対応",
    text: "急なご依頼にも柔軟に対応。\n最短即日での対応も可能です。",
  },
  {
    icon: "handshake" as const,
    title: "ワンストップ対応",
    text: "複数の業者に依頼する手間なく、\nまとめてお任せいただけます。",
  },
  {
    icon: "heart" as const,
    title: "福祉の現場への理解",
    text: "介護・福祉の現場を知るからこそ、\n寄り添ったサポートができます。",
  },
  {
    icon: "people" as const,
    title: "地域の専門家と連携",
    text: "専門的な工事も信頼できる\nパートナーと協力して対応。",
  },
  {
    icon: "building" as const,
    title: "法人単位での柔軟対応",
    text: "複数施設のご要望や定期対応も\n柔軟にご提案します。",
  },
] as const;

export const steps = [
  {
    n: "01",
    title: "ご相談・お問い合わせ",
    text: "お電話・フォームより\nお気軽にご連絡ください。",
  },
  {
    n: "02",
    title: "状況の確認",
    text: "内容をお伺いし、現場や\n写真で状況を確認します。",
  },
  {
    n: "03",
    title: "ご提案・お見積り",
    text: "最適なプランとお見積りを\nご提案します。",
  },
  {
    n: "04",
    title: "作業・専門家手配",
    text: "自社または専門家と連携し、\n作業を実施します。",
  },
  {
    n: "05",
    title: "完了・アフターサポート",
    text: "完了後も安心のサポート。\n継続的なご相談も可能です。",
  },
] as const;
