// 수정한 TS, TSX 파일만 ESLint로 검사하고 오류를 Claude에게 돌려준다.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import process from 'node:process';

let payload;
try {
  payload = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0);
}

const filePath = payload.tool_input?.file_path ?? '';
const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const eslint = join(root, 'node_modules', 'eslint', 'bin', 'eslint.js');

// 프로젝트 밖의 파일이거나 의존성을 설치하기 전이면 건너뛴다.
if (!/\.tsx?$/.test(filePath) || !filePath.startsWith(root + sep) || !existsSync(eslint)) {
  process.exit(0);
}

try {
  execFileSync(process.execPath, [eslint, '--quiet', '--no-warn-ignored', filePath], {
    cwd: root,
    encoding: 'utf8',
    timeout: 30_000,
  });
} catch (error) {
  const output = `${error.stdout ?? ''}${error.stderr ?? ''}`.trimEnd();
  process.stderr.write(`${output.split('\n').slice(-20).join('\n')}\n`);
  process.exit(2);
}
