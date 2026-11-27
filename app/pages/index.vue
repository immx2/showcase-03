<script setup lang="ts">
useHead({
  title: 'Aurora — the design tool for teams who ship',
  meta: [
    { name: 'description', content: 'Aurora is a design tool where your team draws, prototypes and ships on one shared canvas. A fictional product built as a scroll-storytelling showcase.' },
  ],
})
</script>

<template>
  <div class="page">
    <ColorModeToggle />
    <ScrollProgress />
    <BackToTop />

    <main>
      <HeroSection />

      <div class="sections">
        <StatementSection />
        <ProcessSection />
        <FeaturesSection />
        <CollaborateSection />
        <NumbersSection />
        <CtaSection />
      </div>
    </main>
  </div>
</template>

<style scoped>
.sections {
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
  padding-top: var(--space-16);
}
</style>
