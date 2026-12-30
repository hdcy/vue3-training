<!--
  最終課題 タスク管理アプリ（一覧画面）
  要件はテキストの「最終課題」の章、または下の画面表示を参照してください。

  おすすめの進め方
    1. まずはこのファイル 1 つで動くものを作る（演習1 と同じ要領）
    2. 動いたら、フォーム部分を components/TaskForm.vue に、1 行分を components/TaskItem.vue に切り出す
    3. 詳細画面（TaskDetailPage.vue）を作る
    4. 時間があれば発展課題へ
  データ操作は useTasks.js にある関数（addTask / removeTask / toggleTask / findTask）を使ってください。
  参考解答は solutions/final/ フォルダにあります（まずは見ずに挑戦しましょう）。
-->
<script setup>
import { computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage.js'
import { useTasks } from './useTasks.js'
import { useTaskDates } from './useTaskDates.js'
import TaskForm from './components/TaskForm.vue'
import TaskItem from './components/TaskItem.vue'

const { tasks, addTask, removeTask, toggleTask } = useTasks()
const { isOverdue } = useTaskDates()
const filters = [
  { value: 'all', label: 'すべて' },
  { value: 'open', label: '未完了' },
  { value: 'done', label: '完了' }
]
const filter = useLocalStorage('vue3-training-task-filter', 'all')
const sortByDue = useLocalStorage('vue3-training-task-sort-by-due', false)

const filteredTasks = computed(() => {
  if (filter.value === 'open') return tasks.value.filter(task => !task.done)
  if (filter.value === 'done') return tasks.value.filter(task => task.done)
  return tasks.value
})

const visibleTasks = computed(() => {
  if (!sortByDue.value) return filteredTasks.value

  return [...filteredTasks.value].sort((a, b) => {
    if (!a.dueDate) return b.dueDate ? 1 : 0
    if (!b.dueDate) return -1
    return a.dueDate.localeCompare(b.dueDate)
  })
})

const remainingCount = computed(() => tasks.value.filter(task => !task.done).length)

function onAdd({ title, dueDate }) {
  addTask(title, dueDate)
  if (filter.value === 'done') filter.value = 'all'
}
</script>

<template>
  <h1>最終課題 タスク管理アプリ</h1>

  <TaskForm @add="onAdd" />

  <div class="toolbar">
    <div role="group" aria-label="タスクの絞り込み">
      <button
        v-for="option in filters"
        :key="option.value"
        :aria-pressed="filter === option.value"
        @click="filter = option.value"
      >
        {{ option.label }}
      </button>
    </div>
    <label class="sort">
      <input type="checkbox" v-model="sortByDue" />
      期限順に並べる
    </label>
    <span aria-live="polite">未完了 <strong>{{ remainingCount }}</strong> 件 / 全 {{ tasks.length }} 件</span>
  </div>

  <ul v-if="visibleTasks.length" class="tasks">
    <TaskItem
      v-for="task in visibleTasks"
      :key="task.id"
      :task="task"
      :overdue="isOverdue(task)"
      @toggle="toggleTask"
      @remove="removeTask"
    />
  </ul>
  <p v-else-if="!tasks.length" class="empty">タスクはまだありません。件名を入力して追加しましょう。</p>
  <p v-else class="empty">この条件に合うタスクはありません。</p>

  <details>
    <summary>課題の要件</summary>
    <ul class="requirements">
      <li>【必須1】件名（必須）と期限（任意）を入力してタスクを追加できる</li>
      <li>【必須2】タスクを一覧表示し、完了 / 未完了を切り替え、削除できる</li>
      <li>【必須3】「すべて / 未完了 / 完了」で表示を切り替えられる</li>
      <li>【必須4】未完了の件数を表示する</li>
      <li>【必須5】件名をクリックすると詳細画面（/final/tasks/:id）に移動し、戻れる</li>
      <li>【必須6】フォームと 1 行分の表示をコンポーネントに分ける（props / emit を使う）</li>
      <li>【発展】詳細画面でメモを編集できる ／ 期限切れを赤く表示 ／ 期限順の並び替え</li>
    </ul>
  </details>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #dce4e9;
  font-size: 14px;
}
.sort {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-right: auto;
  cursor: pointer;
}
.sort input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: #147853;
}
button {
  padding: 7px 14px;
  border-color: #b0bec5;
}
button[aria-pressed="false"]:hover {
  color: #147853;
  background: #f0f9f4;
  border-color: #147853;
}
button[aria-pressed="true"] {
  color: white;
  background: #147853;
  border-color: #147853;
}
strong {
  color: #147853;
  font-size: 20px;
}
.tasks {
  margin: 0;
  padding: 0;
  list-style: none;
}
.empty {
  text-align: center;
  color: #586b7b;
  padding: 24px 0;
}
summary {
  margin-top: 32px;
  font-size: 14px;
  cursor: pointer;
}
</style>
