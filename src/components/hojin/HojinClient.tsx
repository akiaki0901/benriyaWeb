"use client";

import { Zen_Old_Mincho } from "next/font/google";
import About from "./About";
import CanDo from "./CanDo";
import ContactCTA from "./ContactCTA";
import PriceRange from "./PriceRange";
import Reasons1 from "./Reasons1";
import Reasons2 from "./Reasons2";
import RequestFlow from "./RequestFlow";
import TopContent from "./TopContent";
import Zirei from "./Zirei";
import styles from "./hojin.module.css";

const mincho = Zen_Old_Mincho({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-zen-old-mincho",
});

export default function HojinClient() {
  return (
    <main className={`${styles.page} ${mincho.variable}`}>
      <TopContent />

      <section className={styles.atlasIntro}>
        <span>施設総合サービス</span>
        <h1>アトラス</h1>
      </section>

      <Zirei />
      <CanDo />
      <Reasons1/>
      <About />
      <PriceRange />
      <Reasons2 />
      <RequestFlow />
      <ContactCTA />
    </main>
  );
}
