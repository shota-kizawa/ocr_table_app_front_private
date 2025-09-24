import { useState } from "react";
import type { FormatInfo } from "../types";

export const useFormatManagement = () => {
  // フォーマット作成・編集用の状態
  const [formatName, setFormatName] = useState("");
  const [formatDescription, setFormatDescription] = useState("");
  const [editingFormatId, setEditingFormatId] = useState<string | null>(null);
  const [editingFormatName, setEditingFormatName] = useState("");
  const [editingFormatDescription, setEditingFormatDescription] = useState("");

  // フォーマット編集の開始
  const handleFormatEdit = (format: FormatInfo) => {
    setEditingFormatId(format.id);
    setEditingFormatName(format.name);
    setEditingFormatDescription(format.description);
  };

  // フォーマット編集のキャンセル
  const handleFormatCancelEdit = () => {
    setEditingFormatId(null);
    setEditingFormatName("");
    setEditingFormatDescription("");
  };

  // フォーマット作成フォームのリセット
  const resetFormatForm = () => {
    setFormatName("");
    setFormatDescription("");
  };

  // フォーマット編集フォームのリセット
  const resetEditForm = () => {
    setEditingFormatId(null);
    setEditingFormatName("");
    setEditingFormatDescription("");
  };

  return {
    // 状態
    formatName,
    formatDescription,
    editingFormatId,
    editingFormatName,
    editingFormatDescription,
    
    // セッター
    setFormatName,
    setFormatDescription,
    setEditingFormatName,
    setEditingFormatDescription,
    
    // ハンドラー
    handleFormatEdit,
    handleFormatCancelEdit,
    resetFormatForm,
    resetEditForm,
  };
}; 