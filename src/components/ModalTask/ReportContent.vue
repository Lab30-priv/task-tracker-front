<script setup lang="ts">
import type { TaskWithNames } from '../../api/tasks';

defineProps<{
  task: TaskWithNames,
  close: () => void;
}>();
</script>

<template>
  <header class="modal-card-head">
    <p class="modal-card-title">Task Report</p>
    <button class="delete" aria-label="close" @click.self="close"></button>
  </header>
  <section class="modal-card-body">
    <div class="content">

      <h3>{{ task.title }}</h3>

      <template v-if="task.report_link || task.report_text">
        <p v-if="task.report_link"><a :href="task.report_link" target="_blank" class="is-underlined">Report File</a></p>
        <p v-if="task.report_text" style="white-space: pre-wrap;" class="is-underlined">{{ task.report_text }}</p>
      </template>

    </div>
  </section>
</template>