# 이규민 포트폴리오

[![CI](https://github.com/lukemin-dev/gyumin-archive/actions/workflows/ci.yml/badge.svg)](https://github.com/lukemin-dev/gyumin-archive/actions/workflows/ci.yml)

https://gyumin-archive.vercel.app

인턴으로 한 일과 수업·개인 프로젝트, 작업하며 적어 둔 글을 모은 사이트입니다. Next.js로 만들었고 Vercel에 배포합니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다. 커밋하기 전에는 `npm run lint`, `npm run build`, `npm test`를 돌립니다. 테스트에는 빌드한 HTML을 확인하는 것도 있어서 빌드를 먼저 합니다. 테스트는 Node.js 22.15 이상에서 돌아갑니다.

## 내용 고치기

- `src/data/*.ts`: 경력, 프로젝트, 글, 활동의 원본입니다.
- `content/**/*.md`: 컴퓨터 없이 GitHub 웹에서 글을 추가할 때 씁니다. 순서는 [content/README.md](content/README.md)에 있고, 양식은 각 폴더의 `_README.md`에 있습니다.

`main`에 올리면 Vercel이 보통 1~3분 안에 배포합니다.

## 이력서

`public/resume.pdf`는 `scripts/generate_resume.py`로 만듭니다. 스크립트를 고쳐 `main`에 올리면 GitHub Actions가 PDF를 다시 만들어 커밋합니다.

그 전에 pull request에서 `scripts/test_resume.py`가 PDF를 만들어 봅니다. 한 장에 들어가는지, 이름과 이메일, 기간이 글자로 읽히는지, 빈칸으로 찍히는 글자가 있는지 확인합니다. 만든 PDF는 그 실행 화면에서 내려받아 볼 수 있습니다. 직접 돌리려면 나눔 글꼴과 `pip install reportlab pypdf fonttools`가 필요합니다.

## 링크 확인

`npm run check:links`는 사이트와 이력서에 적은 GitHub 링크가 열리는지 GitHub REST API로 확인합니다. 저장소가 공개인지, 링크한 파일이 그 브랜치에 있는지를 봅니다. pull request를 올릴 때와 매주 월요일에 GitHub Actions에서도 돌립니다.

종료 코드가 1이면 깨진 링크가 있다는 뜻입니다. 2면 깨진 링크는 없지만 API가 답을 주지 않아 확인하지 못한 링크가 있다는 뜻입니다.

## 폴더

```text
src/app/          페이지
src/components/   화면 조각
src/data/         내용
src/lib/          Markdown 파일을 읽어 내용과 합치는 코드
content/          GitHub 웹에서 추가하는 Markdown 파일
public/           이미지와 이력서 PDF
scripts/          이력서 생성, 링크 확인 스크립트와 테스트
```

코드를 처음 읽는다면 [docs/code-walkthrough.md](docs/code-walkthrough.md)부터 보면 됩니다.
