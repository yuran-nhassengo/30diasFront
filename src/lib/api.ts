import axios from "axios";

// Instância do Axios
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
});

// Injeta token se existir (melhor via interceptor; aqui mantive simples)
const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

// Endpoints de autenticação
export const Auth = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),
  register: (name: string, email: string, password: string) =>
    api.post("/auth/register", { name, email, password }),
};

// Tipos
export type PromptConfig = {
  id: number;
  name: string;
  scriptTemplate: string;
  imageTemplate: string;
  defaultsJson?: unknown;
};

export const PromptCfg = {
  get: () => api.get<PromptConfig[]>("/prompt-config"),
  update: (id: number, payload: Partial<PromptConfig>) =>
    api.put(`/prompt-config/${id}`, payload),
};

export type Project = {
  id: number;
  title: string;
  context?: string;
  language?: string;
  createdAt?: string;
};

export type GeneratePayload = {
  title: string;
  context: string;
  chapters: number;
  templates: { script: string; image: string };
  presets?: unknown;
};

// Endpoints de projetos
export const Projects = {
  list: () => api.get<Project[]>("/projects"),
  create: (payload: {
    title: string;
    context?: string;
    chapters?: number;
    language?: string;
  }) => api.post<Project>("/projects", payload),
  byId: (id: number) => api.get<Project>(`/projects/${id}`),

  // ⚠️ AQUI estava o erro: crase + aspa dupla. Corrigido para crases.
  generate: (id: number, payload: GeneratePayload) =>
    api.post(`/projects/${id}/generate`, payload),

  // OK — só mantive formatação
  exportPdf: (id: number) =>
    api.post(`/projects/${id}/export/pdf`, {}, { responseType: "blob" }),
};