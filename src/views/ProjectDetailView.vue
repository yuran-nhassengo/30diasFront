<template>
<div class="grid gap-4">
<h1 class="text-2xl font-bold">Projeto #{{ id }}</h1>


<div class="flex gap-2">
<button @click="tab='script'" :class="btn(tab==='script')">Roteiro</button>
<button @click="tab='prompts'" :class="btn(tab==='prompts')">Prompts de Imagem</button>
<button @click="exportPdf" class="px-3 py-2 rounded bg-indigo-600 hover:bg-indigo-500 ml-auto">Exportar PDF</button>
</div>


<GeneratePanel v-if="tab==='script'" :project-id="idNum" />
<div v-else>
<p class="opacity-80">(Lista de prompts gerados aparecerá aqui após a geração.)</p>
</div>
</div>
</template>


<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import GeneratePanel from "@/components/GeneratePanel.vue";
import { Projects } from "@/lib/api";


const route = useRoute();
const id = computed(() => route.params.id as string);
const idNum = computed(() => Number(id.value));
const tab = ref<'script'|'prompts'>("script");


function btn(active: boolean){
return `px-3 py-2 rounded ${active ? 'bg-zinc-800' : 'bg-zinc-900 hover:bg-zinc-800'} border border-zinc-700`;
}


async function exportPdf(){
const res = await Projects.exportPdf(idNum.value);
const blob = new Blob([res.data], { type: 'application/pdf' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url; a.download = `projeto-${idNum.value}.pdf`; a.click();
URL.revokeObjectURL(url);
}
</script>