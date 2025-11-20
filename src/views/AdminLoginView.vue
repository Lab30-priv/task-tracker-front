<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { adminAuth, checkAdminAuth } from '../api/user';
import { delay } from '../utils';
import { store } from '../storage';
import { useRouter} from 'vue-router';

const router = useRouter();

const toptInput = ref<string>("");
const passwordInput = ref<string>("");
const errorText = ref("");
const isLoading = ref(false);

const token = ref<string | null>(localStorage.getItem('token'));

onMounted(()=>{
  if(token.value){
    checkAdminAuth().then(authed=>{
      if(authed){
        router.push('/users')
      }}
    )
  }
})

async function submit(){
  errorText.value = "";
  isLoading.value = true;
  await(delay(300));

  const response = await adminAuth(passwordInput.value, toptInput.value);
  if(response.status === "OK"){
    store.token = response.res.token;
    localStorage.setItem("token", response.res.token);

    store.id = 65535;
    localStorage.setItem("id", String(store.id));

    // console.log(response.res.token);

    router.push('/users');
  } else {
    // console.log(response.res);
    errorText.value = response.res.error;
  }
  isLoading.value = false;
}

</script>

<template>
  <div class="center-container" v-if="!token">
    <div class="card login-form">
      <div class="card-content">
        <div class="content">
          <h3 class="title">Admin</h3>
          <div class="field">
            <label class="label">Password</label>
            <div class="control">
              <input class="input" type="password" placeholder="password" v-model="passwordInput">
            </div>
          </div>

          <div class="field">
            <label class="label">Auth Key</label>
            <div class="control">
              <input class="input" type="tel" placeholder="XXX XXX" v-model="toptInput" @keydown.enter="submit">
            </div>
          </div>

          <p v-if="errorText" class="is-small has-text-danger">{{ errorText }}</p>
          
          <div class="field">
            <div class="control">
              <button class="button is-link is-fullwidth" :class="{'is-loading': isLoading}" @click="submit">Auth as admin</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
  <div v-else>You are already authed as user. To login as admin deauth first</div>
</template>
<style>
.center-container{
  height: 100vh;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-form {
  width: 90%;
  max-width: 400px !important;
}
</style>