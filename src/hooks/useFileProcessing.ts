import { useEffect, useState } from "react";
import { processApi } from "../services/api";
import type { FileResult } from "../types";

export const useFileProcessing = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<FileResult[]>([]);
  const [loading, setLoading] = useState(false);

  // デバッグ用: 状態変化を監視
  useEffect(() => {
    console.log("files状態変化:", files.length, "個");
  }, [files]);

  useEffect(() => {
    console.log("results状態変化:", results.length, "個", results.map(r => ({ filename: r.filename, status: r.status })));
  }, [results]);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      console.log("handleFilesChange: 新しいファイルを選択", selectedFiles.length);
      setFiles(selectedFiles);
      setResults([]);
    }
  };

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    if (selectedFiles.length > 0) {
      console.log("handleAddFiles: ファイルを追加", selectedFiles.length);
      setFiles((prev) => [...prev, ...selectedFiles]);
      setResults([]);
    }
  };

  const handleRemoveFile = (index: number) => {
    console.log("handleRemoveFile: ファイルを削除", index, "現在のファイル数:", files.length);
    setFiles((prev) => {
      const newFiles = prev.filter((_, i) => i !== index);
      console.log("削除後のファイル数:", newFiles.length);
      return newFiles;
    });
    // 個別削除時は結果もクリア（分析が開始されるのを防ぐ）
    console.log("結果をクリア");
    setResults([]);
  };

  const handleClearAllFiles = () => {
    console.log("handleClearAllFiles: 全ファイルをクリア");
    setFiles([]);
    setResults([]);
  };

  const processMultipleFiles = async (formatId: string) => {
    if (files.length === 0 || !formatId) return;

    console.log("processMultipleFiles: 処理開始", files.length, "個のファイル");
    setLoading(true);
    
    // 処理開始時に即座にファイルをクリア（UIから「選択されたファイル」一覧を削除）
    setFiles([]);
    setResults([]);

    // 処理対象のファイルを保存（処理中にクリアしない）
    const filesToProcess = [...files];

    // 各ファイルの処理状態を初期化
    const initialResults = filesToProcess.map((file) => ({
      filename: file.name,
      status: "pending" as const,
      message: "",
      error: "",
    }));
    setResults(initialResults);

    try {
      // 各ファイルを順次処理
      for (let i = 0; i < filesToProcess.length; i++) {
        const file = filesToProcess[i];

        // 処理中状態に更新
        setResults((prev) =>
          prev.map((result, index) =>
            index === i ? { ...result, status: "processing" } : result
          )
        );

        try {
          const data = await processApi.processFile(file, formatId);

          // 結果を更新
          setResults((prev) =>
            prev.map((result, index) =>
              index === i
                ? {
                    ...result,
                    status: data.error ? "error" : "completed",
                    ...data,
                  }
                : result
            )
          );
        } catch {
          // エラー時の処理
          setResults((prev) =>
            prev.map((result, index) =>
              index === i
                ? {
                    ...result,
                    status: "error",
                    error: "通信エラーが発生しました",
                  }
                : result
            )
          );
        }
      }

      // 処理完了後は既にファイルはクリア済みなので何もしない
    } catch {
      console.error("Multiple files processing error");
    } finally {
      setLoading(false);
    }
  };

  return {
    files,
    results,
    loading,
    handleFilesChange,
    handleAddFiles,
    handleRemoveFile,
    handleClearAllFiles,
    processMultipleFiles,
  };
}; 