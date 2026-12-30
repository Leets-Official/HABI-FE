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
// Windows에서는 경로가 역슬래시로 들어온다.
const filePath = (input.file_path ?? '').replaceAll('\\', '/');
const content = input.new_string ?? input.content ?? '';
const command = input.command ?? '';

// heredoc 본문과 따옴표 안의 문장은 명령이 아니므로 빼고, 역슬래시로 나눈 줄은 잇는다.
// "--no-verify"처럼 한 단어면 따옴표가 없을 때와 똑같이 실행되므로 남긴다.
// 실수를 막는 용도라 "$(npm -v)" 같은 명령 치환까지 해석하지는 않는다.
const shell = command
  .replace(/<<-?[ \t]*(['"]?)(\w+)\1([^\n]*)\n(?:[^\n]*\n)*?[ \t]*\2(?![^\s)])/g, '$3')
  .replace(/\\\n/g, ' ')
  .replace(/'([^']*)'|"((?:[^"\\]|\\.)*)"/g, (_, single, double) => {
    const text = single ?? double;
    return /^[\w./:=-]+$/.test(text) ? text : "''";
  });

function block(message) {
  process.stderr.write(`${message}\n`);
  process.exit(2);
}

if (
  /(^|[;&|(])\s*((sudo|env|time|command|exec|if|then|else|do|while|!|\{|\w+=\S*)\s+)*(npm|yarn|npx|bunx?)(\s|$)/m.test(
    shell,
  )
) {
  block('이 프로젝트는 pnpm만 씁니다. (pnpm, pnpm exec, pnpm dlx)');
}

// git 바로 뒤의 하위 명령이 commit일 때만 커밋으로 본다. (git log --grep commit 제외)
const commitArgs = [...shell.matchAll(/\bgit((?:\s+-[cC]\s+\S+|\s+--?[\w-]+(?:=\S*)?)*\s+commit\b[^;&|\n]*)/g)].map(
  (m) => m[1],
);
const skipsHooks =
  commitArgs.some((args) => /\scommit\b.*\s(--no-verify\b|-[a-zA-Z]*n[a-zA-Z]*\b)/.test(args)) ||
  /\bHUSKY=0\b|core\.hooksPath/.test(shell);
if (commitArgs.length > 0 && skipsHooks) {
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
