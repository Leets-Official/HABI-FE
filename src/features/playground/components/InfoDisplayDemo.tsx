import { Badge } from '~/components';

export function InfoDisplayDemo() {
  return (
    <section className="mx-auto mt-6 max-w-[468px] rounded-lg bg-background p-4">
      <h2 className="type-title-20">Badge</h2>
      <p className="mt-2 mb-6 type-body-14 text-muted-foreground">지금 상태를 두세 단어로 알려 줍니다.</p>
      <Badge>투톱 체제</Badge>
    </section>
  );
}
