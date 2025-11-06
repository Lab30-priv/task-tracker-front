import { defineStore } from 'pinia'
import { ref } from 'vue'
import { type TaskWithNames } from '../api/tasks'
import { getProjectInfo } from '../api/projects';
import { getUserTasks, type TaskWithNamesProjet } from '../api/user';


export const useTasksStore = defineStore('project', () => {
  const tasks = ref<TaskWithNames[] | TaskWithNamesProjet[]>([]);
  const tasksType = ref<"project" | "user">();

  function fetchTasks(id: number) {
    if(tasksType.value === "project"){
      getProjectInfo(id).then(response => {
        if(response.status === "OK" && (response.res.role === 0 || response.res.role === 1 || response.res.role === 2)){
          tasks.value = response.res.tasks;
        }
      })
    } else if(tasksType.value === "user"){
      getUserTasks(id).then(response => {
        if(response.status === "OK"){
          tasks.value = response.res;
        }
      })
    }
  }

  return { tasks, tasksType, fetchTasks }
})
