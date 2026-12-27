# HABI-FE Architecture

## 1. 구조 원칙

HABI-FE는 React Router Framework Mode 기반의 SSR 프로젝트입니다. 초대 링크마다 다른 미리보기를 보여주기 위해 서버에서 화면을 만듭니다.

- 주소와 페이지 연결은 `routes`가 담당합니다.
- 기능 전용 화면, 훅, API는 `features/{기능}`에 둡니다.
- 여러 기능이 함께 쓰는 코드는 `components`, `hooks`, `lib`에 둡니다.
- 새 최상위 폴더는 팀과 정한 뒤 추가합니다.

## 2. 폴더 구조

```text
app/
├── routes/              # 주소별 페이지
├── features/
│   └── {기능}/          # 화면 ID 사용 (예: f01, f02)
│       ├── components/  # 이 기능에서만 쓰는 컴포넌트
│       ├── api.ts       # 요청 함수와 Query 훅
│       ├── schema.ts    # Zod 스키마와 타입
│       └── store.ts     # 화면 상태
├── components/
│   ├── ui/              # shadcn/ui 컴포넌트
│   └── common/          # 바텀시트, 로딩·오류 안내 등 공통 컴포넌트
├── hooks/               # 공통 훅
├── lib/                 # API 클라이언트, 유틸
├── mocks/               # MSW 가상 API
├── app.css              # 전역 스타일, 디자인 토큰
├── root.tsx             # HTML 뼈대, 전역 Provider, 오류 화면
├── routes.ts            # 주소 등록
├── entry.client.tsx     # 브라우저 시작 파일
└── entry.server.tsx     # 서버 시작 파일
```

## 3. 폴더별 책임

| 위치                | 책임                                                           |
| ------------------- | -------------------------------------------------------------- |
| `routes`            | `loader`, `meta`를 정하고 기능 화면을 조합한다                 |
| `features/{기능}`   | 한 기능의 화면, 상태, API를 담당한다                           |
| `components/ui`     | shadcn/ui 코드. 기능에 맞춘 수정은 하지 않는다                 |
| `components/common` | 데이터를 직접 불러오지 않고 props로만 받는다                   |
| `hooks`             | 특정 기능에 묶이지 않는 로직을 둔다                            |
| `lib`               | 화면과 관계없는 공통 코드를 둔다                               |
| `mocks`             | 개발과 테스트에서 쓰는 가상 API를 둔다                         |

## 4. 기능 폴더 정책

- 기능 폴더와 파일은 필요한 시점에 만듭니다. 빈 폴더를 미리 만들지 않습니다.
- 다른 기능에서도 필요해진 코드는 `components/common`, `hooks`, `lib`로 옮깁니다.
- 생일 입력(`birth-input`)처럼 처음부터 함께 쓰는 기능은 `features`에 두고 다른 기능에서 불러옵니다.

## 5. Import 규칙

`routes → features → 공통` 방향으로만 불러옵니다.

```ts
// 지양: 다른 기능을 직접 불러옴
import { ResultCard } from "~/features/f02/components/result-card";

// 권장: 공통으로 옮긴 뒤 불러옴
import { ResultCard } from "~/components/common/result-card";
```

- 다른 폴더의 파일은 `app`을 뜻하는 `~/`로 불러옵니다.
- 같은 기능 안의 파일은 `./schema`처럼 상대 경로로 불러옵니다.

## 6. 페이지 추가

1. `app/routes`에 페이지 파일을 만듭니다.
2. `app/routes.ts`에 주소를 등록합니다.

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("c/f01", "routes/f01.tsx"),
] satisfies RouteConfig;
```

생일, 닉네임, 계정 정보는 주소에 넣지 않습니다.

## 7. SSR 규칙

컴포넌트는 서버에서 먼저 실행되고, 브라우저에서 다시 실행됩니다.

```tsx
// 지양: 서버에는 window가 없어 오류가 남
const width = window.innerWidth;

// 권장: 브라우저에서만 실행되는 곳에서 사용
useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  handleResize();
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
```

- `window`, `document`, `sessionStorage`는 `useEffect`나 이벤트 핸들러에서만 씁니다.
- 현재 시각과 무작위 값은 렌더링 중에 만들지 않습니다. 서버와 브라우저의 화면이 달라집니다.
- 사용자 데이터를 전역 변수에 담지 않습니다. 서버의 전역 변수는 여러 사용자가 공유합니다.
- `loader`는 초대 링크, 상품 소개, 홈처럼 링크 미리보기가 필요한 페이지에만 씁니다.

## 8. 상태 관리

| 상태                        | 도구                           |
| --------------------------- | ------------------------------ |
| 서버에서 온 데이터          | TanStack Query                 |
| 링크 미리보기용 데이터      | `loader`                       |
| 새로고침해도 유지할 입력값  | `createSessionStore` (Zustand) |
| 폼 입력과 검증              | React Hook Form + Zod          |
| 한 컴포넌트에서만 쓰는 상태 | `useState`                     |

`createSessionStore`는 저장된 값을 자동으로 불러오지 않습니다. 사용하는 화면에서 직접 불러옵니다.

```tsx
useEffect(() => {
  void useBirthStore.persist.rehydrate();
}, []);
```
