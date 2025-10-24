# بنية مشروع Medo.AI - دليل شامل

## 📋 نظرة عامة على البنية

هذا المشروع عبارة عن منصة ذكاء اصطناعي متكاملة تحتوي على 8 أقسام رئيسية. نظراً لحجم المشروع الضخم، تم تنظيمه بشكل احترافي.

## 🗂️ هيكل المجلدات الكامل

```
src/
├── components/
│   ├── common/
│   │   ├── Header.jsx              # الهيدر مع الساعة والتاريخ
│   │   ├── Footer.jsx              # الفوتر
│   │   ├── Logo.jsx                # الشعار
│   │   ├── Loading.jsx             # شاشة التحميل
│   │   └── ErrorBoundary.jsx       # معالجة الأخطاء
│   │
│   ├── ImageToPDF/
│   │   ├── ImageUploader.jsx       # رفع الصور
│   │   ├── PDFGenerator.jsx        # توليد PDF
│   │   ├── PDFList.jsx             # قائمة ملفات PDF
│   │   ├── TextExtractor.jsx       # استخراج النص
│   │   └── TextSummarizer.jsx      # تلخيص النص
│   │
│   ├── QuestionGenerator/
│   │   ├── FileUploader.jsx        # رفع الملفات
│   │   ├── QuestionForm.jsx        # نموذج الأسئلة
│   │   ├── InteractiveQuiz.jsx     # الاختبار التفاعلي
│   │   ├── QuestionList.jsx        # قائمة الأسئلة
│   │   └── ScoreBoard.jsx          # لوحة النتائج
│   │
│   ├── PDFReader/
│   │   ├── PDFViewer.jsx           # عارض PDF
│   │   ├── PDFAnalyzer.jsx         # محلل PDF
│   │   ├── PDFCompressor.jsx       # ضاغط PDF
│   │   └── TextExtractor.jsx       # مستخرج النص
│   │
│   ├── VoiceToText/
│   │   ├── AudioRecorder.jsx       # مسجل الصوت
│   │   ├── AudioPlayer.jsx         # مشغل الصوت
│   │   ├── TextConverter.jsx       # محول النص
│   │   ├── FileExporter.jsx        # مصدر الملفات
│   │   └── AudioList.jsx           # قائمة الملفات الصوتية
│   │
│   └── AIAssistant/
│       ├── ChatInterface.jsx       # واجهة المحادثة
│       ├── ImageAnalyzer.jsx       # محلل الصور
│       ├── CodeCorrector.jsx       # مصحح الأكواد
│       ├── MathSolver.jsx          # حل المسائل
│       └── QuestionCreator.jsx     # منشئ الأسئلة
│
├── pages/
│   ├── Home.jsx                    # الصفحة الرئيسية
│   ├── ImageToPDF.jsx              # صفحة تحويل الصور
│   ├── QuestionGenerator.jsx       # صفحة توليد الأسئلة
│   ├── PDFReader.jsx               # صفحة قارئ PDF
│   ├── VoiceToText.jsx             # صفحة تحويل الصوت
│   └── AIAssistant.jsx             # صفحة المساعد الذكي
│
├── services/
│   ├── firebase/
│   │   ├── storage.js              # خدمات التخزين
│   │   ├── firestore.js            # خدمات قاعدة البيانات
│   │   └── auth.js                 # خدمات المصادقة
│   │
│   ├── ai/
│   │   ├── gemini.js               # خدمات Gemini AI
│   │   ├── textExtraction.js       # استخراج النص
│   │   ├── textSummarization.js    # تلخيص النص
│   │   ├── questionGeneration.js   # توليد الأسئلة
│   │   └── codeAnalysis.js         # تحليل الأكواد
│   │
│   ├── pdf/
│   │   ├── pdfGenerator.js         # توليد PDF
│   │   ├── pdfReader.js            # قراءة PDF
│   │   ├── pdfCompressor.js        # ضغط PDF
│   │   └── pdfTextExtractor.js     # استخراج نص PDF
│   │
│   ├── audio/
│   │   ├── audioRecorder.js        # تسجيل الصوت
│   │   ├── audioToText.js          # تحويل الصوت لنص
│   │   └── audioStorage.js         # تخزين الصوت
│   │
│   └── export/
│       ├── wordExporter.js         # تصدير Word
│       ├── pptExporter.js          # تصدير PowerPoint
│       └── textExporter.js         # تصدير Text
│
├── utils/
│   ├── dateUtils.js                # دوال التاريخ
│   ├── hijriDate.js                # التاريخ الهجري
│   ├── fileUtils.js                # دوال الملفات
│   ├── textUtils.js                # دوال النصوص
│   └── validators.js               # دوال التحقق
│
├── hooks/
│   ├── useFirestore.js             # Hook لقاعدة البيانات
│   ├── useStorage.js               # Hook للتخزين
│   ├── useAI.js                    # Hook للذكاء الاصطناعي
│   ├── useAudioRecorder.js         # Hook لتسجيل الصوت
│   └── usePDF.js                   # Hook لـ PDF
│
├── config/
│   ├── firebase.js                 # إعدادات Firebase
│   └── gemini.js                   # إعدادات Gemini AI
│
├── assets/
│   ├── images/
│   │   └── logo.svg                # الشعار
│   └── fonts/                      # الخطوط
│
├── styles/
│   ├── components/                 # أنماط المكونات
│   └── pages/                      # أنماط الصفحات
│
├── App.jsx                         # المكون الرئيسي
├── main.jsx                        # نقطة الدخول
└── index.css                       # الأنماط العامة
```

