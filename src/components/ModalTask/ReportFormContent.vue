<script setup lang="ts">
import { ref } from 'vue';
import { compliteTask, removeReport, type TaskWithNames } from '../../api/tasks';
import { useTasksStore } from '../../storage/tasks';


export type ModeTaskModal = "view" | "edit-report" | "view-report";

const tasks = useTasksStore();
const props = defineProps<{
  task: TaskWithNames,
  close: () => void;
}>();

const emit = defineEmits(['update:modelValue']);

const reportLink = ref(props.task.report_link);
const reportText = ref(props.task.report_text);
const message = ref("");
const isError = ref(false);

async function submit() {
  isError.value = false
  message.value = ""
  if (props.task) {
    const response = await compliteTask(props.task.task_id, reportLink.value, reportText.value)
    if (response.status === "OK") {
      props.close();
      if(tasks.tasksType === "project"){
        tasks.fetchTasks(props.task.project_id);
      } else if(tasks.tasksType === "user"){
        tasks.fetchTasks(props.task.performer_id);
      }
    } else {
      isError.value = true
      message.value = response.res.error
    }
  }
}

const revokeClicked = ref(0);

async function revoke() {
  if (revokeClicked.value < 1) {
    revokeClicked.value += 1;
    setTimeout(() => { revokeClicked.value = 0 }, 3000)
    return
  }
  isError.value = false
  message.value = ""
  const response = await removeReport(props.task.task_id);
  if (response.status === "OK") {
    props.close();
    if(tasks.tasksType === "project"){
      tasks.fetchTasks(props.task.project_id);
    } else if(tasks.tasksType === "user"){
      tasks.fetchTasks(props.task.performer_id);
    }
  } else {
    isError.value = true
    message.value = response.res.error
  }
}
</script>
<template>
  <header class="modal-card-head">
    <p class="modal-card-title">Complete task</p>
    <button class="delete" aria-label="close" @click.self="close"></button>
  </header>
  <section class="modal-card-body">
    <h3 class="title">{{ task.title }}</h3>
    <div class="field">
      <label class="label">Report Link</label>
      <div class="control">
        <input class="input" type="text" placeholder="Link" v-model="reportLink">
      </div>
    </div>
    <div class="field">
      <label class="label">Comment</label>
      <div class="control">
        <textarea class="textarea" v-model="reportText"></textarea>
      </div>
    </div>
  </section>
  <footer class="modal-card-foot">
    <div class="field" style="width: 100%;">
      <div style="display: flex; justify-content: space-between; width: 100%;">
        <div class="buttons" style="margin: 0;">
          <button class="button is-success" @click="submit">{{ task.task_status_id === 2 ? 'Edit Report' : 'Complete Task'}}</button>
          <button class="button" @click="close">Cancel</button>
        </div>
        <div class="buttons" v-if="task.task_status_id === 2">
          <button class="button is-danger" @click="revoke">{{ revokeClicked < 1 ? 'Revoke Report'
            : 'Click again to submit' }}</button>
        </div>
      </div>
      <p class="help" :class="{ 'is-success': !isError, 'is-danger': isError }">{{ message }}</p>
    </div>
  </footer>
</template>