import React from "react";
import type { FormatInfo, ProcessHistoryInfo } from "../types";

interface HistoryTabProps {
  formats: FormatInfo[];
  history: ProcessHistoryInfo[];
  historyLoading: boolean;
  historyPage: number;
  historyTotalPages: number;
  historyTotalCount: number;
  historyFormatFilter: string;
  downloadingFiles: Set<string>;
  onFormatFilterChange: (formatId: string) => void;
  onPageChange: (page: number) => void;
  onDownloadInputFile: (historyId: string, filename: string) => void;
  onDownloadXlsxFile: (historyId: string, filename: string) => void;
}

export const HistoryTab: React.FC<HistoryTabProps> = ({
  formats,
  history,
  historyLoading,
  historyPage,
  historyTotalPages,
  historyTotalCount,
  historyFormatFilter,
  downloadingFiles,
  onFormatFilterChange,
  onPageChange,
  onDownloadInputFile,
  onDownloadXlsxFile,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
      <div className="text-center mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          処理履歴
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          過去に処理したファイルの履歴を確認できます
        </p>
      </div>

      {/* フォーマットフィルター */}
      <div className="mb-4">
        <div className="flex items-center gap-3">
          <label htmlFor="format-filter" className="text-sm font-medium text-gray-700">
            フォーマット絞り込み:
          </label>
          <select
            id="format-filter"
            value={historyFormatFilter}
            onChange={(e) => onFormatFilterChange(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">全て</option>
            {formats.map((format) => (
              <option key={format.id} value={format.id}>
                {format.name}
              </option>
            ))}
          </select>
          {historyFormatFilter && (
            <span className="text-xs text-gray-500">
              ({formats.find((f) => f.id === historyFormatFilter)?.name} の履歴を表示中)
            </span>
          )}
        </div>
      </div>

      {historyLoading ? (
        <div className="text-center py-8 md:py-12">
          <div className="animate-spin rounded-full h-8 w-8 md:h-12 md:w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">履歴を読み込み中...</p>
        </div>
      ) : history.length === 0 ? (
        <div className="text-center py-8 md:py-12">
          <div className="text-4xl md:text-6xl mb-2 md:mb-4">📊</div>
          <p className="text-gray-600 text-base md:text-lg">処理履歴がありません</p>
          <p className="text-gray-500 text-sm md:text-base">
            ファイルをアップロードすると履歴が表示されます
          </p>
        </div>
      ) : (
        <div>
          {/* 履歴リスト */}
          <div className="space-y-2">
            {history.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200 bg-white"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-gray-800 text-sm truncate">
                        {item.input_filename}
                      </h3>
                      {item.status === "success" ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 flex-shrink-0">
                          ✅ 成功
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 flex-shrink-0">
                          ❌ エラー
                        </span>
                      )}
                    </div>
                    <div className="space-y-1 text-xs text-gray-500">
                      <div>フォーマット: {item.format_name}</div>
                      <div>
                        処理日時:{" "}
                        {new Date(item.created_at).toLocaleDateString("ja-JP", {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                        })}{" "}
                        {new Date(item.created_at).toLocaleTimeString("ja-JP", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      {item.status === "success" && (
                        <div className="flex gap-2 flex-wrap">
                          <button
                            onClick={() =>
                              onDownloadInputFile(item.id, item.input_filename)
                            }
                            disabled={downloadingFiles.has(`input-${item.id}`)}
                            className="inline-flex items-center px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-md hover:bg-blue-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {downloadingFiles.has(`input-${item.id}`) ? (
                              <>
                                <svg
                                  className="animate-spin -ml-1 mr-2 h-3 w-3 text-blue-800"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                  ></circle>
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                  ></path>
                                </svg>
                                ダウンロード中...
                              </>
                            ) : (
                              "📥 元ファイル"
                            )}
                          </button>
                          <button
                            onClick={() =>
                              onDownloadXlsxFile(
                                item.id,
                                item.input_filename.replace(/\.[^/.]+$/, "") + "_result.xlsx"
                              )
                            }
                            disabled={downloadingFiles.has(`xlsx-${item.id}`)}
                            className="inline-flex items-center px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-md hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {downloadingFiles.has(`xlsx-${item.id}`) ? (
                              <>
                                <svg
                                  className="animate-spin -ml-1 mr-2 h-3 w-3 text-blue-800"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                >
                                  <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                  ></circle>
                                  <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                  ></path>
                                </svg>
                                ダウンロード中...
                              </>
                            ) : (
                              "📥 Excel"
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                    {item.status === "error" && item.error_message && (
                      <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
                        エラー: {item.error_message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ページネーション */}
          {historyTotalPages > 1 && (
            <div className="mt-6 flex justify-center items-center gap-2">
              <button
                onClick={() => onPageChange(historyPage - 1)}
                disabled={historyPage <= 1}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                前へ
              </button>
              <span className="px-3 py-2 text-sm text-gray-600">
                {historyPage} / {historyTotalPages} ページ
              </span>
              <button
                onClick={() => onPageChange(historyPage + 1)}
                disabled={historyPage >= historyTotalPages}
                className="px-3 py-2 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
              >
                次へ
              </button>
            </div>
          )}

          {/* 総件数表示 */}
          {historyTotalCount > 0 && (
            <div className="mt-4 text-center text-sm text-gray-500">
              全 {historyTotalCount} 件の履歴
            </div>
          )}
        </div>
      )}
    </div>
  );
}; 