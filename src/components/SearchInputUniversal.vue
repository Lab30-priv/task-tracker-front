<script setup lang="ts">
import { ref, watch, computed } from 'vue';

interface SearchItem {
  [key: string]: any;
}

const props = defineProps<{
  items: SearchItem[] | null | undefined;
  searchFn: (item: SearchItem, query: string) => boolean;
  mainTextFn: (item: SearchItem) => string;
  subTextFn: (item: SearchItem) => string;
  modelValue?: SearchItem | null;
  errorText?: string | null;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: SearchItem | null): void;
}>();

const inp = ref("");
const fitItems = ref<SearchItem[]>([]);
const showHints = ref(false);
const selectedItem = ref<SearchItem | null>(props.modelValue || null);

// Check if items is null or undefined
const isDisabled = computed(() => props.items === null || props.items === undefined);

// Clear selected item and input if :items changes to null or undefined
watch(() => props.items, (newItems) => {
  // if (newItems === null || newItems === undefined) {
    selectedItem.value = null;
    inp.value = "";
    emit('update:modelValue', null);
  // }
}, { immediate: true });

// Update input value when selectedItem changes
watch(selectedItem, (newVal) => {
  inp.value = newVal ? props.mainTextFn(newVal) : "";
  emit('update:modelValue', newVal);
});

// Update selectedItem if modelValue changes from parent
watch(() => props.modelValue, (newVal) => {
  selectedItem.value = newVal || null;
  inp.value = newVal ? props.mainTextFn(newVal) : "";
});

function updateHints() {
  if (!inp.value) {
    selectedItem.value = null;
    emit('update:modelValue', null);
  }
  if (props.items) {
    fitItems.value = props.items.filter((item) =>
      props.searchFn(item, inp.value)
    );
  } else {
    fitItems.value = [];
  }
}

let blurTimeout: number | null = null;
function handleBlur() {
  blurTimeout = setTimeout(() => {
    showHints.value = false;
  }, 200);
}

function handleFocus() {
  if (blurTimeout) {
    clearTimeout(blurTimeout);
  }
  if (props.items) {
    showHints.value = true;
    updateHints();
  }
}
</script>

<template>
  <div class="block input-with-search" style="position: relative;">
    <div class="field has-addons">
      <div class="control is-expanded">
        <input
          class="input"
          type="text"
          v-model="inp"
          @keyup="updateHints"
          @focus="handleFocus"
          @blur="handleBlur"
          :disabled="isDisabled"
        >
      </div>
    </div>
    <div
      class="box hints menu"
      :style="{ display: showHints && fitItems.length > 0 ? '' : 'none' }"
    >
      <ul>
        <li
          v-for="item in fitItems"
          @mousedown="() => {
            selectedItem = item;
            showHints = false;
          }"
        >
          <p>{{ props.mainTextFn(item) }}</p>
          <p class="is-size-7 has-text-grey">{{ props.subTextFn(item) }}</p>
        </li>
      </ul>
    </div>
    <p v-if="errorText" class="help is-danger">{{ errorText }}</p>
  </div>
</template>
