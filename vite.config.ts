import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function htmlDomainPlugin(isPortal: boolean): Plugin {
  return {
    name: 'fuatech-html-domain-transform',
    transformIndexHtml(html) {
      if (!isPortal) {
        return html
          .replace(/https:\/\/fuatechportal\.truststack\.ng/g, 'https://fuatech.truststack.ng');
      }
      return html
        .replace(
          /<title>.*?<\/title>/,
          '<title>FUATech Integrated Portal | eportal.fuatech.edu.ng</title>'
        )
        .replace(
          /content="FUATech \| Federal University of Agriculture and Technology, Obio Akpa"/g,
          'content="FUATech Integrated Portal | eportal.fuatech.edu.ng"'
        )
        .replace(
          /content="FUATech"/g,
          'content="FUATech eportal"'
        )
        .replace(
          /href="\/site\.webmanifest"/g,
          'href="/manifest-portal.webmanifest"'
        )
        .replace(
          /\/icons\/splash-portrait-main\.png/g,
          '/icons/splash-portrait-portal.png'
        )
        .replace(
          /\/icons\/splash-landscape-main\.png/g,
          '/icons/splash-landscape-portal.png'
        )
        .replace(
          /<div class="fua-pwa-splash-title">FUATech<\/div>/g,
          '<div class="fua-pwa-splash-title">FUATech eportal</div>'
        );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const appMode = env.VITE_APP_MODE || (mode === 'portal' ? 'portal' : mode === 'main' ? 'main' : 'all');
  const isPortal = appMode === 'portal';
  const outDir =
    appMode === 'portal'
      ? 'dist-portal'
      : appMode === 'main'
        ? 'dist-main'
        : 'dist';

  return {
    plugins: [react(), tailwindcss(), htmlDomainPlugin(isPortal)],
    build: {
      outDir,
      sourcemap: false,
    },
  };
});
