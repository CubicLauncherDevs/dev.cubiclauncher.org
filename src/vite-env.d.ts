/// <reference types="vite/client" />

declare module 'virtual:docs-data' {
  const data: import('$lib/server/docs-types').GeneratedData;
  export default data;
}
