"""이슈 번호, 제목, 본문으로 브랜치 이름을 만들어 출력한다.

환경 변수: ISSUE(번호), TITLE(제목), BODY(본문)
종료 코드: 0 성공, 2 작업 양식으로 만든 이슈가 아님
"""

import os
import re
import sys
import unicodedata

TYPES = "feat|fix|refactor|style|docs|test|chore|hotfix"
MAX_LENGTH = 50


def branch_name(number: str, title: str, body: str) -> str | None:
    match = re.search(
        rf"^### 작업 유형[ \t]*\n\s*({TYPES})[ \t]*$",
        body.replace("\r\n", "\n"),
        re.MULTILINE,
    )
    if not match:
        return None

    slug = unicodedata.normalize("NFC", title)
    # 제목에 적은 'feat:', '[Feat]' 같은 유형은 브랜치 이름과 겹치므로 뺀다.
    slug = re.sub(
        rf"^\s*(\[({TYPES})\]|({TYPES})\s*:)", "", slug, flags=re.IGNORECASE
    )
    slug = re.sub(r"[^A-Za-z0-9가-힣_]+", "-", slug).strip("-")
    slug = slug[:MAX_LENGTH].strip("-")
    return "/".join([match[1], "-".join(filter(None, [number, slug]))])


if __name__ == "__main__":
    name = branch_name(
        os.environ["ISSUE"], os.environ["TITLE"], os.environ["BODY"]
    )
    if name is None:
        sys.exit(2)
    print(name)
