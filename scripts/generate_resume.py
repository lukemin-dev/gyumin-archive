#!/usr/bin/env python3
from __future__ import annotations

import os
from pathlib import Path
from typing import Iterable

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    HRFlowable,
    KeepTogether,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("RESUME_OUTPUT", ROOT / "public" / "resume.pdf"))

REGULAR_FONT_CANDIDATES = [
    os.environ.get("RESUME_FONT_REGULAR", ""),
    "/usr/share/fonts/truetype/nanum/NanumSquareR.ttf",
    "/usr/share/fonts/truetype/nanum/NanumSquareRoundR.ttf",
    "/usr/share/fonts/truetype/nanum/NanumGothic.ttf",
    "/System/Library/Fonts/Supplemental/AppleGothic.ttf",
]
BOLD_FONT_CANDIDATES = [
    os.environ.get("RESUME_FONT_BOLD", ""),
    "/usr/share/fonts/truetype/nanum/NanumSquareB.ttf",
    "/usr/share/fonts/truetype/nanum/NanumSquareRoundB.ttf",
    "/usr/share/fonts/truetype/nanum/NanumGothicBold.ttf",
    "/System/Library/Fonts/Supplemental/AppleGothic.ttf",
]

INK = colors.HexColor("#111827")
TEXT = colors.HexColor("#4B5563")
MUTED = colors.HexColor("#6B7280")
RULE = colors.HexColor("#D1D5DB")
ACCENT = colors.HexColor("#17624F")

UPDATED_AT = "2026.12.22"


def first_existing(paths: Iterable[str]) -> str:
    for path in paths:
        if path and Path(path).is_file():
            return path
    raise FileNotFoundError("Nanum font was not found. Install fonts-nanum first.")


def register_fonts() -> None:
    regular = first_existing(REGULAR_FONT_CANDIDATES)
    bold = first_existing(BOLD_FONT_CANDIDATES)
    pdfmetrics.registerFont(TTFont("Nanum", regular))
    pdfmetrics.registerFont(TTFont("Nanum-Bold", bold))
    pdfmetrics.registerFontFamily(
        "Nanum",
        normal="Nanum",
        bold="Nanum-Bold",
        italic="Nanum",
        boldItalic="Nanum-Bold",
    )


def build_styles() -> dict[str, ParagraphStyle]:
    return {
        "name": ParagraphStyle(
            "name",
            fontName="Nanum-Bold",
            fontSize=22,
            leading=27,
            textColor=INK,
            spaceAfter=1.0 * mm,
        ),
        "contact": ParagraphStyle(
            "contact",
            fontName="Nanum",
            fontSize=9.5,
            leading=13,
            textColor=TEXT,
            spaceAfter=3.0 * mm,
        ),
        "summary": ParagraphStyle(
            "summary",
            fontName="Nanum",
            fontSize=10.5,
            leading=16,
            textColor=TEXT,
            spaceAfter=3.0 * mm,
        ),
        "section": ParagraphStyle(
            "section",
            fontName="Nanum-Bold",
            fontSize=12,
            leading=16,
            textColor=ACCENT,
            spaceBefore=1.5 * mm,
        ),
        "entry_left": ParagraphStyle(
            "entry_left",
            fontName="Nanum-Bold",
            fontSize=10.5,
            leading=15,
            textColor=INK,
        ),
        "entry_right": ParagraphStyle(
            "entry_right",
            fontName="Nanum",
            fontSize=9.5,
            leading=15,
            textColor=MUTED,
            alignment=TA_RIGHT,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName="Nanum",
            fontSize=10,
            leading=15,
            textColor=TEXT,
            leftIndent=3.6 * mm,
            bulletFontName="Helvetica",
            bulletFontSize=9,
            bulletIndent=0.4 * mm,
            spaceAfter=0.3 * mm,
        ),
        "line": ParagraphStyle(
            "line",
            fontName="Nanum",
            fontSize=10,
            leading=15.5,
            textColor=TEXT,
        ),
        "updated": ParagraphStyle(
            "updated",
            fontName="Nanum",
            fontSize=8.5,
            leading=12,
            textColor=MUTED,
        ),
    }


