import styles from "./page.module.css";
import NoneImageLayout from "@/components/NoneImageLayout";
import type { Metadata } from "next";

import JsonLd from "@/components/JsonLd";

import {
  organizationSchema,
  companyProfileSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "会社概要",
  description: "株式会社プロジェクトホープの会社概要",
  alternates: {
    canonical: "/company-profile",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={companyProfileSchema} />

      <NoneImageLayout footer={false}>
        <section className={styles.section} aria-labelledby="company-profile-title">
          <h1 id="company-profile-title" className={styles.title}>会社概要</h1>

          <dl className={styles.profile}>
            <div className={styles.row}>
              <dt>会社名</dt>
              <dd>株式会社プロジェクトホープ</dd>
            </div>
            <div className={styles.row}>
              <dt>代表者名</dt>
              <dd>吉岡 紀征希</dd>
            </div>
            <div className={styles.row}>
              <dt>設立年月日</dt>
              <dd><time dateTime="2025-04-01">2025年4月1日</time></dd>
            </div>
            <div className={styles.row}>
              <dt>資本金</dt>
              <dd>100万円</dd>
            </div>
            <div className={styles.row}>
              <dt>事業内容</dt>
              <dd>
                <ul>
                  <li>介護支援サービス</li>
                  <li>便利屋業</li>
                  <li>居宅支援事業所</li>
                </ul>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>お問い合わせ</dt>
              <dd>
                <ul className={styles.contacts}>
                  <li>電話 <a href="tel:0727663998">072-766-3998</a></li>
                  <li>携帯 <a href="tel:09044836089">090-4483-6089</a></li>
                  <li>メール <a href="mailto:hoopd@projectcom.biz">hoopd@projectcom.biz</a></li>
                </ul>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>受付時間</dt>
              <dd><time dateTime="09:00">9時</time>～<time dateTime="18:00">18時</time></dd>
            </div>
            <div className={styles.row}>
              <dt>取引銀行</dt>
              <dd>尼崎信用銀行 多田支店</dd>
            </div>
            <div className={styles.row}>
              <dt>関連会社</dt>
              <dd>
                <ul>
                  <li>株式会社ユニバーサルカレントジャパン</li>
                  <li>便利屋なんでーも</li>
                </ul>
              </dd>
            </div>
          </dl>
        </section>
      </NoneImageLayout>
    </>
  );
}
