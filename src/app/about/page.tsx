import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SectionBlock from "@/components/SectionBlock";
import { skills } from "@/data/portfolio";
import { profile } from "@/data/profile";

export const metadata = {
  title: "소개 | 이규민",
  description: "이규민의 학력과 수상, 외국어, 사용해 본 기술입니다.",
};

export default function AboutPage() {
  const { education } = profile;

  return (
    <div>
      <PageHeader title="소개" />

      <section className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
        {profile.image && (
          <Image
            src={profile.image}
            alt={`${profile.name} 사진`}
            width={192}
            height={192}
            className="h-40 w-40 shrink-0 rounded-xl object-cover sm:h-48 sm:w-48"
            priority
          />
        )}
        <div className="max-w-2xl space-y-4 text-base leading-8 text-stone-700">
          {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="flex flex-wrap gap-x-6">
            <a href={`mailto:${profile.email}`} className="text-emerald-800 underline">{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">GitHub</a>
          </p>
        </div>
      </section>

      <SectionBlock title="학력">
        <p>{education.school} {education.major}</p>
        <p>{education.period}</p>
        <p>학점 {education.gpa}</p>
      </SectionBlock>

      <SectionBlock title="수상과 장학">
        <ul>
          {profile.awards.map((award) => <li key={award}>{award}</li>)}
        </ul>
      </SectionBlock>

      <SectionBlock title="외국어">
        <dl className="space-y-3">
          {profile.languages.map((language) => (
            <div key={language.name}>
              <dt className="font-semibold text-stone-950">{language.name}</dt>
              <dd>{language.description}</dd>
            </div>
          ))}
        </dl>
      </SectionBlock>

      <SectionBlock title="써 본 기술">
        <dl className="space-y-1">
          {skills.map((skill) => (
            <div key={skill.name} className="grid gap-x-6 sm:grid-cols-[16rem_1fr]">
              <dt className="font-semibold text-stone-950">{skill.name}</dt>
              <dd>{skill.usedFor}</dd>
            </div>
          ))}
        </dl>
      </SectionBlock>

      <SectionBlock title="그 밖에">
        <p>
          <Link href="/activities" className="text-emerald-800 underline">대외활동</Link>과{" "}
          <Link href="/courses" className="text-emerald-800 underline">교육</Link>은 따로 정리해 두었습니다.
        </p>
      </SectionBlock>
    </div>
  );
}
