<template>
  <div class="min-h-screen bg-cp-bg">
    <!-- Global Navigation -->
    <nav class="bg-cp-surface border-b border-cp-border sticky top-0 z-40 shadow-cp-subtle">
      <div class="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <!-- Brand -->
        <RouterLink to="/" class="flex items-center gap-2 group">
          <img
            :src="logo"
            alt="Play Cousins Collective"
            class="h-8 w-auto object-contain"
          />
          <span class="font-body text-xs text-cp-ink-ghost">Playbook</span>
        </RouterLink>

        <!-- Nav links -->
        <div class="flex items-center gap-1">
          <RouterLink
            to="/"
            class="font-body rounded-cp-md px-3 py-1.5 text-sm font-medium transition-all"
            :class="[
              $route.path === '/'
                ? 'text-cp-primary bg-cp-primary-soft'
                : 'text-cp-ink-soft hover:text-cp-ink hover:bg-slate-100',
            ]"
          >
            Dashboard
          </RouterLink>
          <RouterLink
            to="/playbook"
            class="font-body rounded-cp-md px-3 py-1.5 text-sm font-medium transition-all"
            :class="[
              $route.path.startsWith('/playbook') || $route.path.startsWith('/modules')
                ? 'text-cp-primary bg-cp-primary-soft'
                : 'text-cp-ink-soft hover:text-cp-ink hover:bg-slate-100',
            ]"
          >
            Playbook
          </RouterLink>
          <RouterLink
            to="/about"
            class="font-body rounded-cp-md px-3 py-1.5 text-sm font-medium transition-all"
            :class="[
              $route.path === '/about'
                ? 'text-cp-primary bg-cp-primary-soft'
                : 'text-cp-ink-soft hover:text-cp-ink hover:bg-slate-100',
            ]"
          >
            About
          </RouterLink>
        </div>
      </div>
    </nav>

    <RouterView />
  </div>
</template>

<script setup lang="ts">
import { RouterView, RouterLink, useRoute } from 'vue-router'
import logo from '@/assets/playcousins_logo.svg'

const $route = useRoute()
</script>
