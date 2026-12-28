<!--
  第3章 リアクティビティ（値が変わると画面も自動で変わる仕組み）
  ・ref(値)       … どんな値にも使える。script の中では .value で読み書きする
  ・reactive(obj) … オブジェクト専用。.value は不要
  ・template の中では ref も .value 不要（Vue が自動で取り出してくれる）
-->
<script setup>
import { ref, reactive } from 'vue'

// --- ref ---
const count = ref(0)

function increment() {
  count++ // script の中では .value が必要
  console.log(count);
}

// --- reactive ---
const user = reactive({
  name: '山田 太郎',
  age: 25,
  department: '開発部'
})

function birthday() {
  user.age++ // reactive は .value 不要
}

// --- NG 例：ただの変数は画面に反映されない ---
let plainCount = ref(0);

function incrementPlain() {
  plainCount.value++
  console.log('plainCount =', plainCount.value) // 値は増えているが画面は変わらない
}

// --- 配列も ref で扱える ---
const logs = ref([])

function addLog() {
  logs.value.push(`ログ ${logs.value.length + 1}（${new Date().toLocaleTimeString('ja-JP')}）`)
}
</script>

<template>
  <h1>第3章 リアクティビティ</h1>

  <h2>1. ref</h2>
  <p>count：{{ count }}</p>
  <button :disabled="count >= 10" @click="increment">+1（関数で）</button>
  <!-- template では .value を付けない -->
  <button @click="count--">-1（その場で）</button>
  <button @click="count = 0">リセット</button>

  <h2>2. reactive</h2>
  <p>{{ user.name }}（{{ user.age }} 歳）</p>
  <p>部署：{{ user.department }} </p>
  <button @click="birthday">誕生日（+1 歳）</button>

  <h2>3. NG 例：ただの変数</h2>
  <p>plainCount：{{ plainCount }}</p>
  <button @click="incrementPlain">+1</button>
  <p class="note">
    押しても画面は 0 のままです。F12（開発者ツール）の Console を開くと、値自体は増えていることが分かります。
    画面に反映したい値は必ず <code>ref</code> か <code>reactive</code> で作りましょう。
  </p>

  <h2>4. 配列</h2>
  <button @click="addLog">ログを追加</button>
  <ul>
    <li v-for="log in logs" :key="log">{{ log }}</li>
  </ul>

  <h2>やってみよう</h2>
  <ol>
    <li>count が 10 以上になったら +1 ボタンを押せなくしてみましょう（ヒント：<code>:disabled</code>）。</li>
    <li><code>user</code> に <code>department</code>（部署）を追加して表示してみましょう。</li>
    <li><code>increment</code> の中の <code>.value</code> を消すとどうなるか、Console で確認しましょう。</li>
  </ol>
</template>
