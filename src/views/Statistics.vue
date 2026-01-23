<script setup lang="ts">
import StatisticCard from '../components/StatisticCard.vue';
import api from '../api';
import { ref } from 'vue';
import { toast } from 'vue3-toastify';

async function download() {
    try {
        const response = await api.get('/tasks/export.csv', {
            responseType: 'blob', // Important: Set the response type to 'blob'
        });

        // Create a download link for the blob
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'export.csv'; // Set the filename for the download
        document.body.appendChild(a);
        a.click();

        // Clean up
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    } catch (error) {
        toast(`Error downloading file: ${error}`);
    }
}
const statisitcs = ref<{ title: string, current: number }[]>();
api.get("/tasks/statistics").then(d => statisitcs.value = d.data)
</script>

<template>
    <h3 class="title">Statistics</h3>
    <p class="buttons">
        <button class="button" @click="download">Export all data</button>
    </p>
    <div class="statistics-grid">
        <StatisticCard v-for="stat of statisitcs" :title="stat.title" :current="stat.current" />
    </div>
</template>

<style>
.statistics-grid {
    display: grid;
    grid-template-columns: repeat(3, calc((100% - 2em) / 3));
    column-gap: 1em;
}

.statistics-grid>.card {
    margin-bottom: var(--bulma-block-spacing);
}
</style>