<script setup lang="ts">
import { useRouter } from 'vue-router';
import { ClipboardList, Plus, Users } from 'lucide-vue-next';
import type { ProjectWithCountsRole } from '../api/user';


const router = useRouter();
defineProps<{project: ProjectWithCountsRole}>()

</script>
<template>
<div class="card project-card" @click="()=>router.push(`/project/${project.project_id}`)">
  <div class="card-content">
    <div class="content">
      <h5 class="title is-5">{{ project.internal_number }}<br>{{ project.short_name }}</h5>
      <div style="display: flex; justify-content: space-between;">
        <div>
          <span class="flex-vc"><Users class="w-1em h-1em"/>{{ project.team_count }}</span>
          <span class="flex-vc"><ClipboardList class="w-1em h-1em"/>{{ project.tasks_done_count }} / {{ project.tasks_count }}</span>
        </div>
        <RouterLink v-if="project.role_id" class="button" :to="`/tasks/create/${project.project_id}`" @click="(e)=>e.stopPropagation()"><Plus class="w-1em h-1em"/></RouterLink>
      </div>
    </div>
  </div>
</div>
</template>
<style scoped>
.project-card{
  cursor: pointer;
  transition: transform;
  transition-duration: var(--bulma-duration);
}
.project-card:hover{
  transform: translateY(-.25em);
}
</style>