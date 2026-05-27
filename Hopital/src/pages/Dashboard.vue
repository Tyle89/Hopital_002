<template>
  <Header />
  <v-main class="dashboard-page">
    <v-container class="py-12">
      <v-card class="pa-8 dashboard-card" elevation="0">
        <p class="kicker">Espace patient</p>
        <h1>Bienvenue {{ user?.name || 'dans votre espace' }}</h1>
        <p>Vous êtes connecté avec un token Bearer stocké localement. Les pages dynamiques peuvent maintenant consommer l’API protégée.</p>
        <div class="actions">
          <v-btn color="success" rounded="xl" to="/services">Voir les services</v-btn>
          <v-btn color="success" variant="tonal" rounded="xl" to="/rendez-vous">Demander un rendez-vous</v-btn>
          <v-btn color="error" variant="text" @click="disconnect">Déconnexion</v-btn>
        </div>
      </v-card>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import Header from '@/components/Header.vue'
import { getCurrentUser, logout } from '@/services/api'

const router = useRouter()
const user = getCurrentUser()
function disconnect() {
  logout()
  router.push('/connexion')
}
</script>

<style scoped>
.dashboard-page { background: #f9f6f0; min-height: calc(100vh - 64px); }
.dashboard-card { border: 1px solid #dde8dc; border-radius: 28px; }
.kicker { color: #52b788; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
h1 { color: #1a2e23; margin: 8px 0 12px; }
p { color: #4a7260; }
.actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; }
</style>
