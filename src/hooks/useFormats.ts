import type { User } from "firebase/auth";
import { useEffect, useState } from "react";
import { formatApi } from "../services/api";
import type { FormatInfo } from "../types";

export const useFormats = (user: User | null) => {
  const [formats, setFormats] = useState<FormatInfo[]>([]);
  const [selectedFormatId, setSelectedFormatId] = useState<string>("");
  const [formatLoading, setFormatLoading] = useState(false);

  const fetchFormats = async () => {
    try {
      const data = await formatApi.fetchFormats();
      setFormats(data);
      // 最初のフォーマットを選択
      if (data.length > 0 && !selectedFormatId) {
        setSelectedFormatId(data[0].id);
      }
    } catch (error) {
      console.error("Error fetching formats:", error);
    }
  };

  const createFormat = async (name: string, description: string) => {
    setFormatLoading(true);
    try {
      await formatApi.createFormat(name, description);
      await fetchFormats();
    } catch (error) {
      console.error("Error creating format:", error);
      throw error;
    } finally {
      setFormatLoading(false);
    }
  };

  const updateFormat = async (formatId: string, name: string, description: string) => {
    try {
      await formatApi.updateFormat(formatId, name, description);
      await fetchFormats();
    } catch (error) {
      console.error("Error updating format:", error);
      throw error;
    }
  };

  const deleteFormat = async (formatId: string) => {
    try {
      await formatApi.deleteFormat(formatId);
      await fetchFormats();
      if (selectedFormatId === formatId) {
        setSelectedFormatId("");
      }
    } catch (error) {
      console.error("Error deleting format:", error);
      throw error;
    }
  };

  useEffect(() => {
    if (user) {
      fetchFormats();
    }
  }, [user]);

  return {
    formats,
    selectedFormatId,
    setSelectedFormatId,
    formatLoading,
    createFormat,
    updateFormat,
    deleteFormat,
    fetchFormats,
  };
}; 