<template>
  <div>
    <el-drawer
      ref="drawer"
      :size="760"
      :modal="false"
      :show-close="false"
      :visible.sync="drawerVisible"
      :before-close="toClose"
      @close="closeDrawer"
    >
      <div slot="title">
        <div>
          <span>字段合并</span>
          <span>{{ this.operatorID.displayName }}</span>
        </div>
        <el-icon style="cursor: pointer"><el-icon-close /></el-icon>
      </div>
      <div class="drawer_content">
        <el-form
          :model="ruleForm"
          size="mini"
          :inline-message="true"
          label-width="110px"
          ref="nodeRuleForm"
          class="nodeForm"
        >
          <el-form-item
            label="节点名称："
            prop="nodeName"
            :rules="[{ required: true, message: '请输入' }]"
          >
            <el-input
              type="text"
              v-model="ruleForm.nodeName"
              :placeholder="`必填项，默认为 “${operatorID.operatorConfigName}”`"
              style="width: 380px"
            ></el-input>
          </el-form-item>
        </el-form>
        <div class="container">
          <el-tabs v-model="activeName">
            <el-tab-pane name="mergeRule" label="合并规则">
              <div class="merge-box">
                <div class="merge-left">
                  <div class="mergeTab">
                    <span
                      :class="{ active: mergeActive == 'field' }"
                      @click="mergeActive = 'field'"
                      >数据项</span
                    >
                    <span
                      :class="{ active: mergeActive == 'symbol' }"
                      @click="mergeActive = 'symbol'"
                      >分隔符</span
                    >
                  </div>
                  <div>
                    <div
                      class="field-btn"
                      v-for="item in mergeActive == 'field'
                        ? preOperatorField
                        : symbolList"
                      :key="item.value"
                      draggable="true"
                      @dragstart="dragstartHandler($event, item)"
                    >
                      <div>{{ item.label }}</div>
                    </div>
                  </div>
                </div>
                <div class="merge-right">
                  <div>合并策略</div>
                  <div
                    class="drag-container"
                    @drop="dropHandler($event)"
                    @dragenter="dragPreventDefault"
                    @dragover="dragPreventDefault"
                  >
                    <div
                      v-for="(item, index) in mergeList"
                      :key="index"
                      draggable="true"
                      @dragstart="sortDragStart($event, item)"
                      @dragend="sortDragEnd($event, item)"
                      @dragover.prevent="sortDragOver($event, item)"
                      @dragenter="sortDragEnter($event, item)"
                    >
                      <span
                        v-if="item.type != 'input' || !item.isEdit"
                        @click.stop="sortClickHandler($event, item)"
                        @dblclick.stop="sortdblclickHandler(item, index)"
                      >
                        {{
                          item.mold == 'symbol' ? item.label : item.fieldName
                        }}
                        <el-icon><el-icon-circle-close /></el-icon>
                      </span>
                      <el-input
                        v-else
                        :ref="`input_${index}`"
                        v-model.trim="item.value"
                        @blur="sortBlurHandler(item, index)"
                        @keyup.enter.native="sortBlurHandler(item, index)"
                        oninput="value=value.replace(/(')/g, '')"
                        size="mini"
                        autofocus="true"
                        placeholder="请输入自定义字符串"
                      ></el-input>
                    </div>
                  </div>
                  <div>
                    <el-button plain size="mini" @click="handleClear"
                      >清 空</el-button
                    >
                    <el-button type="primary" size="mini" @click="handleAdd"
                      >添 加</el-button
                    >
                  </div>
                </div>
              </div>
              <el-form
                :model="mergeTableData"
                ref="mergeRuleForm"
                size="mini"
                style="height: calc(100% - 250px); padding: 15px 10px 0"
              >
                <el-table
                  ref="multipleMerge"
                  border
                  :data="mergeTableData.data"
                  height="100%"
                  size="mini"
                  tooltip-effect="light"
                  class="elTable"
                  header-cell-class-name="header-cell"
                  cell-class-name="cellClassName"
                  style="width: 100%"
                >
                  <el-table-column
                    prop="combineContent"
                    label="合并内容"
                    min-width="180px"
                    show-overflow-tooltip
                  >
                  </el-table-column>
                  <el-table-column
                    prop="outPattern"
                    label="输出方式"
                    width="120px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <el-select
                        v-model="scope.row.outPattern"
                        size="mini"
                        placeholder=""
                        @change="
                          outPatternChange($event, scope.row, scope.$index)
                        "
                      >
                        <el-option label="选择" value="选择"></el-option>
                        <el-option label="新增" value="新增"></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="outField"
                    label="输出字段"
                    min-width="120px"
                    :render-header="addRedStar"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        v-if="scope.row.outPattern == '选择'"
                        :prop="`data.${scope.$index}.outField`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.outField"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            v-for="item in preOperatorField"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                      <span v-if="scope.row.outPattern == '新增'">{{
                        scope.row.outField
                      }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center" width="90px">
                    <template slot-scope="scope">
                      <img
                        @click="handleDelete(scope.row, scope.$index)"
                        src="@/assets/image/jobCanvas/-.png"
                        alt=""
                        title="删除"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-tab-pane>
            <el-tab-pane label="输出参数" name="outputtable">
              <outputParameters-table
                ref="outputParameters"
                :data="outputTableData"
                @fieldNameChange="fieldNameChange"
              ></outputParameters-table>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button
          v-show="activeName != 'mergeRule'"
          type="primary"
          size="small"
          @click="preStep"
          >上一步</el-button
        >
        <el-button
          v-show="activeName != 'outputtable'"
          type="primary"
          size="small"
          @click="nextStep"
          >下一步</el-button
        >
        <el-button
          v-show="activeName == 'outputtable'"
          type="primary"
          size="small"
          @click="confirm"
          >保 存</el-button
        >
      </div>
    </el-drawer>
  </div>
</template>

<script>
import {
  Close as ElIconClose,
  CircleClose as ElIconCircleClose,
} from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
import { getCopyName } from '@/utils/index'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
    ElIconCircleClose,
  },
  props: ['dialogVisible', 'nodeID'],
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      operatorID: {},
      stepList: ['mergeRule', 'outputtable'],
      activeName: 'mergeRule',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },
      mergeActive: 'field',
      symbolList: [
        {
          label: '制表符(@tab)',
          value: '@tab',
        },
        {
          label: '空格(@space)',
          value: '@space',
        },
        {
          label: '单引号(@sq)',
          value: '@sq',
        },
        {
          label: '连接线(-)',
          value: '-',
        },
        {
          label: '下划线(_)',
          value: '_',
        },
        {
          label: '分号(;)',
          value: ';',
        },
        {
          label: '逗号(,)',
          value: ',',
        },
        {
          label: '冒号(:)',
          value: ':',
        },
        {
          type: 'input',
          label: '自定义字符串',
          value: '',
        },
      ],
      mergeList: [],
      dragging: null,
      mergeTableData: {
        data: [],
      },
      preOperatorField: [],
      outputTableData: [],
      configDatas: '',
    }
  },
  computed: {},
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.activeName = 'mergeRule'
          this.getOperatorBackFillFun()
            .then((val) => {
              // 保存初始化时的配置数据
              this.$nextTick(() => {
                this.configDatas = this.getConfigDatas()
              })
            })
            .catch(() => {
              // 保存初始化时的配置数据
              this.$nextTick(() => {
                this.configDatas = this.getConfigDatas()
              })
            })
          this.$nextTick(() => {
            this.$refs.multipleMerge && this.$refs.multipleMerge.doLayout()
          })
        }
      },
      immediate: true,
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == 'mergeRule') {
        this.$nextTick(() => {
          this.$refs.multipleMerge && this.$refs.multipleMerge.doLayout()
        })
      } else if (val == 'outputtable') {
        this.$nextTick(() => {
          this.$refs.outputParameters &&
            this.$refs.outputParameters.$refs.multipleTableOutput &&
            this.$refs.outputParameters.$refs.multipleTableOutput.doLayout()
        })
      }
    },
  },
  created() {},
  methods: {
    // 回显算子信息
    getOperatorBackFillFun() {
      let params = {
        preOperatorConfigId: this.operatorID.sourceId,
        operatorConfigId: this.operatorID.operatorConfigId,
        operatorType: this.operatorID.operatorType,
        isChange: this.operatorID.isChange,
        jobVersion: this.operatorID.jobVersion,
      }
      return new Promise((resolve, reject) => {
        getOperatorBackFill(this.operatorID.taskType, params)
          .then((res) => {
            let contentDisplay = (res && res.data) || []
            if (contentDisplay.length == 0) {
              resolve(res)
              return
            }
            // 回显合并规则
            let mergeRule = contentDisplay.find(
              (item) => item.id == 'fieldCombineConfig'
            )
            this.$set(
              this.mergeTableData,
              'data',
              (mergeRule && mergeRule.value) || []
            )
            // 回显输出参数
            let outputData = contentDisplay.find(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData = (outputData && outputData.value) || []
            // 获取上游字段信息
            this.preOperatorField =
              this.outputTableData.filter(
                (item) => item.fieldOrigin == '上游'
              ) || []
            // 来源协议
            Object.assign(this.src_table, {
              tableId: outputData.tableId || '',
              tableNameChn: outputData.tableNameChn || '',
              tableName: outputData.tableName || '',
            })

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 数据项、拼接符拖拽到合并区域
    dragstartHandler(event, nodeType) {
      event.dataTransfer.setData('Text', JSON.stringify(nodeType))
    },
    dropHandler(event) {
      event.preventDefault()
      let nodeTypeStr = event.dataTransfer.getData('Text')
      if (nodeTypeStr) {
        let nodeType = JSON.parse(nodeTypeStr)
        Object.assign(nodeType, { mold: this.mergeActive })
        if (nodeType.type == 'input') {
          Object.assign(nodeType, { isEdit: true })
        }
        this.mergeList.push(nodeType)
      }
    },
    dragPreventDefault(event) {
      event.preventDefault()
    },
    // 调整数据项和拼接符的排列顺序
    sortDragStart(e, item) {
      this.dragging = item
    },
    sortDragEnd(e, item) {
      this.dragging = null
    },
    // 首先把div变成可以放置的元素，即重写dragenter/dragover
    sortDragOver(e) {
      e.dataTransfer.dropEffect = 'move' //在dragenter中针对放置目标来设置!
    },
    sortDragEnter(e, item) {
      e.dataTransfer.effectAllowed = 'move' //为需要移动的元素设置dragstart事件
      if (item === this.dragging) {
        return
      }
      const newItems = [...this.mergeList]
      const src = newItems.indexOf(this.dragging)
      const dst = newItems.indexOf(item)
      newItems.splice(dst, 0, ...newItems.splice(src, 1))
      this.mergeList = newItems
    },
    // 单击合并项，可删除
    sortClickHandler(event, Item) {
      this.mergeList.forEach((item) => {
        if (item.isdelete) {
          this.$set(item, 'isdelete', false)
        }
      })
      this.$set(Item, 'isdelete', true)
      document.addEventListener('click', this.removeListener)
    },
    // 清除可删除状态
    removeListener() {
      this.mergeList.forEach((item) => {
        if (item.isdelete) {
          this.$set(item, 'isdelete', false)
        }
      })
      document.removeEventListener('click', this.removeListener)
    },
    // 双击自定义合并项进行编辑
    sortdblclickHandler(item, index) {
      if (item.type == 'input') {
        this.$set(item, 'isEdit', true)
        this.$nextTick(() => {
          this.$refs[`input_${index}`][0].focus()
          this.$refs[`input_${index}`][0].select()
        })
      }
    },
    // 删除合并项
    sortDeleteHandler(index) {
      this.mergeList.splice(index, 1)
    },
    // 自定义字符串失焦事件
    sortBlurHandler(item, index) {
      if (item.value != '') {
        this.$set(item, 'isEdit', false)
        this.$set(item, 'label', item.value)
      }
    },

    // 添加
    handleAdd() {
      if (this.mergeList.length == 0) return
      let str = ''
      this.mergeList.forEach((item, index) => {
        if (item.value == '') return
        // 每一项之间用空格拼接
        if (item.mold == 'field') {
          // 字段要加上单引号
          str += "'" + item.value + "'" + ' '
        } else {
          str += item.value + ' '
        }
      })
      this.mergeTableData.data.push({
        combineContent: str,
        outPattern: '选择',
        outField: '',
      })
      this.mergeList = []
    },
    // 清空
    handleClear() {
      this.mergeList = []
    },

    // 输出方式change
    outPatternChange(val, row, index) {
      if (val == '新增') {
        // 新增字段命名为时间戳
        let fieldName = 'concat_' + new Date().getTime()
        this.$set(row, 'outField', fieldName)
        // 新增字段添加到输出参数列表中
        let maxSeq =
          this.outputTableData.length == 0
            ? 0
            : this.outputTableData[this.outputTableData.length - 1].seq
        this.outputTableData.push({
          seq: maxSeq + 1,
          fieldName: fieldName,
          fieldDescription: '',
          fieldType: 'STRING',
          fieldLength: 200,
          fieldOrigin: '新增',
          isSelect: true,
        })
      } else {
        // 从新增切换到选择时，原来的新增的字段要从输出参数中删除
        if (!!row.outField) {
          this.outputTableData = this.outputTableData.filter(
            (item) => item.fieldName != row.outField
          )
        }
        this.$set(row, 'outField', '')
      }
    },
    handleDelete(row, index) {
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.mergeTableData.data.splice(index, 1)
          // 删除的是新增字段时，输出参数中同步删除
          if (row.outPattern == '新增') {
            this.outputTableData = this.outputTableData.filter(
              (item) => item.fieldName != row.outField
            )
          }
        })
        .catch(() => {})
    },

    // 输出参数中新增字段名称的修改与合并内容输出字段名称同步
    fieldNameChange(oldName, newName) {
      this.mergeTableData.data.forEach((item) => {
        if (item.outField == oldName) {
          this.$set(item, 'outField', newName)
        }
      })
    },

    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
    },

    // 下一步
    nextStep() {
      let curIndex = this.stepList.findIndex((item) => item == this.activeName)
      this.activeName = this.stepList[curIndex * 1 + 1]
    },
    // 上一步
    preStep() {
      let curIndex = this.stepList.findIndex((item) => item == this.activeName)
      this.activeName = this.stepList[curIndex * 1 - 1]
    },

    confirm() {
      // 节点名称必填校验
      let flag = true
      this.$refs.nodeRuleForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return

      // 合并规则校验
      if (this.mergeTableData.data.length == 0) {
        this.activeName = 'mergeRule'
        this.$message.warning('请添加合并规则！')
        return
      }
      let mergeFlag = true
      this.$refs.mergeRuleForm.validate((valid) => {
        if (valid) {
          mergeFlag = true
        } else {
          mergeFlag = false
          this.activeName = 'mergeRule'
          return false
        }
      })
      if (!mergeFlag) return

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      // 合并规则、输出参数
      let contentDisplay = [
        {
          id: 'fieldCombineConfig',
          label: '合并规则',
          value: this.mergeTableData.data,
        },
        {
          id: 'outputtable',
          label: '输出参数',
          value: this.outputTableData,
          tableId: this.src_table.tableId,
          tableNameChn: this.src_table.tableNameChn,
          tableName: this.src_table.tableName,
        },
      ]
      console.log('contentDisplay', contentDisplay)

      let params = {
        userName: this.getUserName(),
        tableId: this.src_table.tableId,
        tableNameChn: this.src_table.tableNameChn,
        tableName: this.src_table.tableName,
        taskId: this.operatorID.taskId, // 任务id
        operatorConfigId: this.operatorID.operatorConfigId, // 节点id
        operatorTemplateId: this.operatorID.operatorTemplateId, // 算子id
        contentDisplay: JSON.stringify(contentDisplay), // 配置内容
      }
      return new Promise((resolve, reject) => {
        saveOperatorConfig(this.operatorID.taskType, params)
          .then((res) => {
            let node = Object.assign(
              { label: this.ruleForm.nodeName },
              this.operatorID
            )
            this.$emit('configOk', node)
            this.closeDrawer()

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },

    // 获取弹框中的配置数据
    getConfigDatas() {
      let datas = [
        {
          id: 'fieldCombineConfig',
          value: this.mergeTableData.data,
        },
        {
          id: 'outputtable',
          value: this.outputTableData,
        },
      ]
      return JSON.stringify(datas)
    },

    // 关闭弹框前校验是否有未保存的内容
    toClose() {
      let datasNow = this.getConfigDatas()
      if (this.configDatas != datasNow) {
        this.$confirm(
          '检测到未保存的内容，是否在关闭弹窗前保存修改？',
          '提示',
          {
            distinguishCancelAndClose: true,
            confirmButtonText: '保存',
            cancelButtonText: '放弃修改',
            type: 'warning',
          }
        )
          .then(() => {
            this.confirm()
          })
          .catch((action) => {
            if (action === 'cancel') {
              this.closeDrawer()
            }
          })
      } else {
        this.closeDrawer()
      }
    },

    closeDrawer() {
      Object.assign(this.$data, this.$options.data.call(this))
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.merge-box {
  display: flex;
  height: 250px;
  border: 1px dashed #cccccc;
  .merge-left {
    flex-shrink: 0;
    width: 280px;
    padding: 0 15px;
    border-right: 1px dashed #cccccc;
    & > :nth-of-type(2) {
      height: calc(100% - 42px);
      margin-top: 10px;
      overflow: auto;
    }
  }
  .merge-right {
    flex-grow: 1;
    padding: 0 15px;
    & > div:nth-of-type(1) {
      height: 32px;
      line-height: 32px;
      text-align: center;
      color: #aaaaaa;
      font-size: 14px;
      border-bottom: 1px solid #cccccc;
    }
    & > div:nth-of-type(2) {
      height: 160px;
      padding: 10px;
      margin: 10px 0;
      text-align: left;
      background-color: #d4d9e2;
      overflow-y: auto;
    }
    & > div:nth-of-type(3) {
      text-align: center;
    }
  }
}
.mergeTab {
  height: 32px;
  line-height: 32px;
  border-bottom: 1px solid #cccccc;
  text-align: center;
  span {
    display: inline-block;
    width: 80px;
    height: 33px;
    color: #aaaaaa;
    font-size: 14px;
    cursor: pointer;
  }
  .active {
    color: #00c2de;
    border-bottom: 2px solid #00c2de;
  }
}
.field-btn {
  height: 32px;
  padding: 4px;
  border: 1px solid #bbc1d2;
  margin: 0 5px 5px 0;
  border-radius: 4px;
  background-color: #ffffff;
  cursor: pointer;
  div {
    width: 100%;
    height: 22px;
    line-height: 22px;
    padding: 0 6px;
    background-color: #00c2de;
    color: #ffffff;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
.drag-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;
  align-content: flex-start;
  position: relative;
  & > div {
    margin: 0 8px 8px 0;
    transition: all linear 0.3s;
  }
  span {
    display: inline-block;
    height: 26px;
    line-height: 26px;
    padding: 0px 8px;
    background-color: #8c97b2;
    color: #ffffff;
    border-radius: 2px;
    cursor: pointer;
    position: relative;
  }
  i {
    position: absolute;
    top: -5px;
    right: -5px;
    font-size: 14px;
    font-weight: bold;
    color: #ffffff;
    cursor: pointer;
  }
}
.el-table {
  .cell {
    img {
      vertical-align: middle;
      cursor: pointer;
      & + img {
        margin-left: 10px;
      }
    }
  }
}
.el-table.elTable.el-table--mini .cell {
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
  }
}
</style>

<style>
/* 表单中info换行 */
.el-popover.el-popper.el-popover--plain {
  white-space: pre-wrap;
}
</style>
