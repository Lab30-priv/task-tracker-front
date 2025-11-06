<script setup lang="ts">
import { onMounted, ref, watch, computed, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import SearchInputUniversal from '../components/SearchInputUniversal.vue';
import { getAllProjects, getProjectInfo, type Project } from '../api/projects';
import { type UserAndRole } from '../components/SearchInput.vue';
import { info } from '../api/user';
import { store } from '../storage';
import DateInput from '../components/DateInput.vue';
import { createTask } from '../api/tasks';
import { toast } from 'vue3-toastify';


const route = useRoute();

const title = ref("");

const projects = ref<Project[]>();
const selectedProject = ref<Project>();

const performers = ref<UserAndRole[]>();
const selectedPerformer = ref<UserAndRole>();

const description = ref("");

const authorName = ref("");

const deadlineDate = ref<Date>();

const succes = ref<boolean>(false);

onMounted(async () => {
  let id: number | null = null;
  if(typeof route.params.id === "string"){
    id = parseInt(route.params.id);
  }
  
  let response = await getAllProjects(undefined, undefined, 1000000) //TODO: fix limit, projects avalible for me

  if(response.status == "OK"){
    projects.value = response.res;
    if(id){
      const possibleProjects = response.res.filter((project) => project.project_id === id)
      if(possibleProjects.length < 1){
        toast(`Project with id=${id} doesn't exist or you have no rights to add task to the project`)
      } else {
        await nextTick(); //TODO: wtf? 
        selectedProject.value = possibleProjects[0];
      }
    }
  }

  const authorResponse = await info(store.id);
  if(authorResponse.status === "OK"){
    authorName.value = authorResponse.res.last_name + ' ' + authorResponse.res.first_name
  }
})

const errorText = ref("");
function disallowEditing(role_id: number){
  if(role_id < 1){
    errorText.value = "You have no rights to add tasks to the project"
  }
}
function allowEditing(){
  errorText.value = ""
}
const disableInputs = computed(()=>{return errorText.value !== "" || !selectedProject.value })

watch(selectedProject, async (newProject)=>{
  if(newProject){
    const response = await getProjectInfo(newProject.project_id);
    if(response.status === "OK"){
      if(response.res.role === -1 || response.res.role === 0){
        disallowEditing(response.res.role)
      } else {
        performers.value = response.res.users;
        allowEditing();
      }
    }
  } else {
    performers.value = undefined
  }
})

async function submit() {
  if(selectedProject.value && selectedPerformer.value && deadlineDate.value){
    const response = await createTask(
      selectedProject.value.project_id,
      title.value,
      selectedPerformer.value.user_id,
      store.id,
      deadlineDate.value,
      description.value
    )
    if(response.status === "OK"){
      succes.value = true
    }
  }
}
</script>
<template>
  <h3 class="title">Create task</h3>
  <div class="field" v-if="projects">
    <label class="label">Project</label>
    <SearchInputUniversal
      :items="projects"
      :main-text-fn="(project)=>{return project.name}"
      :sub-text-fn="(project)=>{return (project.internal_number + ': ' + project.short_name)}"
      :search-fn="(project, query)=>{return (project.name + ' ' + project.internal_number + ' ' + project.short_name).toLowerCase().includes(query.toLowerCase());}"
      v-model="selectedProject"
      :errorText="errorText" />
  </div>

  <div class="field">
    <label class="label">Title</label>
    <div class="control">
      <input class="input" type="text" placeholder="Name" v-model="title" :disabled="disableInputs">
    </div>
  </div>

  <div class="field">
    <label class="label">Description</label>
    <div class="control">
      <textarea class="textarea" v-model="description" :disabled="disableInputs"></textarea>
    </div>
  </div>

  <div class="field">
    <label class="label">Performer</label>
    <SearchInputUniversal
      :items="performers"
      :main-text-fn="(p)=>{return p.last_name + ' ' + p.first_name}"
      :sub-text-fn="(p)=>{return p.login}"
      :search-fn="(p, query)=>{return (p.last_name + ' ' + p.first_name).toLowerCase().includes(query.toLowerCase());}"
      v-model="selectedPerformer"/>
  </div>

  <div class="field">
    <label class="label">Author</label>
    <input class="input" type="text" v-model="authorName" disabled>
  </div>

  <div class="field">
    <label class="label">Deadline</label>
    <DateInput v-model="deadlineDate" :disabled="disableInputs"/>
    <p class="help">{{ deadlineDate }}</p>
  </div>

  <p class="buttons">
    <button class="button is-link" @click="submit">Add Task</button>
  </p>
  <p class="is-small has-text-success" v-if="succes">Task has been successfuly created</p>
</template>