# 📘 دليل الإعداد الشامل - Medo.AI

## 🎯 الخطوات الأساسية للبدء

### 1️⃣ إعداد Firebase

#### أ. إنشاء مشروع Firebase

1. اذهب إلى [Firebase Console](https://console.firebase.google.com/)
2. اضغط على "Add project" أو "إضافة مشروع"
3. أدخل اسم المشروع (مثلاً: medo-ai)
4. اختر إعدادات Google Analytics (اختياري)
5. اضغط "Create project"

#### ب. تفعيل Firestore Database

1. من القائمة الجانبية، اختر "Firestore Database"
2. اضغط "Create database"
3. اختر "Start in test mode" (للتطوير)
4. اختر الموقع الجغرافي الأقرب لك
5. اضغط "Enable"

#### ج. تفعيل Storage

1. من القائمة الجانبية، اختر "Storage"
2. اضغط "Get started"
3. اختر "Start in test mode"
4. اضغط "Next" ثم "Done"

#### د. الحصول على بيانات التكوين

1. اذهب إلى "Project settings" (أيقونة الترس)
2. في قسم "Your apps"، اضغط على أيقونة الويب `</>`
3. أدخل اسم التطبيق (مثلاً: medo-ai-web)
4. انسخ كائن `firebaseConfig`
5. افتح ملف `src/config/firebase.js`
6. استبدل القيم الافتراضية:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "medo-ai.firebaseapp.com",
  projectId: "medo-ai",
  storageBucket: "medo-ai.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

#### هـ. إعداد قواعد الأمان (مهم!)

**Firestore Rules:**
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true; // للتطوير فقط
      // في الإنتاج، استخدم قواعد أكثر أماناً
    }
  }
}
```

**Storage Rules:**
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if true; // للتطوير فقط
      // في الإنتاج، استخدم قواعد أكثر أماناً
    }
  }
}
```

---

### 2️⃣ إعداد Google Gemini AI

#### أ. الحصول على مفتاح API

1. اذهب إلى [Google AI Studio](https://makersuite.google.com/app/apikey)
2. سجل الدخول بحساب Google
3. اضغط "Create API Key"
4. اختر مشروع Google Cloud أو أنشئ مشروع جديد
5. انسخ المفتاح

#### ب. إضافة المفتاح للمشروع

1. افتح ملف `src/config/gemini.js`
2. استبدل القيمة الافتراضية:

```javascript
const API_KEY = 'AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX';
```

#### ج. حدود الاستخدام المجاني

- **60 طلب في الدقيقة**
- **1500 طلب في اليوم**
- **32,000 رمز (token) لكل طلب**

---

### 3️⃣ تشغيل المشروع

```bash
# تثبيت المكتبات (إذا لم يتم بعد)
npm install

# تشغيل المشروع
npm run dev
```

افتح المتصفح على: **http://localhost:5173**

---

## 🔧 حل المشاكل الشائعة

### مشكلة: Firebase not initialized

**الحل:**
- تأكد من إضافة بيانات Firebase الصحيحة في `src/config/firebase.js`
- تأكد من تفعيل Firestore و Storage

### مشكلة: Gemini API error

**الحل:**
- تأكد من صحة مفتاح API
- تحقق من عدم تجاوز حدود الاستخدام اليومية
- تأكد من تفعيل Gemini API في Google Cloud Console

### مشكلة: CORS errors

**الحل:**
- تأكد من إضافة النطاق المحلي في إعدادات Firebase
- في Firebase Console > Authentication > Settings > Authorized domains
- أضف `localhost`

### مشكلة: OCR لا يعمل

**الحل:**
- Tesseract.js يحتاج وقت لتحميل ملفات اللغة
- تأكد من الاتصال بالإنترنت
- انتظر قليلاً في أول استخدام

---

## 📦 المكتبات المثبتة

```json
{
  "firebase": "^11.2.0",
  "react-router-dom": "^7.1.3",
  "jspdf": "^2.5.2",
  "pdf-lib": "^1.17.1",
  "pdfjs-dist": "^4.10.38",
  "tesseract.js": "^5.1.1",
  "mammoth": "^1.8.0",
  "docx": "^9.0.2",
  "pptxgenjs": "^3.12.0",
  "file-saver": "^2.0.5",
  "moment": "^2.30.1",
  "moment-hijri": "^2.30.1",
  "@google/generative-ai": "^0.21.0",
  "react-icons": "^5.4.0",
  "framer-motion": "^11.18.0"
}
```

---

## 🎨 تخصيص التصميم

### تغيير الألوان

افتح `src/index.css` وعدّل المتغيرات:

```css
:root {
  --primary-black: #0a0a0a;      /* الأسود الأساسي */
  --secondary-black: #1a1a1a;    /* الأسود الثانوي */
  --primary-gold: #d4af37;       /* الذهبي الأساسي */
  --secondary-gold: #f4d03f;     /* الذهبي الثانوي */
  --hover-gold: #ffd700;         /* الذهبي عند التمرير */
}
```

### تغيير الخطوط

```css
body {
  font-family: 'Cairo', 'Tajawal', sans-serif;
}
```

---

## 🚀 نشر المشروع

### على Vercel

```bash
npm install -g vercel
vercel
```

### على Netlify

```bash
npm run build
# ارفع مجلد dist إلى Netlify
```

### على Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

---

## 📝 ملاحظات مهمة

### 1. الأمان
- **لا تشارك** مفاتيح API في GitHub
- استخدم متغيرات البيئة (`.env`) في الإنتاج
- غيّر قواعد Firebase للإنتاج

### 2. الأداء
- Tesseract.js قد يكون بطيئاً على الصور الكبيرة
- استخدم ضغط الصور قبل المعالجة
- Gemini AI له حدود استخدام يومية

### 3. التوافق
- المشروع يعمل على جميع المتصفحات الحديثة
- تأكد من تفعيل JavaScript
- بعض الميزات تحتاج HTTPS في الإنتاج

---

## 🔐 متغيرات البيئة (موصى به للإنتاج)

أنشئ ملف `.env` في جذر المشروع:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_GEMINI_API_KEY=your_gemini_api_key
```

ثم عدّل ملفات التكوين:

```javascript
// src/config/firebase.js
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  // ... باقي الإعدادات
};

// src/config/gemini.js
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
```

---

## 📞 الدعم

إذا واجهت أي مشاكل:
1. تحقق من console المتصفح للأخطاء
2. راجع ملفات التكوين
3. تأكد من تفعيل جميع الخدمات في Firebase

---

**تم إعداد هذا الدليل بواسطة: محمود محمد محمود أبو الفتوح أحمد العزيري**

© 2025 Medo.AI

