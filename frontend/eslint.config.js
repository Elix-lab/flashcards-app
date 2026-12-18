/*
 * Configuración de ESLint (`npm run lint`).
 * Reglas recomendadas de JS + TypeScript + las reglas de hooks de React
 * (ej: avisa si a un useEffect le faltan dependencias).
 */
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      // Avisa si un archivo exporta cosas que no son componentes, porque eso rompe la recarga en caliente.
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
])
