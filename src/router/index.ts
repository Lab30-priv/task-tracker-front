import { createWebHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import ProfileView from '../views/ProfileView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ProjectView from '../views/ProjectView.vue'
import CreateProject from '../views/CreateProject.vue'
import CreateTask from '../views/CreateTask.vue'
import UserView from '../views/UserView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/login', component: LoginView },
  { path: '/profile', component: ProfileView },
  { path: '/projects', component: ProjectsView },
  { path: '/project/:id', component: ProjectView },
  { path: '/projects/create', component: CreateProject },
  { path: '/tasks/create', component: CreateTask },
  { path: '/tasks/create/:id', component: CreateTask },
  { path: '/tasks/edit/:id', component: CreateTask},
  { path: '/users/:id', component: UserView}
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router