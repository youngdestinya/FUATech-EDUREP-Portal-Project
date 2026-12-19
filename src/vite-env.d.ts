/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_MODE?: 'main' | 'portal';
  readonly VITE_MAIN_SITE_URL?: string;
  readonly VITE_PORTAL_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
