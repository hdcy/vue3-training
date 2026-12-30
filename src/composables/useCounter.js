// コンポーザブル：カウンターのロジックを関数にまとめたもの
// 名前は use〇〇 にするのが慣例。呼び出すたびに「新しい状態」が作られる
import { ref, computed } from 'vue'

export function useCounter(initialValue = 0, max) {
  const count = ref(initialValue)
  const double = computed(() => count.value * 2)

  function increment() {
    if(count.value >= max) {count.value = count.value}
    else {count.value++}
  }
  function decrement() {
    count.value--
  }
  function reset() {
    count.value = initialValue
  }

  // コンポーネントで使いたいものを return する
  return { count, double, increment, decrement, reset }
}
