"use client";

import { useDispatch, useSelector } from "@hooks/use-redux";
import Alert from "@mui/joy/Alert";
import Button from "@mui/joy/Button";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import { importProjects } from "@redux/actions/project";
import {
  downloadProjectImportTemplate,
  parseProjectImportFile,
  rowToCreatePayload,
  validateImportRows,
} from "@utils/project-import";
import { useEffect, useRef, useState } from "react";
import styles from "./ProjectImportModal.module.scss";

export default function ProjectImportModal({
  open,
  categories,
  saving,
  onClose,
}) {
  const dispatch = useDispatch();
  const importResult = useSelector((state) => state.project.importResult);
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [parseError, setParseError] = useState("");
  const [validationErrors, setValidationErrors] = useState([]);
  const [validRows, setValidRows] = useState([]);
  const [importStarted, setImportStarted] = useState(false);

  useEffect(() => {
    if (!open) {
      setFileName("");
      setParseError("");
      setValidationErrors([]);
      setValidRows([]);
      setImportStarted(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [open]);

  const handleDownloadTemplate = async () => {
    try {
      await downloadProjectImportTemplate();
    } catch {
      setParseError("範本下載失敗，請重新整理後再試");
    }
  };

  const handleClose = () => {
    if (!saving) {
      onClose();
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    setParseError("");
    setValidationErrors([]);
    setValidRows([]);
    setImportStarted(false);
    setFileName(file?.name || "");

    if (!file) {
      return;
    }

    try {
      const rows = await parseProjectImportFile(file);
      const { valid, errors } = validateImportRows(rows, categories);
      setValidRows(valid);
      setValidationErrors(errors);
    } catch (error) {
      setParseError(error?.message || "無法解析 Excel 檔案");
    }
  };

  const handleImport = () => {
    if (validRows.length === 0 || saving) {
      return;
    }

    setImportStarted(true);
    dispatch(
      importProjects({
        payloads: validRows.map((row) => ({
          rowNumber: row.rowNumber,
          payload: rowToCreatePayload(row),
        })),
      }),
    );
  };

  const showResult = importStarted && !saving && importResult;

  return (
    <Modal open={open} onClose={handleClose}>
      <ModalDialog className={styles.dialog} size="lg">
        <ModalClose />
        <Typography level="h4">批量匯入案例實績</Typography>
        <Typography level="body-sm" className={styles.hint}>
          先下載範本填寫資料，再上傳 Excel（.xlsx /
          .xls）。分類名稱須與後台既有分類完全一致。
        </Typography>

        <Stack direction="row" spacing={1} className={styles.actions}>
          <Button variant="outlined" onClick={handleDownloadTemplate}>
            下載 Excel 範本
          </Button>
          <Button variant="soft" component="label" disabled={saving}>
            選擇檔案
            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
              hidden
              onChange={handleFileChange}
            />
          </Button>
        </Stack>

        {fileName && (
          <Typography level="body-sm">已選擇：{fileName}</Typography>
        )}

        {parseError && (
          <Alert color="danger" variant="soft">
            {parseError}
          </Alert>
        )}

        {(validRows.length > 0 || validationErrors.length > 0) &&
          !showResult && (
            <div className={styles.preview}>
              <Typography level="title-sm">
                可匯入 {validRows.length} 筆
                {validationErrors.length > 0
                  ? `，${validationErrors.length} 筆有問題，會略過`
                  : ""}
              </Typography>

              {validationErrors.length > 0 && (
                <ul className={styles.errorList}>
                  {validationErrors.map((error) => (
                    <li key={`${error.rowNumber}-${error.message}`}>
                      {error.rowNumber
                        ? `第 ${error.rowNumber} 列：${error.message}`
                        : error.message}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

        {showResult && (
          <Alert
            color={importResult.failureCount > 0 ? "warning" : "success"}
            variant="soft"
          >
            <div>
              <Typography level="title-sm">
                匯入完成：成功 {importResult.successCount} 筆
                {importResult.failureCount > 0
                  ? `，失敗 ${importResult.failureCount} 筆`
                  : ""}
              </Typography>
              {importResult.failures?.length > 0 && (
                <ul className={styles.errorList}>
                  {importResult.failures.map((failure) => (
                    <li key={`${failure.rowNumber}-${failure.message}`}>
                      第 {failure.rowNumber} 列
                      {failure.title ? `（${failure.title}）` : ""}：
                      {failure.message}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Alert>
        )}

        <Stack direction="row" spacing={1} className={styles.footer}>
          <Button
            onClick={handleImport}
            loading={saving}
            disabled={validRows.length === 0 || Boolean(showResult)}
          >
            {validRows.length > 0 && !showResult
              ? `匯入 ${validRows.length} 筆`
              : "開始匯入"}
          </Button>
          <Button
            variant="outlined"
            color="neutral"
            disabled={saving}
            onClick={handleClose}
          >
            {showResult ? "關閉" : "取消"}
          </Button>
        </Stack>
      </ModalDialog>
    </Modal>
  );
}
