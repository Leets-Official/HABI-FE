import { MessageCircle } from 'lucide-react';

import { ContentRow, InfoRow, ListRow, NumberRow, ThreadStep } from '~/components';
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
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">ListRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">다른 화면으로 넘어가는 한 줄입니다.</p>
        <ListRow to="/playground" icon={MessageCircle}>
          문의하기
        </ListRow>
        <ListRow to="/playground">문의하기</ListRow>
      </section>
      <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
        <h2 className="type-title-20">ContentRow</h2>
        <p className="mt-2 mb-6 type-body-14 text-muted-foreground">콘텐츠와 상품을 소개하는 한 줄입니다.</p>
        <div className="flex flex-col gap-6">
          <ContentRow
            to="/playground"
            imageSrc="/favicon.ico"
            title="사주 맞짱"
            description="친구와 생일로 겨루기"
            price="1,000원"
          />
          <ContentRow
            to="/playground"
            imageSrc="/favicon.ico"
            title="사주 맞짱"
            description="친구와 생일로 겨루기"
            hasChevron
          />
        </div>
      </section>
    </>
  );
}
