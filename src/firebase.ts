// Import the functions you need from the SDKs you need
import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    "AIzaSyBubbc4fqgeip9TvGwhVAByx4SUoGI3318",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    "table-ocr-76f8d.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "table-ocr-76f8d",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "table-ocr-76f8d.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "960364874437",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:960364874437:web:72870782f2b7f9bb0dfeac",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-1L3NZQPMFE",
};

// 設定の検証
const requiredFields = [
  "apiKey",
  "authDomain",
  "projectId",
  "storageBucket",
  "messagingSenderId",
  "appId",
];
const missingFields = requiredFields.filter(
  (field) => !firebaseConfig[field as keyof typeof firebaseConfig]
);

if (missingFields.length > 0) {
  console.error("Missing Firebase configuration fields:", missingFields);
  throw new Error(
    `Firebase configuration is incomplete. Missing: ${missingFields.join(", ")}`
  );
}

// Initialize Firebase - 重複初期化を防ぐ
let app;
try {
  if (getApps().length === 0) {
    console.log("Firebase初期化中...", {
      projectId: firebaseConfig.projectId,
      authDomain: firebaseConfig.authDomain,
    });
    app = initializeApp(firebaseConfig);
    console.log("Firebase初期化完了");
  } else {
    console.log("既存のFirebaseアプリを使用");
    app = getApps()[0];
  }
} catch (error) {
  console.error("Firebase初期化エラー:", error);
  // 開発環境でのみエラーを投げる
  if (import.meta.env.DEV) {
    throw error;
  } else {
    console.error(
      "Firebase初期化に失敗しましたが、アプリケーションは続行します"
    );
  }
}

export const auth = getAuth(app);

// Auth初期化の確認
if (auth) {
  console.log("Firebase Auth初期化完了");
} else {
  console.error("Firebase Auth初期化に失敗");
} 
