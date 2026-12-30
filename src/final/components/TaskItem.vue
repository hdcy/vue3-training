<script setup>
defineProps({
  task: { type: Object, required: true },
  overdue: Boolean
})

const emit = defineEmits(['toggle', 'remove'])
</script>

<template>
  <li>
    <input
      type="checkbox"
      :checked="task.done"
      :aria-label="task.title + 'の完了状態'"
      @change="emit('toggle', task.id)"
    />
    <RouterLink :to="`/final/tasks/${task.id}`" :class="{ done: task.done }">
      {{ task.title }}
    </RouterLink>
    <span v-if="task.dueDate" class="due" :class="{ overdue }">
      {{ overdue ? '期限切れ' : '期限' }} <time :datetime="task.dueDate">{{ task.dueDate }}</time>
    </span>
    <span v-else class="due">期限なし</span>
    <button type="button" @click="emit('remove', task.id)">削除</button>
  </li>
</template>

<style scoped>
li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 4px 16px;
  padding: 14px 0;
  border-bottom: 1px solid #dce4e9;
}
input {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #147853;
  cursor: pointer;
}
a {
  justify-self: start;
  overflow-wrap: anywhere;
  text-underline-offset: 3px;
}
a:not(.done) {
  color: #17679d;
}
.due, .done {
  color: #586b7b;
}
.due {
  font-size: 14px;
}
.overdue {
  color: #b03737;
  font-weight: bold;
}
button {
  margin: 0;
  color: #b03737;
  border-color: #e1abab;
}
button:hover:not(:disabled) {
  background: #b03737;
}
@media (max-width: 820px) {
  li {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }
  .due {
    grid-column: 2;
  }
  button {
    grid-area: 1 / 3 / 3;
  }
}
</style>
