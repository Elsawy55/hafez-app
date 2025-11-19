import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ----------------------------------------------------------
// ⚠️ هام جداً:
// يجب عليك إنشاء مشروع في Firebase واستبدال البيانات أدناه
// وإلا لن يعمل التطبيق.
// اذهب إلى: https://console.firebase.google.com
// ----------------------------------------------------------

const firebaseConfig = {
  apiKey: "AIzaSyCtZ2giayw8VtCqBgjwug4yBJVqxauU_tc",
  authDomain: "hafezapp-39395.firebaseapp.com",
  projectId: "hafezapp-39395",
  storageBucket: "hafezapp-39395.firebasestorage.app",
  messagingSenderId: "41845779714",
  appId: "1:41845779714:web:8c621092ed05aec571a61b",
  measurementId: "G-WHCPPTFZL0"
};


// تحقق لتنبيه المستخدم في المتصفح
if (firebaseConfig.apiKey === "YOUR_API_KEY_HERE") {
  console.error("⚠️ تنبيه هام: لم تقم بوضع مفاتيح Firebase في ملف firebaseConfig.ts بعد.");
  if (typeof window !== 'undefined') {
    alert("تنبيه: لم تقم بإعداد Firebase بعد.\nيرجى فتح ملف firebaseConfig.ts ووضع مفاتيح مشروعك حتى يعمل التطبيق.");
  }
}

// تهيئة التطبيق
const app = initializeApp(firebaseConfig);
// تهيئة قاعدة البيانات
export const db = getFirestore(app);