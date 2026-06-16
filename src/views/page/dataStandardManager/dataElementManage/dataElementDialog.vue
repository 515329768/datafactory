<template>
  <div class="dataelement-manage">
    <div class="dialog-common">
      <el-dialog
        :title="dataElementTitle"
        v-model="dataElementDialogVisible"
        :close-on-click-modal="false"
        width="800px"
        @close="closeElementDialog"
      >
        <div
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
          }"
          ref="dialogDiv"
        >
          <el-form
            :model="dataElementForm"
            :rules="dataElementRules"
            ref="dataElementForm"
            size="small"
            class="dialog-form"
            label-width="140px"
          >
            <div class="dialog-title">标识类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="内部标识符：" prop="fieldId">
                    <el-input
                      :disabled="fieldIdDisabled"
                      style="width: 220px"
                      placeholder="请输入内部标识符"
                      v-model="dataElementForm.fieldId"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="中文名称：" prop="fieldChineseName">
                    <el-input
                      style="width: 220px"
                      @input="getSimChinese"
                      @clear="clearSimChinese"
                      placeholder="请输入中文名称"
                      v-model="dataElementForm.fieldChineseName"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="中文全拼：" prop="fullChinese">
                    <el-input
                      style="width: 220px"
                      placeholder="自动生成"
                      v-model="dataElementForm.fullChinese"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="英文名称：" prop="fieldName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入英文名称"
                      v-model="dataElementForm.fieldName"
                      clearable
                      @input="fieldNameInput"
                      @clear="clearFieldName"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="标识符：" prop="simChinese">
                    <el-input
                      style="width: 220px"
                      placeholder="自动生成"
                      v-model="dataElementForm.simChinese"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="建表字段名称：" prop="columnName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入建表字段名称"
                      v-model="dataElementForm.columnName"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="同义词名称：" prop="synonyName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入同义词名称"
                      v-model="dataElementForm.synonyName"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="语境：" prop="context">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入语境"
                      v-model="dataElementForm.context"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="版本号：" prop="versions">
                    <el-input
                      style="width: 220px"
                      disabled
                      placeholder="请输入版本号"
                      v-model="dataElementForm.versions"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="部标标准：" prop="fieldStandard">
                    <el-radio-group v-model="dataElementForm.fieldStandard">
                      <el-radio :label="1">是</el-radio>
                      <el-radio :label="0">否</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="备注说明：" prop="memo">
                    <el-input
                      type="textarea"
                      v-model="dataElementForm.memo"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">定义类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="对象类词：" prop="objectType">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入对象类词"
                      v-model="dataElementForm.objectType"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="特性词：" prop="objectType">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入特性词"
                      v-model="dataElementForm.attributeWord"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="应用约束：" prop="constraint">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入应用约束"
                      v-model="dataElementForm.constraint"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="语义类型：" prop="facturer">
                    <el-select
                      v-model="dataElementForm.sameId"
                      filterable
                      clearable
                      remote
                      value-key="sameId"
                      style="width: 220px"
                      placeholder="请选择语义类型"
                      :remote-method="
                        (query) => {
                          remoteMethods(query)
                        }
                      "
                      @focus.stop="remoteMethods(dataElementForm.sameId)"
                      :loading="sameIdLoading"
                    >
                      <el-option
                        v-for="(item, index) in sameIdOptions"
                        :key="index"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="说明描述：" prop="fieldDescribe">
                    <el-input
                      type="textarea"
                      v-model="dataElementForm.fieldDescribe"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">关系类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="字段分类：" prop="fieldClass">
                    <el-select
                      style="width: 220px"
                      v-model="dataElementForm.fieldClass"
                      clearable
                      value-key="fieldClass"
                      placeholder="请选择字段分类"
                    >
                      <el-option
                        v-for="(item, index) in fieldClassChOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="字段安全分级：" prop="secretClass">
                    <el-select
                      v-model="dataElementForm.secretClass"
                      clearable
                      style="width: 220px"
                      value-key="secretClass"
                      placeholder="请字段安全分级"
                    >
                      <el-option
                        v-for="(item, index) in sensitivityLevelOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="关系：" prop="relate">
                    <el-radio-group v-model="dataElementForm.relate">
                      <el-radio label="无">无</el-radio>
                      <el-radio label="派生关系">派生关系</el-radio>
                      <el-radio label="组成关系">组成关系</el-radio>
                      <el-radio label="替代关系">替代关系</el-radio>
                      <el-radio label="连用关系">连用关系</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">表示类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="表示词：" prop="expressionWord">
                    <el-select
                      style="width: 220px"
                      v-model="dataElementForm.expressionWord"
                      clearable
                      value-key="expressionWord"
                      placeholder="请选择表示词"
                    >
                      <el-option
                        v-for="(item, index) in expressionWordOptions"
                        :key="index"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="数据类型：" prop="fieldType">
                    <el-select
                      style="width: 220px"
                      v-model="dataElementForm.fieldType"
                      clearable
                      value-key="fieldType"
                      placeholder="请选择数据类型"
                    >
                      <el-option
                        v-for="(item, index) in fieldTypeOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="表示格式：" prop="fieldLen">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入字段长度"
                      v-model="dataElementForm.fieldLen"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="默认值：" prop="defaultValue">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入默认值"
                      v-model="dataElementForm.defaultValue"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="归一化标识：" prop="isNorMal">
                    <el-radio-group v-model="dataElementForm.isNorMal">
                      <el-radio :label="1">是</el-radio>
                      <el-radio :label="0">否</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="计量单位：" prop="unit">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入计量单位"
                      v-model="dataElementForm.unit"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="值域描述：" prop="codeIdDetal">
                    <el-input
                      type="textarea"
                      placeholder="请输入值域描述"
                      v-model="dataElementForm.codeIdDetal"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">管理类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="注册机构：" prop="regOrg">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入注册机构"
                      v-model="dataElementForm.regOrg"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="提交机构：" prop="subOrg">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入提交机构"
                      v-model="dataElementForm.subOrg"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="批准日期：" prop="onDate">
                    <el-input
                      disabled
                      style="width: 220px"
                      placeholder="请输入批准日期"
                      v-model="dataElementForm.onDate"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="主要起草人：" prop="subAuthor">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入主要起草人"
                      v-model="dataElementForm.subAuthor"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="状态：" prop="statusNum">
                    <el-select
                      v-model="dataElementForm.statusNum"
                      clearable
                      style="width: 220px"
                      value-key="statusNum"
                      placeholder="请选择状态"
                    >
                      <el-option
                        v-for="(item, index) in statusOptions"
                        :key="index"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="管理厂商：" prop="facturer">
                    <el-select
                      v-model="dataElementForm.facturer"
                      clearable
                      style="width: 220px"
                      value-key="facturer"
                      placeholder="请选择管理厂商"
                    >
                      <el-option
                        v-for="(item, index) in facturerOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">融合类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="24">
                  <el-form-item label="融合单位类型：" prop="fuseType">
                    <el-checkbox-group
                      v-model="dataElementForm.fuseType"
                      @change="fuseTypeChanged"
                    >
                      <el-checkbox label="01">网安</el-checkbox>
                      <el-checkbox label="02">技侦</el-checkbox>
                    </el-checkbox-group>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item label="融合单位数据源编码：" prop="fuseFieldId">
                    <el-input
                      placeholder="多个用户用逗号分隔"
                      style="width: 602px"
                      v-model="dataElementForm.fuseFieldId"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </el-form>
        </div>
        <template #footer><span class="dialog-footer">
          <el-button @click="closeElementDialog">取 消</el-button>
          <el-button type="primary" @click="submitFieldForm('dataElementForm')"
            >保 存</el-button
          >
        </span></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import SimpleButton from '@/components/df-commons/df-button'
