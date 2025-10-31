<script setup lang="ts">
import { store } from '../storage';
import { info, type User } from '../api/user';
import { onMounted, ref } from 'vue';
const userInfo = ref<User>();

onMounted(async ()=>{
  info(store.id).then(response => {
    if(response.status === "OK"){
      userInfo.value = response.res
    }
  })
})
</script>

<template>
  <h3 class="title">{{ userInfo?.last_name }} {{ userInfo?.first_name }}</h3>
  <p>{{ userInfo?.login }}</p>
</template>