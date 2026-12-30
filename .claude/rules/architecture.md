---
paths:
  - "src/**"
---

# HABI-FE Architecture

초대 링크마다 다른 미리보기를 보여주기 위해 서버에서 화면을 만드는 SSR 프로젝트입니다.

## 1. 폴더 구조

```text
src/
├── routes/          # 주소별 페이지. loader, meta를 정하고 화면을 조합
├── layouts/         # 여러 페이지를 감싸는 틀
├── features/        # 도메인별 화면과 상태
│   └── battle/
│       ├── components/  # 화면(BattleScreen.tsx)과 컴포넌트
│       └── model/       # store.ts, schema.ts(폼 검증), 도메인 전용 훅
├── api/             # instance.ts와 도메인별 api.ts, query.ts, types.ts
├── components/      # 공통 컴포넌트. 데이터는 props로만 받음
│   ├── common/      # 버튼 등 (shadcn/ui 포함)
│   └── layout/      # 하단 탭, 상단 바
├── hooks/           # 공통 훅
├── stores/          # 여러 도메인이 함께 쓰는 상태
├── constants/       # 여러 도메인이 함께 쓰는 상수
├── lib/             # 유틸, 라이브러리 설정 (utils 폴더는 만들지 않음)
├── assets/          # 코드에서 불러오는 이미지. 고정 주소가 필요하면 public
├── mocks/           # 가상 API
└── styles/          # index.css(토큰), global.css(태그 기본 스타일)
```

- 폴더와 파일은 필요할 때 만듭니다. 새 최상위 폴더는 팀과 정한 뒤 추가합니다.
- 한 도메인에서만 쓰는 코드는 `features/{도메인}`에 둡니다. 도메인에 속하지 않는 코드만 공통 폴더에 둡니다.

## 2. Import 규칙

`routes, layouts → features → 공통` 방향으로만 불러옵니다. ESLint가 검사합니다.

- 기능끼리는 서로 불러오지 않습니다.
- `BirthDateInput`처럼 여러 화면에서 함께 쓰는 입력 컴포넌트는 `src/components/common`에 두고, 화면에서는 `~/components`에서 불러옵니다.
- 다른 폴더는 `~/`(= `src/`)로, 같은 기능 안에서는 `./schema`처럼 상대 경로로 불러옵니다.

## 3. 기능 폴더

- 이름은 `f02` 같은 화면 ID가 아니라 `battle` 같은 도메인으로 짓습니다. 새로 만들기 전에 기존 도메인에 속하는 화면인지 확인합니다.
- `components`에는 보이는 것, `model`에는 상태와 로직을 둡니다. `model`에서는 `components`를 불러오지 않습니다.
- 한 컴포넌트에서만 쓰는 간단한 상태는 컴포넌트 안에 둡니다.
- `routes`에서 불러오는 화면은 이름을 `Screen`으로 끝내고, 섹션 컴포넌트를 놓는 순서만 남깁니다.
- 시안에서 덩어리로 구분되거나 로딩, 오류를 따로 처리하는 부분을 섹션으로 나눕니다. 200줄쯤 넘으면 나눌 곳이 있는지 살펴봅니다.

## 4. SSR 규칙

컴포넌트는 서버에서 먼저 실행되고, 브라우저에서 다시 실행됩니다.

- `window`, `document`, `sessionStorage`는 `useEffect`나 이벤트 핸들러에서만 씁니다.
- 현재 시각과 무작위 값은 렌더링 중에 만들지 않습니다. 서버와 브라우저의 화면이 달라집니다.
- 사용자 데이터를 전역 변수에 담지 않습니다. 서버의 전역 변수는 여러 사용자가 공유합니다.
- 스토어도 서버에서 공유되므로 값은 `useEffect`나 이벤트 핸들러에서만 바꿉니다.
- `loader`는 초대 링크, 상품 소개, 홈처럼 링크 미리보기가 필요한 페이지에만 씁니다.

## 5. 상태 관리

| 상태 | 도구 |
| --- | --- |
| 서버에서 온 데이터 | TanStack Query |
| 링크 미리보기용 데이터 | `loader` |
| 새로고침해도 유지할 입력값 | `createSessionStore` (Zustand) |
| 폼 입력과 검증 | React Hook Form + Zod |
| 한 컴포넌트에서만 쓰는 상태 | `useState` |

`createSessionStore`는 저장된 값을 자동으로 불러오지 않습니다. 쓰는 화면의 `useEffect`에서 `store.persist.rehydrate()`를 호출합니다.
