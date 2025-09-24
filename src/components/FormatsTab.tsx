import React from "react";
import type { FormatInfo } from "../types";

interface FormatsTabProps {
  formats: FormatInfo[];
  formatName: string;
  formatDescription: string;
  formatLoading: boolean;
  editingFormatId: string | null;
  editingFormatName: string;
  editingFormatDescription: string;
  onFormatNameChange: (name: string) => void;
  onFormatDescriptionChange: (description: string) => void;
  onCreateFormat: (e: React.FormEvent) => void;
  onEditFormat: (format: FormatInfo) => void;
  onUpdateFormat: (formatId: string) => void;
  onCancelEdit: () => void;
  onDeleteFormat: (formatId: string) => void;
}

export const FormatsTab: React.FC<FormatsTabProps> = ({
  formats,
  formatName,
  formatDescription,
  formatLoading,
  editingFormatId,
  editingFormatName,
  editingFormatDescription,
  onFormatNameChange,
  onFormatDescriptionChange,
  onCreateFormat,
  onEditFormat,
  onUpdateFormat,
  onCancelEdit,
  onDeleteFormat,
}) => {
  return (
    <div className="space-y-4 md:space-y-8">
      {/* フォーマット作成 */}
      <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          新しいフォーマットを作成
        </h3>
        <form onSubmit={onCreateFormat} className="space-y-4 md:space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              フォーマット名
            </label>
            <input
              type="text"
              placeholder="例：請求書フォーマット1、報告書フォーマット1など"
              value={formatName}
              onChange={(e) => onFormatNameChange(e.target.value)}
              className="w-full p-2 md:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              説明
            </label>
            <textarea
              placeholder="フォーマットの説明を入力してください"
              value={formatDescription}
              onChange={(e) => onFormatDescriptionChange(e.target.value)}
              rows={3}
              className="w-full p-2 md:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={formatLoading || !formatName.trim()}
            className={`w-full py-2 md:py-3 rounded-lg font-semibold text-white transition duration-200 text-sm md:text-base ${
              formatLoading || !formatName.trim()
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 shadow-lg"
            }`}
          >
            {formatLoading ? "作成中..." : "フォーマットを作成"}
          </button>
        </form>
      </div>

      {/* フォーマット一覧 */}
      <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          フォーマット一覧
        </h3>
        {formats.length === 0 ? (
          <div className="text-center py-8 md:py-12">
            <div className="text-4xl md:text-6xl mb-2 md:mb-4">📋</div>
            <p className="text-gray-600 text-base md:text-lg">フォーマットがありません</p>
            <p className="text-gray-500 text-sm md:text-base">
              新しいフォーマットを作成してください
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {formats.map((format) => (
              <div
                key={format.id}
                className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-lg transition duration-200"
              >
                <div className="space-y-2 md:space-y-3">
                  {editingFormatId === format.id ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={editingFormatName}
                        onChange={(e) => onFormatNameChange(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <textarea
                        value={editingFormatDescription}
                        onChange={(e) => onFormatDescriptionChange(e.target.value)}
                        rows={2}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => onUpdateFormat(format.id)}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white py-1.5 px-2 md:py-2 md:px-3 rounded-md text-xs md:text-sm font-semibold transition duration-200"
                        >
                          保存
                        </button>
                        <button
                          onClick={onCancelEdit}
                          className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-1.5 px-2 md:py-2 md:px-3 rounded-md text-xs md:text-sm font-semibold transition duration-200"
                        >
                          キャンセル
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="font-semibold text-gray-800 text-sm md:text-lg">
                        {format.name}
                      </h4>
                      <p className="text-xs md:text-sm text-gray-500 mb-2">
                        {format.description}
                      </p>
                      <p className="text-xs md:text-sm text-gray-500">
                        テンプレート数: {format.template_count}個
                      </p>
                      <p className="text-xs md:text-sm text-gray-500">
                        作成日:{" "}
                        {new Date(format.created_at).toLocaleDateString("ja-JP", {
                          year: "numeric",
                          month: "2-digit",
                          day: "2-digit",
                        })}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {editingFormatId !== format.id && (
                      <button
                        onClick={() => onEditFormat(format)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-2 md:py-2 md:px-3 rounded-md text-xs md:text-sm font-semibold transition duration-200"
                      >
                        編集
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteFormat(format.id)}
                      className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 hover:text-red-800 py-1.5 px-2 md:py-2 md:px-3 rounded-md text-xs md:text-sm font-semibold transition duration-200"
                    >
                      削除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}; 