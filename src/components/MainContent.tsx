import React from "react";
import type { ActiveTab, FileResult, FormatInfo, ProcessHistoryInfo, TemplateInfo } from "../types";
import { FormatsTab } from "./FormatsTab";
import { HistoryTab } from "./HistoryTab";
import { TemplatesTab } from "./TemplatesTab";
import { UploadTab } from "./UploadTab";

interface MainContentProps {
  activeTab: ActiveTab;
  // UploadTab props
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
  // FormatsTab props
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
  // TemplatesTab props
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
  onCancelTemplateEdit: () => void;
  onDeleteTemplate: (templateId: string) => void;
  // HistoryTab props
  history: ProcessHistoryInfo[];
  historyLoading: boolean;
  historyPage: number;
  historyTotalPages: number;
  historyTotalCount: number;
  historyFormatFilter: string;
  downloadingFiles: Set<string>;
  onHistoryFormatFilterChange: (formatId: string) => void;
  onHistoryPageChange: (page: number) => void;
  onDownloadInputFile: (historyId: string, filename: string) => void;
  onDownloadXlsxFile: (historyId: string, filename: string) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  activeTab,
  // UploadTab props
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
  // FormatsTab props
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
  // TemplatesTab props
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
  onCancelTemplateEdit,
  onDeleteTemplate,
  // HistoryTab props
  history,
  historyLoading,
  historyPage,
  historyTotalPages,
  historyTotalCount,
  historyFormatFilter,
  downloadingFiles,
  onHistoryFormatFilterChange,
  onHistoryPageChange,
  onDownloadInputFile,
  onDownloadXlsxFile,
}) => {
  return (
    <div className="flex-1">
      {activeTab === "upload" && (
        <UploadTab
          formats={formats}
          selectedFormatId={selectedFormatId}
          onFormatChange={onFormatChange}
          files={files}
          results={results}
          loading={loading}
          onFilesChange={onFilesChange}
          onAddFiles={onAddFiles}
          onRemoveFile={onRemoveFile}
          onClearAllFiles={onClearAllFiles}
          onSubmit={onSubmit}
        />
      )}

      {activeTab === "formats" && (
        <FormatsTab
          formats={formats}
          formatName={formatName}
          formatDescription={formatDescription}
          formatLoading={formatLoading}
          editingFormatId={editingFormatId}
          editingFormatName={editingFormatName}
          editingFormatDescription={editingFormatDescription}
          onFormatNameChange={onFormatNameChange}
          onFormatDescriptionChange={onFormatDescriptionChange}
          onCreateFormat={onCreateFormat}
          onEditFormat={onEditFormat}
          onUpdateFormat={onUpdateFormat}
          onCancelEdit={onCancelEdit}
          onDeleteFormat={onDeleteFormat}
        />
      )}

      {activeTab === "templates" && (
        <TemplatesTab
          formats={formats}
          selectedFormatId={selectedFormatId}
          onFormatChange={onFormatChange}
          templates={templates}
          templateFile={templateFile}
          templateName={templateName}
          templateExpectedPerPage={templateExpectedPerPage}
          templateLoading={templateLoading}
          templatePreviewUrl={templatePreviewUrl}
          templateFileError={templateFileError}
          templateSuccessMessage={templateSuccessMessage}
          editingTemplateId={editingTemplateId}
          editingTemplateName={editingTemplateName}
          editingTemplateExpectedPerPage={editingTemplateExpectedPerPage}
          onTemplateFileChange={onTemplateFileChange}
          onTemplateNameChange={onTemplateNameChange}
          onTemplateExpectedPerPageChange={onTemplateExpectedPerPageChange}
          setEditingTemplateName={setEditingTemplateName}
          setEditingTemplateExpectedPerPage={setEditingTemplateExpectedPerPage}
          onUploadTemplate={onUploadTemplate}
          onEditTemplate={onEditTemplate}
          onUpdateTemplate={onUpdateTemplate}
          onCancelEdit={onCancelTemplateEdit}
          onDeleteTemplate={onDeleteTemplate}
        />
      )}

      {activeTab === "history" && (
        <HistoryTab
          formats={formats}
          history={history}
          historyLoading={historyLoading}
          historyPage={historyPage}
          historyTotalPages={historyTotalPages}
          historyTotalCount={historyTotalCount}
          historyFormatFilter={historyFormatFilter}
          downloadingFiles={downloadingFiles}
          onFormatFilterChange={onHistoryFormatFilterChange}
          onPageChange={onHistoryPageChange}
          onDownloadInputFile={onDownloadInputFile}
          onDownloadXlsxFile={onDownloadXlsxFile}
        />
      )}
    </div>
  );
}; 