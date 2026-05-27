// eslint-disable-next-line unicorn/require-module-specifiers
export {}

declare module 'vue' {
  export interface GlobalComponents {
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    RouterLink: typeof import ('vue-router')['RouterLink']
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    RouterView: typeof import ('vue-router')['RouterView']
  }

}
