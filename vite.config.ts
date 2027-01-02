import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { staticPortfolio } from './scripts/static-portfolio';

export default defineConfig(({ mode }) => {
  const { PORTFOLIO_SITE_URL = 'https://abdul-qayyum-portfolio.qayyumkadri78.workers.dev' } = loadEnv(mode, '.', 'PORTFOLIO_');

  return {
    plugins: [react(), tailwindcss(), staticPortfolio(PORTFOLIO_SITE_URL)],
    server: {
      watch: { ignored: ['**/abdul-qayyum-hostinger.zip', '**/hostinger-package-*.zip'] },
    },
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: { motion: ['framer-motion'], react: ['react', 'react-dom'] },
        },
      },
    },
  };
});
