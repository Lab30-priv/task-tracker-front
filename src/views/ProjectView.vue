<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { getProjectInfo, type ProjectInfo } from '../api/projects';
import { Activity, Check, CheckCheck, ClockAlert, FilePen, FileText, Package2, Pencil, Play, Plus, TableOfContents, Trash } from 'lucide-vue-next';
import EllipsisMenu, { type EllipsisOption } from '../components/EllipsisMenu.vue';
import ModalCompliteTask, { type ModeTaskModal } from '../components/ModalTask/ModalTask.vue';
import { type TaskWithNames } from '../api/tasks';

const route = useRoute();
const projectInfo = ref<ProjectInfo>();
const roleNames = ["Viewer", "Contributor", "Manager"]

const dateInt = new Date().getTime()
function deadlineMissed(deadlineTime: number) {
  return dateInt > deadlineTime * 1000
}

onMounted(async () => {
  if (typeof route.params.id == 'string') {
    const response = await getProjectInfo(parseInt(route.params.id));
    if (response.status === "OK") {
      projectInfo.value = response.res;
      console.log(response.res)
    }
  }
})

const activeTaskModal = ref(false);
const modeTaskModal = ref<ModeTaskModal>()
const selectedTask = ref<TaskWithNames>();

function generateTaskOptions(task: TaskWithNames) {
  const options: EllipsisOption[] = [
    {
      text: 'Details',
      action: () => { activeTaskModal.value = true; selectedTask.value = task; modeTaskModal.value = 'view' },
      icon: TableOfContents
    }
  ];
  if (task.task_status_id === 2) {
    if (!task.report_text && task.report_link) {
      options.push({
        text: 'View Report',
        action: () => { window.open(task.report_link, '_blank') },
        icon: FileText
      })
    }
    if (task.report_text) {
      options.push({
        text: 'View Report',
        action: () => { selectedTask.value = task; modeTaskModal.value = 'view-report'; activeTaskModal.value = true },
        icon: FileText
      })
    }
    options.push({
      text: 'Edit Report',
      action: () => { selectedTask.value = task; modeTaskModal.value = 'edit-report'; activeTaskModal.value = true },
      icon: FilePen
    })
  }
  if (task.task_status_id === 1) {
    options.push({
      text: 'Complite',
      action: () => { activeTaskModal.value = true; selectedTask.value = task; modeTaskModal.value = 'edit-report' },
      icon: CheckCheck
    })
  }
  options.push(
    { text: 'Edit', action: () => { console.log(task.task_id) }, icon: Pencil },
    { text: 'Delete', action: () => { console.log(task.task_id) }, icon: Trash },
  )
  return options
}
</script>
<template>
  <ModalCompliteTask v-model="activeTaskModal" :task="selectedTask!" :mode="modeTaskModal!">
    <p>Sample modal</p>
  </ModalCompliteTask>
  <div v-if="projectInfo">
    <h3 class="title">
      Project {{ projectInfo.project.internal_number }}: {{ projectInfo.project.short_name }}
      <Activity class="w-1em h-1em" :stroke-width="3" v-if="projectInfo.project.project_status === 1" />
      <Package2 class="w-1em h-1em" :stroke-width="3" v-if="projectInfo.project.project_status === 2" />
    </h3>
    <h4 class="title is-4">{{ projectInfo.project.name }}</h4>

    <p class="buttons" v-if="projectInfo.role == 1 || projectInfo.role == 2">
      <RouterLink class="button flex-hc" :to="`/tasks/create/${projectInfo.project.project_id}`">Add Task
        <Plus class="w-1em h-1em" />
      </RouterLink>
      <RouterLink class="button flex-hc" :to="`/projects/edit/${projectInfo.project.project_id}`"
        v-if="projectInfo.role == 2">Edit Project
        <Pencil class="w-1em h-1em" />
      </RouterLink>
    </p>
    <!-- <p class="block">
      Creation: {{ new Date(projectInfo.project.creation_date * 1000).toLocaleString() }} <br>
      Last action: {{ new Date(projectInfo.project.last_action_date * 1000).toLocaleString() }}
    </p> -->
    <div v-if="projectInfo.role == 0 || projectInfo.role == 1 || projectInfo.role == 2">
      <h5 class="title is-5">Tasks</h5>
      <table class="table is-fullwidth is-bordered tasks-table">
        <thead>
          <tr>
            <th></th>
            <th>Title</th>
            <th>Performer</th>
            <th>Deadline</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="task in projectInfo.tasks">
            <td>
              <span class="flex-vc">
                <Check v-if="task.task_status_id === 2" class="w-1em h-1em" />
                <ClockAlert v-if="task.task_status_id === 1 && deadlineMissed(task.end_date)" class="w-1em h-1em" />
                <Play v-else-if="task.task_status_id === 1" class="w-1em h-1em" />
              </span>
            </td>
            <td><span
                :class="{ 'has-text-danger': deadlineMissed(task.end_date) && task.task_status_id === 1, 'has-text-success': task.task_status_id === 2 }">{{
                  task.title }}</span></td>
            <td>
              <RouterLink :to="`/users/${task.performer_id}`">{{ task.performer_name }}</RouterLink>
            </td>
            <td><span :class="{ 'has-text-danger': deadlineMissed(task.end_date) && task.task_status_id === 1 }">{{ (new
              Date(task.end_date * 1000)).toLocaleDateString() }}</span></td>
            <td>
              <EllipsisMenu :items="generateTaskOptions(task)" />
            </td>
          </tr>
        </tbody>
      </table>

      <h5 class="title is-5">Team</h5>
      <table class="table is-fullwidth is-bordered">
        <thead>
          <tr>
            <th>
              Name
            </th>
            <th>
              Role
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in projectInfo.users">
            <td>{{ user.last_name }} {{ user.first_name }}</td>
            <td>{{ roleNames[user.role_id] }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

</template>
<style scoped>
h3 {
  display: flex;
  align-items: center;
}

h3 svg {
  margin-left: .5em;
}

.tasks-table td:first-child,
.tasks-table td:last-child {
  width: 1%;
  vertical-align: middle;
}
</style>