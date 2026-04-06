import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CharacterDetail from '../views/CharacterDetail.vue'
import Characters from '../views/Characters.vue'

const router = createRouter({
  history: createWebHistory('/SeanProjects/dbz-fanpage-responsive/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/characters',
      name: 'characters-hub',
      component: Characters // Loads the four icons
    },
    {
      path: '/characters/:speciesId',
      name: 'character-species',
      component: () => import('../views/CharacterSpecies.vue')
    },
    {
      path: '/characters/:speciesId/:id',
      name: 'character-detail',
      component: CharacterDetail 
    },
    {
      path: '/story',
      redirect: '/story/main-story'
    },
    {
      path: '/story/:id',
      name: 'story-detail',
      component: () => import('@/views/StoryDetail.vue')
    },
    {
      path: '/sagas',
      name: 'sagas',
      component: () => import('@/views/Sagas.vue')
    },
    {
      path: '/sagas/:id',
      name: 'saga-detail',
      component: () => import('@/views/SagaDetail.vue')
    }
  ]
})

export default router