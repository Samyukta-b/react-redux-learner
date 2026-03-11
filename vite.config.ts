// ============================================================
// VITE CONFIGURATION FILE
// ============================================================
// Vite is the BUILD TOOL — think of it as the engine that:
//   1. Runs a super-fast local development server (npm run dev)
//   2. Bundles all your files into optimized HTML/CSS/JS for production (npm run build)
//
// Without a build tool, browsers can't understand TypeScript or JSX (React's syntax).
// Vite translates your modern code into something every browser can read.
// ============================================================

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    // This plugin teaches Vite how to understand React's JSX syntax
    // JSX looks like: <div className="hello">Hello World</div>
    // Browsers don't understand JSX natively — this plugin converts it to regular JS
    react()
  ],
})
