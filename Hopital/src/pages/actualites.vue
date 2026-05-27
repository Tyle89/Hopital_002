<template>
  <Header />
  <v-main class="page-bg">
    <v-container class="py-10">
      <section class="hero mb-8">
        <p class="kicker">Actualités</p>
        <h1>Les nouvelles qui prennent soin de vous.</h1>
        <p>Actualités chargées depuis l’API de la clinique.</p>
      </section>

      <v-alert v-if="error" type="warning" variant="tonal" class="mb-6">{{ error }} <RouterLink to="/connexion">Se connecter</RouterLink></v-alert>
      <v-progress-linear v-if="loading" indeterminate color="success" />

      <v-row v-else>
        <v-col v-for="article in news" :key="article.id" cols="12" md="6" lg="4">
          <v-card class="news-card h-100" elevation="0">
            <v-chip color="success" variant="tonal" size="small">{{ article.category }}</v-chip>
            <h2>{{ article.title }}</h2>
            <p class="date">{{ formatDate(article.publishedAt) }} · {{ article.author }}</p>
            <p>{{ article.summary }}</p>
            <v-expansion-panels class="mt-4">
              <v-expansion-panel title="Lire l’article" :text="article.content" />
            </v-expansion-panels>
            <div class="tags">
              <v-chip v-for="tag in article.tags" :key="tag" size="x-small" variant="outlined">{{ tag }}</v-chip>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Header from '@/components/Header.vue'
import { api, type NewsArticle } from '@/services/api'

const news = ref<NewsArticle[]>([])
const loading = ref(true)
const error = ref('')

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-BE', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date))
}

onMounted(async () => {
  try {
    news.value = await api.news()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Impossible de charger les actualités.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-bg { background: #f9f6f0; min-height: calc(100vh - 64px); }
.hero, .news-card { background: white; border: 1px solid #dde8dc; border-radius: 28px; padding: 34px; }
.kicker { color: #52b788; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
h1, h2 { color: #1a2e23; }
h1 { max-width: 760px; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.1; margin: 10px 0; }
h2 { margin: 18px 0 10px; }
p { color: #4a7260; line-height: 1.7; }
.date { color: #8baf9a; font-size: .9rem; }
.tags { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
</style>
