<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{ modelValue?: Date }>();
const emit = defineEmits<{ (e: 'update:modelValue', value: Date | null): void }>();

const dateString = ref("");
let inputed: string[] = [];

function generateMask(inp: string[]) {
  const mask = "____-__-__";
  let out = "";
  let skip = 0;

  for (let i = 0; i < mask.length; i++) {
    if (mask[i] === "-") {
      skip++;
      out += "-";
      continue;
    }
    const idx = i - skip;
    out += inp[idx] ?? mask[i];
  }
  return out;
}

function handleBeforeInput(e: InputEvent) {
  e.preventDefault(); // Block native text insertion

  if (e.inputType === "insertText" && /\d/.test(e.data!)) {
    if (inputed.length < 8) {
      inputed.push(e.data!);
    }
  } else if (
    e.inputType === "deleteContentBackward" ||
    e.inputType === "deleteContentForward"
  ) {
    inputed.pop();
  }

  if (inputed.length >= 6) {
    const year = parseInt(inputed.slice(0, 4).join(""));
    const month = parseInt(inputed.slice(4, 6).join(""));

    if (month < 1 || month > 12) {
      inputed = inputed.slice(0, 4);
    }

    if (inputed.length === 8) {
      const day = parseInt(inputed.slice(6, 8).join(""));
      const maxDays = new Date(year, month, 0).getDate();

      if (day < 1 || day > maxDays) {
        inputed = inputed.slice(0, 6);
      } else {
        emit("update:modelValue", new Date(year, month - 1, day, 23, 59, 59));
      }
    }
  }

  dateString.value = generateMask(inputed);

  if (inputed.length !== 8) {
    emit("update:modelValue", null);
  }
}

watch(
  () => props.modelValue,
  (v) => {
    if (v) {
      const y = v.getFullYear();
      const m = String(v.getMonth() + 1).padStart(2, "0");
      const d = String(v.getDate()).padStart(2, "0");

      inputed = `${y}${m}${d}`.split("");
      dateString.value = generateMask(inputed);
    }
  }
);
</script>

<template>
  <input
    class="input"
    type="text"
    :value="dateString"
    @beforeinput="handleBeforeInput"
    inputmode="numeric"
    placeholder="YYYY-MM-DD"
  />
</template>
