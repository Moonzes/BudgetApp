import babel from '@rolldown/plugin-babel'
import react, {reactCompilerPreset} from '@vitejs/plugin-react'
import {defineConfig} from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // De app staat op https://moonzes.github.io/BudgetApp/
  base: '/BudgetApp/',
  plugins: [react(), babel({presets: [reactCompilerPreset()]})],
})
