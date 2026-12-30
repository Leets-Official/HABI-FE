import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

const commonImportPatterns = [
  {
    group: ['~/routes/*', '~/layouts/*', '~/features/*'],
    message:
      '공통 계층(components, hooks, api, stores, constants, lib)에서는 routes, layouts, features를 import할 수 없습니다.',
  },
  {
    regex: '^\\.\\.?/(.*/)?(routes|layouts|features)/',
    message:
      '공통 계층(components, hooks, api, stores, constants, lib)에서는 routes, layouts, features를 import할 수 없습니다.',
  },
];

const featureImportPatterns = [
  {
    regex: '^(~/|(\\.\\.?/)+)api/(instance|[^/]+/api)(\\.ts)?$',
    message: '요청 함수를 직접 부르지 말고 같은 도메인의 query.ts에 있는 훅을 사용하세요.',
  },
  {
    group: ['~/routes/*', '~/layouts/*'],
    message: 'features에서는 routes나 layouts를 import할 수 없습니다.',
  },
  {
    group: ['~/features/*', '!~/features/birth-input', '!~/features/birth-input/**'],
    message:
      '다른 기능을 직접 import하지 마세요. 같은 기능 내부는 상대 경로로, 도메인에 속하지 않는 코드는 공통 폴더(components, hooks, api, stores, constants, lib)로 옮겨서 사용하세요.',
  },
];

export default defineConfig(
  globalIgnores(['build', '.react-router', 'public/mockServiceWorker.js']),
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    // shadcn 원본은 고치지 않으므로 걸리는 규칙을 파일별로 끈다.
    files: ['src/components/common/Carousel.tsx'],
    rules: { 'react-hooks/set-state-in-effect': 'off' },
  },
  {
    rules: {
      'no-console': ['error', { allow: ['error'] }],
    },
  },
  {
    // 공통 계층은 routes, layouts, features를 참조할 수 없다.
    files: ['src/{components,hooks,api,stores,constants,lib}/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [...commonImportPatterns],
        },
      ],
    },
  },
  {
    // 공통 컴포넌트는 데이터를 props로만 받는다.
    files: ['src/components/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...commonImportPatterns,
            {
              regex: '^(~|(\\./)*(\\.\\./)+)/?api/',
              message: '공통 컴포넌트에서는 API를 부르지 말고 데이터를 props로 받으세요.',
            },
          ],
        },
      ],
    },
  },
  {
    // API 도메인끼리는 서로 참조하지 않는다. 공통 설정(instance)만 함께 쓴다.
    files: ['src/api/*/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...commonImportPatterns,
            {
              regex: '^(~/api/|(\\./)*\\.\\./)(?!instance(\\.ts)?$)',
              message: '다른 API 도메인을 import하지 마세요. 여러 도메인을 함께 써야 하면 features에서 합치세요.',
            },
          ],
        },
      ],
    },
  },
  {
    // features 간 직접 참조와 역방향(routes, layouts) 참조를 막는다. (birth-input 공용 기능 제외)
    files: ['src/features/**'],
    rules: {
      'no-restricted-imports': ['error', { patterns: featureImportPatterns }],
    },
  },
  // 상대 경로로 기능 폴더 밖을 참조하는 것도 막는다. 폴더 깊이만큼 '../'를 쓰면 기능 폴더를 벗어난다.
  ...[1, 2, 3, 4].map((depth) => ({
    files: [`src/features/${'*/'.repeat(depth)}*`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...featureImportPatterns,
            {
              regex: `^(\\.\\./){${depth}}`,
              message: "상대 경로로 기능 폴더 밖을 import하지 마세요. '~/'로 시작하는 경로를 사용하세요.",
            },
          ],
        },
      ],
    },
  })),
  prettier,
);
