<template>
  <p class="inline-flex items-center gap-2.5 rounded-full border border-color-border bg-status-soft py-1.5 pl-3 pr-3.5 text-sm font-medium text-status">
    <span class="relative flex h-2 w-2" aria-hidden="true">
      <span class="status-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-60"></span>
      <span class="relative inline-flex h-2 w-2 rounded-full bg-status"></span>
    </span>
    {{ label }}
  </p>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), {
  label: 'Open to internship and junior roles'
})
</script>

<style scoped>
.status-ping {
  animation: status-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes status-ping {
  75%, 100% {
    transform: scale(2.2);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status-ping {
    animation: none;
  }
}
</style>
