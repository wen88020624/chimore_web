"use client";

import {
  ArrowRightIcon,
  ContactCta,
  Icon,
  PageBanner,
  SectionTitle,
} from "@components";
import { faqs, renewalSteps, serviceSections } from "@utils/site-data";
import Link from "next/link";
import styles from "./page.module.scss";

export default function ServiceContent() {
  return (
    <>
      <PageBanner
        src="/assets/serviceBanner.jpg"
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
            {section.link && (
              <Link href={section.link.href} className={styles.caseLink}>
                {section.link.label} <ArrowRightIcon size={18} />
              </Link>
            )}
          </section>
        ))}
      </div>

      <section id="process" className={styles.process}>
        <div className={styles.processInner}>
          <SectionTitle>都市更新的六個階段</SectionTitle>
          <p className={styles.processLead}>
            每個階段要做什麼、奇模負責什麼，一次看清楚。
          </p>
          <ol className={styles.steps}>
            {renewalSteps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <p className={styles.role}>
                  <span>奇模協助</span>
                  {step.role}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className={styles.faq}>
        <SectionTitle>常見問題</SectionTitle>
        {faqs.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>

      <ContactCta
        title="從前期評估到審議通過，陪您穩健推進"
        description="想了解您的基地適合哪一項服務，歡迎與我們聯繫。"
      />
    </>
  );
}
