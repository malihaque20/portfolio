<template>
  <div class="grain main-page relative min-h-screen bg-[#151313] text-[#f5efe9]">
    <!-- NAV -->
    <nav
      class="fixed inset-x-0 top-0 z-40 border-b border-black/10 bg-[#f7f4ef] text-black shadow-[0_2px_16px_rgba(0,0,0,.12)]"
      aria-label="Sections"
    >
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 text-[10px] font-bold uppercase tracking-wider md:px-8 md:text-xs md:tracking-widest">
        <router-link to="/" class="welcome-back text-gray-700 transition-colors hover:text-[#a83250]" aria-label="Back to Welcome">
          <span aria-hidden="true">←</span><span class="hidden sm:inline"> Welcome</span>
        </router-link>
        <div class="main-nav-links flex min-w-0 gap-4 overflow-x-auto sm:gap-6 md:gap-8">
          <a
            v-for="s in sections" :key="s.id" :href="`#${s.id}`"
            class="navlink shrink-0 py-1 transition-colors"
            :class="activeSection === s.id ? 'text-[#a83250]' : 'text-black/75 hover:text-[#a83250]'"
            :aria-current="activeSection === s.id ? 'true' : undefined"
          >{{ s.label }}</a>
        </div>
      </div>
    </nav>

    <div class="mx-auto max-w-6xl space-y-6 px-4 pt-20 pb-16 md:px-8 md:pt-24">


      <!--HERO/ 01 ABOUT -->
      <section id="about" class="scroll-mt-24 space-y-10 rounded-3xl border border-white/10 bg-[#1b1b1e] p-6 sm:p-8 md:p-12">
        <span class="who-star who-star-right" aria-hidden="true">★</span>
        <span class="about-kicker font-mono-ui block text-center text-xs uppercase tracking-[0.24em] text-[#e2a2b9]">// 01 — Who Am I</span>

        <div class="notebook mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2">
          <div class="nb-left relative">
            <img
              :src="publicAsset('images/notebook-left-page.png')"
              alt="Notebook page with MALIHA title, portrait and spiral binding"
              class="block h-auto w-full"
            />
            <span class="who-star who-star-left" aria-hidden="true">★</span>
          </div>
          <div class="nb-right nb-box flex h-full flex-col justify-center border-[5px] border-black bg-[#a83857] px-[clamp(1rem,2vw,2.5rem)] py-[clamp(1rem,2vw,2.5rem)] font-serif text-[#fff8f1]">
            <p class="text-[clamp(0.875rem,1.25vw,1.5rem)] font-semibold leading-[1.4]">
              I'm Maliha, an International Media and Computing student at HTW Berlin. I'm passionate about the intersection of tech, design and digital health — and turning thoughtful ideas into useful digital experiences.
            </p>
            <p class="mt-[clamp(0.75rem,1.4vw,1.75rem)] text-[clamp(0.8rem,1.1vw,1.25rem)] font-bold italic leading-[1.4]">
              I combine technical thinking with creative problem-solving, exploring front-end development, UI/UX and emerging technologies.
            </p>
            <div class="mt-[clamp(0.75rem,1.4vw,1.75rem)] space-y-[clamp(0.4rem,0.6vw,0.75rem)] border-t border-white/30 pt-[clamp(0.75rem,1vw,1.25rem)] text-right text-[clamp(0.8rem,1.1vw,1.25rem)] font-bold italic">
              <p><span class="not-italic">Based in:</span> Berlin, Germany</p>
              <p><span class="not-italic">Seeking:</span> Internship from April 2027</p>
            </div>
          </div>
        </div>

        <span class="font-mono-ui block text-xs uppercase tracking-widest text-[#ff007f]">// 01 — Who Am I</span>

        <p ref="stmt" class="max-w-5xl text-[clamp(1.75rem,4.4vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.02em]">
          <span v-for="(w, i) in words" :key="i" ref="wordEls" class="word" :class="w.hl ? 'text-[#ff007f]' : 'text-white'">{{ w.t + ' ' }}</span>
        </p>

        <div class="grid gap-8 border-t border-white/10 pt-8 md:grid-cols-12">
          <div class="space-y-4 md:col-span-7">
            <p class="text-sm leading-relaxed text-gray-300 md:text-base">
              I'm Maliha, an International Media and Computing student at HTW Berlin. I work at the intersection of front-end development and UI/UX design, with a growing interest in digital health — this semester I'm exploring WebXR and Python-based medical data visualization.
            </p>
            <p class="text-sm leading-relaxed text-gray-300 md:text-base">
              My strongest practical experience comes from major academic projects like <strong class="text-white">ThesisManager</strong>, where I owned core UI/UX and front-end work end-to-end, from concept to a deployed, graded product.
            </p>
            <p class="text-sm leading-relaxed text-gray-300 md:text-base">
              I value the international environment of my studies and I'm looking for my next opportunity to apply that at a company.
            </p>
          </div>

          <dl class="grid grid-cols-2 gap-3 md:col-span-5">
            <div v-for="f in facts" :key="f.k" class="rounded-2xl border border-white/10 bg-white/[0.03] p-4" :class="f.wide ? 'col-span-2' : ''">
              <dt class="font-mono-ui text-[10px] uppercase tracking-widest text-gray-500">{{ f.k }}</dt>
              <dd class="mt-1 text-sm text-white">{{ f.v }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- 02 SKILLS -->
      <SkillsPage />

      <Projects />

      <!-- 04 EXPERIENCE -->
      <section id="experience" class="editorial-panel scroll-mt-24 rounded-3xl p-6 sm:p-8 md:p-12">
        <span class="font-mono-ui mb-2 block text-xs uppercase tracking-widest text-[#ff007f]">// 04 — Work Experience</span>
        <h2 class="font-display text-4xl uppercase text-white md:text-5xl">Beyond the screen</h2>
        <p class="mt-3 max-w-lg text-sm text-gray-400">Customer-facing roles in Berlin: communication, responsibility and calm under pressure.</p>
        <div class="mt-6">
          <div
            v-for="(job, index) in experience" :key="job.role" v-reveal
            class="reveal grid gap-2 py-6 md:grid-cols-12 md:gap-3" :class="index !== 0 ? 'border-t border-white/10' : 'border-t border-white/10'"
          >
            <p class="font-mono-ui text-sm text-gray-400 md:col-span-3">{{ job.period }}</p>
            <div class="md:col-span-9">
              <h3 class="text-lg font-semibold text-white">{{ job.role }} <span class="font-normal text-gray-400">— {{ job.org }}</span></h3>
              <p class="mt-1 text-sm leading-relaxed text-gray-400">{{ job.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 05 OFF-DUTY -->
      <section id="outside-work" class="editorial-panel scroll-mt-24 rounded-3xl p-6 sm:p-8 md:p-12">
        <span class="font-mono-ui mb-2 block text-xs uppercase tracking-widest text-[#d66a88]">// 05 — Off-Duty</span>
        <div class="grid gap-7 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <h2 class="font-display text-5xl uppercase leading-[.9] text-white md:text-7xl">Curiosity<br /><span class="outline-text">unbound</span></h2>
          <p class="max-w-xl text-sm leading-relaxed text-gray-300 md:justify-self-end md:text-base">
            Beyond the everyday interface: editorial worlds, emerging tech and the ways digital health can make a difference. A little space for ideas that keep me curious.
          </p>
        </div>
        <div class="mt-7 flex flex-wrap gap-2">
          <span v-for="interest in offDutyInterests" :key="interest" class="off-duty-tag">{{ interest }}</span>
        </div>
      </section>

      <!-- 06 CONTACT -->
      <footer id="contact" class="editorial-panel relative scroll-mt-24 overflow-hidden rounded-3xl p-6 sm:p-8 md:p-12">
        <span class="font-mono-ui mb-3 block text-xs uppercase tracking-widest text-[#ff007f]">// 06 — Get in Touch</span>
        <h2 class="font-display text-[clamp(4rem,14vw,10rem)] uppercase leading-[0.85] text-white">Let's <span class="outline-text">talk</span></h2>
        <p class="mt-6 max-w-md text-sm leading-relaxed text-gray-300">
          Open to job offers, internships, freelance collaborations, and interesting conversations about media, design, and medicine.
        </p>
        <a
          href="mailto:malihahaque04@gmail.com"
          class="mt-6 inline-block break-all text-xl font-semibold text-[#ff007f] underline-offset-8 hover:underline md:text-3xl"
        >malihahaque04@gmail.com</a>

        <div class="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-6 text-sm text-gray-400">
          <div class="space-y-1">
            <a href="https://linkedin.com/in/maliha-haque-dev" target="_blank" rel="noreferrer" class="block py-1 transition-colors hover:text-white">LinkedIn ↗</a>
            <a href="https://gitlab.rz.htw-berlin.de/s0594623/b5" target="_blank" rel="noreferrer" class="block py-1 transition-colors hover:text-white">GitLab ↗</a>
            <span class="block text-[11px] text-gray-500">private university repo — access on request</span>
          </div>
          <p class="font-mono-ui text-[11px] text-gray-500">© {{ year }} Maliha Haque · Berlin</p>
        </div>
      </footer>
    </div>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import SkillsPage from './SkillsPage.vue'
import Projects from './Projects.vue'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`
const portraitImage = publicAsset('images/me-hero-cutout.png')
const route = useRoute()
const year = new Date().getFullYear()
const activeSection = ref('')

/* ---------- Inhalte ---------- */
const sections = [
  { id: 'about', label: 'Who Am I' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Jobs' },
  { id: 'outside-work', label: 'Off-Duty' }
]

const tickerWords = ['Front-end', 'UI / UX', 'Digital Health', 'WebXR', 'Editorial Design', 'Vue 3']
const offDutyInterests = ['Editorial design', 'WebXR experiments', 'Digital health', 'Creative technology']

const statement = [
  { t: 'I' }, { t: 'design' }, { t: 'and' }, { t: 'build' }, { t: 'interfaces' }, { t: 'that' }, { t: 'feel' },
  { t: 'considered:', hl: true }, { t: 'front-end' }, { t: 'code,' }, { t: 'editorial', hl: true }, { t: 'detail', hl: true },
  { t: 'and' }, { t: 'a' }, { t: 'growing' }, { t: 'eye' }, { t: 'for' }, { t: 'digital', hl: true }, { t: 'health.', hl: true }
]
const words = statement

const facts = [
  { k: 'Based in', v: 'Berlin, Germany' },
  { k: 'Studying', v: 'IMC · 6th semester' },
  { k: 'Exploring now', v: 'WebXR & Python-based medical data visualization', wide: true },
  { k: 'Open to', v: 'Jobs, internships & freelance', wide: true }
]

const experience = [
  {
    period: '05/2026 — Present',
    role: 'Event Staff, Service & Security',
    org: 'B.E.S.T., Berlin',
    desc: 'Entry checks, accreditation, and guest support at large events; de-escalated conflicts and enforced safety standards under pressure.'
  },
  {
    period: '03/2025 — 10/2025',
    role: 'Sales Assistant & Service Staff',
    org: 'Yoli, Berlin',
    desc: 'Customer advice, cash handling, and preparation of specialty products; supported onboarding and selection of new team members.'
  },
  {
    period: '09/2023 — 10/2024',
    role: 'Retail Assistant',
    org: 'Smil GmbH, Berlin',
    desc: 'Customer advice and checkout; ran the store independently during shifts.'
  }
]

/* ---------- Scroll-Effekte ---------- */
const stmt = ref(null)
const wordEls = ref([])
let ticking = false
const reduceMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function updateStatement() {
  ticking = false
  const el = stmt.value
  if (!el || !wordEls.value.length) return
  const r = el.getBoundingClientRect()
  const vh = window.innerHeight
  const p = reduceMotion ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height)))
  const n = wordEls.value.length
  wordEls.value.forEach((s, i) => {
    const a = i / n - 0.12, b = i / n + 0.04
    const t = Math.min(1, Math.max(0, (p - a) / (b - a)))
    s.style.opacity = (0.16 + 0.84 * t).toFixed(3)
  })
}
function onScroll() {
  if (!ticking) { ticking = true; requestAnimationFrame(updateStatement) }
}

// v-reveal: Karten/Zeilen blenden beim Scrollen ein
let revealIO = null
const vReveal = {
  mounted(el) { revealIO?.observe(el) }
}

let sectionIO = null
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  updateStatement()
  if (route.hash) {
    const target = document.getElementById(route.hash.slice(1))
    if (target) {
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - 72, behavior: 'auto' })
    }
  }

  revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target) } })
  }, { threshold: 0.12 })
  document.querySelectorAll('.reveal').forEach((el) => revealIO.observe(el))

  sectionIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) activeSection.value = e.target.id })
  }, { rootMargin: '-45% 0px -50% 0px' })
  sections.forEach((s) => { const el = document.getElementById(s.id); if (el) sectionIO.observe(el) })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  revealIO?.disconnect()
  sectionIO?.disconnect()
  document.body.style.overflow = ''
})
</script>

<style scoped>
.outline-text { color: transparent; -webkit-text-stroke: 1.5px #fff; }

/* Bogen-Portrait: Rot → Blau Verlauf als Hommage an "Chromatic Bodies" */
.arch {
  position: relative; overflow: hidden; border-radius: 999px 999px 24px 24px;
  background: linear-gradient(165deg, #e5173f 0%, #7b1f6e 48%, #1d2a6b 100%);
  border: 1px solid rgba(255, 255, 255, .15);
}

/* Load-Choreografie */
@keyframes rise { from { opacity: 0; transform: translateY(24px); filter: blur(8px); } to { opacity: 1; transform: none; filter: blur(0); } }
.reveal-load { animation: rise .9s cubic-bezier(.22, 1, .36, 1) both; animation-delay: var(--d, 0ms); }

/* Scroll-Reveal */
.reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s cubic-bezier(.22, 1, .36, 1), transform .7s cubic-bezier(.22, 1, .36, 1), border-color .25s; }
.reveal.in { opacity: 1; transform: none; }

.word { opacity: .16; }

/* Ticker */
@keyframes marquee { to { transform: translateX(-50%); } }
.ticker-track { animation: marquee 28s linear infinite; }

/* Buttons */
.pill { display: inline-flex; align-items: center; gap: .75rem; border-radius: 999px; padding: .8rem 1.4rem; font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; transition: transform .25s, background .25s, border-color .25s; }
.pill:hover { transform: translateY(-2px); }
.pill-primary { background: #ff007f; color: #fff; }
.pill-primary:hover { background: #ff2a96; }
.pill-dot { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border-radius: 999px; background: #fff; color: #ff007f; }
.pill-ghost { border: 1px solid rgba(255, 255, 255, .25); color: #fff; }
.pill-ghost:hover { border-color: #ff007f; }

.chip { transition: background .2s, border-color .2s; }
.chip:hover { background: rgba(255, 0, 127, .2); border-color: rgba(255, 0, 127, .5); }

a:focus-visible, button:focus-visible, [tabindex]:focus-visible { outline: 2px solid #ff007f; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; }
  .ticker-track { animation: none; }
}

.main-page > div {
  max-width: 80rem;
}

.main-page nav[aria-label="Sections"] > div {
  max-width: 80rem;
}

.main-page nav[aria-label="Sections"] .welcome-back {
  flex: none;
  white-space: nowrap;
}

.main-page nav[aria-label="Sections"] .welcome-back span:first-child {
  display: none;
}

.main-page nav[aria-label="Sections"] .welcome-back span:last-child {
  display: inline;
}

.main-page nav[aria-label="Sections"] .welcome-back::before {
  content: "← ";
}

.main-page #about {
  position: relative;
  background: transparent;
  border: 0;
  padding-left: 1rem;
  padding-right: 1rem;
}

.main-page #about > :not(.about-kicker):not(.notebook):not(.who-star) {
  display: none;
}

.who-star {
  position: absolute;
  z-index: 30;
  color: #fff;
  font-size: clamp(4.5rem, 9vw, 8rem);
  line-height: 1;
  -webkit-text-stroke: 3px #090909;
  paint-order: stroke fill;
  filter: drop-shadow(2px 3px 0 #090909);
}

.who-star-left {
  top: 79%;
  left: 0;
  transform: translate(-40%, -50%) rotate(-8deg);
}

.who-star-right {
  right: 0;
  top: 3.5rem;
  transform: rotate(9deg);
}

.editorial-panel {
  border: 1px solid rgba(247, 232, 220, .2);
  background: #211b1d;
  box-shadow: 0 12px 36px rgba(0, 0, 0, .18);
}

.off-duty-tag {
  border: 1px solid rgba(226, 162, 185, .35);
  border-radius: 999px;
  background: rgba(168, 50, 80, .15);
  padding: .55rem .9rem;
  color: #f1cbd7;
  font-size: .75rem;
  letter-spacing: .04em;
}

@media (max-width: 639px) {
  .main-page nav[aria-label="Sections"] > div {
    align-items: flex-start;
  }

  .main-page nav[aria-label="Sections"] .main-nav-links {
    width: 100%;
    padding-bottom: .15rem;
    scrollbar-width: none;
  }

  .main-page nav[aria-label="Sections"] .main-nav-links::-webkit-scrollbar {
    display: none;
  }

  .who-star {
    font-size: 4.5rem;
  }

  .who-star-right {
    right: -1.1rem;
    top: 3rem;
  }
}

</style>