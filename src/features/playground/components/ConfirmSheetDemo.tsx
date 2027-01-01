import { useState } from 'react';

import { Button, ConfirmSheet } from '~/components';

export function ConfirmSheetDemo() {
  const [confirmCount, setConfirmCount] = useState(0);

  return (
    <section className="mx-auto mt-6 w-full max-w-[468px] rounded-lg bg-background p-4">
      <h2 className="type-title-20">ConfirmSheet</h2>
      <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
        되돌리기 어려운 일을 하기 전에 한 번 더 묻는 창입니다.
      </p>
      <ConfirmSheet
        trigger={<Button variant="secondary">도전장을 삭제할까요?</Button>}
        title="도전장을 삭제할까요?"
        description={
          <>
            링크가 닫히고 내 목록에서도 사라져요.
            <br />
            친구가 보관한 결과는 남아요.
          </>
        }
        cancelLabel="그대로 두기"
        confirmLabel="삭제하기"
        onConfirm={() => setConfirmCount((previous) => previous + 1)}
      />
      <p role="status" className="mt-2 type-body-14 text-muted-foreground">
        확인 횟수: {confirmCount}
      </p>
    </section>
  );
}
