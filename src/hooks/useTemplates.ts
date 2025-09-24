import type { User } from "firebase/auth";
import { useEffect, useState } from "react";
import { templateApi } from "../services/api";
import type { TemplateInfo } from "../types";

export const useTemplates = (user: User | null, selectedFormatId: string) => {
  const [templates, setTemplates] = useState<TemplateInfo[]>([]);
  const [templateLoading, setTemplateLoading] = useState(false);

  const fetchTemplatesByFormat = async (formatId: string) => {
    try {
      const data = await templateApi.fetchTemplatesByFormat(formatId);
      setTemplates(data);
    } catch (error) {
      console.error("Error fetching templates:", error);
    }
  };

  const uploadTemplate = async (file: File, name: string, expectedPerPage: number = 1) => {
    if (!selectedFormatId) return;
    
    setTemplateLoading(true);
    try {
      await templateApi.uploadTemplate(selectedFormatId, file, name, expectedPerPage);
      await fetchTemplatesByFormat(selectedFormatId);
    } catch (error) {
      console.error("Error uploading template:", error);
      throw error;
    } finally {
      setTemplateLoading(false);
    }
  };

  const updateTemplate = async (templateId: string, newName: string, expectedPerPage: number = 1) => {
    if (!selectedFormatId) return;
    
    try {
      await templateApi.updateTemplate(selectedFormatId, templateId, newName, expectedPerPage);
      await fetchTemplatesByFormat(selectedFormatId);
    } catch (error) {
      console.error("Error updating template:", error);
      throw error;
    }
  };

  const deleteTemplate = async (templateId: string) => {
    if (!selectedFormatId) return;
    
    try {
      await templateApi.deleteTemplate(selectedFormatId, templateId);
      await fetchTemplatesByFormat(selectedFormatId);
    } catch (error) {
      console.error("Error deleting template:", error);
      throw error;
    }
  };

  useEffect(() => {
    if (user && selectedFormatId) {
      fetchTemplatesByFormat(selectedFormatId);
    }
  }, [user, selectedFormatId]);

  return {
    templates,
    templateLoading,
    uploadTemplate,
    updateTemplate,
    deleteTemplate,
    fetchTemplatesByFormat,
  };
}; 