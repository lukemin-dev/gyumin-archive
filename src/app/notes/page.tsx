import NotesExplorer from "@/components/NotesExplorer";
import PageHeader from "@/components/PageHeader";
import { notes } from "@/lib/content-data";

export const metadata = {
  title: "기술 노트 | 이규민",
  description: "이규민이 작업하다 막혔던 문제와 해결한 방법을 적어 둔 글입니다.",
};

export default function NotesPage() {
  return (
    <div>
      <PageHeader title="기술 노트" description="작업하다 막혔던 문제와 해결한 방법을 적어 둡니다." />
      <NotesExplorer notes={notes} />
      <p className="mt-6 border-t border-stone-300 pt-6 text-sm"><a href="/feed.xml" className="text-emerald-800 hover:underline">RSS</a></p>
    </div>
  );
}
