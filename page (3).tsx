import Checklist from "@/components/Checklist";
import { getDoneIds } from "@/lib/progress";

export const dynamic = "force-dynamic";
export const metadata = { title: "Syllabus Checklist – Organic Synthesis-A" };

export default async function SyllabusPage() {
  const done = await getDoneIds();
  return (
    <div>
      <h1 className="mb-2 text-3xl font-extrabold text-indigo-800">Unit-wise Syllabus Checklist</h1>
      <p className="mb-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-amber-900">
        <strong>Important:</strong> the official syllabus text was not part of the material you sent (only the 2025 and 2024 papers).
        This checklist is reconstructed from every topic in those papers plus standard topics of the same units (tagged
        &quot;not yet asked&quot;). Please compare it with your printed syllabus. Tick topics as you finish them – progress is saved.
      </p>
      <Checklist initialDone={done} />
    </div>
  );
}
