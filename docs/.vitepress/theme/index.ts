import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BlueprintImage from './BlueprintImage.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BlueprintImage', BlueprintImage)
  },
} satisfies Theme
