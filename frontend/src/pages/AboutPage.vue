<template>
  <div class="max-w-4xl mx-auto px-6 py-12">

    <!-- Hero -->
    <div class="mb-16 text-center">
      <div class="flex justify-center mb-6">
        <img :src="logo" alt="Play Cousins Collective" class="h-40 w-auto object-contain" />
      </div>
      <h1 class="font-headline text-4xl font-bold text-cp-ink mb-4 leading-tight">
        The Play Cousins Operations Playbook
      </h1>
      <p class="font-body text-lg text-cp-ink-soft max-w-2xl mx-auto leading-relaxed">
        A living document that captures how we operate — so that any staff member,
        volunteer developer, or AI tool can pick up exactly where the last person left off.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
        <RouterLink
          to="/"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition-all shadow-sm"
        >
          Start Documenting →
        </RouterLink>
        <RouterLink
          to="/playbook"
          class="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 hover:border-violet-400 hover:text-violet-700 transition-all"
        >
          Browse Published Modules
        </RouterLink>
      </div>
    </div>

    <!-- The Problem -->
    <section class="mb-16">
      <div class="bg-amber-50 border border-amber-200 rounded-2xl p-8">
        <h2 class="font-headline text-2xl font-bold text-gray-900 mb-4">
          💛 We're growing. That's the good news.
        </h2>
        <p class="font-body text-gray-700 leading-relaxed mb-4">
          Play Cousins Collective now serves nearly 2,000 families across West Louisville.
          That growth is something to celebrate — and it's also creating new pressures that
          are very real for the people doing the work every day.
        </p>
        <p class="font-body text-gray-700 leading-relaxed mb-4">
          Right now, a lot of how we operate lives inside people's heads. Staff know
          the check-in process because they've done it a hundred times. Coordinators know
          the onboarding flow because they wrote the email template. Volunteers figure things
          out by asking whoever is nearest.
        </p>
        <p class="font-body text-gray-700 leading-relaxed">
          That works — until someone is out sick, takes a new job, or we bring in a new
          tech volunteer who needs to build something but has no idea how our systems fit
          together. Then a lot of institutional knowledge walks out the door, and we spend
          weeks getting back to baseline.
        </p>
      </div>
    </section>

    <!-- What This Is -->
    <section class="mb-16">
      <h2 class="font-headline text-2xl font-bold text-gray-900 mb-6">What this tool actually is</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div class="bg-white rounded-xl border border-gray-200 p-6">
          <div class="text-3xl mb-3">🗺️</div>
          <h3 class="font-headline text-base font-semibold text-gray-800 mb-2">A Translation Layer</h3>
          <p class="font-body text-sm text-gray-500 leading-relaxed">
            It turns what staff know in their heads into structured, unambiguous documentation
            that any developer or AI tool can read and act on — without needing a 45-minute
            onboarding call first.
          </p>
        </div>
        <div class="bg-white rounded-xl border border-gray-200 p-6">
          <div class="text-3xl mb-3">📚</div>
          <h3 class="font-headline text-base font-semibold text-gray-800 mb-2">A Living Wiki</h3>
          <p class="font-body text-sm text-gray-500 leading-relaxed">
            Like Wikipedia, every module can be updated as the organization evolves.
            Nothing is locked. Nothing is permanent. If a process changes, the person
            who knows it best updates the page.
          </p>
        </div>
        <div class="bg-white rounded-xl border border-gray-200 p-6">
          <div class="text-3xl mb-3">🤝</div>
          <h3 class="font-headline text-base font-semibold text-gray-800 mb-2">A Transition Tool</h3>
          <p class="font-body text-sm text-gray-500 leading-relaxed">
            When a staff member moves on, what they know doesn't move on with them.
            When a new volunteer joins, they hit the ground running instead of starting
            from scratch.
          </p>
        </div>
      </div>
    </section>

    <!-- What a Module Is -->
    <section class="mb-16">
      <h2 class="font-headline text-2xl font-bold text-gray-900 mb-3">What is a "module," exactly?</h2>
      <p class="font-body text-gray-600 mb-8 leading-relaxed">
        A module is a documented version of one process — how we do one specific thing.
        Think of it like a recipe. It doesn't tell you how to cook in general. It tells you,
        for this dish, exactly what ingredients you need, in what order, and what to do if
        something goes wrong.
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <!-- IS column -->
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
          <h3 class="font-headline text-base font-bold text-emerald-800 mb-4 flex items-center gap-2">
            <span class="text-xl">✅</span> A module IS…
          </h3>
          <ul class="space-y-3">
            <li v-for="item in isItems" :key="item" class="flex items-start gap-2">
              <span class="text-emerald-500 mt-0.5 shrink-0">•</span>
              <span class="font-body text-sm text-emerald-900 leading-relaxed">{{ item }}</span>
            </li>
          </ul>
        </div>

        <!-- IS NOT column -->
        <div class="bg-red-50 border border red-200 rounded-xl p-6">
          <h3 class="font-headline text-base font-bold text-red-800 mb-4 flex items-center gap-2">
            <span class="text-xl">❌</span> A module is NOT…
          </h3>
          <ul class="space-y-3">
            <li v-for="item in isNotItems" :key="item" class="flex items-start gap-2">
              <span class="text-red-400 mt-0.5 shrink-0">•</span>
              <span class="font-body text-sm text-red-900 leading-relaxed">{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Example callout -->
      <div class="bg-violet-50 border border-violet-200 rounded-xl p-6">
        <p class="font-headline text-sm font-bold text-violet-700 uppercase tracking-wider mb-2">Example</p>
        <p class="font-body text-gray-700 leading-relaxed">
          <span class="font-semibold">"What happens when a new family walks in to Free Play for the first time?"</span>
          — that's a module. It captures who greets them, what information we collect,
          how we check for duplicates in Wild Apricot, what level of membership they receive,
          and what welcome message they get within the next 24 hours. A developer can
          read that module and build the exact check-in form. An AI tool can read it and
          generate the correct API payload. No guessing.
        </p>
      </div>
    </section>

    <!-- How It Helps -->
    <section class="mb-16">
      <h2 class="font-headline text-2xl font-bold text-gray-900 mb-6">How this makes your life easier</h2>
      <div class="space-y-4">
        <div v-for="benefit in benefits" :key="benefit.title"
          class="flex gap-5 bg-white rounded-xl border border-gray-200 p-6">
          <div class="text-3xl shrink-0">{{ benefit.icon }}</div>
          <div>
            <h3 class="font-headline text-base font-semibold text-gray-800 mb-1">{{ benefit.title }}</h3>
            <p class="font-body text-sm text-gray-500 leading-relaxed">{{ benefit.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Who Uses It -->
    <section class="mb-16">
      <h2 class="font-headline text-2xl font-bold text-gray-900 mb-6">Who this is for</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div v-for="persona in personas" :key="persona.title"
          class="bg-white rounded-xl border border-gray-200 p-6">
          <div class="text-3xl mb-3">{{ persona.icon }}</div>
          <h3 class="font-headline text-base font-semibold text-gray-800 mb-1">{{ persona.title }}</h3>
          <p class="font-body text-sm text-gray-500 leading-relaxed mb-3">{{ persona.description }}</p>
          <p class="font-body text-xs font-semibold text-violet-600 bg-violet-50 rounded-full px-3 py-1 inline-block">
            {{ persona.action }}
          </p>
        </div>
      </div>
    </section>

    <!-- Ground Rules -->
    <section class="mb-16">
      <div class="bg-gray-50 border border-gray-200 rounded-2xl p-8">
        <h2 class="font-headline text-xl font-bold text-gray-900 mb-2">
          📝 This is a wiki, not a policy manual
        </h2>
        <p class="font-body text-gray-600 leading-relaxed mb-6">
          Every module here can be edited. That's intentional. We're not trying to freeze
          processes in amber — we're trying to capture our best current thinking so that
          anyone can build on it. If something changes, update it. If something is wrong,
          fix it. The goal is accuracy, not permanence.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div v-for="rule in groundRules" :key="rule.text" class="flex items-start gap-3">
            <span class="text-xl shrink-0">{{ rule.icon }}</span>
            <p class="font-body text-sm text-gray-600 leading-relaxed">{{ rule.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="text-center py-10 border-t border-gray-200">
      <h2 class="font-headline text-2xl font-bold text-gray-900 mb-3">Ready to document something?</h2>
      <p class="font-body text-gray-500 mb-8 max-w-md mx-auto">
        Pick a template, answer a few plain-language questions, and publish.
        The whole thing takes under 10 minutes and helps the next person enormously.
      </p>
      <RouterLink
        to="/"
        class="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition-all shadow-sm"
      >
        Go to Dashboard →
      </RouterLink>
    </section>

  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import logo from '@/assets/playcousins_logo.svg'

const isItems = [
  'A specific, step-by-step description of one process',
  'Grounded in what actually happens — not what should happen in theory',
  'Written in plain language by the person who knows it best',
  'Structured so that a developer or AI tool can read it without asking follow-up questions',
  'Editable any time by staff — like a Wikipedia article',
]

const isNotItems = [
  'A policy document or set of rules people must follow',
  'A performance evaluation or audit of how things are done',
  'A permanent, locked-down source of truth (things change — update it)',
  'Something only technical people can write or understand',
  'Extra work — it\'s a one-time 10-minute investment that saves dozens of hours later',
]

const benefits = [
  {
    icon: '🔄',
    title: 'Smoother staff transitions',
    description: 'When someone moves on, the knowledge they carry stays with the organization. New staff and volunteers can read exactly how things work without a weeks-long shadowing process. No more "ask Maria, she\'ll know."',
  },
  {
    icon: '⚡',
    title: 'Faster tech builds — the first time',
    description: 'Right now, volunteer developers and tech partners spend a huge amount of time asking clarifying questions before they can build anything. A published module answers those questions before they\'re even asked. Builds happen faster, with fewer revisions, and with less burden on staff.',
  },
  {
    icon: '🤖',
    title: 'AI tools that actually work for us',
    description: 'AI coding tools are only as useful as the context they\'re given. When we have well-documented modules, an AI agent can read our playbook and generate a working API integration, a check-in form, or a CRM script that fits our exact setup — not a generic template.',
  },
  {
    icon: '📣',
    title: 'Everyone is in the loop',
    description: 'New coordinators, partner organizations, board members, and funders can read the playbook to understand how Play Cousins operates. Transparency builds trust. And when someone has a good idea to improve a process, there\'s a clear place to document it.',
  },
  {
    icon: '🛠️',
    title: 'A foundation for real digital infrastructure',
    description: 'Every module we publish is a brick in the foundation of a better digital ecosystem. The playbook becomes the source of truth that our website redesign, our Wild Apricot cleanup, our check-in system, and every future tech project is built on.',
  },
]

const personas = [
  {
    icon: '👩‍💼',
    title: 'Operations & Program Staff',
    description: 'You have the knowledge. This tool gives you a simple, guided way to write it down — no tech skills required. Answer a few questions, hit publish, and your expertise lives on even when you\'re out of the office.',
    action: 'Fill out a template',
  },
  {
    icon: '👨‍💻',
    title: 'Volunteer Developers',
    description: 'You need exact requirements to build something right. The Builder View of every published module gives you structured, machine-readable specs — field names, data types, edge cases, validation rules — everything you need to write code without a kickoff call.',
    action: 'Read the Builder View',
  },
  {
    icon: '🤖',
    title: 'AI Coding Agents',
    description: 'Each published module\'s structured output is designed to be copy-pasted directly into an AI coding context. The format is unambiguous, enumerated, and consistent — so the agent can generate correct code on the first try.',
    action: 'Copy structured output',
  },
  {
    icon: '👥',
    title: 'Leadership & Board',
    description: 'The playbook gives you a real-time view of how the organization operates. It\'s a living document that shows operational maturity, supports grant reporting, and makes it easier to onboard advisors and partners.',
    action: 'Browse the playbook',
  },
]

const groundRules = [
  {
    icon: '✏️',
    text: 'Anyone can edit. If you know something is wrong or outdated, fix it. You don\'t need permission.',
  },
  {
    icon: '🙏',
    text: 'Be clear, not perfect. A rough-but-honest module is infinitely more useful than a polished one that\'s inaccurate.',
  },
  {
    icon: '💬',
    text: 'If you\'re unsure, publish as a draft. A colleague can review and publish when it\'s ready.',
  },
]
</script>
