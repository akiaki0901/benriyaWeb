import NoneImageLayout from "@/components/NoneImageLayout";
import { ReservationClient } from "@/components/reservation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ご予約ページ",

  description:
    "プロジェクトホープに予約メールを送れます。",

  alternates: {
    canonical: "/reservation",
  },
};

export default function Home() {
  return (
    <NoneImageLayout>
      <ReservationClient/>
    </NoneImageLayout>
  );
}