import type {
  WithContext,
  Organization,
  WebSite,
  AboutPage,
  Service,
} from "schema-dts";

import { COMPANY } from "./company";
import { SITE_CONFIG } from "./siteConfig";

export const BASE_URL = new URL(SITE_CONFIG.url).origin;

// エンティティ識別子
export const SCHEMA_IDS = {
  organization: `${BASE_URL}/#organization`,
  website: `${BASE_URL}/#website`,
};

//会社情報
export const organizationSchema: WithContext<Organization> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": SCHEMA_IDS.organization,

  name: COMPANY.name,
  legalName: COMPANY.name,

  url: BASE_URL,

  slogan: COMPANY.slogan,

  foundingDate: COMPANY.foundingDate,

  telephone: COMPANY.telephone,
  email: COMPANY.email,

  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "お問い合わせ",

      telephone: COMPANY.telephone,
      email: COMPANY.email,

      availableLanguage: "ja",

      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        opens: COMPANY.receptionHours.opens,
        closes: COMPANY.receptionHours.closes,
      },
    },
    {
      "@type": "ContactPoint",
      contactType: "携帯電話でのお問い合わせ",
      telephone: COMPANY.mobilePhone,
      availableLanguage: "ja",
    },
  ],
};

//サイト情報
export const websiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SCHEMA_IDS.website,

  name: COMPANY.name,

  url: BASE_URL,

  inLanguage: "ja",
  
  publisher: {
    "@id": SCHEMA_IDS.organization,
  },
};


//会社概要ページについて
export const companyProfileSchema: WithContext<AboutPage> = {
  "@context": "https://schema.org",
  "@type": "AboutPage",

  "@id": `${BASE_URL}/company-profile#webpage`,

  url: `${BASE_URL}/company-profile`,

  name: "会社概要",

  description: `${COMPANY.name}の会社概要`,

  inLanguage: "ja",

  isPartOf: {
    "@id": SCHEMA_IDS.website,
  },

  mainEntity: {
    "@id": SCHEMA_IDS.organization,
  },
};

//サービス情報の生成関数
//ページごとに違うサービス内容を表示する
type ServiceSchemaProps = {
  id: string;
  name: string;
  path: string;
  description: string;
  serviceType?: string;
  areaServed?: string[];
};

export function createServiceSchema({
  id,
  name,
  path,
  description,
  serviceType,
  areaServed,
}: ServiceSchemaProps): WithContext<Service> {

  const url = new URL(path, BASE_URL).href;

  return {
    "@context": "https://schema.org",
    "@type": "Service",

    "@id": `${url}#service-${id}`,

    name,
    url,
    description,
    serviceType,
    areaServed,

    provider: {
      "@id": SCHEMA_IDS.organization,
    },
  };
}

//個人
export const personalServiceSchema = createServiceSchema({
  id: "personal",
  name: "個人向けサービス",
  path: "/personal",

  description:
    "家財整理、生前整理、空き家管理など、住まいと暮らしのお困りごとに対応します。",

  serviceType: "住まいと暮らしのサポート",
});

//法人
export const atlasServiceSchema = createServiceSchema({
  id: "atlas",
  name: "アトラス",
  path: "/hojin",

  description:
    "福祉施設やケアマネジャーなど、福祉に携わる方々を対象とした住まいと暮らしのサポートサービスです。",

  serviceType: "法人・福祉事業者向け支援",
});