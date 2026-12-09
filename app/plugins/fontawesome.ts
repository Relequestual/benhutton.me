import { config } from '@fortawesome/fontawesome-svg-core'

export default defineNuxtPlugin(() => {
  // Nuxt already includes the styles in its generated CSS.
  config.autoAddCss = false
})
