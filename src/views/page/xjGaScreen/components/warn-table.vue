<template>
  <el-table class="warn-table" :data="warnData" height="100%" ref="warnTable">
    <el-table-column
      prop="warnName"
      align="center"
      header-align="center"
      label="告警名称"
    >
      <template slot-scope="scope">
        <span class="text-blue">{{ scope.row.warnName }}</span>
      </template>
    </el-table-column>
    <el-table-column
      prop="warnContent"
      align="center"
      header-align="center"
      label="告警内容"
    >
      <template slot-scope="scope">
        <span class="text-content">{{ scope.row.warnContent }}</span>
      </template>
    </el-table-column>
    <el-table-column
      prop="warnTime"
      align="center"
      header-align="center"
      label="时间"
    >
      <template slot-scope="scope">
        <span class="text-content">{{ scope.row.warnTime }}</span>
      </template>
    </el-table-column>
  </el-table>
</template>

<script>
export default {
  props: {
    warnData: {
      type: Array,
      default: () => [],
    },
  },
}
</script>

<style lang="scss">
.text-blue {
  color: #009cff;
}
.text-content {
  color: #a1b8cd;
}
.warn-table {
  width: 100%;
  color: #fff;
  font-size: 14px;
  .el-table__body-wrapper {
    overflow-y: auto;
  }
  th {
    width: 33.3%;
    background: url('~@/assets/xj_ga/th_bg.png') right bottom no-repeat;
    background-size: 100% 100%;
    border-top: #1a4262 1px solid;
    height: 34px;
    line-height: 34px;
    border-right: #040e1a 2px solid;
  }
  td {
    text-align: center;
    background: #041322;
    height: 30px;
    border: #040e1a 2px solid;
    &:nth-child(1) {
      border-left: #173b58 1px solid;
    }
  }
}
</style>
