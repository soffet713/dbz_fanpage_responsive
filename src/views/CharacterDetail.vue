<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import characterData from '@/data/characters.json'

const route = useRoute()

// Search ALL species lists for the character ID
const character = computed(() => {
    const charId = route.params.id
    for (const category in characterData) {
        const found = characterData[category].find(c => c.id === charId)
        if (found) return found
    }
    return null
})

const bioSections = [
    { label: 'Concept and Creation', field: 'concept' },
    { label: 'History', field: 'history' },
    { label: 'Personality', field: 'personality' },
    { label: 'Appearance', field: 'appearance' }
];

const getImageUrlHref = (name) => {
    // This removes the string "small" from the name
    const cleanName = name.replace('small', '');
    return new URL(`../assets/images/${cleanName}`, import.meta.url).href
}

const getImageUrl = (name) => {
    return new URL(`../assets/images/${name}`, import.meta.url).href
}
</script>

<template>
    <div v-if="character" class="content-area">
        <h1>{{ character.name }}</h1>
        <hr />
        <a :href="getImageUrlHref(character.image)"><img :src="getImageUrl(character.image || character.icon)"
                :alt="character.name" class="main-char-img"></a>
        <hr />
        <div class="bio-scroll-container">
            <div class="bio-text" v-html="character.bio"></div>
            <br />
            <div v-for="section in bioSections" :key="section.field">
                <template v-if="character[section.field]">
                    <h3 style="font-weight:bold">{{ section.label }}</h3>
                    <div class="bio-text" v-html="character[section.field]"></div>
                    <br />
                </template>
            </div>
            <a :href="character.source_link" target="_blank">Read more on Wikia</a>
        </div>
    </div>
</template>