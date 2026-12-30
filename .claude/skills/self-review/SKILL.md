---
name: self-review
description: 현재 변경을 프로젝트 규칙 기준으로 검토하고 실제 문제만 심각도 순으로 보고한다. 커밋이나 PR 전에 변경을 검토해 달라고 할 때 쓴다.
argument-hint: '[파일 또는 비교할 브랜치(선택)]'
---

코드를 고치지 않고 이번 변경이 만든 문제만 보고합니다. 대상: $ARGUMENTS

1. **범위 확인**: 인자가 없으면 `git status --short`, `git diff`, `git diff --staged`와 새 파일을 봅니다. PR을 준비하는 중이거나 커밋하지 않은 변경이 없으면 `git diff origin/{base}...HEAD`를 봅니다. base는 `develop`이고, `hotfix/*`와 `develop` 브랜치면 `main`입니다. 인자가 브랜치면 `git diff {브랜치}...HEAD`, 파일이면 그 파일을 봅니다.
2. **규칙 읽기**: `CLAUDE.md`의 표에서 변경에 맞는 규칙만 읽고, `.claude/rules/conventions.md`의 코드 리뷰 체크리스트를 확인합니다.
3. **기계 검사**: `pnpm lint`와 `pnpm typecheck` 결과를 확인합니다.
4. **직접 검토**: 개인정보와 SSR → 사용자 흐름과 런타임 오류 → 구조와 상태 → 접근성 → 테스트 순으로 봅니다.
5. **독립 검토**: 커밋하거나 PR을 준비하는 중이면 `habi-reviewer` 에이전트를 부르고(문서나 포맷만 바꿨으면 생략), 변경 범위와 기대 동작만 넘깁니다. 쓸 수 없으면 `.claude/agents/habi-reviewer.md`를 읽고 직접 검토합니다. 의견이 갈리면 코드에서 다시 확인합니다.

## 심각도

| 등급 | 기준 |
| --- | --- |
| Critical | 개인정보 노출, 보안, 데이터 손실, 주요 흐름 중단 |
| Major | 실제 버그, SSR 오류, 큰 접근성 문제 |
| Minor | 유지보수 위험, 제한적인 불편, 검증 누락 |

## 출력

- 문제: `[등급] 파일:줄 — 문제 / 영향 / 수정 방향`. 없으면 "발견한 문제 없음"
- 판정: Critical이나 Major가 있으면 "수정 필요", 없으면 "진행 가능"
- 확인한 것과 확인하지 못한 것
