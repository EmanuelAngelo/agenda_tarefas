<!-- src/components/calendar/CalendarMonth.vue -->
<template>
  <div class="calendar">
    <!-- Cabeçalho dos dias da semana -->
    <div class="calendar-weekdays">
      <div v-for="(w, i) in weekdays" :key="i" class="weekday text-caption">
        {{ w }}
      </div>
    </div>

    <!-- Grade 6x7 -->
    <div class="calendar-grid">
      <v-sheet
        v-for="cell in cells"
        :key="cell.key"
        class="pa-2 rounded-lg calendar-cell"
        :class="cellClasses(cell)"
        :elevation="cell.inMonth ? 1 : 0"
        @click="$emit('select-day', cell.iso)"
        v-ripple
        style="cursor: pointer; min-height: 112px"
      >
        <!-- Topo da célula: número + contador -->
        <div class="d-flex align-center justify-space-between">
          <span class="text-body-2 day-number">{{ cell.day }}</span>

          <v-avatar
            v-if="(tasksByDate[cell.iso]?.length ?? 0) > 0"
            size="18"
            class="count-badge"
            variant="tonal"
            color="yellow"
          >
            <span class="text-caption">{{ tasksByDate[cell.iso].length }}</span>
          </v-avatar>
        </div>

        <!-- Conteúdo: marcadores por prioridade/done -->
        <div class="mt-2">
          <!-- Dia NÃO selecionado: bolinhas coloridas (até 5) -->
          <div
            v-if="cell.iso !== selected"
            class="d-flex align-center flex-wrap"
            style="gap: 6px"
          >
            <template
              v-for="t in (tasksByDate[cell.iso] || []).slice(0, 5)"
              :key="t.id"
            >
              <v-icon
                icon="mdi-circle"
                :color="colorForTask(t)"
                size="10"
                aria-hidden="true"
              />
            </template>

            <span
              v-if="(tasksByDate[cell.iso]?.length || 0) > 5"
              class="text-caption more-indicator"
            >
              +{{ tasksByDate[cell.iso].length - 5 }}
            </span>
          </div>

          <!-- Dia SELECIONADO: chips com títulos -->
          <div
            v-else
            class="d-flex flex-wrap"
            style="gap: 6px; max-height: 72px; overflow: auto"
          >
            <v-chip
              v-for="t in tasksByDate[cell.iso] || []"
              :key="t.id"
              size="x-small"
              :color="colorForTask(t)"
              variant="tonal"
              class="me-1 chip-task"
              :class="{ 'task-done': !!t.done }"
              title="Tarefa"
            >
              {{ t.title }}
            </v-chip>
          </div>
        </div>
      </v-sheet>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true }, // 0..11
  tasksByDate: { type: Object, default: () => ({}) },
  selected: { type: String, default: "" }, // 'YYYY-MM-DD'
});
defineEmits(["select-day"]);

// Helpers (datas locais, sem UTC)
function pad2(n) {
  return String(n).padStart(2, "0");
}
function localISO(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function colorForTask(t) {
  if (t?.done) return "success";
  if (t?.priority === "alta") return "error";
  if (t?.priority === "baixa") return "secondary";
  return "yellow"; // normal
}

const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];
const todayISO = localISO(new Date());

const cells = computed(() => {
  const first = new Date(props.year, props.month, 1);
  const startWeekday = first.getDay();
  const start = new Date(props.year, props.month, 1 - startWeekday);
  const res = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = localISO(d);
    res.push({
      key: iso,
      iso,
      day: d.getDate(),
      inMonth: d.getMonth() === props.month,
    });
  }
  return res;
});

function cellClasses(cell) {
  return {
    selected: cell.iso === props.selected, // prioridade visual
    today: cell.iso === todayISO && cell.iso !== props.selected,
    "out-month": !cell.inMonth,
  };
}
</script>

<style scoped>
/* GRID */
.calendar {
  width: 100%;
}
.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  margin-bottom: 8px;
}
.weekday {
  text-align: center;
  opacity: 0.7;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
}

/* ESTADOS */
.out-month {
  opacity: 0.55;
}

/* HOJE (não selecionado): realce suave compatível com dark */
.today {
  background-color: color-mix(
    in oklab,
    rgb(var(--v-theme-secondary)) 22%,
    transparent
  );
  border: 1px solid
    color-mix(in oklab, rgb(var(--v-theme-secondary)) 60%, transparent);
}

/* SELECIONADO: fundo primary + texto on-primary (alto contraste) */
.selected {
  background-color: rgb(var(--v-theme-primary)) !important;
  color: rgb(var(--v-theme-on-primary)) !important;
  /* leve “anel” interno pra destacar em dark */
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.18);
}

/* Ajustes para conteúdo dentro da célula selecionada */
.selected .day-number,
.selected .more-indicator {
  color: rgb(var(--v-theme-on-primary)) !important;
}
.selected .count-badge {
  /* avatar de contador fica discreto sobre primary */
  background-color: color-mix(
    in oklab,
    rgb(var(--v-theme-on-primary)) 16%,
    transparent
  ) !important;
  color: rgb(var(--v-theme-on-primary)) !important;
  border: 1px solid
    color-mix(in oklab, rgb(var(--v-theme-on-primary)) 32%, transparent);
}

/* Chips no dia selecionado: mantêm contraste mesmo em dark */
.selected .chip-task {
  /* deixa os chips um pouco mais nítidos sobre o primary */
  filter: saturate(1.1) brightness(1.05);
}

/* Tarefa concluída: traço */
.task-done {
  text-decoration: line-through;
}
</style>