def section(title: str, styles: dict[str, ParagraphStyle]):
    return [
        Paragraph(title, styles["section"]),
        HRFlowable(
            width="100%",
            thickness=0.55,
            color=RULE,
            spaceBefore=0.6 * mm,
            spaceAfter=2.0 * mm,
        ),
    ]


def entry_header(
    title: str,
    role: str,
    period: str,
    styles: dict[str, ParagraphStyle],
    url: str | None = None,
):
    left = f'{title} <font name="Nanum" color="#4B5563">{role}</font>'
    if url:
        left += f'  <link href="{url}" color="#17624F"><font name="Nanum">GitHub</font></link>'

    table = Table(
        [[Paragraph(left, styles["entry_left"]), Paragraph(period, styles["entry_right"])]],
        colWidths=[142 * mm, 38 * mm],
        hAlign="LEFT",
    )
    table.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
            ]
        )
    )
    return [table, Spacer(1, 0.6 * mm)]


def bullet(text: str, styles: dict[str, ParagraphStyle]):
    # 나눔스퀘어에는 글머리표 글자가 없어 Helvetica로 찍습니다.
    return Paragraph(text, styles["bullet"], bulletText="\u2022")


CAREER = [
    ("금호타이어", "생산·연구IT팀 인턴", "2026.09 - 2026.12", [
        "품질문서관리시스템 DB를 MSSQL에서 PostgreSQL로 전환. 메뉴 11개 중 6개의 SQL 전환과 검증을 맡았고 2026년 11월 운영에 반영",
        "두 DB의 조회 건수가 다르면 문서별로 비교해 쿼리 문제인지 데이터 차이인지 구분",
        "퇴직자 PLM 계정의 권한 회수, 비활성화, 결과 메일 발송을 Python으로 자동화",
        "KCEM의 SQL 일부를 PostgreSQL로 전환하고 조회 결과와 화면 확인",
        "MES·POP 담당자와 생산 공정 7개를 돌며 작업지시와 검사 데이터가 오가는 방식 파악",
    ]),
    ("한국생산기술연구원", "현장실습 인턴", "2026.07 - 2026.08", [
        "농산물 자동선별 라인에서 촬영이 빠지는 원인을 센서, PLC, 카메라 순서로 점검",
        "센서 응답시간을 50ms에서 10ms로 줄이고 PLC 출력 조건 조정. 이후 운전에서 양파 8,092개 모두 촬영과 기록 확인",
    ]),
    ("Crosslink", "소프트웨어 자동화 인턴, 일본 요코하마", "2026.01 - 2026.02", [
        "검색 데이터를 모아 개선안 초안과 보고서를 만드는 Python 프로그램 개발(Search Console, Google Sheets, Gemini API)",
        "2~3일 걸리던 작업을 자동 실행 약 10초로 단축(사람이 검토하는 시간은 별도). 중간에 멈춰도 저장된 단계부터 다시 실행",
    ]),
]

PROJECTS = [
    ("창고 화재·이상 징후 감지 시스템", "캡스톤 프로젝트, 팀장", "2026.03 - 2026.06", "https://github.com/lukemin-dev/warehouse-fire-anomaly-monitor", [
        "라즈베리파이로 가스·불꽃 센서 값을 2초마다 읽어 AWS EC2의 Flask 서버에 저장하고 앱에 그래프와 경고로 표시",
        "정상일 때의 값으로 학습한 IsolationForest로 이상 판정. 라이터 가스를 가까이 댄 시험 100번 중 90번 넘게 감지",
    ]),
    ("Java Socket 채팅 서버", "수업 프로젝트", "2023.10 - 2023.12", "https://github.com/lukemin-dev/multichat-java", [
        "메시지 앞에 4바이트로 길이를 붙여 긴 메시지가 잘리는 문제 해결",
        "단위 테스트 3개 작성. 공개한 코드는 2026년에 다시 만든 버전",
    ]),
]

