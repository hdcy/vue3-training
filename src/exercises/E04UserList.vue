<!--
  演習4 ユーザー一覧（Day 2：第8章の復習。早く終わった人向けの追加課題）
  public/data/users.json を取得して一覧表示します。解答は solutions/exercises/ フォルダにあります。
-->
<script setup>
import { ref, computed, onMounted } from 'vue'

const users = ref([])
const loading = ref(false)
const errorMessage = ref('')
const keyword = ref('')
const onlyActive = ref(false)

// TODO 1: fetch('/data/users.json') でデータを取得し users に入れる
//   ・取得中は loading を true、終わったら false（try / catch / finally）
//   ・失敗したら errorMessage にメッセージを入れる
// 動きを分かりやすくするため、わざと待つ関数
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
async function fetchUsers(url = '/data/users.json') {
  loading.value = true
  errorMessage.value = ''
  try {
    await wait(800) // 実際の API の待ち時間のつもり
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP エラー：${response.status}`)
    }
    users.value = await response.json()
  } catch (error) {
    errorMessage.value = `データの取得に失敗しました（${error.message}）`
    users.value = []
  } finally {
    loading.value = false // 成功しても失敗しても最後に必ず実行
  }
}

// TODO 2: 画面表示時（onMounted）に fetchUsers を呼ぶ
onMounted(() => {
  fetchUsers()
})

// TODO 3: 名前か部署に keyword を含み、onlyActive が true なら active なユーザーだけを返す computed
const filteredUsers = computed(() => {
  const term = keyword.value
  return users.value.filter(user => {
    if (onlyActive.value && !user.active) return false

    return user.name.includes(term) ||
           user.department.includes(term)
  })
})
</script>

<template>
  <h1>演習4 ユーザー一覧（追加課題）</h1>
  <ul class="requirements">
    <li>画面を開くと users.json を読み込んで表として表示する（読み込み中は「読み込み中…」）</li>
    <li>キーワードで名前・部署を絞り込める</li>
    <li>「有効なユーザーのみ」にチェックすると active が true のユーザーだけ表示する</li>
    <li>表示件数を「○ 件 / 全 ○ 件」と表示する</li>
  </ul>

  <div class="toolbar">
    <!-- TODO 4: keyword と onlyActive を v-model で結びつける -->
    <input placeholder="名前・部署で検索" v-model.trim="keyword"/>
    <label><input type="checkbox" v-model="onlyActive"/> 有効なユーザーのみ</label>
  </div>

  <!-- TODO 5: loading / errorMessage / 一覧 を v-if・v-else-if・v-else で出し分ける -->
  <!-- TODO 6: filteredUsers を v-for で表の行として表示し、件数も表示する -->
  <p>{{ filteredUsers.length }} 件 / 全 {{ users.length }} 件</p>
  <p v-if="loading">読み込み中…</p>
  <p v-else-if="errorMessage" class="error">{{ errorMessage }}</p>
  <table v-else>
    <thead>
      <tr>
        <th>ID</th>
        <th>名前</th>
        <th>部署</th>
        <th>メール</th>
        <th>状態</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="user in filteredUsers" :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.department }}</td>
        <td>{{ user.email }}</td>
        <td>{{ user.active }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 16px;
  align-items: center;
  margin-bottom: 8px;
}
table {
  border-collapse: collapse;
}
th,
td {
  border: 1px solid #cfd8dc;
  padding: 4px 12px;
}
th {
  background: #eceff1;
}
.inactive {
  color: #9e9e9e;
}
</style>
