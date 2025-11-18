<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { createUser, editUser, info, type User } from '../api/user';
import { RouterLink, useRoute } from 'vue-router';
import { toast } from 'vue3-toastify';

const route = useRoute();
const mode: "create" | "edit" = route.path.includes("/edit") ? "edit" : "create";
let id: number | null = null;
if(typeof route.params.id === "string"){
  id = parseInt(route.params.id);
}
let userId: number | null = mode === "edit" ? id : null;

const firstName = ref<string>();
const lastName = ref<string>();
const login = ref<string>();
const password = ref<string>();
const message = ref<string>();
const status = ref<'is-danger' | 'is-success'>();

function submit() {
  status.value = undefined;
  message.value = undefined;

  if (firstName.value && lastName.value && login.value && password.value) {
    if(mode === 'create'){
      createUser(firstName.value, lastName.value, login.value, password.value)
        .then(response=>{
          if(response.status === "OK"){
            status.value = 'is-success';
            message.value = response.res.user_id;
          } else {
            status.value = 'is-danger';
            message.value = response.res.code + ' ' + response.res.error
          }
        })
    } else {
      if(userId){
        editUser(userId, firstName.value, lastName.value, login.value, password.value)
          .then(response=>{
            if(response.status === "OK"){
              status.value = 'is-success';
              message.value = response.res.user_id;
            } else {
              status.value = 'is-danger';
              message.value = response.res.code + ' ' + response.res.error
            }
          })
      }
    }
  }
}

onMounted(()=>{
  if(userId){
    info(userId).then(response => {
      if(response.status === "OK"){
        firstName.value = response.res.first_name
        lastName.value = response.res.last_name
        login.value = response.res.login
        password.value = ""
      } else {
        toast(`${response.res.code} ${response.res.error}`)
      }
    })
  }
})
</script>

<template>
  <h3 class="title">{{ mode === 'edit' ? 'Edit' : 'Create' }} user</h3>
  <div class="field">
    <label class="label">First Name</label>
    <div class="control">
      <input class="input" type="text" placeholder="First Name" v-model="firstName">
    </div>
  </div>

  <div class="field">
    <label class="label">Last Name</label>
    <div class="control">
      <input class="input" type="text" placeholder="Last Name" v-model="lastName">
    </div>
  </div>

  <div class="field">
    <label class="label">Login</label>
    <div class="control">
      <input class="input" type="text" placeholder="Login" v-model="login">
    </div>
  </div>

  <div class="field">
    <label class="label">Password</label>
    <div class="control">
      <input class="input" type="text" placeholder="Password" v-model="password">
    </div>
  </div>

  <div class="field">
    <button class="button is-link" @click="submit" :disabled="!(firstName && lastName && login && password)">{{ mode === 'edit' ? 'Edit' : 'Create' }}</button>
    <p v-if="status === 'is-success'" class="help is-success">
      <span>User have been {{mode === "create" ? "creat" : "edit"}}ed.</span>
      <RouterLink :to="`/users/${message}`">Go to user page</RouterLink>
    </p>
    <p v-if="status === 'is-danger'" class="help is-danger">
      Error: {{ message }}
    </p>
  </div>

</template>