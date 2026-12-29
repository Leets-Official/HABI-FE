# HABI-FE

React Router 8 Framework Mode(SSR), React 19, TypeScript, Tailwind CSS 4로 만드는 프론트엔드입니다. 소스 폴더는 `src/app`이고, `~/`가 `src/app/`을 가리킵니다.

## 작업 전에 읽을 문서

- 파일을 만들거나 옮길 때: `docs/ARCHITECTURE.md`
- 코드를 작성하거나 리뷰할 때: `docs/CONVENTIONS.md`
- API, 가상 데이터를 다룰 때: `docs/API.md`
- 이슈, 브랜치, 커밋, PR을 만들 때: `docs/GIT_WORKFLOW.md`

규칙이 바뀌면 코드와 함께 해당 문서도 고칩니다.

## 명령어

패키지 매니저는 pnpm만 씁니다.

- `pnpm dev`: 개발 서버
- `pnpm test 파일경로`: 특정 테스트만 실행
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`: 코드 변경 후 확인
- `pnpm format`: 포맷 정리

## 꼭 지킬 것

- import는 `routes, layouts → features → 공통(components, hooks, api, lib)` 방향으로만 합니다. 기능끼리는 서로 import하지 않습니다. 단, 처음부터 함께 쓰는 `birth-input`은 다른 기능에서 import할 수 있습니다.
- `window`, `document`, `sessionStorage`는 `useEffect`나 이벤트 핸들러에서만 씁니다.
- 서버의 전역 변수에 사용자 데이터를 담지 않습니다.
- 생일, 이름, 계정 정보를 주소, 로그, 테스트 데이터에 넣지 않습니다.
- 생일이 담긴 요청은 `loader`를 거치지 않고 브라우저에서 API로 바로 보냅니다.
- 색상 코드 대신 `src/app/app.css`의 토큰을 씁니다.
- `src/app/components`에서 파일 맨 위에 shadcn 원본이라고 적힌 파일은 필요한 경우가 아니면 고치지 않습니다.
- `public/mockServiceWorker.js`는 MSW가 만든 파일이므로 고치지 않습니다.
- API 명세서가 확정되기 전에는 주소와 응답을 추측해 실제 API에 연결하지 않고 가상 API를 씁니다.
- 공개 저장소이므로 비밀 값, 서버 주소, 내부 일정을 커밋하지 않습니다.
