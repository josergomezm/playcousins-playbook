import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/main.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('./pages/DashboardPage.vue'),
    },
    {
      path: '/templates/:id/fill',
      component: () => import('./pages/TemplateFillPage.vue'),
    },
    {
      path: '/playbook',
      component: () => import('./pages/PlaybookViewerPage.vue'),
    },
    {
      path: '/modules/:id',
      component: () => import('./pages/ModuleDetailPage.vue'),
    },
    {
      path: '/modules/:id/edit',
      component: () => import('./pages/EditModulePage.vue'),
    },
    {
      path: '/about',
      component: () => import('./pages/AboutPage.vue'),
    },
  ],
})

createApp(App).use(router).mount('#app')
