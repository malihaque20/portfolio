<template>
  <div class="wood relative min-h-screen text-[#f3e6d3]">
    <!-- NAV -->
    <nav class="fixed inset-x-0 top-0 z-40 border-b border-[#f3e6d3]/10 bg-[#150e0b]/80 backdrop-blur-md" aria-label="Sections">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 text-[10px] font-bold uppercase tracking-wider md:px-8 md:text-xs md:tracking-widest">
        <router-link to="/" class="text-[#b9a58f] transition-colors hover:text-white" aria-label="Back to Welcome">
          <span aria-hidden="true">←</span><span class="hidden sm:inline"> Welcome</span>
        </router-link>
        <div class="flex gap-3 sm:gap-6">
          <a
            v-for="s in sections" :key="s.id" :href="`#${s.id}`"
            class="transition-colors"
            :class="activeSection === s.id ? 'text-[#ff2d94]' : 'text-[#b9a58f] hover:text-white'"
            :aria-current="activeSection === s.id ? 'true' : undefined"
          >{{ s.label }}</a>
        </div>
      </div>
    </nav>

    <div class="mx-auto max-w-6xl px-4 pt-20 pb-16 md:px-8 md:pt-24">

        <!-- HERO -->
        <header class="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <div class="reveal-load flex flex-col justify-center md:col-span-7">
            <p class="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#b9a58f]">
              Berlin · IMC @ HTW Berlin · 6th semester
            </p>
            <p class="mt-9 text-sm font-medium uppercase tracking-[0.12em] text-[#ff8caf]">Hello, I'm</p>
            <h1 class="mt-2 text-[clamp(4rem,10vw,8rem)] font-bold leading-[0.9] tracking-[-0.065em]">
              Maliha <span class="text-[#ff8caf]">Haque</span>
            </h1>
            <p class="mt-7 max-w-xl text-lg leading-relaxed text-[#f3e6d3]/90 md:text-xl">
              International Media and Computing student focused on front-end development, intuitive UI/UX design, and digital health.
            </p>

            <ul class="mt-7 flex flex-wrap gap-x-6 gap-y-2 font-mono-ui text-[11px] uppercase tracking-wider text-[#b9a58f]">
              <li><span class="mr-2 text-[#7fd1a0]">01</span>Code · Vue · Tailwind · Git</li>
              <li><span class="mr-2 text-[#ff8caf]">02</span>Design · UI/UX · Affinity</li>
              <li><span class="mr-2 text-[#dba742]">03</span>E-Health · Medical data</li>
            </ul>

            <div class="mt-8 flex flex-wrap gap-3">
              <a href="#projects" class="pill pill-primary">See my work <span aria-hidden="true">↗</span></a>
              <a href="#contact" class="pill pill-ghost">Get in touch</a>
            </div>
          </div>

          <div class="reveal-load md:col-span-5" style="--d:180ms">
            <div class="arch mx-auto aspect-[4/5] w-full max-w-[23rem] overflow-hidden rounded-t-[12rem] rounded-b-2xl border border-white/10 p-2">
              <img src="../assets/portrait1.png" alt="Portrait of Maliha Haque" class="h-full w-full object-contain object-bottom" />
            </div>
          </div>
        </header>

        <div class="my-10 flex flex-wrap justify-center gap-x-7 gap-y-2 border-y border-[#f3e6d3]/10 py-4 font-mono-ui text-[10px] uppercase tracking-[0.16em] text-[#b9a58f] sm:gap-x-10 sm:text-xs">
          <span v-for="word in tickerWords" :key="word">{{ word }}</span>
        </div>

      <!-- ABOUT -->
      <section id="about" class="scroll-mt-24 rounded-2xl bg-[#f3e6d3] text-[#2a1a14]">
        <div class="space-y-10 p-6 sm:p-9 md:p-14">
          <p class="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#8b5a56]">About me</p>

          <p ref="stmt" class="max-w-4xl text-[clamp(1.75rem,4.2vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
            <span v-for="(w, i) in words" :key="i" ref="wordEls" class="word" :class="w.c ? 'w-' + w.c : ''">{{ w.t + ' ' }}</span>
          </p>

          <div class="grid gap-8 border-t border-[#2a1a14]/15 pt-8 md:grid-cols-12">
            <div class="space-y-4 md:col-span-7">
              <p class="text-sm leading-relaxed md:text-base">
                I'm Maliha, an International Media and Computing student at HTW Berlin. I work at the intersection of front-end development and UI/UX design, with a growing interest in digital health — this semester I'm exploring WebXR and Python-based medical data visualization.
              </p>
              <p class="text-sm leading-relaxed md:text-base">
                My strongest practical experience comes from major academic projects like <strong>ThesisManager</strong>, where I owned core UI/UX and front-end work end-to-end, from concept to a deployed, graded product.
              </p>
              <p class="text-sm leading-relaxed md:text-base">
                I value the international environment of my studies and I'm looking for my next opportunity to apply that at a company.
              </p>
            </div>

            <dl class="grid content-start gap-x-6 sm:grid-cols-2 md:col-span-5">
              <div v-for="f in facts" :key="f.k" class="border-b border-[#2a1a14]/15 py-3">
                <dt class="font-mono-ui text-[10px] uppercase tracking-widest text-[#8b5a56]">{{ f.k }}</dt>
                <dd class="mt-1 text-sm leading-relaxed">{{ f.v }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- SKILLS -->
      <section id="skills" class="scroll-mt-24 pt-20 md:pt-28">
        <p class="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#b9a58f]">Skills &amp; interests</p>
        <h2 class="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Code, design &amp; health</h2>

        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <article v-reveal class="reveal skill-card">
            <h3 class="text-lg font-semibold">Front-end development</h3>
            <ul class="mt-4 flex flex-wrap gap-2 text-xs">
              <li v-for="s in codeChips" :key="s" class="chip" style="--c:#7fd1a0">{{ s }}</li>
            </ul>
            <p class="font-mono-ui mt-6 text-[10px] uppercase tracking-widest text-[#b9a58f]">Also familiar with</p>
            <ul class="mt-2 flex flex-wrap gap-2 text-xs">
              <li v-for="s in codeAlso" :key="s" class="chip chip-soft" style="--c:#7fd1a0">{{ s }}</li>
            </ul>
          </article>

          <article v-reveal class="reveal skill-card">
            <h3 class="text-lg font-semibold">UI/UX &amp; visual design</h3>
            <div class="mt-4 flex gap-2" aria-label="Chromatic Bodies palette">
              <span v-for="p in palette" :key="p.n" class="h-5 w-5 rounded-full border border-white/20" :style="{ background: p.c }" :title="p.n"></span>
            </div>
            <ul class="mt-4 flex flex-wrap gap-2 text-xs">
              <li v-for="s in designChips" :key="s" class="chip" style="--c:#ff8caf">{{ s }}</li>
            </ul>
            <p class="mt-5 text-xs leading-relaxed text-[#f3e6d3]/65">From a logo for ThesisManager to a self-conceived fashion magazine, layout is half the story.</p>
          </article>

          <article v-reveal class="reveal skill-card">
            <h3 class="text-lg font-semibold">Digital health</h3>
            <EcgLine color="#dba742" class="mt-3 h-10 w-full" />
            <ul class="mt-4 flex flex-wrap gap-2 text-xs">
              <li v-for="s in healthChips" :key="s" class="chip" style="--c:#dba742">{{ s }}</li>
            </ul>
            <p class="mt-5 text-xs leading-relaxed text-[#f3e6d3]/65">Digital health and medical informatics are the direction I want my code and design to go in.</p>
          </article>
        </div>
      </section>

      <!-- PROJECTS -->
      <section id="projects" class="scroll-mt-24 space-y-8 pt-20 md:pt-28">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#b9a58f]">Selected work</p>
            <h2 class="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Projects</h2>
          </div>
          <div class="font-mono-ui flex flex-wrap gap-2 text-[11px]" role="group" aria-label="Filter projects">
            <button
              v-for="c in categories" :key="c.key" type="button" @click="filter = c.key"
              class="rounded-full border px-3.5 py-2 transition-colors"
              :class="filter === c.key ? 'border-[#e0147f] bg-[#e0147f] text-white' : 'border-[#f3e6d3]/15 text-[#f3e6d3]/70 hover:text-white'"
              :aria-pressed="filter === c.key"
            >{{ c.label }}</button>
          </div>
        </div>

        <div class="grid gap-5 md:grid-cols-6">
          <article
            v-for="(project, i) in filteredProjects" :key="project.title"
            v-reveal role="button" tabindex="0"
            :aria-label="`Open project ${project.title}`"
            class="reveal card group cursor-pointer overflow-hidden rounded-2xl bg-[#271a15] md:col-span-2"
            :class="i === 0 ? 'md:!col-span-6 md:grid md:grid-cols-2' : ''"
            @click="openProject(project)"
            @keydown.enter.prevent="openProject(project)"
            @keydown.space.prevent="openProject(project)"
          >
            <div class="relative aspect-video overflow-hidden bg-black/50" :class="i === 0 ? 'md:aspect-auto md:min-h-[20rem]' : ''">
              <img
                v-if="cover(project)" :src="cover(project)" :alt="project.previewCaption || project.title" loading="lazy"
                class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />
              <span class="font-mono-ui absolute left-3 top-3 rounded-full bg-[#150e0b]/80 px-3 py-1 text-[10px] uppercase tracking-widest backdrop-blur" :style="{ color: tagMeta(project.tag).color }">
                {{ tagMeta(project.tag).label }}
              </span>
            </div>
            <div class="flex flex-col p-5 md:p-6" :class="i === 0 ? 'md:justify-center md:p-10' : ''">
              <p class="font-mono-ui mb-2 text-[11px] uppercase tracking-wider text-[#b9a58f]">{{ project.year }}</p>
              <h3
                class="font-display mb-3 uppercase leading-[0.95] transition-colors group-hover:text-[#ff2d94]"
                :class="i === 0 ? 'text-5xl md:text-7xl' : 'text-3xl md:text-4xl'"
              >{{ project.title }}</h3>
              <p class="mb-4 text-sm leading-relaxed text-[#f3e6d3]/75">{{ project.desc }}</p>
              <p class="font-mono-ui mt-auto flex items-end justify-between gap-3 text-[11px] leading-relaxed text-[#b9a58f]">
                <span>{{ project.stack }}</span>
                <span class="shrink-0 text-base text-[#ff2d94] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true">↗</span>
              </p>
            </div>
          </article>

          <!-- Teaser: was gerade läuft -->
          <aside v-if="filter === 'All'" class="relative overflow-hidden rounded-2xl border border-[#dba742]/30 bg-[#211e18] p-6 md:col-span-6 md:p-8">
            <div class="relative">
              <p class="font-mono-ui text-[11px] uppercase tracking-widest text-[#dba742]">in the lab · this semester</p>
              <h3 class="font-display mt-1 text-4xl text-[#f3e6d3] md:text-5xl">Medical data viz &amp; WebXR</h3>
              <p class="mt-2 max-w-xl text-sm text-[#f3e6d3]/70">Exploring Python-based visualization of medical data and WebXR. Project write-up coming soon.</p>
            </div>
          </aside>
        </div>
      </section>

      <!-- EXPERIENCE -->
      <section id="experience" class="scroll-mt-24 pt-20 md:pt-28">
        <p class="font-mono-ui text-[11px] uppercase tracking-[0.16em] text-[#b9a58f]">Beyond the screen</p>
        <h2 class="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Work Experience</h2>
        <p class="mt-3 max-w-lg text-sm text-[#b9a58f]">Customer-facing roles in Berlin: communication, responsibility and calm under pressure.</p>
        <div class="mt-8">
          <div v-for="job in experience" :key="job.role" v-reveal class="reveal grid gap-2 border-t border-[#f3e6d3]/15 py-6 md:grid-cols-12 md:gap-4">
            <p class="font-display text-3xl text-[#dba742] md:col-span-4 md:text-4xl">{{ job.period }}</p>
            <div class="md:col-span-8">
              <h3 class="text-lg font-semibold">{{ job.role }} <span class="font-normal text-[#b9a58f]">— {{ job.org }}</span></h3>
              <p class="mt-1 text-sm leading-relaxed text-[#f3e6d3]/65">{{ job.desc }}</p>
            </div>
          </div>
          <div class="border-t border-[#f3e6d3]/15"></div>
        </div>
      </section>

      <!-- CONTACT -->
      <footer id="contact" class="relative mt-20 scroll-mt-24 overflow-hidden rounded-2xl border border-[#f3e6d3]/10 bg-[#1b1917] p-6 sm:p-8 md:mt-28 md:p-14">
        <p class="font-mono-ui relative text-[11px] uppercase tracking-[0.16em] text-[#b9a58f]">Contact</p>
        <h2 class="relative mt-2 text-5xl font-semibold tracking-tight sm:text-6xl">Let's talk</h2>
        <p class="relative mt-6 max-w-md text-sm leading-relaxed text-[#f3e6d3]/80">
          Open to job offers, internships, freelance collaborations, and interesting conversations about media, design, and medicine.
        </p>
        <a href="mailto:malihahaque04@gmail.com" class="relative mt-6 inline-block break-all text-xl font-semibold text-[#ff2d94] underline-offset-8 hover:underline md:text-3xl">malihahaque04@gmail.com</a>

        <div class="relative mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-[#f3e6d3]/10 pt-6 text-sm text-[#b9a58f]">
          <div class="space-y-1">
            <a href="https://linkedin.com/in/maliha-haque-dev" target="_blank" rel="noreferrer" class="block py-1 transition-colors hover:text-white">LinkedIn ↗</a>
            <a href="https://gitlab.rz.htw-berlin.de/s0594623/b5" target="_blank" rel="noreferrer" class="block py-1 transition-colors hover:text-white">GitLab ↗</a>
            <span class="block text-[11px] text-[#b9a58f]/70">private university repo — access on request</span>
          </div>
          <p class="font-mono-ui text-[11px]">© {{ year }} Maliha Haque · made in Berlin with <span class="text-[#e0147f]">♥</span></p>
        </div>
      </footer>
    </div>

    <!-- PROJECT MODAL -->

    <div
      v-if="activeProject" @click.self="closeProject"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-6"
      role="dialog" aria-modal="true" :aria-label="activeProject.title"
    >
      <div class="relative my-auto w-full max-w-3xl space-y-8 rounded-3xl border border-white/20 bg-[#241813] p-6 shadow-2xl md:p-10">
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
          <div v-if="activeProject.stack" class="space-y-2 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Tech Stack &amp; Tools</h4>
            <p class="font-mono-ui rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-[#7fd1a0]">{{ activeProject.stack }}</p>
          </div>
          <div v-if="activeProject.pdfUrl" class="space-y-4 pt-4">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// {{ activeProject.pdfTitle }}</h4>
            <div class="h-[550px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-2">
              <object :data="activeProject.pdfUrl" type="application/pdf" class="h-full w-full rounded-xl">
                <div class="flex h-full flex-col items-center justify-center p-6 text-center text-gray-400">
                  <p class="mb-2 text-xs">Your browser can't display this PDF inline.</p>
                  <a :href="activeProject.pdfUrl" target="_blank" rel="noreferrer" class="text-xs font-bold text-[#ff2d94] underline">Download the PDF instead</a>
                </div>
              </object>
            </div>
          </div>
          <div v-if="activeProject.images?.length" class="space-y-6 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Screenshots &amp; Impressions</h4>
            <figure v-for="image in activeProject.images" :key="image.url" class="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-4">
              <div class="flex w-full items-center justify-center overflow-hidden rounded-xl bg-black/50 p-2">
                <img :src="image.url" :alt="image.caption" loading="lazy" class="max-h-[400px] w-full rounded-lg object-contain shadow-lg" />
              </div>
              <figcaption class="font-mono-ui pt-1 text-center text-xs text-[#ff2d94]">{{ image.caption }}</figcaption>
            </figure>
          </div>
          <div v-if="activeProject.links?.length" class="space-y-2 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Project Links</h4>
            <div class="flex flex-wrap gap-3">
              <a
                v-for="link in activeProject.links" :key="link.text" :href="link.url" target="_blank" rel="noreferrer"
                class="font-mono-ui rounded-xl border border-[#e0147f]/30 bg-[#e0147f]/20 px-3.5 py-2 text-xs text-[#ff2d94] transition-colors hover:bg-[#e0147f]/30"
              >{{ link.text }} ↗</a>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-white/10 pt-6">
          <span class="text-xs text-gray-500">Maliha Haque Portfolio</span>
          <button type="button" @click="closeProject" class="rounded-xl bg-[#e0147f] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#e0147f]/80">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import EcgLine from './EcgLine.vue'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`
const year = new Date().getFullYear()
const filter = ref('All')
const activeProject = ref(null)
const closeBtn = ref(null)
const activeSection = ref('')

/* ---------- Inhalte ---------- */
const sections = [
  { id: 'about', label: 'Who Am I' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Work' },
  { id: 'contact', label: 'Contact' }
]

const tickerWords = ['Code', 'Design', 'E-Health', 'Vue 3', 'Affinity', 'Medical Data Viz']

// c = Lane-Farbe: code (grün), design (magenta), health (gold)
const words = [
  { t: 'I' }, { t: 'write' }, { t: 'the' }, { t: 'code,', c: 'code' }, { t: 'I' }, { t: 'design' }, { t: 'the' },
  { t: 'look,', c: 'design' }, { t: 'and' }, { t: "I'm" }, { t: 'building' }, { t: 'towards' },
  { t: 'health', c: 'health' }, { t: 'tech', c: 'health' }, { t: 'people' }, { t: 'actually' }, { t: 'want' }, { t: 'to' }, { t: 'use.' }
]

const facts = [
  { k: 'Based in', v: 'Berlin, Germany' },
  { k: 'Studying', v: 'IMC · 6th semester' },
  { k: 'Exploring now', v: 'WebXR & Python-based medical data visualization' },
  { k: 'Open to', v: 'Jobs, internships & freelance' }
]

const codeChips = ['Vue.js', 'Tailwind CSS', 'HTML & CSS', 'Git']
const codeAlso = ['Java', 'JavaScript', 'SQL', 'Python', 'PocketBase', 'Microsoft Office']
const designChips = ['Affinity Suite', 'Canva', 'UI / UX Design', 'Editorial Layout', 'Branding']
const healthChips = ['Digital Health', 'Medical Data Viz (Python)', 'WebXR (exploring)']
const palette = [
  { n: 'Red', c: '#e5173f' }, { n: 'Warmth', c: '#ff9d6c' }, { n: 'Blue', c: '#4f7cff' }, { n: 'Mono', c: '#f2f2f7' }
]
const categories = [
  { key: 'All', label: 'All' },
  { key: 'Both', label: 'Code + Design' },
  { key: 'Code', label: 'Code' },
  { key: 'Media', label: 'Design / Media' },
  { key: 'UX', label: 'UX / HCI' }
]
const TAGS = {
  Both: { label: 'Code + Design', color: '#ff2d94' },
  Media: { label: 'Design / Media', color: '#ff2d94' },
  Code: { label: 'Code', color: '#7fd1a0' },
  UX: { label: 'UX / HCI', color: '#dba742' }
}
const tagMeta = (tag) => TAGS[tag] || { label: tag, color: '#ff2d94' }

const projects = [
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
      { url: publicAsset('images/hax-115-diagnosis.png'), caption: 'Core Diagnosis: Reactive vs. Proactive Behavior' },
      { url: publicAsset('images/hax-115-entry-g1-g7.png'), caption: 'Entry Point & Capability Clarity (G1 & G7)' },
      { url: publicAsset('images/hax-115-context-g12.png'), caption: 'Session Context Retention Example (G12)' },
      { url: publicAsset('images/hax-115-solution-tiles.png'), caption: 'Proposed Solution: Start Widget & Topic Tiles' },
      { url: publicAsset('images/hax-115-solution-disclosure.png'), caption: 'Proposed Solution: Disambiguation & Progressive Disclosure' }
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
function onKeydown(e) { if (e.key === 'Escape') closeProject() }

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  updateStatement()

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
.arch {
  background:
    radial-gradient(90% 60% at 50% 12%, rgba(255, 231, 220, .22), transparent 64%),
    linear-gradient(160deg, #413537 0%, #292423 55%, #222321 100%);
}

@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.reveal-load { animation: rise .9s cubic-bezier(.22, 1, .36, 1) both; animation-delay: var(--d, 0ms); }

.reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s cubic-bezier(.22, 1, .36, 1), transform .7s cubic-bezier(.22, 1, .36, 1), box-shadow .3s; }
.reveal.in { opacity: 1; transform: none; }

.word { opacity: .16; }
.w-code   { color: #17794a; }
.w-design { color: #c4106c; }
.w-health { color: #a8741a; }

.chip {
  border-radius: 999px; padding: .3rem .7rem; color: var(--c);
  border: 1px solid color-mix(in srgb, var(--c) 40%, transparent);
  background: color-mix(in srgb, var(--c) 12%, transparent); transition: background .2s;
}
.chip-soft { color: rgba(243, 230, 211, .8); background: rgba(243, 230, 211, .06); border-color: rgba(243, 230, 211, .12); }
.chip:hover { background: color-mix(in srgb, var(--c) 28%, transparent); }

.skill-card {
  border: 1px solid rgba(243, 230, 211, .12);
  border-radius: 1rem;
  background: rgba(255, 255, 255, .035);
  padding: 1.25rem;
}
.card { box-shadow: 0 1px 0 rgba(243, 230, 211, .06) inset; }
.card:hover { box-shadow: 0 12px 30px rgba(0, 0, 0, .2); transform: translateY(-2px); }
.reveal.in.card { transition: transform .3s ease, box-shadow .3s ease; }

.pill { display: inline-flex; align-items: center; gap: .75rem; border-radius: 999px; padding: .8rem 1.4rem; font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; transition: transform .25s, background .25s, border-color .25s; }
.pill:hover { transform: translateY(-2px); }
.pill-primary { background: #a34c5b; color: #fff; }
.pill-primary:hover { background: #873d4a; }
.pill-ghost { border: 1px solid rgba(243, 230, 211, .3); color: #f3e6d3; }
.pill-ghost:hover { border-color: #ff8caf; }

a:focus-visible, button:focus-visible, [tabindex]:focus-visible { outline: 2px solid #ff8caf; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; }
}
</style>