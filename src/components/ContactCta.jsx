import Link from "next/link";
import styles from "./ContactCta.module.scss";
import PhraseText from "./PhraseText";
import { ArrowRightIcon } from "./icons";

export default function ContactCta({
  title = "有都市計畫或都市更新的問題？",
  description = "歡迎與我們聯繫，或先看看過去協助的案例。",
  showProjects = true,
}) {
  return (
    <section className={styles.cta}>
      <h2 className={styles.title}>
        <PhraseText>{title}</PhraseText>
      </h2>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>
        <Link href="/contact" className={styles.primary}>
          聯絡我們 <ArrowRightIcon size={18} />
        </Link>
        {showProjects && (
          <Link href="/projects" className={styles.secondary}>
            看相關案例 <ArrowRightIcon size={18} />
          </Link>
        )}
      </div>
    </section>
  );
}
