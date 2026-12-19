"use client";

import FormField from "@components/new-forms/form-field";
import SelectField from "@components/new-forms/select-field";
import ImageUploadField from "@components/project-admin/ImageUploadField";
import { useDispatch } from "@hooks/use-redux";
import Button from "@mui/joy/Button";
import Checkbox from "@mui/joy/Checkbox";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Stack from "@mui/joy/Stack";
import Textarea from "@mui/joy/Textarea";
import Typography from "@mui/joy/Typography";
import { createProject, updateProject } from "@redux/actions/project";
import { PROJECT_STATUSES, projectRules } from "@utils/project-rules";
import { useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import styles from "./ProjectEditModal.module.scss";

const emptyValues = {
  id: "",
  title: "",
  description: "",
  categoryId: "",
  image: { imageUrl: "", imageFile: null },
  client: "",
  siteLocation: "",
  siteArea: "",
  features: "",
  status: "",
  isFeatured: false,
  sortOrder: "",
};

function projectToFormValues(project) {
  if (!project) {
    return emptyValues;
  }

  return {
    id: project.id,
    title: project.title,
    description: project.description || "",
    categoryId: project.categoryId,
    image: { imageUrl: project.image || "", imageFile: null },
    client: project.client || "",
    siteLocation: project.siteLocation || "",
    siteArea: project.siteArea || "",
    features: project.features || "",
    status: project.status || "",
    isFeatured: Boolean(project.isFeatured),
    sortOrder: project.sortOrder ?? "",
  };
}

export default function ProjectEditModal({
  open,
  project,
  categories,
  saving,
  error,
  onClose,
  onSaved,
}) {
  const dispatch = useDispatch();
  const isEdit = Boolean(project?.id);
  // idle → submitted（已送出）→ saving（儲存中），結束後依 error 決定是否關閉
  const submitPhase = useRef("idle");

  const {
    control,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm({
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (open) {
      submitPhase.current = "idle";
      reset(projectToFormValues(project));
    }
  }, [open, project, reset]);

  // 儲存成功才關閉；失敗時留在原畫面，保留已輸入的內容
  useEffect(() => {
    if (submitPhase.current === "submitted" && saving) {
      submitPhase.current = "saving";
    } else if (submitPhase.current === "saving" && !saving) {
      submitPhase.current = "idle";
      if (!error) {
        onSaved(isEdit ? "案例已更新" : "案例已新增");
      }
    }
  }, [saving, error, isEdit, onSaved]);

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.title,
  }));

  const currentStatus = project?.status;
  const statusOptions = [
    { value: "", label: "未設定" },
    ...PROJECT_STATUSES.map((status) => ({ value: status, label: status })),
  ];
  // 保留既有資料中不在清單內的狀態，避免編輯時被清掉
  if (currentStatus && !PROJECT_STATUSES.includes(currentStatus)) {
    statusOptions.push({ value: currentStatus, label: currentStatus });
  }

  const onSubmit = (values) => {
    submitPhase.current = "submitted";
    const { image, sortOrder, ...rest } = values;
    const payload = {
      ...rest,
      sortOrder: Number(sortOrder) || (project?.sortOrder ?? 0),
      imageUrl: image.imageUrl,
      imageFile: image.imageFile,
    };

    if (isEdit) {
      dispatch(updateProject(payload));
    } else {
      dispatch(createProject(payload));
    }
  };

  const handleClose = () => {
    if (saving) {
      return;
    }
    if (!isDirty || window.confirm("尚未儲存，確定要放棄修改嗎？")) {
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <ModalDialog className={styles.dialog} size="lg">
        <ModalClose />
        <Typography level="h4">{isEdit ? "編輯案例" : "新增案例"}</Typography>

        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FormField
            name="title"
            control={control}
            label="標題"
            placeholder="案例名稱"
            rules={projectRules.title}
          />

          <SelectField
            name="categoryId"
            control={control}
            label="分類"
            placeholder="選擇分類"
            options={categoryOptions}
            rules={projectRules.categoryId}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <FormControl>
                <FormLabel>描述</FormLabel>
                <Textarea
                  {...field}
                  minRows={3}
                  placeholder="案例說明"
                  value={field.value ?? ""}
                />
              </FormControl>
            )}
          />

          <ImageUploadField name="image" control={control} />

          <div className={styles.grid}>
            <FormField
              name="client"
              control={control}
              label="實施者"
              placeholder="例：○○建設股份有限公司"
            />
            <FormField
              name="siteLocation"
              control={control}
              label="基地位置"
              placeholder="例：新北市板橋區"
            />
            <FormField
              name="siteArea"
              control={control}
              label="基地面積"
              placeholder="例：1,250 平方公尺"
            />
            <FormField
              name="features"
              control={control}
              label="計畫類型"
              placeholder="例：事業計畫編撰"
            />
            <SelectField
              name="status"
              control={control}
              label="狀態"
              placeholder="選擇狀態"
              options={statusOptions}
            />
            {isEdit && (
              <FormField
                name="sortOrder"
                control={control}
                label="顯示順序（數字小的在前）"
                type="number"
                rules={projectRules.sortOrder}
              />
            )}
          </div>

          <Controller
            name="isFeatured"
            control={control}
            render={({ field }) => (
              <FormControl>
                <Checkbox
                  label="設為精選案例（顯示於首頁）"
                  checked={Boolean(field.value)}
                  onChange={(event) => field.onChange(event.target.checked)}
                />
              </FormControl>
            )}
          />

          {error && (
            <Typography level="body-sm" color="danger" role="alert">
              {error}
            </Typography>
          )}

          <Stack direction="row" spacing={1} className={styles.actions}>
            <Button type="submit" loading={saving}>
              儲存
            </Button>
            <Button
              variant="outlined"
              color="neutral"
              disabled={saving}
              onClick={handleClose}
            >
              取消
            </Button>
          </Stack>
        </form>
      </ModalDialog>
    </Modal>
  );
}
