<template>
  <div>
    <div class="gro-wrapper">
      <div style class="title-grop">
        <div style="display: flex">
          <span>格转规则</span>
          <el-popover placement="top" trigger="click" width="240">
            <div slot>对该字段进行归一化,保证某类字段的统一格式。</div>
            <template #reference><span class="sjcl-tooltip-1"></span></template>
          </el-popover>
        </div>
        <div>
          <el-button-group>
            <el-button
              size="small"
              plain
              :icon="ElIconPlus"
              title="新增"
              @click="addRow"
            ></el-button>
            <el-button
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
          tooltip-effect="light"
          border
          :data="gridTableData"
          max-height="300"
          @selection-change="handleSelectionChange"
          :span-method="objectSpanMethod"
          :row-class-name="rowClassName"
          @cell-mouse-enter="handleMouseEnter"
          @cell-mouse-leave="handleMouseLeave"
        >
          <el-table-column
            type="selection"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="unifyName"
            label="格转类型"
          ></el-table-column>
          <el-table-column
            min-width="150"
            show-overflow-tooltip
            prop="oofNameLabel"
            label="格转字段"
          ></el-table-column>
          <el-table-column
            min-width="180"
            show-overflow-tooltip
            prop="dependFields"
            label="格转依赖字段"
          >
            <template #default="scope">{{
              scope.row.dependFields[0]
                ? scope.row.dependFields[0].fieldNameLabel
                : ''
            }}</template>
          </el-table-column>

          <el-table-column
            show-overflow-tooltip
            min-width="250"
            prop="illegalSignStr"
            label="非法置空标识"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="repOrigVal"
            label="替换原值"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="repTargetVal"
            label="替换目标值"
          ></el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
      </div>
    </div>

    <el-dialog
      class="gridform"
      title="格转规则"
      v-model="dialogFormVisible"
      width="520px"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-form :model="gridForm" :rules="rules" size="small" ref="gridForm">
        <el-form-item label="格转类型：" prop="unifyType">
          <el-select
            v-model="gridForm.unifyType"
            placeholder="请选择"
            filterable
            clearable
            style="width: 260px"
          >
            <el-option
              v-for="item in gridData"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="格转字段：" prop="oofGuid">
          <el-select
            v-model="gridForm.oofGuid"
            placeholder="请选择"
            filterable
            clearable
            multiple
            style="width: 260px"
          >
            <el-option
              v-for="item in fieldList"
              :key="item.guid"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
        <div v-show="gridTypeNeed.needDependField !== 2">
          <el-form-item
            label="依赖字段："
            prop="dependFields"
            :rules="[
              {
                required: gridTypeNeed.needDependField === 1 ? true : false,
                message: '请选择依赖字段',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="gridForm.dependFields"
              placeholder="请选择"
              filterable
              clearable
              style="width: 260px"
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

        <!-- 0表示非法原样输出，1表示非法置空 -->
        <el-form-item
          label="非法置空标识："
          prop="illegalSignId"
          v-if="gridTypeNeed.needIllegalSign !== 2"
          :rules="[
            {
              type: 'number',
              required: gridTypeNeed.needIllegalSign === 1 ? true : false,
              message: '请选择非法置空标识',
              tigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="gridForm.illegalSignId"
            placeholder="请选择"
            clearable
            style="width: 260px"
          >
            <el-option label="非法原样输出" :value="0"></el-option>
            <el-option label="非法置空" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="替换原值："
          prop="repOrigVal"
          v-if="gridTypeNeed.needRepOrigVal !== 2"
          :rules="[
            {
              required: gridTypeNeed.needRepOrigVal === 1 ? true : false,
              message: '请输入替换原值',
              tigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="gridForm.repOrigVal"
            clearable
            style="width: 260px"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="替换目标值："
          prop="repTargetVal"
          v-if="gridTypeNeed.needRepTargetVal !== 2"
          :rules="[
            {
              required: gridTypeNeed.needRepTargetVal === 1 ? true : false,
              message: '请输入替换目标值',
              tigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="gridForm.repTargetVal"
            clearable
            style="width: 260px"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('gridForm')"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Plus as ElIconPlus, Delete as ElIconDelete } from '@element-plus/icons'
import {
  getUnifyRuleListApi,
  getUnifyTypeApi,
  saveOrUpdateUnifyApi,
  deleteUnifyRuleApi,
  getObjectFieldListApi,
} from '@/api/dataProcessing/cleanRule'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      //格转规则表格数据
      gridTableData: [],
      dialogFormVisible: false,
      gridForm: {
        unifyType: '', //格转类型Id
        oofGuid: [], //格转字段Id
        dependFields: '', //依赖字段Id
        illegalSignId: 0, //非法置空标识Id
        repOrigVal: '', //替换原值
        repTargetVal: '', //替换目标值
      },
      rules: {
        unifyType: [
          {
            type: 'number',
            required: true,
            message: '请选择格转类型',
            tigger: 'change',
          },
        ],
        oofGuid: [
          {
            type: 'array',
            required: true,
            message: '请选择格转字段',
            tigger: 'change',
          },
        ],
      },
      gridData: [],
      //  0:非必填 1:必填 2:不涉及
      gridTypeNeed: {
        // 不同规则类型展示不同字段信息
        needDependField: 2, //是否需要依赖字段
        needIllegalSign: 2, //是否需要非法置空标识
        needRepOrigVal: 2, //是否需要替换原值
        needRepTargetVal: 2, //是否需要替换目标值
      },
      selection: [],
      spanArr: [],
      position: 0,
      cellIndex: -1,
      fieldList: [],
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconPlus,
      ElIconDelete,
    }
  },
  name: 'gridTable',
  props: ['mapId', 'resourceId'],
  watch: {
    dialogFormVisible(val) {
      if (val) {
        // 重置关联显示
        this.resetAssocia()
        return
      }
      // 表单重置
      this.$refs.gridForm.resetFields()
    },
    unifyType(val) {
      // 根据规则类型选择显示内容
      this.gridForm.oofGuid = [] //格转字段Id
      this.gridForm.dependFields = '' //依赖字段Id
      this.gridForm.illegalSignId = 0 //非法置空标识Id
      this.gridForm.repOrigVal = '' //替换原值
      this.gridForm.repTargetVal = '' //替换目标值
      this.gridData.forEach((item) => {
        if (val == item.id) {
          this.gridTypeNeed.needDependField = item.needDependField
          this.gridTypeNeed.needIllegalSign = item.needIllegalSign
          this.gridTypeNeed.needRepOrigVal = item.needRepOrigVal
          this.gridTypeNeed.needRepTargetVal = item.needRepTargetVal
        }
      })
      console.log(this.gridTypeNeed)
    },
  },
  computed: {
    unifyType() {
      return this.gridForm.unifyType
    },
  },
  created() {
    // 格转列表
    this.getUnifyRuleList()
    //格转类型
    this.getUnifyType()
    // 字段列表
    this.getObjectFieldList()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 格转列表
      this.getUnifyRuleList()
      //格转类型
      this.getUnifyType()
      // 字段列表
      this.getObjectFieldList()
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
    // 查询格转规则表格数据
    getUnifyRuleList() {
      let params = {
        oObjGuid: this.resourceId,
      }
      return new Promise((resolve, reject) => {
        getUnifyRuleListApi(params)
          .then((res) => {
            this.gridTableData = res.data ? res.data : []
            this.rowspan()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 查询格转类型
    getUnifyType() {
      getUnifyTypeApi({})
        .then((res) => {
          this.gridData = res.data || []
        })
        .catch((err) => {})
    },
    // 获取字段列表 fieldList
    getObjectFieldList() {
      let params = {
        objGuid: this.resourceId,
      }
      return new Promise((resolve, reject) => {
        getObjectFieldListApi(params)
          .then((res) => {
            this.fieldList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 重置关联显示
    resetAssocia() {
      Object.keys(this.gridTypeNeed).map((item) => {
        console.log(item)
        this.gridTypeNeed[item] = 2
      })
      console.log(this.gridTypeNeed)
    },
    // 保存表单验证
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('submit!')
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveOrUpdateUnify()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 保存格转规则请求
    saveOrUpdateUnify() {
      let params = {
        oObjGuid: this.resourceId,
        urGuid: '',
        unifyType: this.gridForm.unifyType, //格转类型Id
        oofGuides: this.gridForm.oofGuid.join(','), //格转字段Id
        dependFields: this.gridForm.dependFields
          ? [this.gridForm.dependFields]
          : [], //依赖字段Id
        illegalSignId: this.gridForm.illegalSignId, //非法置空标识Id
        repOrigVal: this.gridForm.repOrigVal, //替换原值
        repTargetVal: this.gridForm.repTargetVal, //替换目标值
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateUnifyApi(params)
          .then(() => {
            this.getUnifyRuleList()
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
    // 合并单元格
    // 处理合并单元格鼠标hover样式问题
    rowspan() {
      this.spanArr = []
      this.cellIndex = -1
      this.position = 0
      let order = 0
      this.gridTableData.forEach((item, index) => {
        if (index == 0) {
          this.spanArr.push(1)
          this.position = 0

          item.order = 0
        } else {
          if (
            this.gridTableData[index].unifyName ===
            this.gridTableData[index - 1].unifyName
          ) {
            this.spanArr[this.position] += 1
            this.spanArr.push(0)

            this.gridTableData[index].order =
              this.gridTableData[index - 1].order
          } else {
            this.spanArr.push(1)
            this.position = index

            this.gridTableData[index].order = order + 1
            order++
          }
        }
      })
      console.log(this.gridTableData)
    },
    // 鼠标进入单元格
    handleMouseEnter(row, column, cell, event) {
      this.cellIndex = row.order
    },
    // 给相应的rowIndex添加类名
    rowClassName({ row, rowIndex }) {
      // console.log(row);
      // console.log(rowIndex);
      if (this.cellIndex === row.order) {
        return 'hover-row'
      }
    },
    // 鼠标离开
    handleMouseLeave({ row, column, cell, event }) {
      this.cellIndex = -1
    },
    // 合并单元格
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      //   console.log(row);
      //   console.log(column);
      //   console.log(rowIndex);
      //   console.log(columnIndex);
      if (columnIndex === 1) {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col,
        }
      }
    },
    // 格转规则选中事件
    handleSelectionChange(val) {
      this.selection = val
      console.log(this.selection)
    },
    // 表格删除按钮
    deleteRow() {
      if (this.selection.length == 0) {
        return this.$message.error('请选择')
      }
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteGridRule()
        })
        .catch(() => {})
    },
    // 发送删除请求
    deleteGridRule() {
      let urGuid = this.selection.map((item) => {
        return item.urGuid
      })
      let params = {
        // oObjGuid
        oObjGuid: this.resourceId,
        urGuid: urGuid,
      }
      return new Promise((resolve, reject) => {
        deleteUnifyRuleApi(params)
          .then(() => {
            this.getUnifyRuleList()
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    addRow() {
      this.dialogFormVisible = true
    },
  },
}
</script>

<style lang="scss" scoped>
:deep(.el-form-item__label){
  min-width: 120px;
  text-align: right;
}
.gridform :deep(.el-form-item__error){
  left: 125px !important;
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
