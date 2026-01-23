<script setup lang="ts">
import { CircleUser, Library, Layers, Users } from 'lucide-vue-next';
import { store } from '../storage';
import { useRouter } from 'vue-router';

const router = useRouter();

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

function endAdminSessionButton(){
  localStorage.removeItem("token");
  localStorage.removeItem("id");
  store.id = 0;
  store.token = "";
  router.push('/login');
}
</script>
<template>
  <div v-if="store.id === 65535" class="admin-notion is-size-7 has-text-weight-bold has-text-centered has-background-danger">You are authed as admin. <span class="is-underlined" style="cursor: pointer" @click="endAdminSessionButton">End admin session</span></div>
  <div class="main-container" :class="{'is-admin': store.id === 65535}">
    <aside class="menu">
      <ul class="menu-list">
        <li v-if="store.id !== 65535">
          <RouterLink to="/" :class="{ 'is-active': $route.path === '/' }" class="flex-vc"><Library class="w-1em h-1em"/> <span>Home</span></RouterLink>
        </li>
        <li v-else>
          <RouterLink to="/statistics" :class="{ 'is-active': $route.path === '/statistics' }" class="flex-vc"><Library class="w-1em h-1em"/> <span>Statistics</span></RouterLink>
        </li>
        <li>
          <RouterLink to="/projects" :class="{ 'is-active': $route.path === '/projects' }" class="flex-vc"><Layers class="w-1em h-1em"/><span>Projects</span></RouterLink>
        </li>
        <li>
          <RouterLink to="/users" :class="{ 'is-active': $route.path === '/users' }" class="flex-vc"><Users class="w-1em h-1em"/><span>Users</span></RouterLink>
        </li>
      </ul>
      <ul class="menu-list" v-if="store.id !== 65535">
        <li v-if="store.id && store.token">
          <RouterLink to="/profile" :class="{ 'is-active': $route.path === '/profile', 'flex-vc': true }"><CircleUser class="w-1em h-1em"/><span>Profile</span></RouterLink>
        </li>
        <li v-else>
          <RouterLink to="/login" :class="{ 'is-active': $route.path === '/login', 'flex-vc': true }"><CircleUser class="w-1em h-1em"/><span>Login</span></RouterLink>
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
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
@media (max-width: 700px){
  aside {
    grid-row: 2;
    flex-direction: row;
    box-shadow: 0 -0.1em .5em 0.125em hsla(var(--bulma-shadow-h), var(--bulma-shadow-s), var(--bulma-shadow-l), 0.1);
    z-index: 2;
    font-size: 1.2em;
  }
  aside ul{
    display: flex;
  }
  aside ul li span{
    display: none;
  }
}
main{
  max-height: 100%;
  overflow-y: auto;
  padding: 1em;
}
.admin-notion{
  color: hsl(var(--bulma-danger-h), var(--bulma-danger-s), 97%);
}
</style>