## 🎯 الأقسام الرئيسية

### 1. الصفحة الرئيسية (Home)
- عرض اسم المبرمج
- ساعة رقمية (12 ساعة AM/PM)
- التاريخ الميلادي والهجري
- اليوم الحالي
- روابط للأقسام المختلفة

### 2. تحويل الصور إلى PDF
- رفع صور متعددة
- معاينة الصور
- تسمية ملف PDF
- توليد PDF
- حفظ في Firebase Storage
- استخراج النص من الصور
- تلخيص النص
- تنزيل PDF
- حذف PDF

### 3. توليد الأسئلة
- رفع صور أو PDF
- استخراج النص
- توليد أسئلة تفاعلية
- اختيار عدد الأسئلة (1-100+)
- اختبار تفاعلي
- احتساب الدرجات
- شرح الإجابات
- حفظ الأسئلة
- توليد أسئلة غير تفاعلية

### 4. قارئ PDF
- رفع PDF محمي/غير محمي
- عرض PDF
- استخراج النص
- تلخيص المحتوى
- ضغط PDF
- تحليل المحتوى

### 5. تحويل الصوت إلى نص
- تسجيل صوت
- رفع ملف صوتي
- تحويل لنص
- تلخيص النص
- تصدير (PDF, Word, PPT, Text)
- حفظ الملف الصوتي
- حذف الملف

### 6. المساعد الذكي
- محادثة نصية
- تحليل الصور
- حل المسائل الرياضية
- حل مسائل المحاسبة
- تصحيح الأكواد
- شرح الأكواد
- إنشاء أسئلة بمستويات صعوبة

## 🔧 الخدمات الأساسية

### Firebase Services
```javascript
// storage.js - رفع وحذف الملفات
// firestore.js - حفظ واسترجاع البيانات
// auth.js - المصادقة (اختياري)
```

### AI Services
```javascript
// gemini.js - التفاعل مع Gemini AI
// textExtraction.js - استخراج النص من الصور والPDF
// textSummarization.js - تلخيص النصوص
// questionGeneration.js - توليد الأسئلة
```

### PDF Services
```javascript
// pdfGenerator.js - إنشاء PDF من الصور
// pdfReader.js - قراءة PDF
// pdfCompressor.js - ضغط PDF
```

### Audio Services
```javascript
// audioRecorder.js - تسجيل الصوت
// audioToText.js - تحويل الصوت لنص
```

## 📊 قاعدة البيانات (Firestore)

### Collections Structure
```
pdfs/
  - id
  - name
  - url
  - createdAt
  - size

questions/
  - id
  - title
  - questions[]
  - createdAt
  - type (interactive/static)

audios/
  - id
  - name
  - url
  - text
  - createdAt
  - duration
```

## 🎨 التصميم

### الألوان
```css
--primary-black: #0a0a0a
--secondary-black: #1a1a1a
--primary-gold: #d4af37
--secondary-gold: #f4d03f
--hover-gold: #ffd700
```

### المكونات
- Header: شعار + قائمة + ساعة + تاريخ
- Footer: معلومات المطور
- Cards: تصميم موحد لجميع الأقسام
- Buttons: أزرار ذهبية مع تأثيرات
- Inputs: حقول إدخال بتصميم حديث

## 🚀 الخطوات التالية

1. إعداد Firebase وGemini API
2. إنشاء المكونات الأساسية
3. تطوير الخدمات
4. ربط الواجهة بالخدمات
5. الاختبار الشامل
6. التحسين والأداء

## 📝 ملاحظات مهمة

- جميع الوظائف يجب أن تعمل بدون بيانات وهمية
- الأداء يجب أن يكون عالي جداً
- التصميم يجب أن يكون متجاوب 100%
- دعم جميع اللغات في استخراج النص
- استخدام Gemini AI المجاني فقط
- التخزين في Firebase Storage
- قاعدة البيانات Firestore

---

**تم إنشاء هذا الدليل لمساعدتك في فهم بنية المشروع الكامل**

