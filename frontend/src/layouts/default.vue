<template>
  <!-- Shell principal do app: Drawer + AppBar + Conteúdo -->
  <v-navigation-drawer
    v-model="drawer"
    :rail="rail"
    expand-on-hover
    app
  >
    <!-- Logo / Título -->
    <v-list-item
      :prepend-avatar="logoSrc"
      title="Agenda e Tarefas"
      subtitle=""
      class="py-4"
    />

    <v-divider />

    <!-- Navegação -->
    <v-list density="comfortable" nav>
      <v-list-item
        :to="{ name: 'agenda' }"
        prepend-icon="mdi-calendar-month"
        title="Agenda"
        rounded
      />
      <v-list-item
        :to="{ name: 'tarefas' }"
        prepend-icon="mdi-checkbox-multiple-marked-outline"
        title="Tarefas"
        rounded
      />
    </v-list>

    <v-spacer />

    <!-- Botões do rodapé do drawer -->
    <div class="pa-2">
      <!-- <v-btn
        block
        variant="tonal"
        prepend-icon="mdi-cog"
        @click="goSettings"
      >
        Configurações
      </v-btn> -->
    </div>
  </v-navigation-drawer>

  <v-app-bar app flat>
    <v-app-bar-nav-icon
      class="me-2"
      @click="toggleDrawer"
    />
    <v-toolbar-title class="text-truncate">
      {{ currentTitle }}
    </v-toolbar-title>

    <v-spacer />

    <!-- Ações do topo (exemplo) -->
    <!-- <v-btn
      icon="mdi-theme-light-dark"
      variant="text"
      @click="toggleRail"
      :title="rail ? 'Expandir menu' : 'Compactar menu'"
    /> -->
  </v-app-bar>

  <v-main>
    <v-container class="py-6">
      <router-view />
    </v-container>
  </v-main>

  <AppFooter />
</template>

<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useDisplay } from 'vuetify'
import AppFooter from '@/components/AppFooter.vue'
import logo from '@/assets/logo.png'

const route = useRoute()
const router = useRouter()
const { smAndDown } = useDisplay()

// Estado do Drawer: em telas pequenas, começa fechado; em grandes, aberto
const drawer = ref(!smAndDown.value)
const rail = ref(false) // "rail" deixa o drawer estreito (ícones), expande ao passar o mouse

watchEffect(() => {
  // Ajusta quando muda o breakpoint
  if (smAndDown.value) {
    drawer.value = false
    rail.value = false
  } else {
    drawer.value = true
  }
})

function toggleDrawer() {
  drawer.value = !drawer.value
}
function toggleRail() {
  // Em mobile o ideal é não usar rail
  if (smAndDown.value) return
  rail.value = !rail.value
}

function goSettings() {
  // Se tiver uma rota de settings no futuro:
  // router.push({ name: 'settings' })
  // Por hora só exemplo:
  console.info('Abrir configurações (implementar rota se desejar).')
}

const currentTitle = computed(() => {
  const t = route.meta?.title
  if (t) return t
  // fallback baseado no path
  if (route.name === 'agenda') return 'Agenda'
  if (route.name === 'tarefas') return 'Tarefas'
  return 'Agenda e Tarefas'
})

const logoSrc = computed(() => logo)
</script>

<style scoped>
/* Garante que o container do conteúdo não “grude” nas bordas quando o drawer está rail */
.v-main {
  background: transparent;
}
</style>
