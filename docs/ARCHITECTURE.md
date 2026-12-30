# 프로젝트 구조

HABI-FE는 React Router Framework Mode 기반의 SSR 프로젝트입니다. 초대 링크마다 다른 미리보기를 보여주기 위해 서버에서 화면을 만듭니다.

```text
src/
├── routes/       # 주소별 페이지
├── layouts/      # 여러 페이지가 함께 쓰는 틀
├── features/     # 도메인별 화면, 상태
├── components/   # 공통 컴포넌트
├── hooks/        # 공통 훅
├── api/          # 공통 요청 설정, 도메인별 API
├── stores/       # 공통 상태
├── constants/    # 공통 상수
├── lib/          # 유틸
├── mocks/        # 가상 API
└── styles/       # 전역 스타일, 디자인 토큰
```

## 핵심 원칙

- **도메인끼리 모읍니다.** 함께 바뀌는 화면과 상태는 `features/{도메인}`에, 요청과 응답 타입은 `api/{도메인}`에 둡니다.
- **한 방향으로만 불러옵니다.** `routes, layouts → features → 공통` 순서이고, ESLint가 검사합니다.
- **서버에서도 실행됩니다.** `window` 같은 브라우저 기능은 `useEffect`나 이벤트 핸들러에서만 씁니다.
- **생일은 화면 서버(`loader`)를 거치지 않습니다.** 생일이 담긴 요청은 브라우저에서 API로 바로 보냅니다.

## 새 화면을 만드는 순서

1. 기존 도메인에 속하는 화면인지 확인하고 `features/{도메인}`에 화면을 만듭니다.
2. `routes/(auth)`나 `routes/(main)`에 페이지 파일을 만들고 `routes.ts`에 주소를 등록합니다.
3. API 명세가 없으면 가상 API로 개발합니다.

상세 규칙: [구조](../.claude/rules/architecture.md), [라우팅](../.claude/rules/routing.md), [API](../.claude/rules/api.md)
