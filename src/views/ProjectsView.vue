<template>
<div class="grid gap-4">
<h1 class="text-2xl font-bold">Projetos</h1>


<form @submit.prevent="create" class="grid gap-2 bg-zinc-900 p-3 rounded">
<input v-model="title" placeholder="Título" class="px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
<textarea v-model="context" rows="2" placeholder="Contexto" class="px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
<label class="text-sm opacity-80">Capítulos (3–30)
<input type="number" v-model.number="chapters" min="3" max="30" class="ml-2 w-24 px-2 py-1 rounded border border-zinc-700 bg-zinc-950" />
</label>
<button class="px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500">Criar projeto</button>
</form>


<div v-if="error" class="text-red-400">{{ error }}</div>


<ul class="grid gap-2">
<li v-for="p in projects" :key="p.id" class="p-3 rounded border border-zinc-800">
<div class="flex items-center gap-2">
<router-link :to="{ name: 'project-detail', params: { id: p.id } }" class="font-semibold">{{ p.title }}</router-link>
<span class="opacity-60 text-sm">#{{ p.id }}</span>
</div>
<div class="opacity-70 text-sm">{{ p.context }}</div>
</li>
</ul>
</div>
</template>


<script setup lang="ts">
import { ref, onMounted } from "vue";
import { Projects, type Project } from "@/lib/api";


const projects = ref<Project[]>([]);
const title = ref("");
const context = ref("");
const chapters = ref(21);
const error = ref("");


async function load(){
try {
const { data } = await Projects.list();
projects.value = data as any;
} catch (e: any) { error.value = e?.message || "Falha ao carregar projetos"; }
}


async function create(){
try {
const { data } = await Projects.create({ title: title.value, context: context.value, chapters: chapters.value });
projects.value.unshift(data as any);
title.value = ""; context.value = ""; chapters.value = 21;
} catch (e: any) { error.value = e?.message || "Falha ao criar"; }
}


onMounted(load);
</script>