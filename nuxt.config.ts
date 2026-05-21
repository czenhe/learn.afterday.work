export default defineNuxtConfig({
  ssr: false,
  srcDir: 'src/',
  css: ['~/assets/css/global.css'],
  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
  app: {
    head: {
      title: 'learn.afterday.work',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: '情報処理技術者試験・コーディングテスト学習サイト' },
      ],
    },
  },
})
