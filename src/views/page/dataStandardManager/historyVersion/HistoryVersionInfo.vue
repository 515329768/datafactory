<template>
  <div class="historyVersionInfo">
    <div class="content-box">
      <el-tabs v-model="activename" @tab-click="handleClick">
        <el-tab-pane label="数据集" name="first" :lazy="true">
          <DataSet></DataSet>
        </el-tab-pane>
        <el-tab-pane label="数据元" name="second">
          <DataElement></DataElement>
        </el-tab-pane>
        <el-tab-pane label="限定词" name="third" :lazy="true">
          <Determiner></Determiner>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import SimpleButton from '@/components/df-commons/df-button'
import SimpleSearch from '@/components/df-commons/df-search'
import baseTable from '@/components/df-base-table/index'
import DataSet from './DataSet'
import DataElement from './DataElement'
import Determiner from './Determiner'
export default {
  name: 'historyVersionInfo',
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    baseTable: baseTable,
    DataSet: DataSet,
    DataElement: DataElement,
    Determiner: Determiner,
  },
  data() {
    return {
      activename: 'first',
    }
  },
  created() {},
  mounted() {
    this.initPage()
  },
  methods: {
    initPage() {
      this.initData()
    },
    initData() {
      this.initParm()
    },
    // 初始化参数值、
    initParm() {
      // this.storgaeSizeBegin = undefined;
      // this.storgaeSizeEnd = undefined;
    },
    handleClick(tab) {},
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index';
.historyVersionInfo {
  width: 100%;
  height: 100%;
  font-family: 'Microsoft YaHei';
  color: #606266;
  .content-box {
    padding: 15px 20px;
    height: 100%;
    :deep(.el-tabs){
      height: 100%;
    }
  }
}
:deep(.el-tabs__nav-wrap::after){
  background-color: #e0e0e9;
}
:deep(.el-tabs__header){
  padding: 0;
}
</style>
