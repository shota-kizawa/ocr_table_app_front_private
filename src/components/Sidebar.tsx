import type { User } from "firebase/auth";
import React from "react";
import type { ActiveTab } from "../types";

interface SidebarProps {
  user: User;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  user,
  activeTab,
  onTabChange,
  onLogout,
}) => {
  return (
    <div className="w-72 flex-shrink-0">
      <div className="bg-white rounded-lg shadow-lg p-4 sticky top-4">
        {/* ログイン情報 - サイドバーの一番上 */}
        <div className="mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-semibold text-sm md:text-base">
                {user.displayName?.[0] || user.email?.[0] || "U"}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-800 text-sm md:text-base truncate">
                {user.displayName || user.email}
              </p>
              <p className="text-xs md:text-sm text-gray-500">ログイン中</p>
            </div>
            <button
              onClick={onLogout}
              className="bg-gray-500 hover:bg-gray-600 text-white px-2 py-1 md:px-3 md:py-1.5 rounded-lg transition duration-200 text-xs md:text-sm flex-shrink-0"
            >
              ログアウト
            </button>
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-4">メニュー</h3>
        <div className="space-y-2">
          <button
            onClick={() => onTabChange("upload")}
            className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition duration-200 text-sm ${
              activeTab === "upload"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
            }`}
          >
            📄 ファイルアップロード
          </button>
          <button
            onClick={() => onTabChange("formats")}
            className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition duration-200 text-sm ${
              activeTab === "formats"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
            }`}
          >
            📋 フォーマット管理
          </button>
          <button
            onClick={() => onTabChange("templates")}
            className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition duration-200 text-sm ${
              activeTab === "templates"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
            }`}
          >
            🎨 テンプレート管理
          </button>
          <button
            onClick={() => onTabChange("history")}
            className={`w-full text-left px-4 py-3 rounded-lg font-semibold transition duration-200 text-sm ${
              activeTab === "history"
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
            }`}
          >
            📊 処理履歴
          </button>
        </div>
      </div>
    </div>
  );
}; 