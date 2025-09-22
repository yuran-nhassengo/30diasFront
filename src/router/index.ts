import { createRouter, createWebHistory } from "vue-router";
import LoginView from "@/views/LoginView.vue";
import ProjectsView from "@/views/ProjectsView.vue";
import ProjectDetailView from "@/views/ProjectDetailView.vue";
import PromptConfigView from "@/views/PromptConfigView.vue";


const router = createRouter({
history: createWebHistory(import.meta.env.BASE_URL),
routes: [
{ path: "/login", name: "login", component: LoginView },
{ path: "/projects", name: "projects", component: ProjectsView, meta: { requiresAuth: true } },
{ path: "/projects/:id", name: "project-detail", component: ProjectDetailView, meta: { requiresAuth: true } },
{ path: "/prompt-config", name: "prompt-config", component: PromptConfigView, meta: { requiresAuth: true } },
{ path: "/", redirect: "/projects" },
],
});


router.beforeEach((to, _from, next) => {
const token = localStorage.getItem("token");
if (to.meta.requiresAuth && !token) return next({ name: "login" });
if (to.name === "login" && token) return next({ name: "projects" });
next();
});


export default router;