<script setup lang="ts">
import { ref } from 'vue';
import SearchInput, {type UserAndRole} from '../components/SearchInput.vue';
import { Trash } from 'lucide-vue-next';
import { createProject } from '../api/projects';
import { toast } from 'vue3-toastify';


const users = ref<UserAndRole[]>([]);
const roleNames = ["Viewer", "Contributor", "Manager"];

const internalNumber = ref("");
const name = ref("");
const shortName = ref("");

const projectId = ref<number>();

function addUser(user: UserAndRole){
  users.value.push({...user})
}

function deleteUser(user_id: number){
  for(let i=users.value.length - 1; i>=0; i--){
    if(users.value[i]!.user_id === user_id){
      users.value.splice(i, 1)
    }
  }
}

async function subbmit(){
  const response = await createProject(internalNumber.value, name.value, shortName.value, users.value);
  if(response.status == 'OK'){
    projectId.value = response.res.project_id;
  } else if (response.status === "error"){
    toast(`Network error ${response.res.code}: ${response.res.error}`)
  }
}
</script>

<template>
  <h3 class="title">Create Project</h3>
  <div>
    <div class="field">
      <label class="label">Internal Number</label>
      <div class="control">
        <input class="input" type="text" placeholder="Internal Number" v-model="internalNumber">
      </div>
    </div>

    <div class="field">
      <label class="label">Name</label>
      <div class="control">
        <input class="input" type="text" placeholder="Name" v-model="name">
      </div>
    </div>

    <div class="field">
      <label class="label">Short Name</label>
      <div class="control">
        <input class="input" type="text" placeholder="Short Name" v-model="shortName">
      </div>
    </div>

    <div class="field">
      <label class="label">Team</label>
      <SearchInput @set-user="addUser"></SearchInput>
      <table class="table is-fullwidth is-bordered">
        <thead>
          <tr>
            <th>Member</th>
            <th>Role</th>
            <th></th>
          </tr>
        </thead>
        <tbody v-if="users">
          <tr v-for="user in users">
            <td>{{ user.last_name }} {{ user.first_name }}</td>
            <td>{{ roleNames[user.role_id] }}</td>
            <td style="width: 1%;"><span style="cursor: pointer;" @click="()=>{deleteUser(user.user_id)}"><Trash :size="16"/></span></td>
          </tr>
        </tbody>
        <tbody v-else>
          <tr>
            <td colspan="2" class="no-members"><i>No project team members yet added</i></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="field">
      <div class="control">
        <button class="button is-link" @click="subbmit">Create</button>
      </div>
    </div>
    <p class="has-text-success" v-if="projectId">The project has been created. <RouterLink :to="`/project/${projectId}`" class="is-underlined">view</RouterLink></p>
  </div>
</template>
<style>
.no-members{
  text-align: center !important;
}
</style>