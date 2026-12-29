import Link from "next/link";
import SectionBlock from "@/components/SectionBlock";
import { profile } from "@/data/profile";

const copy = {
  en: {
    name: "Gyumin Lee",
    intro: [
      "I'm a senior in Computer Engineering at Chonnam National University in South Korea, graduating in February 2027.",
      "In 2026 I interned at Kumho Tire, the Korea Institute of Industrial Technology, and Crosslink in Yokohama, Japan. Most of the work was moving internal systems to a new database and replacing manual work with small programs. I'm interested in backend and cloud work.",
    ],
    labels: { work: "Internships", projects: "Projects", education: "Education", languages: "Languages", activities: "Activities", detail: "Read more (Korean)", resume: "Resume (PDF, Korean)" },
    work: [
      {
        slug: "edms-postgresql-migration",
        title: "Moving a quality document system to PostgreSQL",
        where: "Kumho Tire, Oct - Nov 2026",
        text: "Kumho Tire moved its quality document system from MSSQL to PostgreSQL without changing the screens. I rewrote and checked the SQL for 6 of the 11 menus, and another intern did the rest. When the two databases returned different row counts, I compared them document by document to see whether the query or the data was off. The new version went live in November 2026.",
      },
      {
        slug: "plm-account-recovery",
        title: "Removing PLM access for people who left",
        where: "Kumho Tire, Sep - Oct 2026",
        text: "A Python program that finds the PLM accounts of people who have left the company, removes their licenses and roles, and emails the result to the person in charge. It checks twice that an account belongs to the right person before changing anything.",
      },
      {
        slug: "kitech-vision-plc-validation",
        title: "Finding missed photos on a sorting line",
        where: "Korea Institute of Industrial Technology, Jul - Aug 2026",
        text: "On a produce sorting line, 20 of the first 100 items were missing a photo or a record. I followed the signal from the sensor to the PLC to the camera to see where it stopped, then cut the sensor response time from 50 ms to 10 ms and changed the PLC output conditions. In the run after that, all 8,092 onions were photographed and recorded.",
      },
      {
        slug: "seo-automation",
        title: "Automating SEO reports",
        where: "Crosslink (Japan), Jan - Feb 2026",
        text: "A Python program that collects data from Google Search Console and Google Sheets, drafts improvements with Gemini, and writes the report. By hand this took two to three days. An automated run takes about ten seconds, not counting the time someone spends reviewing it. If it hits the API limit, it picks up from the last finished step.",
      },
    ],
    projects: [
      {
        slug: "warehouse-fire-anomaly-monitor",
        title: "Warehouse fire monitor",
        where: "Capstone project, 2026",
        text: "A Raspberry Pi reads gas and flame sensors every two seconds and sends the values to a server on AWS. The app draws the graph and shows a warning when the readings look unusual.",
      },
      {
        slug: "semiconductor-manufacturing-ai",
        title: "Finding defects in public semiconductor data",
        where: "Personal project, 2026",
        text: "A model trained on SECOM, a public data set where only 104 of 1,567 records are defects. It found 18 of the 26 defects in the test data with 82 false alarms, but only 7 of 17 when I split the data by time. I had already seen the test data in an earlier version, and none of this ran in a real factory. Predictions and alerts are saved in PostgreSQL. I built it with AI coding tools.",
      },
      {
        slug: "java-socket",
        title: "Java chat server",
        where: "Course project, 2023",
        text: "Long messages used to arrive in pieces, so each message now starts with its length. The public code is a 2026 rewrite.",
      },
      {
        slug: "harness-studio",
        title: "Harness Studio",
        where: "Personal project, 2026",
        text: "A local tool for one person. Codex or Claude Code edits the code in a separate folder, my tests run, and an AI started separately with read-only access reviews the change. I merge it myself. I ran the real Codex on a small sample. Claude has only been checked with scripted answers, not with the real model. I built it with AI coding tools.",
      },
    ],
    education: ["Computer Engineering, Chonnam National University", "March 2023 - February 2027 (expected)", "GPA 4.23/4.5, first in the department", "Academic excellence award for seven semesters in a row"],
    languages: ["Korean: native", "Japanese: everyday and work conversation. I spent a month at Osaka University (J-SHIP) and interned at a Japanese company.", "English: I read technical documents. OPIc IM1."],
    activities: "I taught English to elementary school students at a local children's center for 294.5 hours in total.",
  },
  jp: {
    name: "イ・ギュミン",
    intro: [
      "韓国の全南大学でコンピュータ工学を学んでいます。2027年2月に卒業予定です。",
      "2026年はクムホタイヤ、韓国生産技術研究院、横浜のCrosslinkでインターンをしました。社内システムのデータベース移行や、手作業をプログラムに置き換える仕事が中心でした。バックエンド開発とクラウドに関心があります。",
    ],
    labels: { work: "インターン", projects: "授業・個人開発", education: "学歴", languages: "語学", activities: "活動", detail: "詳しく見る（韓国語）", resume: "履歴書（PDF、韓国語）" },
    work: [
      {
        slug: "edms-postgresql-migration",
        title: "品質文書管理システムをPostgreSQLに移行",
        where: "クムホタイヤ、2026年10月 - 11月",
        text: "社内で使う品質文書管理システムのDBを、画面は変えずにMSSQLからPostgreSQLに移しました。11のメニューのうち6つを担当し、SQLを書き直して結果を確認しました。残りはもう一人のインターンが担当しました。2つのDBで件数が合わないときは、文書を突き合わせて、クエリの問題なのかデータの違いなのかを調べました。2026年11月に本番環境へ反映されました。",
      },
      {
        slug: "plm-account-recovery",
        title: "退職者のPLMアカウント整理を自動化",
        where: "クムホタイヤ、2026年9月 - 10月",
        text: "退職した人のPLMアカウントを探して権限を外し、結果を担当者にメールで送るPythonプログラムです。別の人の権限を外さないように、本人かどうかを2回確認してから処理します。",
      },
      {
        slug: "kitech-vision-plc-validation",
        title: "農産物の選別ラインで撮影漏れを改善",
        where: "韓国生産技術研究院、2026年7月 - 8月",
        text: "農産物の自動選別ラインで、最初の100個のうち20個に撮影か記録の漏れがありました。センサー、PLC、カメラの順に信号を追って原因を絞り込み、センサーの応答時間を50msから10msに縮め、PLCの出力条件も直しました。その後の運転では、玉ねぎ8,092個すべてが撮影され、記録も残りました。",
      },
      {
        slug: "seo-automation",
        title: "SEOレポートの作成を自動化",
        where: "Crosslink（横浜）、2026年1月 - 2月",
        text: "Google Search ConsoleとGoogle Sheetsからデータを集め、Geminiで改善案の下書きを作り、レポートにまとめるPythonプログラムです。手作業で2〜3日かかっていた作業が、自動実行なら約10秒で終わります（人が確認する時間は別です）。APIの上限で止まっても、止まったところから再開できます。",
      },
    ],
    projects: [
      {
        slug: "warehouse-fire-anomaly-monitor",
        title: "倉庫の火災検知システム",
        where: "大学のチーム開発、2026年",
        text: "Raspberry Piでガスと炎のセンサーを2秒ごとに読み取り、AWSのサーバーに送ります。普段と違う値が出ると、アプリに警告が出ます。",
      },
      {
        slug: "semiconductor-manufacturing-ai",
        title: "公開データで半導体の不良を探す",
        where: "個人開発、2026年",
        text: "公開されているSECOMデータでモデルを学習させ、予測と警報をPostgreSQLに保存します。1,567件のうち不良は104件だけです。テストデータでは不良26件のうち18件を見つけましたが、誤った警報も82件ありました。時系列で分けると、見つけられたのは17件のうち7件でした。テストデータは前のバージョンで一度見たもので、実際の工場で使ったものでもありません。AIコーディングツールを使って作りました。",
      },
      {
        slug: "java-socket",
        title: "Javaチャットサーバー",
        where: "授業課題、2023年",
        text: "長いメッセージが途中で切れる問題を、先頭に長さを付けることで解決しました。公開しているコードは2026年に作り直したものです。",
      },
      {
        slug: "harness-studio",
        title: "Harness Studio",
        where: "個人開発、2026年",
        text: "1人で使うローカルツールです。CodexやClaude Codeが別のフォルダでコードを直し、テストのあと、読み取り専用で別に起動したAIが変更を確認します。マージは自分で行います。実際のCodexは小さなサンプルで動かしました。Claudeは決めておいた返答で確認しただけで、実際のモデルではまだ動かしていません。AIコーディングツールを使って作りました。",
      },
    ],
    education: ["全南大学 コンピュータ工学科", "2023年3月 - 2027年2月（卒業予定）", "GPA 4.23/4.5（学科首席）", "7学期連続で成績優秀賞"],
    languages: ["韓国語：母語", "日本語：日常会話と仕事でのやり取りができます。大阪大学で1か月の研修（J-SHIP）を受け、日本の会社でインターンをしました。", "英語：技術文書を読めます。OPIc IM1"],
    activities: "地域の児童センターで小学生に英語を教えました。合計294.5時間です。",
  },
};

