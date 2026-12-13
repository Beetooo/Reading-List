
import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export const useReadingListStore = defineStore('readingList', () => {
  const books = ref([])
  const sort = ref('status')
  const sortTags = ref([])
  const sortedBooks = computed(() => {
    const statusOrder = new Map([
      ['In Progress', 0],
      ['Important', 1],
      ['To Read', 2],
      ['Done', 3],
    ])
    const primarySort = {
      rating: (a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0),
      status: (a, b) =>
        (statusOrder.get(a.status) ?? Number.MAX_SAFE_INTEGER) -
        (statusOrder.get(b.status) ?? Number.MAX_SAFE_INTEGER),
      authorAlphabetical: (a, b) =>
        (a.authors?.[0] ?? '').localeCompare(b.authors?.[0] ?? '', undefined, {
          sensitivity: 'base',
        }),
      titleAlphabetical: (a, b) =>
        (a.title ?? '').localeCompare(b.title ?? '', undefined, { sensitivity: 'base' }),
    }[sort.value]

    return [...books.value].sort((a, b) => {
      const aHasPriorityTag = a.categories?.some((tag) => sortTags.value.includes(tag)) ?? false
      const bHasPriorityTag = b.categories?.some((tag) => sortTags.value.includes(tag)) ?? false

      if (aHasPriorityTag !== bHasPriorityTag) {
        return aHasPriorityTag ? -1 : 1
      }

      return primarySort?.(a, b) ?? 0
    })
  })

  const stored = localStorage.getItem('readingList')
  if (stored) {
    try {
      books.value = JSON.parse(stored)
    } catch (e) {
      console.error('Failed to parse reading list from localStorage', e)
    }
  }

  watch(books, (newList) => {
    localStorage.setItem('readingList', JSON.stringify(newList))
  }, { deep: true })

  function addBook(book){
    if (!books.value.find(b => b.title === book.title)) {
      book.status="To Read"
      book.rating=0
      books.value.push(book)
    }
  }
  function removeBook(index) {
    books.value.splice(index,1)
  }
  return {
    sort,
    sortTags,
    books,
    sortedBooks,
    addBook,
    removeBook,
  }
})