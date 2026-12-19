"use client";

import {
  ArrowRightIcon,
  CaseSource,
  ContactCta,
  PageBanner,
  PhraseText,
} from "@components";
import useProjectData from "@hooks/use-project-data";
import { useDispatch, useSelector } from "@hooks/use-redux";
import { clearSelectedProject, fetchProjectById } from "@redux/actions/project";
import {
  PROGRESS_STEPS,
  getCategoryTitle,
  getCity,
  getProgressIndex,
  getShortName,
  hasValue,
  isLocalImage,
} from "@utils/project-view-utils";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import styles from "./page.module.scss";

const DETAIL_FIELDS = [
  { key: "client", label: "實施者" },
  { key: "siteLocation", label: "基地位置" },
  { key: "siteArea", label: "基地面積" },
  { key: "features", label: "計畫類型" },
];

// 「施工中」「已核定」與階段名稱同義，不重複顯示；「審議通過」「待核定」才列出
function isInformative(status, label) {
  return status.replace(/^已|中$/g, "") !== label;
}

function ProgressBar({ project }) {
  const current = getProgressIndex(project);
  if (current < 0) return null;

  return (
    <section className={styles.progress}>
      <h2>案件進度</h2>
      <ol>
        {PROGRESS_STEPS.map((step, index) => (
          <li
            key={step.label}
            className={index <= current ? styles.stepDone : undefined}
            aria-current={index === current ? "step" : undefined}
          >
            {step.label}
            {index === current && isInformative(project.status, step.label) && (
              <span>{project.status}</span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function ProjectDetailContent({
  projectId,
  initialProject,
  initialData,
}) {
  const dispatch = useDispatch();
  const { selectedProject: storedProject, selectedProjectError } = useSelector(
    (state) => state.project,
  );
  const { categories, projectList } = useProjectData(initialData);
  // 換到另一個案例的瞬間 store 仍是舊資料，需比對 id
  const selectedProject =
    storedProject?.id === projectId ? storedProject : initialProject;

  useEffect(() => {
    dispatch(fetchProjectById(projectId));
    return () => {
      dispatch(clearSelectedProject());
    };
  }, [dispatch, projectId]);

  if (selectedProjectError && !selectedProject) {
    return (
      <div className={styles.notFound}>
        <h1>找不到這個案例</h1>
        <p>此案例可能已下架，或網址有誤。</p>
        <Link href="/projects" className={styles.backLink}>
          返回案例實績
        </Link>
      </div>
    );
  }

  if (!selectedProject) {
    return <p className={styles.loading}>載入案例中...</p>;
  }

  const categoryTitle = getCategoryTitle(
    categories,
    selectedProject.categoryId,
  );
  // 自訂狀態無法顯示在進度條時，改列在案例資訊
  const isCustomStatus = getProgressIndex(selectedProject) < 0;
  const fields = [
    ...(isCustomStatus ? [{ key: "status", label: "狀態" }] : []),
    ...DETAIL_FIELDS,
  ].filter((field) => hasValue(selectedProject[field.key]));
  const index = projectList.findIndex((item) => item.id === projectId);
  const previous = index > 0 ? projectList[index - 1] : null;
  const next = index >= 0 ? projectList[index + 1] : null;

  return (
    <>
      <PageBanner
        src="/assets/projectsBanner.jpg"
        title={selectedProject.title}
        subtitle={selectedProject.siteLocation || categoryTitle}
        isLongTitle
        crumbs={[{ href: "/projects", label: "案例實績" }]}
        currentLabel="案例內容"
      />

      <ProgressBar project={selectedProject} />

      <article
        className={selectedProject.image ? styles.detail : styles.detailNoImage}
      >
        {selectedProject.image && (
          <div className={styles.cover}>
            <Image
              src={selectedProject.image}
              alt={selectedProject.title}
              width={842}
              height={635}
              sizes="(max-width: 820px) 100vw, 620px"
              unoptimized={!isLocalImage(selectedProject.image)}
            />
          </div>
        )}

        <div>
          {fields.length > 0 && (
            <section className={styles.section}>
              <h2>案例資訊</h2>
              <dl className={styles.fields}>
                {fields.map((field) => (
                  <div key={field.key}>
                    <dt>{field.label}</dt>
                    <dd>{selectedProject[field.key]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {selectedProject.description && (
            <section className={styles.section}>
              <h2>案例說明</h2>
              <p>{selectedProject.description}</p>
            </section>
          )}

          {getCity(selectedProject.siteLocation) === "台北市" && <CaseSource />}
        </div>
      </article>

      <nav aria-label="其他案例" className={styles.pager}>
        {previous ? (
          <Link href={`/projects/${previous.id}`} className={styles.previous}>
            <small>
              <ArrowRightIcon size={16} /> 上一個案例
            </small>
            <PhraseText>{getShortName(previous)}</PhraseText>
          </Link>
        ) : (
          <span />
        )}
        <Link href="/projects" className={styles.backLink}>
          全部案例
        </Link>
        {next ? (
          <Link href={`/projects/${next.id}`} className={styles.next}>
            <small>
              下一個案例 <ArrowRightIcon size={16} />
            </small>
            <PhraseText>{getShortName(next)}</PhraseText>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <ContactCta
        title="有類似的案件需要評估？"
        description="歡迎與我們聯繫，一起討論您的基地條件。"
        showProjects={false}
      />
    </>
  );
}
