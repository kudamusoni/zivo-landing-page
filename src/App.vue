<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const dashboardBaseUrl = (
  globalThis.__ZIVO_CONFIG__?.dashboardUrl ||
  import.meta.env.VITE_DASHBOARD_BASE_URL ||
  'https://dashboard.zivo.one'
).replace(/\/$/, '')
const testProductUrl =
  (globalThis.__ZIVO_CONFIG__?.widgetUrl
    ? `${globalThis.__ZIVO_CONFIG__.widgetUrl.replace(/\/$/, '')}/staging.html`
    : '') ||
  import.meta.env.VITE_TEST_PRODUCT_URL ||
  'https://test.zivo.one/'
const demoContactUrl =
  globalThis.__ZIVO_CONFIG__?.demoContactUrl ||
  import.meta.env.VITE_DEMO_CONTACT_URL ||
  'https://calendar.app.google/NaSVmgvFBqVDCCTv5'
import { brand, offer, approvedFeedback, legalLinks, contact } from './brand.js'
import { industries } from './pages.js'
import Industry from './Industry.vue'
import Product from './Product.vue'
import Pricing from './Pricing.vue'
import Demo from './Demo.vue'
import Calculator from './Calculator.vue'
import { marketingEvent } from './analytics.js'
import Testimonial from './Testimonial.vue'
const { page } = defineProps({ page: Object })
const demo = page.path === '/demo'
const pricing = page.path === '/pricing'
const booking = demo ? demoContactUrl : '/demo'
const home = page.path === '/'
const product = page.path === '/product'
const selfServe = import.meta.env.VITE_SELF_SERVE_ENABLED === 'true'
const menu = ref(false)
const menuButton = ref()
function closeMenu() {
  if (menu.value) {
    menu.value = false
    menuButton.value.focus()
  }
}
const stage = ref(0)
const walkthrough = ref()
const panel = ref()
const dialog = ref()

let frame
let lastPosition = -1
function followScroll() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = null
    if (dialog.value.open) return
    const track = walkthrough.value
    const distance = track.offsetHeight - panel.value.offsetHeight
    if (!distance) return
    const progress = (24 - track.getBoundingClientRect().top) / distance
    const position = Math.round(Math.max(0, Math.min(1, progress)) * (tour.length - 1))
    // A manual choice lasts until the next scroll threshold.
    if (position !== lastPosition) {
      lastPosition = position
      stage.value = position
    }
  })
}
onMounted(() => {
  if (!home) return
  followScroll()
  window.addEventListener('scroll', followScroll, { passive: true })
  window.addEventListener('resize', followScroll)
})
onUnmounted(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', followScroll)
  window.removeEventListener('resize', followScroll)
})
const links = {
  '/product': 'Product',
  '/#workflow': 'How it works',
  '/#industries': 'Industries',
  '/pricing': 'Pricing',
  '/#faq': 'FAQs',
}
const tour = [
  {
    title: 'Collect the details',
    image: 'customer',
    alt: 'Customer checking a watch photo before submitting an enquiry',
    text: 'The owner uploads a photo. Your website asks about the model and condition.',
  },
  {
    title: 'Assess the item',
    image: 'appraisal',
    alt: 'Cartier Tank Must item record with confirmed details and an indicative AI estimate',
    text: 'Check the suggested model against the photo. Review the initial AI estimate if one is available.',
  },
  {
    title: 'Choose the next step',
    image: 'review',
    alt: 'Specialist choosing between valuation, inspection, requesting information and closing the enquiry',
    text: 'Value the watch, request more details or arrange an inspection.',
  },
  {
    title: 'Prepare a reply',
    image: 'response',
    alt: 'Editable inspection invitation for a synthetic customer with email app options',
    text: 'Edit the invitation and send it from your usual email app.',
  },
]
const benefits = [
  [
    'Cut down on admin',
    'Collect photos and item details on your website. Spend less time chasing missing information.',
  ],
  [
    'Reply sooner',
    'Acknowledge enquiries automatically. Prepare a personal reply from the details already on file.',
  ],
  [
    'Reach the right team',
    'Direct enquiries to the right branch or saleroom so the right people can review them.',
  ],
  [
    'See what needs attention',
    'Check which items need a decision and which are waiting for the customer.',
  ],
]
const questions = [
  [
    'Who decides the value?',
    'Your valuer does. AI can suggest an identification and a preliminary estimate. Authenticity still needs expert checks.',
  ],
  [
    'What if details are missing?',
    'Review what you have. Ask for another photo or invite the customer in for an inspection.',
  ],
  [
    'Can I use my usual email?',
    'Yes. Prepare a reply in ' +
      brand +
      ' and send it from your email app. Replies sent there stay in your mailbox.',
  ],
  [
    'What happens in the demo?',
    'In 20 minutes we’ll show you how an enquiry reaches your team, how to review an item and how to reply. Bring your questions.',
  ],
]
function track(event) {
  marketingEvent(event, page.path)
}
onMounted(() => track('page_view'))
function selectStage(index) {
  stage.value = index
  track('tour_step_' + tour[index].image)
}
function onClick(event) {
  const link = event.target.closest('a')
  if (!link) return
  menu.value = false
  if (link.pathname === '/tools/enquiry-cost-calculator') track('calculator_click')
  if (link.classList.contains('capture')) track('screenshot_open')
  if (link.getAttribute('href') === '/demo') track('demo_click')
  if (link.href === new URL(demoContactUrl, location.href).href) track('calendar_click')
  if (link.protocol === 'mailto:' && link.search === '?subject=Pricing') track('pricing_email_click')
  if (
    link.pathname === '/product' ||
    link.hash === '#workflow' ||
    link.getAttribute('href') === testProductUrl
  )
    track('explore_product')
}
</script>

