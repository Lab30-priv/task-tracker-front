<script setup lang="ts">
import { store } from '../storage';
import { info } from '../api/user';
import { onMounted, ref } from 'vue';
const userInfo = ref("");
onMounted(async ()=>{
  userInfo.value = JSON.stringify(await info(store.id))
})
</script>
<template>
  profile
  token: {{ store.token }}
  userInfo: {{ userInfo }}
</template>