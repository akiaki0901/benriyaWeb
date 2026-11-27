
import NoneImageLayout from "@/components/NoneImageLayout";
import KojinClient from "@/components/kojin";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "個人のお客様向けサービス",

  description:
    "家財整理、生前整理、空き家管理など、住まいと暮らしをサポートする個人向けサービスをご紹介します。",

  alternates: {
    canonical: "/personal",
  },
};


export default function Home() {
  return (
    <NoneImageLayout>
      <KojinClient/>
    </NoneImageLayout>
  );
}