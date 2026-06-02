<template>
  <div class="multi-model">
    <div class="page-title">
      <div>多模态数据处理</div>
    </div>

    <el-tabs v-model="activeTab" class="tab-wrap">
      <el-tab-pane label="数据筛选配置" name="filter"></el-tab-pane>
      <el-tab-pane label="数据映射关系" name="relate"></el-tab-pane>
      <el-tab-pane label="入库配置" name="exitConfig"></el-tab-pane>
    </el-tabs>

    <div class="page-content">
      <filter-sec v-show="activeTab === 'filter'"></filter-sec>
      <relate-sec v-show="activeTab === 'relate'"></relate-sec>
      <exit-config v-show="activeTab === 'exitConfig'"></exit-config>
    </div>
  </div>
</template>

<script>
import filterSec from './filter-sec'
import relateSec from './relate-sec'
import exitConfig from './exit-config'

export default {
  name: 'multiModel',
  components: {
    'filter-sec': filterSec,
    'relate-sec': relateSec,
    'exit-config': exitConfig,
  },
  data() {
    return {
      activeTab: 'filter',
    }
  },
  created() {},
}
</script>

<style lang="scss" scoped>
.multi-model {
  width: 100%;
  height: 100%;
  background: #fff;
  overflow-y: auto;
  .page-title {
    padding: 12px 10px 12px 34px;
    border-bottom: 1px solid #dfe1e5;
    position: relative;
    font-size: 16px;
    color: #303133;
    margin-bottom: 10px;
    div:before {
      content: '';
      display: inline-block;
      position: absolute;
      left: 20px;
      margin-top: 2px;
      width: 4px;
      height: 15px;
      background-color: #00c2de;
    }
  }
  .page-content {
    width: 100%;
    height: calc(100% - 84px);
    padding: 15px;
    box-sizing: border-box;
    background: #fff;
  }
}

.tab-wrap {
  padding: 0px 12px;
}
</style>
