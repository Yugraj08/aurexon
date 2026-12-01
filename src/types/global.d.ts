/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LEAD_WEBHOOK_URL?: string;
  readonly VITE_UNICORN_PROJECT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface UnicornStudioGlobal {
  init: () => Promise<unknown>;
  destroy?: () => void;
  isInitialized?: boolean;
}

interface Window {
  UnicornStudio?: UnicornStudioGlobal;
}
