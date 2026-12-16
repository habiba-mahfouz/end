import referenceEye from '../assets/images/HomePage/reference-eye.jpg';

/* ---------- توقيتات ---------- */
export const SPLASH_DURATION_MS = 5000;   // مدة الـ splash (الـ loading band)
export const ANALYSIS_DURATION_MS = 2800; // أقل مدة لأنيميشن زرار التحليل

/* ---------- قيود الرفع ---------- */
export const MAX_FILE_MB = 10;
export const ACCEPTED_TYPES = ['image/png', 'image/jpeg'];

/* ---------- حالات السناك بار الخمسة ---------- */
// TODO(check): كل الـ gradients اتاخدت من 3 نقاط (طرف شمال/نص/طرف يمين) في صور Status_1..4 و2.png، فممكن في فرق بسيط في المنتصف.
export const IDLE_STATUS = {
  gradient: ['#ffffff', '#0485c7'],
  message: 'لسه مفيش فحص ارفع صورة عينك ونبدأ',
};

// TODO(check): ألوان الـ legend (#16a34a / #ca8a04 / #ea580c / #dc2626) تقدير من النقط في 2.png.
// الترتيب هنا هو ترتيب الـ legend في المخططات
export const LEVELS = {
  normal:   { label: 'سليم (Normal)',          color: '#16a34a', gradient: ['#089244', '#43b227'], message: 'المؤشرات طبيعية استمر في قاعدة 20-20-20' },
  mild:     { label: 'إجهاد خفيف (Mild)',      color: '#ca8a04', gradient: ['#e8cd13', '#e79007'], message: 'جهاد خفيف خد راحة دقيقتين وقلل السطوع' },
  elevated: { label: 'إجهاد مرتفع (Elevated)', color: '#ea580c', gradient: ['#e97907', '#fc430d'], message: 'إجهاد مرتفع أرح عينيك وابتعد عن الشاشة' },
  urgent:   { label: 'يتطلب مراجعة (Urgent)',  color: '#dc2626', gradient: ['#e71d1a', '#cb0614'], message: 'اشتباه قلل الشاشات فورًا ويُفضّل مراجعة طبيب' },
};

/* ---------- مكان البيانات اللي هتيجي من زمايلك ----------
   كل حاجة هنا مؤقتة. لما الـ visualization تجهز: import للصورة وحطها مكان null. */
export const REFERENCE = {
  eyeImage: referenceEye,                                      // صورة العين السليمة من الداتا
  chartImage: null,                                            // صورة المخطط المرجعي (لو null بيترسم تلقائي من distribution)
  distribution: { normal: 100, mild: 0, elevated: 0, urgent: 0 },
};
export const USER_CHART_IMAGE = null;                          // صورة مخطط المستخدم الثابتة (لو null بيترسم من نتيجة التحليل)
