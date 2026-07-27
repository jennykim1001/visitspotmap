import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: '우리 동네 카페 지도',
        short_name: '카페지도',
        description: '엑셀로 정리한 카페 목록을 지도에서 확인하고 방문 기록을 남기는 서비스',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        // 지도/로그인/저장은 온라인 필수라서 앱 화면(html) 자체는 캐시하지 않는다.
        // 오프라인일 때는 캐시된 화면 대신 offline.html 안내만 보여준다.
        globPatterns: ['**/*.{js,css}'],
        additionalManifestEntries: [{ url: 'offline.html', revision: '1' }],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkOnly',
            options: {
              precacheFallback: {
                fallbackURL: '/offline.html',
              },
            },
          },
        ],
      },
    }),
  ],
})
