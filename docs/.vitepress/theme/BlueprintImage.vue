<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed } from 'vue'

const props = defineProps<{ file: string; alt: string }>()
const src = computed(() => withBase('/blueprints/' + props.file))
</script>

<template>
  <figure class="blueprint-figure">
    <a :href="src" target="_blank" rel="noopener" :aria-label="'Open full-size SVG: ' + alt">
      <img :src="src" :alt="alt" width="1500" height="650" loading="lazy" />
    </a>
    <figcaption>
      <a :href="src" target="_blank" rel="noopener">Open full-size SVG</a>
      <span aria-hidden="true"> · </span>
      <a :href="src" :download="file">Save SVG</a>
    </figcaption>
  </figure>
</template>
