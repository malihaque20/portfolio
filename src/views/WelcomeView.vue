<template>
  <main
    class="welcome-page relative flex min-h-screen min-h-[100svh] flex-col overflow-hidden bg-[#151313] px-5 pb-5 pt-5 text-white sm:px-7 md:px-10 md:pb-7 md:pt-8"
    :class="{ 'is-opening': isOpening }"
  >
    <header class="relative z-20 grid grid-cols-3 items-center rounded-full bg-[#f7f4ef] px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.12em] text-black sm:px-5 sm:text-xs">
      <span class="justify-self-start whitespace-nowrap">Maliha Haque</span>
      <span class="justify-self-center tracking-[0.3em] sm:tracking-[0.55em]">Personal</span>
      <span class="justify-self-end whitespace-nowrap">December 2026</span>
    </header>

    <section class="relative flex flex-1 flex-col" aria-label="Portfolio welcome">
      <h1 class="portfolio-title pointer-events-none relative z-10 mt-[9vh] select-none text-center font-display text-[21vw] leading-[0.78] text-[#fffdf9] sm:mt-[8vh] sm:text-[19vw] md:mt-[9vh] md:text-[24vw]">
        PORTFOLIO
      </h1>

      <button
        type="button"
        class="lotus-trigger absolute inset-x-0 bottom-[-1rem] z-20 flex h-[68%] cursor-pointer items-end justify-center sm:h-[76%] md:h-[82%]"
        :class="{ 'is-opening': isOpening }"
        aria-label="Open the portfolio"
        :disabled="isOpening"
        @click="openPortfolio"
      >
        <img
          :src="lotusImage"
          alt=""
          aria-hidden="true"
          class="lotus-image h-full w-auto max-w-[105vw] object-contain object-bottom md:max-w-[50vw]"
        />
      </button>

      <p class="absolute bottom-5 left-0 z-30 max-w-[12rem] text-[10px] font-bold uppercase leading-[1.55] tracking-[0.13em] text-white sm:bottom-7 sm:max-w-[15rem] sm:text-xs md:bottom-8 md:max-w-[17rem] md:text-sm">
        Digital Media · UI/UX &amp; Front-End · Digital Health
      </p>

      <button
        type="button"
        class="open-prompt absolute bottom-[5.8rem] right-0 z-30 flex max-w-[10rem] flex-col items-end gap-1 text-right text-[10px] font-extrabold uppercase leading-[1.35] tracking-[0.12em] sm:bottom-[6.8rem] sm:max-w-[13rem] sm:text-xs md:bottom-[7.5rem] md:max-w-[16rem] md:text-sm"
        :disabled="isOpening"
        @click="openPortfolio"
      >
        <svg class="h-10 w-16 text-[#d66ab1] sm:h-12 sm:w-20" viewBox="0 0 96 54" fill="none" aria-hidden="true">
          <path d="M92 48C82 18 42 13 14 25m0 0 16-18M14 25l23 5M48 23c-16 0-22 21-12 24 11 4 22-18 12-24Z" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span>Open the flower to find out about me</span>
      </button>

      <nav class="absolute bottom-0 right-0 z-30 flex gap-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#dba0c9] sm:text-xs" aria-label="Social links">
        <a href="https://linkedin.com/in/maliha-haque-dev" target="_blank" rel="noreferrer" class="welcome-link py-1">LinkedIn</a>
        <a href="mailto:malihahaque04@gmail.com" class="welcome-link py-1">Mail</a>
      </nav>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const lotusImage = `${import.meta.env.BASE_URL}images/lotus-flower-cutout.png`
const isOpening = ref(false)

function openPortfolio() {
  if (isOpening.value) return
  isOpening.value = true
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.setTimeout(() => router.push({ path: '/main', hash: '#about' }), reducedMotion ? 80 : 720)
}
</script>

<style scoped>
.welcome-page {
  isolation: isolate;
}

.portfolio-title {
  letter-spacing: 0.045em;
}

.lotus-trigger {
  transform-origin: bottom center;
  -webkit-tap-highlight-color: transparent;
}

.lotus-image {
  transform-origin: bottom center;
  transform: scaleY(1.12);
  transition: filter 450ms ease, transform 450ms cubic-bezier(.22, 1, .36, 1);
}

.lotus-trigger:hover .lotus-image,
.lotus-trigger:focus-visible .lotus-image {
  animation: flower-breeze 1.8s ease-in-out infinite;
  filter: drop-shadow(0 0 16px rgba(221, 100, 177, .3));
}

.welcome-page.is-opening .lotus-image {
  animation: flower-open 720ms cubic-bezier(.2, .75, .3, 1) forwards;
}

.open-prompt {
  transition: color .2s ease, transform .2s ease;
}

.open-prompt:hover {
  color: #e7abd2;
  transform: translateY(-2px);
}

.welcome-link {
  transition: color .2s ease;
}

.welcome-link:hover {
  color: white;
}

@keyframes flower-breeze {
  0%, 100% { transform: scaleY(1.12) rotate(0) translateY(0); }
  35% { transform: scaleY(1.12) rotate(1.7deg) translateY(-3px); }
  70% { transform: scaleY(1.12) rotate(-1.2deg) translateY(-1px); }
}

@keyframes flower-open {
  0% { opacity: 1; transform: scaleY(1.12) scale(1) translateY(0); }
  32% { opacity: 1; transform: scaleY(1.12) scale(1.09) translateY(-1.5%); }
  100% { opacity: 0; transform: scaleY(1.12) scale(.88) translateY(14%); }
}

button:focus-visible,
a:focus-visible {
  outline: 2px solid #e7abd2;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .lotus-image,
  .open-prompt,
  .welcome-link {
    transition-duration: .01ms;
  }

  .lotus-trigger:hover .lotus-image,
  .lotus-trigger:focus-visible .lotus-image {
    animation: none;
  }
}
</style>
