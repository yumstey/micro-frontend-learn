import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'remote_app',
      filename: 'remoteEntry.js',

      exposes: {
        './Header': './src/components/Header/Header.tsx',
        "./Form": './src/components/Form/Form.tsx'
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: '^18.0.0',
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any,
        'react-dom': {
          singleton: true,
          requiredVersion: '^18.0.0',
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any,
      },
    }),
  ],

  server: {
    port: 5173,
    cors: true,
  },

  preview: {
    port: 5173,
    cors: true,
  },

  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
})