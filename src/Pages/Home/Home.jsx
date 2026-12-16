import { useRef } from "react";

import Snackbar from "../../Components/Snackbar.jsx";
import useAnalyze from "../../Hooks/UseAnalyze.jsx";
import {
  UploadCard,
  ReferenceEyeCard,
  ReferenceChartCard,
  UserDistributionCard,
} from "./HomeComponents.jsx";

export default function Home() {
  const captureRef = useRef(null);
  const {
    preview,
    error,
    phase,
    result,
    handleSelect,
    handleClear,
    handleAnalyze,
    handleDownload,
  } = useAnalyze(captureRef);

  return (
    <>
      {/* TODO(check): عرض المحتوى 1024 (976 داخل الـ padding) وده مطابق للتصميم تقريبًا؛ المسافة الرأسية بين الصفين gap-y-16 (64) والتصميم حوالي 66.
          لون الـ disclaimer تحت (#8fb9d3) تقدير. */}
      <main ref={captureRef} className="mx-auto max-w-[1024px] bg-page p-6">
        <Snackbar level={phase === "done" ? result.level : "idle"} />
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-y-16">
          <UploadCard
            preview={preview}
            error={error}
            phase={phase}
            onSelect={handleSelect}
            onClear={handleClear}
            onAnalyze={handleAnalyze}
            onDownload={handleDownload}
          />
          <ReferenceEyeCard />
          <UserDistributionCard result={phase === "done" ? result : null} />
          <ReferenceChartCard />
        </div>
        <p className="mt-8 text-center text-[13px] text-[#8fb9d3]">
          لا يغني هذا الفحص الأولي عن استشارة طبيب العيون المختص.
        </p>
      </main>
    </>
  );
}
