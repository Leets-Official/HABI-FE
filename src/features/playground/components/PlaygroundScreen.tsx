import { useState } from 'react';

import { BirthDateInput, Button } from '~/components';

import { ConfirmSheetDemo } from './ConfirmSheetDemo';
import { SkeletonDemo } from './SkeletonDemo';
import { ToastDemo } from './ToastDemo';

const EXAMPLE = { year: '2000', month: '5', day: '18' };

export function PlaygroundScreen() {
  const [date, setDate] = useState(EXAMPLE);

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
    </main>
  );
}
