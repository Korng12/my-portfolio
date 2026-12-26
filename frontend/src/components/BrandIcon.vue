<template>
  <svg
    class="h-4 w-4 shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    :style="colored ? { color: brandColor } : undefined"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="icon.path" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { SimpleIcon } from 'simple-icons'

const props = defineProps<{
  icon: SimpleIcon
  colored?: boolean
}>()

// Light brand marks need a darker version to remain visible on the light surface.
const brandColor = computed(() => {
  if (props.icon.title === 'LiveKit') return '#171717'
  if (props.icon.title === 'React') return '#087f96'
  return `color-mix(in srgb, #${props.icon.hex} 75%, #171717)`
})
</script>
