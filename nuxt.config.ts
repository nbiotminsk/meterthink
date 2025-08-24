// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@nuxtjs/seo'
  ],
  
  // SEO Configuration
  site: {
    url: 'https://nb-iot-equipment.com',
    name: 'NB-IoT Equipment & Remote Meter Reading Solutions',
    description: 'Professional NB-IoT equipment for water and heat meter remote reading. IoT A1 platform services and Indel device connectivity solutions.',
    defaultLocale: 'en'
  },

  // Content Configuration
  content: {
    documentDriven: true,
    markdown: {
      anchorLinks: false
    }
  },

  // TypeScript Configuration
  typescript: {
    strict: true,
    typeCheck: false // Disabled for initial setup
  }
})
