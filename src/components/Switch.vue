<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{modelValue?: boolean}>();
const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean | null): void;
}>();

const value = ref(false);

watch(()=>props.modelValue, newMV =>{
  value.value = newMV;
})

watch(value, newV => {
  emit('update:modelValue', newV);
})

</script>

<template>
  <label class="switch-body">
    <input type="checkbox" v-model="value">
    <div class="switch-tumb"></div>
  </label>
</template>

<style scoped>
.switch-body input{
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  top: 50%;
  left: 50%;
}
.switch-body{
  position: relative;
  display: inline-block;
  width: 2em;
  height: 1em;
}
.switch-tumb{
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: hsl(var(--bulma-scheme-h), var(--bulma-scheme-s), var(--bulma-border-l));
  transition: var(--bulma-duration);
  border-radius: 1000px;
}
.switch-tumb:before{
  position: absolute;
  content: "";
  height: .6em;
  width: .6em;
  left: .2em;
  bottom: .2em;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
  border-radius: 50%;
}
input:checked + .switch-tumb {
  background-color: hsl(var(--bulma-link-h), var(--bulma-link-s), var(--bulma-link-l));
}

input:checked + .switch-tumb:before {
  transform: translateX(1em);
}
</style>