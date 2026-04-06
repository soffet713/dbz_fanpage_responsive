<template>
    <div class="content-area">
        <h1 class="species-title">{{ speciesName }}</h1>
        <hr />

        <div class="character-grid">
            <router-link v-for="char in characters" :key="char.id"
                :to="{ name: 'character-detail', params: { id: char.id } }">
                <img :src="getImageUrl(char.icon || char.image)" :alt="char.name" class="character-icon" />
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import characterData from '@/data/characters.json'

const route = useRoute()

// 1. Figure out which species to show based on the URL /species/:id
const characters = computed(() => {
    const speciesId = route.params.speciesId; // e.g., 'saiyans'
    return characterData[speciesId] || [];
});

// 2. Format the title (e.g., 'saiyans' -> 'Saiyans')
const speciesName = computed(() => {
    const id = route.params.speciesId;
    return id ? id.charAt(0).toUpperCase() + id.slice(1) : '';
});

// 3. Helper to find the image in your new assets folder
const getImageUrl = (name) => {
    return new URL(`../assets/images/${name}`, import.meta.url).href
}
</script>