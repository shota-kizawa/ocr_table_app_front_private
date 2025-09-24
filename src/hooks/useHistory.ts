import type { User } from "firebase/auth";
import { useEffect, useState } from "react";
import { historyApi } from "../services/api";
import type { ProcessHistoryInfo } from "../types";

export const useHistory = (user: User | null, activeTab: string, historyFormatFilter: string) => {
  const [history, setHistory] = useState<ProcessHistoryInfo[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyPage, setHistoryPage] = useState(1);
  const [historyTotalPages, setHistoryTotalPages] = useState(1);
  const [historyTotalCount, setHistoryTotalCount] = useState(0);

  const fetchHistory = async (page: number = 1, formatFilter: string = "") => {
    try {
      setHistoryLoading(true);
      const data = await historyApi.fetchHistory(page, formatFilter);
      setHistory(data.history);
      setHistoryPage(data.pagination.page);
      setHistoryTotalPages(data.pagination.total_pages);
      setHistoryTotalCount(data.pagination.total_count);
    } catch (error) {
      console.error("Error fetching history:", error);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (user && activeTab === "history") {
      setHistoryPage(1);
      fetchHistory(1, historyFormatFilter);
    }
  }, [user, activeTab, historyFormatFilter]);

  return {
    history,
    historyLoading,
    historyPage,
    historyTotalPages,
    historyTotalCount,
    setHistoryPage,
    fetchHistory,
  };
}; 