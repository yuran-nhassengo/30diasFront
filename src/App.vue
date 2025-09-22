<template>
<div class="min-h-screen bg-zinc-950 text-zinc-100">
<header class="p-4 border-b border-zinc-800 flex items-center gap-4">
<RouterLink to="/projects" class="font-bold">StoryGen</RouterLink>
<nav class="ml-auto flex items-center gap-3">
<RouterLink to="/prompt-config">Prompt Config</RouterLink>
<button v-if="token" @click="logout" class="px-3 py-1 rounded bg-zinc-800 hover:bg-zinc-700">Sair</button>
<RouterLink v-else to="/login">Entrar</RouterLink>
</nav>
</header>
<main class="p-4 max-w-5xl mx-auto">
<RouterView />
</main>
</div>
</template>


<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
import { storeToRefs } from "pinia";
import { useAuth } from "@/stores/auth";
const auth = useAuth();
const { token } = storeToRefs(auth);
const logout = () => auth.logout();
</script>


<style>
/* utilitário mínimo caso não use Tailwind */
body { margin: 0; font-family: ui-sans-serif, system-ui; }
</style>