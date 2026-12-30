# AI로 작업하기

Claude Code와 Codex가 같은 규칙을 보도록 원본을 하나만 둡니다.

```text
CLAUDE.md (= AGENTS.md)   항상 지킬 것, 작업별로 읽을 규칙 안내
.claude/
├─ rules/                 상세 규칙
├─ skills/                /명령으로 부르는 작업 절차
├─ agents/                읽기 전용 코드 리뷰어
├─ hooks/                 Claude Code 자동 검사
└─ decisions/             구조, 라이브러리 결정 기록
```

`rules/` 파일 맨 위의 `paths`는 Claude Code가 그 규칙을 언제 불러올지 정합니다. 특정 파일을 다룰 때만 필요한 규칙에는 `paths`를 넣고, 없으면 항상 불러옵니다.

훅은 npm 같은 다른 패키지 매니저, 커밋 훅 우회, `eslint-disable` 추가, `tailwind.config.*` 생성, `public/mockServiceWorker.js` 수정을 막고, 고친 TS 파일을 바로 린트합니다. 최종 검사는 husky와 CI가 합니다.

## 스킬

| 명령 | 언제 |
| --- | --- |
| `/issue` | 이슈 초안을 만들 때 |
| `/figma-screen` | Figma 링크로 화면을 만들 때 |
| `/gen-test` | 파일 하나의 테스트를 만들 때 |
| `/self-review` | 커밋이나 PR 전에 변경을 검토할 때 |
| `/commit` | 커밋을 나누고 메시지를 정할 때 |
| `/pr-description` | PR 제목과 본문 초안을 만들 때 |

## 리뷰

AI에게 커밋이나 PR 초안을 맡기면 먼저 `habi-reviewer`가 변경을 검토합니다. Critical과 Major는 고치고, Minor는 알려주기만 합니다. 문서나 포맷만 바꾼 변경은 생략합니다. 직접 커밋할 때는 자동으로 실행되지 않으므로 `/self-review`를 씁니다.

## Codex를 쓸 때

`AGENTS.md`는 `CLAUDE.md`를 가리키는 심링크입니다. `.codex` 설정은 두지 않아 스킬, 에이전트, 훅이 자동으로 연결되지 않습니다. 스킬이 필요하면 "`.claude/skills/self-review/SKILL.md`대로 해줘"라고 요청합니다.

Windows에서는 심링크가 `CLAUDE.md`라고만 적힌 텍스트 파일로 받아질 수 있습니다. 개발자 모드를 켜고 `git config core.symlinks true`를 설정한 뒤 `AGENTS.md`를 다시 체크아웃합니다.
