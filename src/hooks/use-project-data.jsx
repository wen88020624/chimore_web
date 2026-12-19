"use client";

import { useDispatch, useSelector } from "@hooks/use-redux";
import { fetchProjectData } from "@redux/actions/project";
import {
  buildFeaturedProjects,
  buildProjectList,
  buildProjectStats,
} from "@utils/project-view-utils";
import { useEffect, useMemo } from "react";

// initialData：伺服器先取得的資料，store 尚未載入時先用它顯示
export default function useProjectData(initialData) {
  const dispatch = useDispatch();
  const { loading, error, ...stored } = useSelector((state) => state.project);
  const isStoreEmpty =
    stored.categories.length === 0 && stored.projects.length === 0;
  const { categories, projects } =
    isStoreEmpty && initialData ? initialData : stored;

  useEffect(() => {
    dispatch(fetchProjectData());
  }, [dispatch]);

  const featuredProjects = useMemo(
    () => buildFeaturedProjects(projects),
    [projects],
  );

  const projectList = useMemo(
    () => buildProjectList(categories, projects),
    [categories, projects],
  );

  const stats = useMemo(() => buildProjectStats(projects), [projects]);

  return {
    categories,
    projects,
    featuredProjects,
    projectList,
    stats,
    loading,
    error,
    refresh: () => dispatch(fetchProjectData()),
  };
}
