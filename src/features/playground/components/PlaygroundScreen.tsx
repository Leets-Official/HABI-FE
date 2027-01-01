import { useId, useState } from 'react';

import { BirthDateInput, Button, CheckRow, DisclosureRow } from '~/components';

import { SelectButtonDemo } from './SelectButtonDemo';

import { ConfirmSheetDemo } from './ConfirmSheetDemo';
import { SkeletonDemo } from './SkeletonDemo';
import { ToastDemo } from './ToastDemo';

const EXAMPLE = { year: '2000', month: '5', day: '18' };

export function PlaygroundScreen() {
  const [date, setDate] = useState(EXAMPLE);
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = useId();

  return (
    <main className="flex min-h-dvh flex-col bg-surface px-6 py-6">
      <section className="mx-auto w-full max-w-[468px] rounded-lg bg-background p-6">
        <h1 className="type-title-20">BirthDateInput</h1>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
          태어난 날을 크게 보여 주는 세 줄입니다. 숫자를 누르면 키패드로 고칩니다.
        </p>
        <BirthDateInput value={date} onChange={setDate} />
      </section>
      <div className="mx-auto mt-4 flex w-full max-w-[468px] gap-2">
        <Button variant="secondary" onClick={() => setDate(EXAMPLE)}>
          예시로 복원
        </Button>
        <Button variant="outline" onClick={() => setDate({ year: '', month: '', day: '' })}>
          모두 지우기
        </Button>
      </div>
      <ConfirmSheetDemo />
      <SkeletonDemo />
      <ToastDemo />
      <SelectButtonDemo />
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">DisclosureRow</h2>
        <DisclosureRow
          className="mt-2"
          isExpanded={isExpanded}
          aria-controls={detailsId}
          onClick={() => setIsExpanded((previous) => !previous)}
        >
          태어난 시간, MBTI 추가
        </DisclosureRow>
        <p id={detailsId} hidden={!isExpanded} className="mt-2 type-body-14 text-muted-foreground">
          선택 정보를 접고 펴는 줄입니다.
        </p>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">CheckRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
          동의와 할 일을 확인하는 줄입니다. 처음에는 선택하지 않습니다.
        </p>
        <CheckRow>모두 동의해요</CheckRow>
      </section>
    </main>
  );
}
