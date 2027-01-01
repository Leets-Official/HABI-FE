---
name: figma-screen
description: Figma 디자인을 HABI-FE의 화면이나 컴포넌트로 구현한다. Figma 링크를 주고 화면 구현을 요청할 때 쓴다.
argument-hint: '[Figma 링크]'
---

대상: $ARGUMENTS

1. `.claude/rules/`의 `architecture.md`, `conventions.md`, `styling.md`와 `src/styles/index.css`를 읽습니다. Figma 도구가 요구하는 design-to-code 스킬이 있으면 먼저 읽습니다.
2. 대상 노드의 배치, 변형, 상태, 데이터를 확인합니다. 시안에 없는 흐름이나 문구는 지어내지 않고 묻거나 빈 부분으로 알립니다.
3. Figma의 색, 글자, 여백을 프로젝트 토큰에 맞춥니다. `src/styles/index.css` 주석의 이름 짝을 확인하고, 맞는 토큰이 없으면 임의 값을 쓰지 않고 알립니다.
4. `src/components`에 있는 컴포넌트를 먼저 씁니다. 도메인 화면은 `features/{도메인}`에 두고 섹션으로 나눕니다.
5. API 명세가 확정되지 않았으면 `.claude/rules/api.md`에 따라 가상 API를 씁니다.
6. 로딩, 오류, 빈 화면과 너비 360, 390, 430을 확인합니다. 컴포넌트 테스트는 기본으로 만들지 않고, `.claude/rules/conventions.md`의 테스트 작성 대상일 때만 추가합니다.
7. `.claude/rules/git-workflow.md`의 검사를 실행합니다. 리뷰는 커밋 전에 합니다.

마지막에 만든 파일, 시안과 다르게 처리한 부분, 새로 필요한 토큰, 화면에서 확인하지 못한 항목을 알립니다.
