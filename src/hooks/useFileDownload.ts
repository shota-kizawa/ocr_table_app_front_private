import { useState } from "react";
import { auth } from "../firebase";

export const useFileDownload = () => {
  const [downloadingFiles, setDownloadingFiles] = useState<Set<string>>(new Set());

  const downloadInputFile = async (historyId: string, filename: string) => {
    try {
      setDownloadingFiles((prev) => new Set(prev).add(`input-${historyId}`));
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(
        `${apiBaseUrl}/api/download/input/${historyId}`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Download failed: ${response.status} ${response.statusText} - ${errorText}`
        );
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Download error:", error);
      alert(
        `ダウンロードに失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setDownloadingFiles((prev) => {
        const newSet = new Set(prev);
        newSet.delete(`input-${historyId}`);
        return newSet;
      });
    }
  };

  const downloadXlsxFile = async (historyId: string, filename: string) => {
    try {
      setDownloadingFiles((prev) => new Set(prev).add(`xlsx-${historyId}`));
      const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(
        `${apiBaseUrl}/api/download/xlsx/${historyId}`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Download failed: ${response.status} ${response.statusText} - ${errorText}`
        );
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Download error:", error);
      alert(
        `ダウンロードに失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setDownloadingFiles((prev) => {
        const newSet = new Set(prev);
        newSet.delete(`xlsx-${historyId}`);
        return newSet;
      });
    }
  };

  return {
    downloadingFiles,
    downloadInputFile,
    downloadXlsxFile,
  };
}; 