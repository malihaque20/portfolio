<template>
  <svg
    ref="root" class="ecg" :class="{ on }" viewBox="0 0 1200 120" preserveAspectRatio="none"
    fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
  >
    <path :d="d" pathLength="1" class="ecg-draw" :stroke="color" stroke-width="2.4" vector-effect="non-scaling-stroke" />
    <path :d="d" pathLength="1" class="ecg-pulse" stroke="#fff" stroke-width="4" vector-effect="non-scaling-stroke" style="filter: drop-shadow(0 0 6px #e0147f)" />
  </svg>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  color: { type: String, default: '#e0147f' },
  now: { type: Boolean, default: false } // sofort starten statt beim Einscrollen
})

const d = 'M0 70 H210 l14 -8 l14 8 H330 l10 10 l16 -62 l18 100 l12 -48 H470 l16 -14 l20 14 H760 l10 10 l16 -62 l18 100 l12 -48 H900 l16 -14 l20 14 H1200'
const root = ref(null)
const on = ref(props.now)
let io = null

onMounted(() => {
  if (props.now) return
  io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { on.value = true; io.disconnect() } }, { threshold: 0.4 })
  io.observe(root.value)
})
onUnmounted(() => io?.disconnect())
</script>