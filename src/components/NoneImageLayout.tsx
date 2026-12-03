"use client";

import Header from "./header/Header";
import Footer from "./Footer";

export default function NoneImageLayout({
  children,
  footer = true,
}:{
  children: React.ReactNode;
  footer?:boolean
}) {
  return (
    <>
      <div className="page">
        <Header/>

        <main className="main">
          {children}
        </main>

        {footer&&<Footer/>}
      </div>

      <style jsx>{`
        .page {
          width: 100vw;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
          background: white;
        }

        .main {
          width: 100vw;
          max-width: none;
          margin: 0;
          padding-top: 80px;

          display: block;
        }
      `}</style>
    </>
  );
}
