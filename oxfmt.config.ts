import { defineConfig } from 'oxfmt'
import config from 'oxlint-config-alexandernanberg/oxfmt/base'

export default defineConfig({
  ...config,
  // Demos showcase syntax highlighting; keep them as written.
  ignorePatterns: ['demos/**'],
})
