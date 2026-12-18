"use client";

import Link from "next/link";

type Props = {
  image:string;
  title:string;
  subTitle:string;

  descrption:string;

  color:string;
  hover_color:string;
  next?:string;
}

export default function SpritCard({
  image,
  title,
  subTitle,
  descrption,
  color,
  hover_color,
  next
}:Props){
    return(
      <>
        <div className="card">

          {image&&<img 
            alt="image"
            src={image}
            width={380}
          />}
          <h2>{title}</h2>
          <p className="subtitle">{subTitle}</p>
          <p className="description">{descrption}</p>
          <div className="buttonArea">
            {next ? (
              <Link href={next}>
                <NextButton color={color} hover_color={hover_color} />
              </Link>
            ) : (
              <NextButton color={color} hover_color={hover_color} />
            )}
         </div>
          
        </div>
        <style jsx>{`
          .card{
            display:flex;
            flex-direction:column;
            align-items:center;
            max-width:380px;
            min-width:0;

            background-color:white;
            border:2px solid rgba(224, 220, 220,0.7);
            border-radius:10px;

            margin:10px;

            box-shadow:0 4px 5px rgba(0,0,0,0.15);
          }
          
          .buttonArea {
            margin-top: auto;
            margin-bottom:8px;
            display: flex;
            justify-content: center;
          }

          h2{
            font-size:28px;
            font-weight:600;
            padding:3px 0px 0px 3px;
            color:${color};
          }

          .subtitle{
            font-size:19px;
            line-height:1.65;
            font-weight:500;
            margin:5px 16px;
            color:${color};
          }

          .description {
            padding:10px;
            font-size:18px;
            line-height:1.75;
            font-weight:500;
            color:black;
          }
          
          img {
            max-width:100%;
            height:auto;
            border-radius:10px;
            padding:2px;
          }
        `}</style>
      </>
    );
}

function NextButton({
    color,
    hover_color
  }:{
    color:string;
    hover_color:string;
  }
){
  return(
  <>
    <button
      className="btn"
     style={{
      display:"flex",
      height:"45px",
      padding:"4px 30px",
      alignSelf:"center",
      alignItems:"center",
      borderRadius:"999px",
      color:"white"
     }}
    >
      <span>詳しくはこちら ▶</span>
    </button>
    <style jsx>{`
      .btn {
        background-color:${color};
        margin-bottom:5px;
        transition:
          background-color 0.2s ease,
          transform 0.2s ease
      }

      .btn:hover{
        transform:translateY(-1px);
        background-color:${hover_color};
      }
    `}</style>
  </>);
}