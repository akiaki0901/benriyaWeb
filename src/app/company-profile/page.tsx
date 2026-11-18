import styles from "./page.module.css";
import NoneImageLayout from "@/components/NoneImageLayout";
export const metadata={
  title: "会社概要",
  description: "プロジェクトポープの会社概要"
}
export default function Page(){
  return(
    
    <NoneImageLayout
      footer = {false}
    >
      <div style={{
          padding:"10px"
        }}>
        <h1 className={styles.title}>会社概要</h1>

        <h2 className={styles.value}>会社名: 株式会社プロジェクトポープ</h2>

        <h2 className={styles.value}>代表者名: 吉岡 紀征希</h2>

        <h2 className={styles.value}>設立年月日: 2025年4月1日</h2>

        <h2 className={styles.value}>資本金: 100万円</h2>

        <div style={{
          display:"flex",
          flexDirection:"row"
        }}> 
          <h2 className={styles.value}>事業内容:</h2>
          <div>
            <h2 className={styles.value}>・介護支援サービス</h2>
            <h2 className={styles.value}>・便利屋業</h2>
            <h2 className={styles.value}>・居宅支援事業所</h2>
          </div>
        </div>
        
        <div style={{
          display:"flex",
          flexDirection:"row"
        }}> 
          <h2 className={styles.value}>お問い合わせ:</h2>
          <div>
            <h2 className={styles.value}>・電話 072-766-3998</h2>
            <h2 className={styles.value}>・携帯 090-4883-6089</h2>
            <h2 className={styles.value}>・メール hoopd@projectcom.biz</h2>
          </div>
        </div>

        <h2 className={styles.value}>受付時間: 9時～18時</h2>

        <h2 className={styles.value}>取引銀行: 尼崎信用銀行 多田支店</h2>
        
        <div style={{
          display:"flex",
          flexDirection:"row"
        }}> 
          <h2 className={styles.value}>関連会社:</h2>
          <div>
            <h2 className={styles.value}>株式会社ユニバーサルカレントジャパン</h2>
            <h2 className={styles.value}>便利屋なんでーも</h2>
          </div>
        </div>
      </div>
    </NoneImageLayout>
      
    
      
  );
}