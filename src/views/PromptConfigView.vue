<template>
<div class="grid gap-3">
<h1 class="text-2xl font-bold">Prompt Config</h1>
<div v-if="error" class="text-red-400">{{ error }}</div>
<div v-if="loading" class="opacity-70">carregando…</div>


<div v-if="cfg" class="grid gap-3">
<input v-model="cfg.name" class="px-3 py-2 rounded border border-zinc-700 bg-zinc-900" />
<div class="grid md:grid-cols-2 gap-3">
<textarea v-model="cfg.scriptTemplate" rows="10" class="w-full px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
<textarea v-model="cfg.imageTemplate" rows="10" class="w-full px-3 py-2 rounded border border-zinc-700 bg-zinc-950" />
</div>
<button @click="save" class="px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500">Salvar</button>
</div>
</div>
</template>


<script setup lang="ts">
import { onMounted, ref } from "vue";
import { PromptCfg, type PromptConfig } from "@/lib/api";


const cfg = ref<PromptConfig | null>(null);
const error = ref("");
const loading = ref(false);


async function load(){
loading.value = true; error.value = "";
try {
const { data } = await PromptCfg.get();
cfg.value = (data && data.length) ? data[0] : { id: 0, name: "Default", scriptTemplate: "", imageTemplate: "" } as any;
} catch (e: any) { error.value = e?.message || "Falha ao carregar"; }
finally { loading.value = false; }
}


async function save(){
if (!cfg.value) return;
try {
await PromptCfg.update(cfg.value.id, cfg.value);
} catch (e: any) { error.value = e?.message || "Falha ao salvar"; }
}


onMounted(load);
</script>