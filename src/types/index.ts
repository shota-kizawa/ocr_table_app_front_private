export interface FormatInfo {
  id: string;
  name: string;
  description: string;
  created_at: string;
  template_count: number;
}

export interface TemplateInfo {
  id: string;
  name: string;
  format_id: string;
  format_name: string;
  filename: string;
  url: string;
  expected_per_page: number;
  created_at: string;
}

export interface ProcessHistoryInfo {
  id: string;
  user_id: string;
  format_id: string;
  format_name: string;
  input_filename: string;
  input_file_url: string;
  xlsx_url: string;
  created_at: string;
  status: string;
  error_message: string;
}

export interface ProcessResult {
  input_file_url?: string;
  xlsx_url?: string;
  message?: string;
  error?: string;
}

export interface FileResult {
  filename: string;
  input_file_url?: string;
  xlsx_url?: string;
  message?: string;
  error?: string;
  status: "pending" | "processing" | "completed" | "error";
}

export type ActiveTab = "upload" | "formats" | "templates" | "history"; 