<template>
  <div @click="onClick" @keydown.esc="closeMenu">
    <a href="#main" class="skip">Skip to content</a>
    <header @focusout="!$event.currentTarget.contains($event.relatedTarget) && (menu = false)">
      <div class="wrap bar">
        <a class="logo" href="/"><img src="/mark.webp" alt="" />{{ brand }}</a>
        <button
          ref="menuButton"
          class="mobile"
          aria-controls="navigation"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          {{ menu ? 'Close' : 'Menu' }}
        </button>
        <nav id="navigation" :class="{ open: menu }">
          <a v-for="(label, id) in links" :key="id" :href="id">{{ label }}</a>
          <a class="mobile" :href="dashboardBaseUrl + '/login'">Log in</a>
        </nav>
        <a class="login" :href="dashboardBaseUrl + '/login'">Log in</a>
        <a class="btn" :href="booking">Book a demo ↗</a>
      </div>
    </header>
    <main id="main">
      <template v-if="home">
        <section class="wrap hero">
          <h1>Better enquiries.<br />Less admin.<br /><em>More business.</em></h1>
          <div>
            <p>
              Enquiry and appraisal management software for auction houses, jewellers and specialist
              dealers. Collect photos, review items and reply faster.
            </p>
            <a class="btn" :href="booking">Book a 20-minute demo ↗</a>
            <a class="plain" href="#workflow">See how it works ↓</a>
          </div>
        </section>
        <section id="product" class="showcase">
          <div class="ribbon" aria-hidden="true"></div>
          <article>
            <img
              class="watch"
              src="/watch.webp"
              alt="Cartier Tank watch with a black leather strap on the owner's wrist"
            />
            <div class="sample">
              <small>Example enquiry</small>
              <h2>Cartier Tank Must</h2>
              <p>
                An owner wants to sell an inherited watch at auction. They have a photo but no paperwork.
              </p>
              <a href="#workflow" @click="stage = 0">Follow this enquiry →</a>
            </div>
          </article>
        </section>
        <section class="wrap space">
          <h2>Less chasing. More time to value.</h2>
          <div class="benefits">
            <div v-for="[title, text] in benefits" :key="title">
              <h3>{{ title }}</h3>
              <p>{{ text }}</p>
            </div>
          </div>
        </section>
        <section id="workflow" class="dark space">
          <div class="wrap">
            <small>How it works · Illustrative enquiry</small>
            <h2>From first photo to follow-up.</h2>
            <div ref="walkthrough" class="tour-track">
              <div ref="panel" class="split tour" :style="{ '--progress': (stage + 1) / tour.length }">
                <div>
                  <div v-for="(step, index) in tour" :key="step.image" class="step">
                    <button :aria-pressed="stage === index" @click="selectStage(index)">
                      {{ step.title }} <span>{{ stage === index ? '→' : '+' }}</span>
                    </button>
                    <p v-if="stage === index">{{ step.text }}</p>
                  </div>
                  <a class="plain" href="/product">Explore the product →</a>
                </div>
                <button class="screen" aria-haspopup="dialog" @click="dialog.showModal()">
                  <img
                    v-for="(step, index) in tour"
                    v-show="index === stage"
                    :key="step.image"
                    :src="'/' + step.image + '.webp'"
                    :alt="step.alt"
                    loading="lazy"
                  />
                  Enlarge screenshot ↗
                </button>
              </div>
            </div>
            <dialog
              ref="dialog"
              @close="followScroll"
              aria-label="Product screenshot"
              @click.self="dialog.close()"
            >
              <button autofocus @click="dialog.close()">Close ×</button>
              <img :src="'/' + tour[stage].image + '.webp'" :alt="tour[stage].alt" loading="lazy" />
            </dialog>
          </div>
        </section>
        <section id="industries" class="wrap space">
          <small>Industries</small>
          <h2>How {{ brand }} fits your business</h2>
          <div class="gallery">
            <a v-for="item in industries" :key="item.path" :href="item.path">
              <img :src="'/' + item.image + '.webp'" alt="" loading="lazy" />
              <span>{{ item.name }} <span aria-hidden="true">↗</span></span>
            </a>
          </div>
        </section>
      </template>
      <Pricing
        v-else-if="pricing"
        :subscription-url="selfServe ? dashboardBaseUrl + '/register?redirect=%2Fpricing' : undefined"
      />
      <Demo v-else-if="demo" :calendar="demoContactUrl" />
      <Product v-else-if="product" :booking="booking" :test-url="testProductUrl" />
      <Calculator
        v-else-if="page.path === '/tools/enquiry-cost-calculator'"
        :booking="booking"
        @use="track('calculator_used')"
      />
      <Industry v-else :industry="page" :booking="booking" />
      <Testimonial
        v-for="feedback in approvedFeedback"
        :key="feedback.attribution"
        :feedback="feedback"
      />
      <section v-if="!demo && !pricing" id="pricing" class="sage space">
        <div class="wrap split">
          <div>
            <small>Pricing &amp; setup</small>
            <h2>Personal help<br />from day one.</h2>
          </div>
          <div>
            <p>
              We’ll set up your account with you, help add {{ brand }} to your website and train your
              team. You can email us directly for support.
            </p>
            <template v-if="offer.approved"
              ><h3>{{ offer.subscription }}</h3>
              <p>{{ offer.trial }}</p></template
            >
            <a class="btn" href="/pricing">Pricing and setup →</a>
            <a v-if="selfServe" class="plain" :href="dashboardBaseUrl + '/register?redirect=%2Fpricing'"
              >View subscription options</a
            >
          </div>
        </div>
      </section>
      <section v-if="home" id="faq" class="wrap split space">
        <h2>Common questions</h2>
        <div>
          <details v-for="[question, answer] in questions" :key="question">
            <summary>{{ question }}</summary>
            <p>{{ answer }}</p>
          </details>
        </div>
      </section>
      <section v-if="!demo" class="dark space">
        <div class="wrap">
          <h2>See how your team<br />could use {{ brand }}.</h2>
          <a class="btn" :href="booking">Book a demo ↗</a>
          <a class="plain" :href="'mailto:' + contact">{{ contact }}</a>
        </div>
      </section>
    </main>
    <footer class="wrap">
      <div>
        <a class="logo" href="/"><img src="/mark.webp" alt="" />{{ brand }}</a
        ><a href="#top">Back to top ↑</a>
      </div>
      <div>
        <strong>Product</strong><a href="/product">Product tour</a
        ><a href="/tools/enquiry-cost-calculator">Enquiry cost calculator</a
        ><a href="/pricing">Pricing &amp; setup</a><a href="/#faq">FAQs</a
        ><a :href="testProductUrl">Try the test website ↗</a
        ><a :href="dashboardBaseUrl + '/login'">Log in</a>
      </div>
      <div>
        <strong>Industries</strong
        ><a v-for="item in industries" :key="item.path" :href="item.path">{{ item.name }}</a>
      </div>
      <div>
        <strong>Contact</strong><a :href="booking">Book a demo ↗</a
        ><a :href="'mailto:' + contact">{{ contact }}</a> <strong>Legal</strong
        ><a v-for="link in legalLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
        <a :href="'mailto:' + contact + '?subject=Privacy%20and%20terms'"
          >Ask about privacy &amp; terms</a
        >
      </div>
    </footer>
  </div>
</template>
