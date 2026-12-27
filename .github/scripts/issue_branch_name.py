"""이슈 번호, 제목, 본문으로 브랜치 이름, 이슈 제목, 라벨을 만들어 한 줄씩 출력한다.

환경 변수: ISSUE(번호), TITLE(제목), BODY(본문)
종료 코드: 0 성공, 2 작업 양식으로 만든 이슈가 아님
"""

import os
import re
import sys
import unicodedata

# 작업 유형: (제목에 붙일 이름, 라벨)
TYPES = {
    "feat": ("Feature", "✨ Feature"),
    "fix": ("BugFix", "🐛 BugFix"),
    "refactor": ("Refactor", "♻️ Refactor"),
    "style": ("Style", "🎨 Style"),
    "docs": ("Docs", "📋 Docs"),
    "test": ("Test", "✅ Test"),
    "chore": ("Chore", "🛠️ Chore"),
    "hotfix": ("BugFix", "🐛 BugFix"),
}
MAX_LENGTH = 50


def field(body: str, label: str) -> str:
    """이슈 양식에서 label 아래에 적은 한 줄을 읽는다."""
    match = re.search(
        rf"^### {re.escape(label)}[ \t]*\n\s*(\S.*)$",
        body.replace("\r\n", "\n"),
        re.MULTILINE,
    )
    return match[1].strip() if match else ""


def issue_info(number: str, title: str, body: str) -> tuple[str, str, str] | None:
    branch_type = field(body, "📂 브랜치 타입 (branchType)")
    branch_name = field(body, "🌳 브랜치명 (Branch)")
    if branch_type not in TYPES or not branch_name:
        return None
    type_name, label = TYPES[branch_type]

    # 제목에 직접 적은 'feat:', '[Feature] #1' 같은 유형은 겹치므로 뺀다.
    names = "|".join([*TYPES, *(name for name, _ in TYPES.values())])
    title = unicodedata.normalize("NFC", title)
    title = re.sub(
        rf"^\s*(\[({names})\](\s*#\d+)?|({names})\s*:)\s*",
        "",
        title,
        flags=re.IGNORECASE,
    ).strip()

    slug = unicodedata.normalize("NFC", branch_name)
    slug = re.sub(r"[^A-Za-z0-9가-힣_]+", "-", slug).strip("-")
    slug = slug[:MAX_LENGTH].strip("-")
    branch = "/".join([branch_type, "-".join(filter(None, [number, slug]))])
    return branch, f"[{type_name}] #{number} {title}".strip(), label


if __name__ == "__main__":
    info = issue_info(os.environ["ISSUE"], os.environ["TITLE"], os.environ["BODY"])
    if info is None:
        sys.exit(2)
    print("\n".join(info))
