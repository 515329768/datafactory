<template>
  <div>
    <el-dialog
      title="字段信息"
      :model-value="isShow"
      width="900px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div style="padding: 0px">
        <div style="padding-top: 10px">
          <el-table
            :data="tableData"
            ref="singleTable"
            style="width: 100%"
            class="table-lined"
            :header-cell-style="{ height: '38px', padding: '0px 0' }"
            :cell-style="{ height: '30px', padding: '3px 0' }"
            header-cell-class-name="headerRowClassName"
            border
            max-height="500"
          >
            <el-table-column
              prop="fieldNo"
              label="序号"
              align="center"
              width="60"
            ></el-table-column>
            <el-table-column
              prop="internCode"
              min-width="180"
              label="字段数据元内部标识符"
              align="center"
            ></el-table-column>
            <el-table-column
              prop="fieldName"
              min-width="120"
              label="字段英文名"
              align="center"
            ></el-table-column>
            <el-table-column
              prop="fieldChiName"
              min-width="120"
              label="字段中文名"
              align="center"
            ></el-table-column>
            <el-table-column
              prop="fieldTypeName"
              min-width="120"
              label="字段类型"
              align="center"
            ></el-table-column>
            <el-table-column
              prop="require"
              min-width="80"
              label="是否必填"
              align="center"
              width="80"
            >
              <template #default="scope">
                <div>{{ scope.row.require == 1 ? '必填' : '非必填' }}</div>
              </template>
            </el-table-column>
            <!-- <el-table-column prop="empty" label="是否空值" align="center" width="80px">
                <template #default="scope">
                  <el-checkbox
                    v-model="scope.row.empty"
                    :true-label="1"
                    :false-label="0"
                    @change="isNullChange(scope.row)"
                  ></el-checkbox>
                </template>
              </el-table-column>-->
            <el-table-column
              prop="output"
              label="是否输出"
              align="center"
              width="80px"
            >
              <template #default="scope">
                <el-checkbox
                  v-model="scope.row.output"
                  :true-label="1"
                  :false-label="0"
                  @change="isNullChange(scope.row)"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column
              prop="secondClass"
              label="输出顺序"
              align="center"
              width="160px"
            >
              <template #default="scope">
                <div style="display: flex; justify-content: space-around">
                  <el-button
                    type="text"
                    :disabled="scope.$index === 0 ? true : false"
                    class="sort-leval"
                    @click="adjustUp(scope.row, scope.$index)"
                  >
                    <i class="fa fa-long-arrow-up"></i>
                    <span>升一级</span>
                  </el-button>
                  <el-button
                    type="text"
                    :disabled="
                      scope.$index === tableData.length - 1 ? true : false
                    "
                    class="sort-leval"
                    @click="adjustDown(scope.row, scope.$index)"
                  >
                    <i class="fa fa-long-arrow-down"></i>
                    <span>降一级</span>
                  </el-button>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <el-button type="primary" @click="submitForm">保 存</el-button>
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  platformFieldListApi,
  fieldControlApi,
} from '@/api/dataProcessing/dataPlatformInfo'
export default {
  name: 'fieldDialog',
  props: {
    dialogVisible: {
      type: null
    },
    rowObj: {
      type: null
    },
    oObjGuid: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      tableData: [],
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.tableData = []
        this.getplatformFieldList()
      }
    },
  },
  computed: {},
  created() {},
  mounted() {},
  methods: {
    // 平台字段信息
    getplatformFieldList() {
      let params = {
        oObjGuid: this.oObjGuid,
        pfrGuid: this.rowObj.guid, //协议平台关系id
      }
      platformFieldListApi(params).then((res) => {
        this.tableData = res.data
          ? res.data.map((item) => {
              item['isEdit'] = 0
              return item
            })
          : []
      })
    },
    isNullChange(row) {
      row.isEdit = 1
      console.log(row)
    },
    // 升一级
    adjustUp(scope, _index) {
      console.log(scope)
      console.log(_index)
      if (_index == 0) {
        return this.$message.error('已经处于置顶，无法上移')
      }
      this.tableData[_index] = this.tableData.splice(
        _index - 1,
        1,
        this.tableData[_index]
      )[0]
      this.tableData[_index].fieldNo += 1
      this.tableData[_index].isEdit = 1
      this.tableData[_index - 1].fieldNo -= 1
      if (this.tableData[_index - 1].fieldNo < 0) {
        this.tableData[_index - 1].fieldNo = 0
      }
      this.tableData[_index - 1].isEdit = 1
    },
    // 降一级
    adjustDown(scope, _index) {
      if (_index == this.tableData.length - 1) {
        return this.$message.error('已经处于置底，无法下移')
      }
      this.tableData[_index] = this.tableData.splice(
        _index + 1,
        1,
        this.tableData[_index]
      )[0]
      this.tableData[_index].fieldNo -= 1
      if (this.tableData[_index].fieldNo < 0) {
        this.tableData[_index].fieldNo = 0
      }
      this.tableData[_index].isEdit = 1
      this.tableData[_index + 1].fieldNo += 1
      this.tableData[_index + 1].isEdit = 1
    },
    submitForm() {
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          this.saveRequired()
        })
        .catch(() => {})
    },
    saveRequired() {
      console.log(this.tableData)
      let fieldRequires = this.tableData
        .filter((item) => {
          return item.isEdit === 1
        })
        .map((item) => {
          return {
            pffrGuid: item.pffrGuid,
            required: item.empty,
            fieldNo: item.fieldNo,
            output: item.output,
          }
        })
      if (fieldRequires.length === 0) {
        return this.$message.error('未修改任何信息')
      }
      let params = {
        fieldControls: fieldRequires,
        oObjGuid: this.oObjGuid,
        pfrGuid: this.rowObj.guid, //协议平台关系id
      }
      // return;
      fieldControlApi(params).then(() => {
        this.closeDialog()
        this.$message({
          type: 'success',
          message: '保存成功!',
        })
      })
    },
    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow, 'fieldVisible')
    },
  },
}
</script>

<style lang="scss" scoped>
.column-btn {
  /*background-image: url("@/assets/image/dataProcessing/edit.png");*/
  background-image: url('@/assets/image/dataProcessing/editactive.png');
  /*&:hover {*/
  /*  background-image: url("@/assets/image/dataProcessing/editactive.png");*/
  /*}*/
}
.delete {
  /*background-image: url("@/assets/image/dataProcessing/delelte.png");*/
  background-image: url('@/assets/image/dataProcessing/delelteactive.png');
  /*&:hover {*/
  /*  background-image: url("@/assets/image/dataProcessing/delelteactive.png");*/
  /*}*/
}
.sort-leval {
  display: flex;
  justify-content: flex;
  cursor: pointer;
  align-items: center;
  i {
    font-size: 16px;
    font-weight: bold;
    margin-right: 6px;
  }
  .fa-long-arrow-up {
    color: #f47171;
  }
  .fa-long-arrow-down {
    color: #23b46d;
  }
}
.el-button--text {
  color: #606266;
}
.el-button--text:disabled {
  color: #ccc;
  .fa-long-arrow-up {
    color: #ccc;
  }
  .fa-long-arrow-down {
    color: #ccc;
  }
}
</style>
