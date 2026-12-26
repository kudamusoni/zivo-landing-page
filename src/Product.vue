<script setup>
import Screenshot from './Screenshot.vue'
import { brand } from './brand.js'
defineProps({ booking: String, testUrl: String })
const features = [
  [
    'customer',
    'Collect enquiries on your website',
    'Customers can ask a question, enquire about buying an item or request a valuation. For an appraisal, they can upload photos and describe the item.',
    'Start with what the customer knows. Your team can ask for missing details later.',
  ],
  [
    'routing',
    'Route enquiries by postcode',
    'Use a UK postcode to direct enquiries to the nearest eligible branch. If the lookup fails, the default branch can pick them up.',
    'Check the assigned location on an appraisal and transfer it when another saleroom is better placed to help.',
  ],
  [
    'assignment',
    'Assign a conversation to a colleague',
    'Owners and admins can choose an eligible team member to handle a conversation. Staff can see who is responsible.',
    'Update the stage when you need a reply from the customer or the enquiry is resolved.',
  ],
  [
    'appraisal',
    'Review an AI-assisted appraisal',
    'Compare suggested matches with photos and the owner’s description. Where there is enough evidence, you can review a preliminary estimate.',
    'Your specialist checks the identification and decides the professional valuation. Photos alone cannot confirm authenticity.',
  ],
  [
    'review',
    'Decide what to do next',
    'A watch may need a closer look before you quote. Invite the owner in or ask for a reference number.',
    'You can also record a valuation or close the enquiry.',
  ],
  [
    'response',
    'Acknowledge enquiries and prepare replies',
    'Switch on automatic acknowledgements for general or buying enquiries. Edit an individual follow-up using the item details.',
    'Send personal replies from your own email app. Those messages stay in your mailbox.',
  ],
  [
    'inbox',
    'See who needs a response',
    'The inbox groups general and buying enquiries by customer. Review related questions together and choose which ones to answer.',
    'Confirm contact once you have replied so colleagues know what needs attention.',
  ],
  [
    'queue',
    'Check outstanding appraisals',
    'Filter appraisals by review status. See what needs a decision, what is waiting on the customer and what is ready to send.',
    'Use the list to plan the next round of calls and inspections.',
  ],
]
</script>
<template>
  <section class="wrap space sector">
    <small>{{ brand }} product tour</small>
    <h1>Enquiry management and AI-assisted appraisals</h1>
    <p>
      Follow an enquiry from your website to the right team. Review the item, prepare a reply and see
      what still needs attention.
    </p>
    <a class="btn" :href="booking">Book a 20-minute demo ↗</a>
    <a class="plain" :href="testUrl">Try the test website ↗</a>
    <p class="hint">
      The screenshots use example enquiries. Please use fictional details on the test website.
    </p>
  </section>
  <section v-for="[image, title, text, detail] in features" :key="image" class="chapter">
    <div class="wrap split">
      <div>
        <h2>{{ title }}</h2>
        <p>{{ text }}</p>
        <p>{{ detail }}</p>
      </div>
      <Screenshot :image="image" />
    </div>
  </section>
  <section class="wrap space split example">
    <h2>How much time goes on admin?</h2>
    <div>
      <p>Use your own enquiry volume and handling time to estimate your monthly costs.</p>
      <a class="btn" href="/tools/enquiry-cost-calculator">Calculate enquiry costs →</a>
    </div>
  </section>
</template>
