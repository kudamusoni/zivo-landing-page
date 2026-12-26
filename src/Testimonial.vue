<script setup>
defineProps({ feedback: { type: Object, required: true } })
</script>
<template>
  <figure class="wrap space">
    <blockquote>{{ feedback.quote }}</blockquote>
    <figcaption>{{ feedback.attribution }}</figcaption>
  </figure>
</template>
