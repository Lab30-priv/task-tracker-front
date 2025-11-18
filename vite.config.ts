import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/

export default ({ mode }: { mode: string }) => {
  // Load env file based on `mode` (development or production)
  const env = loadEnv(mode, process.cwd(), '');
  
  return defineConfig({
    plugins: [vue()],
    base: env.VITE_URL_PREFIX, // set base dynamically
  });
};