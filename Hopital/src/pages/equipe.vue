<template>
  <Header />
  <v-main class="page-bg">
    <v-container class="py-10">
      <section class="hero mb-8">
        <p class="kicker">Équipe médicale</p>
        <h1>Des spécialistes engagés pour votre santé.</h1>
        <v-text-field v-model="search" label="Filtrer par nom ou spécialité" prepend-inner-icon="mdi-magnify" hide-details class="mt-6" />
      </section>

      <v-alert v-if="error" type="warning" variant="tonal" class="mb-6">{{ error }} <RouterLink to="/connexion">Se connecter</RouterLink></v-alert>
      <v-progress-linear v-if="loading" indeterminate color="success" />

      <v-row v-else>
        <v-col v-for="doctor in filteredDoctors" :key="doctor.id" cols="12" md="6" lg="4">
          <v-card class="doctor-card h-100" elevation="0">
            <div class="avatar">{{ doctor.firstName[0] }}{{ doctor.lastName[0] }}</div>
            <h2>{{ doctor.title }} {{ doctor.firstName }} {{ doctor.lastName }}</h2>
            <p class="specialty">{{ doctor.specialty }}</p>
            <p>{{ doctor.bio }}</p>
            <div class="chips">
              <v-chip v-for="day in doctor.consultationDays" :key="day" size="small" color="success" variant="tonal">{{ day }}</v-chip>
            </div>
            <p class="contact">{{ doctor.phone }}<br>{{ doctor.email }}</p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Header from '@/components/Header.vue'
import { api, type Doctor } from '@/services/api'

const doctors = ref<Doctor[]>([])
const search = ref('')
const loading = ref(true)
const error = ref('')

const filteredDoctors = computed(() => {
  const q = search.value.toLowerCase().trim()
  if (!q) return doctors.value
  return doctors.value.filter(d => `${d.firstName} ${d.lastName} ${d.specialty}`.toLowerCase().includes(q))
})

onMounted(async () => {
  try {
    doctors.value = await api.team()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Impossible de charger l’équipe.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-bg { background: #f9f6f0; min-height: calc(100vh - 64px); }
.hero, .doctor-card { background: white; border: 1px solid #dde8dc; border-radius: 28px; padding: 34px; }
.kicker { color: #52b788; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
h1, h2 { color: #1a2e23; }
h1 { max-width: 760px; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.1; margin-top: 10px; }
p { color: #4a7260; line-height: 1.7; }
.avatar { width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg, #b7e4c7, #2d6a4f); color: white; display: grid; place-items: center; font-weight: 900; margin-bottom: 18px; }
.specialty, .contact { color: #2d6a4f; font-weight: 800; }
.chips { display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0; }
</style>
