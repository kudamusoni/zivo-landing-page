<script setup>
import { computed, ref } from 'vue'
import { brand } from './brand.js'
defineProps({ booking: String })
defineEmits(['use'])
const fields = [
  { name: 'volume', label: 'Enquiries per month', max: 1000000, step: 1 },
  { name: 'minutes', label: 'Admin minutes per enquiry', max: 1440, step: 0.01 },
  { name: 'rate', label: 'Staff cost per hour (£)', max: 10000, step: 0.01 },
  { name: 'reduction', label: 'Possible reduction in admin time (%)', max: 100, step: 0.01 },
]
const values = ref({ volume: 200, minutes: 12, rate: 20, reduction: 25 })
const number = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 })
const duration = new Intl.NumberFormat('en-GB', {
  style: 'unit',
  unit: 'hour',
  unitDisplay: 'long',
  maximumFractionDigits: 2,
})
const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })
function invalid(field) {
  const value = values.value[field.name]
  if (!Number.isFinite(value) || value < 0 || value > field.max) return true
  return field.step === 1 ? !Number.isInteger(value) : Number(value.toFixed(2)) !== value
}
const results = computed(() => {
  if (fields.some(invalid)) return null
  const { volume, minutes, rate, reduction } = values.value
  const hours = (volume * minutes) / 60
  const recovered = (hours * reduction) / 100
  return [
    ['Time spent on admin', duration.format(hours)],
    ['Staff cost', money.format(hours * rate)],
    ['Time you could recover', duration.format(recovered)],
    ['Value of that time', money.format(recovered * rate)],
  ]
})
</script>
<template>
  <section class="wrap space sector calculator">
    <small>Free planning tool</small>
    <h1>Enquiry administration cost calculator</h1>
    <p>
      Estimate how much time your team spends handling enquiries. Change the example figures to see what
      a shorter process could mean.
    </p>
    <noscript>Enable JavaScript to update the figures.</noscript>
    <div class="split estimate">
      <div @input.once="$emit('use')">
        <div v-for="field in fields" :key="field.name">
          <label :for="field.name">{{ field.label }}</label>
          <input
            :id="field.name"
            type="number"
            required
            min="0"
            :max="field.max"
            :step="field.step"
            :inputmode="field.step === 1 ? 'numeric' : 'decimal'"
            v-model.number="values[field.name]"
            :aria-invalid="invalid(field)"
            :aria-describedby="invalid(field) ? field.name + '-error' : undefined"
          />
          <p v-if="invalid(field)" :id="field.name + '-error'" class="error">
            Enter
            {{ field.step === 1 ? 'a whole number' : 'a number with up to two decimal places' }} from 0
            to {{ number.format(field.max) }}.
          </p>
        </div>
        <p class="hint">
          Include time spent reading messages, chasing photos and preparing replies. Use the hourly cost
          to your business, including employer costs.
        </p>
      </div>
      <div class="dark figures">
        <h2>Monthly estimate</h2>
        <div role="status" aria-atomic="true">
          <dl v-if="results">
            <div v-for="[label, result] in results" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ result }}</dd>
            </div>
          </dl>
          <p v-else>Check the highlighted figures to update your estimate.</p>
        </div>
        <p class="hint">
          The reduction is your assumption. This illustration makes no prediction about savings with
          {{ brand }}. Your wage bill may stay the same.
        </p>
      </div>
    </div>
    <details>
      <summary>How we calculate the figures</summary>
      <p>
        Multiply monthly enquiries by minutes per enquiry and divide by 60 to get hours. Multiply hours
        by staff cost per hour to get monthly cost.
      </p>
      <p>
        Apply your chosen percentage to the hours and cost. The calculation excludes software fees. Your
        figures stay on this device.
      </p>
    </details>
    <a class="btn" href="/product">Explore the product →</a>
    <a class="plain" :href="booking">Book a 20-minute demo ↗</a>
  </section>
</template>
