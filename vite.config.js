import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;

          if (id.includes('@react-three/fiber')) return 'r3f-vendor';
          if (id.includes('@react-three/drei')) return 'drei-vendor';
          if (id.includes('three-stdlib')) return 'three-stdlib';
          if (id.includes('/node_modules/three/')) return 'three-core';
          if (id.includes('troika')) return 'troika-text';
          if (id.includes('maath') || id.includes('zustand')) return 'three-utils';
          if (id.includes('framer-motion')) return 'motion-vendor';

          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
})
