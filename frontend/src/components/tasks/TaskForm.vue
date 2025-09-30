<!-- src/components/tasks/TaskForm.vue -->
<template>
  <v-card>
    <v-card-title>{{ isEdit ? "Editar tarefa" : "Nova tarefa" }}</v-card-title>
    <v-divider />
    <v-card-text>
      <v-form @submit.prevent="submit" ref="formRef">
        <v-text-field
          v-model="model.title"
          label="Título"
          :rules="[(v) => !!v || 'Informe o título']"
          required
        />
        <v-textarea v-model="model.notes" label="Notas" rows="3" />

        <v-text-field
          v-model="model.date"
          label="Data (YYYY-MM-DD)"
          hint="Formato ISO local (ex.: 2025-09-30)"
          persistent-hint
        />

        <v-select
          v-model="model.priority"
          :items="prioridades"
          item-title="label"
          item-value="value"
          label="Prioridade"
        />
      </v-form>
    </v-card-text>
    <v-divider />
    <v-card-actions>
      <v-spacer />
      <v-btn variant="text" @click="$emit('cancel')">Cancelar</v-btn>
      <v-btn color="primary" @click="submit">Salvar</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { reactive, ref, watch } from "vue";

// Helpers
function pad2(n) {
  return String(n).padStart(2, "0");
}
function localISO(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

const props = defineProps({ modelValue: Object, isEdit: Boolean });
const emit = defineEmits(["save", "cancel"]);

const prioridades = [
  { label: "Baixa", value: "baixa" },
  { label: "Normal", value: "normal" },
  { label: "Alta", value: "alta" },
];

const blank = {
  title: "",
  notes: "",
  date: localISO(new Date()),
  priority: "normal",
};
const model = reactive({ ...blank });
const formRef = ref(null);

watch(
  () => props.modelValue,
  (v) => Object.assign(model, blank, v || {}),
  { immediate: true }
);

function submit() {
  if (!model.title?.trim()) return;
  emit("save", { ...model });
}
</script>
