<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import { getProjectInfo, type ProjectInfo } from '../api/projects';
import { Activity, Check, CheckCheck, ClockAlert, FilePen, FileText, Package2, Pencil, Play, Plus, TableOfContents, Trash } from 'lucide-vue-next';
import EllipsisMenu, { type EllipsisOption } from '../components/EllipsisMenu.vue';
import ModalTask, { type ModeTaskModal } from '../components/ModalTask/ModalTask.vue';
import { deleteTask, type TaskWithNames } from '../api/tasks';
import { deadlineMissed } from '../utils';
import { useTasksStore } from '../storage/tasks';
import { toast } from 'vue3-toastify';
import { store } from '../storage';

const isAdmin = computed(()=>store.id == 65535);

const tasks = useTasksStore();

const router = useRouter();
const route = useRoute();
const projectInfo = ref<ProjectInfo>();
const roleNames = ["Viewer", "Contributor", "Manager"]

const dateInt = new Date().getTime()

onMounted(async () => {
  tasks.$patch({tasksType: "project"})
  if (typeof route.params.id == 'string') {
    const response = await getProjectInfo(parseInt(route.params.id));
    if (response.status === "OK") {
      projectInfo.value = response.res;
      if(response.res.role === 0 || response.res.role === 1 || response.res.role === 2){
        tasks.$patch({tasks: response.res.tasks})
      }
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
    if(task.author_id === store.id || task.performer_id === store.id || projectInfo.value?.role === 2 || isAdmin.value){
      options.push({
        text: 'Edit Report',
        action: () => { selectedTask.value = task; modeTaskModal.value = 'edit-report'; activeTaskModal.value = true },
        icon: FilePen
      })
    }
  }
  if (task.task_status_id === 1 && (task.author_id === store.id || task.performer_id === store.id || projectInfo.value?.role === 2 || isAdmin.value)) {
    options.push({
      text: 'Complete',
      action: () => { activeTaskModal.value = true; selectedTask.value = task; modeTaskModal.value = 'edit-report' },
      icon: CheckCheck
    })
  }
  if(projectInfo.value?.role === 2 || task.author_id === store.id || isAdmin.value){
    options.push(
      { text: 'Edit', action: () => { router.push(`/tasks/edit/${task.task_id}`) }, icon: Pencil },
      {
        text: 'Delete',
        action: () => { 
          deleteTask(task.task_id).then(response => {
            if(response.status === "error"){
              toast(response.res.error);
            } else if (response.status === "OK"){
              tasks.fetchTasks(projectInfo.value!.project.project_id);
            }
          })
        },
        icon: Trash
      },
    )
  }
  return options
}
</script>
<template>
  <ModalTask v-model="activeTaskModal" :task="selectedTask!" :mode="modeTaskModal!" />
  <div v-if="projectInfo">
    <h3 class="title">
      Project {{ projectInfo.project.internal_number }}: {{ projectInfo.project.short_name }}
      <Activity class="w-1em h-1em" :stroke-width="3" v-if="projectInfo.project.project_status === 1" />
      <Package2 class="w-1em h-1em" :stroke-width="3" v-if="projectInfo.project.project_status === 2" />
    </h3>
    <h4 class="title is-4">{{ projectInfo.project.name }}</h4>

    <p class="buttons" v-if="projectInfo.role == 1 || projectInfo.role == 2 || isAdmin">
      <RouterLink v-if="projectInfo.project.project_status === 1" class="button flex-hc" :to="`/tasks/create/${projectInfo.project.project_id}`">Add Task
        <Plus class="w-1em h-1em" />
      </RouterLink>
      <RouterLink class="button flex-hc" :to="`/projects/edit/${projectInfo.project.project_id}`"
        v-if="projectInfo.role == 2 || isAdmin">Edit Project
        <Pencil class="w-1em h-1em" />
      </RouterLink>
    </p>
    <!-- <p class="block">
      Creation: {{ new Date(projectInfo.project.creation_date * 1000).toLocaleString() }} <br>
      Last action: {{ new Date(projectInfo.project.last_action_date * 1000).toLocaleString() }}
    </p> -->
    <div v-if="projectInfo.role == 0 || projectInfo.role == 1 || projectInfo.role == 2 || isAdmin">
      <h5 class="title is-5">Tasks</h5>
      <div class="block" style="max-width: 100%; overflow: auto;">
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
            <tr v-for="task in tasks.tasks">
              <td>
                <span class="flex-vc">
                  <Check v-if="task.task_status_id === 2" class="w-1em h-1em" />
                  <ClockAlert v-if="task.task_status_id === 1 && deadlineMissed(task.end_date, dateInt)" class="w-1em h-1em" />
                  <Play v-else-if="task.task_status_id === 1" class="w-1em h-1em" />
                </span>
              </td>
              <td><span
                  :class="{ 'has-text-danger': deadlineMissed(task.end_date, dateInt) && task.task_status_id === 1, 'has-text-success': task.task_status_id === 2 }">{{
                    task.title }}</span></td>
              <td>
                <RouterLink :to="`/users/${task.performer_id}`">{{ task.performer_name }}</RouterLink>
              </td>
              <td><span :class="{ 'has-text-danger': deadlineMissed(task.end_date, dateInt) && task.task_status_id === 1 }">{{ (new
                Date(task.end_date * 1000)).toLocaleDateString() }}</span></td>
              <td>
                <EllipsisMenu :items="generateTaskOptions(task)" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template v-if="projectInfo && projectInfo.role !== -1">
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
      </template>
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
</style>
