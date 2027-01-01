import { KeypadDemo } from './KeypadDemo';

export function KeypadScreen() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 px-6">
      <h1 className="type-title-20">숫자 키패드</h1>
      <KeypadDemo />
    </main>
  );
}
