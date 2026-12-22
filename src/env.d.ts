interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_ASSET_URL: string;
  readonly VITE_COOKIE_PREFIX: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
