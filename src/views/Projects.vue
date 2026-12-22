<template>
  <section id="projects" class="editorial-panel scroll-mt-24 space-y-8 rounded-3xl p-6 sm:p-8 md:p-12">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <span class="font-mono-ui mb-2 block text-xs uppercase tracking-widest text-[#ff007f]">// 03 — Selected Work</span>
        <h2 class="font-display text-4xl uppercase text-white md:text-5xl">Projects</h2>
      </div>
      <div class="font-mono-ui flex flex-wrap gap-2 text-[11px]" role="group" aria-label="Filter projects">
        <button
          v-for="category in projectFilters" :key="category.id" type="button" @click="setFilter(category.id)"
          class="rounded-full border px-3.5 py-2 transition-colors"
          :class="filter === category.id ? 'border-[#ff007f] bg-[#ff007f] text-white' : 'border-white/10 text-gray-300 hover:text-white'"
          :aria-pressed="filter === category.id"
        >{{ category.label }}</button>
      </div>
    </div>

    <p v-if="!filteredProjects.length" class="text-sm text-gray-400">No projects match this filter yet.</p>

    <div v-if="completedProjects.length" class="relative space-y-4">
      <div v-if="completedProjects.length > 3" class="flex items-center justify-center gap-3 md:hidden">
        <button
          type="button" aria-label="Previous completed projects" :disabled="galleryStart === 0"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-xl text-white transition-colors hover:border-[#ff007f] disabled:cursor-not-allowed disabled:opacity-40"
          @click="shiftGallery(-1)"
        >←</button>
        <span class="font-mono-ui text-[11px] text-gray-500">
          {{ galleryStart + 1 }}–{{ Math.min(galleryStart + 3, completedProjects.length) }} / {{ completedProjects.length }}
        </span>
        <button
          type="button" aria-label="Next completed projects" :disabled="galleryStart >= completedProjects.length - 3"
          class="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-xl text-white transition-colors hover:border-[#ff007f] disabled:cursor-not-allowed disabled:opacity-40"
          @click="shiftGallery(1)"
        >→</button>
      </div>

      <div ref="completedGrid" class="grid gap-4 md:grid-cols-6">
        <article
          v-for="project in visibleCompletedProjects" :key="project.id"
          role="button" tabindex="0"
          :aria-label="`Open project ${project.title}`"
          class="reveal project-reveal group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors hover:border-[#ff007f]/50 md:col-span-2"
          @click="openProject(project)"
          @keydown.enter.prevent="openProject(project)"
          @keydown.space.prevent="openProject(project)"
        >
          <div v-if="project.image" class="aspect-video overflow-hidden bg-black/50">
            <img
              :src="publicAsset(project.image)" :alt="project.imageAlt" loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>
          <div v-else class="flex aspect-video items-center justify-center bg-[#211b21] px-5">
            <span class="font-mono-ui text-center text-[10px] uppercase tracking-[0.2em] text-gray-500">Preview coming soon</span>
          </div>
          <div class="flex h-[19rem] flex-1 flex-col p-5 md:p-6">
            <div class="mb-3 flex h-8 shrink-0 items-center justify-between">
              <p class="font-mono-ui line-clamp-2 text-[11px] uppercase text-[#ff007f]">
                {{ project.tags.map(filterLabel).join(' · ') }}<template v-if="project.year"> · {{ project.year }}</template>
              </p>
            </div>
            <h3 class="font-display mb-3 h-[4.5rem] shrink-0 line-clamp-2 text-3xl uppercase leading-[0.95] text-white transition-colors group-hover:text-[#ff007f]">
              {{ project.title }}
            </h3>
            <p class="mb-4 h-[4.5rem] shrink-0 line-clamp-3 text-sm leading-relaxed text-gray-300">{{ project.shortLine }}</p>
            <p class="font-mono-ui mt-auto h-8 shrink-0 line-clamp-2 text-[11px] leading-relaxed text-gray-500">{{ project.cardStack || project.techStack.join(' · ') }}</p>
          </div>
        </article>
      </div>

      <div v-if="completedProjects.length > 3" class="pointer-events-none absolute inset-y-0 -left-5 -right-5 hidden md:block">
        <button
          type="button" aria-label="Previous completed projects" :disabled="galleryStart === 0"
          class="pointer-events-auto absolute left-0 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#151515]/90 text-xl text-white shadow-lg transition-colors hover:border-[#ff007f] disabled:cursor-not-allowed disabled:opacity-40"
          @click="shiftGallery(-1)"
        >←</button>
        <button
          type="button" aria-label="Next completed projects" :disabled="galleryStart >= completedProjects.length - 3"
          class="pointer-events-auto absolute right-0 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#151515]/90 text-xl text-white shadow-lg transition-colors hover:border-[#ff007f] disabled:cursor-not-allowed disabled:opacity-40"
          @click="shiftGallery(1)"
        >→</button>
      </div>
    </div>

    <div v-if="inProgressProjects.length" class="space-y-4">
      <h3 class="font-mono-ui text-xs uppercase tracking-[0.2em] text-[#ff007f]">In Progress</h3>
      <div ref="inProgressGrid" class="grid gap-4 md:grid-cols-6">
        <article
          v-for="project in inProgressProjects" :key="project.id"
          role="button" tabindex="0"
          :aria-label="`Open project ${project.title}`"
          class="reveal project-reveal group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors hover:border-[#ff007f]/50 md:col-span-2"
          @click="openProject(project)"
          @keydown.enter.prevent="openProject(project)"
          @keydown.space.prevent="openProject(project)"
        >
          <div v-if="project.image" class="aspect-video overflow-hidden bg-black/50">
            <img
              :src="publicAsset(project.image)" :alt="project.imageAlt" loading="lazy"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>
          <div v-else class="flex aspect-video items-center justify-center bg-[#211b21] px-5">
            <span class="font-mono-ui text-center text-[10px] uppercase tracking-[0.2em] text-gray-500">Preview coming soon</span>
          </div>
          <div class="flex h-[19rem] flex-1 flex-col p-5 md:p-6">
            <div class="mb-3 flex h-8 shrink-0 items-center justify-between">
              <p class="font-mono-ui line-clamp-2 text-[11px] uppercase text-[#ff007f]">
                {{ project.tags.map(filterLabel).join(' · ') }}<template v-if="project.year"> · {{ project.year }}</template>
              </p>
            </div>
            <h3 class="font-display mb-3 h-[4.5rem] shrink-0 line-clamp-2 text-3xl uppercase leading-[0.95] text-white transition-colors group-hover:text-[#ff007f]">
              {{ project.title }}
            </h3>
            <p class="mb-4 h-[4.5rem] shrink-0 line-clamp-3 text-sm leading-relaxed text-gray-300">{{ project.shortLine }}</p>
            <p class="font-mono-ui mt-auto h-8 shrink-0 line-clamp-2 text-[11px] leading-relaxed text-gray-500">{{ project.cardStack || project.techStack.join(' · ') }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>

  <div
    v-if="activeProject" ref="dialog" @click.self="closeProject"
    class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-6"
    role="dialog" aria-modal="true" :aria-label="activeProject.title"
  >
    <div class="relative my-auto w-full max-w-3xl space-y-8 rounded-3xl border border-white/20 bg-[#222225] p-6 shadow-2xl md:p-10">
      <button
        ref="closeBtn" type="button" @click="closeProject"
        class="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
      ><span aria-hidden="true">←</span> Back to projects</button>

      <div>
        <div class="mb-2 flex flex-wrap gap-2">
          <span v-for="tag in activeProject.tags" :key="tag" class="rounded-full border border-white/10 px-3 py-1 font-mono-ui text-[10px] uppercase tracking-wider text-gray-300">{{ filterLabel(tag) }}</span>
          <span v-if="activeProject.status === 'wip'" class="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 font-mono-ui text-[10px] uppercase tracking-wider text-amber-200">{{ activeProject.statusNote }}</span>
        </div>
        <h3 class="font-display mt-1 text-5xl uppercase text-white md:text-6xl">{{ activeProject.title }}</h3>
      </div>

      <div class="space-y-6">
        <div class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">Overview</h4>
          <p class="text-sm leading-relaxed text-gray-200 md:text-base">{{ activeProject.overview }}</p>
        </div>
        <div v-if="activeProject.keyFeatures?.length" class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">Key Features</h4>
          <ul class="list-inside list-disc space-y-1 text-sm text-gray-300">
            <li v-for="feature in activeProject.keyFeatures" :key="feature">{{ feature }}</li>
          </ul>
        </div>
        <div v-if="activeProject.contributions?.length" class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">My Contributions</h4>
          <ul class="list-inside list-disc space-y-1 text-sm text-gray-300">
            <li v-for="contribution in activeProject.contributions" :key="contribution">{{ contribution }}</li>
          </ul>
        </div>
        <div v-if="activeProject.focusAreas?.length" class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">Areas Demonstrated</h4>
          <div class="flex flex-wrap gap-2">
            <span v-for="area in activeProject.focusAreas" :key="area" class="rounded-full border border-[#a78bda]/30 bg-[#a78bda]/10 px-3 py-1 text-xs text-[#cbb8ed]">{{ area }}</span>
          </div>
        </div>
        <div v-if="activeProject.techStack?.length" class="space-y-2 pt-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">{{ activeProject.techStackTitle || 'Tech Stack' }}</h4>
          <div class="flex flex-wrap gap-2">
            <span v-for="tool in activeProject.techStack" :key="tool" class="font-mono-ui rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[#cbb8ed]">{{ tool }}</span>
          </div>
        </div>
        <div v-if="activeProject.credits" class="space-y-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">Credits</h4>
          <p class="text-sm text-gray-300">{{ activeProject.credits }}</p>
        </div>
        <div v-if="activeProject.document" class="space-y-4 pt-4">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">{{ activeProject.document.title }}</h4>
          <div class="h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-2">
            <object :data="publicAsset(activeProject.document.path)" type="application/pdf" class="h-full w-full rounded-xl">
              <div class="flex h-full flex-col items-center justify-center p-6 text-center text-gray-400">
                <p class="mb-2 text-xs">Your browser can't display this PDF inline.</p>
                <a :href="publicAsset(activeProject.document.path)" target="_blank" rel="noreferrer" class="text-xs font-bold text-[#ff007f] underline">Download the PDF instead</a>
              </div>
            </object>
          </div>
        </div>
        <div v-if="activeProject.images?.length" class="space-y-6 pt-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">Behind the Scenes (Canva)</h4>
          <figure v-for="image in activeProject.images" :key="image.path || image.caption" class="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-4">
            <div v-if="image.path" class="flex w-full items-center justify-center overflow-hidden rounded-xl bg-black/50 p-2">
              <img :src="publicAsset(image.path)" :alt="image.caption" loading="lazy" class="max-h-[400px] w-full rounded-lg object-contain shadow-lg" />
            </div>
            <figcaption class="font-mono-ui pt-1 text-center text-xs text-[#ff007f]">{{ image.caption }}</figcaption>
          </figure>
        </div>
        <div v-if="activeLinks.length" class="space-y-2 pt-2">
          <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">Project Links</h4>
          <div class="flex flex-wrap gap-3">
            <a
              v-for="link in activeLinks" :key="link.label" :href="link.url" target="_blank" rel="noreferrer"
              class="font-mono-ui rounded-xl border border-[#ff007f]/30 bg-[#ff007f]/20 px-3.5 py-2 text-xs text-[#ff007f] transition-colors hover:bg-[#ff007f]/30"
            >{{ link.label }} ↗</a>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between border-t border-white/10 pt-6">
        <span class="text-xs text-gray-500">Maliha Haque Portfolio</span>
        <button type="button" @click="closeProject" class="rounded-xl bg-[#ff007f] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#ff007f]/80">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { projectFilters, projects as projectData } from '../data/projects.js'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`
const route = useRoute()
const router = useRouter()
const filter = ref('all')
const activeProject = ref(null)
const closeBtn = ref(null)
const dialog = ref(null)
const completedGrid = ref(null)
const inProgressGrid = ref(null)
const galleryStart = ref(0)
const projects = projectData.slice().sort((a, b) => a.order - b.order)
const filteredProjects = computed(() => {
  if (filter.value === 'all') return projects
  return projects.filter((project) => project.tags.includes(filter.value))
})
const completedProjects = computed(() => filteredProjects.value.filter((project) => project.status === 'done'))
const inProgressProjects = computed(() => filteredProjects.value.filter((project) => project.status === 'wip'))
const visibleCompletedProjects = computed(() => completedProjects.value.slice(galleryStart.value, galleryStart.value + 3))
const activeLinks = computed(() => Object.values(activeProject.value?.links || {}).filter((link) => link?.url))
const filterLabel = (id) => projectFilters.find((category) => category.id === id)?.label || id

function shiftGallery(direction) {
  const lastStart = Math.max(0, completedProjects.value.length - 3)
  galleryStart.value = Math.min(lastStart, Math.max(0, galleryStart.value + direction))
}

function setFilter(id) {
  filter.value = id
  const query = { ...route.query }
  if (id === 'all') delete query.filter
  else query.filter = id
  router.replace({ path: route.path, hash: route.hash, query })
}

watch(() => route.query.filter, (value) => {
  const requested = typeof value === 'string' ? value : ''
  filter.value = projectFilters.some((category) => category.id === requested) ? requested : 'all'
}, { immediate: true })
watch(filter, () => {
  galleryStart.value = 0
})
watch(visibleCompletedProjects, async () => {
  await nextTick()
  completedGrid.value?.querySelectorAll('.project-reveal').forEach((card) => card.classList.add('in'))
}, { immediate: true })
watch(inProgressProjects, async () => {
  await nextTick()
  inProgressGrid.value?.querySelectorAll('.project-reveal').forEach((card) => card.classList.add('in'))
}, { immediate: true })

let lastFocus = null
function openProject(project) {
  lastFocus = document.activeElement
  activeProject.value = project
  nextTick(() => closeBtn.value?.focus({ preventScroll: true }))
}
function closeProject() {
  activeProject.value = null
  nextTick(() => lastFocus?.focus?.({ preventScroll: true }))
}

function onKeydown(event) {
  if (event.key === 'Escape' && activeProject.value) {
    closeProject()
    return
  }
  if (event.key !== 'Tab' || !activeProject.value) return

  const focusable = dialog.value?.querySelectorAll('a[href], button:not([disabled])')
  if (!focusable?.length) return
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})

watch(activeProject, (project) => {
  document.body.style.overflow = project ? 'hidden' : ''
})
</script>

<style scoped>
.project-reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity .7s cubic-bezier(.22, 1, .36, 1), transform .7s cubic-bezier(.22, 1, .36, 1), border-color .25s;
}
.project-reveal.in {
  opacity: 1;
  transform: none;
}
a:focus-visible, button:focus-visible, [tabindex]:focus-visible {
  outline: 2px solid #ff007f;
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .project-reveal { opacity: 1; transform: none; }
}
</style>
