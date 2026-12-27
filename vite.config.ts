import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// AMPLIFY_BACKEND_URL / AMPLIFY_BACKEND_PUBLISHABLE_KEY are injected by Amplify Gen 3
// into every build of an app with a backend (see the aws-amplify skill, backend-page-with-login.md).
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.AMPLIFY_BACKEND_URL': JSON.stringify(process.env.AMPLIFY_BACKEND_URL ?? ''),
    'import.meta.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY': JSON.stringify(process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? ''),
  },
})
