<template>
    <div class="content-area" v-if="story">
        <h1 class="species-title">{{ story.title }}</h1>
        <hr />
        <a :href="getImageUrlHref(story.image)"><img :src="getImageUrl(story.image)" :alt="story.title"
                class="main-char-img"></a>
        <hr />
        <div class="story-content">
            <p v-html="story.content"></p>

            <div v-if="story.source_link" class="source-section">
                <br />
                <p>For more information,
                    <a :href="story.source_link" target="_blank">click here</a>.
                </p>
            </div>
        </div>
    </div>
    <div v-else class="content-area">
        <p>Story not found...</p>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import storyData from '@/data/stories.json'

const route = useRoute()

const story = computed(() => {
    const storyId = route.params.id
    return storyData.stories.find(s => s.id === storyId)
})

const getImageUrlHref = (name) => {
    // This removes the string "small" from the name
    const cleanName = name.replace('small', '');
    return new URL(`../assets/images/${cleanName}`, import.meta.url).href
}

const getImageUrl = (name) => {
    return new URL(`../assets/images/${name}`, import.meta.url).href
}
</script>