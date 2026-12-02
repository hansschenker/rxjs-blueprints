import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en-US',
  title: 'RxJS Blueprints',
  description: 'Understand the machine before learning the operators.',
  base: '/rxjs-blueprints/',
  lastUpdated: true,
  head: [['meta', { name: 'theme-color', content: '#9333b0' }]],
  themeConfig: {
    nav: [
      { text: 'Gallery', link: '/' },
      { text: 'Teaching sequence', link: '/blueprints/source-sink-duality' },
      { text: 'Vocabulary', link: '/vocabulary' },
      { text: 'Portfolio', link: 'https://netxpert.ch/' },
    ],
    sidebar: [
      { text: 'Foundation', items: [
        { text: 'Source–Sink Duality', link: '/blueprints/source-sink-duality' },
        { text: 'Description', link: '/blueprints/description' },
      ] },
      { text: 'Execution', items: [
        { text: 'Private · Unicast', link: '/blueprints/private-execution' },
        { text: 'Shared · Multicast', link: '/blueprints/shared-execution' },
      ] },
      { text: 'Stop Execution', items: [
        { text: 'Private · Unicast', link: '/blueprints/private-stop-execution' },
        { text: 'Shared · Multicast', link: '/blueprints/shared-stop-execution' },
      ] },
      { text: 'Reference', items: [
        { text: 'Vocabulary', link: '/vocabulary' },
        { text: 'Contributors', link: '/contributors' },
      ] },
    ],
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/hansschenker/rxjs-blueprints' }],
    editLink: {
      pattern: 'https://github.com/hansschenker/rxjs-blueprints/edit/main/docs/:path',
      text: 'Improve this page on GitHub',
    },
    footer: {
      message: 'Created by Hans Schenker with the help of ChatGPT (OpenAI GPT-6.2).',
      copyright: 'RxJS Blueprints · 2026',
    },
  },
})
