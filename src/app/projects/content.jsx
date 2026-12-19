"use client";

import { ArrowRightIcon, BuildingIcon, PageBanner } from "@components";
import useProjectData from "@hooks/use-project-data";
import {
  getCity,
  getUniqueValues,
  hasValue,
  isInlineImage,
} from "@utils/project-view-utils";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.scss";

export default function ProjectsContent() {
  const { projectList, loading, error } = useProjectData();
  const router = useRouter();
  const searchParams = useSearchParams();
  // 篩選放在網址，從案例詳情返回時會保留
  const city = searchParams.get("city") ?? "";
  const type = searchParams.get("type") ?? "";

  const cities = getUniqueValues(
    projectList.map((project) => getCity(project.siteLocation)),
  );
  const types = getUniqueValues(projectList.map((project) => project.features));
  const visibleProjects = projectList.filter(
    (project) =>
      (!city || getCity(project.siteLocation) === city) &&
      (!type || project.features === type),
  );

  const setFilters = (next) => {
    const params = new URLSearchParams(
      Object.entries({ city, type, ...next }).filter(([, value]) => value),
    );
    const query = params.toString();
    router.replace(query ? `/projects?${query}` : "/projects", {
      scroll: false,
    });
  };

  const renderList = () => {
    if (projectList.length === 0) {
      return (
        <p className={styles.message}>
          {loading ? "載入案例中..." : error || "目前沒有案例。"}
        </p>
      );
    }

    if (visibleProjects.length === 0) {
      return (
        <div className={styles.message}>
          <p>沒有符合條件的案例。</p>
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => setFilters({ city: "", type: "" })}
          >
            清除篩選
          </button>
        </div>
      );
    }

    return (
      <ul className={styles.projectList}>
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <Link
              href={`/projects/${project.id}`}
              className={styles.projectLink}
            >
              <span className={styles.thumb}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="160px"
                    unoptimized={isInlineImage(project.image)}
                  />
                ) : (
                  <BuildingIcon size={32} />
                )}
              </span>
              <span className={styles.projectText}>
                {hasValue(project.status) && (
                  <span className={styles.status}>{project.status}</span>
                )}
                <span className={styles.projectTitle}>{project.title}</span>
                <span className={styles.projectMeta}>
                  {[project.siteLocation, project.features]
                    .filter(hasValue)
                    .join("・")}
                </span>
              </span>
              <ArrowRightIcon size={20} className={styles.arrow} />
            </Link>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      <PageBanner
        src="/assets/projectsBanner.jpg"
        alt="案例實績"
        title="案例實績"
        subtitle="台北市與新北市的都市更新與都市計畫案件。"
      />

      <section className={styles.listSection}>
        <div className={styles.inner}>
          {projectList.length > 0 && (
            <div className={styles.filters}>
              <fieldset className={styles.cityFilter}>
                <legend>縣市</legend>
                {["", ...cities].map((value) => (
                  <button
                    key={value || "all"}
                    type="button"
                    aria-pressed={city === value}
                    onClick={() => setFilters({ city: value })}
                  >
                    {value || "全部"}
                  </button>
                ))}
              </fieldset>
              <label className={styles.typeFilter}>
                計畫類型
                <select
                  value={type}
                  onChange={(event) => setFilters({ type: event.target.value })}
                >
                  <option value="">全部類型</option>
                  {types.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
              <p className={styles.count} aria-live="polite">
                共 {visibleProjects.length} 件
              </p>
            </div>
          )}

          {renderList()}
        </div>
      </section>
    </>
  );
}
