import tseslint from 'typescript-eslint';

export default [
  { ignores: ['out/**', '.next/**', 'next-env.d.ts', 'qa-artifacts/**', 'playwright-report/**', 'test-results/**'] },
  ...tseslint.configs.recommended,
];
