<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  modelValue?: Date
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Date | null): void;
}>();

const dateString = ref("");
let inputed: string[] = [];

function generateMask(inp: string[]) {
  const mask = "____-__-__"
  let masked = ""
  let shift = 0;
  for (let i = 0; i < mask.length; i++) {
    if(mask[i] === "-"){
      shift += 1;
      masked += "-";
      continue
    }
    const inp_i = i - shift;
    if(inp_i<inp.length){
      masked+=inp[inp_i]
    } else {
      masked += mask[i]
    }
  }
  return masked
}
function handleKeydown(e: KeyboardEvent) {
  e.preventDefault();
  const availableKeys = "1234567890";

  if (availableKeys.includes(e.key)) {
    if(inputed.length < 8){
      inputed.push(e.key);
    }
  } else if (e.key === "Backspace") {
    inputed.pop();
  }
  if(inputed.length > 5){
    const year = parseInt(inputed.slice(0, 4).join(""))
    const month = parseInt(inputed.slice(4, 6).join(""))
    console.log(year, month)
    if(month > 12){
      inputed = inputed.slice(0, 4)
    }
    if (inputed.length > 7){
      const day = parseInt(inputed.slice(6, 8).join(""))
      const maxDays = new Date(year, month, 0).getDate();
      console.log(maxDays);
      if (day > maxDays) {
        inputed = inputed.slice(0, 6);
      }
      if(inputed.length == 8){
        emit('update:modelValue', new Date(year, month-1, day, 23, 59, 59))
      }
    }
  }
  dateString.value = generateMask(inputed)
  if(inputed.length != 8){
    emit('update:modelValue', null)
  }
}

watch(()=>props.modelValue, newValue=>{
  if(newValue){
    const year = newValue.getFullYear();
    const month = String(newValue.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const day = String(newValue.getDate()).padStart(2, '0');

    inputed = `${year}${month}${day}`.split("");
    dateString.value = generateMask(inputed);
  }
})
</script>

<template>
  <input class="input" type="text" v-model="dateString" @keydown="handleKeydown" placeholder="YYYY-MM-DD" />
</template>
