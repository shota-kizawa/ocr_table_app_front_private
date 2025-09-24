import { auth } from "../firebase";
import type { FormatInfo, ProcessHistoryInfo, TemplateInfo } from "../types";

const getApiBaseUrl = (): string => {
  return import.meta.env.VITE_API_BASE_URL;
};

const getAuthHeaders = async (): Promise<Record<string, string>> => {
  const token = await auth.currentUser?.getIdToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// フォーマット関連のAPI
export const formatApi = {
  async fetchFormats(): Promise<FormatInfo[]> {
    const res = await fetch(`${getApiBaseUrl()}/api/formats`, {
      headers: await getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Failed to fetch formats: ${res.status}`);
    return res.json();
  },

  async createFormat(name: string, description: string): Promise<void> {
    const res = await fetch(`${getApiBaseUrl()}/api/formats`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(await getAuthHeaders()),
      },
      body: JSON.stringify({ name: name.trim(), description: description.trim() }),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Failed to create format");
    }
  },

  async updateFormat(formatId: string, name: string, description: string): Promise<void> {
    const res = await fetch(`${getApiBaseUrl()}/api/formats/${formatId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(await getAuthHeaders()),
      },
      body: JSON.stringify({ name: name.trim(), description: description.trim() }),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Failed to update format");
    }
  },

  async deleteFormat(formatId: string): Promise<void> {
    const res = await fetch(`${getApiBaseUrl()}/api/formats/${formatId}`, {
      method: "DELETE",
      headers: await getAuthHeaders(),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Failed to delete format");
    }
  },
};

// テンプレート関連のAPI
export const templateApi = {
  async fetchTemplatesByFormat(formatId: string): Promise<TemplateInfo[]> {
    const res = await fetch(`${getApiBaseUrl()}/api/formats/${formatId}/templates`, {
      headers: await getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Failed to fetch templates: ${res.status}`);
    return res.json();
  },

  async uploadTemplate(formatId: string, file: File, name: string, expectedPerPage: number = 1): Promise<void> {
    const formData = new FormData();
    formData.append("template_file", file);
    formData.append("template_name", name.trim());
    formData.append("expected_per_page", expectedPerPage.toString());

    const res = await fetch(`${getApiBaseUrl()}/api/formats/${formatId}/templates/upload`, {
      method: "POST",
      body: formData,
      headers: await getAuthHeaders(),
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Failed to upload template");
    }
  },

  async updateTemplate(formatId: string, templateId: string, newName: string, expectedPerPage: number = 1): Promise<void> {
    const res = await fetch(
      `${getApiBaseUrl()}/api/formats/${formatId}/templates/${templateId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(await getAuthHeaders()),
        },
        body: JSON.stringify({ new_name: newName.trim(), expected_per_page: expectedPerPage }),
      }
    );
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Failed to update template");
    }
  },

  async deleteTemplate(formatId: string, templateId: string): Promise<void> {
    const res = await fetch(
      `${getApiBaseUrl()}/api/formats/${formatId}/templates/${templateId}`,
      {
        method: "DELETE",
        headers: await getAuthHeaders(),
      }
    );
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.detail || "Failed to delete template");
    }
  },
};

// 履歴関連のAPI
export const historyApi = {
  async fetchHistory(page: number = 1, formatFilter: string = ""): Promise<{
    history: ProcessHistoryInfo[];
    pagination: { page: number; total_pages: number; total_count: number };
  }> {
    let url = `${getApiBaseUrl()}/api/history?page=${page}&per_page=20`;
    if (formatFilter) {
      url = `${getApiBaseUrl()}/api/formats/${formatFilter}/history?page=${page}&per_page=20`;
    }

    const res = await fetch(url, {
      headers: await getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Failed to fetch history: ${res.status}`);
    return res.json();
  },
};

// ファイル処理関連のAPI
export const processApi = {
  async processFile(file: File, formatId: string): Promise<{
    input_file_url?: string;
    xlsx_url?: string;
    message?: string;
    error?: string;
  }> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("format_id", formatId);

    const res = await fetch(`${getApiBaseUrl()}/api/process_file`, {
      method: "POST",
      body: formData,
      headers: await getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Failed to process file: ${res.status}`);
    return res.json();
  },
};

// ダウンロード関連のAPI
export const downloadApi = {
  async downloadInputFile(historyId: string): Promise<Blob> {
    const res = await fetch(`${getApiBaseUrl()}/api/download/input/${historyId}`, {
      headers: await getAuthHeaders(),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Download failed: ${res.status} ${res.statusText} - ${errorText}`);
    }
    return res.blob();
  },

  async downloadXlsxFile(historyId: string): Promise<Blob> {
    const res = await fetch(`${getApiBaseUrl()}/api/download/xlsx/${historyId}`, {
      headers: await getAuthHeaders(),
    });
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Download failed: ${res.status} ${res.statusText} - ${errorText}`);
    }
    return res.blob();
  },
}; 