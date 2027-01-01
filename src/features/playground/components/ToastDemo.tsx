import { Button, Toast } from '~/components';
import { useToast } from '~/hooks/use-toast';

export function ToastDemo() {
  const { message, showToast } = useToast();

  return (
    <section className="mx-auto mt-6 flex w-full max-w-[468px] flex-1 flex-col">
      <h2 className="type-title-20">Toast</h2>
      <p className="mt-2 mb-6 type-body-14 text-muted-foreground">
        잠깐 나타났다 사라지는 알림입니다. 화면 아래 버튼 위에 놓습니다.
      </p>
      <div className="mt-auto flex min-h-32 flex-col justify-end gap-2">
        <Toast message={message} />
        <Button
          size="lg"
          className="w-full"
          onClick={() => showToast('저장 요청을 보냈어요. 사진 앱에서 확인해 주세요.')}
        >
          토스트 띄우기
        </Button>
      </div>
    </section>
  );
}
