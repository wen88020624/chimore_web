"use client";

import {
  ArrowRightIcon,
  BuildingIcon,
  CaseSource,
  ContactCta,
  PageBanner,
  PhraseText,
} from "@components";
import useProjectData from "@hooks/use-project-data";
import {
  PROJECT_PHASES,
  getCity,
  getDistrict,
  getPhase,
  getStreet,
  getUniqueValues,
  groupByPhase,
  hasValue,
  isLocalImage,
} from "@utils/project-view-utils";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.scss";

// 各篩選條件取值的方式；條件放在網址，從案例詳情返回時會保留
const FILTERS = {
  phase: getPhase,
  area: (project) =>
    getCity(project.siteLocation) + getDistrict(project.siteLocation),
  type: (project) => project.features,
};
const FILTER_KEYS = Object.keys(FILTERS);

function applyFilters(projects, filters) {
  return projects.filter((project) =>
    FILTER_KEYS.every(
      (key) => !filters[key] || FILTERS[key](project) === filters[key],
    ),
  );
}

function FilterSelect({ label, allLabel, value, options, onChange }) {
  return (
    <label className={styles.selectFilter}>
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {`${option.value}（${option.count}）`}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ProjectsContent({ initialData }) {
  const { projectList, loading, error } = useProjectData(initialData);
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = Object.fromEntries(
    FILTER_KEYS.map((key) => [key, searchParams.get(key) ?? ""]),
  );
  const visibleProjects = applyFilters(projectList, filters);

  // 只列出搭配其他條件仍有案件的選項，並附上件數
  const getOptions = (key) => {
    const matched = applyFilters(projectList, { ...filters, [key]: "" });
    return getUniqueValues(matched.map(FILTERS[key])).map((value) => ({
      value,
      count: matched.filter((project) => FILTERS[key](project) === value)
        .length,
    }));
  };

  const setFilters = (next) => {
    const params = new URLSearchParams(
      Object.entries(next).filter(([, value]) => value),
    );
    const query = params.toString();
    router.replace(query ? `/projects?${query}` : "/projects", {
      scroll: false,
    });
  };

  const handlePhaseChange = (phase) => {
    const next = { ...filters, phase };
    // 換進度後若沒有案件，就放掉其他條件
    setFilters(applyFilters(projectList, next).length > 0 ? next : { phase });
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
            onClick={() => setFilters({})}
          >
            清除篩選
          </button>
        </div>
      );
    }

    return groupByPhase(visibleProjects).map((group) => (
      <section key={group.label} className={styles.group}>
        <h2 className={styles.groupTitle}>
          {group.label}
          <span>{group.items.length} 件</span>
        </h2>
        <ul className={styles.projectList}>
          {group.items.map((project) => (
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
                      unoptimized={!isLocalImage(project.image)}
                    />
                  ) : (
                    <span className={styles.district}>
                      {getDistrict(project.siteLocation) || (
                        <BuildingIcon size={32} />
                      )}
                    </span>
                  )}
                </span>
                <span className={styles.projectText}>
                  {hasValue(project.status) &&
                    project.status !== group.label && (
                      <span className={styles.status}>{project.status}</span>
                    )}
                  <span className={styles.projectTitle}>
                    <PhraseText>
                      {getStreet(project.siteLocation) || project.title}
                    </PhraseText>
                  </span>
                  <span className={styles.projectMeta}>
                    {getStreet(project.siteLocation) && (
                      <span>{project.title}</span>
                    )}
                    {hasValue(project.features) && (
                      <span>{project.features}</span>
                    )}
                  </span>
                </span>
                <ArrowRightIcon size={20} className={styles.arrow} />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    ));
  };

  return (
    <>
      <PageBanner
        src="/assets/projectsBanner.jpg"
        title="案例實績"
        subtitle="奇模在台北市與新北市辦理的都市更新案件。"
      />

      <section className={styles.listSection}>
        <div className={styles.inner}>
          {projectList.length > 0 && (
            <div className={styles.filters}>
              <fieldset className={styles.phaseFilter}>
                <legend>進度</legend>
                {[{ value: "", label: "全部" }, ...PROJECT_PHASES].map(
                  (phase) => (
                    <button
                      key={phase.value || "all"}
                      type="button"
                      aria-pressed={filters.phase === phase.value}
                      onClick={() => handlePhaseChange(phase.value)}
                    >
                      {phase.label}
                    </button>
                  ),
                )}
              </fieldset>
              <FilterSelect
                label="地區"
                allLabel="全部地區"
                value={filters.area}
                options={getOptions("area")}
                onChange={(area) => setFilters({ ...filters, area })}
              />
              <FilterSelect
                label="計畫類型"
                allLabel="全部類型"
                value={filters.type}
                options={getOptions("type")}
                onChange={(type) => setFilters({ ...filters, type })}
              />
              <p className={styles.count} aria-live="polite">
                共 {visibleProjects.length} 件
              </p>
            </div>
          )}

          {renderList()}

          <CaseSource />
        </div>
      </section>

      <ContactCta
        title="有類似的案件需要評估？"
        description="歡迎與我們聯繫，一起討論您的基地條件。"
        showProjects={false}
      />
    </>
  );
}
