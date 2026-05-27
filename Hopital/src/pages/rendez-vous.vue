<template>
  <Header />
  <v-main class="page-bg">
    <v-container class="py-10" max-width="980">
      <section class="hero mb-8">
        <p class="kicker">Rendez-vous</p>
        <h1>Demande de rendez-vous en ligne.</h1>
        <p>Le formulaire est envoyé à l’endpoint protégé <strong>/api/appointments</strong>.</p>
      </section>

      <v-card class="form-card" elevation="0">
        <v-alert v-if="error" type="warning" variant="tonal" class="mb-4">{{ error }} <RouterLink to="/connexion">Se connecter</RouterLink></v-alert>
        <v-alert v-if="success" type="success" variant="tonal" class="mb-4">{{ success }}</v-alert>

        <v-form @submit.prevent="submitAppointment">
          <v-row>
            <v-col cols="12" md="6"><v-text-field v-model="form.firstName" label="Prénom *" required /></v-col>
            <v-col cols="12" md="6"><v-text-field v-model="form.lastName" label="Nom" /></v-col>
            <v-col cols="12" md="6"><v-text-field v-model="form.email" label="Email *" type="email" required /></v-col>
            <v-col cols="12" md="6"><v-text-field v-model="form.phone" label="Téléphone" /></v-col>
            <v-col cols="12" md="6">
              <v-select v-model="form.serviceId" label="Service" :items="serviceItems" item-title="title" item-value="value" :loading="loadingLists" />
            </v-col>
            <v-col cols="12" md="6">
              <v-select v-model="form.doctorId" label="Médecin souhaité" :items="doctorItems" item-title="title" item-value="value" :loading="loadingLists" clearable />
            </v-col>
            <v-col cols="12" md="6"><v-text-field v-model="form.preferredDate" label="Date souhaitée *" type="date" required /></v-col>
          </v-row>
          <v-textarea v-model="form.reason" label="Motif de la demande" rows="5" />
          <v-btn type="submit" color="success" rounded="xl" size="large" :loading="submitting">Envoyer la demande</v-btn>
        </v-form>
      </v-card>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import Header from '@/components/Header.vue'
import { api, type Doctor, type Service } from '@/services/api'

const services = ref<Service[]>([])
const doctors = ref<Doctor[]>([])
const loadingLists = ref(false)
const submitting = ref(false)
const error = ref('')
const success = ref('')

const form = reactive({ firstName: '', lastName: '', email: '', phone: '', doctorId: null as number | null, serviceId: null as number | null, preferredDate: '', reason: '' })
const serviceItems = computed(() => services.value.map(s => ({ title: s.name, value: s.id })))
const doctorItems = computed(() => doctors.value.map(d => ({ title: `${d.title} ${d.firstName} ${d.lastName} — ${d.specialty}`, value: d.id })))

onMounted(async () => {
  loadingLists.value = true
  try {
    const [serviceData, doctorData] = await Promise.all([api.services(), api.team()])
    services.value = serviceData
    doctors.value = doctorData
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Impossible de charger les listes.'
  } finally {
    loadingLists.value = false
  }
})

async function submitAppointment() {
  error.value = ''
  success.value = ''
  submitting.value = true
  try {
    const response = await api.appointment(form)
    success.value = `${response.message} Numéro : ${response.appointmentId}. Confirmation : ${response.estimatedConfirmation}.`
    Object.assign(form, { firstName: '', lastName: '', email: '', phone: '', doctorId: null, serviceId: null, preferredDate: '', reason: '' })
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Impossible d’envoyer la demande de rendez-vous.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.page-bg {
  background: #f9f6f0;
  min-height: calc(100vh - 64px);
}

.hero,
.form-card {
  background: white;
  border: 1.5px solid #2d2e2d;
  border-radius: 28px;
  padding: 34px;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.09);
}
.form-card {
  background: #69685e;          
  box-shadow: 0 15px 40px rgba(45, 46, 45, 0.1);
}

.kicker {
  color: #52b788;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
}

h1 {
  color: #1a2e23;
  max-width: 760px;
  font-size: clamp(2rem, 5vw, 3.2rem);
  line-height: 1.1;
  margin: 10px 0;
}

p {
  color: #4a7260;
  line-height: 1.7;
}
</style>
