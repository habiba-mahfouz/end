import { useRef, useState } from "react";
import { Camera, Download, Image as ImageIcon, PieChart, Upload, X } from "lucide-react";
import Card, { CardHeader } from "../../Components/Card.jsx";
import { Button } from "../../Components/Components.jsx";
import {
  ACCEPTED_TYPES,
  ANALYSIS_DURATION_MS,
  LEVELS,
  MAX_FILE_MB,
  REFERENCE,
  USER_CHART_IMAGE,
} from "../../utils/config.jsx";

// TODO(check): مقاس زرارين الرفع (164×46) وlayout الـ gap بينهم وحجم الخط 14 ولون #e2e8f0 تقدير من 2.png.
// كمان "التقط بالكاميرا" disabled بشفافية 60% وده من عندي، مش من التصميم.
const ZONE_BTN =
  'inline-flex h-[46px] w-[164px] items-center justify-center gap-2 rounded-lg bg-[#e2e8f0] text-[14px] text-slate-600 transition-colors enabled:hover:bg-[#d3dce8] disabled:cursor-not-allowed disabled:opacity-60';

function AnalyzeButton({ phase, hasFile, onAnalyze, onDownload }) {
  // TODO(check): حالة "في صورة مرفوعة بس لسه ما داستش تحليل" مفيهاش فريم، فخليتها رمادي بنص أغمق + hover (من عندي).
  // مقاسات وألوان الفريمات: 426×52، radius 16، الأزرق #006194، الرمادي #e2e8f0
  const base = 'relative mt-4 flex h-[52px] w-full items-center justify-center overflow-hidden rounded-2xl text-[16px] transition-colors';
  if (phase === 'done') {
    return (
      <Button
        onClick={onDownload}
        css={`${base} gap-2 bg-[#006194] font-medium text-white hover:bg-[#00537e]`}
        content={<><Download size={18} /> تحميل النتيجة</>}
      />
    );
  }
  if (phase === 'analyzing') {
    // الأنيميشن: الأزرق بيملا الزرار من اليمين لليسار بحافة ناعمة (btn-sweep في index.css)
    return (
      <button type="button" disabled aria-busy="true" aria-label="جاري التحليل" className={`${base} bg-[#e2e8f0]`}>
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to left, #006194 calc(var(--p) - 9.5%), rgba(0, 97, 148, 0) var(--p))',
            animation: `btn-sweep ${ANALYSIS_DURATION_MS}ms cubic-bezier(.45,.05,.4,1) forwards`,
          }}
        />
      </button>
    );
  }
  return (
    <button
      type="button"
      disabled={!hasFile}
      onClick={onAnalyze}
      className={`${base} bg-[#e2e8f0] font-semibold ${hasFile ? 'text-[#334155] hover:bg-[#d3dce8]' : 'cursor-not-allowed text-slate-600'}`}
    >
      تحليل الصورة
    </button>
  );
}

