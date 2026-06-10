<template>
  <div :class="isSingleBtn ? 'simple-search-button' : 'simple-search'">
    <!-- 搜索输入框屏蔽下拉可选效果，改为仅输入 -->
    <el-input
      class="search-autocomplete"
      size="small"
      :placeholder="placehodlerContent"
      :prefix-icon="ElIconSearch"
      @keyup.enter.native="search"
      v-model="inputVal"
    ></el-input>
    <!-- 与input分开的单独的搜索按钮 -->
    <el-button
      v-if="isSingleBtn"
      class="searchBtn"
      plain
      :icon="ElIconSearch"
      size="small"
      @click="search"
      :disabled="disabled"
      >搜索</el-button
    >
    <!-- 和input结合在一起的搜索按钮 -->
    <el-button
      v-else
      class="iconBtn"
      type="primary"
      :icon="ElIconSearch"
      size="small"
      @click="search"
      :disabled="disabled"
    ></el-button>
  </div>
</template>

<script>
import { markRaw } from 'vue'
import { Search as ElIconSearch } from '@element-plus/icons'
export default {
  data() {
    return {
      inputVal: '',
      ElIconSearch: markRaw(ElIconSearch),
    }
  },
  name: 'simplesearch',
  props: {
    disabled: {
      type: Boolean,
      default: false,
      required: false,
    },
    isSingleBtn: {
      type: Boolean,
      default: false,
      required: false,
    },
    placehodlerContent: {
      type: String,
      default: '请输入内容',
      required: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
    dataType: {
      type: String,
      default: 'object',
    },
  },
  methods: {
    enterKey() {
      //enter键的监听
      this.$emit('handleEnterKey', this.inputVal) //交给父节点
    },
    suggestions(queryString, cb) {
      //queryString查询的字符串，cb：回调函数
      this.$emit('suggestions', queryString, cb) //交给父节点
    },
    handleSelect(item) {
      this.$emit('handleSelect', item) //交给父节点
    },
    search() {
      if (this.disabled) {
        return
      }
      this.$emit('search', this.inputVal)
    },
    clearInputVal() {
      this.inputVal = ''
    },
    setInputVal(val) {
      this.inputVal = val
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.simple-search {
  :deep(.el-input input){
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
}
.search-autocomplete {
  width: 220px;
  vertical-align: top;
}
.searchBtn {
  margin-left: 10px;
}
.iconBtn {
  width: 46px !important;
  border-top-left-radius: 0 !important;
  border-bottom-left-radius: 0 !important;
  padding: 5px 12px !important;
  :deep(.el-icon-search:before){
    font-size: 20px;
  }
}
</style>
