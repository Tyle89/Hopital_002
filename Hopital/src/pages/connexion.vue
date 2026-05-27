<template>
  <Header />
  <v-main class="auth-page">
    <v-container class="py-12" max-width="520">
      <v-card class="pa-8 auth-card" elevation="0">
        <p class="kicker">Espace patient</p>
        <h1>Connexion</h1>
        <p class="subtitle">Connectez-vous pour accéder aux contenus protégés de l’API Saint-Lucas.</p>

        <v-alert v-if="error" type="error" variant="tonal" class="mb-4">{{ error }}</v-alert>
        <v-alert v-if="success" type="success" variant="tonal" class="mb-4">{{ success }}</v-alert>

        <v-form @submit.prevent="handleLogin">
          <v-text-field
  v-model="email"
  label="Email"
  type="email"
  variant="outlined"
  density="comfortable"
  color="success"
  bg-color="white"
  class="mb-4"
  hide-details="auto"
  required
/>

<v-text-field
  v-model="password"
  label="Mot de passe"
  type="password"
  variant="outlined"
  density="comfortable"
  color="success"
  bg-color="white"
  class="mb-4"
  hide-details="auto"
  required
/>
          <v-btn type="submit" color="success" size="large" class="mt-4" block rounded="xl" :loading="loading">
            Se connecter
          </v-btn>
        </v-form>

        <v-divider class="my-6" />
        <p class="hint">Compte de test : <strong>patient@clinique.be</strong> / <strong>Patient2026!</strong></p>
        <v-btn variant="text" color="success" to="/inscription" class="mt-2">Créer un compte</v-btn>
      </v-card>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Header from '@/components/Header.vue'
import { login } from '@/services/api'

const email = ref('patient@clinique.be')
const password = ref('Patient2026!')
const loading = ref(false)
const error = ref('')
const success = ref('')
const router = useRouter()

async function handleLogin() {
  error.value = ''
  success.value = ''
  loading.value = true
  try {
    await login(email.value, password.value)
    success.value = 'Connexion réussie. Redirection vers votre dashboard…'
    setTimeout(() => router.push('/dashboard'), 500)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Connexion impossible.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page { background: #f9f6f0; min-height: calc(100vh - 64px); }
.auth-card { border: 1px solid #dde8dc; border-radius: 28px; background: white; }
.kicker { color: #52b788; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; font-size: .8rem; }
h1 { color: #1a2e23; font-size: 2.4rem; margin: 8px 0; }
.subtitle, .hint { color: #4a7260; line-height: 1.7; }

:deep(.v-field) {
  min-height: 56px;
}

:deep(.v-input) {
  display: block;
  visibility: visible;
  opacity: 1;
}

:deep(input) {
  color: #1a2e23 !important;
}
</style>
