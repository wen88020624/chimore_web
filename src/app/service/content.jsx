"use client";

import { ContactCta, Icon, PageBanner } from "@components";
import { serviceSections } from "@utils/site-data";
import styles from "./page.module.scss";

export default function ServiceContent() {
  return (
    <>
      <PageBanner
        src="/assets/serviceBanner.jpg"
        alt="服務項目"
        title="服務項目"
        subtitle="從前期評估、計畫編撰到審議協助，提供完整的顧問服務。"
      />

      <nav aria-label="服務項目" className={styles.iconNav}>
        <ul className={styles.iconGrid}>
          {serviceSections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className={styles.iconLink}>
                <span className={styles.iconCircle}>
                  <Icon name={section.icon} size={32} />
                </span>
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.sections}>
        {serviceSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={styles.serviceRow}
          >
            <h2 className={styles.serviceTitle}>
              <Icon name={section.icon} size={30} />
              {section.title}
            </h2>
            <ul className={styles.serviceList}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <ContactCta
        title="從前期評估到審議通過，陪您穩健推進"
        description="想了解您的基地適合哪一項服務，歡迎與我們聯繫。"
      />
    </>
  );
}
