<template>
  <main class="overflow-hidden bg-background text-text-primary">
    <Header />
    <Profile />
    <WhatIDo />
    <AboutMe />
    <Experience />
    <FeatureProjuect />
    <Education />
    <TechStack />
    <Footer />
  </main>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue'
import Profile from '@/components/Profile.vue'
import WhatIDo from '@/components/WhatIDo.vue'
import AboutMe from '@/components/AboutMe.vue'
import Experience from '@/components/Experience.vue'
import FeatureProjuect from '@/components/FeatureProjuect.vue'
import Education from '@/components/Education.vue'
import TechStack from '@/components/TechStack.vue'
import Footer from '@/components/Footer.vue'
</script>