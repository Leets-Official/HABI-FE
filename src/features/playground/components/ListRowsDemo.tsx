import { InfoRow, NumberRow, ThreadStep } from '~/components';

export function ListRowsDemo() {
  return (
    <>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">ThreadStep</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
          실에 매듭으로 매단 한 줄입니다. 지금 읽을 곳은 굵은 글씨입니다.
        </p>
        <div className="flex flex-col gap-4">
          <ThreadStep state="done">올해의 나와 분야별 운세</ThreadStep>
          <ThreadStep state="current">올해의 나와 분야별 운세</ThreadStep>
          <ThreadStep>올해의 나와 분야별 운세</ThreadStep>
        </div>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">InfoRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">이름과 값을 나란히 보여 주는 한 줄입니다.</p>
        <InfoRow label="닉네임" value="하늘" />
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">NumberRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">번호를 붙인 한 줄입니다. 약속 목록에 씁니다.</p>
        <NumberRow number={1}>회의는 한 시간 안에 끝내기</NumberRow>
      </section>
    </>
  );
}
