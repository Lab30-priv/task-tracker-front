<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import ProjectCard from '../components/ProjectCard.vue';
import { getUserProjects, type TaskWithNamesProjetRole, type ProjectWithCountsRole, getUserTasks } from '../api/user';
import { store } from '../storage';
import { deadlineMissed } from '../utils';
import { CheckCheck, FilePen, FileText, Pencil, TableOfContents, Trash, Check, ClockAlert, Play } from 'lucide-vue-next';
import type { EllipsisOption } from '../components/EllipsisMenu.vue';
import type { ModeTaskModal } from '../components/ModalTask/ReportFormContent.vue';
import ModalTask from '../components/ModalTask/ModalTask.vue';
import EllipsisMenu from '../components/EllipsisMenu.vue';
import { deleteTask } from '../api/tasks';
import { useTasksStore } from '../storage/tasks';
import { useRouter } from 'vue-router';
import Switch from '../components/Switch.vue';


const tasks = useTasksStore();
const projects = ref<ProjectWithCountsRole[]>();

const router = useRouter();

const dateInt = new Date().getTime()

onMounted(() => {
  tasks.$patch({tasksType: "user"});
  getUserProjects(store.id).then(response => {
    if (response.status === "OK") {
      projects.value = response.res;
    }
  });

  getUserTasks(store.id).then(response => {
    if (response.status === "OK") {
      // console.log(response.res)
      tasks.$patch({tasks: response.res});
    }
  })
})

const selectedTask = ref<TaskWithNamesProjetRole>();
const activeTaskModal = ref(false);
const modeTaskModal = ref<ModeTaskModal>();

function generateTaskOptions(task: TaskWithNamesProjetRole) {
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
      text: 'Complete',
      action: () => { activeTaskModal.value = true; selectedTask.value = task; modeTaskModal.value = 'edit-report' },
      icon: CheckCheck
    })
  }
  if(task.role_id === 2 || task.author_id == store.id){
    options.push(
      { text: 'Edit', action: () => { router.push(`/tasks/edit/${task.task_id}`) }, icon: Pencil },
      {
        text: 'Delete',
        action: () => { 
          deleteTask(task.task_id).then(response => {
            if(response.status === "error"){
              alert(response.res.error);
            } else if(response.status === "OK"){
              tasks.fetchTasks(store.id);
            }
          })
        },
        icon: Trash
      },
    )
  }
  return options
}

const showDone = ref(false);
const showArchived = ref(false);

watch(
  [showDone, showArchived], // Array of refs to watch
  ([newShowDone, newShowArchived]) => {
    // console.log(newShowDone, newShowArchived);
    tasks.showDone = newShowDone;
    tasks.showArchived = newShowArchived;
    // console.log(tasks.showArchived);
    tasks.fetchTasks(store.id);
  }
);

const showArchivedProjects = ref(false);
watch(
  showArchivedProjects, // Array of refs to watch
  (newShowArchived) => {
    getUserProjects(store.id, newShowArchived).then(response => {
      if (response.status === "OK") {
        // console.log(response.res)
        projects.value = response.res;
      }
    });
  }
);
</script>

<template>
  <ModalTask v-model="activeTaskModal" :task="selectedTask!" :mode="modeTaskModal!" />
  <template v-if="tasks.tasks">
    <h3 class="title">Tasks</h3>
    <div class="flex-vc">
      <Switch v-model="showDone"/> <span>Show done</span>
    </div>
    <div class="flex-vc">
      <Switch v-model="showArchived"/> <span>Show from archived projects</span>
    </div>
    <div class="block" style="max-width: 100%; overflow: auto;">
      <table class="table is-fullwidth is-bordered tasks-table">
        <thead>
          <tr>
            <th></th>
            <th>Title</th>
            <th>Project</th>
            <th>Deadline</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="task in tasks.tasks as TaskWithNamesProjetRole[]">
            <td>
              <span class="flex-vc">
                <Check v-if="task.task_status_id === 2" class="w-1em h-1em" />
                <ClockAlert v-if="task.task_status_id === 1 && deadlineMissed(task.end_date, dateInt)"
                  class="w-1em h-1em" />
                <Play v-else-if="task.task_status_id === 1" class="w-1em h-1em" />
              </span>
            </td>
            
            <td><span
                :class="{ 'has-text-danger': deadlineMissed(task.end_date, dateInt) && task.task_status_id === 1, 'has-text-success': task.task_status_id === 2 }">{{
                  task.title }}</span></td>
            
            <td>
              <RouterLink :to="`/project/${task.project_id}`">{{ task.internal_number }}</RouterLink>
            </td>
            
            <td><span
                :class="{ 'has-text-danger': deadlineMissed(task.end_date, dateInt) && task.task_status_id === 1 }">{{
                  (new
                    Date(task.end_date * 1000)).toLocaleDateString() }}</span></td>
            <td>
              <EllipsisMenu :items="generateTaskOptions(task)" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  <template v-if="projects">
    <h3 class="title">Projects</h3>
    <div class="flex-vc block">
      <Switch v-model="showArchivedProjects"/> <span>Show archived</span>
    </div>
    <div class="projects-grid">
      <template v-for="(project, index) in projects">
        <div v-if="index === 0" style="display: grid; grid-template-columns: 3rem auto; column-gap: 1rem;">
          <RouterLink to="/projects/create" class="button"> + </RouterLink>
          <ProjectCard :project="project" />
        </div>
        <ProjectCard :project="project" v-else />
      </template>
    </div>
  </template>
</template>

<style lang="css" scoped>
.projects-grid {
  display: grid;
  gap: 1em;
  grid-template-columns: repeat(3, calc((100% - 2em) / 3));
}
@media (max-width: 900px){
  .projects-grid {
    grid-template-columns: repeat(2, calc((100% - 1em) / 2));
  }
}
@media (max-width: 700px){
  .projects-grid {
    grid-template-columns: 100%;
  }
}
.projects-grid>div {
  margin-bottom: 0;
}
</style>