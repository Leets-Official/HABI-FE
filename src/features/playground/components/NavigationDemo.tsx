import { useState } from 'react';

import { Header, StoryHeader, StoryNav, TabBar } from '~/components';

const TOTAL_STEPS = 7;

export function NavigationDemo() {
  const [step, setStep] = useState(3);

  return (
    <>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">Header</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">화면 맨 위 줄입니다. 왼쪽 16, 위 16에 둡니다.</p>
        <div className="flex flex-col gap-4">
          <Header onLeave={() => {}} className="rounded-sm bg-surface pb-4" />
          <Header variant="close" onLeave={() => {}} className="rounded-sm bg-surface pb-4" />
          <Header onLeave={() => {}} onMenuOpen={() => {}} className="rounded-sm bg-surface pb-4" />
        </div>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">StoryHeader, StoryNav</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
          읽은 만큼 토마토색 실이 이어집니다. 첫 장에는 이전이 없습니다.
        </p>
        <StoryHeader step={step} totalSteps={TOTAL_STEPS} onClose={() => setStep(1)} />
        <div className="mt-4 flex justify-between">
          {step > 1 && <StoryNav direction="previous" onClick={() => setStep(step - 1)} />}
          {step < TOTAL_STEPS && <StoryNav direction="next" onClick={() => setStep(step + 1)} className="ml-auto" />}
        </div>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">TabBar</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">홈, 심층풀이, MY에만 두는 하단 메뉴입니다.</p>
        <div className="flex flex-col gap-6">
          <TabBar active="home" />
          <TabBar active="premium" />
          <TabBar active="my" />
        </div>
      </section>
    </>
  );
}
