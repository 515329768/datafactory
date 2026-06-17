<template>
  <div
    class="search-wrap"
    :class="isSingleBtn ? 'search-wrap-button' : 'search-wrap-single'"
  >
    <el-input
      :placeholder="placeholder"
      size="small"
      :prefix-icon="ElIconSearch"
      style="width: 200px"
      @keyup.enter.native="search"
      v-model="inputVal"
    >
    </el-input>
    <!-- 与input分开的单独的搜索按钮 -->
    <el-button
      v-if="isSingleBtn"
      class="searchBtn"
      type="primary"
      :icon="ElIconSearch"
      size="small"
      @click="search"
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
    ></el-button>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
export default {
  data() {
    return {
      inputVal: '',
      ElIconSearch,
    }
  },
  name: 'df-search-input',
  props: {
    isSingleBtn: {
      type: Boolean,
      default: false,
      required: false,
    },
    placeholder: {
      type: String,
      default: '请输入内容',
    },
  },
  methods: {
    // 点击搜索之后向父组件传值
    search() {
      this.$emit('inputVal', this.inputVal)
    },
    onsubmit() {
      this.$emit('onsubmit', this.inputVal)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.search-wrap {
  padding: 0 10px;
}
.search-wrap-single {
  .el-input {
    vertical-align: top;
  }
  :deep(.el-input input){
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
}
.searchBtn {
  margin-left: 10px;
}
.iconBtn {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  padding: 5px 12px;
  :deep(.el-icon-search:before){
    font-size: 20px;
  }
}
</style>
