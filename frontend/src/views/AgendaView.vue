<!-- src/views/AgendaView.vue -->
<template>
  <v-container fluid class="pa-0">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <div class="text-h6">Agenda do Mês</div>
        <div class="d-flex align-center">
          <v-btn icon="mdi-chevron-left" variant="text" @click="prevMonth" />
          <div class="mx-4 text-subtitle-1">{{ monthLabel }}</div>
          <v-btn icon="mdi-chevron-right" variant="text" @click="nextMonth" />
        </div>
      </v-card-title>
      <v-divider />
      <v-card-text>
        <CalendarMonth
          :year="year"
          :month="month"
          :tasks-by-date="tasksByDate"
          :selected="selectedISO"
          @select-day="selectDay"
        />
      </v-card-text>
    </v-card>

    <v-card class="mt-6">
      <v-card-title class="text-subtitle-1">
        Tarefas em {{ selectedDateLabel }}
      </v-card-title>
      <v-divider />
      <v-card-text>
        <div v-if="dayTasks.length === 0" class="text-medium-emphasis">
          Sem tarefas nesta data.
        </div>

        <v-list v-else lines="two" density="comfortable">
          <v-list-item
            v-for="t in dayTasks"
            :key="t.id"
            :title="t.title"
            :subtitle="t.notes"
          >
            <template #prepend>
              <v-checkbox-btn
                :model-value="t.done"
                @click="store.toggle(t.id)"
                density="compact"
              />
            </template>
            <template #append>
              <v-chip
                :color="t.done ? 'success' : 'primary'"
                variant="tonal"
                size="small"
              >
                {{ t.done ? "Concluída" : "Pendente" }}
              </v-chip>
            </template>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { computed, ref } from "vue";
import { useTasksStore } from "@/stores/tasks";
import CalendarMonth from "@/components/calendar/CalendarMonth.vue";

// Helpers locais
function pad2(n) {
  return String(n).padStart(2, "0");
}
function localISO(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function parseISO(iso) {
  const [y, m, dd] = (iso || "").split("-").map(Number);
  return new Date(y, (m || 1) - 1, dd || 1);
}

const store = useTasksStore();
const today = new Date();
const year = ref(today.getFullYear());
const month = ref(today.getMonth());

const monthLabel = computed(() =>
  new Date(year.value, month.value, 1).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  })
);

function prevMonth() {
  const d = new Date(year.value, month.value - 1, 1);
  year.value = d.getFullYear();
  month.value = d.getMonth();
}
function nextMonth() {
  const d = new Date(year.value, month.value + 1, 1);
  year.value = d.getFullYear();
  month.value = d.getMonth();
}

const selectedISO = ref(localISO(new Date()));
const tasksByDate = computed(() => store.monthMap(year.value, month.value));
function selectDay(iso) {
  selectedISO.value = iso;
}

const selectedDateLabel = computed(() =>
  parseISO(selectedISO.value).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  })
);
const dayTasks = computed(() => store.byDate(selectedISO.value));
</script>
