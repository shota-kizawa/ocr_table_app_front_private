import React from "react";
import type { FileResult, FormatInfo } from "../types";

interface UploadTabProps {
  formats: FormatInfo[];
  selectedFormatId: string;
  onFormatChange: (formatId: string) => void;
  files: File[];
  results: FileResult[];
  loading: boolean;
  onFilesChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddFiles: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: (index: number) => void;
  onClearAllFiles: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const UploadTab: React.FC<UploadTabProps> = ({
  formats,
  selectedFormatId,
  onFormatChange,
  files,
  results,
  loading,
  onFilesChange,
  onAddFiles,
  onRemoveFile,
  onClearAllFiles,
  onSubmit,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
      <div className="text-center mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          ファイルをアップロード
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          画像（jpg, png, bmp, tiff等）またはPDFをアップロードできます
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4 md:space-y-6">
        {/* フォーマット選択 */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            分析フォーマット
          </label>
          <select
            value={selectedFormatId}
            onChange={(e) => onFormatChange(e.target.value)}
            className="w-full p-2 md:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">フォーマットを選択してください</option>
            {formats.map((format) => (
              <option key={format.id} value={format.id}>
                {format.name} ({format.template_count}個のテンプレート)
              </option>
            ))}
          </select>
        </div>

        {/* ファイル選択エリア */}
        {files.length === 0 ? (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 md:p-8 text-center hover:border-blue-400 transition duration-200">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.bmp,.tif,.tiff,.pdf"
              onChange={onFilesChange}
              multiple
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input" className="cursor-pointer block">
              <div className="text-4xl md:text-6xl mb-2 md:mb-4">📁</div>
              <p className="text-base md:text-lg font-semibold text-gray-700 mb-1 md:mb-2">
                ファイルを選択またはドラッグ&ドロップ
              </p>
              <p className="text-gray-500 text-sm md:text-base">
                対応形式: JPG, PNG, BMP, TIFF, PDF (複数選択可能)
              </p>
            </label>
          </div>
        ) : (
          <div className="text-center">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.bmp,.tif,.tiff,.pdf"
              onChange={onAddFiles}
              multiple
              className="hidden"
              id="add-files-input"
            />
            <label
              htmlFor="add-files-input"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-200 cursor-pointer text-sm"
            >
              ➕ ファイルを追加
            </label>
            <p className="text-gray-500 text-xs mt-2">
              さらにファイルを追加する場合はこちらをクリック
            </p>
          </div>
        )}

        {files.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 md:p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-blue-800 font-semibold text-sm md:text-base">
                選択されたファイル ({files.length}個):
              </p>
              <button
                onClick={onClearAllFiles}
                className="bg-red-100 hover:bg-red-200 text-red-700 hover:text-red-800 px-3 py-1.5 rounded-md text-sm font-medium transition duration-200"
              >
                🗑️ 全て削除
              </button>
            </div>
            <div className="space-y-2">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-2 p-2 bg-white rounded border border-blue-100"
                >
                  <div className="flex items-center gap-2 text-blue-700 text-sm flex-1 min-w-0">
                    <span>📄</span>
                    <span className="truncate">{file.name}</span>
                    <span className="text-blue-500 text-xs flex-shrink-0">
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                  <button
                    onClick={() => onRemoveFile(index)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 w-6 h-6 rounded-full text-sm transition duration-200 flex-shrink-0 flex items-center justify-center"
                    title="このファイルを削除"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-blue-200">
              <p className="text-blue-600 text-xs text-center">
                💡 個別のファイルを削除する場合は右側の ✕
                ボタンを、全て削除する場合は上記の「全て削除」ボタンを使用してください
              </p>
            </div>
          </div>
        )}

        <div className="text-center">
          <button
            type="submit"
            disabled={files.length === 0 || !selectedFormatId || loading}
            className={`px-6 md:px-8 py-2 md:py-3 rounded-lg font-semibold text-white transition duration-200 text-sm md:text-base ${
              files.length === 0 || !selectedFormatId || loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 md:h-5 md:w-5 border-b-2 border-white"></div>
                分析中...
              </span>
            ) : files.length === 0 ? (
              "ファイルを選択してください"
            ) : (
              `分析を開始する (${files.length}個のファイル)`
            )}
          </button>
        </div>
      </form>

      {/* 結果表示 */}
      {results.length > 0 && (
        <div className="mt-6 md:mt-8">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
            処理結果 ({results.length}個のファイル)
          </h3>
          <div className="space-y-4">
            {results.map((result, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${
                  result.status === "completed"
                    ? "border-green-200 bg-green-50"
                    : result.status === "error"
                    ? "border-red-200 bg-red-50"
                    : result.status === "processing"
                    ? "border-blue-200 bg-blue-50"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-800 text-sm md:text-base">
                    {result.filename}
                  </h4>
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      result.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : result.status === "error"
                        ? "bg-red-100 text-red-800"
                        : result.status === "processing"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {result.status === "completed" && "✅ 完了"}
                    {result.status === "error" && "❌ エラー"}
                    {result.status === "processing" && "⏳ 処理中"}
                    {result.status === "pending" && "⏸️ 待機中"}
                  </span>
                </div>

                {result.status === "completed" && (
                  <div className="space-y-3">
                    <div className="text-green-700 text-sm">{result.message}</div>
                    {result.xlsx_url && (
                      <a
                        href={result.xlsx_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition duration-200 text-sm"
                      >
                        📊 Excelファイルをダウンロード
                      </a>
                    )}
                  </div>
                )}

                {result.status === "error" && (
                  <div className="text-red-700 text-sm">エラー: {result.error}</div>
                )}

                {result.status === "processing" && (
                  <div className="flex items-center gap-2 text-blue-700 text-sm">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-700"></div>
                    処理中...
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}; 