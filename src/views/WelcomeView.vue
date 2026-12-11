<template>
  <div class="h-screen w-screen bg-[#121214] text-white overflow-hidden flex flex-col justify-between p-6 md:p-10 relative select-none">
    
    <!-- Ambient Background Glows -->
    <div class="absolute -top-32 -left-32 w-96 h-96 bg-[#ff007f]/20 rounded-full blur-[120px] pointer-events-none"></div>
    <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-[#764ba2]/20 rounded-full blur-[120px] pointer-events-none"></div>

    <!-- 1. CLEAN TOP NAVIGATION -->
    <header class="relative z-50 flex justify-between items-center text-xs font-bold tracking-widest uppercase border-b border-white/10 pb-4">
      <div class="flex gap-8 text-gray-300 w-full justify-between max-w-4xl mx-auto px-4">
        <router-link to="/portfolio" class="hover:text-[#ff007f] transition-colors">My Work</router-link>
        <router-link to="/portfolio" class="hover:text-[#ff007f] transition-colors">Skills</router-link>
        <router-link to="/portfolio" class="hover:text-[#ff007f] transition-colors">About</router-link>
        <router-link to="/portfolio" class="hover:text-[#ff007f] transition-colors">Contact</router-link>
      </div>
    </header>

    <!-- 2. MAGAZINE CENTERPIECE (NUR DAS SCHWEBENDE PORTRÄT OHNE KREIS) -->
    <main class="relative z-10 my-auto flex flex-col items-center justify-center text-center w-full max-w-6xl mx-auto pt-2">
      
      <div class="relative w-full flex flex-col items-center justify-center space-y-2">
        
        <!-- Script Header -->
        <span class="floating-script font-['Alex_Brush',cursive] text-5xl sm:text-7xl text-[#ff007f] drop-shadow-[0_0_15px_rgba(255,0,127,0.4)]">
          Welcome to Maliha's
        </span>

        <!-- Main Title -->
        <h1 class="text-6xl sm:text-9xl md:text-[11rem] font-['Bebas_Neue',sans-serif] tracking-wider uppercase leading-none text-white drop-shadow-2xl">
          PORTFOLIO
        </h1>

      </div>

      <!-- REINES PORTRÄT ALS KLICKBARES ELEMENT (OHNE RAHMEN/KREIS) -->
      <div class="relative z-30 mt-4 group cursor-pointer" @click="goToAbout" title="Click for Who Am I">
        
        <!-- Das Bild schwebend und direkt klickbar -->
        <div class="floating-avatar w-40 sm:w-48 md:w-56 h-auto overflow-hidden transition-transform duration-500 group-hover:scale-110 mx-auto">
          <img 
            src="../assets/portrait1.png" 
            alt="Maliha Haque" 
            class="w-full h-full object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] filter brightness-95 group-hover:brightness-105 transition-all"
          />
        </div>

        <!-- Hover-Hinweistext unter dem Bild -->
        <div class="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span class="bg-black/80 border border-[#ff007f]/50 text-xs font-mono text-[#ff007f] px-4 py-1.5 rounded-full shadow-lg">
            Click for Who Am I ↗
          </span>
        </div>

      </div>

    </main>

    <!-- 3. BOTTOM FOOTER BAR -->
    <footer class="relative z-30 flex justify-between items-center text-[11px] font-mono text-gray-400 border-t border-white/10 pt-4">
      <span>BERLIN, GERMANY</span>
      <span>HTW BERLIN // 6TH SEMESTER</span>
      <div class="flex gap-4 text-white font-bold">
        <a href="https://github.com" target="_blank" class="hover:text-[#ff007f] transition-colors">GH</a>
        <a href="https://linkedin.com" target="_blank" class="hover:text-[#ff007f] transition-colors">LN</a>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToAbout = () => {
  router.push({ path: '/portfolio', hash: '#about' })
}
</script>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
}

.floating-script {
  animation: float 6s ease-in-out infinite;
}

.floating-avatar {
  animation: float 4s ease-in-out infinite alternate;
}
</style>