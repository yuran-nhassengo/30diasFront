<template>
<div class="max-w-sm mx-auto">
<h1 class="text-2xl font-bold mb-4">Entrar</h1>
<form @submit.prevent="submit" class="grid gap-3">
<input v-model="email" type="email" placeholder="email" class="px-3 py-2 rounded border border-zinc-700 bg-zinc-900" />
<input v-model="password" type="password" placeholder="senha" class="px-3 py-2 rounded border border-zinc-700 bg-zinc-900" />
<button :disabled="loading" class="px-3 py-2 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50">Entrar</button>
</form>
<p v-if="error" class="text-red-400 mt-2">{{ error }}</p>
</div>
</template>


<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "@/stores/auth";


const router = useRouter();
const auth = useAuth();
const email = ref("");
const password = ref("");
const loading = ref(false);
const error = ref("");


async function submit(){
loading.value = true; error.value = "";
try {
await auth.login(email.value, password.value);
router.push({ name: "projects" });
} catch (e: any) {
error.value = e?.response?.data?.message || e?.message || "Erro ao entrar";
} finally {
loading.value = false;
}
}
</script>