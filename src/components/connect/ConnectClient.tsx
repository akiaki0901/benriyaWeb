import Benefits from "./Benefits";
import CommonConsultations from "./CommonConsultations";
import ContactButton from "./ContactButton";
import Hero from "./Hero";
import Introduce from "./Introduce";
import Services from "./Services";
import SupportFlow from "./SupportFlow";
import SupportServices from "./SupportServices";
import styles from "./connect.module.css";

export default function ConnectClient() {
  return (
    <main className={styles.page}>
      <Hero />
      <SupportServices />

      <div className={styles.contentArea}>
        <Benefits />
        <Services />
        <Introduce />
        <SupportFlow />
        <CommonConsultations />
        <ContactButton />
      </div>
    </main>
  );
}
