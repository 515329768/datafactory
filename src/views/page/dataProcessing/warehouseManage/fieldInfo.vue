<template>
  <div>
    <el-dialog
      :title="`【${rowData.tableName}】输出字段信息`"
      v-model="isShow"
      :close-on-click-modal="false"
      width="800px"
      @close="closeDialog"
    >
      <div>
        <div class="header-title">输出位置</div>
        <el-row style="margin-bottom: 12px">
          <el-col :span="12">
            <span class="form-label">平台类型：</span>
            <span>{{ rowData.platTypeName }}</span>
          </el-col>
          <el-col :span="12">
            <span class="form-label">数据源名称：</span>
            <span>{{ rowData.datasourceName }}</span>
          </el-col>
          <el-col :span="12">
            <span class="form-label">用户空间：</span>
            <span>{{ rowData.userProjectName }}</span>
          </el-col>
          <el-col :span="12">
            <span class="form-label">表名/路径：</span>
            <span>{{ rowData.tableName }}</span>
          </el-col>
        </el-row>
        <div class="header-title">输出状态</div>
        <el-table
          class="table-lined"
          ref="multipleTable"
          border
          :data="fieldData"
          tooltip-effect="light"
          :max-height="tableHeight"
          style="width: 100%; margin-top: 10px"
        >
          <el-table-column
            type="index"
            label="序号"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="fieldChiName"
            show-overflow-tooltip
            label="字段中文名"
            align="left"
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="fieldEngName"
            show-overflow-tooltip
            label="字段英文名"
            align="left"
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="fieldType"
            show-overflow-tooltip
            label="字段类型"
            align="left"
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="code"
            show-overflow-tooltip
            label="数据元"
            align="left"
          ></el-table-column>
          <template #empty>
            <el-empty
              :image-size="200"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
export default {
  name: 'fieldInfo',
  props: {
    dialogVisible: Boolean,
    rowData: Object,
    fieldData: Array,
  },
  data() {
    return {
      isShow: this.dialogVisible,
    }
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 440 + 'px'
    },
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
    },
  },
  methods: {
    getImageUrl,
    closeDialog() {
      this.isShow = false
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
.el-col {
  height: 36px;
  line-height: 36px;
}
.form-label {
  display: inline-block;
  width: 120px;
  text-align: right;
  margin-right: 5px;
}
</style>
