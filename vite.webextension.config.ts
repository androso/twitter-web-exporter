import { fileURLToPath, URL } from 'node:url';
import { defineConfig, mergeConfig, type Plugin } from 'vite';
import packageJson from './package.json';
import { matches, sharedConfig } from './vite.shared';

function webExtensionManifest(): Plugin {
  return {
    name: 'webextension-manifest',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'manifest.json',
        source: JSON.stringify(
          {
            manifest_version: 3,
            name: 'Twitter Web Exporter',
            version: packageJson.version,
            description: packageJson.description,
            minimum_chrome_version: '111',
            browser_specific_settings: { gecko: { strict_min_version: '128.0' } },
            content_scripts: [
              {
                matches,
                js: ['exporter.js'],
                css: ['exporter.css'],
                run_at: 'document_start',
                world: 'MAIN',
              },
            ],
          },
          null,
          2,
        ),
      });
    },
  };
}

export default defineConfig(
  mergeConfig(sharedConfig, {
    resolve: {
      alias: {
        $: fileURLToPath(new URL('./src/core/webextension-runtime.ts', import.meta.url)),
      },
    },
    build: {
      outDir: 'dist-webextension',
      lib: {
        entry: 'src/main.tsx',
        name: 'TwitterWebExporter',
        formats: ['iife'],
        fileName: () => 'exporter.js',
        cssFileName: 'exporter',
      },
    },
    plugins: [webExtensionManifest()],
  }),
);
