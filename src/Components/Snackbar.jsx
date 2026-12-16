import { Microscope } from 'lucide-react';
import { IDLE_STATUS, LEVELS } from '../utils/config.jsx';

const STATUS = { idle: IDLE_STATUS, ...LEVELS };

// TODO(check): ارتفاع 56 والـ radius 16 وحجم الخط 16 وأيقونة المجهر (lucide بدل أيقونة Figma) كلها تقدير. ألوان الـ gradients
// اتسحبت من أطراف صور Status_1..4 (في config.js)، فممكن الفرق في منتصف الـ gradient.
export default function Snackbar({ level = 'idle' }) {
  return (
    <div role="status" aria-live="polite" className="relative flex h-14 items-center gap-3 overflow-hidden rounded-2xl px-5 text-white shadow-sm">
      {Object.entries(STATUS).map(([key, s]) => (
        <span
          key={key}
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-500"
          style={{ background: `linear-gradient(to right, ${s.gradient.join(', ')})`, opacity: key === level ? 1 : 0 }}
        />
      ))}
      <Microscope size={22} className="relative shrink-0" />
      <p key={level} className="relative text-[16px] font-semibold animate-[fade-in_.4s_ease]">{STATUS[level].message}</p>
    </div>
  );
}
