import { useEffect } from "react";

// PDF.jsライブラリを動的にインポート
declare global {
  interface Window {
    pdfjsLib: {
      getDocument: (options: { data: ArrayBuffer }) => {
        promise: Promise<{
          getPage: (pageNumber: number) => Promise<{
            getViewport: (options: { scale: number }) => {
              height: number;
              width: number;
            };
            render: (context: {
              canvasContext: CanvasRenderingContext2D;
              viewport: { height: number; width: number };
            }) => { promise: Promise<void> };
          }>;
        }>;
      };
      GlobalWorkerOptions: { workerSrc: string };
    };
  }
}

export const usePdfJs = () => {
  useEffect(() => {
    const loadPdfJs = async () => {
      if (typeof window !== "undefined" && !window.pdfjsLib) {
        const script = document.createElement("script");
        script.src =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        script.onload = () => {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        };
        document.head.appendChild(script);
      }
    };
    loadPdfJs();
  }, []);
}; 