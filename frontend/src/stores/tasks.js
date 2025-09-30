// src/stores/tasks.js
import { defineStore } from "pinia";

const KEY = "agenda-tarefas:v1";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}
function save(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

// Helpers de data SEM UTC
function pad2(n) {
  return String(n).padStart(2, "0");
}
export function localISO(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
export function parseISO(iso) {
  const [y, m, dd] = (iso || "").split("-").map(Number);
  if (!y || !m || !dd) return new Date(NaN);
  return new Date(y, m - 1, dd); // Local, sem UTC
}

export const useTasksStore = defineStore("tasks", {
  state: () => ({
    // { id, title, date:'YYYY-MM-DD', done, notes, priority }
    items: load(),
  }),
  getters: {
    byDate: (state) => (isoDate) =>
      state.items.filter((t) => t.date === isoDate),
    monthMap: (state) => (year, monthIndex) => {
      // Retorna { 'yyyy-mm-dd': [tasks...] } do mês — usando parse local
      const res = {};
      state.items.forEach((t) => {
        const d = parseISO(t.date);
        if (d instanceof Date && !Number.isNaN(d.getTime())) {
          if (d.getFullYear() === year && d.getMonth() === monthIndex) {
            (res[t.date] ||= []).push(t);
          }
        }
      });
      return res;
    },
  },
  actions: {
    create(task) {
      const id = crypto.randomUUID();
      const item = { id, done: false, priority: "normal", notes: "", ...task };
      this.items.unshift(item);
      save(this.items);
      return item;
    },
    update(id, patch) {
      const i = this.items.findIndex((t) => t.id === id);
      if (i >= 0) {
        this.items[i] = { ...this.items[i], ...patch };
        save(this.items);
      }
    },
    toggle(id) {
      const t = this.items.find((x) => x.id === id);
      if (t) {
        t.done = !t.done;
        save(this.items);
      }
    },
    remove(id) {
      this.items = this.items.filter((t) => t.id !== id);
      save(this.items);
    },
    clearAll() {
      this.items = [];
      save(this.items);
    },
  },
});
