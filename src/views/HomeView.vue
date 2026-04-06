<template>
    <div class="content-area">
        <h1>Welcome to my simple Vue.js Dragonball Z Fan Page.</h1>
        <h2>This was a simple side project I threw together while learning Vue.js.</h2>
        <h3>Select a category from the menu to begin exploring the world of DBZ!</h3>
        <aside class="info-note">
            <p><strong>NOTE:</strong> The information on this page is sourced from:
                <a target="_blank" href="https://dragonball.fandom.com/wiki/Main_Page">Dragonball Wiki</a>
            </p>
        </aside>
    </div>
</template>

<style scoped>
/* Adds space below the heading */
h1 {
    margin-bottom: 24px;
    border-bottom: 1px solid #eee;
    font-weight: bold;
}

/* Adds space below the paragraph */
h3,
h2 {
    margin-bottom: 20px;
}

.info-note {
    margin-top: 30px;
    border-top: 1px solid #eee;
    font-style: italic;
}
</style>