# HABI-FE

React Router 8 Framework Mode(SSR), React 19, TypeScript, Tailwind CSS 4로 만드는 프론트엔드입니다. 소스 폴더는 `src`이고, `~/`가 `src/`를 가리킵니다.

## 작업 전에 읽을 규칙

| 작업 | 읽을 문서 |
| --- | --- |
| 파일 생성과 이동, import, SSR, 상태 관리 | `.claude/rules/architecture.md` |
| 페이지와 레이아웃 추가, 로그인 여부에 따른 화면 | `.claude/rules/routing.md` |
| 코드 작성과 리뷰, 이름, 컴포넌트, 로그, 테스트 | `.claude/rules/conventions.md` |
| 화면, 색과 글자, 버튼, shadcn, 접근성 | `.claude/rules/styling.md` |
| API, 가상 데이터 | `.claude/rules/api.md` |
| 이슈, 브랜치, 커밋, PR, 작업 후 검사 | `.claude/rules/git-workflow.md` |
| 구조, 라이브러리, 공통 규칙 결정 | `.claude/decisions/README.md` |

- 작업에 맞는 문서가 아직 불러와지지 않았으면 직접 열어 읽습니다. Codex는 자동으로 불러오지 않으므로 항상 직접 읽습니다.
- 이슈, 커밋, PR 초안, Figma 화면 구현, 테스트 작성, 코드 검토를 요청받으면 `.claude/skills/`에서 맞는 스킬을 따릅니다.
- 커밋하거나 PR을 준비하기 전에는 반드시 `habi-reviewer` 에이전트로 검토하고 Critical과 Major만 고칩니다. 절차와 예외는 `.claude/rules/git-workflow.md`의 "AI 리뷰"를 따릅니다.
- 상세 규칙의 원본은 `.claude/rules/`이고, `docs/`는 사람이 읽는 요약입니다. 규칙이 바뀌면 코드와 함께 고칩니다.
- 요청하지 않은 기존 변경은 되돌리거나 덮어쓰지 않습니다.

## 명령어

패키지 매니저는 pnpm만 씁니다.

- `pnpm dev`: 개발 서버
- `pnpm test 파일경로`: 특정 테스트만 실행
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`: 코드 변경 후 확인
- `pnpm format`: 포맷 정리

## 꼭 지킬 것

- import는 `routes, layouts → features → 공통(components, hooks, api, stores, constants, lib)` 방향으로만 합니다. 기능끼리는 서로 import하지 않습니다. 단, 처음부터 함께 쓰는 `birth-input`은 다른 기능에서 import할 수 있습니다.
- `window`, `document`, `sessionStorage`는 `useEffect`나 이벤트 핸들러에서만 씁니다.
- 서버의 전역 변수에 사용자 데이터를 담지 않습니다.
- 생일, 이름, 계정 정보를 주소, 로그, 테스트 데이터에 넣지 않습니다.
- 생일이 담긴 요청은 `loader`를 거치지 않고 브라우저에서 API로 바로 보냅니다.
- 색상 코드 대신 `src/styles/index.css`의 토큰을 씁니다.
- `src/components`에서 파일 맨 위에 shadcn 원본이라고 적힌 파일은 필요한 경우가 아니면 고치지 않습니다.
- `public/mockServiceWorker.js`는 MSW가 만든 파일이므로 고치지 않습니다.
- API 명세서가 확정되기 전에는 주소와 응답을 추측해 실제 API에 연결하지 않고 가상 API를 씁니다.
- 공개 저장소이므로 비밀 값, 서버 주소, 내부 일정을 커밋하지 않습니다.
