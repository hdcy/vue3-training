<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const title = ref('')
const dueDate = ref('')

function submitTask() {
  if (!title.value) return

  emit('add', { title: title.value, dueDate: dueDate.value })
  title.value = ''
  dueDate.value = ''
}
</script>

<template>
  <form @submit.prevent="submitTask">
    <label class="title">
      件名 <small class="required">必須</small>
      <input v-model.trim="title" type="text" placeholder="例：研修レポートを書く" required />
    </label>
    <label>
      期限 <small>任意</small>
      <input v-model="dueDate" type="date" />
    </label>
    <button type="submit" :disabled="!title">＋ 追加</button>
  </form>
</template>

<style scoped>
form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(160px, 24%) auto;
  align-items: end;
  gap: 12px;
  margin: 24px 0 32px;
}
label {
  min-width: 0;
  font-weight: bold;
  font-size: 14px;
}
small {
  color: #586b7b;
  font-weight: normal;
}
.required {
  color: #b03737;
}
input {
  display: block;
  width: 100%;
  height: 40px;
  margin-top: 4px;
}
button {
  height: 40px;
  margin: 0;
  padding: 0 20px;
  color: white;
  background: #147853;
  border-color: #147853;
}
button:hover:not(:disabled) {
  background: #105f43;
}
@media (max-width: 870px) {
  form {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .title {
    grid-column: 1 / -1;
  }
}
</style>
