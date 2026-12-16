import logo from '../assets/icons/Logo.png';

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex h-[60px] max-w-[1024px] items-center gap-3 px-6">
        {/* TODO(check): اللوجو مقصوص من splash.png مؤقتًا. ارتفاعه 32 وحجم الاسم 22 ولونه #14263d تقدير من 2.png. */}
        {/* استبدلي logo.png بالأصلي (SVG لو متاح). */}
        <img src={logo} alt="" className="h-8 w-auto" />
        <span className="text-[22px] font-bold text-[#14263d]">بؤبؤ</span>
      </div>
    </header>
  );
}
