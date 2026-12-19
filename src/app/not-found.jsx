import Link from "next/link";
import styles from "./not-found.module.scss";

export const metadata = { title: "找不到頁面" };

export default function NotFound() {
  return (
    <section className={styles.notFound}>
      <h1>找不到這個頁面</h1>
      <p>網址可能有誤，或頁面已經移除。</p>
      <div className={styles.actions}>
        <Link href="/">回首頁</Link>
        <Link href="/projects">看案例實績</Link>
      </div>
    </section>
  );
}
