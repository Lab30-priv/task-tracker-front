<script setup lang="ts">
import { ref } from 'vue';
import { createUser } from '../api/user';
import { RouterLink } from 'vue-router';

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
  }
}
</script>

<template>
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
    <button class="button is-link" @click="submit" :disabled="!(firstName && lastName && login && password)">Create User</button>
    <p v-if="status === 'is-success'" class="help is-success">
      User have been created.
      <RouterLink :to="`/users/${message}`">Go to user page</RouterLink>
    </p>
    <p v-if="status === 'is-danger'" class="help is-danger">
      Error: {{ message }}
    </p>
  </div>

</template>