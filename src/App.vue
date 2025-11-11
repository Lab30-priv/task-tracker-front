<template>
  <component :is="layout">
    <router-view />
  </component>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import LoginLayout from './layouts/LoginLayout.vue';
import MainLayout from './layouts/MainLayout.vue';
import { store } from './storage';
import { info } from './api/user';

const router = useRouter();

if(!store.id){
  store.id = 0;
  store.token = '';
  localStorage.removeItem("id");
  localStorage.removeItem("token");
} else if(store.token){
  info(store.id).then(response=>{
    if(response.status === "error" && response.res.code === 403){
      store.id = 0;
      store.token = '';
      localStorage.removeItem("id");
      localStorage.removeItem("token");
      router.push('/login');
    }
  })
}
const route = useRoute();

const layout = computed(() => {
  return route.meta.layout === 'login' ? LoginLayout : MainLayout;
});
</script>