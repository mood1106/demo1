/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// 声明全局属性
import { ComponentCustomProperties } from 'vue'
import api from '@/api/api'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $api: typeof api
  }
}

