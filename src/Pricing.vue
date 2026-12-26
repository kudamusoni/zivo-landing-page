<script setup>
import { brand, contact, offer } from './brand.js'
defineProps({ subscriptionUrl: String })
</script>

<template>
  <section class="wrap split space sector commercial">
    <div>
      <small>Pricing &amp; setup</small>
      <h1>{{ brand }} pricing</h1>
      <p>Manage website enquiries, review appraisals and follow up with customers in one place.</p>
      <a class="plain" href="/product">Explore the product →</a>
    </div>
    <div class="dark commercial-panel">
      <template v-if="offer.approved">
        <h2>{{ offer.subscription }}</h2>
        <p>{{ offer.trial }}</p>
      </template>
      <template v-else>
        <h2>Get a price by email</h2>
        <p>Ask us about the monthly cost, VAT and setup. You can get pricing without booking a demo.</p>
      </template>
      <a class="btn" :href="'mailto:' + contact + '?subject=Pricing'">Email {{ contact }} ↗</a>
      <a v-if="subscriptionUrl" class="plain" :href="subscriptionUrl">View subscription options ↗</a>
    </div>
  </section>
  <section class="sage space">
    <div class="wrap split">
      <h2>How we help you get started</h2>
      <dl class="agenda">
        <dt>Account setup</dt>
        <dd>We’ll set up your branches and show you how enquiries reach the right team.</dd>
        <dt>Website installation</dt>
        <dd>We’ll help you add {{ brand }} to your site and check a sample enquiry together.</dd>
        <dt>Training and support</dt>
        <dd>
          We’ll walk your team through a valuation request. You can email us directly with questions
          afterwards.
        </dd>
      </dl>
    </div>
  </section>
  <section class="wrap split space">
    <h2>Before you decide</h2>
    <div>
      <details>
        <summary>Can I see how it works first?</summary>
        <p>
          Yes. <a href="/product">Take the product tour</a> at your own pace or
          <a href="/demo">book a personal demo</a>.
        </p>
      </details>
      <details>
        <summary>How much time do enquiries take?</summary>
        <p>
          Use your own volumes and handling times to
          <a href="/tools/enquiry-cost-calculator">estimate your monthly admin costs</a>.
        </p>
      </details>
    </div>
  </section>
</template>
