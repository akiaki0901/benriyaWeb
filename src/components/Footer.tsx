import Link from "next/link";
import styles from "./footer.module.css";

export default function Footer(){
    return(

        <div className={styles.container}>
            <hr className={styles.hr}/>
            <div>
                <p>(株)プロジェクトホープ</p>
                <Link href="/company-profile"
                style={{
                    color:"blue",
                    textDecoration: "underline"
                }}>
                    会社概要はこちら
                </Link>
            </div>
            
        </div>
    );
}