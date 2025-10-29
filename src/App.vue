<script setup lang="ts">
import { store } from './storage';
const localId = localStorage.getItem("id");
if(localId){
  store.id = parseInt(localId)
}

const localToken = localStorage.getItem("token");
if(localToken){
  store.token = localToken
}

</script>
<template>
  <div class="main-container">
    <aside class="menu">
      <ul class="menu-list">
        <li>
          <RouterLink to="/" :class="{ 'is-active': $route.path === '/' }">Home</RouterLink>
        </li>
        <li>
          <RouterLink to="/projects" :class="{ 'is-active': $route.path === '/projects' }">Projects</RouterLink>
        </li>
        <li>
          <RouterLink to="/login" :class="{ 'is-active': $route.path === '/login' }">Login</RouterLink>
        </li>
      </ul>
    </aside>
    <main>
      <RouterView />
    </main>
  </div>
</template>
