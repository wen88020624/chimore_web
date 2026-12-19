"use client";

import CategoryPanel from "@components/project-admin/CategoryPanel";
import ProjectEditModal from "@components/project-admin/ProjectEditModal";
import ProjectImportModal from "@components/project-admin/ProjectImportModal";
import ProjectTable from "@components/project-admin/ProjectTable";
import { useDispatch, useSelector } from "@hooks/use-redux";
import Button from "@mui/joy/Button";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Snackbar from "@mui/joy/Snackbar";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import { fetchProjectData, resetProjectData } from "@redux/actions/project";
import { isUseProjectMock } from "@utils/project-config";
import { useCallback, useEffect, useState } from "react";
import styles from "./page.module.scss";

export default function AdminProjectsContent() {
  const dispatch = useDispatch();
  const { categories, projects, loading, saving, error } = useSelector(
    (state) => state.project,
  );
  const [editingProject, setEditingProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");
  const [importModalOpen, setImportModalOpen] = useState(false);
  const useMock = isUseProjectMock();

  useEffect(() => {
    dispatch(fetchProjectData());
  }, [dispatch]);

  const handleAdd = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProject(null);
  };

  const handleSaved = useCallback((message) => {
    setModalOpen(false);
    setEditingProject(null);
    setSavedMessage(message);
  }, []);

  const handleReset = () => {
    if (
      window.confirm("確定要還原為預設資料？您在這個瀏覽器做的變更都會遺失。")
    ) {
      dispatch(resetProjectData());
    }
  };

  const handleReload = () => {
    dispatch(fetchProjectData());
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Typography level="h2">案例實績管理</Typography>
        <Typography level="body-md" className={styles.subtitle}>
          {useMock
            ? "試用模式：變更只會存在這個瀏覽器，其他人看不到，也不會更新正式網站。"
            : "儲存後，網站訪客會立即看到更新後的內容。"}
        </Typography>
      </header>

      {error && (
        <Typography level="body-sm" color="danger" className={styles.error}>
          {error}
        </Typography>
      )}

      <section className={styles.toolbar}>
        <Stack direction="row" spacing={1} className={styles.toolbarActions}>
          <Button onClick={handleAdd}>新增案例</Button>
          <Button variant="outlined" onClick={() => setCategoryModalOpen(true)}>
            管理分類
          </Button>
          <Button
            variant="outlined"
            onClick={() => setImportModalOpen(true)}
            disabled={categories.length === 0}
          >
            批量匯入
          </Button>
          {useMock ? (
            <Button variant="outlined" color="neutral" onClick={handleReset}>
              還原預設資料
            </Button>
          ) : (
            <Button variant="outlined" color="neutral" onClick={handleReload}>
              重新載入
            </Button>
          )}
        </Stack>
      </section>

      {loading ? (
        <Typography level="body-md">載入中...</Typography>
      ) : (
        <ProjectTable
          projects={projects}
          categories={categories}
          onEdit={handleEdit}
          saving={saving}
        />
      )}

      <ProjectEditModal
        open={modalOpen}
        project={editingProject}
        categories={categories}
        saving={saving}
        error={error}
        onClose={handleCloseModal}
        onSaved={handleSaved}
      />

      <Modal
        open={categoryModalOpen}
        onClose={() => setCategoryModalOpen(false)}
      >
        <ModalDialog size="lg" className={styles.categoryDialog}>
          <ModalClose />
          <Typography level="h4">管理分類</Typography>
          {error && (
            <Typography level="body-sm" color="danger" role="alert">
              {error}
            </Typography>
          )}
          <CategoryPanel
            categories={categories}
            projects={projects}
            saving={saving}
          />
        </ModalDialog>
      </Modal>

      <Snackbar
        open={Boolean(savedMessage)}
        autoHideDuration={4000}
        color="success"
        variant="solid"
        onClose={() => setSavedMessage("")}
      >
        {savedMessage}
      </Snackbar>

      <ProjectImportModal
        open={importModalOpen}
        categories={categories}
        saving={saving}
        onClose={() => setImportModalOpen(false)}
      />
    </div>
  );
}
