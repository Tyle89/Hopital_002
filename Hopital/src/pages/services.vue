<template>
  <Header />
  <v-main class="page-bg">
    <v-container class="py-10">
      <section class="hero mb-8">
        <p class="kicker">Services médicaux</p>
        <h1>Des soins spécialisés, accessibles et humains.</h1>
        <p>Liste dynamique chargée depuis l’API protégée avec le token Bearer.</p>
      </section>

      <v-alert v-if="error" type="warning" variant="tonal" class="mb-6">
        {{ error }} <RouterLink to="/connexion">Se connecter</RouterLink>
      </v-alert>
      <v-progress-linear v-if="loading" indeterminate color="success" />

      <v-row v-else>
        <v-col v-for="service in services" :key="service.id" cols="12" md="6" lg="4">
          <v-card class="service-card h-100" elevation="0">
            <div class="service-number">{{ String(service.id).padStart(2, '0') }}</div>
            <h2>{{ service.name }}</h2>
            <p>{{ service.shortDescription }}</p>
            <v-chip color="success" variant="tonal" class="mb-3">{{ service.hours }}</v-chip>
            <p class="phone">{{ service.phone }}</p>
            <v-expansion-panels variant="accordion" class="mt-4">
              <v-expansion-panel title="Plus d’informations" :text="service.description" />
            </v-expansion-panels>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Header from '@/components/Header.vue'
import { api, type Service } from '@/services/api'

const services = ref<Service[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    services.value = await api.services()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Impossible de charger les services.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-bg { background: #f9f6f0; min-height: calc(100vh - 64px); }
.hero, .service-card { background: white; border: 1px solid #dde8dc; border-radius: 28px; padding: 34px; }
.kicker { color: #52b788; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
h1, h2 { color: #1a2e23; }
h1 { max-width: 760px; font-size: clamp(2rem, 5vw, 3.4rem); line-height: 1.1; margin: 10px 0; }
p { color: #4a7260; line-height: 1.7; }
.service-number { font-size: 3rem; font-weight: 900; color: #2d6a4f; line-height: 1; }
.service-card h2 { margin: 16px 0 10px; }
.phone { font-weight: 700; color: #2d6a4f; }
</style>
