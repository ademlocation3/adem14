import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // In Vite 8 middlewareMode, @vite/client still calls transport.connect() against port 24678
      // even when server.hmr and server.ws are false. Skip only that HMR WebSocket connection in serve mode
      // while preserving style injection, createHotContext, and ErrorOverlay diagnostics.
      {
        name: 'disable-hmr-client-websocket',
        apply: 'serve' as const,
        enforce: 'post' as const,
        transform(code: string, id: string) {
          const cleanId = id.split('?')[0].replace(/\\/g, '/');
          if (!cleanId.endsWith('/vite/dist/client/client.mjs')) {
            return;
          }
          const nextCode = code
            .replace(
              'transport.connect(createHMRHandler(handleMessage));',
              '/* HMR WebSocket connection disabled: preview updates happen on rebuild via «Actualiser l\'application». */',
            )
            .replace('wsTransport.send(data);', '/* WebSocket disabled */');
          return {code: nextCode, map: null};
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build' as const,
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR, WebSocket, and file watching are explicitly disabled in this AI Studio preview.
      // Preview updates happen by rebuilding via «Actualiser l'application».
      hmr: false as const,
      ws: false as const,
      watch: null,
    },
  };
});
