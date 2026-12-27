#!/usr/bin/env bash
# 이슈 본문(표준 입력)에서 브랜치 이름을 만들어 출력한다.
# 종료 코드: 0 성공, 1 입력값 오류, 2 작업 양식으로 만든 이슈가 아님
set -euo pipefail

body=$(tr -d '\r')

# '### 라벨' 다음에 처음 나오는 비어 있지 않은 줄. 같은 라벨이 여러 번 나오면 첫 번째만 쓴다.
field() {
  # 일부 로캘은 서로 다른 한글을 같다고 비교하므로 바이트 단위로 비교한다.
  LC_ALL=C awk -v heading="### $1" '
    done { next }
    found && /^### / { done = 1; next }
    found && NF { gsub(/^[ \t]+|[ \t]+$/, ""); print; done = 1; next }
    $0 == heading { found = 1 }
  ' <<<"$body"
}

type=$(field '작업 유형')
name=$(field '브랜치 설명')

if [[ -z "$type" && -z "$name" ]]; then
  exit 2
fi

case "$type" in
  feat | fix | refactor | style | docs | test | chore | hotfix) ;;
  *) exit 1 ;;
esac

# bash 정규식의 한글 범위는 OS마다 다르게 동작하므로 Python으로 검사한다.
PYTHONUTF8=1 python3 - "$type" "$name" <<'PY'
import re
import sys
import unicodedata

branch_type, name = sys.argv[1:]
name = unicodedata.normalize("NFC", name).replace(" ", "-")
if not re.fullmatch(r"[A-Za-z0-9가-힣][A-Za-z0-9가-힣_-]{0,59}", name):
    sys.exit(1)
print(f"{branch_type}/{name}")
PY
