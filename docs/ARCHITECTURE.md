# HABI-FE Architecture

## 1. 구조 원칙

HABI-FE는 React Router Framework Mode 기반의 SSR 프로젝트입니다. 초대 링크마다 다른 미리보기를 보여주기 위해 서버에서 화면을 만듭니다.

- 주소와 페이지 연결은 `routes`가 담당합니다.
- 도메인별 화면, 훅, API는 `features/{도메인}`에 둡니다.
- 겹치는 코드는 해당 도메인의 `features` 폴더에 두고, 특정 도메인에 속하지 않는 코드만 `components`, `hooks`, `api`, `lib`에 둡니다.
- 새 최상위 폴더는 팀과 정한 뒤 추가합니다.

## 2. 폴더 구조

```text
src/app/
├── routes/              # 주소별 페이지
├── layouts/             # 여러 페이지가 함께 쓰는 틀 (하단 탭, 로그인 확인)
├── features/
│   └── {도메인}/        # 도메인 이름 사용 (예: home, battle)
│       ├── components/  # 이 도메인에서만 쓰는 컴포넌트
│       ├── api.ts       # 요청 함수와 Query 훅
│       ├── schema.ts    # Zod 스키마와 타입
│       └── store.ts     # 화면 상태
├── components/          # 도메인에 속하지 않는 공통 컴포넌트 (shadcn/ui 포함)
├── assets/              # 코드에서 불러오는 이미지
├── hooks/               # 공통 훅
├── api/                 # axios instance 등 공통 요청 설정
├── lib/                 # 유틸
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
| `layouts`           | 여러 페이지에 반복되는 틀을 두고 `<Outlet />`에 페이지를 넣는다 |
| `features/{도메인}` | 한 도메인의 화면, 상태, API를 담당한다                           |
| `components`        | 데이터를 직접 불러오지 않고 props로만 받는다                   |
| `assets`            | 코드에서 import하는 이미지를 둔다. 고정 주소가 필요한 파일은 `public`에 둔다 |
| `hooks`             | 특정 기능에 묶이지 않는 로직을 둔다                            |
| `api`               | 모든 요청에 공통인 설정만 둔다. 도메인별 요청은 `features`에 둔다 |
| `lib`               | 화면과 관계없는 공통 코드를 둔다                               |
| `mocks`             | 개발과 테스트에서 쓰는 가상 API를 둔다                         |

## 4. 기능 폴더 정책

- 기능 폴더와 파일은 필요한 시점에 만듭니다. 빈 폴더를 미리 만들지 않습니다.
- 폴더 이름은 `f02` 같은 화면 ID가 아니라 `battle` 같은 도메인 이름으로 짓습니다. 한 도메인에 여러 화면이 들어갈 수 있습니다.
- 새 도메인 폴더를 만들기 전에 기존 도메인에 속하는 화면인지 먼저 확인합니다.
- 같은 도메인의 화면끼리 겹치는 코드는 `features/{도메인}`에 두고 함께 씁니다. 겹친다는 이유만으로 공통 폴더로 옮기지 않습니다.
- 버튼, 하단 탭처럼 특정 도메인에 속하지 않는 코드만 `components`, `hooks`, `api`, `lib`에 둡니다.
- 생일 입력(`birth-input`)처럼 처음부터 함께 쓰는 기능은 `features`에 두고 다른 기능에서 불러옵니다.

### 긴 화면 나누기

화면 컴포넌트에는 섹션을 놓는 순서만 남기고, 내용은 섹션 컴포넌트로 나눕니다.

```tsx
export function HomeScreen() {
  return (
    <main>
      <HeroSection />
      <EventBanner />
      <FreeContentSection />
    </main>
  );
}
```

- 시안에서 덩어리로 구분되거나 로딩, 오류를 따로 처리하는 부분을 섹션으로 나눕니다.
- 상태나 API 처리가 길면 훅으로 뺍니다.
- 줄 수만 보고 나누지 않습니다. 200줄쯤 넘으면 나눌 곳이 있는지 살펴봅니다.
- 두 페이지 이상에서 반복되는 틀은 `layouts`에 둡니다. 한 페이지에서만 쓰면 만들지 않습니다.

## 5. Import 규칙

`routes, layouts → features → 공통` 방향으로만 불러옵니다.

```ts
// 지양: 다른 기능을 직접 불러옴
import { ShareButton } from "~/features/battle/components/ShareButton";

// 권장: 도메인에 속하지 않는 코드는 공통으로 옮긴 뒤 불러옴
import { ShareButton } from "~/components";
```

- 다른 폴더의 파일은 `src/app`을 뜻하는 `~/`로 불러옵니다.
- 같은 기능 안의 파일은 `./schema`처럼 상대 경로로 불러옵니다.

## 6. 페이지 추가

1. `src/app/routes`에 페이지 파일을 만듭니다.
2. `src/app/routes.ts`에 주소를 등록합니다.

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("c/f01", "routes/f01.tsx"),
] satisfies RouteConfig;
```

`routes`의 파일 이름은 주소를 따르고, 화면은 `features`의 도메인 폴더에서 불러옵니다.

생일, 닉네임, 계정 정보는 주소에 넣지 않습니다.

### 로그인 여부에 따라 달라지는 화면

| 상황                       | 방법                                                   |
| -------------------------- | ------------------------------------------------------ |
| 일부만 다름 (예: 홈)       | 화면 하나에서 달라지는 부분만 바꾼다                   |
| 배치가 완전히 다름         | `Guest○○`, `Member○○` 컴포넌트로 나누고 페이지에서 고른다 |
| 로그인해야만 볼 수 있음    | `routes.ts`에서 `layout()`으로 묶고 로그인을 확인한다  |

- 주소가 같으면 페이지도 하나만 만듭니다. 그룹을 나눠도 같은 주소를 두 번 등록할 수 없습니다.
- 화면을 나눠도 `api.ts`와 훅은 함께 씁니다.
- 홈은 로그인하지 않은 화면을 먼저 보여주고, 계정 정보를 받으면 알림과 버튼 글자처럼 달라지는 부분만 바꿉니다.
- 버튼 하나만 로그인이 필요하면 화면은 그대로 열고, 버튼을 누를 때 로그인을 안내합니다.
- 초대 링크처럼 미리보기가 필요한 페이지는 로그인 확인으로 묶지 않습니다. 미리보기를 만드는 서버는 로그인할 수 없습니다.

`layout()`으로 묶어도 주소는 바뀌지 않습니다. Next.js의 `(그룹)` 폴더 문법은 쓰지 않습니다.

```ts
import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  layout("layouts/protected-layout.tsx", [route("my", "routes/my.tsx")]),
] satisfies RouteConfig;
```

로그인 확인은 화면 안내용입니다. 개인 데이터는 API에서 권한을 확인해 막아야 합니다. 확인 방법은 로그인 방식이 정해진 뒤 추가합니다.

### 레이아웃 추가

하단 탭처럼 여러 페이지에 반복되는 틀은 `src/app/layouts`에 만들고 `routes.ts`에서 `layout()`으로 묶습니다. 하단 탭 같은 부품은 `components`에 둡니다.

```tsx
// layouts/tab-layout.tsx
import { Outlet } from "react-router";

import { BottomNav } from "~/components";

export default function TabLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  );
}
```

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