export function UploadCard({ preview, error, phase, onSelect, onClear, onAnalyze, onDownload }) {
  const input = useRef(null);
  const [drag, setDrag] = useState(false);
  const busy = phase === 'analyzing';

  const handleFiles = (files) => files?.[0] && onSelect(files[0]);

  return (
    <Card>
      <CardHeader title="صورة عين المستخدم" subtitle="ارفع صورة واضحة للعين أو التقطها بالكاميرا" />

      <div
        onDragOver={(e) => { e.preventDefault(); if (!busy) setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); if (!busy) handleFiles(e.dataTransfer.files); }}
        // TODO(check): ارتفاع منطقة الرفع 322 ولون الخلفية #f2f4f6 ولون الـ border/السحب (#0485c7 / #e7f2ff) تقدير.
        // معاينة الصورة المرفوعة وزرار الإزالة (X) والـ drag state تصميمهم من عندي، مش موجودين في Figma.
        className={`mt-4 flex h-[322px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-4 text-center transition-colors ${
          drag ? 'border-[#0485c7] bg-[#e7f2ff]' : 'border-slate-200 bg-[#f2f4f6]'
        }`}
      >
        {preview ? (
          <div className="relative min-h-0 w-full flex-1">
            <img src={preview} alt="صورة العين المرفوعة" className="h-full w-full rounded-lg object-contain" />
            <button
              type="button"
              onClick={onClear}
              disabled={busy}
              aria-label="إزالة الصورة"
              className="absolute end-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-slate-600 shadow hover:bg-white disabled:opacity-50"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <>
            {/* TODO(check): دايرة الأيقونة 48px ولونها #e7f2ff / #0485c7 تقدير، والأيقونة lucide بدل الأصلية. */}
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#e7f2ff] text-[#0485c7]"><Upload size={20} /></div>
            <p className="text-[13px] leading-relaxed text-slate-600">اختر صورة قريبة للعين بإضاءة واضحة، أو استخدم الكاميرا المباشرة.</p>
          </>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <Button
            css={ZONE_BTN}
            disabled={busy}
            onClick={() => input.current?.click()}
            content={<><ImageIcon size={18} /> ارفع صورة</>}
          />
          {/* مفعّلة لما زميلك يوصّل الكاميرا (OpenCV) */}
          <Button
            css={ZONE_BTN}
            disabled
            title="قريبًا"
            content={<><Camera size={18} /> التقط بالكاميرا</>}
          />
        </div>

        <p className="text-[12.5px] text-slate-500">PNG أو JPG، حتى {MAX_FILE_MB} ميجابايت</p>
        {error && <p role="alert" className="text-[12.5px] font-medium text-red-600">{error}</p>}
      </div>

      <AnalyzeButton phase={phase} hasFile={!!preview} onAnalyze={onAnalyze} onDownload={onDownload} />

      <input
        ref={input}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        className="hidden"
        onChange={(e) => { handleFiles(e.target.files); e.target.value = ''; }}
      />
    </Card>
  );
}

export function ReferenceEyeCard() {
  // TODO(check): ألوان الـ badge (خلفية #e9f9ef / border #b9ebcb / نص #15803d) ومقاسه تقدير من الصورة.
  // TODO(check): نسبة الصورة 4:3 تقدير (في التصميم تقريبًا 436×326)، ولو الصورة الحقيقية من الداتا بنسبة تانية هتتقص بـ object-cover.
  return (
    <Card>
      <CardHeader
        title="العين المرجعية السليمة"
        subtitle="صورة مرجعية قياسية من مجموعة البيانات"
        aside={
          <span className="shrink-0 rounded-full border border-[#b9ebcb] bg-[#e9f9ef] px-3 py-0.5 text-[11.5px] font-medium text-[#15803d]">
            مرجع سليم
          </span>
        }
      />
      <img
        src={REFERENCE.eyeImage}
        alt="صورة العين المرجعية السليمة"
        className="mt-4 aspect-[4/3] w-full rounded-xl border border-slate-200 object-cover"
      />
      <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
        تُمثل الحالة الطبيعية لبياض العين وصفاء الأوعية الدموية في مجموعة البيانات المعتمدة للمقارنة البصرية.
      </p>
    </Card>
  );
}

// TODO(check): حجم الدونات (130) وسُمكه (34) والمسافة بينه وبين الـ legend (gap-10) وعرض الـ legend (240) تقدير من 2.png.
// المخطط ده مؤقت لحد ما الـ visualization الحقيقية توصل.
export function DonutChart({ distribution, size = 130, thickness = 34 }) {
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="مخطط دائري لتوزيع الفئات" className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef2f6" strokeWidth={thickness} />
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        {Object.entries(LEVELS).map(([key, l]) => {
          const len = ((distribution[key] ?? 0) / 100) * c;
          if (len <= 0) return null;
          const el = (
            <circle key={key} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={l.color} strokeWidth={thickness}
              strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-acc} />
          );
          acc += len;
          return el;
        })}
      </g>
    </svg>
  );
}

function Legend({ distribution }) {
  return (
    <ul className="w-[240px] list-none space-y-2.5 text-[13px] text-slate-600">
      {Object.entries(LEVELS).map(([key, l]) => (
        <li key={key} className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: l.color }} />
          <span>{l.label}</span>
          <span dir="ltr" className="ms-auto font-mono text-[12.5px] text-slate-500">{(distribution[key] ?? 0).toFixed(1)}%</span>
        </li>
      ))}
    </ul>
  );
}

// لو في صورة (src) بتتعرض، غير كده بيترسم المخطط من الداتا
function ChartSlot({ src, distribution, alt }) {
  if (src) return <img src={src} alt={alt} className="max-h-[230px] w-full object-contain" />;
  return (
    <div className="flex items-center justify-center gap-10">
      <DonutChart distribution={distribution} />
      <Legend distribution={distribution} />
    </div>
  );
}

export function ReferenceChartCard() {
  return (
    <Card className="min-h-[346px]">
      <CardHeader title="المخطط المرجعي للعين السليمة" subtitle="خط الأساس للفئة السليمة في مجموعة البيانات" />
      <div className="flex grow items-center justify-center pt-4">
        <ChartSlot src={REFERENCE.chartImage} distribution={REFERENCE.distribution} alt="المخطط المرجعي للعين السليمة" />
      </div>
    </Card>
  );
}

export function UserDistributionCard({ result }) {
  return (
    <Card className="min-h-[346px]">
      <CardHeader title="توزيع تصنيف عين المستخدم" subtitle="نسبة التطابق الفعلي مع فئات مجموعة البيانات" />
      <div className="flex grow items-center justify-center pt-4">
        {result ? (
          <ChartSlot src={USER_CHART_IMAGE} distribution={result.distribution} alt="توزيع تصنيف عين المستخدم" />
        ) : (
          <div className="flex flex-col items-center gap-5 text-center">
            {/* TODO(check): الدايرة المنقطة (124px، سُمك 3، لون #e2e8f0) تقدير، والأيقونة lucide بدل الأصلية. */}
            <div className="grid h-[124px] w-[124px] place-items-center rounded-full border-[3px] border-dashed border-slate-200 text-slate-500">
              <PieChart size={28} />
            </div>
            <p className="text-[12.5px] text-slate-500">بانتظار تشغيل «تحليل الصورة» لعرض التوزيع الفعلي للفئات.</p>
          </div>
        )}
      </div>
    </Card>
  );
}
