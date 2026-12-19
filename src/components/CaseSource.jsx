import { caseSource } from "@utils/site-data";
import styles from "./CaseSource.module.scss";

export default function CaseSource({ className = "" }) {
  return (
    <p className={`${styles.source} ${className}`.trim()}>
      台北市案件依
      <a href={caseSource.url} target="_blank" rel="noreferrer">
        {caseSource.name}
      </a>
      整理，統計至 {caseSource.date}；實際進度以主管機關公告為準。
    </p>
  );
}
