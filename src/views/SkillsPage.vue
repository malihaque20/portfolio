<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import SkillCard from '../components/SkillCard.vue'
import { skills } from '../data/skills.js'

const deckOrder = ['ai', 'health', 'design', 'code']
const fanAngles = [-24, -9, 6, 21]
const pileAngles = [-4, 2, -2]
const pileScaleRatio = 0.64
const pileOverlap = 0.18
const skillById = Object.fromEntries(skills.map((skill) => [skill.id, skill]))
const deck = deckOrder.map((id) => skillById[id])
const selected = ref(null)
const viewMode = ref('hand')
const originatingView = ref('hand')
const originatingId = ref(null)
const viewportWidth = ref(document.documentElement.clientWidth)
const stageElement = ref(null)
const stageSize = ref({
  width: viewportWidth.value,
  height: window.innerHeight - 56,
  viewportWidth: window.innerWidth,
  viewportHeight: window.innerHeight,
})
const cardButtons = new Map()
const selectedIndex = computed(() => deckOrder.indexOf(selected.value))
const previousSkill = computed(() => deck[(selectedIndex.value + deck.length - 1) % deck.length])
const nextSkill = computed(() => deck[(selectedIndex.value + 1) % deck.length])

function cardDescription(skill) {
  const rankNames = { A: 'Ace', K: 'King', Q: 'Queen', J: 'Jack' }
  return `${rankNames[skill.rank]} of ${skill.suit} - ${skill.title}: ${skill.items.join(', ')}`
}

function fanDistance(width, height, stageWidth) {
  const fanSpan = (distance) => {
    const bounds = fanAngles.map((angle) => {
      const radians = (angle * Math.PI) / 180
      const centerX = distance * Math.sin(radians)
      const halfWidth = (width * Math.abs(Math.cos(radians)) + height * Math.abs(Math.sin(radians))) / 2
      return [centerX - halfWidth, centerX + halfWidth]
    })
    return Math.max(...bounds.map((bound) => bound[1])) - Math.min(...bounds.map((bound) => bound[0]))
  }

  const desiredDistance = width * 1.75
  const availableWidth = Math.max(0, stageWidth - 8)
  if (fanSpan(desiredDistance) <= availableWidth) return desiredDistance

  let low = 0
  let high = desiredDistance
  for (let attempt = 0; attempt < 18; attempt += 1) {
    const middle = (low + high) / 2
    if (fanSpan(middle) <= availableWidth) low = middle
    else high = middle
  }
  return low
}

function layout(state, index, selectedId, size) {
  const width = size.viewportWidth < 768
    ? Math.min(size.viewportWidth * 0.46, 220)
    : Math.min(size.viewportWidth * 0.26, 300)
  const height = width * (890 / 636)
  const baseLeft = (size.width - width) / 2
  const baseTop = (size.height - height) / 2
  const mobile = size.viewportWidth < 768

  let translateX = 0
  let translateY = 0
  let rotation = 0
  let scale = 1
  let zIndex = 10 + index

  if (state === 'hand') {
    const angle = fanAngles[index]
    const radians = (angle * Math.PI) / 180
    const distance = fanDistance(width, height, size.width)
    translateX = distance * Math.sin(radians)
    translateY = distance * (1 - Math.cos(radians))
    rotation = angle
  } else if (state === 'overview') {
    scale = mobile ? 0.88 : 0.86
    const overviewWidth = width * scale
    const overviewHeight = height * scale

    if (mobile) {
      const gap = 12
      const column = index % 2
      const row = Math.floor(index / 2)
      const centerX = size.width / 2 + (column === 0 ? -1 : 1) * (overviewWidth + gap) / 2
      const centerY = size.height / 2 + (row === 0 ? -1 : 1) * (overviewHeight + gap) / 2
      translateX = centerX - size.width / 2
      translateY = centerY - size.height / 2
    } else {
      const gap = size.viewportWidth < 1024 ? 16 : 24
      const rowWidth = overviewWidth * deck.length + gap * (deck.length - 1)
      const firstCenterX = (size.width - rowWidth) / 2 + overviewWidth / 2
      const centerX = firstCenterX + index * (overviewWidth + gap)
      translateX = centerX - size.width / 2
    }
  } else {
    const heightLimit = Math.min(size.viewportHeight * 0.78, 680)
    let selectedHeight = heightLimit

    if (mobile) {
      const mobileHeightLimit = Math.max(180, (size.height - 104) / (1 + pileScaleRatio))
      const mobileWidthLimit = Math.min(size.width * 0.86, size.width - 24)
      selectedHeight = Math.min(selectedHeight, mobileHeightLimit, mobileWidthLimit * (890 / 636))
    }

    const selectedScale = selectedHeight / height
    const pileScale = selectedScale * pileScaleRatio
    const pileHeight = height * pileScale
    const pileWidth = width * pileScale
    const remaining = deckOrder.filter((id) => id !== selectedId)
    const pileIndex = remaining.indexOf(deckOrder[index])
    const selectedCenterY = mobile ? selectedHeight / 2 + 24 : size.height / 2

    if (deckOrder[index] === selectedId) {
      const selectedCenterX = mobile
        ? size.width / 2
        : Math.min(size.width - selectedHeight * (636 / 890) / 2 - 12, size.width * 0.66)
      translateX = selectedCenterX - size.width / 2
      translateY = selectedCenterY - size.height / 2
      scale = selectedScale
      zIndex = 100
    } else {
      const pileCenterX = mobile ? size.width / 2 : size.width * 0.2
      if (mobile) {
        const rowOffset = (pileIndex - 1) * pileWidth * pileOverlap
        const rowCenterY = selectedCenterY + selectedHeight / 2 + pileHeight / 2 + 16
        translateX = rowOffset
        translateY = rowCenterY - size.height / 2
      } else {
        const verticalOffset = (pileIndex - 1) * pileHeight * pileOverlap
        translateX = pileCenterX - size.width / 2
        translateY = size.height / 2 + verticalOffset - size.height / 2
      }
      rotation = pileAngles[pileIndex]
      scale = pileScale
      zIndex = 30 + index
    }
  }

  return {
    width: `${width}px`,
    height: `${height}px`,
    left: `${baseLeft}px`,
    top: `${baseTop}px`,
    transform: `translate(${translateX}px, ${translateY}px) rotate(${rotation}deg) scale(${scale})`,
    transformOrigin: 'center center',
    zIndex,
    '--counter-rotation': `${-rotation}deg`,
  }
}

