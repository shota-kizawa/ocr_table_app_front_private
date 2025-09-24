import React from "react";
import type { FormatInfo, TemplateInfo } from "../types";

interface TemplatesTabProps {
  formats: FormatInfo[];
  selectedFormatId: string;
  onFormatChange: (formatId: string) => void;
  templates: TemplateInfo[];
  templateFile: File | null;
  templateName: string;
  templateExpectedPerPage: number;
  templateLoading: boolean;
  templatePreviewUrl: string;
  templateFileError: string;
  templateSuccessMessage: string;
  editingTemplateId: string | null;
  editingTemplateName: string;
  editingTemplateExpectedPerPage: number;
  onTemplateFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onTemplateNameChange: (name: string) => void;
  onTemplateExpectedPerPageChange: (value: number) => void;
  setEditingTemplateName: (name: string) => void;
  setEditingTemplateExpectedPerPage: (value: number) => void;
  onUploadTemplate: (e: React.FormEvent) => void;
  onEditTemplate: (template: TemplateInfo) => void;
  onUpdateTemplate: (templateId: string) => void;
  onCancelEdit: () => void;
  onDeleteTemplate: (templateId: string) => void;
}

export const TemplatesTab: React.FC<TemplatesTabProps> = ({
  formats,
  selectedFormatId,
  onFormatChange,
  templates,
  templateFile,
  templateName,
  templateExpectedPerPage,
  templateLoading,
  templatePreviewUrl,
  templateFileError,
  templateSuccessMessage,
  editingTemplateId,
  editingTemplateName,
  editingTemplateExpectedPerPage,
  onTemplateFileChange,
  onTemplateNameChange,
  onTemplateExpectedPerPageChange,
  setEditingTemplateName,
  setEditingTemplateExpectedPerPage,
  onUploadTemplate,
  onEditTemplate,
  onUpdateTemplate,
  onCancelEdit,
  onDeleteTemplate,
}) => {
  return (
    <div className="space-y-4 md:space-y-8">
      {/* フォーマット選択 */}
      <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
          フォーマット選択
        </h3>
        <select
          value={selectedFormatId}
          onChange={(e) => onFormatChange(e.target.value)}
          className="w-full p-2 md:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">フォーマットを選択してください</option>
          {formats.map((format) => (
            <option key={format.id} value={format.id}>
              {format.name} ({format.template_count}個のテンプレート)
            </option>
          ))}
        </select>
      </div>

      {selectedFormatId && (
        <>
          {/* テンプレートアップロード */}
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
              新しいテンプレートをアップロード
            </h3>
            <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">
              テーブル形式の画像をアップロードして、OCR処理のテンプレートとして登録します。
              アップロード後は、選択したフォーマットで画像の解析が可能になります。
            </p>
            <form
              onSubmit={onUploadTemplate}
              className="space-y-4 md:space-y-6"
            >
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  テンプレート画像
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 md:p-6 text-center hover:border-blue-400 transition duration-200">
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg"
                    onChange={onTemplateFileChange}
                    className="hidden"
                    id="template-file-input"
                  />
                  <label
                    htmlFor="template-file-input"
                    className="cursor-pointer block"
                  >
                    <div className="text-4xl md:text-6xl mb-2 md:mb-4">🖼️</div>
                    <p className="text-base md:text-lg font-semibold text-gray-700 mb-1 md:mb-2">
                      画像を選択またはドラッグ&ドロップ
                    </p>
                    <p className="text-gray-500 text-sm md:text-base">
                      対応形式: PNG, JPEG (最大5MB)
                    </p>
                  </label>
                </div>
                {templateFileError && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-red-600 text-xs">
                      ⚠️ {templateFileError}
                    </p>
                  </div>
                )}
                {templateFile && !templateFileError && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                    <p className="text-green-800 font-semibold text-sm">
                      ✅ 選択されたファイル: {templateFile.name}
                    </p>
                    <p className="text-green-600 text-xs mt-1">
                      サイズ: {(templateFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                )}
                {templatePreviewUrl && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-800 mb-2 md:mb-3 text-sm md:text-base">
                      プレビュー
                    </h4>
                    <div className="relative">
                      <img
                        src={templatePreviewUrl}
                        alt="テンプレートプレビュー"
                        className="max-w-full h-auto rounded-lg shadow-md border border-gray-200"
                      />
                      <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                        プレビュー
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  テンプレート名
                </label>
                <input
                  type="text"
                  placeholder="例：表形式A、表形式B、カスタム表など"
                  value={templateName}
                  onChange={(e) => onTemplateNameChange(e.target.value)}
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ページあたり期待テンプレート表検出数
                </label>
                <input
                  type="text"
                  value={templateExpectedPerPage}
                  onChange={(e) => {
                    onTemplateExpectedPerPageChange(e.target.value === '' ? 0 : Number(e.target.value) || 0);
                  }}
                  placeholder="1"
                  className="w-full p-2 md:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  1ページあたりに検出したいテンプレート表の数を指定してください（1-20）
                </p>
              </div>

              <button
                type="submit"
                disabled={
                  templateLoading ||
                  !templateFile ||
                  !templateName.trim() ||
                  !!templateFileError
                }
                className={`w-full py-2 md:py-3 rounded-lg font-semibold text-white transition duration-200 text-sm md:text-base ${
                  templateLoading ||
                  !templateFile ||
                  !templateName.trim() ||
                  !!templateFileError
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 shadow-lg"
                }`}
              >
                {templateLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 md:h-5 md:w-5 border-b-2 border-white"></div>
                    アップロード中...
                  </span>
                ) : (
                  "テンプレートをアップロード"
                )}
              </button>
            </form>
            
            {/* 成功メッセージ */}
            {templateSuccessMessage && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center">
                  <div className="text-green-500 mr-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-green-800 font-medium">{templateSuccessMessage}</p>
                </div>
              </div>
            )}
          </div>

          {/* テンプレート一覧 */}
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6">
              テンプレート一覧
            </h3>
            {templates.length === 0 ? (
              <div className="text-center py-8 md:py-12">
                <div className="text-4xl md:text-6xl mb-2 md:mb-4">🎨</div>
                <p className="text-gray-600 text-base md:text-lg">
                  テンプレートがありません
                </p>
                <p className="text-gray-500 text-sm md:text-base">
                  新しいテンプレートをアップロードしてください
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-lg transition duration-200"
                  >
                    <div className="mb-3 md:mb-4">
                      <img
                        src={template.url}
                        alt={template.name}
                        className="w-full h-24 md:h-32 object-cover rounded-lg border border-gray-200"
                      />
                    </div>

                    <div className="space-y-2 md:space-y-3">
                      {editingTemplateId === template.id ? (
                        <div className="space-y-2">
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                              テンプレート名
                            </label>
                            <input
                              type="text"
                              value={editingTemplateName}
                              onChange={(e) =>
                                setEditingTemplateName(e.target.value)
                              }
                              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                              ページあたり期待テンプレート表検出数
                            </label>
                            <input
                              type="text"
                              value={editingTemplateExpectedPerPage}
                              onChange={(e) => {
                                setEditingTemplateExpectedPerPage(e.target.value === '' ? 0 : Number(e.target.value) || 0);
                              }}
                              placeholder="1"
                              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            />
                          </div>
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => onUpdateTemplate(template.id)}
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
                            {template.name}
                          </h4>
                          <p className="text-xs md:text-sm text-gray-500">
                            ページあたり表検出数: {template.expected_per_page}個
                          </p>
                          <p className="text-xs md:text-sm text-gray-500">
                            作成日:{" "}
                            {new Date(template.created_at).toLocaleDateString(
                              "ja-JP",
                              {
                                year: "numeric",
                                month: "2-digit",
                                day: "2-digit",
                              }
                            )}
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        {editingTemplateId !== template.id && (
                          <button
                            onClick={() => onEditTemplate(template)}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-2 md:py-2 md:px-3 rounded-md text-xs md:text-sm font-semibold transition duration-200"
                          >
                            編集
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteTemplate(template.id)}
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
        </>
      )}
    </div>
  );
}; 