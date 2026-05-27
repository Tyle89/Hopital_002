<template>
  <Header />
  <v-main class="page-bg">
    <v-container class="py-10">
      <section class="home-hero">
        <p class="kicker">Clinique Saint-Lucas · Bruxelles</p>
        <h1>{{ homepage?.hero.title || 'Votre santé, notre priorité' }}</h1>
        <p>{{ homepage?.hero.subtitle || 'Un espace de soins humain, expert et bienveillant depuis 1958.' }}</p>
        <div class="actions">
          <v-btn color="success" size="large" rounded="xl" to="/rendez-vous">Prendre rendez-vous</v-btn>
          <v-btn variant="outlined" color="success" size="large" rounded="xl" to="/services">Découvrir nos services</v-btn>
        </div>
      </section>

      <v-alert v-if="error" type="info" variant="tonal" class="my-6">
        Données API non chargées : {{ error }} <RouterLink to="/connexion">Connectez-vous</RouterLink> pour activer la page dynamique.
      </v-alert>

      <!-- Statistiques -->
      <v-row class="mt-8">
        <v-col v-for="stat in stats" :key="stat.label" cols="12" sm="6" md="3">
          <v-card class="stat-card" elevation="0">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </v-card>
        </v-col>
      </v-row>

      <!-- Sections cliquables -->
      <v-row class="mt-10">
        <v-col 
          v-for="section in sections" 
          :key="section.id" 
          cols="12" 
          md="4"
        >
          <v-card 
            class="section-card h-100" 
            elevation="0"
            hover
            @click="goToSection(section)"
            link
          >
            <v-card-text class="pa-7">
              <h2 class="text-h5 mb-3">{{ section.title }}</h2>
              <p class="text-body-1">{{ section.description }}</p>
            </v-card-text>

            <v-card-actions class="px-7 pb-6">
              <v-spacer></v-spacer>
              <v-icon color="#52b788" size="22">mdi-arrow-right</v-icon>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Header from '@/components/Header.vue'
import { api, type Homepage } from '@/services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const homepage = ref<Homepage | null>(null)
const error = ref('')

const fallbackStats = [
  { label: 'Lits disponibles', value: '320' },
  { label: 'Médecins spécialistes', value: '210' },
  { label: 'Départements', value: '18' },
  { label: 'Patients par mois', value: '4 500' },
]

// Définition d'un type étendu pour les sections
interface Section {
  id: string
  title: string
  description: string
  link?: string
}

const fallbackSections: Section[] = [
  { 
    id: 'services', 
    title: 'Nos services', 
    description: 'Des soins spécialisés dans les domaines médicaux essentiels.', 
    link: '/services' 
  },
  { 
    id: 'team', 
    title: 'Notre équipe', 
    description: 'Des médecins engagés pour une prise en charge rassurante.', 
    link: '/equipe' 
  },
  { 
    id: 'news', 
    title: 'Actualités', 
    description: 'Les dernières nouvelles et avancées de la clinique.', 
    link: '/actualites' 
  },
]

const stats = computed(() => homepage.value?.stats || fallbackStats)

// On fusionne les sections de l'API avec un fallback qui contient le lien
const sections = computed<Section[]>(() => {
  if (homepage.value?.sections) {
    // Si l'API renvoie des sections, on peut mapper pour ajouter les liens si besoin
    return homepage.value.sections.map((s: any) => ({
      ...s,
      link: s.link || getDefaultLink(s.id) // optionnel
    }))
  }
  return fallbackSections
})

const goToSection = (section: Section) => {
  if (section.link) {
    router.push(section.link)
  }
}

// Fonction helper au cas où l'API ne renvoie pas encore les liens
const getDefaultLink = (id: string): string => {
  const links: Record<string, string> = {
    services: '/services',
    team: '/equipe',
    news: '/actualites',
  }
  return links[id] || '/'
}

onMounted(async () => {
  try {
    homepage.value = await api.homepage()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'API indisponible.'
  }
})
</script>

<style scoped>
.page-bg { background: #f9f6f0; min-height: calc(100vh - 64px); }

.home-hero { 
  background: linear-gradient(135deg, #1b4332, #52b788); 
  color: white; 
  border-radius: 32px; 
  padding: clamp(36px, 7vw, 80px); 
}

.kicker { font-weight: 800; letter-spacing: 2px; text-transform: uppercase; opacity: .9; }

h1 { max-width: 760px; font-size: clamp(2.4rem, 6vw, 4.4rem); line-height: 1.05; margin: 14px 0; }
p { max-width: 720px; line-height: 1.7; }

.actions { 
  display: flex; 
  gap: 12px; 
  flex-wrap: wrap; 
  margin-top: 28px; 
}

.stat-card, .section-card { 
  background: white; 
  border: 1.5px solid #dde8dc; 
  border-radius: 24px; 
  padding: 28px;
  transition: all 0.3s ease;
}

.section-card:hover {
  border-color: #52b788;
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(82, 183, 136, 0.12) !important;
}

.stat-card strong { 
  color: #2d6a4f; 
  display: block; 
  font-size: 2.4rem; 
}

.stat-card span, .section-card p { 
  color: #4a7260; 
}

.section-card h2 { 
  color: #1a2e23; 
  margin-bottom: 12px; 
}
</style>