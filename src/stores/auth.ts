import { defineStore } from "pinia";
import { Auth, api } from "@/lib/api";


export const useAuth = defineStore("auth", {
state: () => ({ token: localStorage.getItem("token") || "", user: null as any }),
actions: {
async login(email: string, password: string) {
const { data } = await Auth.login(email, password);
this.token = data.token;
this.user = data.user;
localStorage.setItem("token", this.token);
api.defaults.headers.common.Authorization = `Bearer ${this.token}`;
},
logout() {
this.token = "";
this.user = null;
localStorage.removeItem("token");
delete api.defaults.headers.common.Authorization;
},
},
});