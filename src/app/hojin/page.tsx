import HojinClient from "@/components/hojin/HojinClient";
import Pagelayout from "@/components/Pagelayout";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "施設総合サービスアトラス",

  description:
    "施設・ケアマネジャー・民生委員・自治体・士業など、福祉に携わる皆さまのパートナーとして、住まいと暮らしのあらゆるお困りごとをサポートします。",

  alternates: {
    canonical: "/hojin",
  },
};



export default function Home() {
  return (
    <Pagelayout
      background="/background/home.webp"
    >
      <div style={{minHeight:"85vh"}}>
        <HojinClient/>
      </div>
    </Pagelayout>
  );
}
