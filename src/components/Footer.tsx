import Link from "next/link";
import { profile } from "@/data/profile";

const links = [
  { href: "/activities", label: "대외활동" },
  { href: "/courses", label: "교육" },
  { href: "/en", label: "English" },
  { href: "/jp", label: "日本語" },
];

export default function Footer() {
  return (
    <footer lang="ko" className="mt-auto border-t border-stone-300">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          {profile.name}{" "}
          <a href={`mailto:${profile.email}`} className="ml-2 hover:text-stone-950 hover:underline">{profile.email}</a>
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-stone-950 hover:underline">{link.label}</Link>
          ))}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-stone-950 hover:underline">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
