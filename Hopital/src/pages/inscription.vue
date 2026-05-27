<template>
  <v-app>
    <Header />

    <v-main>
      <v-container>
        <section class="patient-register-section">
          <div class="patient-register-header">
            <p>FORMULAIRE D'INSCRIPTION ESPACE PATIENT</p>
          </div>

          <v-card class="patient-register-card" elevation="2">
            <h2>Créer mon espace patient</h2>

            <p class="patient-register-subtitle">
              Accédez à vos documents et gérez vos rendez-vous en ligne.
            </p>

            <v-form @submit.prevent="submitForm">
              <v-text-field
                v-model="email"
                label="Email *"
                type="email"
                placeholder="votre@email.com"
                variant="outlined"
                density="comfortable"
                color="success"
                bg-color="white"
                hide-details="auto"
                required
                class="form-field mb-6"
              />

              <v-text-field
                v-model="password"
                label="Mot de passe *"
                type="password"
                placeholder="Min. 8 caractères"
                variant="outlined"
                density="comfortable"
                color="success"
                bg-color="white"
                hide-details="auto"
                required
                class="form-field mb-6"
              />

              <v-text-field
                v-model="birthdate"
                label="Date de naissance *"
                type="date"
                variant="outlined"
                density="comfortable"
                color="success"
                bg-color="white"
                hide-details="auto"
                required
                class="form-field mb-6"
              />

              <v-btn
                type="submit"
                color="success"
                block
                class="patient-register-btn"
              >
                Créer mon compte
              </v-btn>

              <div v-if="message" class="patient-register-message">
                {{ message }}
              </div>
            </v-form>
          </v-card>
        </section>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import Header from '@/components/Header.vue'

const email = ref('')
const password = ref('')
const birthdate = ref('')
const message = ref('')

function submitForm() {
  if (!email.value || !password.value || !birthdate.value) {
    message.value = 'Veuillez remplir tous les champs.'
    return
  }

  localStorage.setItem('registeredEmail', email.value)
  localStorage.setItem('registeredPassword', password.value)

  message.value = 'Compte créé avec succès. Vous pouvez maintenant vous connecter.'

  email.value = ''
  password.value = ''
  birthdate.value = ''
}
</script>

<style scoped>
.patient-register-section {
  background: #e9e7e2;
  padding: 70px 20px;
}

.patient-register-header {
  max-width: 1400px;
  margin: 0 auto 24px;
  border-bottom: 1px solid #cfd8d1;
  padding-bottom: 14px;
}

.patient-register-header p {
  font-size: 0.95rem;
  letter-spacing: 3px;
  font-weight: 700;
  color: #7da692;
  text-transform: uppercase;
}

.patient-register-card {
  max-width: 720px;
  margin: 0 auto;
  background: #f9faf8;
  border: 1px solid #d7e3da;
  border-radius: 28px;
  padding: 44px 36px 36px;
}

.patient-register-card h2 {
  font-size: 2.4rem;
  color: #16382b;
  margin-bottom: 14px;
}

.patient-register-subtitle {
  font-size: 1.15rem;
  line-height: 1.7;
  color: #4b6a5c;
  margin-bottom: 34px;
}

.patient-register-btn {
  width: 100%;
  min-height: 54px;
  border-radius: 999px;
  color: white;
  font-size: 1.25rem;
  font-weight: 700;
}

.patient-register-message {
  background: #d8ecdf;
  color: #18352b;
  border-left: 5px solid #2f6f53;
  border-radius: 16px;
  padding: 18px 20px;
  font-size: 1rem;
  line-height: 1.6;
  margin-top: 16px;
}

:deep(.form-field) {
  display: block !important;
  width: 100% !important;
}

:deep(.v-input) {
  display: block !important;
  width: 100% !important;
  opacity: 1 !important;
  visibility: visible !important;
}

:deep(.v-field) {
  min-height: 56px !important;
  background: white !important;
  border-radius: 12px !important;
}

:deep(.v-field__input) {
  min-height: 56px !important;
  padding: 12px 16px !important;
  color: #16382b !important;
}

:deep(input) {
  color: #16382b !important;
  opacity: 1 !important;
}

:deep(.v-label) {
  color: #4b6a5c !important;
  opacity: 1 !important;
}

@media (max-width: 768px) {
  .patient-register-section {
    padding: 40px 16px;
  }

  .patient-register-card {
    padding: 30px 20px;
  }

  .patient-register-card h2 {
    font-size: 1.9rem;
  }
}
</style>