import { Button } from "~/components/ui/button";

export function meta() {
  return [
    { title: "합이" },
    { name: "description", content: "합이(HABI) 프론트엔드" },
  ];
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">합이</h1>
      <Button>시작하기</Button>
    </main>
  );
}
