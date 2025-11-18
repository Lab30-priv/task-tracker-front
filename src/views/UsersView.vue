<script setup lang="ts">
import { ref } from 'vue';
import { getAllUsers, type User } from '../api/user';
import { ArchiveRestore, Edit } from 'lucide-vue-next';

const users = ref<User[]>();

getAllUsers().then(responce=>{
  if(responce.status === "OK"){
    users.value = responce.res
  }
})
</script>

<template>
  <h3 class="title">Users</h3>
  <p class="buttons">
    <RouterLink class="button" to="/users/create">Create user</RouterLink>
  </p>
  <table class="users-table table is-bordered is-fullwidth is-hoverable">
    <thead>
      <tr>
        <th>Name</th>
        <th>Login</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in users">
        <td>{{ user.last_name }} {{ user.first_name }}</td>
        <td>{{ user.login }}</td>
        <td>
          <div class="flex-hc pointer" v-if="user.archived === 1"><ArchiveRestore class="w-1em h-1em"/></div>
          <div class="flex-hc pointer" @click="(()=> $router.push(`/users/edit/${user.user_id}`))" v-else><Edit class="w-1em h-1em"/></div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style lang="css" scoped>
.users-table td:last-child{
  vertical-align: middle;
  width: 1%;
}

</style>