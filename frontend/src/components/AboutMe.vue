<template>
  <section id="about" class="border-t border-color-border bg-surface">
    <div class="mx-auto grid max-w-[1400px] items-start gap-10 px-5 py-20 md:px-8 md:grid-cols-[minmax(180px,0.65fr)_minmax(0,1.35fr)] lg:gap-16 lg:px-12 lg:py-24">
      <figure class="mx-auto w-full max-w-[320px] lg:mx-0">
        <div class="overflow-hidden rounded-sm border border-color-border bg-background">
          <img
            src="@/assets/images/e20221526.jpg"
            alt="Portrait of Mengkong"
            class="aspect-[4/5] w-full object-cover object-top"
            width="413"
            height="531"
            loading="lazy"
          >
        </div>
      </figure>

      <div>
        <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[46px]">About me</h2>
        <div class="mt-7 max-w-[620px] space-y-4 text-base leading-8 text-text-secondary md:text-lg">
          <p class="font-serif text-[22px] leading-8 text-text-primary">I'm an Information Technology student at the Institute of Technology of Cambodia, interested in full-stack development and the systems behind applications.</p>
          <p>I enjoy following a feature from the interface through an API to the data behind it, and thinking about how those pieces fit together.</p>
          <p>I’m interested in designing backend services, understanding data relationships, and learning how deployment and infrastructure support maintainable applications.</p>
        </div>
      </div>
    </div>
  </section>
</template>
