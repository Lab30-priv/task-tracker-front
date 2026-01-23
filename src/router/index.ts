import { createWebHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import ProfileView from '../views/ProfileView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import ProjectView from '../views/ProjectView.vue'
import CreateProject from '../views/CreateProject.vue'
import CreateTask from '../views/CreateTask.vue'
import UserView from '../views/UserView.vue'
import AdminLoginView from '../views/AdminLoginView.vue'
import UsersView from '../views/UsersView.vue'
import CreateUser from '../views/CreateUser.vue'
import Statistics from '../views/Statistics.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/login', component: LoginView, meta: { layout: "login", dontRequiresAuth: true } },
  { path: '/login/admin', component: AdminLoginView, meta: { layout: "login", dontRequiresAuth: true } },
  { path: '/profile', component: ProfileView },
  { path: '/projects', component: ProjectsView },
  { path: '/project/:id', component: ProjectView },
  { path: '/projects/create', component: CreateProject, meta: { adminRightsRequired: true } },
  { path: '/projects/edit/:id', component: CreateProject, meta: { adminRightsRequired: true } },
  { path: '/statistics', component: Statistics, meta: { adminRightsRequired: true } },
  { path: '/tasks/create', component: CreateTask },
  { path: '/tasks/create/:id', component: CreateTask },
  { path: '/tasks/edit/:id', component: CreateTask },
  { path: '/users/:id', component: UserView },
  { path: '/users', component: UsersView },
  { path: '/users/create', component: CreateUser },
  { path: '/users/edit/:id', component: CreateUser }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_URL_PREFIX),
  routes,
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("token");
  const isAdmin = localStorage.getItem("id") == "65535";

  if (to.meta.adminRightsRequired && !isAdmin) {
    next(from);
  }

  if (!to.meta.dontRequiresAuth && !isAuthenticated) {
    // Redirect to login if the route requires auth and the user is not logged in
    next('/login');
  }
  // Proceed to the route
  next();
});

export default router