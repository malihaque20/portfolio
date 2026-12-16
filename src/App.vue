<template>
  <div class="min-h-screen overflow-x-hidden bg-[#171817] font-['Plus_Jakarta_Sans',sans-serif] text-[#f3e6d3]">
    <router-view v-slot="{ Component }">
      <transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style>
:root {
  --bg: #171817;
  --wood: #1e201e;
  --panel: #252523;
  --cream: #f3e6d3;
  --muted: #b9a58f;
  --magenta: #a34c5b;
  --gold: #c9a86b;
  --sage: #8ab29c;
  --line: rgba(243, 230, 211, .12);
}

html, body { background: #171817; scroll-behavior: smooth; }
::selection { background: #a34c5b; color: #fff; }

.font-display { font-family: 'Bebas Neue', sans-serif; letter-spacing: .03em; }
.font-script { font-family: 'Alex Brush', cursive; }
.font-mono-ui { font-family: 'JetBrains Mono', ui-monospace, monospace; }

.wood {
  background-color: #171817;
  background-image: radial-gradient(90% 60% at 50% 0%, rgba(166, 115, 93, .12), transparent 70%);
}

.ecg-draw { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ecg-pulse { stroke-dasharray: .06 1; stroke-dashoffset: .06; opacity: 0; }
.ecg.on .ecg-draw { animation: ecgdraw 2.4s cubic-bezier(.4, 0, .2, 1) forwards; }
.ecg.on .ecg-pulse { animation: ecgpulse 3.6s linear 2.6s infinite; opacity: 1; }
@keyframes ecgdraw { to { stroke-dashoffset: 0; } }
@keyframes ecgpulse { to { stroke-dashoffset: -1; } }

.page-fade-enter-active, .page-fade-leave-active { transition: opacity .3s ease; }
.page-fade-enter-from, .page-fade-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
</style>
