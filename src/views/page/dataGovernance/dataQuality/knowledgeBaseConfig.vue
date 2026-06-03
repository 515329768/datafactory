<template>
  <div class="knowledge-base-config">
    <div v-loading="loading">
      <div class="config-box">
        <div class="header-title">基本信息</div>
        <el-form :model="configData" size="small" label-width="140px">
          <el-row>
            <el-form-item
              label="标准数据集中文名："
              style="margin: 8px 0 !important"
              >{{ configData.dataSetNameCh }}</el-form-item
            >
            <el-col :span="9">
              <el-form-item
                label="标准数据集英文名："
                style="margin-bottom: 8px !important"
                >{{ configData.dataSetNameEn }}</el-form-item
              >
            </el-col>
            <el-col :span="13">
              <el-form-item
                label="标准数据集编码："
                style="margin-bottom: 8px !important"
                >{{ configData.dataSetCode }}</el-form-item
              >
            </el-col>
          </el-row>
        </el-form>

        <div class="btn-header">
          <el-button plain size="small" @click="closeTab">取 消</el-button>
          <el-button type="primary" size="small" @click="handleSave"
            >保 存</el-button
          >
        </div>
      </div>
      <div class="config-box">
        <div class="header-title">表级指标信息</div>
        <el-form
          :model="configData"
          ref="knowledgeForm"
          size="small"
          label-width="130px"
        >
          <div class="sub-title">
            接入及时性指标
            <el-popover placement="right" trigger="hover">
              <span
                >数据业务时间与实际的接入时间比对获得数据延迟，并与告警设置的时间比对，最后计算出数据延迟合格率。</span
              >
              <el-icon style="color: #999999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </div>
          <el-row>
            <el-col :span="8">
              <el-form-item label="业务时间字段：">
                <el-select
                  v-model="configData.businessField"
                  filterable
                  clearable
                  @change="businessFieldChange"
                  placeholder
                >
                  <el-option
                    v-for="item in fieldConfigList"
                    :key="item.fieldNameEn"
                    :label="`${item.fieldNameCh || ''}(${item.fieldNameEn})`"
                    :value="item.fieldNameEn"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="时间字段格式：" prop="businessFieldFormat">
                <el-select
                  v-model="configData.businessFieldFormat"
                  :disabled="!configData.businessField"
                  placeholder
                >
                  <el-option
                    v-for="item in timeFieldList"
                    :key="item"
                    :label="item"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="权重（系数）：" prop="businessFieldWeight">
                <el-select
                  v-model="configData.businessFieldWeight"
                  :disabled="!configData.businessField"
                  placeholder
                >
                  <el-option
                    v-for="item in weightList"
                    :key="item.key"
                    :label="`${item.value}（${item.key}）`"
                    :value="item.key"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <!-- <el-col :span="8">
                <el-form-item label="数据变更时间字段：">
                  <el-select
                    v-model="configData.updateRealField"
                    clearable
                    @change="updateRealFieldChange"
                    placeholder
                  >
                    <el-option
                      v-for="item in fieldConfigList"
                      :key="item.fieldNameEn"
                      :label="`${item.fieldNameCh || ''}(${item.fieldNameEn})`"
                      :value="item.fieldNameEn"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="时间字段格式：">
                  <el-select clearable v-model="configData.updateRealFieldFormat" placeholder>
                    <el-option
                      v-for="item in timeFieldList"
                      :key="item"
                      :label="item"
                      :value="item"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="权重（系数）：" prop="updateRealWeight">
                  <el-select
                    v-model="configData.updateRealWeight"
                    :disabled="!configData.updateRealField && !configData.updateRealInsertField"
                    placeholder
                  >
                    <el-option
                      v-for="item in weightList"
                      :key="item.key"
                      :label="`${item.value}（${item.key}）`"
                      :value="item.key"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="数据入库时间字段：">
                  <el-select
                    v-model="configData.updateRealInsertField"
                    clearable
                    @change="updateRealInsertFieldChange"
                    placeholder
                  >
                    <el-option
                      v-for="item in fieldConfigList"
                      :key="item.fieldNameEn"
                      :label="`${item.fieldNameCh || ''}(${item.fieldNameEn})`"
                      :value="item.fieldNameEn"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item label="时间字段格式：">
                  <el-select clearable v-model="configData.updateRealInsertFieldFormat" placeholder>
                    <el-option
                      v-for="item in timeFieldList"
                      :key="item"
                      :label="item"
                      :value="item"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
          </el-row>
          <div class="sub-title">
            主键唯一性指标
            <el-popover placement="right" trigger="hover">
              <span
                >单个字段去重后的数据量和检测的全量数据比对获得主键唯一性的合格率。</span
              >
              <el-icon style="color: #999999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </div>
          <el-row>
            <el-col :span="8">
              <el-form-item label="数据集字段：">
                <el-select
                  v-model="configData.primaryKeyUnique"
                  filterable
                  clearable
                  @change="primaryKeyUniqueChange"
                  placeholder
                >
                  <el-option
                    v-for="item in fieldConfigList"
                    :key="item.fieldNameEn"
                    :label="`${item.fieldNameCh || ''}(${item.fieldNameEn})`"
                    :value="item.fieldNameEn"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="权重：" prop="primaryKeyUniqueWeight">
                <el-select
                  v-model="configData.primaryKeyUniqueWeight"
                  :disabled="!configData.primaryKeyUnique"
                  placeholder
                >
                  <el-option
                    v-for="item in weightList"
                    :key="item.key"
                    :label="`${item.value}（${item.key}）`"
                    :value="item.key"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <div class="sub-title">
            数据唯一性指标
            <el-popover placement="right" trigger="hover">
              <span
                >多个字段去重后的数据量和检测的全量数据比对获得数据唯一性的合格率。</span
              >
              <el-icon style="color: #999999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </div>
          <el-row>
            <el-col :span="16">
              <el-form-item label="数据集字段：">
                <el-select
                  v-model="configData.dataUniqueFields"
                  multiple
                  @change="dataUniqueFieldsChange"
                  placeholder
                  style="width: calc(100% - 100px); margin-right: 10px"
                >
                  <el-option
                    v-for="item in fieldConfigList"
                    :key="item.fieldNameEn"
                    :label="`${item.fieldNameCh || ''}(${item.fieldNameEn})`"
                    :value="item.fieldNameEn"
                  ></el-option>
                </el-select>
                <el-button size="small" @click="dataUniqueFieldsClear"
                  >清空</el-button
                >
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="权重（系数）：" prop="dataUniqueWeight">
                <el-select
                  v-model="configData.dataUniqueWeight"
                  :disabled="
                    !configData.dataUniqueFields ||
                    configData.dataUniqueFields.length == 0
                  "
                  placeholder
                >
                  <el-option
                    v-for="item in weightList"
                    :key="item.key"
                    :label="`${item.value}（${item.key}）`"
                    :value="item.key"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <div class="sub-title">
            更新及时性指标
            <el-popover placement="right" trigger="hover">
              <span
                >数据业务时间与数据变更时间比对获得数据延迟，并与告警设置的时间比对，最后计算出数据延迟合格率。</span
              >
              <el-icon style="color: #999999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </div>

          <update-sec
            :update-real-times="configData.updateRealTimes"
            :field-config-list="fieldConfigList"
          ></update-sec>
        </el-form>
      </div>

      <div class="config-box">
        <div class="header-title">字段级指标信息</div>
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入中文名或英文名关键词"
          @search="searchHandle"
          style="margin: 10px 0"
        ></simple-search>
        <el-table
          class="my-table"
          ref="multipleTable"
          border
          :data="fieldTableData"
          tooltip-effect="light"
          style="width: 100%"
        >
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="fieldNameCh"
            show-overflow-tooltip
            label="中文字段名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldNameEn"
            show-overflow-tooltip
            label="英文字段名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="sameName"
            show-overflow-tooltip
            label="字段语义"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="quotas"
            label="指标"
            align="center"
            min-width="120px"
          >
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <el-select
                  v-model="quotasItem.name"
                  clearable
                  filterable
                  remote
                  :remote-method="getListForConfiging"
                  @focus.stop="getListForConfiging()"
                  @change="
                    quotaChange($event, scope.row, quotasItem, quotasIndex)
                  "
                  :loading="loadingSelect"
                  size="mini"
                  placeholder
                >
                  <el-option
                    v-for="item in quotaList"
                    :key="item.quotaId"
                    :label="item.name"
                    :value="item.name"
                  ></el-option>
                </el-select>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="ruleContent"
            label="规则描述"
            min-width="120px"
          >
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <!-- 对于国标码表指标，规则描述可搜索 -->
                <template
                  v-if="
                    quotasItem.ruleContent &&
                    quotasItem.ruleContent.search('CODE_TABLE') != -1
                  "
                >
                  <el-select
                    v-model="quotasItem.memo"
                    clearable
                    filterable
                    remote
                    :remote-method="getCodeTableList"
                    @focus.stop="getCodeTableList()"
                    @change="
                      codeTableChange(
                        $event,
                        scope.row,
                        quotasItem,
                        quotasIndex
                      )
                    "
                    :loading="loadingSelect"
                    size="mini"
                    placeholder
                    style="width: calc(100% - 30px)"
                  >
                    <el-option
                      v-for="(item, index) in ruleList"
                      :key="index"
                      :label="
                        item.codetext
                          ? `${item.codeId}(${item.codetext})`
                          : item.codeId
                      "
                      :value="
                        item.codetext
                          ? `${item.codeId}(${item.codetext})`
                          : item.codeId
                      "
                    ></el-option>
                  </el-select>
                </template>
                <!-- 非国标码表指标 -->
                <template v-else>
                  <el-input
                    v-model="quotasItem.memo"
                    size="mini"
                    disabled
                    style="width: calc(100% - 30px)"
                  ></el-input>
                </template>
                <el-icon class="my-icon"><el-icon-view /></el-icon>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="weight"
            label="权重(系数)"
            align="center"
            min-width="100px"
          >
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <el-select v-model="quotasItem.weight" size="mini" placeholder>
                  <el-option
                    v-for="item in weightList"
                    :key="item.key"
                    :label="`${item.value}（${item.key}）`"
                    :value="item.key"
                  ></el-option>
                </el-select>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" align="center">
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <div class="objectSpan">
                  <el-icon class="my-icon"><el-icon-plus /></el-icon>
                  <el-icon class="my-icon"><el-icon-delete /></el-icon>
                </div>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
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
        ></el-pagination>
      </div>
      <el-dialog
        title="规则内容"
        :visible.sync="dialogVisible"
        width="700px"
        :close-on-click-modal="false"
      >
        <div>
          <el-form
            ref="ruleForm"
            :model="ruleData"
            size="small"
            label-width="100px"
          >
            <el-form-item label="规则名称：">{{
              ruleData.ruleName
            }}</el-form-item>
            <el-form-item label="规则描述：">{{ ruleData.memo }}</el-form-item>
            <el-form-item label="规则详情：">
              <el-popover placement="right" width="265" trigger="hover">
                <span
                  >逻辑条件只支持全部或、全部且的关系，固定算法不支持复合规则</span
                >
                <el-icon style="color: #999999; margin-right: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
              <span>逻辑条件：&nbsp;&nbsp;</span>
              {{ logicalList[ruleData.logicalOperator] }}
              <el-table
                class="my-table dialog-table"
                ref="multipleTable"
                border
                :data="ruleData.ruleItems"
                tooltip-effect="light"
                style="width: 100%"
              >
                <el-table-column
                  prop="typeCh"
                  label="规则分类"
                  min-width="120px"
                ></el-table-column>
                <el-table-column
                  prop="content"
                  label="规则内容"
                  min-width="200px"
                ></el-table-column>
              </el-table>
            </el-form-item>
          </el-form>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  View as ElIconView,
  Plus as ElIconPlus,
  Delete as ElIconDelete,
} from '@element-plus/icons'
import uuidv1 from 'uuid/v1'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import updateSec from '@/components/commons/updateSec'
import {
  quotaGetList,
  getListForConfiging,
  knowledgeGetConfig,
  quotaGetWeight,
  getCodeTable,
  knowledgeSaveOrUpdate,
} from '@/api/dataQuality/qualityManage'
import isEqual from 'lodash/isEqual'
import cloneDeep from 'lodash/cloneDeep'

