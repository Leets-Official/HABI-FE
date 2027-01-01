---
paths:
  - "src/**"
---

# Coding Convention

## 1. 네이밍 규칙

| 대상              | 규칙               | 예시                         |
| ----------------- | ------------------ | ---------------------------- |
| 변수, 함수        | `camelCase`        | `birthDate`, `formatDate`    |
| 컴포넌트, 타입    | `PascalCase`       | `BirthInput`, `BattleResult` |
| 상수              | `UPPER_SNAKE_CASE` | `MAX_MEMBER_COUNT`           |
| 컴포넌트 파일     | `PascalCase`       | `BirthInput.tsx`             |
| 페이지, 레이아웃 파일 | `kebab-case`   | `home.tsx`, `tab-layout.tsx` |
| 그 외 파일, 폴더  | `kebab-case`       | `session-store.ts`           |
| 훅                | `use`로 시작       | `useBirthForm`               |
| 이벤트 핸들러     | `handle`로 시작    | `handleSubmit`               |
| 참, 거짓을 담는 값 | `is`, `has`로 시작 | `isLoading`, `hasError`      |

이름만 보고 내용을 알 수 있게 짓습니다.

```ts
// 지양
const data = [];

// 권장
const teamMembers = [];
```

## 2. 컴포넌트

- `function` 선언으로 작성합니다.
- 컴포넌트 안에 다른 컴포넌트를 정의하지 않습니다.
- 다른 상태로 계산할 수 있는 값은 상태로 만들지 않습니다.

```tsx
// 지양
const [isFull, setIsFull] = useState(false);
useEffect(() => setIsFull(members.length >= MAX_MEMBER_COUNT), [members]);

// 권장
const isFull = members.length >= MAX_MEMBER_COUNT;
```

조건이 겹치면 먼저 반환해서 중첩을 줄입니다.

```tsx
if (isPending) return <Loading />;
if (isError) return <ErrorMessage />;

return <ResultCard result={data} />;
```

### 작성 방식

```tsx
export type NoticeVariant = 'info' | 'error';

const VARIANT_CLASS: Record<NoticeVariant, string> = {
  info: 'bg-surface text-foreground',
  error: 'bg-destructive-soft text-destructive',
};

interface NoticeProps extends ComponentProps<'div'> {
  variant?: NoticeVariant;
}

export function Notice({ variant = 'info', className, ...props }: NoticeProps) {
  return <div className={cn('rounded-lg p-4', VARIANT_CLASS[variant], className)} {...props} />;
}
```

- 한 파일에는 공개 컴포넌트 하나를 두고, 파일 이름은 컴포넌트 이름과 같게 합니다. 그 안에서만 쓰는 작은 컴포넌트는 같은 파일에 `export` 없이 둡니다.
- 컴포넌트는 선언과 함께 `export`합니다. `default export`는 `routes`의 페이지나 `layouts`의 레이아웃처럼 React Router가 요구할 때만 씁니다.
- Props는 `{컴포넌트}Props` 이름의 `interface`로 선언하고, 유니언은 `type`으로 선언합니다. 기본값은 매개변수에서 정합니다.
- 네이티브 요소를 감싸면 `ComponentProps<"button">` 등을 확장하고 나머지 props를 `{...props}`로 넘깁니다.
- 피그마의 변형은 `variant`, `size` prop으로 표현합니다.
- 이벤트 prop은 `on`으로 시작합니다. (`onSelect`)
- 바깥에서 넘기는 `className`은 너비, 바깥 여백, 정렬에만 씁니다. 색을 바꿔야 하면 `variant`나 상태 prop을 추가합니다.
- 공통 컴포넌트는 화면 틀을 이루면 `src/components/layout`, 그 외에는 `src/components/common`에 둡니다.
- 공통 컴포넌트는 `src/components/index.ts`에 등록하고 밖에서는 `~/components`로 불러옵니다. `components` 안에서는 순환 참조가 생기지 않도록 `./Button`, `../common/Button`처럼 파일에서 바로 불러옵니다.

## 3. 주석

코드가 하는 일보다 **그렇게 작성한 이유**를 적습니다.

```ts
// 지양: 코드를 그대로 설명
// staleTime을 1분으로 설정
staleTime: 60 * 1000,

// 권장: 이유를 설명
// SSR 직후 브라우저에서 같은 요청을 바로 반복하지 않게 한다.
staleTime: 60 * 1000,
```

## 4. 로그와 개인정보

- 개발 중 쓴 `console.log`는 커밋 전에 지웁니다.
- 오류를 남겨야 할 때만 `console.error`를 씁니다.
- 생일, 이름, 계정 정보와 API 응답은 로그로 남기지 않습니다.
- 테스트와 가상 데이터에 실제 사람의 정보를 넣지 않습니다.

## 5. 테스트

- 테스트 파일은 대상 파일 옆에 두고, 대상 파일 이름을 대소문자까지 그대로 따릅니다. `session-store.ts`는 `session-store.test.ts`, `BirthInput.tsx`는 `BirthInput.test.tsx`입니다.
- 내부 구현이 아니라 사용자에게 보이는 동작을 확인합니다.

모든 코드에 테스트를 만들지 않습니다. 화면만 봐서는 틀린 것을 알기 어려운 로직에만 작성합니다.

| 작성 | 작성하지 않음 |
| --- | --- |
| `lib`의 유틸, 계산과 변환 함수 | 버튼, 카드처럼 보여주기만 하는 컴포넌트 |
| 날짜, 윤달 같은 입력 검증과 폼 스키마 | 페이지, 레이아웃, 섹션 배치 |
| 저장과 복원, 분기가 많은 상태와 훅 | props 전달, 클릭하면 함수가 불리는지만 확인하는 것 |
| 다시 생기면 안 되는 버그 | 라이브러리나 브라우저의 기본 동작 |

- 컴포넌트 안의 로직이 복잡하면 함수로 빼서 그 함수를 테스트합니다. 화면과 떼어 낼 수 없는 입력 처리만 컴포넌트로 테스트합니다.
- 핵심 동작과 경계값만 고릅니다. 같은 규칙을 입력만 바꿔 여러 번 확인하지 않습니다.
- 작성 대상이 아니면 테스트 없이 마치고, 화면에서 확인합니다.

## 6. 코드 리뷰 체크리스트

- [ ] 이슈의 작업 내용과 일치하는가
- [ ] 폴더 위치와 import 방향이 맞는가
- [ ] 이름만 보고 역할을 알 수 있는가
- [ ] 로딩, 오류, 빈 화면을 처리했는가
- [ ] 서버에서 실행되면 안 되는 코드가 없는가
- [ ] 개인정보가 주소나 로그에 남지 않는가
- [ ] 화면이 바뀌었다면 스크린샷이 있는가
