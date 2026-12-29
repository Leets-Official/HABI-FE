# API Guide

> **초안입니다.** API 명세서가 나오면 내용을 확정하고 실제 API를 연결합니다. 아래 주소와 응답은 모두 예시입니다.

## 1. 기본 원칙

- 주소, 요청값, 응답값은 노션의 API 명세서를 기준으로 합니다.
- 명세서가 나오기 전에는 가상 API로 화면을 개발합니다.
- 요청은 `axios`로 보내고, 공통 설정은 `src/app/api/instance.ts` 한 곳에서 관리합니다.
- 컴포넌트에서는 `axios`나 `fetch`를 직접 쓰지 않고 도메인별 Query 훅을 씁니다.

### 응답 형식

성공 응답은 `data` 같은 공통 필드로 감싸지 않고 데이터를 바로 줍니다.

```json
{ "nickname": "HABI" }
```

- 응답 스키마와 가상 API도 같은 형식으로 만듭니다.
- 오류 응답 형식은 아직 정하지 않았습니다.

## 2. 환경 변수

`.env.example`을 복사해 `.env`를 만듭니다.

```bash
cp .env.example .env
```

| 이름                | 용도                              |
| ------------------- | --------------------------------- |
| `VITE_API_BASE_URL` | API 서버 주소                     |
| `VITE_API_MOCK`     | `true`면 개발 서버에서 가상 API 사용 |

> `VITE_`로 시작하는 값은 브라우저에 공개됩니다. 비밀 값을 넣지 않습니다.

## 3. 코드 위치

| 코드                 | 위치                            |
| -------------------- | ------------------------------- |
| 가상 API             | `src/app/mocks/handlers.ts`         |
| 응답 스키마와 타입   | `src/app/features/도메인/schema.ts` |
| 요청 함수, Query 훅  | `src/app/features/도메인/api.ts`    |
| 공통 요청 설정       | `src/app/api/instance.ts` (추가 예정) |

`api` 폴더에는 서버 주소, 쿠키, 오류 처리처럼 모든 요청에 공통인 설정만 둡니다. 도메인별 요청은 `features/도메인/api.ts`에 둡니다.

## 4. 가상 API

`src/app/mocks/handlers.ts`에 추가합니다. 브라우저와 서버의 `loader` 요청에 모두 적용됩니다.

```ts
import { http, HttpResponse, type RequestHandler } from "msw";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const handlers: RequestHandler[] = [
  http.get(`${BASE_URL}/example`, () =>
    HttpResponse.json({ message: "가상 응답" }),
  ),
];
```

오류 화면을 확인할 때는 상태 코드를 바꿉니다.

```ts
http.get(`${BASE_URL}/example`, () =>
  HttpResponse.json(
    { code: "NOT_FOUND", message: "찾을 수 없어요" },
    { status: 404 },
  ),
);
```

- 등록하지 않은 요청은 실제 API 서버로 보냅니다.
- 실제 API를 연결하면 해당 가상 API를 지웁니다.

## 5. 데이터 조회

공통 설정은 instance에 한 번만 적습니다.

```ts
// src/app/api/instance.ts
import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
```

- 쿠키를 함께 보내는 `withCredentials`와 공통 오류 처리는 로그인 방식과 오류 형식이 정해진 뒤 추가합니다.
- instance에 사용자별 쿠키나 토큰을 저장하지 않습니다. 서버에서는 여러 사용자가 같은 instance를 씁니다.

도메인의 `api.ts`에 요청 함수와 Query 훅을 만듭니다. 응답은 Zod로 검증합니다.

```ts
import { useQuery } from "@tanstack/react-query";

import { api } from "~/api/instance";

import { exampleSchema } from "./schema";

async function getExample() {
  const { data } = await api.get("/example");
  return exampleSchema.parse(data);
}

export function useExample() {
  return useQuery({ queryKey: ["example"], queryFn: getExample });
}
```

| 항목              | 규칙                                                    |
| ----------------- | ------------------------------------------------------- |
| `queryKey`        | `["battle", id]`처럼 도메인 이름으로 시작               |
| 저장, 수정, 삭제  | `useMutation` 사용, 성공하면 `invalidateQueries`로 갱신 |
| 다시 요청하는 기준 | 1분이 지난 뒤 (`src/app/lib/query-client.ts`)               |
| 실패했을 때       | 한 번 더 시도 (`src/app/lib/query-client.ts`)               |

## 6. 개인정보 규칙

- 생일이 담긴 요청은 `loader`를 거치지 않고 브라우저에서 API로 바로 보냅니다.
- 생일, 닉네임, 계정 정보는 주소에 넣지 않습니다.
- 요청값과 응답값을 `console.log`로 남기지 않습니다.
- 가상 데이터에 실제 사람의 생일이나 이름을 넣지 않습니다.

## 7. 명세서가 나오면 할 일

- [ ] 로그인 방식과 오류 응답 형식을 BE와 확정
- [ ] `axios`를 설치하고 `src/app/api/instance.ts` 추가. 첫 API를 연결할 때 진행
- [ ] instance에 쿠키 설정과 공통 오류 처리 추가
- [ ] 가상 API를 실제 API로 하나씩 교체
- [ ] 이 문서의 예시를 실제 내용으로 수정
