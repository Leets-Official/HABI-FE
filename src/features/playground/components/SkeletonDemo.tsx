import { Skeleton, SkeletonRow } from '~/components';

export function SkeletonDemo() {
  return (
    <section className="mx-auto mt-6 w-full max-w-[836px] rounded-lg bg-background p-4">
      <h2 className="type-title-20">Skeleton</h2>
      <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
        내용을 받는 동안 같은 자리에 두는 모양입니다. 글은 Line, 그림과 카드는 Box, 얼굴은 Circle을 씁니다. 바탕색보다
        한 단계 진하게 칠합니다.
      </p>
      <div className="flex flex-wrap items-start gap-6">
        <div className="flex w-full max-w-[373px] items-start gap-6">
          <Skeleton />
          <Skeleton variant="box" className="shrink-0" />
          <Skeleton variant="circle" className="shrink-0" />
        </div>
        <SkeletonRow className="max-w-[342px]" />
      </div>
    </section>
  );
}
