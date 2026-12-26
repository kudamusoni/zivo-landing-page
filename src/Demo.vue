<script setup>
import { brand, contact, offer } from './brand.js'
defineProps({ calendar: String })
</script>

<template>
  <section class="wrap split space sector commercial">
    <div>
      <small>20 minutes · Google Meet</small>
      <h1>See {{ brand }} in action</h1>
      <p>
        Run an auction house, jewellery business or specialist dealership? See how your team can handle
        an enquiry from the first photo to the reply.
      </p>
      <a class="btn" :href="calendar">Choose a time on Google Calendar ↗</a>
      <p class="hint">
        No obligation. Prefer email? <a :href="'mailto:' + contact + '?subject=Demo'">{{ contact }}</a>
      </p>
    </div>
    <div class="commercial-panel sage">
      <h2>What we’ll cover</h2>
      <dl class="agenda">
        <dt>Customer view</dt>
        <dd>See how a customer submits photos and item details on your website.</dd>
        <dt>Team view</dt>
        <dd>Follow the enquiry to a branch, check the appraisal and prepare a reply.</dd>
        <dt>Your questions</dt>
        <dd>Discuss how your staff work today and what setup would involve.</dd>
      </dl>
    </div>
  </section>
  <section class="dark space">
    <div class="wrap split">
      <h2>After the demo</h2>
      <div>
        <p>
          If you’d like to go ahead, we’ll agree the costs and arrange a time to set up your account and
          train your team.
        </p>
        <p v-if="offer.approved">{{ offer.subscription }}. {{ offer.trial }}</p>
        <a class="btn" href="/pricing">Pricing and setup →</a>
        <a class="plain" href="/product">Explore the product →</a>
      </div>
    </div>
  </section>
</template>
