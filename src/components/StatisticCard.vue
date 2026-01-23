<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{title: string, previous?: number, current: number}>()
const difference = computed(()=>props.current - (props.previous ?? props.current))

</script>
<template>
    <div class="card">
        <div class="card-content">
            <h4 class="title is-4">{{ title }}</h4>
            <div class="number-block">
                <div class="current">{{ current }}</div>
                <div class="difference" v-if="difference != 0">
                    <span>{{ difference > 0 ? "+" : "-" }}</span>
                    <span>{{ Math.abs(difference) }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="css" scoped>
.number-block{
    position: relative;
}
.current {
    font-size: 3.5rem;
    font-weight: 900;
    line-height: 1;
}
</style>