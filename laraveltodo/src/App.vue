<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api_getVersion, api_getTodos, api_newTodo, api_toggleCompleted, api_deleteItem}  from './api';
import type TodoItemType from './types.ts';

const version = ref<string>('');

onMounted(async () => {
  try {
    version.value = await api_getVersion();
    console.log('VERSION RESPONSE: ' + JSON.stringify(version.value));
    refreshTodos();
  }
  catch(error) {
    version.value = 'NO VERSION';
    console.log(error);
  }
});

const refreshTodos = async () => {
    todoItems.value = await api_getTodos();
}

const todoItems = ref<TodoItemType[]>([]);
const textFieldModel = ref('');

const toastModel = ref(false);
const toastText = ref('');
const toastTimeout = ref(1000);

const addTodo = async () => {
  if(textFieldModel.value == '') {
    toastText.value = "Todo text is empty."
    toastModel.value = true;
    return;
  }
  // todoItems.value.push({title: textFieldModel.value, complete: false});
  await api_newTodo(textFieldModel.value);
  textFieldModel.value = ''; // clear the textbox
  toastText.value = "Added new item.";
  toastModel.value = true;

  refreshTodos();
}

const toggleComplete = async (item: TodoItem) => {
  console.log("toggled item complete");
  item.completed = !item.completed;
  await api_toggleCompleted(item.id);
};

const deleteItem = async (item: TodoItem) => {
  await api_deleteItem(item.id);
  toastText.value = "Deleted item.";
  toastModel.value = true;
  refreshTodos();
};

</script>

<template>
  <v-app>
    <v-container>
      <v-text-field label="Todo" v-model="textFieldModel"></v-text-field>
      <v-btn @click="addTodo" variant="outlined" block>Add</v-btn>
      <div v-for="item in todoItems" :key="item" @click="toggleComplete(item)" style="padding: 0.25rem; padding-top: 10px; user-select: none; display: flex; justify-content: space-between;">
        <span v-if="item.completed == true" style="text-decoration: line-through; align-self: anchor-center">{{item.title}}</span>
        <span v-else style="align-self: anchor-center">{{item.title}}</span>
        <v-btn variant="plain" style="justify-content: end; color: red;" @click.stop.prevent="deleteItem(item)">DELETE</v-btn>
      </div>
      </v-container>
    <v-snackbar v-model="toastModel" :timeout="toastTimeout">{{toastText}}</v-snackbar>
  </v-app>
</template>

<style scoped></style>
