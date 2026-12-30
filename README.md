# HABI-FE

합이(HABI)의 웹 프론트엔드 저장소입니다. 모바일 화면(너비 390)을 기준으로 만들고, 초대 링크마다 다른 미리보기를 보여주기 위해 서버에서 화면을 만듭니다(SSR).

## 🚀 Getting Started

Node.js 24가 필요합니다. pnpm은 `package.json`에 정한 버전을 씁니다.

```bash
git clone https://github.com/Leets-Official/HABI-FE.git
cd HABI-FE
corepack enable
pnpm install
cp .env.example .env
pnpm dev
```

실행한 뒤 터미널에 나오는 주소(기본값 `http://localhost:5173`)로 접속합니다. Corepack이 pnpm을 내려받을지 물으면 `Y`를 누릅니다.

### 환경 변수

| 이름 | 용도 | 기본값 |
| --- | --- | --- |
| `VITE_API_BASE_URL` | API 서버 주소 | `http://localhost:8080` |
| `VITE_API_MOCK` | `true`면 개발 서버에서 가상 API 사용 | `true` |

`VITE_`로 시작하는 값은 브라우저에 공개되므로 비밀 값을 넣지 않습니다.

## 📜 Scripts

| 명령어 | 용도 |
| --- | --- |
| `pnpm dev` | 개발 서버 실행 |
| `pnpm build` | 배포용 빌드 |
| `pnpm start` | 빌드한 결과 실행 |
| `pnpm test` | 전체 테스트 |
| `pnpm test 파일경로` | 특정 테스트만 실행 |
| `pnpm lint` | 린트 검사 |
| `pnpm typecheck` | 타입 검사 |
| `pnpm format` | 포맷 정리 |

PR을 올리기 전에 CI와 같은 검사를 실행합니다.

```bash
pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## 🛠 Tech Stack

- Frontend: React `v19.3.1`
- Build Tool: Vite `v8.4.6`
- Language: TypeScript `v6.0.3`
- Styling: Tailwind CSS 4, shadcn/ui (Base UI)
- Routing: React Router 8 Framework Mode (SSR)
- Server State: TanStack Query 5
- HTTP Client: axios 1
- Client State: Zustand 5 + sessionStorage
- Form & Validation: React Hook Form 7, Zod 4
- Icons: Lucide
- Carousel: Embla Carousel 8
- Image Export: html-to-image
- API Mocking: MSW 3
- Test: Vitest 5, React Testing Library
- Code Quality: ESLint, Prettier
- Git Hooks: Husky, lint-staged, commitlint
- Runtime: Node.js 24
- Package Manager: pnpm 11
- CI: GitHub Actions

## 📁 Project Structure

```text
src/
├── routes/       # 주소별 페이지
├── layouts/      # 여러 페이지가 함께 쓰는 틀
├── features/     # 도메인별 화면, 상태
├── components/   # 공통 컴포넌트
├── assets/       # 코드에서 불러오는 이미지
├── hooks/        # 공통 훅
├── api/          # 공통 요청 설정, 도메인별 API
├── stores/       # 공통 상태
├── constants/    # 공통 상수
├── lib/          # 유틸
├── mocks/        # 가상 API (MSW)
└── styles/       # 전역 스타일, 디자인 토큰
```

`layouts`처럼 아직 없는 폴더는 필요할 때 만듭니다. import는 `routes, layouts → features → 공통` 방향으로만 합니다.

## 🌿 Workflow

1. [이슈를 만들면](https://github.com/Leets-Official/HABI-FE/issues/new/choose) 작업 브랜치가 자동으로 생깁니다.
2. `타입: 변경 내용` 형식으로 커밋합니다. 예: `feat: 생일 입력 화면 추가`
3. `develop`으로 PR을 올리고, CI 통과와 1명 이상의 승인을 받은 뒤 병합합니다.

## 📚 Docs

처음 왔다면 구조와 작업 순서부터 읽고, 코드를 작성할 때 상세 규칙을 확인합니다.

| 문서 | 내용 |
| --- | --- |
| [프로젝트 구조](docs/ARCHITECTURE.md) | 핵심 원칙, 새 화면을 만드는 순서 |
| [작업 순서](docs/GIT_WORKFLOW.md) | 이슈부터 병합까지 |
| [AI로 작업하기](docs/AI_AGENTS.md) | Claude Code와 Codex 사용법 |

| 상세 규칙 | 내용 |
| --- | --- |
| [구조](.claude/rules/architecture.md) | 파일 위치, SSR, 상태 관리 |
| [라우팅](.claude/rules/routing.md) | 페이지와 레이아웃 추가, 로그인 여부에 따른 화면 |
| [컨벤션](.claude/rules/conventions.md) | 이름, 컴포넌트, 주석, 로그, 테스트 |
| [스타일](.claude/rules/styling.md) | 색, 글자, 배치, 버튼, 접근성 |
| [API](.claude/rules/api.md) | API 요청, 가상 API |
| [Git](.claude/rules/git-workflow.md) | 브랜치, 커밋, PR, 자동 검사 |
