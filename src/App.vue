<template>
  <component :is="layout">
    <router-view />
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import LoginLayout from './layouts/LoginLayout.vue';
import MainLayout from './layouts/MainLayout.vue';
import { store } from './storage';
import { checkAdminAuth, info } from './api/user';

if (window.matchMedia("(prefers-color-scheme: dark)").matches){
  document.documentElement.setAttribute('data-theme', 'dark')
}

const router = useRouter();
store.id = parseInt(localStorage.getItem("id") || "0")
store.token = localStorage.getItem("token") || ""


// alert(`${store.id} ${store.token}`)
if (!store.id) {
  store.id = 0;
  store.token = '';
  localStorage.removeItem("id");
  localStorage.removeItem("token");
} else if (store.token) {
  if (store.id === 65535) {
    checkAdminAuth().then(response => {
      if (!response) {
        store.id = 0;
        store.token = '';
        localStorage.removeItem("id");
        localStorage.removeItem("token");
        router.push('/admin-login');
      }
    })
  } else {
    info(store.id).then(response => {
      if (response.status === "error" && response.res.code === 403) {
        store.id = 0;
        store.token = '';
        localStorage.removeItem("id");
        localStorage.removeItem("token");
        router.push('/login');
      }
    })
  }
}
const route = useRoute();

const layout = computed(() => {
  return route.meta.layout === 'login' ? LoginLayout : MainLayout;
});
</script>