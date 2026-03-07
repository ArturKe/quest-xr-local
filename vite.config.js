import { defineConfig } from 'vite';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  server: {
    host: true, // This exposes the project to your local network
    https: true, // Required for WebXR
  },
  plugins: [
    basicSsl()
  ]
});