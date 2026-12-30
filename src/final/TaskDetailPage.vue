<!--
  最終課題 タスク管理アプリ（詳細画面）
  URL：/final/tasks/:id   ルーター設定で props: true にしているので、id を props で受け取れます。
-->
<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTasks } from './useTasks.js'
import { useTaskDates } from './useTaskDates.js'

const props = defineProps({
  id: { type: String, required: true }
})

const router = useRouter()
const { findTask } = useTasks()
const { isOverdue } = useTaskDates()
const task = computed(() => findTask(props.id))
const overdue = computed(() => task.value && isOverdue(task.value))
</script>

<template>
  <h1>タスク詳細</h1>
  <template v-if="task">
    <h2>{{ task.title }}</h2>
    <dl>
      <dt>状態</dt>
      <dd>{{ task.done ? '完了' : '未完了' }}</dd>
      <dt>期限</dt>
      <dd :class="{ overdue }">
        {{ task.dueDate || '期限なし' }}<span v-if="overdue">（期限切れ）</span>
      </dd>
      <dt>作成日時</dt>
      <dd>{{ new Date(task.createdAt).toLocaleString('ja-JP') }}</dd>
    </dl>
    <div class="memo">
      <label for="task-memo">メモ</label>
      <small>自動保存</small>
      <textarea id="task-memo" v-model="task.memo" rows="4" placeholder="メモを入力"></textarea>
    </div>
  </template>
  <p v-else class="error">タスクが見つかりません。</p>

  <button @click="router.push('/final')">← 一覧に戻る</button>
</template>

<style scoped>
h2 {
  overflow-wrap: anywhere;
}
dl {
  display: grid;
  grid-template-columns: 30% 1fr;
  margin-bottom: 24px;
}
dt, dd {
  margin: 0;
  padding: 12px 0;
  border-bottom: 1px solid #dce4e9;
}
dt {
  color: #586b7b;
}
.overdue {
  color: #b03737;
  font-weight: bold;
}
.memo {
  margin-bottom: 20px;
}
.memo label {
  font-weight: bold;
}
.memo small {
  margin-left: 8px;
  color: #586b7b;
}
textarea {
  display: block;
  width: 100%;
  margin-top: 6px;
  padding: 10px 12px;
  font: inherit;
  resize: vertical;
}
button {
  padding: 8px 14px;
}
</style>
