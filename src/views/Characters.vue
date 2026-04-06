<template>
    <div class="content-area">
        <h1 class="species-title">Character Categories</h1>
        <hr />

        <div class="character-grid">
            <router-link v-for="category in categories" :key="category.id"
                :to="{ name: 'character-species', params: { speciesId: category.id } }">
                <div class="category-card">
                    <img :src="getImageUrl(category.icon)" :alt="category.name" class="character-icon" />
                    <h3 class="category-label">{{ category.name }}</h3>
                </div>
            </router-link>
        </div>
    </div>
</template>

<script setup>
// We define the four main categories manually here
const categories = [
    { id: 'saiyans', name: 'Saiyans', icon: 'saiyans-icon.jpg' },
    { id: 'namekians', name: 'Namekians', icon: 'namekians-icon.jpg' },
    { id: 'humans', name: 'Humans (Z Fighters)', icon: 'humans-icon.jpg' },
    { id: 'villains', name: 'Villains', icon: 'villains-icon.jpg' }
];

// Helper to find the image in your assets folder
const getImageUrl = (name) => {
    // Replace 'placeholder.png' with a real default if you don't have these icons yet
    return new URL(`../assets/images/${name}`, import.meta.url).href
}
</script>

<style scoped>
/* Optional: Adding a label under the icon since these are broad categories */
.category-card {
    text-align: center;
    transition: transform 0.2s;
}

.category-card:hover {
    transform: scale(1.1);
}

.category-label {
    color: gold;
    /* Or your preferred DBZ theme color */
    margin-top: 10px;
    text-decoration: none;
}
</style>