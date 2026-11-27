<script setup lang="ts">
const sectionRef = useTemplateRef<HTMLElement>('section')
const { classes } = useReveal(sectionRef)

const people = [
  { name: 'Maya', color: 'var(--aurora-violet)' },
  { name: 'Theo', color: 'var(--aurora-teal)' },
  { name: 'Ines', color: 'var(--aurora-rose)' },
] as const
</script>

<template>
  <section ref="section" class="collab container" :class="classes" aria-labelledby="collab-title">
    <div class="collab-copy" data-reveal>
      <h2 id="collab-title" class="section-title">Design together, in real time</h2>
      <p class="section-lede">
        See every cursor, leave comments on the exact pixel and share one library across the team. Everyone works in the same file, so no one works on an old copy.
      </p>
    </div>

    <div class="board" aria-hidden="true" data-reveal :style="{ '--reveal-delay': '150ms' }">
      <div class="board-frame">
        <div class="board-hero" />
        <div class="board-row"><i /><i /><i /></div>
      </div>

      <div class="comment">
        <span class="avatar">T</span>
        <p>Can we try the green from the token set here?</p>
      </div>

      <div
        v-for="(person, i) in people"
        :key="person.name"
        class="peer"
        :class="`peer-${i + 1}`"
        :style="{ '--peer': person.color }"
      >
        <svg viewBox="0 0 16 20"><path d="M1 1l13 8-6 1.5L5 17z" /></svg>
        <span class="peer-name">{{ person.name }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.collab {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  align-items: center;
  gap: clamp(var(--space-8), 6vw, var(--space-24));
}

.section-lede {
  margin-top: var(--space-6);
}

/* ─── Board ───────────────────────────────────────── */
.board {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-xl);
  background-color: var(--color-surface);
  background-image: radial-gradient(circle, var(--color-border) 1px, transparent 1.5px);
  background-size: 22px 22px;
  box-shadow: inset 0 0 0 1px var(--color-border-subtle);
  overflow: hidden;
}

.board-frame {
  position: absolute;
  inset: 14% 22% 18% 12%;
  padding: 5%;
  display: flex;
  flex-direction: column;
  gap: 8%;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  box-shadow: 0 0 0 1px var(--color-border);
}

.board-hero {
  flex: 1;
  border-radius: var(--radius-md);
  background: linear-gradient(120deg, var(--aurora-green), var(--aurora-teal) 50%, var(--aurora-violet));
  opacity: 0.85;
}

.board-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6%;
  height: 22%;
}

.board-row i {
  border-radius: var(--radius-md);
  background: var(--color-surface-2);
}

.comment {
  position: absolute;
  right: 5%;
  top: 9%;
  display: flex;
  gap: var(--space-2);
  max-width: 46%;
  padding: var(--space-3);
  border-radius: var(--radius-lg) var(--radius-lg) var(--radius-lg) var(--radius-sm);
  background: var(--color-surface);
  box-shadow: 0 0 0 1px var(--color-border), 0 12px 32px -12px rgb(15 26 44 / 25%);
  font-size: var(--text-sm);
  line-height: 1.4;
}

.avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--aurora-teal) var(--chip-mix), #000);
  color: var(--chip-text);
  font-size: var(--text-xs);
  font-weight: 700;
}

/* ─── Live cursors ────────────────────────────────── */
.peer {
  position: absolute;
  display: flex;
  align-items: flex-start;
  gap: 2px;
}

.peer svg {
  width: 16px;
  fill: var(--peer);
  stroke: #fff;
  stroke-width: 1.2;
}

.peer-name {
  margin-top: 14px;
  padding: 1px 7px;
  border-radius: var(--radius-sm);
  background: color-mix(in srgb, var(--peer) var(--chip-mix), #000);
  color: var(--chip-text);
  font-size: var(--text-xs);
  font-weight: 600;
}

.peer-1 { left: 30%; top: 40%; animation: path-1 9s ease-in-out infinite; }
.peer-2 { left: 62%; top: 66%; animation: path-2 11s ease-in-out infinite; }
.peer-3 { left: 18%; top: 74%; animation: path-3 13s ease-in-out infinite; }

@keyframes path-1 {
  0%, 100% { translate: 0 0; }
  30% { translate: 60px -30px; }
  60% { translate: 20px 40px; }
}

@keyframes path-2 {
  0%, 100% { translate: 0 0; }
  40% { translate: -70px -50px; }
  70% { translate: -20px 10px; }
}

@keyframes path-3 {
  0%, 100% { translate: 0 0; }
  50% { translate: 90px -20px; }
}

@media (width <= 860px) {
  .collab {
    grid-template-columns: 1fr;
  }
}
</style>
