<template>
  <svg
    class="h-4 w-4 shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path :d="icon.path" />
  </svg>
</template>

<script setup lang="ts">
import type { SimpleIcon } from 'simple-icons'

defineProps<{
  icon: SimpleIcon
}>()
</script>
