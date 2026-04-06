<template>
    <div class="content-area">
        <h1 class="species-title">{{ sagaName }}</h1>
        <hr />

        <div class="saga-grid">
            <router-link v-for="saga in sagas" :key="saga.id" :to="{ name: 'saga-detail', params: { id: saga.id } }">
                <img :src="getImageUrl(saga.icon || saga.image)" :alt="saga.name" class="saga-icon" />
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import sagaData from '@/data/sagas.json'

const route = useRoute()

// 1. Figure out which species to show based on the URL /species/:id
const sagas = computed(() => {
    return sagaData.sagas || [];
});

const sagaName = computed(() => {
    return "Sagas";
});

// 3. Helper to find the image in your new assets folder
const getImageUrl = (name) => {
    return new URL(`../assets/images/${name}`, import.meta.url).href
}
</script>