import { useEffect, useState } from "react";
import { toPng } from "html-to-image";
import { analyzeImage } from "../utils/analyze.jsx";
import { ACCEPTED_TYPES, ANALYSIS_DURATION_MS, MAX_FILE_MB } from "../utils/config.jsx";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function useAnalyze(captureRef) {
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("idle"); // idle | analyzing | done
  const [result, setResult] = useState(null);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const reset = () => {
    setPhase("idle");
    setResult(null);
  };

  const handleSelect = (f) => {
    if (!ACCEPTED_TYPES.includes(f.type)) return setError("الصيغة غير مدعومة. اختر صورة PNG أو JPG.");
    if (f.size > MAX_FILE_MB * 1024 * 1024) return setError(`حجم الصورة أكبر من ${MAX_FILE_MB} ميجابايت.`);
    setError("");
    reset();
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setError("");
    reset();
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setPhase("analyzing");
    try {
      const [res] = await Promise.all([analyzeImage(file), wait(ANALYSIS_DURATION_MS)]);
      setResult(res);
      setPhase("done");
    } catch {
      setError("حصلت مشكلة أثناء التحليل. جرّب تاني.");
      setPhase("idle");
    }
  };

  const handleDownload = async () => {
    try {
      const url = await toPng(captureRef.current, { pixelRatio: 2, cacheBust: true, backgroundColor: "#006194" });
      const a = document.createElement("a");
      a.href = url;
      a.download = "buobuo-result.png";
      a.click();
    } catch {
      setError("معرفناش نحمّل النتيجة كصورة. جرّب تاني.");
    }
  };

  return { preview, error, phase, result, handleSelect, handleClear, handleAnalyze, handleDownload };
}
