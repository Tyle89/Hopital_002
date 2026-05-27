<template>
  <Header />

  <v-main class="page-bg">
    <v-container class="py-10">
      <section class="hero mb-8">
        <p class="kicker">Contact</p>
        <h1>Contactez Saint-Lucas en toute simplicité.</h1>
        <p>
          Pour une demande générale, un renseignement administratif
          ou une prise de contact avec un service.
        </p>
      </section>

      <v-row align="stretch">
        <v-col cols="12" md="5">
          <v-card class="info-card" elevation="0">
            <h2>Informations utiles</h2>

            <div class="info-block">
              <strong>Adresse</strong>
              <span>Rue de la Santé 125<br />1000 Bruxelles</span>
            </div>

            <div class="info-block">
              <strong>Téléphone</strong>
              <span>+32 2 764 00 00</span>
            </div>

            <div class="info-block">
              <strong>Email</strong>
              <span>contact@clinique-saintlucas.be</span>
            </div>

            <div class="info-block">
              <strong>Horaires</strong>
              <span>Lun–Ven : 8h00–18h00<br />Urgences : 24h/24</span>
            </div>

            <v-btn class="saint-btn mt-6" rounded="xl" to="/rendez-vous">
              Demander un rendez-vous
            </v-btn>
          </v-card>
        </v-col>

        <v-col cols="12" md="7">
          <v-card class="form-card" elevation="0">
            <div class="form-header">
              <p class="form-kicker">Formulaire</p>
              <h2>Nous écrire</h2>
              <p>
                Remplissez ce formulaire, notre équipe vous répondra dans les meilleurs délais.
              </p>
            </div>

            <v-alert v-if="error" type="warning" variant="tonal" class="my-4">
              {{ error }}
              <RouterLink to="/connexion">Se connecter</RouterLink>
            </v-alert>

            <v-alert v-if="success" type="success" variant="tonal" class="my-4">
              {{ success }}
            </v-alert>

            <v-form class="contact-form" @submit.prevent="submitContact">
              <v-row>
                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.firstName"
                    label="Prénom *"
                    required
                    variant="outlined"
                    density="comfortable"
                    bg-color="white"
                    color="#2D6A4F"
                    class="contact-field"
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.lastName"
                    label="Nom"
                    variant="outlined"
                    density="comfortable"
                    bg-color="white"
                    color="#2D6A4F"
                    class="contact-field"
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-text-field
                    v-model="form.email"
                    label="Email *"
                    type="email"
                    required
                    variant="outlined"
                    density="comfortable"
                    bg-color="white"
                    color="#2D6A4F"
                    class="contact-field"
                  />
                </v-col>

                <v-col cols="12" md="6">
                  <v-select
                    v-model="form.subject"
                    label="Sujet"
                    :items="subjects"
                    variant="outlined"
                    density="comfortable"
                    bg-color="white"
                    color="#2D6A4F"
                    class="contact-field"
                  />
                </v-col>
              </v-row>

              <v-textarea
                v-model="form.message"
                label="Message *"
                rows="6"
                required
                variant="outlined"
                density="comfortable"
                bg-color="white"
                color="#2D6A4F"
                class="contact-field"
              />

              <div class="form-actions">
                <v-btn
                  type="submit"
                  class="saint-btn"
                  size="large"
                  rounded="xl"
                  :loading="loading"
                >
                  Envoyer la demande
                </v-btn>
              </div>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import Header from '@/components/Header.vue'
import { api } from '@/services/api'

const subjects = [
  'Prise de rendez-vous',
  'Question générale',
  'Question administrative',
  'Contacter un service',
]

const loading = ref(false)
const error = ref('')
const success = ref('')

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  subject: subjects[0],
  message: '',
})

async function submitContact() {
  error.value = ''
  success.value = ''
  loading.value = true

  try {
    const response = await api.contact(form)
    success.value = `${response.message} Référence : ${response.referenceId}`

    Object.assign(form, {
      firstName: '',
      lastName: '',
      email: '',
      subject: subjects[0],
      message: '',
    })
  } catch (e) {
    error.value =
      e instanceof Error
        ? e.message
        : 'Impossible d’envoyer le formulaire.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.page-bg {
  background: #f9f6f0;
  min-height: calc(100vh - 64px);
}

.hero {
  background: linear-gradient(135deg, #ffffff 0%, #edf7f0 100%);
  border: 1px solid #dde8dc;
  border-radius: 32px;
  padding: 42px;
}

.hero p {
  max-width: 720px;
}

.info-card,
.form-card {
  height: 100%;
  background: white;
  border: 1px solid #d7e3da;
  border-radius: 30px;
  padding: 34px;
  box-shadow: 0 14px 40px rgba(45, 106, 79, 0.08);
}

.form-card {
  background: #ffffff;
  border: 2px solid #d8f3e3;
}

.form-header {
  background: #f3faf5;
  border: 1px solid #d8f3e3;
  border-radius: 22px;
  padding: 24px;
  margin-bottom: 28px;
}

.form-kicker,
.kicker {
  color: #2D6A4F;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-size: 0.8rem;
}

h1,
h2 {
  color: #1a2e23;
}

h1 {
  max-width: 760px;
  font-size: clamp(2rem, 5vw, 3.2rem);
  line-height: 1.1;
  margin: 10px 0;
}

h2 {
  font-size: 2rem;
  margin-bottom: 18px;
}

p {
  color: #4a7260;
  line-height: 1.7;
}

.info-block {
  background: #f9f6f0;
  border: 1px solid #dde8dc;
  border-radius: 18px;
  padding: 18px 20px;
  margin-bottom: 14px;
}

.info-block strong {
  display: block;
  color: #2D6A4F;
  margin-bottom: 6px;
}

.info-block span {
  color: #4a7260;
  line-height: 1.6;
}

.contact-form {
  background: #f9f6f0;
  border: 1px solid #dde8dc;
  border-radius: 24px;
  padding: 26px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
}

.saint-btn {
  background: #2D6A4F !important;
  color: white !important;
  font-weight: 700;
  letter-spacing: 0.3px;
  padding-inline: 28px;
}

.saint-btn:hover {
  background: #1B4332 !important;
}

:deep(.contact-field .v-field) {
  border-radius: 14px;
  background: white !important;
}

:deep(.v-label) {
  color: #4a7260 !important;
}

:deep(input),
:deep(textarea) {
  color: #1a2e23 !important;
}

@media (max-width: 768px) {
  .hero,
  .info-card,
  .form-card {
    padding: 24px;
  }

  .contact-form {
    padding: 18px;
  }

  .form-actions {
    justify-content: stretch;
  }

  .form-actions .v-btn {
    width: 100%;
  }
}
</style>