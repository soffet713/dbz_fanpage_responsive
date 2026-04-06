<template>
  <div id="app" v-all-blank>
    <header class="logo-header">
      <router-link to="/">
        <img src="@/assets/images/LogoLink.png" alt="DBZ Logo" class="fixed-logo">
      </router-link>
    </header>

    <nav class="main-nav" :class="{ 'mobile-open': showMenu }">
      <ul>
        <li class="has-submenu main-menu-trigger">
          <span class="menu-label" @click="showMenu = !showMenu">
            <font-awesome-icon :icon="showMenu ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" />
            Menu
          </span>

          <ul class="submenu" v-show="showMenu">
            <li v-for="item in menuData" :key="item.name" :class="{ 'has-submenu': item.children }">
              <span>
                <router-link :to="item.path">
                  <font-awesome-icon v-if="item.icon" :icon="item.icon" class="menu-icon" />
                  {{ item.name }}
                </router-link>
              </span>

              <ul v-if="item.children" class="submenu">
                <li v-for="subItem in item.children" :key="subItem.name" :class="{ 'has-submenu': subItem.children }">
                  <font-awesome-icon v-if="subItem.icon" :icon="subItem.icon" class="menu-icon" />
                  <router-link :to="subItem.path">{{ subItem.name }}</router-link>

                  <ul v-if="subItem.children" class="submenu">
                    <li v-for="character in subItem.children" :key="character.name">
                      <router-link :to="character.path">{{ character.name }}</router-link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <router-view></router-view>

    <audio controls class="audio-player">
      <source src="./assets/DragonBall Z theme song (Japanese).wav" type="audio/wav">
    </audio>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showMenu: false,
      menuData: [
        { name: 'Home', path: '/', icon: 'fa-solid fa-house' },
        { name: 'Story', path: '/story/main-story', icon: 'fa-solid fa-book-open' },
        {
          name: 'Characters',
          path: '/characters',
          icon: 'fa-solid fa-user-ninja',
          children: [
            {
              name: 'Saiyans',
              path: '/characters/saiyans',
              children: ['Goku', 'Gohan', 'Goten', 'Vegeta', 'Trunks', 'Raditz', 'Nappa', 'Bardock'].map(n => ({
                name: n,
                path: `/characters/saiyans/${n.toLowerCase()}`
              }))
            },
            {
              name: 'Namekians',
              path: '/characters/namekians',
              children: ['Piccolo', 'Kami', 'Dende', 'Guru', 'Nail'].map(n => ({
                name: n,
                path: `/characters/namekians/${n.toLowerCase()}`
              }))
            },
            {
              name: 'Humans (Z Fighters)',
              path: '/characters/humans',
              children: ['Bulma', 'Chi-chi', 'Krillin', 'Yamcha', 'Master Roshi', 'Tien Shinhan', 'Chiaotzu', 'Videl'].map(n => ({
                name: n,
                path: `/characters/humans/${n.toLowerCase()}`
              }))
            },
            {
              name: 'Villains',
              path: '/characters/villains',
              children: ['Ginyu Force', 'Frieza', 'Dr. Gero', 'Androids', 'Cell', 'Buu'].map(n => ({
                name: n,
                path: `/characters/villains/${n.toLowerCase().replaceAll(' ', '-')}`
              }))
            }
          ]
        },
        {
          name: 'Sagas',
          path: '/sagas',
          icon: 'fa-solid fa-scroll',
          children: [
            { name: 'Saiyan Saga', path: '/sagas/saiyan-saga' },
            { name: 'Frieza Saga', path: '/sagas/frieza-saga' },
            { name: 'Cell Saga', path: '/sagas/cell-saga' },
            { name: 'Majin Buu Saga', path: '/sagas/majin-buu-saga' }
          ]
        }
      ],
    }
  },
  watch: {
    $route() {
      this.showMenu = false; // Automatically close the menu when changing pages
    }
  }
}
</script>