<script setup lang="ts">
import { store } from '../storage';
import { endAllSessions, info, type User } from '../api/user';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { toast } from 'vue3-toastify';

const router = useRouter();

const userInfo = ref<User>();

onMounted(async ()=>{
  info(store.id).then(response => {
    if(response.status === "OK"){
      userInfo.value = response.res
    } else if (response.status === "error"){
      toast(`Network error ${response.res.code}: ${response.res.error}`)
    }
  })
})

function endSessions(){
  endAllSessions().then(response => {
    if(response.status == "OK"){
      store.id = 0;
      store.token = '';
      router.push('/login');
      localStorage.removeItem("token");
      localStorage.removeItem("id");
    }
  })
}
</script>

<template>
  <h3 class="title">{{ userInfo?.last_name }} {{ userInfo?.first_name }}</h3>
  <p>{{ userInfo?.login }}</p>
  <p class="buttons">
    <button class="button is-danger" @click="endSessions">End all sessions</button>
  </p>
</template>