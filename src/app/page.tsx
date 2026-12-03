import Pagelayout from "@/components/Pagelayout";
import HomeClient from "@/components/home";

import JsonLd from "@/components/JsonLd";

import {
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

export const metadata={
  title: "プロジェクトホープ | トップ",
  description: "困ったときの吉岡便利屋!どんなことでも相談ください!!"
}

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      
      <Pagelayout
        background="/background/home.webp"
      >
        <div style={{minHeight:"85vh",
          display:"flex",
          justifyContent:"center"
        }}>
          <HomeClient/>
        </div>
      </Pagelayout>
    </>
    
  );
}
