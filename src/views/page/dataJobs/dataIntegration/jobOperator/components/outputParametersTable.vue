<template>
  <div class="outputParameters-table">
    <el-table
      ref="multipleTableOutput"
      border
      :data="outputTableData"
      size="mini"
      tooltip-effect="light"
      class="elTable"
      header-cell-class-name="header-cell"
      cell-class-name="cellClassName"
      @select="handleSelect"
      @select-all="handleSelectAll"
      height="100%"
      style="width: 100%"
    >
      <el-table-column prop="seq" label="序号" align="center" width="50">
      </el-table-column>
      <el-table-column
        type="selection"
        label-class-name="selectText"
        align="center"
        width="60px"
        :selectable="selectableFun"
      ></el-table-column>
      <el-table-column
        prop="fieldName"
        label="字段名称"
        min-width="120px"
        show-overflow-tooltip
      >
        <template #default="scope">
          <!-- 新增字段可编辑 -->
          <el-input
            v-if="scope.row.fieldOrigin == '新增' && editIndex == scope.$index"
            v-model="scope.row.fieldName"
            autofocus
            size="mini"
            placeholder=""
          ></el-input>
          <span v-else>{{ scope.row.fieldName }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldDescription"
        label="字段描述"
        min-width="120px"
        show-overflow-tooltip
      >
        <template #default="scope">
          <el-input
            v-if="editIndex == scope.$index"
            v-model="scope.row.fieldDescription"
            clearable
            size="mini"
            placeholder=""
          ></el-input>
          <span v-else>{{ scope.row.fieldDescription }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldType"
        label="类型"
        width="95px"
        show-overflow-tooltip
      >
        <template #default="scope">
          <!-- 新增字段可编辑 -->
          <el-select
            v-if="scope.row.fieldOrigin == '新增' && editIndex == scope.$index"
            v-model="scope.row.fieldType"
            size="mini"
            placeholder=""
          >
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <span v-else>{{ scope.row.fieldType }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldLength"
        label="长度"
        width="95px"
        show-overflow-tooltip
      >
        <template #default="scope">
          <el-input
            v-if="editIndex == scope.$index"
            :ref="`inputComment_${scope.$index}`"
            v-model="scope.row.fieldLength"
            oninput="value=value.replace(/^(0+)|[^\d]+/g, '')"
            size="mini"
            placeholder=""
          ></el-input>
          <span v-else>{{ scope.row.fieldLength }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldOrigin"
        label="来源"
        width="60px"
        show-overflow-tooltip
      >
      </el-table-column>
      <el-table-column label="操作" width="90px">
        <template #default="scope">
          <el-button
            v-if="editIndex == scope.$index"
            type="primary"
            size="mini"
            @click="handleConfirm(scope.row)"
            >确认</el-button
          >
          <div v-else>
            <el-button
              type="text"
              size="mini"
              :disabled="scope.row.fieldOrigin == '系统'"
              @click="handleEdit(scope.row, scope.$index)"
              >编辑</el-button
            >
            <el-button
              type="text"
              size="mini"
              :disabled="scope.row.fieldOrigin != '新增'"
              @click="deleteLine(scope.row, scope.$index)"
              >删除</el-button
            >
          </div>
        </template>
      </el-table-column>
    </el-table>
    <!-- <el-empty v-else :image-size="200" :image="getImageUrl('@/assets/image/nodata.png')"></el-empty> -->
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
export default {
  name: 'outputParametersTable',
  props: {
    data: {
      type: Array,
      default: [],
    },
  },
  data() {
    return {
      outputTableData: [],
      editIndex: -1,
      editItem: {},
      options: [
        {
          label: 'INTEGER',
          value: 'INTEGER',
        },
        {
          label: 'FLOAT',
          value: 'FLOAT',
        },
        {
          label: 'STRING',
          value: 'STRING',
        },
        {
          label: 'DATE',
          value: 'DATE',
        },
        {
          label: 'DATETIME',
          value: 'DATETIME',
        },
      ],
    }
  },
  watch: {
    data(val) {
      this.outputTableData = val || []
      this.editIndex = -1
      this.$nextTick(() => {
        this.outputTableData.forEach((item) => {
          this.$refs.multipleTableOutput.toggleRowSelection(
            item,
            item.isSelect ? true : false
          )
        })
      })
    },
  },
  methods: {
    getImageUrl,
    // 来源为系统的字段禁止取消勾选
    selectableFun(row, index) {
      return row.fieldOrigin != '系统'
    },
    // 输出参数删除
    deleteLine(row, index) {
      this.outputTableData.splice(index, 1)
    },
    // 输出参数 勾选数据行时改变 isSelect 的状态
    handleSelect(selection, row) {
      this.outputTableData.forEach((item) => {
        if (item.fieldName == row.fieldName) {
          if (row.isSelect) {
            item.isSelect = false
          } else {
            item.isSelect = true
          }
        }
      })
    },
    // 输出参数 勾选全选按钮时改变 isSelect 状态
    handleSelectAll(selection) {
      this.outputTableData.forEach((item) => {
        if (selection.length == 0) {
          item.isSelect = false
        } else {
          item.isSelect = true
        }
      })
    },
    handleEdit(row, index) {
      this.editIndex = index
      this.editItem = Object.assign({}, row)
    },
    handleConfirm(row) {
      if (row.fieldOrigin == '新增') {
        if (row.fieldName == '') {
          this.$message.warning('请输入字段名称')
          return
        }
        let arr = this.outputTableData.filter((item) => {
          if (item.fieldName == row.fieldName) {
            return item.fieldName
          }
        })
        if (arr.length > 1) {
          this.$message.warning('字段名称不能重复，请重新输入')
          return
        }
        this.editIndex = -1
        this.$emit('fieldNameChange', this.editItem.fieldName, row.fieldName)
      } else {
        this.editIndex = -1
      }
    },

    /**
     *  输出参数校验
     * 1、未编辑完成不能保存算子
     * 2、输出数据项至少选择一个
     */
    isSave() {
      let saveFlag = false
      if (this.editIndex != -1) {
        this.$message.warning('请完成输出参数的编辑！')
        saveFlag = true
      }
      if (this.outputTableData.filter((item) => item.isSelect).length == 0) {
        this.$message.warning('输出数据项至少选择一个！')
        saveFlag = true
      }
      return saveFlag
    },
  },
}
</script>

<style lang="scss" scoped>
@import '../jobOperator.scss';
.outputParameters-table {
  height: 100%;
  .table-content {
    padding: 0 50px 0 60px;
  }
}
:deep(.el-table){
  img {
    cursor: pointer;
    margin-left: 5px;
    vertical-align: middle;
  }
}
</style>
