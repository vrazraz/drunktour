/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TWOGIS_API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare namespace mapgl {
  class Map {
    constructor(container: string | HTMLElement, options: {
      center: [number, number]
      zoom: number
      key?: string
      style?: string
      zoomControl?: boolean
    })
    destroy(): void
    setCenter(center: [number, number]): void
    setZoom(zoom: number): void
  }

  class Marker {
    constructor(map: Map, options: {
      coordinates: [number, number]
      label?: { text: string; color?: string; fontSize?: number }
      icon?: string
    })
    destroy(): void
  }

  class Polyline {
    constructor(map: Map, options: {
      coordinates: [number, number][]
      color?: string
      width?: number
    })
    destroy(): void
  }
}

declare module 'virtual:pwa-register' {
  export function registerSW(options?: {
    immediate?: boolean
    onNeedRefresh?: () => void
    onOfflineReady?: () => void
    onRegistered?: (registration: ServiceWorkerRegistration | undefined) => void
    onRegisterError?: (error: Error) => void
  }): (reloadPage?: boolean) => Promise<void>
}
