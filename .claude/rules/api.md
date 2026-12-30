---
paths:
  - "src/**"
---

# API Guide

> **초안입니다.** API 명세서가 나오기 전에는 주소와 응답을 추측해 연결하지 않고 가상 API로 개발합니다. 아래 주소는 예시입니다.

## 1. 코드 위치

| 코드 | 위치 |
| --- | --- |
| 공통 요청 설정 (axios) | `src/api/instance.ts` |
| 요청 함수 | `src/api/도메인/api.ts` |
| `queryKey`, Query 훅 | `src/api/도메인/query.ts` |
| 요청값, 응답값 타입 | `src/api/도메인/types.ts` |
| 가상 API | `src/mocks/handlers.ts` |

- 의존 방향은 `features → query.ts → api.ts → types.ts`입니다. `api.ts`는 `query.ts`와 `routes`의 `loader`에서만 부릅니다.
- API 도메인끼리는 서로 import하지 않습니다. 여러 도메인을 함께 갱신해야 하면 `features`에서 합칩니다.
- 도메인 이름은 `features`와 맞추고, 폴더는 첫 API를 연결할 때 만듭니다.

## 2. 작성 방법

```ts
// src/api/example/api.ts
export async function getExample() {
  const { data } = await api.get<ExampleResponse>('/example');
  return data;
}

// src/api/example/query.ts
export const exampleKeys = {
  all: ['example'] as const,
};

export function useExample() {
  return useQuery({ queryKey: exampleKeys.all, queryFn: getExample });
}
```

- 성공 응답은 `data` 같은 공통 필드로 감싸지 않고 데이터를 바로 받습니다. 타입과 가상 API도 같은 형식으로 만듭니다.
- `queryKey`는 `['battle', id]`처럼 도메인 이름으로 시작합니다.
- 저장, 수정, 삭제는 `useMutation`을 쓰고, 성공하면 `invalidateQueries`로 갱신합니다.
- 캐시 시간과 재시도 횟수는 `src/lib/query-client.ts`의 기본값을 따릅니다.
- instance에 사용자별 쿠키나 토큰을 저장하지 않습니다. 서버에서는 여러 사용자가 같은 instance를 씁니다.

## 3. 가상 API

브라우저와 서버의 `loader` 요청에 모두 적용됩니다. 등록하지 않은 요청은 실제 서버로 가고, 실제 API를 연결하면 해당 가상 API를 지웁니다.

```ts
http.get(`${import.meta.env.VITE_API_BASE_URL}/example`, () => HttpResponse.json({ message: '가상 응답' })),
```

## 4. 개인정보

- 생일이 담긴 요청은 `loader`를 거치지 않고 브라우저에서 API로 바로 보냅니다.
- 생일, 닉네임, 계정 정보는 주소에 넣지 않습니다.
- 요청값과 응답값을 로그로 남기지 않습니다.
- 가상 데이터에 실제 사람의 정보를 넣지 않습니다.

## 5. 명세서가 나오면 할 일

- [ ] 로그인 방식과 오류 응답 형식을 BE와 확정
- [ ] instance에 쿠키 설정(`withCredentials`)과 공통 오류 처리 추가
- [ ] 가상 API를 실제 API로 하나씩 교체
