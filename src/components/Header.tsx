import React from "react";

export const Header: React.FC = () => {
  return (
    <div className="text-center mb-6">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
        次世代 図表OCR
      </h1>
      <p className="text-gray-600 text-sm md:text-base">
        高度なAI技術による図表認識・解析システム
      </p>
    </div>
  );
}; 