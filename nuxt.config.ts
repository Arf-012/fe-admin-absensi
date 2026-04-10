import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxt/icon"],
  icon: {
    serverBundle: {
      collections: ["lucide"],
    },
  },
  nitro: {
    preset: "static",
  },
  // modules:["@nuxt/icon"],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "https://api-absensi-staging.synchronizeteams.com/api",
    },
  },
});
