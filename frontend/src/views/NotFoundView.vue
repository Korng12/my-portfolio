<template>
  <div class="case-page">
    <header class="case-header"><div class="case-wrap"><RouterLink class="wordmark" to="/">Mengk<span>ong.</span></RouterLink><RouterLink class="back" :to="{ path: '/', hash: '#projects' }">← All projects</RouterLink></div></header>
    <main class="case-wrap"><div class="hero"><p class="eyebrow">404 / Page not found</p><h1>Page not found.</h1><p class="subtitle">This page does not exist or may have moved.</p><p style="margin-top: 32px"><RouterLink class="back" :to="{ path: '/', hash: '#projects' }">← Return to projects</RouterLink></p></div></main>
  </div>
</template>
<style src="@/assets/style/case-study.css"></style>
