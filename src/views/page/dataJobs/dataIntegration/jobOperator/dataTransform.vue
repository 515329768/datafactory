<template>
  <div>
    <el-drawer
      ref="drawer"
      :size="760"
      :modal="false"
      :show-close="false"
      v-model="drawerVisible"
      :before-close="toClose"
      @close="closeDrawer"
    >
      <template #title><div>
        <div>
          <span>数据转换</span>
          <span>{{ this.operatorID.displayName }}</span>
        </div>
        <el-icon style="cursor: pointer"><el-icon-close /></el-icon>
      </div></template>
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
              :placeholder="`必填项，默认节点类型 “${operatorID.operatorConfigName}”`"
              style="width: 380px"
            ></el-input>
          </el-form-item>
        </el-form>
        <div class="container">
          <el-tabs v-model="activeName">
            <el-tab-pane label="转换规则" name="0">
              <el-form
                :model="transformRuleData"
                ref="transformRule"
                size="mini"
                style="height: 100%"
              >
                <el-table
                  key="0"
                  ref="multipleTable"
                  :data="transformRuleData.data"
                  size="mini"
                  border
                  class="elTable"
                  header-cell-class-name="header-cell"
                  cell-class-name="cellClassName"
                  height="100%"
                  style="width: 100%"
                >
                  <el-table-column
                    label="选择字段"
                    prop="transformField"
                    min-width="140px"
                    :render-header="addRedStar"
                  >
                    <template #default="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.transformField`"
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
                          v-model="scope.row.transformField"
                          size="mini"
                          placeholder=""
                          style="width: 250px"
                        >
                          <el-option
                            v-for="item in preOperatorField"
                            :key="item.label"
                            :label="item.label"
                            :value="item.label"
                            :disabled="isDisabled(item)"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="转换方式"
                    prop="transformType"
                    min-width="120px"
                    :render-header="addRedStar"
                  >
                    <template #default="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.transformType`"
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
                          v-model="scope.row.transformType"
                          @change="transformTypeChange($event, scope.row)"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            label="引用原始数据字典"
                            value="0"
                          ></el-option>
                          <el-option
                            label="设置自定义适配信息"
                            value="1"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="适配信息"
                    align="center"
                    width="100px"
                  >
                    <template #default="scope">
                      <el-icon class="icon-op"><el-icon-document /></el-icon>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center" width="100px">
                    <template #default="scope">
                      <img
                        v-if="transformRuleData.data.length != 1"
                        @click="removeTransform(scope.$index)"
                        src="@/assets/image/jobCanvas/-.png"
                        alt=""
                        title="删除"
                      />
                      <img
                        v-if="scope.$index == transformRuleData.data.length - 1"
                        @click="addTransform(scope.$index)"
                        src="@/assets/image/jobCanvas/+.png"
                        alt=""
                        title="添加"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-tab-pane>

            <el-tab-pane label="输出参数" name="1">
              <outputParameters-table
                ref="outputParameters"
                :data="outputTableData"
              ></outputParameters-table>
            </el-tab-pane>
          </el-tabs>
        </div>
        <!-- 适配信息 -->
        <el-dialog
          :title="adapteTitle"
          v-model="adapteVisible"
          width="720px"
          :append-to-body="true"
          :close-on-click-modal="false"
        >
          <div>
            <el-form
              ref="adapteForm"
              :model="adapteFormData"
              size="small"
              label-width="180px"
            >
              <div v-if="adapteFormData.transformType == 0">
                <el-form-item
                  label="选择原始数据字典："
                  prop="dictionaryId"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                >
                  <el-select
                    v-model="adapteFormData.dictionaryId"
                    @change="dictionaryChange"
                    filterable
                    size="small"
                    placeholder=""
                    style="width: 260px"
                  >
                    <el-option
                      v-for="(item, index) in dictionaryList"
                      :key="index"
                      :label="item.label"
                      :value="item.id"
                    >
                    </el-option>
                  </el-select>
                  <el-button
                    plain
                    @click="openDictionary"
                    :disabled="adapteFormData.dictionaryId == ''"
                    style="margin-left: 10px"
                    >查看字典</el-button
                  >
                </el-form-item>
                <el-form-item
                  label="原始数据对应列："
                  prop="srcColumnEngName"
                  :rules="[
                    { required: true, message: '请输入', trigger: 'change' },
                  ]"
                >
                  <el-select
                    v-model="adapteFormData.srcColumnEngName"
                    @change="dictionaryChange"
                    filterable
                    size="small"
                    placeholder=""
                    style="width: 260px"
                  >
                    <el-option
                      v-for="(item, index) in columnList"
                      :key="index"
                      :label="item.columnChiName"
                      :value="item.columnEngName"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item
                  label="目标数据对应列："
                  prop="targetColumnEngName"
                  :rules="[
                    { required: true, message: '请输入', trigger: 'change' },
                  ]"
                >
                  <el-select
                    v-model="adapteFormData.targetColumnEngName"
                    @change="dictionaryChange"
                    filterable
                    size="small"
                    placeholder=""
                    style="width: 260px"
                  >
                    <el-option
                      v-for="(item, index) in columnList"
                      :key="index"
                      :label="item.columnChiName"
                      :value="item.columnEngName"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </div>
              <el-form-item label="未适配数据：">
                <el-radio-group
                  v-model="adapteFormData.notAdaptedHandle.handleType"
                >
                  <el-radio label="0">清空</el-radio>
                  <el-radio label="1">原样输出</el-radio>
                  <el-radio label="2"
                    >转换成指定值
                    <el-input
                      v-model="adapteFormData.notAdaptedHandle.assignedValue"
                      :disabled="
                        adapteFormData.notAdaptedHandle.handleType != 2
                      "
                      placeholder=""
                      style="width: 100px; margin-left: 5px"
                    ></el-input>
                  </el-radio>
                </el-radio-group>
              </el-form-item>
            </el-form>
            <div
              style="padding: 0 80px"
              v-if="adapteFormData.transformType == 0"
            >
              <el-table
                ref="adapteMultipleTable"
                :data="adapteTable"
                :height="dialogHeight - 200"
                @sort-change="sortChange"
                border
                size="mini"
                tooltip-effect="light"
                class="table-lined"
                style="width: 100%"
              >
                <el-table-column
                  :prop="adapteFormData.srcColumnEngName"
                  sortable="custom"
                  label="原值"
                  show-overflow-tooltip
                  align="center"
                ></el-table-column>
                <el-table-column
                  :prop="adapteFormData.targetColumnEngName"
                  sortable="custom"
                  label="转换后的值"
                  show-overflow-tooltip
                  align="center"
                ></el-table-column>
              </el-table>
              <el-pagination
                @size-change="adapteHandleSizeChange"
                @current-change="adapteHandleCurrentChange"
                style="text-align: right; margin-top: 10px"
                :current-page="adaptePage.currentpage"
                :page-size="adaptePage.pagesize"
                :page-sizes="adaptePage.sizes"
                :total="adaptePage.total"
                layout="total, sizes, prev, pager, next, jumper"
              >
              </el-pagination>
            </div>
            <div v-if="adapteFormData.transformType == 1" style="padding: 0">
              <div class="search-bar">
                <simple-search
                  ref="simpleSearch"
                  placehodlerContent="请输入关键词搜索"
                  @search="searchHandle"
                ></simple-search>
                <div>
                  <el-button plain @click="addUserDefined" style="width: 60px"
                    >新增</el-button
                  >
                  <el-button plain @click="handleClear" style="width: 60px"
                    >清空</el-button
                  >
                  <el-button plain @click="handleImportDialog"
                    >从文本导入</el-button
                  >
                  <el-button plain @click="exportDictionary"
                    >导出到文件</el-button
                  >
                </div>
              </div>
              <el-table
                :data="userTableData"
                :height="dialogHeight - 180"
                border
                size="mini"
                class="table-lined"
              >
                <el-table-column
                  prop="src"
                  sortable
                  label="原值"
                  align="center"
                >
                  <template #default="scope">
                    <el-input
                      v-model="scope.row.src"
                      clearable
                      size="mini"
                      placeholder="请输入"
                    ></el-input>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="dst"
                  sortable
                  label="转换后的值"
                  align="center"
                >
                  <template #default="scope">
                    <el-input
                      v-model="scope.row.dst"
                      clearable
                      size="mini"
                      placeholder="请输入"
                    ></el-input>
                  </template>
                </el-table-column>
                <el-table-column label="操作" align="center" width="120px">
                  <template #default="scope">
                    <el-icon class="icon-op"><el-icon-delete /></el-icon>
                  </template>
                </el-table-column>
              </el-table>
              <el-pagination
                @size-change="userDefinedHandleSizeChange"
                @current-change="userDefinedHandleCurrentChange"
                style="text-align: right; margin-top: 10px"
                :current-page="adaptePage.currentpage"
                :page-size="adaptePage.pagesize"
                :page-sizes="adaptePage.sizes"
                :total="adaptePage.total"
                layout="total, sizes, prev, pager, next, jumper"
              >
              </el-pagination>
            </div>
          </div>
          <template #footer><span class="dialog-footer">
            <el-button @click="adapteVisible = false">取 消</el-button>
            <el-button type="primary" @click="submitAdapte">提 交</el-button>
          </span></template>
        </el-dialog>
        <!-- 查看字典 -->
        <el-dialog
          :title="dictionaryTitle"
          v-model="dictionaryVisible"
          width="660px"
          :append-to-body="true"
          :close-on-click-modal="false"
        >
          <div>
            <el-table
              :data="allAdapteTable"
              :height="dialogHeight"
              border
              size="mini"
              tooltip-effect="light"
              class="table-lined"
              style="width: 100%"
            >
              <el-table-column
                prop="codeValValue"
                label="原始代码"
                show-overflow-tooltip
                align="center"
              ></el-table-column>
              <el-table-column
                prop="codeValText"
                label="原始代码名称"
                show-overflow-tooltip
                align="center"
              ></el-table-column>
              <el-table-column
                prop="standardCodeValValue"
                label="标准代码"
                show-overflow-tooltip
                align="center"
              ></el-table-column>
              <el-table-column
                prop="standardCodeValText"
                label="标准代码名称"
                show-overflow-tooltip
                align="center"
              ></el-table-column>
            </el-table>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              style="text-align: right; margin-top: 10px"
              :current-page="page.currentpage"
              :page-size="page.pagesize"
              :page-sizes="page.sizes"
              :total="page.total"
              layout="total, sizes, prev, pager, next, jumper"
            >
            </el-pagination>
          </div>
        </el-dialog>
        <!-- 文件导入 -->
        <el-dialog
          title="导入"
          v-model="importDialogVisible"
          :append-to-body="true"
          :close-on-click-modal="false"
          width="500px"
        >
          <div>
            <div style="margin: 10px 0">选择整理好的适配信息文件（txt）</div>
            <el-input
              v-model="fileName"
              size="small"
              :readonly="true"
              placeholder="自定义适配文件地址"
              style="width: 280px; margin-right: 5px"
            ></el-input>
            <simple-button
              buttonValue="打开"
              buttonType="importBut"
              :uploadUrl="uploadAction"
              @getFileName="getFileName"
              @fileUploadSuccess="fileUploadSuccess"
              @fileUploadFailed="fileUploadFailed"
            ></simple-button>
            <el-button
              size="small"
              plain
              @click="downloadDictionaryMouldFile"
              style="margin-left: 10px"
              >下载模板</el-button
            >
          </div>
          <template #footer><div class="dialog-footer">
            <el-button class="footer-btn" @click="importDialogVisible = false"
              >取 消</el-button
            >
            <el-button
              class="footer-btn-submit"
              type="primary"
              @click="uploadFile"
              >确 定</el-button
            >
          </div></template>
        </el-dialog>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button
          v-show="activeName == '1'"
          type="primary"
          size="small"
          @click="activeName = '0'"
          >上一步</el-button
        >
        <el-button
          v-show="activeName == '0'"
          type="primary"
          size="small"
          @click="activeName = '1'"
          >下一步</el-button
        >
        <el-button
          v-show="activeName == '1'"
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
  Document as ElIconDocument,
  Delete as ElIconDelete,
} from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
  getDictionaryList,
  getPageDataByDictionaryCondition,
  exportDictionary,
  downloadDictionaryMouldFile,
  // importDictionaryTxt,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import uuidv1 from 'uuid/v1'
