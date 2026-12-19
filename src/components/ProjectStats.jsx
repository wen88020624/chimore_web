"use client";

import useProjectData from "@hooks/use-project-data";
import { FOUNDED_YEAR } from "@utils/site-constants";
import Link from "next/link";
import styles from "./ProjectStats.module.scss";

export default function ProjectStats({ initialData }) {
  const { stats } = useProjectData(initialData);

  const items = [
    { label: "成立於台北", value: FOUNDED_YEAR, unit: "年" },
    {
      label: "進行中案件",
      value: stats.ongoing,
      unit: "案",
      href: "/projects?phase=ongoing",
    },
    {
      label: "已完工案件",
      value: stats.finished,
      unit: "案",
      href: "/projects?phase=finished",
    },
    { label: "案件所在行政區", value: stats.districts, unit: "區" },
  ].filter((item) => item.value > 0);

  return (
    <section aria-label="公司數據" className={styles.stats}>
      <dl className={styles.list}>
        {items.map((item) => (
          <div key={item.label} className={styles.item}>
            <dt>
              {item.href ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                item.label
              )}
            </dt>
            <dd>
              {item.value}
              <span>{item.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
