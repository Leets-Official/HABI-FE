---
name: gen-test
description: 대상 파일을 분석해 프로젝트 규칙에 맞는 Vitest 테스트를 작성하고 실행한다. 특정 파일의 테스트를 만들어 달라고 할 때 쓴다.
argument-hint: '[대상 파일]'
---

대상: $ARGUMENTS

1. `.claude/rules/conventions.md`와 대상 파일, 호출부, 가까운 기존 테스트, `test/setup.ts`를 읽습니다.
2. 사용자에게 보이는 동작과 틀리면 안 되는 경계값을 고릅니다. `conventions.md`의 작성 대상이 아니면 만들지 않고 이유를 알립니다.
3. 컴포넌트는 `userEvent`로 조작하고 `getByRole`, `getByLabelText`, `getByText` 순으로 찾습니다. API는 MSW로 응답을 만들고, 순수 함수는 입력과 출력만 확인합니다.
4. `it` 하나에 동작 하나를 담습니다. 클래스 이름이나 내부 상태는 확인하지 않고, 실제 사람의 정보를 쓰지 않습니다.
5. `pnpm test {테스트 파일}`을 실행합니다. 실패하면 테스트와 코드 중 어디가 틀렸는지 확인합니다. 코드 버그라면 테스트를 맞추지 않고 알립니다.
6. `.only`, `.skip`, `todo`를 남기지 않고 `pnpm test`, `pnpm lint`, `pnpm typecheck`를 실행합니다.
