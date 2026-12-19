"use client";

import { ArrowRightIcon, ContactCta, PageBanner } from "@components";
import { useDispatch, useSelector } from "@hooks/use-redux";
import {
  clearSelectedProject,
  fetchProjectById,
  fetchProjectData,
} from "@redux/actions/project";
import {
  buildProjectList,
  getCategoryTitle,
  hasValue,
  isInlineImage,
} from "@utils/project-view-utils";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import styles from "./page.module.scss";

const DETAIL_FIELDS = [
  { key: "status", label: "狀態" },
  { key: "client", label: "實施者" },
  { key: "siteLocation", label: "基地位置" },
  { key: "siteArea", label: "基地面積" },
  { key: "features", label: "計畫類型" },
];

export default function ProjectDetailContent({ projectId }) {
  const dispatch = useDispatch();
  const {
    categories,
    projects,
    selectedProject,
    selectedProjectLoading,
    selectedProjectError,
  } = useSelector((state) => state.project);

  useEffect(() => {
    dispatch(fetchProjectData());
    dispatch(fetchProjectById(projectId));
    return () => {
      dispatch(clearSelectedProject());
    };
  }, [dispatch, projectId]);

  const projectList = useMemo(
    () => buildProjectList(categories, projects),
    [categories, projects],
  );

  if (selectedProjectError) {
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

  if (selectedProjectLoading || !selectedProject) {
    return <p className={styles.loading}>載入案例中...</p>;
  }

  const categoryTitle = getCategoryTitle(
    categories,
    selectedProject.categoryId,
  );
  const fields = DETAIL_FIELDS.filter((field) =>
    hasValue(selectedProject[field.key]),
  );
  const index = projectList.findIndex((item) => item.id === projectId);
  const previous = index > 0 ? projectList[index - 1] : null;
  const next = index >= 0 ? projectList[index + 1] : null;

  return (
    <>
      <PageBanner
        src="/assets/projectsBanner.jpg"
        title={selectedProject.title}
        subtitle={categoryTitle}
        crumbs={[{ href: "/projects", label: "案例實績" }]}
      />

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
              unoptimized={isInlineImage(selectedProject.image)}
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
        </div>
      </article>

      <nav aria-label="其他案例" className={styles.pager}>
        {previous ? (
          <Link href={`/projects/${previous.id}`} className={styles.previous}>
            <small>
              <ArrowRightIcon size={16} /> 上一個案例
            </small>
            {previous.title}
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
            {next.title}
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
