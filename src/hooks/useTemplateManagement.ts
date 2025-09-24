import { useState } from "react";
import type { TemplateInfo } from "../types";

export const useTemplateManagement = () => {
  // テンプレートアップロード用の状態
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const [templateName, setTemplateName] = useState("");
  const [templateExpectedPerPage, setTemplateExpectedPerPage] = useState(1);
  const [templatePreviewUrl, setTemplatePreviewUrl] = useState<string>("");
  const [templateFileError, setTemplateFileError] = useState<string>("");
  const [templateSuccessMessage, setTemplateSuccessMessage] = useState<string>("");

  // テンプレート編集用の状態
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [editingTemplateName, setEditingTemplateName] = useState("");
  const [editingTemplateExpectedPerPage, setEditingTemplateExpectedPerPage] = useState(1);

  // テンプレート編集の開始
  const handleTemplateEdit = (template: TemplateInfo) => {
    setEditingTemplateId(template.id);
    setEditingTemplateName(template.name);
    setEditingTemplateExpectedPerPage(template.expected_per_page);
  };

  // テンプレート編集のキャンセル
  const handleTemplateCancelEdit = () => {
    setEditingTemplateId(null);
    setEditingTemplateName("");
    setEditingTemplateExpectedPerPage(1);
  };

  // テンプレートファイル選択時の処理
  const handleTemplateFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setTemplateFile(selected);
    setTemplateFileError("");
    setTemplateSuccessMessage("");

    if (selected) {
      // ファイルサイズチェック（5MB制限）
      if (selected.size > 5 * 1024 * 1024) {
        setTemplateFileError("ファイルサイズは5MB以下にしてください");
        setTemplateFile(null);
        setTemplatePreviewUrl("");
        return;
      }

      // ファイル形式チェック
      const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
      if (!allowedTypes.includes(selected.type)) {
        setTemplateFileError("PNGまたはJPEG形式のファイルを選択してください");
        setTemplateFile(null);
        setTemplatePreviewUrl("");
        return;
      }

      // プレビューURLを作成
      const url = URL.createObjectURL(selected);
      setTemplatePreviewUrl(url);
    } else {
      setTemplatePreviewUrl("");
    }
  };

  // フォームのリセット
  const resetTemplateForm = () => {
    setTemplateFile(null);
    setTemplateName("");
    setTemplateExpectedPerPage(1);
    setTemplatePreviewUrl("");
    setTemplateFileError("");
    setTemplateSuccessMessage("");
  };

  const resetEditForm = () => {
    setEditingTemplateId(null);
    setEditingTemplateName("");
    setEditingTemplateExpectedPerPage(1);
  };

  return {
    // 状態
    templateFile,
    templateName,
    templateExpectedPerPage,
    templatePreviewUrl,
    templateFileError,
    templateSuccessMessage,
    editingTemplateId,
    editingTemplateName,
    editingTemplateExpectedPerPage,
    
    // セッター
    setTemplateName,
    setTemplateExpectedPerPage,
    setTemplateFileError,
    setTemplateSuccessMessage,
    setEditingTemplateName,
    setEditingTemplateExpectedPerPage,
    
    // ハンドラー
    handleTemplateEdit,
    handleTemplateCancelEdit,
    handleTemplateFileChange,
    resetTemplateForm,
    resetEditForm,
  };
}; 