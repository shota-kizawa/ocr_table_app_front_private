export const formatFileSize = (bytes: number): string => {
  return `${(bytes / 1024).toFixed(1)} KB`;
};

export const validateTemplateFile = (file: File): { isValid: boolean; error?: string } => {
  // ファイルサイズチェック（5MB制限）
  if (file.size > 5 * 1024 * 1024) {
    return { isValid: false, error: "ファイルサイズは5MB以下にしてください" };
  }

  // ファイル形式チェック
  const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
  if (!allowedTypes.includes(file.type)) {
    return { isValid: false, error: "PNGまたはJPEG形式のファイルを選択してください" };
  }

  return { isValid: true };
};

export const createFilePreviewUrl = (file: File): string => {
  return URL.createObjectURL(file);
};

export const revokeFilePreviewUrl = (url: string): void => {
  URL.revokeObjectURL(url);
}; 