#!/usr/bin/env python3
"""이력서 PDF를 임시 폴더에 만들어 확인합니다. reportlab, pypdf, fonttools와 나눔 글꼴이 필요합니다."""
import re
import tempfile
import unittest
from pathlib import Path

from fontTools.ttLib import TTFont
from pypdf import PdfReader

import generate_resume

PERIOD = re.compile(r"\d{4}\.\d{2} - \d{4}\.\d{2}")


class ResumeTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "resume.pdf"
            generate_resume.build_resume(path)
            cls.pages = [page.extract_text() for page in PdfReader(path).pages]
        cls.text = "\n".join(cls.pages)

    def test_fits_on_one_page(self):
        self.assertEqual(len(self.pages), 1)

    def test_name_and_email_are_readable_as_text(self):
        self.assertIn("이규민", self.text)
        self.assertIn("lgmlgm227@naver.com", self.text)

    def test_every_period_is_readable_as_text(self):
        source = Path(generate_resume.__file__).read_text(encoding="utf-8")
        self.assertCountEqual(PERIOD.findall(self.text), PERIOD.findall(source))

    def test_every_character_is_drawn(self):
        # reportlab은 글꼴에 없는 글자를 오류 없이 빈 글자(\x00)로 바꿉니다.
        self.assertEqual([line for line in self.text.splitlines() if "\x00" in line], [])

        # 글꼴에 있어도 모양이 비어 있으면 빈칸으로 찍힙니다. 나눔스퀘어의 글머리표가 그렇습니다.
        # 지금 글머리표는 Helvetica로 찍고, pypdf에서는 \x7f로 읽혀서 뺍니다.
        font = TTFont(generate_resume.first_existing(generate_resume.REGULAR_FONT_CANDIDATES), fontNumber=0)
        names = font.getBestCmap()
        for char in set(self.text) - set(" \n\x7f"):
            self.assertNotEqual(font["glyf"][names[ord(char)]].numberOfContours, 0, char)


if __name__ == "__main__":
    unittest.main()
