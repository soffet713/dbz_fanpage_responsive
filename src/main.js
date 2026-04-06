import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import './assets/DBZstyle.css'
import { faBars, faXmark, faHouse, faBookOpen, faUserNinja, faScroll } from '@fortawesome/free-solid-svg-icons'

library.add(faBars, faXmark, faHouse, faBookOpen, faUserNinja, faScroll)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)

app.use(router)

app.mount('#app')