interface Entry {
  slug: string;
  title: string;
  where: string;
  text: string;
}

function Entries({ entries, detail }: { entries: Entry[]; detail: string }) {
  return (
    <div className="space-y-9">
      {entries.map((entry) => (
        <div key={entry.slug}>
          <h3 className="text-lg font-bold leading-snug text-stone-950">{entry.title}</h3>
          <p className="mt-1 text-sm text-stone-600">{entry.where}</p>
          <p className="mt-3">{entry.text}</p>
          <Link href={`/projects/${entry.slug}`} className="mt-1 inline-block text-sm text-emerald-800 underline">{detail}</Link>
        </div>
      ))}
    </div>
  );
}

export default function InternationalSummary({ locale }: { locale: "en" | "jp" }) {
  const c = copy[locale];

  return (
    <article>
      <header className="max-w-3xl pb-12 pt-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{c.name}</h1>
        <div className="mt-6 space-y-3 text-lg leading-9 text-stone-700">
          {c.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base text-emerald-800">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="underline">{c.labels.resume}</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
          <a href={`mailto:${profile.email}`} className="underline">{profile.email}</a>
        </div>
      </header>

      <SectionBlock title={c.labels.work}><Entries entries={c.work} detail={c.labels.detail} /></SectionBlock>
      <SectionBlock title={c.labels.projects}><Entries entries={c.projects} detail={c.labels.detail} /></SectionBlock>
      <SectionBlock title={c.labels.education}>
        <ul>{c.education.map((line) => <li key={line}>{line}</li>)}</ul>
      </SectionBlock>
      <SectionBlock title={c.labels.languages}>
        <ul>{c.languages.map((line) => <li key={line}>{line}</li>)}</ul>
      </SectionBlock>
      <SectionBlock title={c.labels.activities}><p>{c.activities}</p></SectionBlock>
    </article>
  );
}
