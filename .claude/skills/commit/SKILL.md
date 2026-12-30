---
name: commit
description: 변경을 분석해 커밋을 나누고 commitlint 규칙에 맞는 한글 메시지를 제안한다. 커밋해 달라거나 커밋 메시지를 물을 때 쓴다.
argument-hint: '[추가 요청(선택)]'
---

사용자가 커밋 실행을 직접 요청했을 때만 `git add`와 `git commit`을 실행하고, 아니면 제안만 합니다.

1. `git status --short`, `git diff`, `git diff --staged`로 새 파일까지 확인합니다.
2. `.claude/rules/git-workflow.md`와 `commitlint.config.js`를 읽습니다.
3. `main`이나 `develop`이면 커밋할 수 없다고 알리고 이슈 브랜치로 옮기도록 안내합니다.
4. 비밀 값, 서버 주소, 내부 일정, 개인정보가 있으면 멈추고 알립니다.
5. 따로 되돌릴 수 있는 변경은 나누고, 각 파일을 커밋 하나에 배정합니다. 관련 없는 변경은 넣지 않고 알립니다.
6. **AI 리뷰**: `.claude/rules/git-workflow.md`의 "AI 리뷰"를 따릅니다. 고친 파일은 알맞은 커밋에 넣습니다.
7. 커밋별 파일, `타입: 변경 내용` 메시지, 실행할 명령어, 리뷰 결과를 보여줍니다. 이슈 번호와 AI 출처(`Co-Authored-By` 등)는 넣지 않습니다.

커밋 훅이 실패하면 건너뛰지 않고 원인을 고칩니다.
