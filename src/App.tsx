import React from "react";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import "./App.css";
import { auth } from "./firebase";

// コンテキスト
import { AppProvider, useAppContext } from "./context";

// カスタムフック
import { useAuth } from "./hooks/useAuth";
import { useFileDownload } from "./hooks/useFileDownload";
import { useFileProcessing } from "./hooks/useFileProcessing";
import { useFormatManagement } from "./hooks/useFormatManagement";
import { useFormats } from "./hooks/useFormats";
import { useHistory } from "./hooks/useHistory";
import { usePdfJs } from "./hooks/usePdfJs";
import { useTemplateManagement } from "./hooks/useTemplateManagement";
import { useTemplates } from "./hooks/useTemplates";

// コンポーネント
import { Header } from "./components/Header";
import { LoginButton } from "./components/LoginButton";
import { MainContent } from "./components/MainContent";
import { Notification } from "./components/Notification";
import { Sidebar } from "./components/Sidebar";

// 型定義

// メインアプリケーションコンポーネント
const AppContent = () => {
  // カスタムフックを使用
  const { user } = useAuth();
  const {
    activeTab,
    setActiveTab,
    historyFormatFilter,
    setHistoryFormatFilter,
  } = useAppContext();

  const {
    formats,
    selectedFormatId,
    setSelectedFormatId,
    formatLoading,
    createFormat,
    updateFormat,
    deleteFormat,
    fetchFormats,
  } = useFormats(user);

  const {
    templates,
    templateLoading,
    uploadTemplate,
    updateTemplate,
    deleteTemplate,
  } = useTemplates(user, selectedFormatId);

  const {
    history,
    historyLoading,
    historyPage,
    historyTotalPages,
    historyTotalCount,
    setHistoryPage,
    fetchHistory,
  } = useHistory(user, activeTab, historyFormatFilter);

  const {
    files,
    results,
    loading,
    handleFilesChange,
    handleAddFiles,
    handleRemoveFile,
    handleClearAllFiles,
    processMultipleFiles,
  } = useFileProcessing();

  // 状態管理フック
  const formatManagement = useFormatManagement();
  const templateManagement = useTemplateManagement();
  const { downloadingFiles, downloadInputFile, downloadXlsxFile } =
    useFileDownload();

  // PDF.jsライブラリを動的に読み込み
  usePdfJs();

  // 通知状態管理
  const [notification, setNotification] = React.useState<{
    message: string;
    type: "success" | "error";
    isVisible: boolean;
  }>({
    message: "",
    type: "success",
    isVisible: false,
  });

  const showNotification = (message: string, type: "success" | "error" = "success") => {
    setNotification({ message, type, isVisible: true });
  };

  const hideNotification = () => {
    setNotification(prev => ({ ...prev, isVisible: false }));
  };

  // フォーマット関連のハンドラー
  const handleFormatCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formatManagement.formatName.trim()) return;

    try {
      await createFormat(
        formatManagement.formatName,
        formatManagement.formatDescription
      );
      // 緑色の通知を表示
      showNotification(`フォーマット「${formatManagement.formatName}」が正常に作成されました！`, "success");
      formatManagement.resetFormatForm();
    } catch (error) {
      alert(
        `フォーマット作成に失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  const handleFormatUpdate = async (formatId: string) => {
    if (!formatManagement.editingFormatName.trim()) return;

    try {
      await updateFormat(
        formatId,
        formatManagement.editingFormatName,
        formatManagement.editingFormatDescription
      );
      // 緑色の通知を表示
      showNotification(`フォーマット「${formatManagement.editingFormatName}」が正常に更新されました！`, "success");
      formatManagement.resetEditForm();
    } catch (error) {
      alert(
        `フォーマット更新に失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  const handleFormatDelete = async (formatId: string) => {
    if (
      !confirm(
        "このフォーマットを削除しますか？関連するテンプレートも削除されます。"
      )
    ) {
      return;
    }

    try {
      await deleteFormat(formatId);
    } catch (error) {
      alert(
        `フォーマット削除に失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  // テンプレート関連のハンドラー
  const handleTemplateUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !templateManagement.templateFile ||
      !templateManagement.templateName.trim() ||
      !selectedFormatId
    )
      return;

    // expected_per_pageのバリデーション
    const expectedPerPage = templateManagement.templateExpectedPerPage;
    if (expectedPerPage < 1 || expectedPerPage > 20) {
      templateManagement.setTemplateFileError(
        "ページあたり期待検出数は1から20の間で入力してください"
      );
      return;
    }

    try {
      await uploadTemplate(
        templateManagement.templateFile,
        templateManagement.templateName,
        expectedPerPage
      );
      // 緑色の通知を表示
      showNotification(`テンプレート「${templateManagement.templateName}」が正常にアップロードされました！`, "success");
      
      templateManagement.setTemplateSuccessMessage(
        `テンプレート「${templateManagement.templateName}」が正常にアップロードされました！`
      );
      templateManagement.resetTemplateForm();
      fetchFormats(); // テンプレート数を更新
      
      // 3秒後に成功メッセージを消す
      setTimeout(() => {
        templateManagement.setTemplateSuccessMessage("");
      }, 3000);
    } catch (error) {
      templateManagement.setTemplateFileError(
        `テンプレートアップロードに失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  const handleTemplateDelete = async (templateId: string) => {
    if (!confirm("このテンプレートを削除しますか？")) {
      return;
    }

    try {
      await deleteTemplate(templateId);
      fetchFormats(); // テンプレート数を更新
    } catch (error) {
      alert(
        `テンプレート削除に失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  const handleTemplateUpdate = async (templateId: string) => {
    if (!templateManagement.editingTemplateName.trim()) return;

    // expected_per_pageのバリデーション
    const expectedPerPage = templateManagement.editingTemplateExpectedPerPage;
    if (expectedPerPage < 1 || expectedPerPage > 20) {
      templateManagement.setTemplateFileError(
        "ページあたり期待検出数は1から20の間で入力してください"
      );
      return;
    }

    try {
      await updateTemplate(
        templateId, 
        templateManagement.editingTemplateName,
        expectedPerPage
      );
      // 緑色の通知を表示
      showNotification(`テンプレート「${templateManagement.editingTemplateName}」が更新されました！`, "success");
      
      templateManagement.setTemplateSuccessMessage(
        `テンプレート「${templateManagement.editingTemplateName}」が更新されました！`
      );
      templateManagement.resetEditForm();
      
      // 3秒後に成功メッセージを消す
      setTimeout(() => {
        templateManagement.setTemplateSuccessMessage("");
      }, 3000);
    } catch (error) {
      templateManagement.setTemplateFileError(
        `テンプレート更新に失敗しました: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  };

  // ファイル処理のハンドラー
  const handleMultipleFilesSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0 || !selectedFormatId) return;

    await processMultipleFiles(selectedFormatId);

    // 処理が成功した場合は履歴を更新
    if (activeTab === "history") {
      setHistoryPage(1);
      fetchHistory(1, historyFormatFilter);
    }
  };

  // 認証関連のハンドラー
  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100"
      style={{ width: "100vw", maxWidth: "none" }}
    >
      <div
        className="w-full px-4 py-4"
        style={{ maxWidth: "none", margin: "0" }}
      >
        {/* ヘッダー */}
        <Header />

        {/* 未ログイン時のログインボタン */}
        {!user && <LoginButton onLogin={handleLogin} />}

        {/* ログイン済みユーザーのみUIを表示 */}
        {user && (
          <div className="flex gap-6">
            {/* 左サイドバー */}
            <Sidebar
              user={user}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onLogout={handleLogout}
            />

            {/* メインコンテンツ */}
            <MainContent
              activeTab={activeTab}
              // UploadTab props
              formats={formats}
              selectedFormatId={selectedFormatId}
              onFormatChange={setSelectedFormatId}
              files={files}
              results={results}
              loading={loading}
              onFilesChange={handleFilesChange}
              onAddFiles={handleAddFiles}
              onRemoveFile={handleRemoveFile}
              onClearAllFiles={handleClearAllFiles}
              onSubmit={handleMultipleFilesSubmit}
              // FormatsTab props
              formatName={formatManagement.formatName}
              formatDescription={formatManagement.formatDescription}
              formatLoading={formatLoading}
              editingFormatId={formatManagement.editingFormatId}
              editingFormatName={formatManagement.editingFormatName}
              editingFormatDescription={
                formatManagement.editingFormatDescription
              }
              onFormatNameChange={formatManagement.setFormatName}
              onFormatDescriptionChange={formatManagement.setFormatDescription}
              onCreateFormat={handleFormatCreate}
              onEditFormat={formatManagement.handleFormatEdit}
              onUpdateFormat={handleFormatUpdate}
              onCancelEdit={formatManagement.handleFormatCancelEdit}
              onDeleteFormat={handleFormatDelete}
              // TemplatesTab props
              templates={templates}
              templateFile={templateManagement.templateFile}
              templateName={templateManagement.templateName}
              templateExpectedPerPage={templateManagement.templateExpectedPerPage}
              templateLoading={templateLoading}
              templatePreviewUrl={templateManagement.templatePreviewUrl}
              templateFileError={templateManagement.templateFileError}
              templateSuccessMessage={templateManagement.templateSuccessMessage}
              editingTemplateId={templateManagement.editingTemplateId}
              editingTemplateName={templateManagement.editingTemplateName}
              editingTemplateExpectedPerPage={templateManagement.editingTemplateExpectedPerPage}
              onTemplateFileChange={templateManagement.handleTemplateFileChange}
              onTemplateNameChange={templateManagement.setTemplateName}
              onTemplateExpectedPerPageChange={templateManagement.setTemplateExpectedPerPage}
              setEditingTemplateName={templateManagement.setEditingTemplateName}
              setEditingTemplateExpectedPerPage={templateManagement.setEditingTemplateExpectedPerPage}
              onUploadTemplate={handleTemplateUpload}
              onEditTemplate={templateManagement.handleTemplateEdit}
              onUpdateTemplate={handleTemplateUpdate}
              onCancelTemplateEdit={templateManagement.handleTemplateCancelEdit}
              onDeleteTemplate={handleTemplateDelete}
              // HistoryTab props
              history={history}
              historyLoading={historyLoading}
              historyPage={historyPage}
              historyTotalPages={historyTotalPages}
              historyTotalCount={historyTotalCount}
              historyFormatFilter={historyFormatFilter}
              downloadingFiles={downloadingFiles}
              onHistoryFormatFilterChange={setHistoryFormatFilter}
              onHistoryPageChange={setHistoryPage}
              onDownloadInputFile={downloadInputFile}
              onDownloadXlsxFile={downloadXlsxFile}
            />
          </div>
        )}
        
        {/* 通知 */}
        <Notification
          message={notification.message}
          type={notification.type}
          isVisible={notification.isVisible}
          onClose={hideNotification}
        />
      </div>
    </div>
  );
};

// アプリケーションのルートコンポーネント
function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
