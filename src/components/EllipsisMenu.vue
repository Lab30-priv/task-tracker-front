<script setup lang="ts">
import { Ellipsis } from 'lucide-vue-next';
import { ref, type FunctionalComponent } from 'vue';

export interface EllipsisOption {
  action: () => void,
  text: string,
  icon?: FunctionalComponent
}
const props = defineProps<{
  items: EllipsisOption[]
}>()

const opened = ref(false);

const emw = ref<HTMLDivElement>();

</script>
<template>
  <div class="screen-saver" v-if="opened" @click="() => { opened = false }"></div>
  <div class="ellipsis-menu-wrapper" @click="() => { opened = true; if(emw){emw.style.cssText = `--dropdown-y: ${emw.getBoundingClientRect().y + emw.getBoundingClientRect().height}px; --dropdown-x: ${emw.getBoundingClientRect().x + emw.getBoundingClientRect().width / 2}px`}}" ref="emw">
    <Ellipsis class="w-1em h-1em" />
    <transition name="fade-slide">
      <ul class="ellipsis-menu" v-if="opened">
        <li v-for="item in props.items" @click="(e) => { e.stopPropagation(); opened = false; item.action() }">
          <component :is="item.icon" class="w-1em h-1em"></component>
          {{ item.text }}
        </li>
      </ul>
    </transition>
  </div>
</template>
<style>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all var(--bulma-duration) ease-out;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: scale(0.85) translateX(-95%) translateY(-20%) !important;
}
.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: scale(1) translateX(-100%) translateY(0%) !important;
}

.ellipsis-menu-wrapper {
  position: relative;
  /* display: flex;
  align-items: center;
  justify-content: center; */
}

.ellipsis-menu-wrapper ul {
  position: fixed;
  top: var(--dropdown-y);
  left: var(--dropdown-x);
  background-color: var(--bulma-scheme-main);
  border-radius: var(--bulma-radius-small);
  box-shadow: var(--bulma-shadow);
  z-index: 100;
  transform: scale(1) translateX(-100%) translateY(0%);
}

.ellipsis-menu-wrapper li {
  padding: 0.5em 0.75em;
  background-color: hsl(var(--bulma-scheme-h), var(--bulma-scheme-s), calc(var(--bulma-scheme-main-l) + var(--bulma-ellipsis-menu-item-background-l-delta)));
  border-radius: var(--bulma-radius-small);
  transition-duration: var(--bulma-duration);
  transition-property: background-color, border-color, color;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.25em;
  white-space: nowrap;
}

.ellipsis-menu-wrapper li:hover {
  --bulma-ellipsis-menu-item-background-l-delta: var(--bulma-hover-background-l-delta);
}

.screen-saver {
  z-index: 99;
  position: fixed;
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
}
</style>