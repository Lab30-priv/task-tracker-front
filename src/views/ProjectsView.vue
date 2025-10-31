<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { getAllProjects, type ProjectWithCounts } from '../api/projects';
import { useRouter } from 'vue-router';
import { Users } from 'lucide-vue-next';
import ModalCard from '../components/ModalCard.vue';

const router = useRouter();

const projects = ref<ProjectWithCounts[]>();

onMounted(async () => {
  const response = await getAllProjects();
  if (response.status === "OK") {
    projects.value = response.res
  }
  console.log(response)
})

function openProjectPage(id: number) {
  router.push(`/project/${id}`)
}

const activeCompliteTaskModal = ref(false);
</script>
<template>
  <ModalCard v-model="activeCompliteTaskModal">
    <p>Sample modal</p>
  </ModalCard>
  <h3 class="title">Projects</h3>
  <p class="buttons">
    <RouterLink class="button is-link" to="/projects/create">Create Project</RouterLink>
  </p>
  <table class="projects-table table is-bordered is-fullwidth is-hoverable">
    <thead>
      <tr>
        <th>Number</th>
        <th>Short Name</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="project in projects" @click="() => { openProjectPage(project.project_id) }">
        <td>{{ project.internal_number }}</td>
        <td>{{ project.short_name }}</td>
        <td>
          <div class="flex-center">
            <Users :size="16" style="margin-right: 0.25rem;" /> {{ project.team_count }}
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style>
.projects-table td:first-child,
.projects-table td:last-child {
  width: 1%
}

.projects-table tbody tr {
  cursor: pointer;
}

.flex-center {
  display: flex;
  align-items: center;
}
</style>