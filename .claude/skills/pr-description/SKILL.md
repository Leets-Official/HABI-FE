---
name: pr-description
description: 현재 브랜치의 변경 사항으로 .github PR 템플릿에 맞는 PR 제목과 본문 초안을 작성한다. PR을 직접 만들지는 않는다.
disable-model-invocation: true
argument-hint: '[base 브랜치(선택)]'
---

현재 브랜치의 PR 제목과 본문 **초안**을 작성합니다. 커밋, push, PR 생성은 하지 않습니다. 인자: $ARGUMENTS

1. **브랜치 확인**: `git branch --show-current`. 규칙은 `타입/이슈번호-작업내용`입니다. 형식이 다르면 사용자에게 알리고, 이슈 번호를 알 수 없으면 묻습니다.
   - base는 인자가 있으면 그 브랜치, 없으면 `develop`입니다. `hotfix/*`와 `develop`의 base는 `main`입니다.
2. **변경 수집**: `git fetch origin {base}` 후 `git log origin/{base}..HEAD --oneline`, `git diff origin/{base}...HEAD --stat`을 보고 필요한 파일의 diff를 읽습니다.
   - base 브랜치가 없으면 사용자에게 묻습니다.
   - `git status --short`에 커밋하지 않은 변경이 있으면 초안에 넣지 않고 마지막에 알립니다.
3. **AI 리뷰**: `.claude/rules/git-workflow.md`의 "AI 리뷰"를 따릅니다. 고친 내용이 있으면 초안을 쓰기 전에 멈추고, 먼저 커밋하도록 안내합니다.
4. **템플릿 읽기**: `.github/pull_request_template.md`의 섹션 순서를 그대로 따릅니다.
5. **작성**
   - 제목: 커밋 메시지와 같은 `타입: 변경 내용` 형식. 타입은 커밋 중 대표값을 쓰고, 이슈 번호는 넣지 않습니다.
   - 작업 내용: 파일 목록이 아니라 "무엇을 왜" 중심으로 3~6줄. 추가하거나 뺀 라이브러리가 있으면(`git diff origin/{base}...HEAD -- package.json`) 이유와 함께 적습니다.
   - 관련 이슈: `- Closes #이슈번호`
   - 스크린샷: 화면이 바뀌었으면 `[이미지 첨부: …]` 자리를 남기고, 아니면 `화면 변경 없음`으로 적습니다.
   - 체크리스트: 해당 없는 항목은 지우고, diff로 직접 확인한 항목만 체크합니다.
   - 템플릿의 HTML 주석(`<!-- -->`)은 지웁니다.
   - 공개 저장소이므로 비밀 값, 서버 주소, 내부 일정, 개인정보를 적지 않습니다. `Generated with Claude Code` 같은 AI 출처도 넣지 않습니다.
6. **검증**: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`를 실행합니다. 실패해도 고치지 않고 원인을 알립니다. 결과는 본문이 아니라 출력 마지막에 적습니다.
7. **출력**: 제목과 본문을 각각 코드 블록으로 보여줘서 바로 복사할 수 있게 합니다. 본문에 코드 블록이 있으면 바깥 블록은 백틱 4개로 감쌉니다. 마지막에 base 브랜치, 리뷰 결과, 검증 결과, 남은 확인 사항(스크린샷, Reviewer 지정, 커밋하지 않은 변경)을 짧게 알립니다.
