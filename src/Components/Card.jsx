export default function Card({ children, className = '' }) {
  // TODO(check): radius 20 وpadding 24 ولون الـ border #dfe7ee تقدير. مش واضح من الصورة لو الكارت عليه shadow.
  return <section className={`flex flex-col rounded-[20px] border border-[#dfe7ee] bg-white p-6 ${className}`}>{children}</section>;
}

export function CardHeader({ title, subtitle, aside }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        {/* TODO(check): حجم عنوان الكارت 17 والوصف 12.5 تقدير (ولون العنوان #0f1f33). */}
        <h2 className="text-[17px] font-semibold leading-snug text-[#0f1f33]">{title}</h2>
        <p className="mt-0.5 text-[12.5px] text-slate-500">{subtitle}</p>
      </div>
      {aside}
    </div>
  );
}
