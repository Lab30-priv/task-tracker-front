<script setup lang="ts">
import type { TaskWithNames } from '../../api/tasks';

defineProps<{
  task: TaskWithNames,
  close: () => void;
}>();
</script>

<template>
  <header class="modal-card-head">
    <p class="modal-card-title">Task Info</p>
    <button class="delete" aria-label="close" @click.self="close"></button>
  </header>
  <section class="modal-card-body">
    <div class="content">

      <h3>{{ task.title }}</h3>
      <div class="block" style="display: grid; grid-template-columns: 1fr 1fr;">
        <p style="display: grid; grid-template-columns: 1fr 1fr; margin: 0;">
          <b>Performer: </b>
          <RouterLink :to="`/users/${task.performer_id}`">{{ task.performer_name }}</RouterLink>
          <b>Author: </b>
          <RouterLink :to="`/users/${task.author_id}`">{{ task.author_name }}</RouterLink>
        </p>

        <p style="display: grid; grid-template-columns: 1fr 1fr; margin: 0;">
          <b>Creation date:</b> {{ new Date(task.start_date * 1000).toLocaleDateString() }}
          <b>Deadline: </b> {{ new Date(task.end_date * 1000).toLocaleDateString() }}
        </p>
      </div>
      <template v-if="task.description">
        <h4>Description</h4>
        <p>{{ task.description }}</p>
      </template>

      <template v-if="task.report_link || task.report_text">
        <h4>Report</h4>
        <p v-if="task.report_link"><a :href="task.report_link" target="_blank" class="is-underlined">Report File</a></p>
        <p v-if="task.report_text" style="white-space: pre-wrap;">{{ task.report_text }}</p>
      </template>
    </div>
  </section>
</template>