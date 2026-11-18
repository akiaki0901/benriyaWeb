import type { IconName } from "./Icon";

export const supportItems = [
  { icon: "document", title: "ケアプラン作成支援" },
  { icon: "heart", title: "介護保険の手続き相談" },
  { icon: "people", title: "サービス事業者との連携" },
  { icon: "chat", title: "利用者様・ご家族相談支援" },
  { icon: "chart", title: "情報共有・研修サポート" },
] as const satisfies ReadonlyArray<{ icon: IconName; title: string }>;

export const benefits = [
  "専門知識と長年の経験を持った専門家に相談できる。",
  "利用者様の身体状況や生活環境を考慮しながらサービスを一緒に考える。",
  "介護サービスの手配・調整をできる。",
  "ケアプランの作成を行い、必要な支援の計画と目標を作成する。",
  "家族負担の軽減",
] as const;

export const consultations = [
  {
    question: "どのタイミングで介護保険を申請するのか分からない。",
    answer:
      "一般的には、日常生活で介護や見守りが必要になり始めたタイミングといわれています。例えば「転ぶことが増えた」、「退院後の生活が心配」、「一人で入浴することが難しくなってきた」、「物忘れが増えてきた」、「家族負担が増えてきた」などがあります。しかし、ご本人やご家族が判断が難しいという場合はお気軽にご相談ください。",
  },
  {
    question: "ケアマネをお願いすると費用はかかるの?",
    answer:
      "ケアマネジャーへの相談やケアプランの作成は基本的には無料です。介護保険制度により、費用は介護保険から支払われるため、利用者の自己負担はありません。",
  },
  {
    question: "身寄りがなく、一人暮らしでも相談できますか?",
    answer:
      "一人暮らしや身近に頼れる親族がいない方でもご相談いただけます。ご本人の生活状況や困りごとに配慮しながらサービスや支援をご相談いただけます。",
  },
  {
    question: "家族が遠方に住んでいても対応してくれますか?",
    answer:
      "もちろん対応可能です。ご家族が遠方にお住まいでも、ケアマネジャーがご本人の生活状況や希望を確認し、サービスの提案と調整を行います。ご家族とも電話などで連絡を取り合い、一緒にサポートしていきます。",
  },
] as const;

export const flows = [
  { title: "お問い合わせ・ご相談", icon: "phone" },
  { title: "介護保険の申請・サポート", icon: "document" },
  { title: "自宅への訪問/状況確認", icon: "search" },
  { title: "ケアプランの作成", icon: "clipboard" },
  { title: "介護サービスの利用開始", icon: "service" },
  { title: "定期訪問/継続サポート", icon: "refresh" },
] as const satisfies ReadonlyArray<{ title: string; icon: IconName }>;

export const services = [
  {
    title: "ケアプラン作成",
    explanation: "ご本人の身体状況や生活環境、希望に合わせた介護計画の作成。",
    icon: "clipboard",
  },
  {
    title: "介護に関する相談",
    explanation: "介護の悩みや不安、介護保険の利用方法などの相談。",
    icon: "chat",
  },
  {
    title: "医療・福祉機関との連携",
    explanation:
      "病院、地域包括支援センター、介護施設の利用方法などとの情報共有や連携。",
    icon: "hospital",
  },
  {
    title: "介護サービスの手配・調整",
    explanation: "訪問介護、デイサービス、福祉用具などの事業者との連絡・調整。",
    icon: "calendar",
  },
  {
    title: "介護保険の申請支援",
    explanation: "要介護認定の申請手続きや更新手続きのサポート。",
    icon: "document",
  },
] as const satisfies ReadonlyArray<{
  title: string;
  explanation: string;
  icon: IconName;
}>;