const cardLayouts = computed(() => deck.map((skill, index) => ({
  skill,
  style: layout(
    selected.value !== null ? 'open' : viewMode.value,
    index,
    selected.value,
    stageSize.value,
  ),
})))

function setCardButtonRef(id, element) {
  if (element) cardButtons.set(id, element)
  else cardButtons.delete(id)
}

function updateStageSize() {
  if (!stageElement.value) return
  const rect = stageElement.value.getBoundingClientRect()
  stageSize.value = {
    width: rect.width,
    height: rect.height,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
  }
}

function handleResize() {
  viewportWidth.value = document.documentElement.clientWidth
  nextTick(updateStageSize)
}

async function selectCard(id) {
  if (selected.value === null) {
    originatingId.value = id
    originatingView.value = viewMode.value
  }
  selected.value = id
  await nextTick()
  cardButtons.get(id)?.focus({ preventScroll: true })
}

async function closeHand() {
  if (selected.value === null) return
  selected.value = null
  viewMode.value = originatingView.value
  await nextTick()
  cardButtons.get(originatingId.value)?.focus({ preventScroll: true })
}

async function showOverview() {
  selected.value = null
  viewMode.value = 'overview'
  await nextTick()
  cardButtons.get(originatingId.value)?.focus({ preventScroll: true })
}

async function returnToHand() {
  viewMode.value = 'hand'
  await nextTick()
  cardButtons.get(originatingId.value || deckOrder[0])?.focus({ preventScroll: true })
}

function moveSelection(direction) {
  const nextIndex = (selectedIndex.value + direction + deck.length) % deck.length
  selectCard(deckOrder[nextIndex])
}

