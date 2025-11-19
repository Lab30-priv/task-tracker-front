<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import SearchInput, {type UserAndRole} from '../components/SearchInput.vue';
import { Trash } from 'lucide-vue-next';
import { archive, createProject, deleteProject, getProjectInfo, unarchive } from '../api/projects';
import { toast } from 'vue3-toastify';
import { useRoute } from 'vue-router';
import { store } from '../storage';
import ModalCard from '../components/ModalCard.vue';


const projectId = ref<number>();

const route = useRoute();
const mode: "create" | "edit" = route.path.includes("/projects/edit") ? "edit" : "create";
let id: number | undefined;
if(typeof route.params.id === "string"){
  id = parseInt(route.params.id);
  projectId.value = id;
}
const isAdmin = computed(()=>store.id == 65535);

const users = ref<UserAndRole[]>([]);
const roleNames = ["Viewer", "Contributor", "Manager"];

const internalNumber = ref("");
const name = ref("");
const shortName = ref("");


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

const successEdit = ref(false);

const fieldsDisabled = computed<boolean>(()=>mode==='edit' && projectStatus.value === 2);

async function subbmit(){
  successEdit.value = false;
  const response = await createProject(internalNumber.value, name.value, shortName.value, users.value, id);
  if(response.status == 'OK'){
    successEdit.value = true;
    projectId.value = response.res.project_id;
  } else if (response.status === "error"){
    toast(`Network error ${response.res.code}: ${response.res.error}`)
  }
}

const projectStatus = ref(0);

onMounted(()=>{
  if(id){
    getProjectInfo(id).then(response =>{
      if(response.status === "OK" && response.res.role === 2){
        internalNumber.value = response.res.project.internal_number;
        name.value = response.res.project.name;
        shortName.value = response.res.project.short_name;
        users.value = response.res.users;
        projectStatus.value = response.res.project.project_status;
      }
    })
  }
})

function toggleArchive(){
  if(projectStatus.value == 2){
    unarchive(projectId.value!).then(response=>{
      if(response.status === "OK"){
        projectStatus.value = 1;
        toast("Project has been returned from archive")
      }
    })
  }
  if(projectStatus.value == 1){
    archive(projectId.value!).then(response=>{
      if(response.status === "OK"){
        projectStatus.value = 2;
        toast("Project has been archived")
      }
    })
  }
}

const isDeleteModalOpen = ref(false);
function openDeleteModal(){
  isDeleteModalOpen.value = true;
}
</script>

<template>
  <ModalCard
    v-model="isDeleteModalOpen"
    title="Delete project"
    :text="`This action will delete project '${internalNumber} ${name}' and all related tasks. This action can't be undone`"
    confirm-text="Delete"
    :confirm-action="async ()=>{if(projectId){deleteProject(projectId).then(res=>{if(res){$router.push('/projects')}})}}"
    style-class="is-danger"
  />
  <h3 class="title">{{mode === "create" ? "Create" : "Edit"}} project</h3>
  <div>
    <div class="field">
      <label class="label">Internal Number</label>
      <div class="control">
        <input class="input" type="text" placeholder="Internal Number" v-model="internalNumber" :disabled="fieldsDisabled">
      </div>
    </div>

    <div class="field">
      <label class="label">Name</label>
      <div class="control">
        <input class="input" type="text" placeholder="Name" v-model="name" :disabled="fieldsDisabled">
      </div>
    </div>

    <div class="field">
      <label class="label">Short Name</label>
      <div class="control">
        <input class="input" type="text" placeholder="Short Name" v-model="shortName" :disabled="fieldsDisabled">
      </div>
    </div>

    <div class="field">
      <label class="label">Team</label>
      <SearchInput @set-user="addUser" :disabled="fieldsDisabled"></SearchInput>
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
    <div class="field" style="display: flex; justify-content: space-between;">
      <div class="control" v-if="projectStatus < 2">
        <button class="button is-link" @click="subbmit">{{mode === "create" ? "Create" : "Edit"}}</button>
        <p class="help has-text-success" v-if="successEdit">The project has been {{mode === "create" ? "created" : "edited"}}. <RouterLink :to="`/project/${projectId}`" class="is-underlined">view</RouterLink></p>
      </div>
      <div class="control" v-if="projectStatus > 0">
        <button class="button is-warning" @click="toggleArchive" v-if="mode === 'edit'">{{projectStatus === 2 ? 'Return project from archinve': 'Archive project'}}</button>
        <button class="button is-danger" @click="openDeleteModal" v-if="mode === 'edit' && isAdmin">Delete project</button>
      </div>
    </div>
  </div>
</template>
<style>
.no-members{
  text-align: center !important;
}
</style>