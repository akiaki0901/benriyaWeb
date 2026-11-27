
import NoneImageLayout from "@/components/NoneImageLayout";
import ConnectClient from "@/components/connect";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "居宅支援事業所コネクト",

  description:
    "ケアプラン作成・介護保険の手続き・ 関係機関との連携をサポートします。",

  alternates: {
    canonical: "/connect",
  },
};
export default function Home() {
  return (
    <NoneImageLayout>
      <ConnectClient/>
    </NoneImageLayout>
  );
}