export default {
  components: {
    outputParametersTable,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconClose,
    ElIconDocument,
    ElIconDelete,
  },
  props: {
    dialogVisible: {
      type: null
    },
    nodeID: {
      type: null
    }
  },
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      activeName: '0',
      tabList: [],
      operatorID: {},
      configDatas: '',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },

      // 转换规则表格数据
      transformRuleData: {
        data: [
          {
            transformField: '',
            transformType: '',
            dictionaryId: '',
            srcColumnEngName: '',
            targetColumnEngName: '',
            notAdaptedHandle: {
              handleType: '0',
              assignedValue: '',
            },
            userDefined: [],
          },
        ],
      },
      // 输出参数表格数据
      outputTableData: [],
      // 本算子字段信息
      operatorField: [],
      // 上游字段信息
      preOperatorField: [],

      adapteTitle: '数据转换',
      adapteVisible: false,
      adapteIndex: 0,
      adapteFormData: {
        transformType: '',
        dictionaryId: '',
        srcColumnEngName: '',
        targetColumnEngName: '',
        notAdaptedHandle: {
          handleType: '0',
          assignedValue: '',
        },
        userDefined: [],
      },
      userTableList: [],
      userTableListFilter: [],
      userTableData: [],
      dictionaryList: [],
      columnList: [
        // 原始/目标数据对应列
        {
          columnChiName: '原始代码名称',
          columnEngName: 'codeValText',
        },
        {
          columnChiName: '原始代码',
          columnEngName: 'codeValValue',
        },
        {
          columnChiName: '标准代码名称',
          columnEngName: 'standardCodeValText',
        },
        {
          columnChiName: '标准代码',
          columnEngName: 'standardCodeValValue',
        },
      ],
      adapteTable: [],
      dictionaryVisible: false,
      dictionaryTitle: '',
      allAdapteTable: [],
      currentInputVal: '',
      sortOrder: '',
      sortName: '',
      importDialogVisible: false,
      uploadAction: BaseUrl.importDictionaryTxt,
      fileName: '',
      fileList: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      adaptePage: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
    }
  },
  computed: {
    dialogHeight: function () {
      return window.innerHeight - 320
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.activeName = '0'
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.getDictionaryList()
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
        }
      },
      immediate: true,
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == '0') {
        this.$nextTick(() => {
          this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
        })
      } else if (val == '1') {
        this.$nextTick(() => {
          this.$refs.outputParameters &&
            this.$refs.outputParameters.$refs.multipleTableOutput &&
            this.$refs.outputParameters.$refs.multipleTableOutput.doLayout()
        })
      }
    },
  },
  mounted() {
    // message-box内click事件
    window.cancleAlertBtn = this.cancleAlertBtn
    window.updateAlertBtn = this.updateAlertBtn
    window.overwriteAlertBtn = this.overwriteAlertBtn
  },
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
            // 回显输出参数、来源协议
            let outputData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData = outputData[0].value || []
            // 获取上游字段信息
            this.preOperatorField =
              this.outputTableData.filter(
                (item) => item.fieldOrigin == '上游'
              ) || []
            Object.assign(this.src_table, {
              tableId: outputData[0].tableId || '',
              tableNameChn: outputData[0].tableNameChn || '',
              tableName: outputData[0].tableName || '',
            })

            // 回显转换规则
            let data = contentDisplay.filter(
              (item) => item.id == 'transformRuleConfig'
            )
            if (data.length > 0) {
              this.transformRuleData.data = data[0].value.transformRules || []
            }

            resolve((res && res.data) || [])
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 打开适配弹框
    toAdapte(row, index) {
      if (row.transformField == '') {
        this.$message.warning('请选择字段')
        return
      }
      if (row.transformType == '') {
        this.$message.warning('请选择转换方式')
        return
      }
      this.adapteVisible = true
      let nameCh =
        row.transformField &&
        row.transformField.substring(0, row.transformField.indexOf('('))
      this.adapteTitle = `【${nameCh}】${
        row.transformType == 0 ? '引用原始数据字典' : '自定义适配信息'
      }进行数据转换`
      this.adapteIndex = index
      // 重置分页信息
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.adaptePage.currentpage = 1
      this.adaptePage.pagesize = 20
      // 获取自定义适配信息
      this.adapteFormData = this.$deepcopy(row)
      if (row.transformType == '1') {
        let userDefined = this.$deepcopy(this.adapteFormData.userDefined)
        userDefined.forEach((item) => {
          item.uuid = uuidv1()
        })
        this.userTableList = userDefined
        this.userTableListFilter = this.userTableList
        this.resetTable(this.userTableListFilter)
      } else {
        this.dictionaryChange()
      }
      this.$nextTick(() => {
        this.$refs.adapteMultipleTable &&
          this.$refs.adapteMultipleTable.clearSort()
        this.$refs.adapteForm.clearValidate()
      })
    },
    // 适配信息保存
    submitAdapte() {
      this.$refs.adapteForm.validate((valid) => {
        if (valid) {
          // 数据转换信息校验
          if (
            (this.adapteFormData.transformType == '0' &&
              this.adapteTable.length == 0) ||
            (this.adapteFormData.transformType == '1' &&
              this.userTableList.length == 0)
          ) {
            this.$message.warning('数据转换的信息至少有一条')
            return
          }
          // 自定义适配原值不可重复
          if (this.adapteFormData.transformType == '1') {
            let srcArr = this.userTableList.map((item) => item.src)
            let setArr = new Set(srcArr)
            if (srcArr.length != setArr.size) {
              this.$message.warning('数据转换信息的原值不可重复')
              return
            }
            this.userTableList.forEach((item, index) => {
              delete item.uuid
            })
            this.adapteFormData.userDefined = this.$deepcopy(this.userTableList)
          }
          let obj = this.$deepcopy(this.adapteFormData)
          Object.assign(this.transformRuleData.data[this.adapteIndex], obj)
          this.adapteVisible = false
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    openDictionary() {
      this.dictionaryVisible = true
      this.dictionaryTitle = this.dictionaryList.filter(
        (item) => item.id === this.adapteFormData.dictionaryId
      )[0].label
      this.getDataByDictionaryId('dictionary')
    },
    dictionaryChange() {
      if (
        this.adapteFormData.dictionaryId != '' &&
        this.adapteFormData.srcColumnEngName != '' &&
        this.adapteFormData.targetColumnEngName != ''
      ) {
        this.getDataByDictionaryId('adapte')
      }
    },
    sortChange(data) {
      this.sortName = data.prop
      this.sortOrder = data.order === 'ascending' ? 'asc' : 'desc'
      // 重新获取列表
      this.getDataByDictionaryId('adapte')
    },
    getDataByDictionaryId(type) {
      let params = {
        dictionaryId: this.adapteFormData.dictionaryId,
        pageSize:
          type == 'dictionary' ? this.page.pagesize : this.adaptePage.pagesize,
        startPage:
          type == 'dictionary'
            ? this.page.currentpage
            : this.adaptePage.currentpage,
        sortName: type == 'dictionary' ? '' : this.sortName,
        sortOrder: type == 'dictionary' ? '' : this.sortOrder,
      }
      return new Promise((resolve, reject) => {
        getPageDataByDictionaryCondition(params)
          .then((response) => {
            if (!response.data) return
            if (type == 'dictionary') {
              this.allAdapteTable = [...response.data.list]
              this.page.total = response.data.total
            } else {
              this.adapteTable = [...response.data.list]
              this.adaptePage.total = response.data.total
            }

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.userTableListFilter = this.userTableList
        this.resetTable(this.userTableListFilter)
      } else {
        this.userTableListFilter = this.userTableListFilter.filter((item) => {
          if (
            (item.src && item.src.indexOf(val) > -1) ||
            (item.dst && item.dst.indexOf(val) > -1)
          ) {
            return item
          }
        })
        this.resetTable(this.userTableListFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.adaptePage.currentpage = 1
      this.adaptePage.total = array.length
      this.userTableData = array.slice(
        (this.adaptePage.currentpage - 1) * this.adaptePage.pagesize,
        this.adaptePage.currentpage * this.adaptePage.pagesize
      )
    },
    clearSearchHandle() {
      this.currentInputVal = ''
      this.$refs.simpleSearch.clearInputVal()
    },
    addUserDefined() {
      this.userTableList.push({
        uuid: uuidv1(),
        src: '',
        dst: '',
      })
      this.userTableData = this.userTableListFilter.slice(
        (this.adaptePage.currentpage - 1) * this.adaptePage.pagesize,
        this.adaptePage.currentpage * this.adaptePage.pagesize
      )
      this.adaptePage.total = this.userTableListFilter.length
    },
    removeUserDefined(row) {
      this.userTableList = this.userTableList.filter(
        (item) => item.uuid != row.uuid
      )
      this.searchHandle(this.currentInputVal)
    },
    handleClear() {
      this.$confirm('是否确认全部清除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.userTableList = []
          this.userTableListFilter = this.userTableList
          this.userTableData = this.userTableListFilter
        })
        .catch(() => {})
    },
    handleImportDialog() {
      this.fileName = ''
      this.fileList = []
      this.importDialogVisible = true
    },
    exportDictionary() {
      let params = {
        previewDataList: this.userTableData,
      }
      return new Promise((resolve, reject) => {
        exportDictionary(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = `${this.adapteTitle}.txt`
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    downloadDictionaryMouldFile() {
      return new Promise((resolve, reject) => {
        downloadDictionaryMouldFile()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '适配信息文件模板.txt'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取文件名
    getFileName(name) {
      this.fileName = name
    },
    // 导入
    fileUploadSuccess(response) {
      this.fileList = response.data || []
      this.fileList.forEach((item) => {
        item.uuid = uuidv1()
      })
    },
    fileUploadFailed() {
      this.fileName = ''
    },
    // 导入确定
    uploadFile() {
      if (this.fileList.length == 0 || this.fileName == '') {
        this.$message.warning('请选择要上传的文件')
        return
      }
      let userArr = this.userTableList.map((item) =>
        !!item.src ? item.src : false
      )
      let fieldArr = this.fileList.map((item) => item.src)
      let concatArr = userArr.concat(fieldArr)
      let setArr = new Set(concatArr)
      // 重复性判断提示
      if (concatArr.length != setArr.size) {
        let htmlStr = `<div class="el-message-box__content">
                    <div class="el-message-box__status" style="top:24px;"><svg viewBox="0 0 1024 1024" width="1em" height="1em" style="vertical-align: -0.125em; fill: var(--el-color-warning);"><path d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896zm0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256zm0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4z" fill="currentColor"></path></svg></div>
                    <div class="el-message-box__message">本次操作即将导入${
                      this.fileList.length
                    }共条记录，其中有${
          concatArr.length - setArr.size
        }条记录和已适配信息存在冲突。请确认下一步操作!</div>
                  </div>
                  <div style="text-align: center;padding-top: 30px;">
                    <button onclick="cancleAlertBtn()" class="el-button el-button--default el-button--small" size="small">取消操作</button>
                    <button onclick="overwriteAlertBtn()" class="el-button el-button--default el-button--small el-button--primary " size="small">覆盖更新</button>
                    <button onclick="updateAlertBtn()" class="el-button el-button--default el-button--small el-button--primary " size="small">增量更新</button>
                  </div>`
        this.$alert(htmlStr, '导入提示', {
          dangerouslyUseHTMLString: true,
          showConfirmButton: false,
        })
          .then(() => {})
          .catch(() => {})
      } else {
        this.importDialogVisible = false
        this.clearSearchHandle()
        this.userTableList = this.fileList.concat(this.userTableList)
        this.userTableListFilter = this.userTableList
        this.resetTable(this.userTableListFilter)
      }
    },
    // 取消操作
    cancleAlertBtn() {
      this.$msgbox.close()
    },
    // 增量更新(只添加原始文件中不存在的值)
    updateAlertBtn() {
      let addArr = []
      this.fileList.forEach((item) => {
        let data = this.userTableList.filter(
          (userItem) => userItem.src == item.src
        )
        if (data.length == 0) {
          addArr.push(item)
        }
      })
      this.userTableList = addArr.concat(this.userTableList)
      this.userTableListFilter = this.userTableList
      this.resetTable(this.userTableListFilter)
      this.$msgbox.close()
      this.importDialogVisible = false
    },
    // 覆盖更新(数据相同时导入文件覆盖原始文件)
    overwriteAlertBtn() {
      let addArr = []
      this.fileList.forEach((item) => {
        let data = this.userTableList.filter(
          (userItem) => userItem.src == item.src
        )
        if (data.length > 0) {
          data.forEach((dataItem) => {
            dataItem.src = item.src
            dataItem.dst = item.dst
          })
        } else {
          addArr.push(item)
        }
      })
      this.userTableList = addArr.concat(this.userTableList)
      this.userTableListFilter = this.userTableList
      this.resetTable(this.userTableListFilter)
      this.$msgbox.close()
      this.importDialogVisible = false
    },
    // 查看字典分页
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getDataByDictionaryId('dictionary')
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getDataByDictionaryId('dictionary')
    },
    // 原值、转换后的值分页
    adapteHandleSizeChange(val) {
      this.adaptePage.pagesize = val
      this.getDataByDictionaryId('adapte')
    },
    adapteHandleCurrentChange(val) {
      this.adaptePage.currentpage = val
      this.getDataByDictionaryId('adapte')
    },
    // 前端分页
    userDefinedHandleCurrentChange(val) {
      this.adaptePage.currentpage = val
      this.userTableData = this.userTableListFilter.slice(
        (this.adaptePage.currentpage - 1) * this.adaptePage.pagesize,
        this.adaptePage.currentpage * this.adaptePage.pagesize
      )
    },
    userDefinedHandleSizeChange(val) {
      this.adaptePage.pagesize = val
      this.userTableData = this.userTableListFilter.slice(
        (this.adaptePage.currentpage - 1) * this.adaptePage.pagesize,
        this.adaptePage.currentpage * this.adaptePage.pagesize
      )
    },
    // 过滤表格增删
    addTransform(index) {
      let obj = {
        transformField: '',
        transformType: '',
        dictionaryId: '',
        srcColumnEngName: '',
        targetColumnEngName: '',
        notAdaptedHandle: {
          handleType: '0',
          assignedValue: '',
        },
        userDefined: [],
      }
      this.transformRuleData.data.push(obj)
    },
    removeTransform(index) {
      this.transformRuleData.data.splice(index, 1)
    },

    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
    },
    // 字段不可以重复适配
    isDisabled(item) {
      let flag = this.transformRuleData.data.some(
        (data) => data.transformField === item.label
      )
      return flag
    },
    // 转化方式change
    transformTypeChange(val, row) {},
    getDictionaryList() {
      return new Promise((resolve, reject) => {
        getDictionaryList()
          .then((response) => {
            this.dictionaryList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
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

      let flag2 = true
      // 转换规则必填校验
      this.$refs.transformRule.validate((valid) => {
        if (valid) {
          flag2 = true
        } else {
          flag2 = false
          this.activeName = '0'
          console.log('error submit!!')
          return false
        }
      })
      if (!flag2) return

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = '1'
        return
      }

      // 校验结束，去保存算子
      this.saveOperatorConfigFun()
    },
    saveOperatorConfigFun() {
      let contentDisplay = []
      contentDisplay.push(
        {
          id: 'transformRuleConfig',
          label: '格转规则',
          value: {
            transformRules: this.transformRuleData.data,
          },
        },
        {
          id: 'outputtable',
          label: '输出参数',
          value: this.outputTableData || [],
          tableId: this.src_table.tableId,
          tableNameChn: this.src_table.tableNameChn,
          tableName: this.src_table.tableName,
        }
      )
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
      let datas = []
      datas.push(
        {
          id: 'transformRuleConfig',
          value: this.transformRuleData.data,
        },
        {
          id: 'outputtable',
          value: this.outputTableData || [],
        }
      )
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
      Object.assign(this.$data, this.$options.data.call(this), {
        activeName: this.activeName,
      })
      this.$nextTick(() => {
        this.$refs.nodeRuleForm && this.$refs.nodeRuleForm.clearValidate()
        this.$refs.transformRule && this.$refs.transformRule.clearValidate()
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.search-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 30px 0 10px;
  :deep(.el-button){
    width: 100px;
  }
}
.el-table :deep(.selectText .cell .el-checkbox__inner){
  margin-left: -30px;
  position: relative;
}
.el-table :deep(.selectText .cell:before){
  content: '输出';
  position: absolute;
  right: 10px;
}
.el-table.elTable.el-table--mini .cell {
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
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
</style>
