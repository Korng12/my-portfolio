<template>
  <section id="about" class="border-y border-color-border bg-surface">
    <div class="mx-auto grid max-w-[1400px] items-start gap-10 px-5 py-20 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-24">
      <figure class="mx-auto w-full max-w-[430px] lg:mx-0">
        <div class="overflow-hidden rounded-sm border border-color-border bg-[#F4EFE6]">
          <img
            src="@/assets/images/e20221526.jpg"
            alt="Portrait of Mengkong"
            class="aspect-[4/5] w-full object-cover object-top"
            width="413"
            height="531"
            loading="lazy"
          >
        </div>
        <figcaption class="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-text-secondary">
          Mengkong / ITC
        </figcaption>
      </figure>

      <div>
        <p class="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">About Me</p>
        <h2 class="font-serif text-[42px] font-semibold leading-[1.12] tracking-[-0.025em] md:text-[46px]">A systems-minded developer.</h2>
        <div class="mt-7 max-w-[620px] space-y-4 text-base leading-8 text-text-secondary md:text-lg">
          <p class="font-serif text-[22px] leading-8 text-text-primary">I'm a developer and Information Technology student at the Institute of Technology of Cambodia (ITC).</p>
          <p>I work on backend systems, data models, APIs, and the infrastructure used to deploy and operate them.</p>
          <p>I enjoy understanding how software systems work behind the scenes, from API design and database modeling to deployment and system operations.</p>
        </div>
      </div>
    </div>
  </section>
</template>
