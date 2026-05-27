<template>
  <v-app-bar class="px-4" color="#F9F6F0" elevation="0">
    <v-toolbar-title class="font-weight-bold cursor-pointer" @click="$router.push('/')">
      <span style="color:#1A2E23">Saint</span><span style="color:#52B788">-Lucas</span>
    </v-toolbar-title>

    <v-spacer />

    <v-btn variant="text" to="/">Accueil</v-btn>
    <v-btn variant="text" to="/services">Services</v-btn>
    <v-btn variant="text" to="/equipe">Équipe</v-btn>
    <v-btn variant="text" to="/actualites">Actualités</v-btn>
    <v-btn variant="text" to="/contact">Contact</v-btn>
    <v-btn variant="tonal" color="success" to="/connexion">Espace patient</v-btn>
  </v-app-bar>
</template>
