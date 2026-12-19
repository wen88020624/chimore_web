"use client";

import useProjectData from "@hooks/use-project-data";
import { buildClientList } from "@utils/project-view-utils";
import styles from "./ClientList.module.scss";
import SectionTitle from "./SectionTitle";

export default function ClientList({ initialData }) {
  const { projects } = useProjectData(initialData);
  const clients = buildClientList(projects);

  if (clients.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <SectionTitle>合作過的實施者</SectionTitle>
        <ul className={styles.list}>
          {clients.map((client) => (
            <li key={client.name}>
              {client.name}
              {client.count > 1 && <span>{client.count} 案</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
