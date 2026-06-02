<template>
  <div class="search-wrap">
    <el-select
      filterable
      remote
      clearable
      reserve-keyword
      size="small"
      placeholder="请输入查询内容"
      v-model.trim="inputVal"
      :loading="loading"
      @focus="handleFocus(inputVal)"
      :prefix-icon="ElIconSearch"
      class="search-input"
    >
      <el-option
        v-if="dataType === 'object'"
        v-for="item in dataList"
        :key="item.$index"
        :label="item.regularName"
        :value="item.regularName"
      >
      </el-option>
      <el-option
        v-if="dataType === 'array'"
        v-for="item in dataList"
        :key="item.$index"
        :prefix-icon="ElIconSearch"
        :label="item"
        :value="item"
      >
      </el-option>
    </el-select>
    <el-button slot="append" size="small" class="search-btn" @click="search()">
      搜索
    </el-button>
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
  name: 'SearchInpDataquality',
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
    dataList: {
      type: Array,
      default: [],
    },
    dataType: {
      type: String,
      default: 'object',
    },
  },
  methods: {
    handleFocus(inputVal) {
      this.$emit('searchRemote', inputVal)
    },
    search(inputVal) {
      this.$emit('search', this.inputVal)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.search-wrap {
  padding: 0 10px;
  width: 280px;
  // @include transitionBg;
  .search-btn {
    height: 32px;
    @include transitionBg;
    border-radius: 2px;
    border-left: 0;
    &:hover {
      @include hoverTransitionBg;
    }
  }
}
</style>

<style lang="scss" scoped>
/deep/ .search-input {
  width: 200px;
  .el-input {
    input {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      position: relative;
      // top: -1px;
    }
  }
}
</style>
