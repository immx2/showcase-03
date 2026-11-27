export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: { compatibilityVersion: 4 },
  devtools: { enabled: true },
  devServer: {
    port: 3003,
  },
  modules: ['@nuxt/fonts', '@nuxtjs/color-mode', '@vueuse/nuxt', '@nuxt/eslint', '@vercel/analytics', '@vercel/speed-insights'],
  colorMode: {
    dataValue: 'color-mode',
    storageKey: 'showcase-color-mode',
    classSuffix: '',
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'darkreader-lock', content: 'true' },
        { name: 'theme-color', content: '#0c1424' },
      ],
    },
  },
  css: [
    '~/assets/styles/tokens.css',
    '~/assets/styles/global.css',
  ],
  fonts: {
    families: [
      // Variable weight axis: the hero wordmark scrubs from 800 to 200
      { name: 'Bricolage Grotesque', provider: 'google', weights: ['200 800'] },
    ],
  },
  vite: {
    optimizeDeps: {
      include: [
        '@vue/devtools-core',
        '@vue/devtools-kit',
        '@immx2/portfolio-nav',
      ]
    }
  }
})