EDUCATION = [
    "전남대학교 컴퓨터공학과, 2023.03 - 2027.02 졸업예정, 학점 4.23/4.5 (학과 수석)",
    "성적우수상 7학기 연속(2023년 1학기 - 2026년 1학기), 수원시장학재단 제20기 장학생(2025년)",
    "교육: AWS 마스터 클래스 160시간, 생성형 AI 고급과정 160시간, H-Mobility Class 자율주행 인지 과정",
]

SKILLS = [
    "개발: Python, Java, SQL, Spring MVC/Boot, MyBatis, Flask, PostgreSQL, MSSQL, SQLite, AWS EC2, Linux, Git",
    "외국어: 일본어(일상 대화와 업무 소통), 영어(개발 문서 독해, OPIc IM1)",
]


def build_resume(output_path: Path) -> None:
    register_fonts()
    styles = build_styles()
    output_path.parent.mkdir(parents=True, exist_ok=True)

    doc = BaseDocTemplate(
        str(output_path),
        pagesize=A4,
        leftMargin=15 * mm,
        rightMargin=15 * mm,
        topMargin=14 * mm,
        bottomMargin=12 * mm,
        title="이규민 이력서",
        author="이규민",
        pageCompression=1,
    )
    frame = Frame(
        doc.leftMargin, doc.bottomMargin, doc.width, doc.height,
        leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0, id="resume",
    )
    doc.addPageTemplates(PageTemplate(id="one-page", frames=[frame]))

    contact = " | ".join([
        '<link href="mailto:lgmlgm227@naver.com">lgmlgm227@naver.com</link>',
        '<link href="https://github.com/lukemin-dev">github.com/lukemin-dev</link>',
        '<link href="https://gyumin-archive.vercel.app">gyumin-archive.vercel.app</link>',
    ])
    story = [
        Paragraph("이규민", styles["name"]),
        Paragraph(contact, styles["contact"]),
        Paragraph(
            "2026년에 금호타이어, 한국생산기술연구원, 일본 Crosslink에서 인턴으로 일했습니다. "
            "사내 시스템의 DB를 옮기거나 손으로 하던 일을 프로그램으로 바꾸는 일을 주로 했습니다.",
            styles["summary"],
        ),
    ]

    def add_entry(header, items):
        story.append(KeepTogether(header + [bullet(item, styles) for item in items]))
        story.append(Spacer(1, 2.4 * mm))

    story.extend(section("경력", styles))
    for company, role, period, items in CAREER:
        add_entry(entry_header(company, role, period, styles), items)

    story.extend(section("프로젝트", styles))
    for title, role, period, url, items in PROJECTS:
        add_entry(entry_header(title, role, period, styles, url=url), items)

    story.extend(section("학력", styles))
    story.extend(Paragraph(text, styles["line"]) for text in EDUCATION)
    story.append(Spacer(1, 2.4 * mm))

    story.extend(section("기술과 외국어", styles))
    story.extend(Paragraph(text, styles["line"]) for text in SKILLS)
    story.append(Spacer(1, 2.4 * mm))

    story.extend(section("대외활동", styles))
    add_entry(
        entry_header("대학생 청소년교육지원사업", "영어 학습 멘토", "2025.05 - 2026.01", styles),
        ["지역아동센터에서 초등학생에게 영어를 294.5시간 지도"],
    )
    story.append(Paragraph(f"{UPDATED_AT} 수정", styles["updated"]))

    doc.build(story)


if __name__ == "__main__":
    build_resume(OUT)
    print(f"Generated {OUT}")
