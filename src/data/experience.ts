import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    company: "금호타이어",
    title: "생산·연구IT팀 인턴",
    period: "2026.09 - 2026.12",
    items: [
      "품질문서관리시스템 DB를 MSSQL에서 PostgreSQL로 전환. 메뉴 11개 중 6개를 맡았고 2026년 11월 운영에 반영",
      "KCEM의 SQL 일부를 PostgreSQL로 전환하고 조회 결과와 화면 확인",
      "퇴직자 PLM 계정의 권한 회수와 비활성화를 Python으로 자동화",
      "MES·POP 담당자와 생산 공정 7개를 돌며 작업지시와 검사 데이터가 오가는 방식 파악",
    ],
    tech: ["SQL", "PostgreSQL", "MSSQL", "Java", "Spring MVC", "MyBatis", "Python"],
  },
  {
    company: "한국생산기술연구원",
    title: "현장실습 인턴",
    period: "2026.07 - 2026.08",
    items: [
      "농산물 자동선별 라인에서 촬영이 빠지는 원인을 센서, PLC, 카메라 순서로 점검",
      "센서 응답시간을 50ms에서 10ms로 줄이고 PLC 출력 조건 조정. 이후 운전에서 양파 8,092개 모두 촬영과 기록 확인",
      "양파와 단호박 이미지의 등급 라벨 확인",
      "ROS2 튜토리얼과 공개 LiDAR 데이터 처리 실습",
    ],
    tech: ["PLC", "LR-Z 센서", "YOLO", "ROS2"],
  },
  {
    company: "Crosslink (일본 요코하마)",
    title: "소프트웨어 자동화 인턴",
    period: "2026.01 - 2026.02",
    items: [
      "검색 데이터를 모아 개선안 초안과 보고서를 만드는 Python 프로그램 개발",
      "Gemini API 사용량 한도에 걸려도 멈춘 곳부터 이어서 돌아가게 처리",
      "2~3일 걸리던 보고서 작성을 자동 실행 약 10초로 단축 (사람이 검토하는 시간은 별도)",
    ],
    tech: ["Python", "Google Search Console API", "Google Sheets API", "Gemini API"],
  },
  {
    company: "전남대학교 컴퓨터공학과 소프트컴퓨팅·인공지능 연구실",
    title: "학부연구생",
    period: "2025.09 - 2026.07",
    items: [
      "연구실 세미나 참여, 관련 논문과 자료 검토",
      "실험의 입력 조건과 비교 기준, 결과를 같은 양식으로 기록",
    ],
    tech: [],
  },
];
