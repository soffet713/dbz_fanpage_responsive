<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import sagaData from '@/data/sagas.json'

const route = useRoute()

const saga = computed(() => {
    const sagaId = route.params.id
    return sagaData.sagas.find(s => s.id === sagaId) || null
})

// This helper grabs the actual data for each arc name listed in the 'arcs' array
const sagaArcs = computed(() => {
    if (!saga.value || !saga.value.arcs) return []
    // Map the string names (like "Raditz") to the object data inside the saga
    return saga.value.arcs.map(arcName => {
        return {
            name: arcName,
            details: saga.value[arcName] // Access the "Raditz" or "Vegeta" key
        }
    })
})

const getImageUrlHref = (name) => {
    const cleanName = name.replace('small', '');
    return new URL(`../assets/images/${cleanName}`, import.meta.url).href
}

const getImageUrl = (name) => {
    return new URL(`../assets/images/${name}`, import.meta.url).href
}
</script>

<template>
    <div v-if="saga && saga.name" class="content-area">
        <h1>{{ saga.name }}</h1>
        <hr />
        <a :href="getImageUrlHref(saga.image)">
            <img :src="getImageUrl(saga.image || saga.icon)" :alt="saga.name" class="main-char-img">
        </a>
        <hr />

        <div class="bio-scroll-container">
            <div v-for="arc in sagaArcs" :key="arc.name" class="arc-section">
                <a :href="getImageUrlHref(arc.details.arcimage)">
                    <img :src="getImageUrl(arc.details.arcimage)" :alt="arc.name" class="main-char-img">
                </a>
                <hr />
                <h2 class="arc-title">{{ arc.name }} Arc</h2>
                <div v-if="arc.details.overview" class="bio-text" v-html="arc.details.overview"></div>
                <br />
                <h3 v-if="arc.details.plot">Plot</h3>
                <div v-if="arc.details.plot" class="bio-text" v-html="arc.details.plot"></div>
                <br />
                <h3 v-if="arc.details.main_characters?.length">Main Characters</h3>
                <ul class="bio-text">
                    <li v-for="char in arc.details.main_characters" :key="char">{{ char }}</li>
                </ul>
                <br />
                <h3 v-if="arc.details.featured_battles?.length">Featured Battles</h3>
                <ul class="bio-text">
                    <li v-for="battle in arc.details.featured_battles" :key="battle">{{ battle }}</li>
                </ul>
                <br />
                <a :href="arc.details.source_link" target="_blank">Read more about {{ saga.name }} - {{ arc.name }}
                    Arc</a>
                <hr v-if="sagaArcs.length > 1" />
            </div>
        </div>
    </div>
    <div v-else class="content-area">
        <h1>Saga data coming soon!</h1>
    </div>
</template>