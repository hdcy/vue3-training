<!--
  演習3 用の子コンポーネント
-->
<script setup>
// TODO 1: defineProps で product（Object 型、必須）を受け取る
const { product } = defineProps({
  product: { type: Object, required: true}
})
// TODO 2: defineEmits で 'add-to-cart' イベントを宣言する
const emit = defineEmits(['add-to-cart'])

// TODO 3: ボタンが押されたら emit('add-to-cart', 商品の id) で親に通知する関数を作る
function ATCClick(id){
  emit('add-to-cart', id)
}
</script>

<template>
  <!-- TODO 4: E03ProductCards.vue の div.card の中身をここに移し、props の product を使って表示する -->
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>{{ product.price.toLocaleString() }} 円</p>
    <p>在庫：{{ product.stock }}</p>
    <button :disabled="product.stock === 0" @click="ATCClick(product.id)">
      {{ product.stock === 0 ? '在庫なし' : 'カートに入れる' }}
    </button>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #cfd8dc;
  border-radius: 8px;
  padding: 12px;
}
.card h3 {
  margin: 0 0 8px;
  font-size: 16px;
}
</style>
