<script setup>
import BookItem from "@/components/BookItem.vue"

const emit = defineEmits(['clickBook'])
defineProps({
    books: Array,
    current: Number,
    view: String
})

</script>
<template>
    <div class="root">
      <div id="list-view" v-if="view=='listView'"> 
        <div class="book-container-list" v-for="(book,index) in books" :key="book.title">
            <BookItem
              :class="{'current': current!=-1 && books[current].title===book.title}"
              :book="book"
              @click="() => emit('clickBook', index)"
            />
        </div>
      </div>
      <div id="grid-view" v-if="view=='gridView'"> 
        <div class="book-container-grid" v-for="(book,index) in books" :key="book.title">
          <img
            :class="{'current': current!=-1 && books[current].title===book.title}"
            :book="book"
            @click="() => emit('clickBook', index)"
            :src="book.imageLinks.thumbnail" 
            :alt="book.title"
          >
        </div>
      </div>
    </div>
</template>

<style scoped>
    .root{
        padding: 12px;
        padding-top: 0;
        width: 100%;
        overflow-y: auto;
        scrollbar-gutter: stable;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    #list-view{
      width: 100%;
    }
    .book-container-list{
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    #grid-view{
      width: 100%;
      display: grid;
      justify-content: space-evenly;
      grid-template-columns: repeat(auto-fit,128px);
      gap: 0.5rem;
      
    }
    .book-container-grid{
      width: fit-content;
    }
    img{
      border: 3px solid var(--vt-c-black-mute);
      border-radius: 4px;
      box-shadow: 0 4px 8px var(--vt-c-black-mute);
    }
    .current{
      border-color: #3498db;
      box-shadow: 0 4px 8px rgb(57, 57, 109);
    }
</style>