<!-- src/components/tasks/TaskTable.vue -->
<template>
  <v-data-table
    :headers="headers"
    :items="items"
    item-key="id"
    density="comfortable"
    class="elevation-1"
  >
    <template #item.done="{ item }">
      <v-checkbox-btn :model-value="item.done" @click="$emit('toggle', item.id)" />
    </template>

    <template #item.priority="{ item }">
      <v-chip :color="prioColor(item.priority)" variant="tonal" size="small">
        {{ labelPrio(item.priority) }}
      </v-chip>
    </template>

    <template #item.date="{ item }">
      {{ formatDate(item.date) }}
    </template>

    <template #item.actions="{ item }">
      <v-btn size="small" icon="mdi-pencil" variant="text" @click="$emit('edit', item)" />
      <v-btn size="small" icon="mdi-delete" color="error" variant="text" @click="$emit('remove', item.id)" />
    </template>
  </v-data-table>
</template>

<script setup>
const props = defineProps({ items: { type: Array, default: () => [] } })
defineEmits(['edit','toggle','remove'])

const headers = [
  { title: 'OK', key: 'done', width: 80 },
  { title: 'Título', key: 'title' },
  { title: 'Data', key: 'date', width: 150 },
  { title: 'Prioridade', key: 'priority', width: 140 },
  { title: 'Ações', key: 'actions', sortable: false, width: 120 },
]

function prioColor(p) {
  return p === 'alta' ? 'error' : p === 'normal' ? 'primary' : 'secondary'
}
function labelPrio(p) {
  return p === 'alta' ? 'Alta' : p === 'baixa' ? 'Baixa' : 'Normal'
}

// Helpers de data SEM UTC
function parseISO(iso){
  const [y,m,d] = (iso||'').split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m-1, d) // Local date
}
function formatDate(iso) {
  const d = parseISO(iso)
  if (!d || Number.isNaN(d.getTime())) return iso || ''
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
</script>
