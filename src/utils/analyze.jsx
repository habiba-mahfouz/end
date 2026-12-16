const KEYS = ['normal', 'mild', 'elevated', 'urgent'];

/**
 * TODO: استبدلها بالتحليل الحقيقي (OpenCV / الباك إند بتاع الزمايل) باستخدام `api` من ./api.jsx
 * مثال: const { data } = await api.post('/analyze', formData)
 * لازم ترجّع:  { level: 'normal'|'mild'|'elevated'|'urgent', distribution: { normal, mild, elevated, urgent } }
 * (النسب مجموعها 100). دلوقتي نتيجة عشوائية للتجربة بس.
 */
export async function analyzeImage(/* file */) {
  const level = KEYS[Math.floor(Math.random() * KEYS.length)];
  const main = 60 + Math.random() * 25;
  const rest = KEYS.filter((k) => k !== level);
  const w = rest.map(() => Math.random() + 0.2);
  const sum = w.reduce((a, b) => a + b, 0);
  const distribution = { [level]: +main.toFixed(1) };
  rest.forEach((k, i) => (distribution[k] = +(((100 - main) * w[i]) / sum).toFixed(1)));
  return { level, distribution };
}
