@AGENTS.md

## 걸리기 쉬운 것

- 메타데이터의 `alternates`, `openGraph`는 레이아웃 값과 합쳐지지 않고 통째로 바뀝니다. 새 페이지에서 `alternates`를 따로 쓰면 canonical과 RSS 주소가 빠집니다. 그냥 두면 `SiteLayout.tsx`의 `"./"`가 그 페이지 주소로 들어갑니다. `openGraph`를 따로 쓸 때는 `url: "./"`를 넣습니다.
- `[slug]` 페이지 컴포넌트의 `params.slug`는 인코딩된 값입니다. 한글 파일 이름을 찾으려면 `decodeURIComponent`가 필요합니다. `generateMetadata`의 `params.slug`는 이미 풀린 값입니다.
- slug에 `%`가 있으면 Next.js 16.2.6은 주소를 맞게 적어도 500을 냅니다. 그래서 `slugFromFile`이 파일 이름의 `%`, `#`, `?`를 `-`로 바꿉니다.
- `scripts/pages.test.mjs`는 `.next`의 HTML을 읽습니다. 코드를 고쳤으면 `npm run build` 뒤에 `npm test`를 돌립니다.
- `scripts/content.test.mjs`는 Node 22.15 이상이 필요합니다. Node 20에서는 `registerHooks`가 없어 실패합니다.