import SimpleSearch from '@/components/df-commons/df-search'
import baseTable from '@/components/df-base-table/index'
import { transformArrayToStr } from '@/utils/dqcUtil'
import BaseUrl from '@/utils/baseUrl'
import {
  getFilterFieldObject,
  searchValtextInfo,
  getSameWordList,
  getSimChinese,
  getSelectObjectByName,
  getFullChineseByName,
  getSecurityLevelList,
} from '@/api/dataElementManage'
import { getAllFieldClassList } from '@/api/dataStandardManager/resourceManage'
export default {
  name: 'dataElementDialog',
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    SimpleSearch,
  },
  data() {
    return {
      fieldClassChOptions: [], // 字段分类
      sensitivityLevelOptions: [], // 字段安全分级
      sensitivityLevel: [],
      fieldTypeOptions: [
        {
          label: 'integer',
          value: 0,
        },
        {
          label: 'float',
          value: 1,
        },
        {
          label: 'string',
          value: 2,
        },
        {
          label: 'date',
          value: 3,
        },
        {
          label: 'datetime',
          value: 4,
        },
        {
          label: 'long',
          value: 6,
        },
        {
          label: 'double',
          value: 7,
        },
      ], // 数据类型
      loading: false,
      columns: [
        {
          show: true,
          prop: 'fieldId',
          label: '内部标识符',
          sortable: 'custom',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'simChinese',
          label: '标识符',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldChineseName',
          label: '中文名称',
          sortable: 'custom',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldName',
          label: '英文名称',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'codeIdStr',
          label: '代码表名称',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'relatedTablesCount',
          label: '关联表',
          sortable: 'custom',
          type: 'click',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'status',
          label: '状态',
          filters: [],
          columnKey: 'status',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'versions',
          label: '最新版本',
          sortable: 'custom',
          filters: [],
          columnKey: 'versions',
          align: 'left',
          minWidth: '120',
        },
      ],
      dataElementTitle: '查看数据元',
      dataElementDialogVisible: true,
      statusOptions: [], // 状态下拉菜单list
      dataElementForm: {
        fieldId: '', //内部标识符
        fieldChineseName: '', // 中文名称
        fullChinese: '', //中文全拼
        fieldName: '', //英文名称
        simChinese: '', //标识符
        columnName: '', //建表字段名
        context: '', // 语境
        synonyName: '', //同义名称
        versions: '1.0', //版本号
        fieldStandard: 1, //部标标准
        objectType: '', //对象类词
        sameId: '', //语义类型
        constraint: '', //应用约束
        fieldDescribe: '', //说明描述
        memo: '', //备注说明
        fieldClass: '', // 字段分类
        secretClass: '', //敏感度
        relate: '无', //关系
        facturer: '', // 管理厂商
        expressionWord: '', //表示词
        fieldType: '', //数据类型
        fieldLen: '', //表示格式
        defaultValue: '', //默认值
        codeIdDetal: '', //值域描述
        isNorMal: 0, //归一化标识
        unit: '', // 计量单位
        regOrg: '', // 注册机构
        subOrg: '', //提交机构
        onDate: '', //批准日期
        subAuthor: '', //主要起草人
        statusNum: '', // 状态
        fuseType: [], // 单位类型
        fuseFieldId: '', //单位编码
        attributeWord: '', //特性词
      },
      dataElementRules: {
        fieldId: [
          { required: true, message: '请输入内部标识符', trigger: 'blur' },
        ],
        fieldChineseName: [
          { required: true, message: '请输入中文名称', trigger: 'blur' },
        ],
        fieldName: [
          { required: true, message: '请输入英文名称', trigger: 'blur' },
        ],
        objectType: [
          { required: true, message: '请输入对象类词', trigger: 'blur' },
        ],
        fieldLen: [
          { required: true, message: '请输入字段长度', trigger: 'blur' },
        ],
        relate: [{ required: true, message: '请选择关系', trigger: 'change' }],

        columnName: [
          { required: true, message: '请输入建表字段名称', trigger: 'blur' },
        ],
        simChinese: [
          {
            required: true,
            message: '请输入中文名称,回填标识符',
            trigger: 'blur',
          },
        ],
        sameId: [
          { required: true, message: '请选择特性词', trigger: 'change' },
        ],
        expressionWord: [
          { required: true, message: '请选择表示词', trigger: 'change' },
        ],
        codeIdDetal: [
          { required: true, message: '请输入值域描述', trigger: 'blur' },
        ],
        unit: [{ required: true, message: '请输入计量单位', trigger: 'blur' }],
        versions: [
          { required: true, message: '请输入版本信息', trigger: 'blur' },
        ],
        subOrg: [
          { required: true, message: '请输入提交机构', trigger: 'blur' },
        ],
        statusNum: [
          { required: true, message: '请选择状态', trigger: 'change' },
        ],
      },
      fieldId: '',
      text: '',
      sameIdLoading: false,
      sameIdOptions: [], // 语义类型
      expressionWordOptions: [], // 表示词
      fieldIdDisabled: false,
      facturerOptions: [], // 管理厂商
    }
  },
  methods: {
    // 获取中文名称和标识符
    getSimChinese() {
      if (!this.dataElementForm.fieldChineseName) {
        return
      }
      let params = {
        name: this.dataElementForm.fieldChineseName,
      }
      return new Promise((resolve, reject) => {
        getSimChinese(params)
          .then((response) => {
            resolve(response)
            this.dataElementForm.simChinese = response.data
          })
          .catch((error) => {
            reject(error)
          })
        getFullChineseByName(params)
          .then((response) => {
            resolve(response)
            this.dataElementForm.fullChinese = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 状态下拉菜单list
    getSelectObjectByName(name) {
      let params = {
        name: name,
      }
      return new Promise((resolve, reject) => {
        getSelectObjectByName(params)
          .then((response) => {
            resolve(response)
            if (name == 'SYNLTEFIELD_STATUS') {
              this.statusOptions = response.data
            } else {
              this.expressionWordOptions = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 管理厂商
    searchValtextInfo() {
      return new Promise((resolve, reject) => {
        searchValtextInfo()
          .then((response) => {
            resolve(response)
            this.facturerOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    fieldNameInput() {
      this.dataElementForm.columnName = this.dataElementForm.fieldName
    },
    clearFieldName() {
      this.dataElementForm.columnName = ''
    },
    clearSimChinese() {
      this.dataElementForm.simChinese = ''
      this.dataElementForm.fullChinese = ''
    },
    // 语义类型
    remoteMethods(query) {
      let params = {
        searchName: query,
      }
      this.sameIdLoading = true
      return new Promise((resolve, reject) => {
        getSameWordList(params)
          .then((response) => {
            resolve(response)
            this.sameIdLoading = false
            this.sameIdOptions = response.data
          })
          .catch((error) => {
            this.sameIdLoading = false
            reject(error)
          })
      })
    },
    onRelationTableExport() {
      window.location.href =
        BaseUrl.metadataExportTableNamesUrl +
        '?fieldId=' +
        this.fieldId +
        '&text=' +
        this.text
    },
    /** 获取字段分类 */
    getAllFieldClassListHandle() {
      return new Promise((resolve, reject) => {
        getAllFieldClassList()
          .then((response) => {
            resolve(response)
            this.fieldClassChOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取数据安全分级下拉菜单 */
    getSecurityLevelSelect() {
      return new Promise((resolve, reject) => {
        getSecurityLevelList()
          .then((response) => {
            resolve(response)
            this.sensitivityLevelOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取一些筛选条件 */
    getFilterFieldObject() {
      return new Promise((resolve, reject) => {
        getFilterFieldObject()
          .then((response) => {
            resolve(response)
            this.columns.forEach((element) => {
              if (element.columnKey == 'status') {
                element.filters = response.data && response.data.statusFilter
              } else if (element.columnKey == 'versions') {
                element.filters = response.data && response.data.versionsFilter
              }
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**融合单位类型改变 */
    fuseTypeChanged(val) {
      this.dataElementForm.fuseFieldId = transformArrayToStr(val)
    },
    // /**新增 */
    // addDataElement() {
    //     this.dataElementDialogVisible = true;
    //     this.dataElementTitle = "新增数据元"
    //     this.handleType = "add";
    //     this.fieldIdDisabled = false;
    // },
    closeElementDialog() {
      this.dataElementDialogVisible = false
      this.$refs.dialogDiv.scrollTop = 0
      this.$refs['dataElementForm'].resetFields()
    },
  },
  mounted() {
    this.getAllFieldClassListHandle()
    this.getSecurityLevelSelect()
    this.getFilterFieldObject()
    this.getSelectObjectByName('EXPRESSION_WORD')
    this.getSelectObjectByName('SYNLTEFIELD_STATUS')
    this.searchValtextInfo()
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 268
    },
    scrollerHeight: function () {
      return window.innerHeight - 301 + 'px'
    },
    relationTableHeight: function () {
      return window.innerHeight - 300
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dataelement-manage {
  padding: 15px;
  // .hand-box {
  //   margin-bottom: 12px;
  //   display: flex;
  //   flex-direction: row;
  //   justify-content: space-between;
  //   align-items: center;
  //   .btn-groups {
  //     border: 1px solid $mainColor;
  //     height: 30px;
  //     display: inline-block;
  //     .handle-btn {
  //       width: 70px;
  //       &:hover {
  //         @include transitionBg;
  //       }
  //     }
  //   }
  //   .search-groups {
  //     display: flex;
  //     flex-direction: row;
  //     justify-content: space-between;
  //     align-items: center;
  //   }
  // }
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
    margin-left: 10px;
  }
  .form-content {
    width: 100%;
    margin: 0 auto;
  }
  .blue-box {
    .pointer-box {
      cursor: pointer;
      color: $mainColor;
      margin: 0 5px;
    }
  }
  .handlerButton {
    height: 30px;
    padding: 5px 5px;
    width: 70px;
    border: 1px solid $mainColor;
    color: $mainColor;
    border-radius: 2px;
    &:hover {
      @include transitionBg;
    }
  }
}
</style>
