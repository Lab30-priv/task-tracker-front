<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { login } from '../api/user';
import { delay } from '../utils';
import { store } from '../storage';
import { useRouter} from 'vue-router';

const router = useRouter();

const loginInput = ref<string>("");
const passwordInput = ref<string>("");
const errorText = ref("");
const isLoading = ref(false);

const token = ref<string | null>(localStorage.getItem('token'));

onMounted(()=>{
  if(token.value){
    router.push('/profile')
  }
})

async function submit(){
  errorText.value = "";
  isLoading.value = true;
  await(delay(300));

  const response = await login(loginInput.value, passwordInput.value);
  if(response.status === "OK"){
    store.token = response.res.token;
    localStorage.setItem("token", response.res.token);

    store.id = response.res.id;
    localStorage.setItem("id", String(response.res.id));

    // console.log(response.res.token);

    router.push('/');
  } else {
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
          <div class="field">
            <label class="label">Login</label>
            <div class="control">
              <input class="input" type="text" placeholder="login" v-model="loginInput">
            </div>
          </div>

          <div class="field">
            <label class="label">Password</label>
            <div class="control">
              <input class="input" type="password" placeholder="password" v-model="passwordInput" @keydown.enter="submit">
            </div>
          </div>

          <p v-if="errorText" class="is-small has-text-danger">{{ errorText }}</p>
          
          <div class="field">
            <div class="control">
              <button class="button is-link is-fullwidth" :class="{'is-loading': isLoading}" @click="submit">Login</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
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