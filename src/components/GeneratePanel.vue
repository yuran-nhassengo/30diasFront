<template>
<div class="grid gap-3">
<h2 class="text-xl font-semibold">Gerar Roteiro & Prompts</h2>


<div class="grid gap-2 bg-zinc-900 p-3 rounded">
<label class="text-sm">Título
<input v-model="title" class="block w-full px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
</label>
<label class="text-sm">Contexto
<textarea v-model="context" rows="3" class="block w-full px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
</label>
<label class="text-sm">Capítulos
<input type="number" v-model.number="chapters" min="3" max="30" class="ml-2 w-24 px-2 py-1 rounded border border-zinc-700 bg-zinc-950" />
</label>


<div class="grid gap-2 md:grid-cols-2">
<div>
<div class="font-medium mb-1">Template do Roteiro</div>
<textarea v-model="scriptTemplate" rows="8" class="w-full px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
</div>
<div>
<div class="font-medium mb-1">Template das Imagens</div>
<textarea v-model="imageTemplate" rows="8" class="w-full px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
</div>
</div>


<button :disabled="loading || !title" @click="generate" class="px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50">Gerar</button>
<p v-if="error" class="text-red-400">{{ error }}</p>
</div>


<div v-if="story.length" class="grid gap-2">
<h3 class="text-lg font-semibold mt-2">Resultado (mock/LLM)</h3>
<div v-for="(cap, idx) in story" :key="idx" class="p-3 rounded border border-zinc-800">
<pre class="whitespace-pre-wrap">{{ cap }}</pre>
</div>
</div>
</div>
</template>


<script setup lang="ts">
import { ref } from "vue";
import { Projects } from "@/lib/api";


const props = defineProps<{ projectId: number }>();


const title = ref("");
const context = ref("");
const chapters = ref(21);
const scriptTemplate = ref(`Objetivo: Gerar roteiro completo em {{chapters}} capítulos, 1ª pessoa.\nTítulo: {{title}}\nContexto: {{context}}\nRegras: sem repetição; sem 'nos próximos capítulos'; ganchos intrínsecos.\nSaída: use cabeçalhos '# Capítulo X' e CTA em 4,8,12,16,21.`);
const imageTemplate = ref(`{{scene_label}} — {{scene_summary}}\nPersonagem: {{protagonist}} (constante)\nEmoção: {{emotion}}\nCâmera: {{camera}}\nLuz: {{lighting}}\nAmbiente: {{environment}}\nEstilo: fotografia realista —ar 16:9`);


const story = ref<string[]>([]);
const error = ref("");
const loading = ref(false);


async function generate(){
loading.value = true; error.value = ""; story.value = [];
try {
const payload = {
title: title.value,
context: context.value,
chapters: chapters.value,
templates: { script: scriptTemplate.value, image: imageTemplate.value },
presets: { protagonist: "Homem maduro de pele morena clara" }
};
const { data } = await Projects.generate(props.projectId, payload);
story.value = (data.story || []) as string[];
} catch (e: any) {
error.value = e?.response?.data?.message || e?.message || "Falha na geração";
} finally { loading.value = false; }
}
</script>