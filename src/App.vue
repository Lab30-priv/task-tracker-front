<template>
  <component :is="layout">
    <router-view />
  </component>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import LoginLayout from './layouts/LoginLayout.vue';
import MainLayout from './layouts/MainLayout.vue';

const route = useRoute();

const layout = computed(() => {
  return route.meta.layout === 'login' ? LoginLayout : MainLayout;
});
</script>