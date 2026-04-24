import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host_app',

      remotes: {
        remote_app: 'http://localhost:5173/assets/remoteEntry.js',
      },

      shared: {
        react: { singleton: true, requiredVersion: '^18.0.0' },
        'react-dom': { singleton: true, requiredVersion: '^18.0.0' },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any,
    }),
  ],

  server: {
    port: 5174,
    cors: true,
  },

  preview: {
    port: 5174,
    cors: true,
  },

  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
})