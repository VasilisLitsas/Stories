import react from '@vitejs/plugin-react';
import { defineConfig, Plugin } from 'vite';

// The katana theme loads its stylesheets at runtime from root-absolute
// "/assets/*.min.css" URLs, which 404 when the app is served from a sub-path.
// Point them at the configured base instead (the files come from public/assets).
const katanaThemeAssetsBase = (): Plugin => {
  let base = '/';
  return {
    name: 'katana-theme-assets-base',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transform(code, id) {
      if (!id.includes('@xm-package-katana-ui/katana-theme')) return null;
      return {
        code: code.replace(
          /(['"])\/assets\/((?:all|custom)\.min\.css)\1/g,
          (_, quote, file) => `${quote}${base}assets/${file}${quote}`
        ),
        map: null,
      };
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig({
  // Relative asset paths, so the build also works from a sub-path
  // like GitHub Pages (https://vasilislitsas.github.io/Stories/)
  base: './',
  define: {
    'process.env': {},
  },
  build: {
    outDir: 'build',
  },
  plugins: [react(), katanaThemeAssetsBase()],
});
