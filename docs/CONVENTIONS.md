# Coding Convention

## 1. 네이밍 규칙

| 대상              | 규칙               | 예시                         |
| ----------------- | ------------------ | ---------------------------- |
| 변수, 함수        | `camelCase`        | `birthDate`, `formatDate`    |
| 컴포넌트, 타입    | `PascalCase`       | `BirthInput`, `BattleResult` |
| 상수              | `UPPER_SNAKE_CASE` | `MAX_MEMBER_COUNT`           |
| 파일, 폴더        | `kebab-case`       | `birth-input.tsx`            |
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

## 3. 스타일

- 조건에 따라 바뀌는 클래스는 `cn`으로 합칩니다.
- 모양이 여러 가지인 컴포넌트는 `cva`로 나눕니다.

필요한 shadcn/ui 컴포넌트가 `app/components/ui`에 없을 때만 명령어로 추가합니다. 추가한 파일은 함께 커밋합니다.

```bash
pnpm exec shadcn add dialog
```

### 색상

- 색상 코드를 직접 쓰지 않고 `app/app.css`의 토큰을 씁니다.
- 화면에는 `bg-surface`, `text-muted-foreground` 같은 용도별 색만 씁니다. `violet-700` 같은 기본 색은 용도별 색을 정의할 때 씁니다.
- 피그마의 색 이름과 토큰 이름의 짝은 `app/app.css`의 주석에 있습니다. 피그마의 `text/primary`는 `text-foreground`, `text/brand`는 `text-primary`이므로 헷갈리지 않게 주의합니다.
- 피그마에 없는 Tailwind 기본 색(`blue-500`, `gray-400` 등)은 제거해서 쓸 수 없습니다.
- 한 화면에 포인트 색은 하나만 씁니다.
- 토마토와 바이올렛은 그림에서만 겹쳐 씁니다. 글자와 바탕으로 함께 쓰면 읽기 어렵습니다.

```tsx
// 지양
<p className="text-[#737373]">안내 문구</p>

// 권장
<p className="text-muted-foreground">안내 문구</p>
```

### 글자와 아이콘

- 글자는 `type-title-24`, `type-body-16`처럼 피그마 스타일 이름을 딴 클래스를 씁니다. `type-display-*`는 그림 속 큰 제목에만 씁니다.
- 아이콘은 `lucide-react`를 24 크기(`size-6`)로 씁니다. 글자와 함께 쓸 때 간격은 8(`gap-2`)입니다.
- 뜻이 바로 떠오르지 않는 아이콘에는 글자를 함께 붙입니다.

### 배치

- 여백은 8, 16, 24(`2`, `4`, `6`)만 씁니다. 같은 묶음은 8, 카드 안쪽은 16, 묶음 사이와 화면 양옆은 24입니다.
- 모서리는 8(`rounded-sm`), 16(`rounded-lg`), `rounded-full`만 씁니다. 안쪽 모서리는 바깥쪽보다 작게 합니다.
- 묶음은 선보다 면(`bg-surface`)으로 나눕니다.
- 화면은 너비 390을 기준으로 네 칸, 칸 사이 8(`grid grid-cols-4 gap-2 px-6`)로 만들고 360과 430에서도 확인합니다.

## 4. 접근성

- 누르는 요소는 `div`가 아닌 `button`이나 `Link`로 만듭니다.
- 의미가 있는 이미지에는 `alt`를 적고, 장식용 이미지는 `alt=""`로 둡니다.
- 아이콘만 있는 버튼에는 `aria-label`을 넣습니다.
- 입력창에는 `label`을 연결합니다.
- 누르는 자리는 48(`size-12`) 이상으로 둡니다.
- 글자와 바탕의 명도 대비는 4.5 이상, 24 이상인 큰 글자는 3 이상으로 맞춥니다.
- 오류는 색만으로 알리지 않고 색, 아이콘, 문구를 함께 보여줍니다.

## 5. 주석

코드가 하는 일보다 **그렇게 작성한 이유**를 적습니다.

```ts
// 지양: 코드를 그대로 설명
// staleTime을 1분으로 설정
staleTime: 60 * 1000,

// 권장: 이유를 설명
// SSR 직후 브라우저에서 같은 요청을 바로 반복하지 않게 한다.
staleTime: 60 * 1000,
```

## 6. 로그와 개인정보

- 개발 중 쓴 `console.log`는 커밋 전에 지웁니다.
- 오류를 남겨야 할 때만 `console.error`를 씁니다.
- 생일, 이름, 계정 정보와 API 응답은 로그로 남기지 않습니다.
- 테스트와 가상 데이터에 실제 사람의 정보를 넣지 않습니다.

## 7. 테스트

- 테스트 파일은 대상 파일 옆에 `파일명.test.ts`로 둡니다.
- 내부 구현이 아니라 사용자에게 보이는 동작을 확인합니다.
- 생일 입력 규칙처럼 틀리면 안 되는 로직부터 작성합니다.

## 8. 코드 리뷰 체크리스트

- [ ] 이슈의 작업 내용과 일치하는가
- [ ] 폴더 위치와 import 방향이 맞는가
- [ ] 이름만 보고 역할을 알 수 있는가
- [ ] 로딩, 오류, 빈 화면을 처리했는가
- [ ] 서버에서 실행되면 안 되는 코드가 없는가
- [ ] 개인정보가 주소나 로그에 남지 않는가
- [ ] 화면이 바뀌었다면 스크린샷이 있는가
