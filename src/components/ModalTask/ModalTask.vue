<script setup lang="ts">
import { ref, watch } from 'vue';
import { type TaskWithNames } from '../../api/tasks';
import ViewContent from './ViewContent.vue';
import ReportFormContent from './ReportFormContent.vue';
import ReportContent from './ReportContent.vue';

export type ModeTaskModal = "view" | "edit-report" | "view-report";

const props = defineProps<{
  modelValue: boolean,
  task?: TaskWithNames,
  mode?: ModeTaskModal
}>();

const emit = defineEmits(['update:modelValue']);

const isOpen = ref(props.modelValue);

watch(() => props.modelValue, (newVal) => {
  isOpen.value = newVal;
});

const close = () => {
  isOpen.value = false;
  emit('update:modelValue', false);
};
</script>

<template>
  <div class="modal" :class="{ 'is-active': isOpen }">
    <div class="modal-background" @click.self="close"></div>
    <div class="modal-card" v-if="task">
      <ViewContent v-if="mode === 'view'" :task="task" :close="close" />
      <ReportFormContent v-if="mode === 'edit-report'" :task="task" :close="close" />
      <ReportContent v-if="mode === 'view-report'" :task="task" :close="close" />
    </div>
  </div>
</template>