const DEFAULT_UPDATE = [
  {
    updateFieldNameEn: '',
    updateFieldNameCh: '',
    updateFieldFormat: '',
    inceptFieldNameEn: '',
    inceptFieldNameCh: '',
    inceptFieldFormat: '',
    weight: null,
  },
]

export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    'update-sec': updateSec,
    ElIconQuestion,
    ElIconView,
    ElIconPlus,
    ElIconDelete,
  },
  name: 'knowledgeBaseConfig',
  data() {
    return {
      loading: false,
      loadingSelect: false,
      currentInputVal: '',
      configData: {
        dataSetNameCh: '',
        dataSetNameEn: '',
        dataSetCode: '',
        businessField: '',
        businessFieldFormat: '',
        businessFieldWeight: '',
        primaryKeyUnique: '',
        primaryKeyUniqueWeight: '',
        dataUniqueFields: [],
        dataUniqueWeight: '',
        createTime: '',
        updateTime: '',

        // updateRealField: "",
        // updateRealFieldFormat: "",
        // updateRealInsertField: "",
        // updateRealInsertFieldFormat: "",
        // updateRealWeight: "",

        updateRealTimes: DEFAULT_UPDATE, // 默认空数组
      },
      fieldConfigList: [], // 从接口取到的原始数据
      fieldConfigListFilter: [], // 搜索之后的数据
      fieldTableData: [], // 前端分页后的数据
      timeFieldList: [
        'yyyy/MM/dd HH:mm:ss.SSS',
        'yyyy-MM-dd HH:mm:ss.SSS',
        'yyyy/MM/dd HH:mm:ss',
        'yyyy-MM-dd HH:mm:ss',
        'yyyyMMddHHmmss',
        'yyyyMMddHHmmssSSS',
        'yyyy-MM-dd',
        'yyyyMMdd',
        'HH:mm:ss',
        'HHmmss',
        'TimeStamp(10)',
        'yyyy/MM/dd',
      ],
      quotaList: [],
      weightList: [],
      ruleList: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dialogVisible: false,
      ruleData: {
        ruleName: '',
        memo: '',
        ruleItems: [],
      },
      logicalList: { OR: '或', AND: '且' },
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  created() {
    this.quotaGetWeight()
    this.knowledgeGetConfig()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据 避免影响新增功能
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.quotaGetWeight()
      this.knowledgeGetConfig()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    // // 数据变更时间字段change
    // updateRealFieldChange(val) {
    //   if (!val) {
    //     this.configData.updateRealInsertField = "";
    //     this.configData.updateRealWeight = "";
    //     this.configData.updateRealFieldFormat = "";
    //     return;
    //   }
    //   if (!this.configData.updateRealWeight) {
    //     this.configData.updateRealWeight = 2;
    //   }
    // },
    // // 数据入库时间字段change
    // updateRealInsertFieldChange(val) {
    //   if (!val) {
    //     this.configData.updateRealWeight = "";
    //     this.configData.updateRealInsertFieldFormat = "";
    //     return;
    //   }
    //   if (!this.configData.updateRealWeight) {
    //     this.configData.updateRealWeight = 2;
    //   }
    // },
    knowledgeGetConfig() {
      this.loading = true
      let params = {
        knowledgeId: this.$route.query.knowledgeId,
      }
      return new Promise((resolve, reject) => {
        knowledgeGetConfig(params)
          .then((response) => {
            this.loading = false
            if (response.data) {
              let {
                dataSetNameCh,
                dataSetNameEn,
                dataSetCode,
                businessField,
                businessFieldFormat,
                businessFieldWeight,
                primaryKeyUnique,
                primaryKeyUniqueWeight,
                dataUniqueWeight,
                createTime,
                updateTime,
                // updateRealField,
                // updateRealFieldFormat,
                // updateRealInsertField,
                // updateRealInsertFieldFormat,
                // updateRealWeight,
                updateRealTimes,
              } = response.data || {}
              let dataUniqueFields =
                (response.data.dataUniqueFields &&
                  response.data.dataUniqueFields.split(',')) ||
                []

              const updateRealTimesArr =
                updateRealTimes && JSON.parse(updateRealTimes).length > 0
                  ? JSON.parse(updateRealTimes)
                  : cloneDeep(DEFAULT_UPDATE)
              const arr = updateRealTimesArr.map((item) => {
                return { ...item, id: uuidv1() }
              })

              this.configData = {
                dataSetNameCh,
                dataSetNameEn,
                dataSetCode,
                businessField,
                businessFieldFormat,
                businessFieldWeight,
                primaryKeyUnique,
                primaryKeyUniqueWeight,
                dataUniqueWeight,
                dataUniqueFields,
                createTime,
                updateTime,
                // updateRealField,
                // updateRealFieldFormat,
                // updateRealInsertField,
                // updateRealInsertFieldFormat,
                // updateRealWeight,
                updateRealTimes: arr,
              }

              // 字段级指标信息表格数据
              this.fieldConfigList = response.data.fieldConfigList || []
              this.fieldConfigListFilter = this.fieldConfigList
              this.fieldTableData = this.fieldConfigListFilter.slice(
                (this.page.currentpage - 1) * this.page.pagesize,
                this.page.currentpage * this.page.pagesize
              )
              this.page.total = this.fieldConfigListFilter.length
            }
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 前端分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.fieldTableData = this.fieldConfigListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.fieldTableData = this.fieldConfigListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    // 搜索
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.fieldConfigListFilter = this.fieldConfigList
        this.resetTable(this.fieldConfigListFilter)
      } else {
        this.fieldConfigListFilter = this.fieldConfigList.filter((item) => {
          if (
            (item.fieldNameCh && item.fieldNameCh.indexOf(val) > -1) ||
            (item.fieldNameEn && item.fieldNameEn.indexOf(val) > -1) ||
            (item.sameName && item.sameName.indexOf(val) > -1)
          ) {
            return item
          }
        })
        this.resetTable(this.fieldConfigListFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.fieldTableData = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = array.length
    },
    // // 行合并
    // objectSpanMethod({ row, column, rowIndex, columnIndex }) {
    //   if (columnIndex === 1 || columnIndex === 2 || columnIndex === 3) {
    //     let _row = this.filterData()[rowIndex]
    //     let _col = _row > 0 ? 1 : 0
    //     return {
    //       rowspan: _row,
    //       colspan: _col
    //     }
    //   }
    // },
    // filterData() {
    //   let spanOneArr = []
    //   let cancatOne = 0
    //   this.fieldTableData.forEach((item, index, arr) => {
    //     if(index == 0) {
    //       spanOneArr.push(1)
    //     } else {
    //       if(item.fieldNameEn === arr[index - 1].fieldNameEn) {
    //         spanOneArr[cancatOne] += 1
    //         spanOneArr.push(0)
    //       } else {
    //         spanOneArr.push(1)
    //         cancatOne = index
    //       }
    //     }
    //   })
    //   return spanOneArr
    // },
    // 指标选择后，回填规则、权重
    quotaChange(val, row, quotaItem, quotaIndex) {
      let quotaObj = {}
      if (!!val) {
        quotaObj = this.quotaList.filter((item) => item.name === val)[0] || {}
        Object.assign(row.quotas[quotaIndex], quotaObj)
      } else {
        Object.assign(row.quotas[quotaIndex], {
          firstClassification: null,
          firstClassificationCh: null,
          memo: null,
          name: null,
          quotaId: null,
          rule: null,
          ruleContent: null,
          ruleId: null,
          ruleName: null,
          weight: null,
          ruleStr: null,
          sameId: null,
          sameName: null,
          secondClassification: null,
          secondClassificationCh: null,
        })
      }
    },

    // 规则描述选择后，回填codeId 、codetext
    codeTableChange(val, row, quotaItem, quotaIndex) {
      let ruleObj = {}
      if (!!val) {
        ruleObj =
          this.ruleList.filter((item) =>
            item.codetext
              ? `${item.codeId}(${item.codetext})`
              : item.codeId === val
          )[0] || {}
      }
      this.$set(row.quotas[quotaIndex], 'codeId', ruleObj.codeId || null)
      this.$set(row.quotas[quotaIndex], 'codetext', ruleObj.codetext || null)
    },

    handleView(row) {
      this.dialogVisible = true
      let { ruleName, memo } = row
      let { logicalOperator, ruleItems } = row.rule || {}
      this.ruleData = { ruleName, memo, logicalOperator, ruleItems }
    },
    handleAdd(row) {
      row.quotas.push({
        name: '',
        quotaId: '',
        ruleContent: '',
        weight: '',
      })
    },
    handleDeleteRow(row, index) {
      row.quotas.splice(index, 1)
    },
    // 接入及时性指标 业务时间字段change
    businessFieldChange(val) {
      if (!val) {
        this.configData.businessFieldFormat = ''
        this.configData.businessFieldWeight = ''
        return
      }
      if (!this.configData.businessFieldFormat) {
        this.configData.businessFieldFormat = 'yyyy-MM-dd HH:mm:ss'
      }
      if (!this.configData.businessFieldWeight) {
        this.getDefaultWeightByField('INCEPT_REALTIME').then((res) => {
          this.configData.businessFieldWeight = res
        })
      }
    },
    // 主键唯一性指标 数据集字段change
    primaryKeyUniqueChange(val) {
      if (!val) {
        this.configData.primaryKeyUniqueWeight = ''
        return
      }
      if (!this.configData.primaryKeyUniqueWeight) {
        this.getDefaultWeightByField('PRIMARY_KEY_UNIQUENESS').then((res) => {
          this.configData.primaryKeyUniqueWeight = res
        })
      }
    },
    // 数据唯一性指标 数据集字段change
    dataUniqueFieldsChange(val) {
      if (!val || val.length == 0) {
        this.configData.dataUniqueWeight = ''
        return
      }
      if (!this.configData.dataUniqueWeight) {
        this.getDefaultWeightByField('DATA_UNIQUENESS').then((res) => {
          this.configData.dataUniqueWeight = res
        })
      }
    },
    dataUniqueFieldsClear() {
      this.configData.dataUniqueFields = []
      this.configData.dataUniqueWeight = ''
    },

    // 获取指标下拉数据
    getListForConfiging(query) {
      this.loadingSelect = true
      let params = {
        currentPage: 1,
        pageSize: 500,
        searchVal: query || '',
        sortName: 'update_time',
        sortOrder: 'desc',
        secondClassificationFilter:
          'ATTRIBUTE_COMPLETENESS,FORMAT_VALIDITY,RANGE_VALIDITY,LOGICAL_VALIDITY,BUSINESS2',
        weightFilter: '',
        status: '',
        ids: '',
      }
      return new Promise((resolve, reject) => {
        getListForConfiging(params)
          .then((response) => {
            this.quotaList = [...response.data.list]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },

    // 规则描述下拉
    getCodeTableList(query) {
      this.loadingSelect = true
      let params = {
        searchVal: query || '',
      }
      return new Promise((resolve, reject) => {
        getCodeTable(params)
          .then((response) => {
            this.ruleList = response.data || []

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },

    // 获取权重
    quotaGetWeight() {
      return new Promise((resolve, reject) => {
        quotaGetWeight()
          .then((response) => {
            this.weightList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 表级指标信息中，通过选择的指标字段获取权重
    getDefaultWeightByField(secondClassificationFilter) {
      let params = {
        currentPage: 1,
        pageSize: 500,
        searchVal: '',
        sortName: 'update_time',
        sortOrder: 'desc',
        secondClassificationFilter: secondClassificationFilter,
        weightFilter: '',
        status: '',
        ids: '',
      }
      return new Promise((resolve, reject) => {
        quotaGetList(params)
          .then((response) => {
            resolve(
              (response.data &&
                response.data.list &&
                response.data.list[0].weight) ||
                5
            )
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 保存
    handleSave() {
      this.loading = true
      let params = {
        knowledgeId: this.$route.query.knowledgeId,
      }

      const { updateRealTimes } = this.configData
      const updateArr = updateRealTimes.map((item) => {
        const { id, ...resetParmas } = item
        return resetParmas
      })

      Object.assign(params, this.configData, {
        fieldConfigList: this.fieldConfigList,
        dataUniqueFields:
          this.configData.dataUniqueFields.length > 0
            ? this.configData.dataUniqueFields.join(',')
            : '',
        updateRealTimes: JSON.stringify(updateArr),
      })

      return new Promise((resolve, reject) => {
        knowledgeSaveOrUpdate(params)
          .then((response) => {
            this.loading = false
            this.$message.success('保存成功')
            // 关闭页面，返回任务列表
            setTimeout(() => {
              this.$bus.$emit('closeSelectedTag', this.$route)
              this.$router.push({
                name: 'knowledgeBase',
                query: {
                  addTask: uuidv1(),
                },
              })
            }, 100)

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    // 取消（关闭此tab页）
    closeTab() {
      this.$confirm('取消会放弃已编辑内容, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          setTimeout(() => {
            this.$bus.$emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';
</style>

<style lang="scss" scoped>
.knowledge-base-config {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  overflow: scroll;
  .btn-header {
    position: absolute;
    right: 16px;
    top: 10px;
  }
  .config-box {
    padding: 10px 15px;
    background-color: #ffffff;
    position: relative;
    &:nth-of-type(1) {
      border-radius: 4px 4px 0 0;
    }
    &:nth-of-type(3) {
      border-radius: 0 0 4px 4px;
    }
  }

  .sub-title {
    height: 30px;
    line-height: 30px;
    padding-left: 15px;
    margin: 5px 0 8px 0;
    font-size: 14px;
    color: #141736;
  }
  .el-icon-view {
    margin-left: 10px;
  }
  :deep(.el-table .cell){
    padding-top: 4px;
    padding-bottom: 4px;
  }
  .objectSpan {
    height: 28px;
    line-height: 28px;
  }
  .objectLine {
    height: 1px;
    background-color: #dbdce1;
    margin: 5px -15px;
  }
}
</style>
