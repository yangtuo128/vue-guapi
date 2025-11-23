import Vue from 'vue'
import Router from 'vue-router'
import Home from './components/tabbar/Home.vue'
import Classify from './components/tabbar/Classify.vue'
import Rank from './components/tabbar/Rank.vue'
import Bookrack from './components/tabbar/Bookrack.vue'
import My from './components/tabbar/My.vue'
import Book from './components/book/Book.vue'
import Read from './components/read/Read.vue'
// import Mvlu from './components/read/Mvlu.vue'
import List from './components/read/List.vue'
import Clylist from './components/read/Clylist.vue'
import Search from './components/read/Search-list.vue'
Vue.use(Router)
export default new Router({
  routes: [
    {
      path: '/',
      redirect: '/home',
      component: Home
    },
    {
      path: '/home',
      name: 'home',
      component: Home,
      meta: {
        keepAlive: true // 需要被缓存
      }
    },
    {
      path: '/classify',
      name: 'classify',
      component: Classify
    },
    {
      path: '/rank',
      name: 'rank',
      component: Rank,
      meta: {
        keepAlive: true // 需要被缓存
      }
    },
    {
      path: '/bookrack',
      name: 'bookrack',
      component: Bookrack
    },
    {
      path: '/book/:id',
      name: 'book',
      component: Book,
      meta: {
        keepAlive: true // 缓存
      }
    },
    {
      path: '/read/:id',
      name: 'read',
      component: Read
    },
    {
      path: '/list:id',
      name: 'list',
      component: List
    },
    {
      path: '/clylist/:major:gender',
      name: 'clylist',
      component: Clylist
      // meta: {
      //   keepAlive: true // 缓存
      // }
    },
    {
      path: '/search:val',
      name: 'search',
      component: Search
    },
    {
      path: '/user',
      name: 'user',
      component: resolve => require(['./components/read/User'], resolve),
      meta: {
        keepAlive: true // 缓存
      }
    },
    {
      path: '/message',
      name: 'message',
      component: resolve => require(['./components/tabbar/Message'], resolve),
      meta: {
        keepAlive: true // 缓存
      }
    },
    {
      path: '/vip',
      name: 'vip',
      component: resolve => require(['./components/tabbar/VIP'], resolve),
      meta: {
        keepAlive: true // 缓存
      }
    },
    {
      path: '/my',
      name: 'my',
      component: My,
      meta: {
        keepAlive: true // 缓存
      }
    },
    {
      path: '/login',
      name: 'login',
      component: resolve => require(['./components/read/Login'], resolve)
    },
    {
      path: '/search-history',
      name: 'search-history',
      component: resolve => require(['./components/read/SearchHistory'], resolve)
    }
    // {
    //   path: '/',
    //   name: 'home',
    //   component: Home
    // }
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (about.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import(/* webpackChunkName: "about" */ './views/About.vue')
    // }
  ],
  linkActiveClass: 'gaoliang'
})
