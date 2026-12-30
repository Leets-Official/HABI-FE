---
paths:
  - "src/**/*.tsx"
  - "src/styles/**"
---

# Styling

## 1. 스타일

- 조건에 따라 바뀌는 클래스는 `cn`으로 합칩니다.
- 모양이 여러 가지인 컴포넌트는 `VARIANT_CLASS` 같은 `Record` 상수로 클래스를 나눕니다. `variant`와 `size`처럼 기준이 둘 이상이면 `cva`로 합칩니다.

필요한 shadcn/ui 컴포넌트가 `src/components/common`에 없을 때만 명령어로 추가합니다. 추가한 파일은 함께 커밋합니다. shadcn 원본의 코드 스타일은 고치지 않고 아래만 맞춥니다.

```bash
pnpm exec shadcn add dialog
git add src/components/common/dialog.tsx
git mv src/components/common/dialog.tsx src/components/common/Dialog.tsx
```

1. 파일 이름을 `PascalCase`로 바꿉니다. macOS는 대소문자를 구분하지 않아 그냥 바꾸면 git에 반영되지 않으므로 `git mv`를 씁니다.
2. `~/components/common/button` 같은 import를 `./Button`으로 고칩니다. 그대로 두면 macOS에서는 되고 CI에서는 실패합니다.
3. 파일 맨 위에 shadcn 원본이라고 주석을 적습니다. (`Carousel.tsx` 참고)
4. `src/components/index.ts`에 등록합니다.

`Button.tsx`는 디자인에 맞춰 고친 파일입니다. 명령어가 덮어쓸지 물으면 거절합니다.

### 색상

- 색상 코드를 직접 쓰지 않고 `src/styles/index.css`의 토큰을 씁니다.
- 화면에는 `bg-surface`, `text-muted-foreground` 같은 용도별 색만 씁니다. `violet-700` 같은 기본 색은 용도별 색을 정의할 때 씁니다.
- 피그마의 색 이름과 토큰 이름의 짝은 `src/styles/index.css`의 주석에 있습니다. 피그마의 `text/primary`는 `text-foreground`, `text/brand`는 `text-primary`이므로 헷갈리지 않게 주의합니다.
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

### 버튼

| 쓰는 곳           | 코드                                                   |
| ----------------- | ------------------------------------------------------ |
| 주 버튼 (56)      | `<Button size="lg" className="w-full">`                |
| 주 버튼 아래 (56) | `<Button variant="secondary" size="lg" className="w-full">` |
| 카드, 모달 안 (48) | `<Button variant="secondary">`                         |
| 강조하지 않는 버튼 (48) | `<Button variant="neutral">` |
| 배경 없는 버튼 (48) | `<Button variant="ghost">` |
| 아이콘 버튼 (48)  | `<IconButton icon="close" aria-label="닫기">` |
| 카카오 로그인 (56) | `<KakaoButton className="w-full" isLoading={isPending}>` |
| 주 버튼 아래 글자 버튼 (48) | `<TextButton className="w-full" isLoading={isPending}>` |

- 주 버튼은 한 화면에 하나만 두고 너비를 꽉 채웁니다.
- 요청을 보내는 동안에는 `isLoading`을 넣습니다. 다시 눌리지 않고 버튼 안에서만 로딩이 돕니다.
- 누를 수 없는 버튼은 `disabled`로 두고, 이유를 문구로 알립니다.
- `KakaoButton`은 카카오 공식 규격을 따르므로 색과 모서리(12)를 바꾸지 않습니다.

## 2. 접근성

- 누르는 요소는 `div`가 아닌 `button`이나 `Link`로 만듭니다.
- 의미가 있는 이미지에는 `alt`를 적고, 장식용 이미지는 `alt=""`로 둡니다.
- 아이콘만 있는 버튼에는 `aria-label`을 넣습니다.
- 입력창에는 `label`을 연결합니다.
- 누르는 자리는 48(`size-12`) 이상으로 둡니다.
- 글자와 바탕의 명도 대비는 4.5 이상, 24 이상인 큰 글자는 3 이상으로 맞춥니다.
- 오류는 색만으로 알리지 않고 색, 아이콘, 문구를 함께 보여줍니다.
