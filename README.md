# HABI-FE

합이(HABI) 프론트엔드 레포지토리입니다.

## 브랜치

| 브랜치 | 용도 | 병합 대상 |
| --- | --- | --- |
| `main` | 운영 배포 | - |
| `develop` | 통합 (기본 브랜치) | `main` |
| `타입/설명` (예: `feat/F01-result`) | 작업, `develop`에서 생성 | `develop` |
| `hotfix/설명` | 운영 긴급 수정, `main`에서 생성 | `main`, 이후 `main`을 `develop`에 병합 |

- `main`과 `develop`에는 직접 push하지 않고 PR로 병합합니다.
- PR은 1명 이상 승인하고 리뷰 대화를 모두 해결한 뒤 Merge commit으로 병합합니다.
- 화면 변경 PR에는 스크린샷을 첨부합니다.

## 커밋

형식은 `타입: 변경 내용`이며, 성격이 다른 변경은 나눠서 커밋합니다.

`feat` `fix` `refactor` `style` `docs` `test` `chore`
