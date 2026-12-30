// 린트가 못 잡는 규칙 위반을 막는다. 종료 코드 2여야 실행이 차단되고 이유가 Claude에게 전달된다.
import { readFileSync } from 'node:fs';
import process from 'node:process';

let payload;
try {
  payload = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

const input = payload.tool_input ?? {};
const filePath = input.file_path ?? '';
const content = input.new_string ?? input.content ?? '';
const command = input.command ?? '';

// 따옴표 안의 글자와 heredoc 본문은 명령이 아니므로 뺀다.
const heredocAt = command.indexOf('<<');
const heredocLineEnd = command.indexOf('\n', heredocAt);
const commandHead = (heredocAt === -1 || heredocLineEnd === -1 ? command : command.slice(0, heredocLineEnd))
  .replace(/'[^']*'/g, "''")
  .replace(/"(?:[^"\\]|\\.)*"/g, '""');

function block(message) {
  process.stderr.write(`${message}\n`);
  process.exit(2);
}

if (/(^|&&|\|\||[;|(])\s*(npm|yarn|npx|bunx?)(\s|$)/m.test(commandHead)) {
  block('이 프로젝트는 pnpm만 씁니다. (pnpm, pnpm exec, pnpm dlx)');
}

const isCommit = /\bgit\b[^;&|\n]*\bcommit\b/.test(commandHead);
const skipsHooks =
  /\bcommit\b[^;&|\n]*\s(--no-verify\b|-[a-zA-Z]*n[a-zA-Z]*\b)/.test(commandHead) ||
  /\bHUSKY=0\b|core\.hooksPath/.test(commandHead);
if (isCommit && skipsHooks) {
  block('커밋 훅을 건너뛰지 말고 실패 원인을 고쳐 주세요.');
}

if (/\.[cm]?[jt]sx?$/.test(filePath) && !filePath.includes('/.claude/hooks/') && content.includes('eslint-disable')) {
  block('린트 규칙을 끄지 말고 코드를 고치거나 위치를 옮겨 주세요.');
}

if (/(^|\/)tailwind\.config\./.test(filePath)) {
  block('Tailwind CSS 4 설정은 src/styles/index.css에 둡니다.');
}

if (filePath.endsWith('public/mockServiceWorker.js')) {
  block('MSW가 만든 파일이므로 직접 고치지 않습니다.');
}
