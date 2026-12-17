import { config } from '@repo/eslint-config/react-internal';

/** @type {import("eslint").Linter.Config} */
export default [{ ignores: ['convex/_generated/**'] }, ...config];
