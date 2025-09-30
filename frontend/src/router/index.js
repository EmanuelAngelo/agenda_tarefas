// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

const AgendaView = () => import("@/views/AgendaView.vue");
const TasksView = () => import("@/views/TasksView.vue");

const routes = [
  { path: "/", redirect: "/agenda" },
  {
    path: "/agenda",
    name: "agenda",
    component: AgendaView,
    meta: { title: "Agenda" },
  },
  {
    path: "/tarefas",
    name: "tarefas",
    component: TasksView,
    meta: { title: "Tarefas" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.afterEach((to) => {
  if (to.meta?.title) document.title = `${to.meta.title}`;
});

export default router;
