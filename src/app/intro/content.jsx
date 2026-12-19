"use client";

import {
  CaseSource,
  CircularImage,
  ClientList,
  ContactCta,
  PageBanner,
  SectionTitle,
} from "@components";
import { FOUNDED_YEAR, OFFICES } from "@utils/site-constants";
import {
  groupPhotos,
  homeIntro,
  introPhilosophy,
  milestones,
  teamLeaders,
  teamMembers,
  teamStats,
} from "@utils/site-data";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.scss";

function PeopleSection({ title, people, imageSize, className }) {
  if (people.length === 0) return null;

  return (
    <section className={className}>
      <div className={styles.inner}>
        <SectionTitle>{title}</SectionTitle>
        <div className={styles.people}>
          {people.map((person) => (
            <article key={person.name} className={styles.profileCard}>
              <CircularImage
                src={person.image}
                alt={person.name}
                size={imageSize}
              />
              <h3 className={styles.profileName}>{person.name}</h3>
              <p className={styles.profileTitle}>{person.title}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function IntroContent({ initialData }) {
  const stats = [
    {
      label: "服務年資",
      value: new Date().getFullYear() - FOUNDED_YEAR,
      unit: "年",
    },
    ...teamStats,
  ];

  return (
    <>
      <PageBanner
        src="/assets/introBgImg.jpg"
        title="公司簡介"
        subtitle="專注都市更新與都市計畫的顧問公司，2006 年成立於台北。"
      />

      <section className={styles.section}>
        <div className={styles.philosophy}>
          <div>
            <h2 className={styles.heading}>{introPhilosophy.title}</h2>
            <p className={styles.text}>{introPhilosophy.description}</p>
            <p className={styles.text}>
              我們重視團隊協作與專業成長，透過跨領域合作與實務累積，持續提升服務品質。
            </p>
          </div>
          <div className={styles.photo}>
            <Image
              src="/assets/office.jpg"
              alt={`${OFFICES[0].name}內部`}
              fill
              sizes="(max-width: 820px) 100vw, 530px"
            />
          </div>
        </div>
      </section>

      <section className={styles.sectionAlt}>
        <div className={styles.inner}>
          <SectionTitle>公司概況</SectionTitle>
          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <dt>{stat.label}</dt>
                {/* 年資在建置時算出，跨年後可能與瀏覽器端不同 */}
                <dd className={styles.statValue} suppressHydrationWarning>
                  {stat.value}
                  <span>{stat.unit}</span>
                </dd>
              </div>
            ))}
            {homeIntro.facts.map((fact) => (
              <div key={fact.label} className={styles.statCard}>
                <dt>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <SectionTitle>專業歷程</SectionTitle>
          <ol className={styles.timeline}>
            {milestones.map((item) => (
              <li key={item.year}>
                <span className={styles.year}>{item.year}</span>
                {item.href ? (
                  <Link href={item.href}>{item.text}</Link>
                ) : (
                  <span>{item.text}</span>
                )}
              </li>
            ))}
          </ol>
          <CaseSource className={styles.timelineSource} />
        </div>
      </section>

      <ClientList initialData={initialData} />

      <PeopleSection
        title="專業團隊"
        people={teamLeaders}
        imageSize={220}
        className={styles.section}
      />
      <PeopleSection
        title="團隊成員"
        people={teamMembers}
        imageSize={160}
        className={styles.sectionAlt}
      />

      {groupPhotos.length > 0 && (
        <section className={styles.section}>
          <div className={styles.inner}>
            <SectionTitle>團隊與環境</SectionTitle>
            <div className={styles.photoGrid}>
              {groupPhotos.map((photo) => (
                <div key={photo.id} className={styles.photo}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 820px) 50vw, 370px"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
