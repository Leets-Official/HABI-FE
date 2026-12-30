---
paths:
  - "src/routes.ts"
  - "src/routes/**"
  - "src/layouts/**"
---

# Routing

## 1. 페이지 추가

1. `src/routes`의 그룹 폴더에 페이지 파일을 만듭니다.
2. `src/routes.ts`에 주소를 등록합니다. 파일을 만들기만 해서는 주소가 생기지 않습니다.

| 위치 | 페이지 |
| --- | --- |
| `routes/(auth)` | 로그인, 가입처럼 로그인하기 전에 쓰는 페이지 |
| `routes/(main)` | 하단 탭 등 기본 틀을 쓰는 서비스 페이지 |
| `routes` 바로 아래 | 두 그룹에 속하지 않는 페이지 (예: 초대 링크) |

- 괄호 폴더는 파일을 묶어 보기 위한 이름입니다. 주소와 레이아웃은 `routes.ts`에서만 정합니다.
- 파일 이름은 주소를 따릅니다. 한 주소 아래에 페이지가 여럿이면 `my/index.tsx`, `my/settings.tsx`처럼 폴더로 묶습니다.
- 로그인이 필요한지는 폴더가 아니라 `routes.ts`의 `layout()`으로 나눕니다.
- 페이지 파일에는 `loader`, `meta`와 화면 연결만 두고, 화면은 `features`의 도메인 폴더에서 불러옵니다.

아래는 페이지가 늘었을 때의 예시입니다. 레이아웃은 필요한 시점에 만듭니다.

```ts
import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
  // 로그인 상태나 기본 틀과 관계없는 페이지
  route('invite/:code', 'routes/invite.tsx'),

  // (auth)
  route('login', 'routes/(auth)/login.tsx'),

  // (main)
  layout('layouts/tab-layout.tsx', [
    // 누구나 볼 수 있는 페이지
    index('routes/(main)/home.tsx'),

    // 로그인해야 볼 수 있는 페이지
    layout('layouts/protected-layout.tsx', [
      route('my', 'routes/(main)/my/index.tsx'),
      route('my/settings', 'routes/(main)/my/settings.tsx'),
    ]),
  ]),
] satisfies RouteConfig;
```

생일, 닉네임, 계정 정보는 주소에 넣지 않습니다.

## 2. 로그인 여부에 따라 달라지는 화면

| 상황                       | 방법                                                   |
| -------------------------- | ------------------------------------------------------ |
| 일부만 다름 (예: 홈)       | 화면 하나에서 달라지는 부분만 바꾼다                   |
| 배치가 완전히 다름         | `Guest○○`, `Member○○` 컴포넌트로 나누고 페이지에서 고른다 |
| 로그인해야만 볼 수 있음    | `routes.ts`에서 `layout()`으로 묶고 로그인을 확인한다  |

- 주소가 같으면 페이지도 하나만 만듭니다. 그룹을 나눠도 같은 주소를 두 번 등록할 수 없습니다.
- 화면을 나눠도 Query 훅은 함께 씁니다.
- 홈은 로그인하지 않은 화면을 먼저 보여주고, 계정 정보를 받으면 알림과 버튼 글자처럼 달라지는 부분만 바꿉니다.
- 버튼 하나만 로그인이 필요하면 화면은 그대로 열고, 버튼을 누를 때 로그인을 안내합니다.
- 초대 링크처럼 미리보기가 필요한 페이지는 로그인 확인으로 묶지 않습니다. 미리보기를 만드는 서버는 로그인할 수 없습니다.

`layout()`으로 묶어도 주소는 바뀌지 않습니다.

로그인 확인은 화면 안내용입니다. 개인 데이터는 API에서 권한을 확인해 막아야 합니다. 확인 방법은 로그인 방식이 정해진 뒤 추가합니다.

## 3. 레이아웃 추가

하단 탭처럼 여러 페이지에 반복되는 틀은 `src/layouts`에 만들고 `routes.ts`에서 `layout()`으로 묶습니다. 하단 탭 같은 부품은 `components/layout`에 둡니다. `layouts`에는 `<Outlet />`이 있는 React Router 레이아웃만 둡니다.

```tsx
// layouts/tab-layout.tsx
import { Outlet } from 'react-router';

import { BottomNav } from '~/components';

export default function TabLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  );
}
```
