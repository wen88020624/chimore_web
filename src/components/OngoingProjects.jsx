"use client";

import useProjectData from "@hooks/use-project-data";
import { getDistrict, getPhase, getStreet } from "@utils/project-view-utils";
import Link from "next/link";
import styles from "./OngoingProjects.module.scss";
import { ArrowRightIcon } from "./icons";

const MAX_ITEMS = 6;

export default function OngoingProjects({ initialData }) {
  const { projectList } = useProjectData(initialData);
  const ongoing = projectList.filter(
    (project) => getPhase(project) === "ongoing",
  );

  if (ongoing.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <h2>進行中的案件</h2>
        <p>從審議到施工，我們正在推進的都市更新案</p>
      </div>
      <ul className={styles.list}>
        {ongoing.slice(0, MAX_ITEMS).map((project) => (
          <li key={project.id}>
            <Link href={`/projects/${project.id}`}>
              <span className={styles.top}>
                <span className={styles.district}>
                  {getDistrict(project.siteLocation)}
                </span>
                <span className={styles.status}>{project.status}</span>
              </span>
              {getStreet(project.siteLocation) && (
                <p>{getStreet(project.siteLocation)}</p>
              )}
              <h3>{project.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.more}>
        <Link href="/projects?phase=ongoing">
          查看全部 {ongoing.length} 件進行中案件 <ArrowRightIcon size={18} />
        </Link>
      </div>
    </section>
  );
}
