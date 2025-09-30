<!-- src/views/TasksView.vue -->
<template>
  <v-container fluid class="pa-0">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <div class="text-h6">Tarefas</div>
        <div class="d-flex align-center ga-2">
          <v-btn variant="text" prepend-icon="mdi-broom" @click="confirmClearAll">
            Limpar tudo
          </v-btn>
          <v-btn color="primary" prepend-icon="mdi-plus" @click="openCreate">
            Nova tarefa
          </v-btn>
        </div>
      </v-card-title>
      <v-divider />
      <v-card-text>
        <TaskTable :items="items" @edit="openEdit" @toggle="toggle" @remove="remove" />
      </v-card-text>
    </v-card>

    <v-dialog v-model="dialog" max-width="560">
      <TaskForm
        :model-value="form"
        :is-edit="!!form.id"
        @save="save"
        @cancel="dialog=false"
      />
    </v-dialog>

    <v-dialog v-model="confirmDialog" width="420">
      <v-card>
        <v-card-title>Tem certeza?</v-card-title>
        <v-card-text>Isso apagará todas as tarefas.</v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="confirmDialog=false">Cancelar</v-btn>
          <v-btn color="error" @click="clearAll">Apagar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTasksStore } from '@/stores/tasks'
import TaskTable from '@/components/tasks/TaskTable.vue'
import TaskForm from '@/components/tasks/TaskForm.vue'

const store = useTasksStore()
const items = computed(() => store.items)

const dialog = ref(false)
const confirmDialog = ref(false)
const form = ref({})

function openCreate() {
  form.value = { title: '', date: new Date().toISOString().slice(0,10), notes: '', priority: 'normal' }
  dialog.value = true
}
function openEdit(item) {
  form.value = { ...item }
  dialog.value = true
}
function save(payload) {
  if (payload.id) store.update(payload.id, payload)
  else store.create(payload)
  dialog.value = false
}
function toggle(id) { store.toggle(id) }
function remove(id) { store.remove(id) }

function confirmClearAll() { confirmDialog.value = true }
function clearAll() { store.clearAll(); confirmDialog.value = false }
</script>
