import type { Profile } from "@/types";

export const profile: Profile = {
  name: "이규민",
  nameEn: "Gyumin Lee",
  bio: [
    "전남대학교에서 컴퓨터공학을 공부하고 있고, 2027년 2월에 졸업합니다.",
    "2026년에는 금호타이어, 한국생산기술연구원, 일본 Crosslink에서 인턴으로 일했습니다. 사내 시스템의 DB를 옮기거나 손으로 하던 일을 프로그램으로 바꾸는 일을 주로 했습니다. 백엔드 개발과 클라우드에 관심이 많습니다.",
  ],
  email: "lgmlgm227@naver.com",
  github: "https://github.com/lukemin-dev",
  portfolioRepo: "https://github.com/lukemin-dev/gyumin-archive",
  image: "/images/profile.jpg",
  education: {
    school: "전남대학교",
    major: "컴퓨터공학과",
    period: "2023.03 - 2027.02 졸업예정",
    gpa: "4.23/4.5 (학과 수석)",
  },
  awards: [
    "성적우수상 7학기 연속 (2023년 1학기 - 2026년 1학기)",
    "수원시장학재단 제20기 장학생 (2025년)",
  ],
  languages: [
    { name: "일본어", description: "일상 대화와 업무 소통이 가능합니다. 오사카대학교에서 연수를 했고, 일본 회사에서 인턴으로 일했습니다." },
    { name: "영어", description: "개발 문서와 API 문서를 읽습니다. OPIc IM1" },
  ],
};
