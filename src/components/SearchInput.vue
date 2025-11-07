<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { getAllUsers, type User } from '../api/user';

export interface UserAndRole extends User {
  role_id: number
}

const emit = defineEmits<{(e: "setUser", value: UserAndRole): void}>();
const props = defineProps<{disabled?: boolean}>();

function setUser(){
  if(selectedUser.value){
    emit("setUser", {...selectedUser.value, role_id: parseInt(role.value)});
    inp.value = "";
    updateHints();
  }
}

const users = ref<User[]>([])
const inp = ref("");
const fitUsers = ref<User[]>([]);
const showHints = ref(false);
const buttonDisabled = ref(true);
const selectedUser = ref<User>();
const role = ref("0");

onMounted(async () => {
  const response = await getAllUsers();
  if (response.status === "OK") {
    users.value = response.res
  }
})

function updateHints() {
  buttonDisabled.value = true;
  selectedUser.value = undefined;
  fitUsers.value = users.value.filter((user) =>
    (user.last_name + ' ' + user.first_name).toLowerCase().includes(inp.value.toLowerCase())
  );
}

let blurTimeout: number | null = null;
function handleBlur() {
  blurTimeout = setTimeout(() => {
    showHints.value = false;
  }, 200);
}

function handleFocus() {
  if (blurTimeout) {
    clearTimeout(blurTimeout);
  }
  showHints.value = true;
  // updateHints();
}

const disabledLocal = ref<boolean>(props.disabled)
watch(()=> props.disabled, d => disabledLocal.value = d)

</script>
<template>
  <div class="block input-with-search" style="position: relative;">
    <div class="field has-addons">
      <div class="control is-expanded">
        <input class="input" type="text" v-model="inp" @keyup="updateHints" @focus="handleFocus" @blur="handleBlur" :disabled="disabledLocal">
      </div>
      <p class="control">
        <span class="select">
          <select v-model="role" :disabled="disabledLocal">
            <option value="0">Viewer</option>
            <option value="1">Contributor</option>
            <option value="2">Manager</option>
          </select>
        </span>
      </p>
      <div class="control">
        <button class="button" :disabled="buttonDisabled || disabledLocal" @click="setUser" style="height: 100%;">add</button>
      </div>
    </div>
    <div class="box hints menu" :style="{ display: showHints ? '' : 'none' }">
      <ul>
        <li v-for="user in fitUsers" @mousedown="() => { inp = user.last_name + ' ' + user.first_name; buttonDisabled = false; selectedUser = user }">
          <p>{{ user.last_name + ' ' + user.first_name }}</p>
          <p class="is-size-7 has-text-grey">{{ user.login }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<style>
.input-with-search .field.has-addons {
  margin-bottom: 0;
}

.hints {
  --bulma-box-padding: 0 !important;
  --bulma-box-radius: var(--bulma-radius) !important;
  margin-top: 0.25rem;

  position: absolute;
  overflow-y: auto;
  max-height: 200px;
  width: 100%;
  background-color: var(--bulma-body-background-color);
  z-index: 100;
}

.hints li:hover {
  --bulma-menu-item-background-l-delta: var(--bulma-menu-item-hover-background-l-delta);
}

.hints li {
  background-color: hsl(var(--bulma-menu-item-h), var(--bulma-menu-item-s), calc(var(--bulma-menu-item-background-l) + var(--bulma-menu-item-background-l-delta)));
  border-radius: var(--bulma-menu-item-radius);
  color: hsl(var(--bulma-menu-item-h), var(--bulma-menu-item-s), var(--bulma-menu-item-color-l));
  display: block;
  padding: var(--bulma-menu-list-link-padding);
  text-align: left;
  width: 100%;
  cursor: pointer;
}
</style>