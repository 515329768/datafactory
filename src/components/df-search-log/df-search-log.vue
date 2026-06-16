<template>
  <search-highlight
    class="search-highlight"
    ref="search"
    @current-change="currentChange"
    @match-count-change="matchCountChange"
    :content="content"
    :keyword="keyword"
  >
  </search-highlight>
</template>

<script>
import SearchHighlight from 'vue-search-highlight'

export default {
  name: 'df-search-log',
  components: {
    'search-highlight': SearchHighlight,
  },
  props: {
    keyword: '',
    content: '',
  },
  data() {
    return {
      currentIdx: 0,
      matchCount: 0,
    }
  },
  methods: {
    searchNext() {
      this.$refs.search.searchNext()
    },
    searchLast() {
      this.$refs.search.searchLast()
    },
    matchCountChange(count) {
      this.matchCount = count
    },
    currentChange(idx) {
      this.currentIdx = idx
    },
    checkKeydown(event) {
      if (event.shiftKey) {
        this.searchLast()
      } else {
        this.searchNext()
      }
    },
  },
}
</script>

<style></style>
