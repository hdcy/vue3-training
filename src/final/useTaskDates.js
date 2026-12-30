import { ref, onUnmounted } from 'vue'

export function useTaskDates() {
  const today = ref('')
  let timer

  function updateToday() {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    today.value = `${year}-${month}-${day}`

    const midnight = new Date(year, now.getMonth(), now.getDate() + 1)
    timer = setTimeout(updateToday, midnight - now)
  }

  updateToday()
  onUnmounted(() => clearTimeout(timer))

  function isOverdue(task) {
    return !task.done && !!task.dueDate && task.dueDate < today.value
  }

  return { isOverdue }
}
