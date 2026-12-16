<template>
  <div class="flex min-h-screen min-h-[100svh] flex-col bg-[#f7f6f3] px-5 py-5 text-[#242824] sm:px-8 md:px-12 md:py-7">
    <header class="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-[#242824]/15 pb-4">
      <router-link to="/" class="font-mono-ui text-xs font-semibold tracking-[0.18em] text-[#242824]" aria-label="Maliha Haque home">
        M.H.
      </router-link>
      <nav aria-label="Main" class="flex gap-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555a54] sm:gap-7 sm:text-xs">
        <router-link v-for="l in links" :key="l.hash" :to="{ path: '/main', hash: l.hash }" class="nav-link">{{ l.label }}</router-link>
      </nav>
    </header>

    <main class="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 py-12 md:grid-cols-[1.05fr_.95fr] md:gap-16 md:py-10">
      <section>
        <p class="font-mono-ui text-[11px] font-medium uppercase tracking-[0.16em] text-[#73776f]">
          International Media &amp; Computing · Berlin
        </p>
        <h1 class="mt-5 text-[clamp(3.5rem,10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.075em]">
          Maliha<br /><span class="text-[#a34c5b]">Haque</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-[#4c514b] sm:text-xl">
          Pretty interfaces. Serious health tech.
        </p>
        <p class="mt-3 max-w-lg text-sm leading-7 text-[#666b64] sm:text-base">
          I work across front-end development and UI/UX design, with a growing interest in digital health and medical informatics.
        </p>

        <ul class="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono-ui text-[11px] font-medium uppercase tracking-[0.12em] text-[#555a54] sm:text-xs">
          <li><span class="mr-2 text-[#a34c5b]">01</span>Code</li>
          <li><span class="mr-2 text-[#a34c5b]">02</span>Design</li>
          <li><span class="mr-2 text-[#a34c5b]">03</span>E-Health</li>
        </ul>

        <div class="mt-9 flex flex-wrap gap-3">
          <button type="button" class="button button-primary" @click="goTo('#projects')">Explore my work <span aria-hidden="true">↗</span></button>
          <button type="button" class="button button-secondary" @click="goTo('#about')">About me</button>
        </div>
      </section>

      <button
        type="button"
        class="portrait-button mx-auto block w-full max-w-[25rem] rounded-t-[12rem] rounded-b-2xl bg-[#e8e4de] p-3"
        aria-label="Open About me"
        @click="goTo('#about')"
      >
        <img
          src="../assets/portrait1.png"
          alt="Portrait of Maliha Haque"
          class="mx-auto h-[50svh] max-h-[38rem] min-h-[20rem] w-full object-contain object-bottom"
        />
      </button>
    </main>

    <footer class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#242824]/15 pt-4 text-xs text-[#73776f]">
      <p>Berlin, Germany <span class="mx-2 text-[#a34c5b]">·</span> HTW Berlin · 6th semester</p>
      <div class="flex gap-5 font-medium text-[#4c514b]">
        <a href="https://linkedin.com/in/maliha-haque-dev" target="_blank" rel="noreferrer" class="footer-link">LinkedIn</a>
        <a href="mailto:malihahaque04@gmail.com" class="footer-link">Email</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const links = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Contact', hash: '#contact' }
]

const goTo = (hash) => router.push({ path: '/main', hash })
</script>

<style scoped>
.nav-link, .footer-link { transition: color .2s ease; }
.nav-link:hover, .footer-link:hover { color: #a34c5b; }
.portrait-button { transition: background-color .25s ease, transform .25s ease; }
.portrait-button:hover { background-color: #e2ddd6; transform: translateY(-2px); }
.button {
  display: inline-flex; align-items: center; gap: .75rem; border-radius: 999px;
  padding: .8rem 1.15rem; font-size: .75rem; font-weight: 700;
  transition: background-color .2s ease, color .2s ease, border-color .2s ease;
}
.button-primary { background: #a34c5b; color: white; }
.button-primary:hover { background: #873d4a; }
.button-secondary { border: 1px solid rgba(36, 40, 36, .22); color: #30352f; }
.button-secondary:hover { border-color: #a34c5b; color: #873d4a; }
button:focus-visible, a:focus-visible { outline: 2px solid #a34c5b; outline-offset: 4px; }
</style>
