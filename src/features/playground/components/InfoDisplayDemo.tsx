import { Badge, BarRow, Bubble, MessageRow, ProgressBar } from '~/components';

export function InfoDisplayDemo() {
  return (
    <>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">Badge</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">지금 상태를 두세 단어로 알려 줍니다.</p>
        <Badge>투톱 체제</Badge>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">Bubble</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
          대화 한 마디입니다. 내 말은 오른쪽, 상대의 말은 왼쪽에 둡니다.
        </p>
        <div className="flex gap-6">
          <Bubble>돈은 좀 모았어?</Bubble>
          <Bubble variant="sent">돈은 좀 모았어?</Bubble>
        </div>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">MessageRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
          받은 말은 왼쪽, 보낸 말은 오른쪽입니다. 안에 Bubble을 씁니다.
        </p>
        <div className="flex flex-col gap-2">
          <MessageRow>ㅋㅋㅋㅋㅋ 콜</MessageRow>
          <MessageRow variant="sent">야 주말에 뭐 해? 나와</MessageRow>
        </div>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">ProgressBar</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">점수를 실의 길이로 보여 줍니다.</p>
        <div className="flex flex-col gap-6">
          <ProgressBar value={10} aria-label="예시 점수" />
          <ProgressBar value={50} aria-label="예시 점수" />
          <ProgressBar value={100} aria-label="예시 점수" />
        </div>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">BarRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">이름, 실, 숫자로 된 점수 한 줄입니다.</p>
        <BarRow label="갈등 조율" value={72} />
      </section>
    </>
  );
}
