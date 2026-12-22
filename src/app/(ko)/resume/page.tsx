import PageHeader from "@/components/PageHeader";
import { updatedAt } from "@/data/portfolio";

export const metadata = {
  title: "이력서 | 이규민",
  description: "이규민의 A4 한 장짜리 이력서입니다.",
};

export default function ResumePage() {
  return (
    <div>
      <PageHeader title="이력서" description={`A4 한 장입니다. ${updatedAt}에 고쳤습니다.`} />
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-base">
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">PDF 열기</a>
        <a href="/resume.pdf" download="이규민_이력서.pdf" className="text-emerald-800 underline">다운로드</a>
      </div>
      <iframe src="/resume.pdf#toolbar=0&navpanes=0&view=FitH" title="이규민 이력서 PDF" className="mt-8 hidden aspect-[210/297] w-full max-w-3xl border border-stone-300 bg-white md:block" />
    </div>
  );
}
