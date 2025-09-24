import type { ReactNode } from "react";
import React, { createContext, useContext, useState } from "react";
import type { ActiveTab } from "../types";

interface AppContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  historyFormatFilter: string;
  setHistoryFormatFilter: (filter: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("upload");
  const [historyFormatFilter, setHistoryFormatFilter] = useState<string>("");

  const value = {
    activeTab,
    setActiveTab,
    historyFormatFilter,
    setHistoryFormatFilter,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}; 