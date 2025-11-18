import { defineStore } from 'pinia'
import { ref } from 'vue'
import { type TaskWithNames } from '../api/tasks'
import { getProjectInfo } from '../api/projects';
import { getUserTasks, type TaskWithNamesProjetRole } from '../api/user';


export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref<TaskWithNames[] | TaskWithNamesProjetRole[]>([]);
  const tasksType = ref<"project" | "user">();

  const showDone = ref(false);
  const showArchived = ref(false);

  function fetchTasks(id: number) {
    if(tasksType.value === "project"){
      getProjectInfo(id).then(response => {
        if(response.status === "OK" && (response.res.role === 0 || response.res.role === 1 || response.res.role === 2)){
          tasks.value = response.res.tasks;
        }
      })
    } else if(tasksType.value === "user"){
      getUserTasks(id, showDone.value, showArchived.value).then(response => {
        if(response.status === "OK"){
          tasks.value = response.res;
        }
      })
    }
  }

  return { tasks, tasksType, showDone, showArchived, fetchTasks }
})