function onKeydown(event) {
  if (selected.value === null) return
  if (event.key === 'Escape') {
    closeHand()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    moveSelection(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    moveSelection(1)
  }
}

let resizeObserver
onMounted(() => {
  resizeObserver = new ResizeObserver(updateStageSize)
  if (stageElement.value) resizeObserver.observe(stageElement.value)
  updateStageSize()
  window.addEventListener('resize', handleResize)
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <section
    id="skills"
    ref="stageElement"
    class="relative isolate min-h-[calc(100vh-56px+8rem)] bg-[#151515] text-white"
    :style="{ width: `${viewportWidth}px`, left: `calc(50% - ${viewportWidth}px / 2)` }"
    aria-label="Skills playing cards"
  >
    <ul class="sr-only" aria-label="Skill cards">
      <li v-for="skill in skills" :key="skill.id">
        <h2>{{ skill.title }}</h2>
        <p>{{ cardDescription(skill) }}</p>
      </li>
    </ul>

    <div
      v-if="selected !== null"
      class="absolute inset-0 z-0"
      aria-hidden="true"
      @click="closeHand"
    />

    <div class="pointer-events-none absolute left-1/2 -top-10 z-[60] -translate-x-1/2 text-center">
      <h2 class="font-mono-ui block text-xs uppercase tracking-widest text-[#ff007f]">// 02 — Skills</h2>
      <p v-if="selected === null" class="mt-1 font-serif text-sm italic text-red-700">
        {{ viewMode === 'hand' ? 'Pick a Skillcard' : 'All skill cards' }}
      </p>
    </div>

    <button
      v-if="selected === null && viewMode === 'overview'"
      type="button"
      class="absolute left-1/2 top-6 z-[70] -translate-x-1/2 rounded border border-white/30 bg-[#151515]/90 px-3 py-1.5 font-mono-ui text-[10px] uppercase tracking-wider text-white transition-colors hover:border-[#ff007f] hover:text-[#ff007f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f]"
      aria-label="Return to the hand"
      @click="returnToHand"
    >
      Back to the hand
    </button>

    <button
      v-if="selected !== null && viewMode === 'hand'"
      type="button"
      class="absolute left-4 top-12 z-[120] hidden rounded border border-white/30 bg-[#151515]/90 px-3 py-1.5 font-mono-ui text-[10px] uppercase tracking-wider text-white transition-colors hover:border-[#ff007f] hover:text-[#ff007f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f] md:block"
      aria-label="Show all skill cards"
      @click="showOverview"
    >
      See all cards
    </button>

    <button
      v-for="(entry, index) in cardLayouts"
      :key="entry.skill.id"
      :ref="(element) => setCardButtonRef(entry.skill.id, element)"
      type="button"
      class="skill-card-button absolute cursor-pointer appearance-none border-0 bg-transparent p-0 focus-visible:outline"
      :style="entry.style"
      :aria-label="`Open ${entry.skill.title} skills`"
      :aria-pressed="selected === entry.skill.id"
      @click.stop="selectCard(entry.skill.id)"
    >
      <span class="card-inner">
        <SkillCard :skill="entry.skill" />
        <span class="card-label" aria-hidden="true">{{ entry.skill.title }}</span>
      </span>
    </button>

    <button
      v-if="selected !== null"
      type="button"
      class="absolute left-4 top-4 z-[120] font-mono-ui text-[10px] font-bold uppercase tracking-widest text-white transition-colors hover:text-[#ff007f] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff007f] md:text-xs"
      @click="closeHand"
    >
      <span aria-hidden="true">&larr; </span>{{ viewMode === 'overview' ? 'Back to all cards' : 'Back to the hand' }}
    </button>

    <div
      v-if="selected !== null"
      class="absolute inset-x-4 bottom-4 z-[120] flex justify-between md:hidden"
    >
      <button
        type="button"
        class="rounded-full border border-white/40 bg-[#151515]/90 px-4 py-2 font-mono-ui text-xs uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f]"
        :aria-label="`Previous card: ${previousSkill.title}`"
        @click="moveSelection(-1)"
      >
        <span aria-hidden="true">&larr; </span>Prev
      </button>
      <button
        v-if="viewMode === 'hand'"
        type="button"
        class="rounded-full border border-white/40 bg-[#151515]/90 px-3 py-2 font-mono-ui text-[10px] uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f]"
        aria-label="Show all skill cards"
        @click="showOverview"
      >
        All cards
      </button>
      <button
        type="button"
        class="rounded-full border border-white/40 bg-[#151515]/90 px-4 py-2 font-mono-ui text-xs uppercase tracking-wider focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff007f]"
        :aria-label="`Next card: ${nextSkill.title}`"
        @click="moveSelection(1)"
      >
        Next<span aria-hidden="true"> &rarr;</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.skill-card-button {
  border-radius: 9.43%;
  transform-origin: center center;
  transition: transform 550ms cubic-bezier(.22, 1, .36, 1);
}

.skill-card-button:focus-visible {
  outline: 3px solid #ff007f;
  outline-offset: 4px;
}

.card-inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform: translateY(0) scale(1);
  transform-origin: 50% 100%;
  transition: transform 180ms ease-out, filter 180ms ease-out;
}

.card-label {
  position: absolute;
  top: -2rem;
  left: 50%;
  width: max-content;
  border-radius: 9999px;
  background: rgba(21, 21, 21, .92);
  padding: .25rem .65rem;
  color: white;
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: .65rem;
  letter-spacing: .08em;
  opacity: 0;
  pointer-events: none;
  text-transform: uppercase;
  transform: translateX(-50%) rotate(var(--counter-rotation));
  transition: opacity 150ms ease;
}

@media (hover: hover) {
  .skill-card-button:hover .card-inner {
    filter: drop-shadow(0 10px 16px rgba(0, 0, 0, .45));
    transform: translateY(-26px) scale(1.05);
  }

  .skill-card-button:hover .card-label {
    opacity: 1;
  }
}

.skill-card-button:focus-visible .card-inner {
  filter: drop-shadow(0 10px 16px rgba(0, 0, 0, .45));
  transform: translateY(-26px) scale(1.05);
}

.skill-card-button:focus-visible .card-label {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .skill-card-button,
  .card-inner,
  .card-label {
    transition: none;
  }
}
</style>
