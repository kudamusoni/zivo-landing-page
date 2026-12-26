<script setup>
import { brand } from './brand.js'
import Screenshot from './Screenshot.vue'
defineProps({ industry: Object, booking: String })
</script>
<template>
  <section class="wrap split space sector">
    <div>
      <small>{{ brand }} for {{ industry.name.toLowerCase() }}</small>
      <h1>{{ industry.heading }}</h1>
      <p>{{ industry.description }}</p>
      <a class="btn" :href="booking">Book a 20-minute demo ↗</a>
      <a class="plain" href="#examples">See how it works ↓</a>
    </div>
    <img :src="'/' + industry.image + '.webp'" :alt="industry.alt" />
  </section>
  <section id="examples" class="sage space">
    <div class="wrap split">
      <h2>{{ industry.problem }}</h2>
      <p>{{ industry.context }}</p>
    </div>
  </section>
  <section class="chapter" v-for="[image, title, text] in industry.features" :key="image">
    <div class="wrap split">
      <div>
        <h2>{{ title }}</h2>
        <p>{{ text }}</p>
        <a href="/product">Explore the product →</a>
      </div>
      <Screenshot :image="image" />
    </div>
  </section>
  <section class="space example">
    <div class="wrap split">
      <div>
        <small>Illustrative enquiry</small>
        <h2>{{ industry.example }}</h2>
        <p>{{ industry.scenario }}</p>
      </div>
      <div>
        <h3>How your team can respond</h3>
        <ol>
          <li v-for="step in industry.steps" :key="step">{{ step }}</li>
        </ol>
        <a class="btn" :href="booking">Book a 20-minute demo ↗</a>
      </div>
    </div>
  </section>
  <section class="wrap split space">
    <h2>Common questions</h2>
    <div>
      <details v-for="[question, answer] in industry.questions" :key="question">
        <summary>{{ question }}</summary>
        <p>{{ answer }}</p>
      </details>
      <a href="/tools/enquiry-cost-calculator">Estimate your enquiry costs →</a>
    </div>
  </section>
</template>
