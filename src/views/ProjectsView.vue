<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getAllProjects, type Project } from '../api/projects';
import { useRouter } from 'vue-router';

const router = useRouter();

const projects = ref<Project[]>();

onMounted(async () => {
  const response = await getAllProjects();
  if (response.status === "OK") {
    projects.value = response.res
  }
  console.log(response)
})

function openProjectPage(id: number){
  router.push(`/project/${id}`)
}

</script>
<template>
  <h3 class="title">Projects</h3>
  <p class="buttons">
    <RouterLink class="button is-link" to="/projects/create">Create Project</RouterLink>
  </p>
  <table class="projects-table table is-bordered is-fullwidth is-hoverable">
    <thead>
      <tr>
        <th>Number</th>
        <th>Short Name</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="project in projects" @click="()=>{openProjectPage(project.project_id)}">
        <td>{{ project.internal_number }}</td>
        <td>{{ project.short_name }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.projects-table td:first-child {
  width: 1%
}

.projects-table tbody tr {
  cursor: pointer;
}
</style>