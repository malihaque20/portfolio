<script setup>
defineProps({
  skill: {
    type: Object,
    required: true,
  },
})

const rankNames = { A: 'Ace', K: 'King', Q: 'Queen', J: 'Jack' }
</script>

<template>
  <img
    :src="skill.image"
    :alt="`${rankNames[skill.rank]} of ${skill.suit} - ${skill.title}: ${skill.items.join(', ')}`"
    loading="lazy"
    decoding="async"
    class="block h-auto w-full"
  />
</template>
