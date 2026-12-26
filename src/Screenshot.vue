<script setup>
defineProps({ image: String })
const descriptions = {
  customer: 'Customer checking their watch photo and item type before submission',
  routing: 'Assigned location and expert review status on an appraisal',
  assignment: 'Conversation owner selector and follow-up status controls',
  appraisal: 'Watch photos, staff identification and initial AI estimate',
  review: 'Options to value, inspect, request details or close an appraisal',
  response: 'Editable inspection invitation and email app options',
  inbox: 'General and buying enquiries grouped by customer in the inbox',
  queue: 'Appraisal filters for needs review, waiting, ready to send and complete',
}
</script>
<template>
  <a class="capture" :href="'/' + image + '.webp'">
    <img :src="'/' + image + '.webp'" :alt="descriptions[image]" loading="lazy" />
    Enlarge example screenshot ↗
  </a>
</template>
