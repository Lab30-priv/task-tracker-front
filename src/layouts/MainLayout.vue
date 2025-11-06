<script setup lang="ts">
import { CircleUser, Library, Layers } from 'lucide-vue-next';
import { store } from '../storage';

const localId = localStorage.getItem("id");
if(localId){
  store.id = parseInt(localId)
}

const localToken = localStorage.getItem("token");
if(localToken){
  store.token = localToken
}

if(!store.id || !store.token){
  localStorage.removeItem("token");
  localStorage.removeItem("id");
  store.id = 0;
  store.token = "";
}

</script>
<template>
  <div class="main-container">
    <aside class="menu">
      <ul class="menu-list">
        <li>
          <RouterLink to="/" :class="{ 'is-active': $route.path === '/' }" class="flex-vc"><Library class="w-1em h-1em"/> Home</RouterLink>
        </li>
        <li>
          <RouterLink to="/projects" :class="{ 'is-active': $route.path === '/projects' }" class="flex-vc"><Layers class="w-1em h-1em"/> Projects</RouterLink>
        </li>
      </ul>
      <ul class="menu-list">
        <li v-if="store.id && store.token">
          <RouterLink to="/profile" :class="{ 'is-active': $route.path === '/profile', 'flex-vc': true }"><CircleUser class="w-1em h-1em"/> Profile</RouterLink>
        </li>
        <li v-else>
          <RouterLink to="/login" :class="{ 'is-active': $route.path === '/login', 'flex-vc': true }"><CircleUser class="w-1em h-1em"/> Login</RouterLink>
        </li>
      </ul>
    </aside>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style lang="css" scoped>
aside {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
main{
  max-height: 100vh;
  overflow-y: auto;
  padding: 1em;
}
</style>
