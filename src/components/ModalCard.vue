<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{modelValue: boolean, title: string, text: string, confirmText: string, confirmAction: ()=>Promise<any>, styleClass: 'is-link' | '' | 'is-danger'}>();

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
    <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">{{ title }}</p>
        <button class="delete" aria-label="close" @click="close"></button>
      </header>
      <section class="modal-card-body">
        {{ text }}
      </section>
      <footer class="modal-card-foot">
        <div class="buttons">
          <button class="button is-link" @click="()=>{confirmAction().then(close)}" :class="[styleClass]">{{ confirmText }}</button>
          <button class="button" @click="close">Keep project</button>
        </div>
      </footer>
    </div>
  </div>
</template>