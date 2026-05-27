import { createRouter, createWebHistory } from 'vue-router'
import Connexion from '@/pages/connexion.vue'
import Index from '@/pages/index.vue'
import Services from '@/pages/services.vue'
import Actualites from '@/pages/actualites.vue'
import Contact from '@/pages/contact.vue'
import Equipe from '@/pages/equipe.vue'
import Inscription from '@/pages/inscription.vue'
import Dashboard from '@/pages/Dashboard.vue'
import RendezVous from '@/pages/rendez-vous.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Index },
    { path: '/connexion', component: Connexion },
    { path: '/services', component: Services },
    { path: '/actualites', component: Actualites },
    { path: '/contact', component: Contact },
    { path: '/equipe', component: Equipe },
    { path: '/inscription', component: Inscription },
    { path: '/dashboard', component: Dashboard },
    { path: '/rendez-vous', component: RendezVous },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
