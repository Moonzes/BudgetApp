import babel from '@rolldown/plugin-babel'
import react, {reactCompilerPreset} from '@vitejs/plugin-react'
import {defineConfig} from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // De app staat op https://<gebruikersnaam>.github.io/mijn-budget/
  base: '/mijn-budget/',
  plugins: [react(), babel({presets: [reactCompilerPreset()]})],
})
