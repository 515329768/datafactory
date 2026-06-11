<template>
  <div>
    <div class="gro-wrapper">
      <div style class="title-grop">
        <div style="display: flex">
          <span>去重规则</span>
          <el-popover placement="top" trigger="click" width="240">
            <div slot>选择去重规则的依赖字段。</div>
            <template #reference><span class="sjcl-tooltip-1"></span></template>
          </el-popover>
        </div>
        <div>
          <el-button-group>
            <el-button
              size="small"
              plain
              :icon="
                filterDedupTableData.length == 0
                  ? 'el-icon-plus'
                  : 'el-icon-edit'
              "
              title="编辑"
              @click="addRow"
            ></el-button>
            <el-button
              v-if="filterDedupTableData.length != 0"
              size="small"
              plain
              :icon="ElIconDelete"
              title="删除"
              @click="deleteRow"
            ></el-button>
          </el-button-group>
        </div>
      </div>
      <div>
        <el-table
          class="table-lined"
          border
          tooltip-effect="light"
          :data="filterDedupTableData"
          max-height="300"
          header-cell-class-name="headerRowClassName"
        >
          <el-table-column
            prop="oofNameLabel"
            label="去重字段"
            width="200"
            align="center"
          ></el-table-column>
          <el-table-column
            label="依赖字段"
            show-overflow-tooltip
            align="center"
          >
            <template #default="scope">
              <span v-for="item in scope.row.midKeys" :key="item.guid"
                >{{ item.nameLabel }}；</span
              >
            </template>
          </el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
      </div>
    </div>
    <div class="dialog">
      <el-dialog
        title="去重规则"
        v-model="dialogFormVisible"
        :close-on-click-modal="this.$store.state.dialogClose"
        class="dedupDialog"
        width="880"
      >
        <el-form
          :model="dedupForm"
          :inline="true"
          ref="dedupForm"
          class="dedupForm"
          :rules="rules"
          size="small"
          label-width="90px"
        >
          <div>
            <el-form-item
              prop="oofGuid"
              label="去重字段："
              :rules="[
                {
                  required: true,
                  message: '请选择去重字段',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="dedupForm.oofGuid"
                placeholder="请选择"
                clearable
                filterable
                style="width: 160px"
              >
                <el-option
                  v-for="item in fieldList"
                  :key="item.guid"
                  :label="`${item.chiName}(${item.dbName || item.engName})`"
                  :value="item.guid"
                ></el-option>
              </el-select>
            </el-form-item>
          </div>
          <div>
            <el-form-item
              :label="'依赖字段：'"
              prop="guid"
              :rules="[
                {
                  required: false,
                  message: '请选择依赖字段',
                  trigger: 'change',
                },
              ]"
            ></el-form-item>
            <el-row>
              <el-col :span="10">
                <!-- "engName": "TIME", "chiName": "文件产生时间", "dbName": "JL_WJCSSJ"  -->

                <el-table
                  :data="dedupData"
                  height="350"
                  header-cell-class-name="headerRowClassName"
                  @selection-change="handleSelectionChangeLeft"
                >
                  <el-table-column
                    type="selection"
                    width="55"
                  ></el-table-column>
                  <el-table-column
                    prop="id"
                    label="字段序号"
                    width="80"
                    align="center"
                  ></el-table-column>
                  <el-table-column
                    prop="dbName"
                    label="字段名称"
                    min-width="140"
                    align="center"
                  >
                    <template #default="scope">{{
                      `${scope.row.chiName}(${
                        scope.row.dbName || scope.row.engName
                      })`
                    }}</template>
                  </el-table-column>
                </el-table>
              </el-col>
              <el-col :span="3" style="text-align: center">
                <div style="margin: 130px 0 20px 0">
                  <el-button
                    type="primary"
                    :icon="ElIconDArrowRight"
                    :disabled="selectLeft.length == 0"
                    @click="leftRowMove"
                    style="width: 56px"
                  ></el-button>
                </div>
                <el-button
                  type="primary"
                  :icon="ElIconDArrowLeft"
                  :disabled="selectRight.length == 0"
                  @click="rightRowMove"
                  style="width: 56px"
                ></el-button>
              </el-col>
              <el-col :span="11">
                <el-table
                  :data="rightTableData"
                  height="350"
                  header-cell-class-name="headerRowClassName"
                  @selection-change="handleSelectionChangeRight"
                >
                  <el-table-column
                    type="selection"
                    width="55"
                  ></el-table-column>
                  <el-table-column
                    prop="id"
                    label="字段序号"
                    width="80"
                    align="center"
                  ></el-table-column>
                  <el-table-column
                    prop="nameLabel"
                    label="字段名称"
                    min-width="130"
                    align="center"
                  ></el-table-column>
                  <el-table-column label="计算顺序" width="110" align="center">
                    <template #default="scope">
                      <el-link
                        :type="scope.$index == 0 ? 'info' : 'primary'"
                        :underline="false"
                        :disabled="scope.$index == 0"
                        :icon="ElIconTop"
                        title="上移"
                        @click="upGo(scope.row, scope.$index)"
                      ></el-link>
                      <el-link
                        :type="
                          scope.$index == rightTableData.length - 1
                            ? 'info'
                            : 'primary'
                        "
                        :underline="false"
                        :disabled="scope.$index == rightTableData.length - 1"
                        style="margin: 0 10px"
                        :icon="ElIconBottom"
                        title="下移"
                        @click="downGo(scope.row, scope.$index)"
                      ></el-link>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
            </el-row>
          </div>
        </el-form>
        <template #footer><div class="dialog-footer">
          <el-button plain @click="dialogFormVisible = false">取 消</el-button>
          <el-button type="primary" @click="submitForm('dedupForm')"
            >确 定</el-button
          >
        </div></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Delete as ElIconDelete,
  DArrowRight as ElIconDArrowRight,
  DArrowLeft as ElIconDArrowLeft,
  Top as ElIconTop,
  Bottom as ElIconBottom,
} from '@element-plus/icons'
import {
  getMidInfoApi,
  getObjectFieldListApi,
  deleteMidApi,
  saveOrUpdateMidApi,
} from '@/api/dataProcessing/cleanRule'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      //去重规则表格数据
      dedupTableData: [],
      filterDedupTableData: [],
      dialogFormVisible: false,
      dedupForm: {
        oofGuid: '', //去重字段
        midKeys: [{ guid: '' }],
      },
      rules: {},
      fieldList: [],
      dedupData: [],
      rightTableData: [],
      selectLeft: [],
      selectRight: [],
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconDelete,
      ElIconDArrowRight,
      ElIconDArrowLeft,
      ElIconTop,
      ElIconBottom,
    }
  },
  name: 'dedupTable',
  props: ['mapId', 'resourceId'],
  watch: {
    dialogFormVisible(val) {
      if (val) {
        // 数据回显
        return
      }
      console.log(val)
      // 表单重置
      this.$refs.dedupForm.resetFields()
      this.dedupForm = {
        oofGuid: '', //去重字段
        midKeys: [{ guid: '' }],
      }
      console.log(this.dedupForm)
    },
  },
  created() {
    this.getMidInfo()
    // this.getObjectFieldList();
    this.addVueDirective()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getMidInfo()
      // this.getObjectFieldList();
      this.addVueDirective()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {
    console.log(this.mapId)
    console.log(this.resourceId)
  },
  methods: {
    getImageUrl,
    handleSelectionChangeLeft(rows) {
      this.selectLeft = rows
    },
    handleSelectionChangeRight(rows) {
      this.selectRight = rows
    },
    leftRowMove() {
      let arr = this.selectLeft.sort((a, b) => {
        return parseInt(a.id) - parseInt(b.id)
      })
      this.rightTableData = [...this.rightTableData, ...arr]
      this.dedupData = this.dedupData.filter(
        (x) => !this.selectLeft.some((y) => y.dbName == x.dbName)
      )
      this.selectLeft = []
    },
    rightRowMove() {
      let arr = [...this.dedupData, ...this.selectRight]
      this.dedupData = arr.sort((a, b) => {
        return parseInt(a.id) - parseInt(b.id)
      })
      this.rightTableData = this.rightTableData.filter(
        (x) => !this.selectRight.some((y) => y.dbName == x.dbName)
      )
      this.selectRight = []
    },
    // 上移
    upGo(row, index) {
      let fieldIndex = this.rightTableData.findIndex(
        (item) => item.dbName == row.dbName
      )
      this.rightTableData[fieldIndex] = this.rightTableData.splice(
        fieldIndex - 1,
        1,
        this.rightTableData[fieldIndex]
      )[0]
    },
    // 下移
    downGo(row, index) {
      let fieldIndex = this.rightTableData.findIndex(
        (item) => item.dbName == row.dbName
      )
      this.rightTableData[fieldIndex] = this.rightTableData.splice(
        fieldIndex + 1,
        1,
        this.rightTableData[fieldIndex]
      )[0]
    },
    async addVueDirective() {
      let data = await this.getObjectFieldList()
      const app = window.__vue_app__
      if (app) {
        app.directive('hover', function (el, binding) {
        console.log(data)
        let bindName
        data.map((item) => {
          if (item.guid == binding.value) {
            bindName = item.dbName
          }
        })
        el.title = bindName || ''
      })
      }
    },
    // 查询过滤规则表格数据
    getMidInfo() {
      let params = {
        oObjGuid: this.resourceId,
      }
      return new Promise((resolve, reject) => {
        getMidInfoApi(params)
          .then((res) => {
            this.dedupTableData = []
            this.filterDedupTableData = []
            if (!res.data) return
            this.dedupTableData.push(res.data)
            this.filterDedupTableData =
              this.dedupTableData.filter((item) => {
                return (
                  item.oofChiName &&
                  item.oofChiName != '' &&
                  item.midKeys &&
                  item.midKeys.length > 0
                )
              }) || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    //  查询过滤字段
    getObjectFieldList() {
      let params = {
        objGuid: this.resourceId,
      }
      return new Promise((resolve, reject) => {
        getObjectFieldListApi(params)
          .then((res) => {
            let data = res.data || []
            this.fieldList = data.concat()
            this.dedupData = data
            resolve(this.dedupData)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 表格删除按钮
    deleteRow() {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteFilterRule()
        })
        .catch(() => {})
    },
    // 发送删除请求
    deleteFilterRule() {
      console.log(this.dedupTableData[0].midGuid)
      let params = {
        oObjGuid: this.resourceId,
        midGuid: this.dedupTableData[0].midGuid
          ? this.dedupTableData[0].midGuid
          : '',
      }
      return new Promise((resolve, reject) => {
        deleteMidApi(params)
          .then(() => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.getMidInfo()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 保存去重规则按钮
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('submit!')
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveOrUpdateMid()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    saveOrUpdateMid() {
      console.log(this.dedupForm)
      let params = {
        oObjGuid: this.resourceId,
        midGuid: this.dedupForm.midGuid ? this.dedupForm.midGuid : '',
        oofGuid: this.dedupForm.oofGuid,
        midKeys: this.rightTableData.map((item) => {
          return item.guid
        }),
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateMidApi(params)
          .then(() => {
            this.getMidInfo()
            this.dialogFormVisible = false
            this.$message({
              type: 'success',
              message: '保存成功!',
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },

    // 编辑
    addRow() {
      // 数据回显
      if (this.filterDedupTableData.length == 0) {
        let flag = this.fieldList.find((item) => item.dbName == 'MD_ID')
        this.dedupForm.oofGuid = flag ? flag.guid : ''
      } else {
        this.dedupForm.oofGuid = this.dedupTableData[0].oofGuid
      }
      if (this.dedupTableData.length > 0) {
        this.dedupForm.midGuid = this.dedupTableData[0].midGuid

        // 右侧表格默认回显
        let midKeys = this.dedupTableData[0].midKeys || []
        let defaultMidKeys = this.dedupTableData[0].defaultMidKeys || []
        this.rightTableData =
          midKeys.length == 0 ? defaultMidKeys.concat() : midKeys.concat()
        this.dedupData = this.dedupData.filter(
          (x) => !this.rightTableData.some((y) => y.dbName === x.dbName)
        )
      }
      this.dialogFormVisible = true
    },
  },
}
</script>

<style lang="scss" scoped>
.dedupDialog {
  :deep(.el-dialog){
    width: 880px !important;
    .el-dialog__footer {
      padding-right: 38px;
    }
  }
}
.deput-add {
  text-align: right;
  padding-right: 12px;
  border-bottom: 1px solid #d0d3d9;
  padding-bottom: 20px;
}
.add {
  background-image: url('@/assets/image/dataProcessing/new.png');
  &:hover {
    background-image: url('@/assets/image/dataProcessing/newactive.png');
  }
}
.edit {
  background-image: url('@/assets/image/dataProcessing/edit.png');
  &:hover {
    background-image: url('@/assets/image/dataProcessing/editactive.png');
  }
}
.delete {
  background-image: url('@/assets/image/dataProcessing/delelte.png');
  &:hover {
    background-image: url('@/assets/image/dataProcessing/delelteactive.png');
  }
}
.dialog {
  width: 1330px;
}
.title-grop {
  div:nth-child(2) {
    margin-right: 8px;
  }
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
</style>
