# بؤبؤ — React + Tailwind (v4)

نفس هيكل مشروع `grand-atlas`.

```bash
npm install
npm run dev      # localhost:3000
npm run build
npm run lint
```

## الهيكل
```
src/
├── main.jsx                  BrowserRouter > StrictMode > App
├── App.jsx                   Routes + Layout
├── App.css / index.css       (index.css: tailwind + @theme) (App.css: body + keyframes)
├── Components/
│   ├── Layout/Layout.jsx     Splash + Navbar + Outlet
│   ├── Components.jsx        Button
│   ├── Card.jsx              Card + CardHeader
│   ├── Navbar.jsx · Splash.jsx · Snackbar.jsx
├── Pages/Home/
│   ├── Home.jsx              الصفحة (بتستخدم useAnalyze)
│   └── HomeComponents.jsx    UploadCard, ReferenceEyeCard, ReferenceChartCard, UserDistributionCard
├── Hooks/UseAnalyze.jsx      حالة الرفع/التحليل/التحميل
├── utils/
│   ├── api.jsx               axios instance (جاهز للباك إند)
│   ├── analyze.jsx           التحليل (دلوقتي عشوائي للتجربة)
│   └── config.jsx            الثوابت، الألوان، المراجع
└── assets/{images,icons}
```

## فين أغيّر إيه
| عايزة تغيّري | الملف |
|---|---|
| مدة الـ splash / الأنيميشن / حد الحجم والصيغ / نصوص وألوان الحالات / صور المرجع | `src/utils/config.jsx` |
| التحليل الحقيقي (OpenCV / الباك إند) | `src/utils/analyze.jsx` (+ `api.jsx`) |
| أنيميشن زرار التحليل | `AnalyzeButton` في `Pages/Home/HomeComponents.jsx` |
