declare module '*.png,jpg,jpeg,gif,svg,webp' {
    const value: string;
    export default value;
}
/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly BASE_URL: string;
    readonly VITE_APP_NAME: string;
    // add more as needed
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }