<template>
  <div class="bg-[#121214] min-h-screen text-[#f2f2f7] overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif]">
    <router-view v-slot="{ Component }">
      <transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
html, body { background: #121214; scroll-behavior: smooth; }
::selection { background: #ff007f; color: #fff; }

.font-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.03em; }
.font-script  { font-family: 'Alex Brush', cursive; }
.font-mono-ui { font-family: 'JetBrains Mono', ui-monospace, monospace; }

/* Film-Grain über allem: vereinheitlicht Flächen und Bilder */
.grain::after {
  content: ''; position: fixed; inset: 0; z-index: 60; pointer-events: none; opacity: .07;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

/* Sanfter Seitenübergang */
.page-fade-enter-active, .page-fade-leave-active { transition: opacity .4s ease, transform .4s ease; }
.page-fade-enter-from { opacity: 0; transform: translateY(10px); }
.page-fade-leave-to   { opacity: 0; transform: translateY(-10px); }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
</style>