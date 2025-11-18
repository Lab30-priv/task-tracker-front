<script setup lang="ts">
import { ref } from 'vue';
import { getAllUsers, type User } from '../api/user';
import { Edit, Package2 } from 'lucide-vue-next';
import { store } from '../storage';

const users = ref<User[]>();

getAllUsers(true).then(responce=>{
  if(responce.status === "OK"){
    users.value = responce.res
  }
})
</script>

<template>
  <h3 class="title">Users</h3>
  <p class="buttons" v-if="store.id === 65535">
    <RouterLink class="button" to="/users/create">Create user</RouterLink>
  </p>
  <table class="users-table table is-bordered is-fullwidth is-hoverable">
    <thead>
      <tr>
        <th>Name</th>
        <th>Login</th>
        <th v-if="store.id === 65535"></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in users" @click="$router.push(`/users/${user.user_id}`)" class="pointer">
        <td><div class="flex-hc">
          <Package2 class="w-1em h-1em" style="margin-bottom: -0.15em;" v-if="user.archived === 1"/>
          <span>{{ user.last_name }} {{ user.first_name }}</span>
          </div>
        </td>
        <td>{{ user.login }}</td>
        <td v-if="store.id === 65535" class="minimized" style="cursor: initial;">
          <div class="flex-hc pointer" @click="(e)=> {e.stopPropagation(); $router.push(`/users/edit/${user.user_id}`)}"><Edit class="w-1em h-1em"/></div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style lang="css" scoped>
.minimized{
  vertical-align: middle;
  width: 1%;
}
</style>