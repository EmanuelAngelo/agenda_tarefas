<!-- src/components/calendar/CalendarMonth.vue -->
<template>
  <div>
    <!-- Cabeçalho dias da semana -->
    <v-row dense class="mb-2">
      <v-col
        v-for="(w, i) in weekdays"
        :key="i"
        cols="12"
        sm="1"
        class="text-center text-caption text-medium-emphasis"
      >
        {{ w }}
      </v-col>
    </v-row>

    <!-- Grade 6x7 -->
    <v-row dense>
      <v-col
        v-for="cell in cells"
        :key="cell.key"
        cols="12"
        sm="1"
        md="1"
        lg="1"
        xl="1"
        class="pb-2"
      >
        <v-sheet
          class="pa-2 rounded-lg"
          :elevation="cell.inMonth ? 1 : 0"
          :color="
            cell.iso === selected
              ? 'primary'
              : cell.iso === todayISO
              ? 'secondary'
              : undefined
          "
          :variant="
            cell.iso === selected || cell.iso === todayISO ? 'tonal' : 'text'
          "
          @click="$emit('select-day', cell.iso)"
          style="cursor: pointer; min-height: 96px"
        >
          <div class="d-flex align-center justify-space-between">
            <span class="text-body-2">{{ cell.day }}</span>
            <v-avatar
              v-if="(tasksByDate[cell.iso]?.length ?? 0) > 0"
              size="18"
              variant="tonal"
              color="primary"
            >
              <span class="text-caption">{{
                tasksByDate[cell.iso].length
              }}</span>
            </v-avatar>
          </div>

          <div class="mt-2">
            <v-chip
              v-for="t in (tasksByDate[cell.iso] || []).slice(0, 2)"
              :key="t.id"
              size="x-small"
              class="me-1 mb-1"
              :color="t.done ? 'success' : 'info'"
              variant="tonal"
            >
              {{ t.title }}
            </v-chip>
            <div
              v-if="(tasksByDate[cell.iso]?.length || 0) > 2"
              class="text-caption text-medium-emphasis"
            >
              +{{ tasksByDate[cell.iso].length - 2 }} mais
            </div>
          </div>
        </v-sheet>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { computed } from "vue";

// Props
const props = defineProps({
  year: { type: Number, required: true },
  month: { type: Number, required: true }, // 0..11
  tasksByDate: { type: Object, default: () => ({}) },
  selected: { type: String, default: "" }, // yyyy-mm-dd
});
defineEmits(["select-day"]);

// Helpers de data SEM UTC
function pad2(n) {
  return String(n).padStart(2, "0");
}
function localISO(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

const weekdays = ["D", "S", "T", "Q", "Q", "S", "S"];
const todayISO = localISO(new Date());

const cells = computed(() => {
  const first = new Date(props.year, props.month, 1); // local
  const startWeekday = first.getDay(); // 0..6
  const start = new Date(props.year, props.month, 1 - startWeekday); // domingo anterior/igual

  const res = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i); // local
    const iso = localISO(d); // SEM toISOString()
    res.push({
      key: iso,
      iso,
      day: d.getDate(),
      inMonth: d.getMonth() === props.month,
    });
  }
  return res;
});
</script>
