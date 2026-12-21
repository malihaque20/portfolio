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

      <!-- COVER / HERO -->
      <header v-if="route.hash !== '#about'" class="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1b1b1e]">
        <!-- Chromatic Bodies Nod: Rot → Wärme → Blau → Mono -->
        <div class="flex h-1.5 w-full" aria-hidden="true">
          <span class="flex-1 bg-[#e5173f]"></span><span class="flex-1 bg-[#ff9d6c]"></span>
          <span class="flex-1 bg-[#4f7cff]"></span><span class="flex-1 bg-[#f2f2f7]"></span>
        </div>

        <div class="grid gap-8 p-6 sm:p-8 md:grid-cols-12 md:gap-6 md:p-12">
          <div class="relative z-10 flex flex-col justify-between md:col-span-7">
            <div class="reveal-load" style="--d:0ms">
              <span class="font-mono-ui text-[11px] uppercase tracking-[0.25em] text-gray-400">
                Portfolio <span class="text-[#ff007f]">/</span> 2026 <span class="text-[#ff007f]">/</span> Berlin
              </span>
            </div>

            <div class="my-8 md:my-10">
              <span class="reveal-load font-script block text-5xl leading-none text-[#ff007f] sm:text-6xl md:text-7xl" style="--d:120ms">
                hello, I'm
              </span>
              <h1 class="font-display mt-1 text-[clamp(6rem,21vw,12.5rem)] leading-[0.8] text-white md:text-[clamp(6rem,12.5vw,11rem)]">
                <span class="reveal-load block" style="--d:220ms">Maliha</span>
                <span class="reveal-load block outline-text" style="--d:340ms">Haque</span>
              </h1>
            </div>

            <div class="reveal-load" style="--d:480ms">
              <p class="max-w-md text-sm leading-relaxed text-gray-300 md:text-base">
                International Media and Computing student focused on front-end development, intuitive UI/UX design, and digital health.
              </p>
              <p class="font-mono-ui mt-4 text-[11px] uppercase tracking-widest text-gray-500">
                IMC · HTW Berlin · 6th Semester
              </p>
              <div class="mt-6 flex flex-wrap gap-3">
                <a href="#projects" class="pill pill-primary">See my work <span class="pill-dot">↓</span></a>
                <a href="#contact" class="pill pill-ghost">Get in touch</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- TICKER -->
      <div v-if="route.hash !== '#about'" class="relative -mx-4 overflow-hidden py-3 md:-mx-8" aria-hidden="true">
        <div class="ticker -rotate-1 bg-[#ff007f] py-2.5 text-black">
          <div class="ticker-track font-display flex w-max whitespace-nowrap text-2xl md:text-3xl">
            <span v-for="n in 2" :key="n" class="flex">
              <span v-for="w in tickerWords" :key="w + n" class="px-5">{{ w }} <span class="px-3">✦</span></span>
            </span>
          </div>
        </div>
      </div>

      <!-- 01 ABOUT -->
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
      <section id="skills" class="editorial-panel scroll-mt-24 rounded-3xl p-6 sm:p-8 md:p-12">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="font-mono-ui mb-2 block text-xs uppercase tracking-widest text-[#ff007f]">// 02 — Core Stack</span>
            <h2 class="font-display text-4xl uppercase text-white md:text-5xl">Tech &amp; Tools</h2>
          </div>
          <p class="max-w-xs text-sm text-gray-400">From code to layout: what I build with, and what I'm learning right now.</p>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="g in skillGroups" :key="g.title" v-reveal
            class="reveal rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            :style="{ borderTopColor: g.color, borderTopWidth: '2px' }"
          >
            <h3 class="font-mono-ui mb-4 flex items-center gap-2 text-[11px] uppercase tracking-widest text-gray-300">
              <span class="h-2 w-2 rounded-full" :style="{ background: g.color }"></span>{{ g.title }}
            </h3>
            <ul class="flex flex-wrap gap-1.5 text-xs">
              <li v-for="s in g.items" :key="s" class="chip rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-white">{{ s }}</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- 03 PROJECTS -->
      <section id="projects" class="editorial-panel scroll-mt-24 space-y-8 rounded-3xl p-6 sm:p-8 md:p-12">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="font-mono-ui mb-2 block text-xs uppercase tracking-widest text-[#ff007f]">// 03 — Selected Work</span>
            <h2 class="font-display text-4xl uppercase text-white md:text-5xl">Projects</h2>
          </div>
          <div class="font-mono-ui flex flex-wrap gap-2 text-[11px]" role="group" aria-label="Filter projects">
            <button
              v-for="c in categories" :key="c.key" type="button" @click="filter = c.key"
              class="rounded-full border px-3.5 py-2 transition-colors"
              :class="filter === c.key ? 'border-[#ff007f] bg-[#ff007f] text-white' : 'border-white/10 text-gray-300 hover:text-white'"
              :aria-pressed="filter === c.key"
            >{{ c.label }}</button>
          </div>
        </div>

        <div class="grid gap-4 md:grid-cols-6">
          <article
            v-for="(project, i) in filteredProjects" :key="project.title"
            v-reveal
            role="button" tabindex="0"
            :aria-label="`Open project ${project.title}`"
            class="reveal group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors hover:border-[#ff007f]/50 md:col-span-2"
            :class="i === 0 ? 'md:col-span-6! md:grid md:grid-cols-2' : ''"
            @click="openProject(project)"
            @keydown.enter.prevent="openProject(project)"
            @keydown.space.prevent="openProject(project)"
          >
            <div v-if="cover(project)" class="aspect-video overflow-hidden bg-black/50" :class="i === 0 ? 'md:aspect-auto md:min-h-[20rem]' : ''">
              <img
                :src="cover(project)" :alt="project.previewCaption || project.title" loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div class="flex flex-col p-5 md:p-6" :class="i === 0 ? 'md:p-10 md:justify-center' : ''">
              <div class="mb-3 flex items-center justify-between">
                <p class="font-mono-ui text-[11px] uppercase" :style="{ color: tagMeta(project.tag).color }">
                  {{ tagMeta(project.tag).label }} · {{ project.year }}
                </p>
                <span class="text-xs text-gray-500 transition-colors group-hover:text-[#ff007f]"><span :class="i === 0 ? '' : 'sr-only'">View details </span>↗</span>
              </div>
              <h3
                class="font-display mb-3 uppercase leading-[0.95] text-white transition-colors group-hover:text-[#ff007f]"
                :class="i === 0 ? 'text-5xl md:text-7xl' : 'text-3xl md:text-4xl'"
              >{{ project.title }}</h3>
              <p class="mb-4 text-sm leading-relaxed text-gray-300">{{ project.desc }}</p>
              <p class="font-mono-ui mt-auto text-[11px] leading-relaxed text-gray-500">{{ project.stack }}</p>
            </div>
          </article>
        </div>
      </section>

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

    <!-- PROJECT MODAL -->
    <div
      ref="dialog"
      v-if="activeProject" @click.self="closeProject"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-6"
      role="dialog" aria-modal="true" :aria-label="activeProject.title"
    >
      <div class="relative my-auto w-full max-w-3xl space-y-8 rounded-3xl border border-white/20 bg-[#222225] p-6 shadow-2xl md:p-10">
        <button
          ref="closeBtn" type="button" @click="closeProject"
          class="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
        ><span aria-hidden="true">←</span> Back to projects</button>

        <div>
          <span class="font-mono-ui text-xs uppercase tracking-widest" :style="{ color: tagMeta(activeProject.tag).color }">{{ tagMeta(activeProject.tag).label }} · {{ activeProject.year }}</span>
          <h3 class="font-display mt-1 text-5xl uppercase text-white md:text-6xl">{{ activeProject.title }}</h3>
        </div>

        <div class="space-y-6">
          <div class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Overview &amp; Impact</h4>
            <p class="text-sm leading-relaxed text-gray-200 md:text-base">{{ activeProject.longDesc }}</p>
          </div>
          <div v-if="activeProject.features?.length" class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Key Features</h4>
            <ul class="list-inside list-disc space-y-1 text-sm text-gray-300">
              <li v-for="feature in activeProject.features" :key="feature">{{ feature }}</li>
            </ul>
          </div>
          <div v-if="activeProject.contributions" class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// My Contributions</h4>
            <p class="text-sm text-gray-300">{{ activeProject.contributions }}</p>
          </div>
          <div v-if="activeProject.focusAreas?.length" class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Areas Demonstrated</h4>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="area in activeProject.focusAreas" :key="area"
                class="rounded-full border border-[#a78bda]/30 bg-[#a78bda]/10 px-3 py-1 text-xs text-[#cbb8ed]"
              >{{ area }}</span>
            </div>
          </div>
          <div v-if="activeProject.stack" class="space-y-2 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Tech Stack &amp; Tools</h4>
            <p class="font-mono-ui rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-[#a78bda]">{{ activeProject.stack }}</p>
          </div>
          <div v-if="activeProject.pdfUrl" class="space-y-4 pt-4">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// {{ activeProject.pdfTitle }}</h4>
            <div class="h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-2">
              <object :data="activeProject.pdfUrl" type="application/pdf" class="h-full w-full rounded-xl">
                <div class="flex h-full flex-col items-center justify-center p-6 text-center text-gray-400">
                  <p class="mb-2 text-xs">Your browser can't display this PDF inline.</p>
                  <a :href="activeProject.pdfUrl" target="_blank" rel="noreferrer" class="text-xs font-bold text-[#ff007f] underline">Download the PDF instead</a>
                </div>
              </object>
            </div>
          </div>
          <div v-if="activeProject.images?.length" class="space-y-6 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Screenshots &amp; Impressions</h4>
            <figure v-for="image in activeProject.images" :key="image.url || image.caption" class="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-4">
              <div v-if="image.url" class="flex w-full items-center justify-center overflow-hidden rounded-xl bg-black/50 p-2">
                <img :src="image.url" :alt="image.caption" loading="lazy" class="max-h-[400px] w-full rounded-lg object-contain shadow-lg" />
              </div>
              <figcaption class="font-mono-ui pt-1 text-center text-xs text-[#ff007f]">{{ image.caption }}</figcaption>
            </figure>
          </div>
          <div v-if="activeProject.links?.length" class="space-y-2 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Project Links</h4>
            <div class="flex flex-wrap gap-3">
              <a
                v-for="link in activeProject.links" :key="link.text" :href="link.url" target="_blank" rel="noreferrer"
                class="font-mono-ui rounded-xl border border-[#ff007f]/30 bg-[#ff007f]/20 px-3.5 py-2 text-xs text-[#ff007f] transition-colors hover:bg-[#ff007f]/30"
              >{{ link.text }} ↗</a>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-white/10 pt-6">
          <span class="text-xs text-gray-500">Maliha Haque Portfolio</span>
          <button type="button" @click="closeProject" class="rounded-xl bg-[#ff007f] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#ff007f]/80">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`
const portraitImage = publicAsset('images/me-hero-cutout.png')
const route = useRoute()
const year = new Date().getFullYear()
const filter = ref('All')
const activeProject = ref(null)
const closeBtn = ref(null)
const dialog = ref(null)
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

const skillGroups = [
  { title: 'Build', color: '#e5173f', items: ['Vue.js', 'Tailwind CSS', 'HTML & CSS', 'Git'] },
  { title: 'Design & Office', color: '#ff9d6c', items: ['Affinity Suite', 'Canva', 'Microsoft Office'] },
  { title: 'Also familiar with', color: '#4f7cff', items: ['Java', 'JavaScript', 'SQL', 'Python', 'PocketBase'] },
  { title: 'Exploring now', color: '#f2f2f7', items: ['WebXR', 'Medical data viz (Python)'] }
]

const categories = [
  { key: 'All', label: 'All' },
  { key: 'Both', label: 'Code + Design' },
  { key: 'Code', label: 'Code' },
  { key: 'Media', label: 'Media' },
  { key: 'UX', label: 'UX / HCI' }
]
const TAGS = {
  Both: { label: 'Code + Design', color: '#ff007f' },
  Media: { label: 'Media', color: '#ff007f' },
  Code: { label: 'Code', color: '#a78bda' },
  UX: { label: 'UX / HCI', color: '#6f95ff' }
}
const tagMeta = (tag) => TAGS[tag] || { label: tag, color: '#ff007f' }

const projects = [
  {
    title: 'Personal Portfolio',
    tag: 'Both',
    year: '2026',
    desc: 'A self-designed portfolio shaped from an original Canva concept into a responsive website through an AI-assisted development process.',
    longDesc: 'I created the initial visual direction in Canva and developed it into this portfolio through iterative front-end work. I use GitHub Copilot in VS Code, Claude, and Gemini to explore implementation options, troubleshoot issues, and refine the site. The design direction and final decisions are mine; I review and test suggestions before using them.',
    features: [
      'Original Canva concept alongside the finished, live portfolio to show the design-to-implementation process.',
      'Filterable project cards, detailed project views, and embedded project documents.',
      'AI literacy: directing AI tools, evaluating their suggestions, and refining the results.',
      'Technological literacy: building and troubleshooting a responsive frontend with Vue, Vite, and Tailwind CSS.'
    ],
    focusAreas: ['AI literacy', 'Technological literacy'],
    contributions: 'I created the original design concept in Canva and made the visual and implementation decisions. I use AI tools as development support, then review and test the changes I adopt.',
    stack: 'Vue 3 · Vite · Tailwind CSS · Canva · GitHub Copilot · Claude · Gemini',
    previewImage: publicAsset('images/inspo.png'),
    previewCaption: 'Initial portfolio design concept created in Canva',
    images: [
      { url: publicAsset('images/inspo.png'), caption: 'Initial visual direction created in Canva; the finished portfolio is the live site.' }
    ],
    links: [
      { text: 'Live Portfolio', url: 'https://malihaque20.github.io/portfolio/' },
      { text: 'GitHub Repository', url: 'https://github.com/malihaque20/portfolio' }
    ]
  },
  {
    title: 'ThesisManager',
    tag: 'Both',
    year: '2026',
    desc: 'Digital thesis management platform for HTW Berlin that connects students, supervisors, and administration in one workflow.',
    longDesc: 'Developed as a group project for HTW Berlin, ThesisManager is a digital thesis workflow system connecting students, supervisors, the examination board, and administration in one platform. It replaces fragmented communication and manual coordination with a role-based web application for applications, validation, guidance, and colloquium administration.',
    features: [
      'Single Sign-On (SSO) & Smart Routing: automatic login via the HTW account and role-specific dashboard routing.',
      'Role-specific dashboards for students, supervisors, and administration to manage requests and status updates more clearly.',
      'Automated email notifications for important changes, approvals, and deadlines.',
      'Dynamic PDF generation for forms and colloquium protocols based on live project data.',
      'Excel export support for administrative processing and local archiving.'
    ],
    contributions: 'ThesisManager was a group project. My responsibilities included logo design and front-end development for the welcome screen, login, and application form. I also managed the repository and contributed to the project documentation and presentation.',
    stack: 'Vue 3 · Vue Router · Tailwind CSS · PocketBase · OIDC / OAuth2 · Docker · CI/CD (HTW Server)',
    images: [
      { url: publicAsset('images/b5-logo.jpg'), caption: 'Official Project Logo & Branding' },
      { url: publicAsset('images/welcome-screen.png'), caption: 'Welcome Screen & Landing View' },
      { url: publicAsset('images/login-screen.png'), caption: 'Secure Authentication & SSO' },
      { url: publicAsset('images/student-view-before.png'), caption: 'Student Dashboard (Initial State)' },
      { url: publicAsset('images/student-view-after.png'), caption: 'Student Dashboard (Application Submitted)' },
      { url: publicAsset('images/pdf-ansicht.png'), caption: 'Dynamic PDF Generator View' },
      { url: publicAsset('images/sachbearbeiter-view.png'), caption: 'Administration / Management Dashboard' }
    ],
    pdfUrl: publicAsset('docs/b5-showtime.pdf'),
    pdfTitle: 'Official Presentation & Documentation (PDF)',
    links: [
      { text: 'IMI Showtime Project Page', url: 'https://showtime.f4.htw-berlin.de/ss26/bachelor/b5-digitalisierung-abschlussarbeitsmanagement/' },
      { text: 'GitLab Repository & Docs', url: 'https://gitlab.rz.htw-berlin.de/s0594623/b5' }
    ]
  },
  {
    title: 'Chromatic Bodies',
    tag: 'Media',
    year: 'Dec 2025 – Feb 2026',
    desc: 'A self-conceived fashion editorial magazine developed for an HTW Berlin elective, using color to shape a visual story about the body.',
    longDesc: 'Created for an AWE course at HTW Berlin in the 2025/26 winter semester, Chromatic Bodies is a self-conceived fashion and lifestyle editorial inspired by contemporary fashion magazines. Its visual narrative moves from closeness to warmth, distance, and finally essence, using color and image treatment to explore the body.',
    features: [
      'RED — Presence: closeness, pulse, physicality, and intensity.',
      'WARMTH — In Light: a transition into openness, skin, and warmth.',
      'BLUE — Distance: retreat, coolness, and observation.',
      'MONOCHROME — Form: reducing imagery to structure and silhouette, leaving the body as an abstract form.',
      'The four chapters create a progression from closeness to warmth, distance, and essence.'
    ],
    contributions: 'I developed the concept and visual storytelling, edited and retouched royalty-free imagery, created symbolic vector graphics such as hands and the Red String motif, and designed the final magazine layout.',
    stack: 'Affinity Photo · Affinity Designer · Affinity Publisher',
    previewImage: publicAsset('images/magazine-cover.png'),
    previewCaption: 'Chromatic Bodies magazine cover',
    pdfUrl: publicAsset('docs/magazin-chromatic-bodies.pdf'),
    pdfTitle: 'Complete Magazine / Editorial Booklet (PDF)',
    images: [
      { url: publicAsset('images/pixel-original.jpg'), caption: 'The unedited picture before using Affinity Photo' },
      { url: publicAsset('images/pixel-final.jpg'), caption: 'The final edited picture using Affinity Photo' },
      { url: publicAsset('images/screenshot-vektor-body.png'), caption: 'Making of the vector graphic "body", used in the cover' },
      { url: publicAsset('images/screenshot-vektor-hands.png'), caption: 'Making of the vector graphic "hands", used in blue' },
      { url: publicAsset('images/screenshot-vektor-red-string.png'), caption: 'Making of the vector graphic "red string", used in blue' }
    ],
    links: [
      { text: 'View project on LinkedIn', url: 'https://www.linkedin.com/in/maliha-haque-dev/details/projects/edit/forms/572752251/' }
    ]
  },
  {
    title: 'Buddoo',
    tag: 'Code',
    year: '2025',
    desc: 'A personal progress tracker combining flexible notes, daily tasks, focus sessions, and academic planning in one private workspace.',
    longDesc: 'The name Buddoo combines “Bud,” a symbol of growth and new beginnings, with “To-do,” representing structure and action. The idea is that every completed task helps something grow. Buddoo brings notes, task planning, progress tracking, focus tools, and an academic calendar together to support learning, personal development, and everyday organization.',
    features: [
      'Minimalist notes with bold and italic formatting, adjustable font and notepad size, category tags, and category filtering.',
      'Save notes locally and download them as PDFs.',
      'Daily to-do lists organized into morning, afternoon, and evening, with completed and pending tasks tracked.',
      'Pomodoro timer with focus and break cycles and customizable work intervals.',
      'Visual calendar for planning deadlines and tracking assignments.',
      'A distraction-free, mobile-friendly workflow with data stored on the device using localStorage.'
    ],
    contributions: 'Buddoo was a group project. I mainly contributed to the design and overall structure, with a primary focus on the homepage and responsibility for the notes section.',
    stack: 'HTML · JavaScript · CSS3 · Flexbox & Grid · Responsive Design · localStorage · JSON',
    images: [
      { url: publicAsset('images/b-home-screen.jpeg'), caption: 'Home page after login: overview and access to the main features' },
      { url: publicAsset('images/b-login.jpeg'), caption: 'Login interface where users enter their credentials' },
      { url: publicAsset('images/b-nav-main.jpeg'), caption: 'Main navigation bar for moving between sections' },
      { url: publicAsset('images/b-nav-small.jpeg'), caption: 'Responsive navigation bar (small screen)' },
      { url: publicAsset('images/b-notes.jpeg'), caption: 'Notes section: categories, text styles (bold / italic / larger font) and PDF export' },
      { url: publicAsset('images/b-pomodoro.jpeg'), caption: 'Pomodoro timer to support time management and focus during study sessions' },
      { url: publicAsset('images/b-events.jpeg'), caption: 'Events and calendar section for appointments and assignments' }
    ],
    pdfUrl: '',
    pdfTitle: '',
    links: [
      { text: 'Full Project Documentation', url: publicAsset('docs/buddoo-project-doc.pdf') },
      { text: 'GitHub Repository', url: 'https://github.com/Sophy408/BuddooWebApplication' }
    ]
  },
  {
    title: 'UX & HAX Evaluation: 115-KI-Chatbot Berlin',
    tag: 'UX',
    year: '2026',
    desc: 'Evaluation of Berlin’s public service AI chatbot against the 18 Microsoft HAX guidelines, paired with concrete UX redesign sketches.',
    longDesc: 'Conducted as a group project in Human-AI Interaction at HTW Berlin, this evaluation examines the 115-KI-Chatbot across all 18 Microsoft HAX guidelines and interaction phases. The goal was to assess reliability, transparency, error handling, and civic usability in a public-sector context and propose practical interface and prompt-level improvements.',
    features: [
      'Systematic audit across all 18 Microsoft HAX guidelines (Initially, During Interaction, When Wrong, Over Time) with ratings and concrete test dialogues.',
      'Identification of reactive vs. proactive behavior: strong session context retention and data minimization, but hidden entry points and unclear upfront capabilities.',
      'Redesign sketches for entry visibility, topic tiles, progressive disclosure, disambiguation quick-replies, and clearer scope/version transparency.',
      'Cross-group comparison and synthesis of recurring UX patterns across public administration chatbots.'
    ],
    contributions: 'Group project at HTW Berlin. I analyzed guidelines G1 (Make clear what the system can do), G7 (Support efficient invocation), and G12 (Remember recent interactions) with test cases, rationales, and HAX pattern proposals, and contributed to the presentation and overall synthesis.',
    stack: 'Microsoft HAX Guidelines · UX Evaluation · Interaction Design · Wireframe / UI Sketches',
    images: [
      // These captions are retained, but their corresponding source images are not present in public/images.
      { url: null, caption: 'Core Diagnosis: Reactive vs. Proactive Behavior' },
      { url: null, caption: 'Entry Point & Capability Clarity (G1 & G7)' },
      { url: null, caption: 'Session Context Retention Example (G12)' },
      { url: null, caption: 'Proposed Solution: Start Widget & Topic Tiles' },
      { url: null, caption: 'Proposed Solution: Disambiguation & Progressive Disclosure' }
    ],
    pdfUrl: publicAsset('docs/115-berlin-b-presentation.pdf'),
    pdfTitle: 'Presentation Summary (PDF)',
    links: []
  }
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

/* ---------- Projekte ---------- */
const filteredProjects = computed(() =>
  filter.value === 'All' ? projects : projects.filter((p) => p.tag === filter.value)
)
const cover = (p) => p.previewImage || p.images?.[0]?.url

let lastFocus = null
function openProject(project) {
  lastFocus = document.activeElement
  activeProject.value = project
  nextTick(() => closeBtn.value?.focus())
}
function closeProject() {
  activeProject.value = null
  nextTick(() => lastFocus?.focus?.())
}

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
function onKeydown(e) {
  if (e.key === 'Escape' && activeProject.value) {
    closeProject()
    return
  }
  if (e.key !== 'Tab' || !activeProject.value) return

  const focusable = dialog.value?.querySelectorAll('a[href], button:not([disabled])')
  if (!focusable?.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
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
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  revealIO?.disconnect()
  sectionIO?.disconnect()
  document.body.style.overflow = ''
})

watch(activeProject, (project) => {
  document.body.style.overflow = project ? 'hidden' : ''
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