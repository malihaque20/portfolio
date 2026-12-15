<template>
  <div
    class="grain relative flex min-h-screen min-h-[100svh] w-full flex-col overflow-hidden bg-[#121214] px-5 pt-5 pb-5 text-white md:px-10 md:pt-8 md:pb-7"
    @mousemove="onMove"
    @mouseleave="reset"
  >
    <!-- Hairline-Raster: Magazin-Layout statt Glow-Orbs -->
    <div class="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
      <div class="absolute inset-y-0 left-1/4 w-px bg-white/[0.05]"></div>
      <div class="absolute inset-y-0 left-1/2 w-px bg-white/[0.05]"></div>
      <div class="absolute inset-y-0 left-3/4 w-px bg-white/[0.05]"></div>
    </div>

    <!-- NAV -->
    <header class="rise relative z-50 flex items-center justify-between border-b border-white/10 pb-4" style="--d:0ms">
      <span class="font-mono-ui hidden whitespace-nowrap text-[11px] uppercase tracking-[0.25em] text-gray-400 sm:block">
        M.H <span class="text-[#ff007f]">/</span> Issue 06
      </span>
      <nav aria-label="Main" class="flex w-full justify-between whitespace-nowrap sm:w-auto sm:justify-start gap-5 text-[11px] font-bold uppercase tracking-widest text-gray-300 md:gap-9 md:text-xs">
        <router-link v-for="l in links" :key="l.hash" :to="{ path: '/main', hash: l.hash }" class="nav-link">
          {{ l.label }}
        </router-link>
      </nav>
    </header>

    <!-- STAGE -->
    <main class="relative z-10 flex flex-1 flex-col items-center">
      <!-- Script + Titel: ganz hinten, Portrait steht davor -->
      <div class="relative z-10 mt-[7svh] w-full text-center md:mt-[5svh]" :style="{ transform: `translate3d(${-mx * 14}px, ${-my * 6}px, 0)` }">
        <span
          class="rise font-script block text-[2.6rem] leading-none text-[#ff007f] sm:text-6xl md:text-7xl"
          style="--d:150ms; text-shadow: 0 0 28px rgba(255,0,127,.35)"
        >Welcome to Maliha's</span>
        <h1
          class="rise font-display -mt-1 select-none whitespace-nowrap text-[23vw] leading-[0.82] text-white md:-mt-3 md:text-[21vw]"
          style="--d:300ms"
        >PORTFOLIO</h1>
      </div>

      <!-- Portrait (klickbar, folgt dem Cursor leicht) -->
      <button
        type="button"
        class="rise group absolute inset-x-0 bottom-0 z-30 flex cursor-pointer justify-center"
        style="--d:550ms"
        aria-label="Open About me"
        @click="goTo('#about')"
      >
        <span class="block" :style="{ transform: `translate3d(${mx * 18}px, ${my * 8}px, 0)`, transition: 'transform .35s cubic-bezier(.22,1,.36,1)' }">
          <img
            src="../assets/portrait1.png"
            alt="Portrait of Maliha Haque"
            class="mx-auto h-[62svh] w-auto max-w-[92vw] object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,.7)] transition-[filter,transform] duration-500 group-hover:scale-[1.03] md:h-[66svh]"
          />
        </span>
      </button>

      <!-- Linke Spalte: Positionierung in einem Satz -->
      <p class="rise absolute bottom-[34svh] left-0 z-40 hidden max-w-[15rem] text-sm font-light leading-relaxed text-gray-300 md:block" style="--d:750ms">
        Front-end, UI/UX and a growing obsession with <span class="text-white">digital health</span>.
      </p>

      <!-- Rechte Spalte: Rollen -->
      <ul class="rise font-mono-ui absolute bottom-[34svh] right-0 z-40 hidden text-right text-[11px] uppercase tracking-[0.2em] text-gray-400 md:block" style="--d:850ms">
        <li>Front-end Development</li>
        <li class="text-white">UI / UX Design</li>
        <li>Digital Health</li>
        <li>WebXR <span class="text-[#ff007f]">· exploring</span></li>
      </ul>
    </main>

    <!-- FOOTER -->
    <footer class="rise relative z-50 grid grid-cols-2 sm:grid-cols-[1fr_auto_1fr] items-end gap-4 border-t border-white/10 pt-4 text-[11px]" style="--d:950ms">
      <div class="font-mono-ui uppercase tracking-wider text-gray-400 hidden sm:block">
        <span class="block">Berlin, Germany</span>
        <span class="block">HTW Berlin // 6th Semester</span>
      </div>

      <button
        type="button"
        class="enter group inline-flex w-fit items-center gap-3 whitespace-nowrap rounded-full bg-[#ff007f] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white"
        @click="goTo('#about')"
      >
        Enter portfolio
        <span class="grid h-6 w-6 place-items-center rounded-full bg-white text-[#ff007f] transition-transform duration-300 group-hover:rotate-45">↗</span>
      </button>

      <div class="font-mono-ui flex justify-end gap-4 font-bold text-white">
        <a href="https://linkedin.com/in/maliha-haque-dev" target="_blank" rel="noreferrer" class="nav-link py-2">LinkedIn</a>
        <a href="mailto:malihahaque04@gmail.com" class="nav-link py-2">Mail</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const links = [
  { label: 'Who Am I', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Contact', hash: '#contact' }
]

// Cursor-Parallax (−1…1), nur bei Maus
const mx = ref(0)
const my = ref(0)
function onMove(e) {
  mx.value = (e.clientX / window.innerWidth - 0.5) * 2
  my.value = (e.clientY / window.innerHeight - 0.5) * 2
}
function reset() { mx.value = 0; my.value = 0 }

const goTo = (hash) => router.push({ path: '/main', hash })
</script>

<style scoped>
@keyframes rise {
  from { opacity: 0; transform: translateY(26px); filter: blur(8px); }
  to   { opacity: 1; transform: none; filter: blur(0); }
}
.rise { animation: rise .9s cubic-bezier(.22, 1, .36, 1) both; animation-delay: var(--d, 0ms); }

.nav-link { position: relative; transition: color .2s; }
.nav-link::after {
  content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: #ff007f;
  transform: scaleX(0); transform-origin: left; transition: transform .3s cubic-bezier(.22, 1, .36, 1);
}
.nav-link:hover { color: #ff007f; }
.nav-link:hover::after { transform: scaleX(1); }

.enter { transition: transform .25s, box-shadow .25s; box-shadow: 0 6px 24px rgba(255, 0, 127, .25); }
.enter:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(255, 0, 127, .4); }
button:focus-visible, a:focus-visible { outline: 2px solid #ff007f; outline-offset: 4px; border-radius: 6px; }
</style>