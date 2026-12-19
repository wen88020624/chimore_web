"use client";

import { ContactUs, FacebookLink, OfficeBlock, PageBanner } from "@components";
import {
  FACEBOOK_URL,
  IS_CONTACT_FORM_ENABLED,
  OFFICES,
} from "@utils/site-constants";
import { contactPreparations } from "@utils/site-data";
import styles from "./page.module.scss";

export default function ContactContent() {
  return (
    <>
      <PageBanner
        src="/assets/contactUsBanner.jpg"
        title="聯絡我們"
        subtitle={
          IS_CONTACT_FORM_ENABLED
            ? "有都市計畫或都更的問題，歡迎留言，我們會盡快回覆。"
            : "有都市計畫或都更的問題，歡迎與我們聯繫。"
        }
      />

      <div className={IS_CONTACT_FORM_ENABLED ? styles.withForm : undefined}>
        <div>
          {OFFICES.map((office) => (
            <OfficeBlock
              key={office.id}
              office={office}
              stacked={IS_CONTACT_FORM_ENABLED}
            />
          ))}
        </div>
        {IS_CONTACT_FORM_ENABLED && <ContactUs />}
      </div>

      <section className={styles.prepare}>
        <div className={styles.prepareInner}>
          <h2>聯絡前可以先準備</h2>
          <p>資料不齊也沒關係，先有地址或地號就能開始討論。</p>
          <ul>
            {contactPreparations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {FACEBOOK_URL && (
        <section className={styles.socialSection}>
          <h2 className={styles.socialTitle}>追蹤我們</h2>
          <FacebookLink />
        </section>
      )}
    </>
  );
}
