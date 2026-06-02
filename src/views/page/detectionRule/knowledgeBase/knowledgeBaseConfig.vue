<template>
  <div>
    <div class="container base-config-box">
      <div class="config-wrap">
        <el-form
          :model="ruleForm"
          :inline="true"
          :rules="rules"
          inline-message
          label-width="95px"
          ref="ruleForm"
          size="small"
        >
          <el-form-item label="引用预配规则" prop="tableNameZh" inline-message>
            <simple-tooltip
              message="未配置过的数据"
              style="font-size: 12px; color: #303133; margin-left: 8px"
            ></simple-tooltip>
            <el-select
              v-model="ruleForm.tableNameZh"
              filterable
              clearable
              remote
              value-key="tableNameZh"
              :remote-method="remoteMethodDataName"
              @focus="remoteMethodDataName(ruleForm.tableNameZh, '')"
              @change="dataNameValueChange"
              @clear="clearTable"
              :loading="loading"
              placeholder="请选择数据名称"
              size="small"
              style="width: 250px"
            >
              <el-option
                v-for="item in dataNameOptions"
                :key="item.objectId"
                :label="item.objectName"
                :value="item.objectId"
              ></el-option>
            </el-select>
          </el-form-item>
          <div class="first mb-m">
            <span class="label-name">英文表名：</span>
            <span>{{ tableNameEn }}</span>
          </div>
          <div class="config-item">
            <div class="title">
              实时检测配置（该配置对未入库前实时接入数据进行检测有效）
            </div>
            <div class="content">
              <div>
                <el-checkbox v-model="ruleForm.recordCompletion"
                  >记录完整性</el-checkbox
                >
                <simple-tooltip
                  style="font-size: 12px; color: #303133; margin-left: 8px"
                  message="数据读取前后记录数是否一致"
                ></simple-tooltip>
              </div>
              <div>
                <el-checkbox
                  v-model="ruleForm.timed"
                  style="margin-top: 6px"
                  @change="timedChange"
                  >接入及时性</el-checkbox
                >
                <simple-tooltip
                  style="font-size: 12px; color: #303133; margin-left: 8px"
                  message="数据业务时间与当前检测时间对比"
                ></simple-tooltip>
                <el-form-item prop="inceptRealTimeFieldNameEn">
                  <div class="second">
                    <span class="label-name">数据业务时间字段：</span>
                    <el-select
                      v-model="ruleForm.inceptRealTimeFieldNameEn"
                      clearable
                      value-key="inceptRealTimeFieldNameEn"
                      placeholder="请选择数据业务时间字段"
                      style="width: 250px"
                      :disabled="!ruleForm.timed"
                      @focus="selectFocus"
                    >
                      <el-option
                        v-for="(item, index) in businessTimeOptions"
                        :key="index"
                        :label="item.fieldNameEn"
                        :value="item.fieldNameEn"
                      ></el-option>
                    </el-select>
                  </div>
                </el-form-item>
                <el-form-item prop="inceptRealTimeFieldFormat">
                  <div class="second">
                    <span class="label-name">时间字段格式：</span>
                    <el-select
                      v-model="ruleForm.inceptRealTimeFieldFormat"
                      clearable
                      value-key="inceptRealTimeFieldFormat"
                      placeholder="请选择时间字段格式"
                      style="width: 250px"
                      :disabled="!ruleForm.timed"
                    >
                      <el-option
                        v-for="item in timeFieldOptions"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </div>
                </el-form-item>
              </div>
            </div>
          </div>
          <div class="config-item">
            <div class="title">
              离线检测配置（该配置对入库后表中数据进行检测时生效）
            </div>
            <div>
              <el-checkbox
                v-model="ruleForm.unique"
                style="margin-top: 6px"
                @change="uniqueChange"
                >主键唯一性</el-checkbox
              >
              <simple-tooltip
                message="数据的主键属性值应确保唯一，不允许重复"
                style="font-size: 12px; color: #303133; margin-left: 8px"
              ></simple-tooltip>
              <el-form-item prop="primaryKey">
                <el-select
                  v-model="ruleForm.primaryKey"
                  clearable
                  value-key="primaryKey"
                  placeholder="请选择主键唯一性字段"
                  size="small"
                  :disabled="!ruleForm.unique"
                  style="width: 250px; margin-left: 10px"
                  @focus="selectUniqueFocus"
                >
                  <el-option
                    v-for="(item, index) in uniqueFieldOptions"
                    :key="index"
                    :label="item.fieldNameEn"
                    :value="item.fieldNameEn"
                  ></el-option>
                </el-select>
              </el-form-item>
            </div>
          </div>
        </el-form>
      </div>
      <div class="config-table">
        <div class="field-search mb-m">
          <simple-search
            @suggestions="fieldsSuggestion"
            placehodlerContent="请输入字段中/英文名或数据元内部标识符"
            @search="fieldSearch"
            @handleEnterKey="fieldSearch"
          ></simple-search>
        </div>
        <el-table
          class="my-table"
          border
          ref="dataQualityConfigTable"
          :data="dataQualityTableData"
          tooltip-effect="light"
          size="small"
          :height="tableHeight"
          v-loading="configTableLoading"
          @cell-click="selectAttributeCompletion"
          @filter-change="filterChange"
        >
          <el-table-column
            prop="seq"
            label="序号"
            min-width="50"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="fieldNameEn"
            align="center"
            show-overflow-tooltip
            label="字段英文名"
          ></el-table-column>
          <el-table-column
            prop="fieldNameZh"
            align="center"
            show-overflow-tooltip
            label="字段中文名"
          ></el-table-column>
          <el-table-column
            prop="fieldId"
            align="center"
            show-overflow-tooltip
            label="数据元内部标识符"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="wordName"
            align="center"
            show-overflow-tooltip
            label="语义类型"
            columnKey="wordName"
            :filters="[
              { text: '空', value: 'null' },
              { text: '非空', value: 'notNull' },
            ]"
          ></el-table-column>
          <el-table-column
            min-width="140"
            align="center"
            prop="attributeCompletion"
            :filters="[
              { text: '已勾选', value: true },
              { text: '未勾选', value: false },
            ]"
            columnKey="attributeCompletion"
          >
            <template slot="header" slot-scope="scope">
              <span @click="stopProp">
                <el-checkbox
                  v-model="attributeCompletionSelectAll"
                  @change="selectAllCompletion"
                />
                属性完整性</span
              >
            </template>
            <template slot-scope="scope">
              <el-checkbox
                v-model="scope.row.attributeCompletion"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            min-width="130"
            align="center"
            prop="fieldUniqueness"
            columnKey="fieldUniqueness"
            :filters="[
              { text: '已勾选', value: true },
              { text: '未勾选', value: false },
            ]"
          >
            <template slot="header" slot-scope="scope">
              <span @click="stopProp">
                <el-checkbox
                  v-model="fieldUniquenessSelectAll"
                  @change="selectAllFieldUniqueness"
                />
                数据唯一性</span
              >
            </template>
            <template slot-scope="scope">
              <el-checkbox v-model="scope.row.fieldUniqueness"></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            min-width="130"
            prop="ruleConfigId"
            label="检测规则"
            align="center"
            width="180px"
            columnKey="ruleConfigId"
            :filters="[
              { text: '空', value: 'null' },
              { text: '非空', value: 'notNull' },
            ]"
          >
            <template slot-scope="scope">
              <el-select
                v-model="scope.row.regularName"
                placeholder="请选择"
                size="mini"
                filterable
                clearable
                remote
                reserve-keyword
                :remote-method="
                  (query) => {
                    handleRegex(query, scope.row)
                  }
                "
                @focus.stop="handleRegex(scope.row.regularName, scope.row)"
                @change="selectEffectivenessTrigger(scope.row)"
              >
                <el-option
                  v-for="(item, index) in effectivenessRuleOptions"
                  :key="index"
                  :label="item"
                  :value="item"
                ></el-option>
              </el-select>
            </template>
          </el-table-column>

          <el-table-column
            prop="formatValidityMemo"
            align="center"
            label="格式有效性"
          >
            <template slot-scope="scope">
              <el-popover
                placement="top"
                trigger="hover"
                v-if="
                  scope.row.formatValidity != '' &&
                  scope.row.formatValidity != '-'
                "
                :content="scope.row.formatValidity"
              >
                <span
                  style="overflow: hidden; white-space: nowrap"
                  slot="reference"
                  >{{ scope.row.formatValidityMemo }}</span
                >
              </el-popover>
              <span v-else style="overflow: hidden; white-space: nowrap">{{
                scope.row.formatValidityMemo
              }}</span>
            </template>
          </el-table-column>

          <el-table-column
            prop="rangeValidityMemo"
            align="center"
            label="值域有效性"
          >
            <template slot-scope="scope">
              <el-popover
                placement="top"
                width="400"
                trigger="hover"
                v-if="
                  scope.row.rangeValidity != '' &&
                  scope.row.rangeValidity != '-'
                "
              >
                <el-input
                  class="noborder-area"
                  type="textarea"
                  :autosize="{ minRows: 2, maxRows: 3 }"
                  maxlength="512"
                  placeholder="空内容"
                  v-model="scope.row.rangeValidity"
                />
                <el-input
                  class="noborder-area"
                  type="textarea"
                  maxlength="512"
                  :autosize="{ minRows: 2, maxRows: 3 }"
                  placeholder="空内容"
                  v-model="scope.row.rangeValidityMemo"
                />
                <span
                  style="overflow: hidden; white-space: nowrap"
                  slot="reference"
                  >{{ scope.row.rangeValidityMemo }}</span
                >
              </el-popover>
              <span v-else style="overflow: hidden; white-space: nowrap">{{
                scope.row.rangeValidityMemo
              }}</span>
            </template>
          </el-table-column>

          <el-table-column
            prop="logicValidityMemo"
            align="center"
            label="逻辑有效性"
          >
            <template slot-scope="scope">
              <el-popover
                placement="top"
                width="400"
                trigger="hover"
                v-if="
                  scope.row.logicValidity != '' &&
                  scope.row.logicValidity != '-'
                "
              >
                <el-input
                  class="noborder-area"
                  type="textarea"
                  :autosize="{ minRows: 2, maxRows: 3 }"
                  maxlength="512"
                  placeholder="空内容"
                  v-model="scope.row.logicValidity"
                />
                <el-input
                  class="noborder-area"
                  type="textarea"
                  maxlength="512"
                  :autosize="{ minRows: 2, maxRows: 3 }"
                  placeholder="空内容"
                  v-model="scope.row.logicValidityMemo"
                />
                <span
                  style="overflow: hidden; white-space: nowrap"
                  slot="reference"
                  >{{ scope.row.logicValidityMemo }}</span
                >
              </el-popover>
              <span v-else style="overflow: hidden; white-space: nowrap">{{
                scope.row.logicValidityMemo
              }}</span>
            </template>
          </el-table-column>

          <el-table-column
            prop="codeValueTable"
            show-overflow-tooltip
            align="center"
            label="码表检测"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.codeValueTable }}</span>
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right; margin: 10px 0"
          :current-page="currentPage"
          :page-size="pageSize"
          :page-sizes="pageSizes"
          :total="totalCount"
          layout="total, sizes,prev, pager, next, jumper"
        ></el-pagination>
      </div>
      <div class="tab-btn">
        <el-button v-if="focusOn" size="small" @click="focusOnHandle"
          >已关注</el-button
        >
        <el-button v-else size="small" @click="focusOnHandle"
          >重点关注</el-button
        >
        <el-button size="small" @click="openAlarmSettingDialog"
          >告警设置</el-button
        >
        <el-button size="small" @click="closeTab">取消</el-button>
        <el-button size="small" @click="saveQualityConfigContent('ruleForm')"
          >保存</el-button
        >
      </div>
    </div>
    <div class="my-dialog">
      <el-dialog
        title="告警设置"
        :visible.sync="alarmDialogVisible"
        :close-on-click-modal="false"
        width="60%"
      >
        <div
          :style="{
            maxHeight: dialogHeight,
            overflowY: 'auto',
          }"
        >
          <StandTableRuleAlarm
            @childrenVisable="childrenVisable"
            @alarmID="alarmID"
          />
        </div>
      </el-dialog>
    </div>

    <div class="my-dialog rule-dialog-box">
      <el-dialog
        top="30px"
        title="编辑"
        :visible.sync="dialogFormVisible"
        @close="closeDialog('ruleLabForm')"
        :close-on-click-modal="false"
        style="width: 700px; margin: 0px auto"
      >
        <el-form
          :model="form"
          :style="{
            maxHeight: dialogHeight,
            overflowY: 'auto',
          }"
          ref="ruleLabForm"
          size="small"
          :rules="formRules"
        >
          <el-form-item
            label="规则ID"
            :label-width="formLabelWidth"
            prop="ruleConfigId"
            v-if="false"
          />
          <el-form-item
            label="规则名称"
            maxlength="256"
            :label-width="formLabelWidth"
            prop="regularName"
          >
            <el-input
              v-model="form.regularName"
              disabled
              placeholder="请输入内容"
              style="width: 510px"
            />
            <div v-if="notice" style="font-size: 12px; color: #f56c6c">
              此规则名已经存在,请修改规则名称
            </div>
          </el-form-item>
          <el-form-item
            label="中文语义名称"
            :label-width="formLabelWidth"
            prop="wordName"
          >
            <el-select
              v-model="form.wordName"
              value-key="wordName"
              filterable
              clearable
              placeholder="请选择中文语义名称"
              remote
              :remote-method="remoteMethodCH"
              @focus="remoteMethodCH(form.wordName)"
              :loading="loading1"
              style="width: 510px"
              @change="semanticsNameCHChange"
            >
              <el-option
                v-for="(item, index) in semanticsNameCHList"
                :key="index"
                :label="item.wordname"
                :value="item.sameid"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="关联码表元素ID"
            :label-width="formLabelWidth"
            prop="codeValueTable"
          >
            <el-select
              v-model="form.codeValueTable"
              clearable
              value-key="codeValueTable"
              filterable
              placeholder="请选择关联码表元素ID"
              :loading="loading2"
              style="width: 510px"
              remote
              :remote-method="remoteMethodCode"
              @focus="remoteMethodCode(form.codeValueTable)"
            >
              <el-option
                v-for="(item, index) in codeValueList"
                :key="index"
                :label="item.key + '(' + item.valueStr + ')'"
                :value="item.key + '(' + item.valueStr + ')'"
              >
                <span style="float: left">{{ item.key }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{
                  item.valueStr
                }}</span>
              </el-option>
            </el-select>
          </el-form-item>

          <el-table
            class="my-table"
            border
            :data="form.assessData"
            tooltip-effect="light"
            size="small"
            style="width: 100%"
          >
            <el-table-column
              prop="assessName"
              label="评估要求"
              align="center"
              width="100px"
            />
            <el-table-column prop="rule" label="检测规则" align="center">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'assessData.' + scope.$index + '.rule'"
                  :rules="formRules.rule"
                >
                  <el-input
                    class="noborder-area"
                    type="textarea"
                    :autosize="{ minRows: 2, maxRows: 3 }"
                    maxlength="512"
                    placeholder="请填写检测规则"
                    v-model="scope.row.rule"
                  />
                </el-form-item>
              </template>
            </el-table-column>

            <el-table-column prop="rulememo" label="描述" align="center">
              <template slot-scope="scope">
                <el-form-item
                  :prop="'assessData.' + scope.$index + '.rulememo'"
                  :rules="formRules.rulememo"
                >
                  <el-input
                    class="noborder-area"
                    type="textarea"
                    maxlength="512"
                    :autosize="{ minRows: 2, maxRows: 3 }"
                    placeholder="请填写规则描述"
                    v-model="scope.row.rulememo"
                  ></el-input>
                </el-form-item>
              </template>
            </el-table-column>
          </el-table>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button
            class="footer-btn-submit"
            type="primary"
            @click="submit('ruleLabForm')"
            >保 存</el-button
          >
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import isEqual from 'lodash/isEqual'
import { ElMessage as Message } from 'element-plus'
import {
  getQualityTableInfo,
  getTableFields,
  getDateFormat,
  saveOrUpdateConfig,
  updateTask,
  getDataQualityKonwledgeList,
} from '@/api/dataQualityKnowledge'
import {
  regularInfoList,
  addOrModifyRegular,
  deleteRegular,
  getSemantemeName,
  regularNameList,
  getCodeValueList,
  getFieldIDList,
  checkRegularName,
  updateRelateTask,
} from '@/api/rule'

import simpleToolTip from '@/components/commons/tooltip'
import { regularNameByFieldInfo, getRegularInfoByName } from '@/api/rule'
import StandTableRuleAlarm from './StandTableRuleAlarm'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
export default {
  name: 'knowledgeBaseConfig',
  components: {
    SimpleSearch,
    SimpleButton,
    StandTableRuleAlarm,
    'simple-tooltip': simpleToolTip,
  },
  data() {
    var validateTimeField = (rule, value, callback) => {
      if (this.ruleForm.timed) {
        if (value == '' || value == null) {
          callback(new Error('请选择时间字段格式'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    var validateBusinessTime = (rule, value, callback) => {
      if (this.ruleForm.timed) {
        if (value == '' || value == null) {
          callback(new Error('请选择数据业务时间字段'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    var validateUniqueField = (rule, value, callback) => {
      if (this.ruleForm.unique) {
        if (value == '' || value == null) {
          callback(new Error('请选择主键唯一性字段'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    var checkCodeValueTableDisable = (rule, value, callback) => {
      let checkResult
      if (value == '-' || value == '' || value == null || value == undefined) {
        checkResult = false
        if (
          this.form.assessData[0].rule == '-' ||
          this.form.assessData[0].rule == '' ||
          this.form.assessData[0].rule == null ||
          this.form.assessData[0].rule == undefined
        ) {
          if (
            this.form.assessData[1].rule == '-' ||
            this.form.assessData[1].rule == '' ||
            this.form.assessData[1].rule == null ||
            this.form.assessData[1].rule == undefined
          ) {
            if (
              this.form.assessData[2].rule == '-' ||
              this.form.assessData[2].rule == '' ||
              this.form.assessData[2].rule == null ||
              this.form.assessData[2].rule == undefined
            ) {
              checkResult = true
            }
          }
        }
        if (checkResult) {
          callback(new Error('关联码表元素ID和有效性设置二选一'))
          return
        }
      } else {
        checkResult = true
        if (
          this.form.assessData[0].rule == '-' ||
          this.form.assessData[0].rule == '' ||
          this.form.assessData[0].rule == null ||
          this.form.assessData[0].rule == undefined
        ) {
          if (
            this.form.assessData[1].rule == '-' ||
            this.form.assessData[1].rule == '' ||
            this.form.assessData[1].rule == null ||
            this.form.assessData[1].rule == undefined
          ) {
            if (
              this.form.assessData[2].rule == '-' ||
              this.form.assessData[2].rule == '' ||
              this.form.assessData[2].rule == null ||
              this.form.assessData[2].rule == undefined
            ) {
              checkResult = false
            }
          }
        }
        if (checkResult) {
          callback(new Error('关联码表元素ID和有效性设置二选一'))
          return
        }
      }
      callback()
    }
    return {
      currentEditRow: {},
      semanticsNameCHList: [],
      codeValueList: [],
      formLabelWidth: '110px',
      form: {
        codeValueTable: '',
        regularName: '',
        wordName: '',
        sameId: '',
        assessData: [],
      },
      formRules: {
        regularName: [
          { required: true, message: '请输入规则名', trigger: 'blur' },
        ],
        wordName: [
          { required: true, message: '请选择中文语义名称', trigger: 'change' },
        ],
        rule: [{ required: false, message: '请输入检测规则', trigger: 'blur' }],
        rulememo: [
          { required: false, message: '请输入规则描述', trigger: 'blur' },
        ],
        codeValueTable: [
          {
            required: false,
            validator: checkCodeValueTableDisable,
            trigger: 'blur',
          },
        ],
      },
      ruleForm: {
        tableNameZh: '',
        recordCompletion: false,
        timed: false,
        inceptRealTimeFieldFormat: '',
        inceptRealTimeFieldNameEn: '',
        unique: false,
        primaryKey: '',
      },
      dialogFormVisible: false,
      rules: {
        tableNameZh: [
          { required: true, message: '请选择数据名称', trigger: 'change' },
        ],
        inceptRealTimeFieldNameEn: [
          { validator: validateBusinessTime, trigger: 'change' },
        ],
        inceptRealTimeFieldFormat: [
          { validator: validateTimeField, trigger: 'change' },
        ],
        primaryKey: [{ validator: validateUniqueField, trigger: 'change' }],
      },
      alarmDialogVisible: false,
      dataNameOptions: [],
      businessTimeOptions: [],
      timeFieldOptions: [],
      uniqueFieldOptions: [],
      loading: false,
      configTableLoading: false,
      dataQualityConfigList: [], //后台返回的所有的数据
      dataQualityFilterList: [], //过滤条件过滤后的数据
      dataQualityTableData: [], //前端展示的数据
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      totalCount: 20,
      effectivenessRuleOptions: [],
      attributeCompletionSelectAll: false,
      fieldUniquenessSelectAll: false,
      operateType: '',
      focusOn: false, // 是否关注
      alarmId: '',
      configUser: '',
      id: '',
      userId: '',
      objectId: '',
      tableId: '',
      tableNameEn: '',
      tableNameZh: '',
      saveFlag: false,
      loading2: false,
      loading1: false,
      notice: false,
      sameWordFilter: [],
      attributeCompletionFilter: [],
      fieldUniquenessFilter: [],
      regularFilter: [],
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  methods: {
    stopProp(e) {
      console.log('e:', e)
      e.stopPropagation()
    },
    attributeCompletionSortMethod(row, index) {
      if (row.attributeCompletion == true) {
        return 1
      } else {
        return 0
      }
    },
    semanticsNameCHChange(value) {
      this.form.sameId = value
      if (value) {
        if (this.form.regularName == '') {
          this.semanticsNameCHList.forEach((element) => {
            if (element.sameid == value) {
              this.form.regularName = element.wordname
              this.form.wordName = element.wordname
            }
          })
          this.$nextTick(() => {
            this.$refs.ruleLabForm.clearValidate('regularName')
          })
        }
      }
    },
    submit(formName) {
      let _this = this
      _this.$refs[formName].validate((valid) => {
        if (valid) {
          _this.form.formatValidity = _this.form.assessData[0].rule
          _this.form.rangeValidity = _this.form.assessData[1].rule
          _this.form.logicValidity = _this.form.assessData[2].rule

          _this.form.formatValidityMemo = _this.form.assessData[0].rulememo
          _this.form.rangeValidityMemo = _this.form.assessData[1].rulememo
          _this.form.logicValidityMemo = _this.form.assessData[2].rulememo
          let params = { ..._this.form, fieldNameZH: _this.form.fieldNameZH }
          return new Promise((resolve, reject) => {
            addOrModifyRegular(params)
              .then((response) => {
                _this.$refs[formName].resetFields()

                _this.currentEditRow.formatValidity = params.formatValidity
                _this.currentEditRow.rangeValidity = params.rangeValidity
                _this.currentEditRow.logicValidity = params.logicValidity
                _this.currentEditRow.formatValidityMemo =
                  params.formatValidityMemo
                _this.currentEditRow.rangeValidityMemo =
                  params.rangeValidityMemo
                _this.currentEditRow.logicValidityMemo =
                  params.logicValidityMemo
                _this.$set(
                  _this.dataQualityConfigList,
                  _this.currentEditRow.seq - 1,
                  _this.currentEditRow
                )

                _this.dialogFormVisible = false
              })
              .catch((error) => {
                _this.dialogFormVisible = false
                reject(error)
              })
          })
        }
      })
    },
    handleOneRowEdit(rowData) {
      if (rowData.ruleConfigId == null || rowData.ruleConfigId == '') {
        return
      }
      this.dialogFormVisible = true
      this.currentEditRow = rowData
      this.form = JSON.parse(JSON.stringify(rowData))
      getRegularInfoByName({
        regularName: rowData.regularName,
      }).then((response) => {
        this.form.codeValueTable = response.data.codeValueTable
        this.form.sameId = response.data.sameId
        this.form.wordName = response.data.wordName
        let tabledata = [
          {
            assessName: '格式有效性',
            rule: rowData.formatValidity,
            rulememo: rowData.formatValidityMemo,
          },
          {
            assessName: '值域有效性',
            rule: rowData.rangeValidity,
            rulememo: rowData.rangeValidityMemo,
          },
          {
            assessName: '逻辑有效性',
            rule: rowData.logicValidity,
            rulememo: rowData.logicValidityMemo,
          },
        ]
        this.$set(this.form, 'assessData', tabledata)
        this.$set(this.form, 'codeValueTable', response.data.codeValueTable)
        this.$set(this.form, 'sameId', response.data.sameId)
        this.$set(this.form, 'wordName', response.data.wordName)
      })
    },
    remoteMethodCode(value) {
      //获取元素码值ID
      let _this = this
      _this.loading2 = true
      var sameId = ''
      if (_this.form.sameId) {
        sameId = _this.form.sameId
      }
      let params = {
        sameId: sameId,
        searchValue: value,
      }
      getCodeValueList(params)
        .then((response) => {
          _this.loading2 = false
          _this.codeValueList = [...response.data]
        })
        .catch((error) => {
          _this.loading2 = false
        })
    },

    closeDialog(dd) {},
    remoteMethodCH(query) {
      let _this = this
      _this.loading1 = true
      let params = {
        searchValue: query,
      }
      getSemantemeName(params)
        .then((response) => {
          _this.loading1 = false
          _this.semanticsNameCHList = response.data
        })
        .catch((error) => {
          _this.loading1 = false
        })
    },
    filterChange(filters) {
      //重置
      if (Array.isArray(filters.attributeCompletion)) {
        this.attributeCompletionFilter = filters.attributeCompletion
      }
      if (Array.isArray(filters.wordName)) {
        this.sameWordFilter = filters.wordName
      }
      if (Array.isArray(filters.fieldUniqueness)) {
        this.fieldUniquenessFilter = filters.fieldUniqueness
      }
      if (Array.isArray(filters.ruleConfigId)) {
        this.regularFilter = filters.ruleConfigId
      }
      this.filterAll()
    },

    fieldsSuggestion(queryString, cb) {
      var resultList = []
      if (queryString == '' || this.dataQualityFilterList.length == 0) {
        cb(resultList)
      }

      this.dataQualityFilterList.forEach((item, i) => {
        if (
          item.fieldNameEn.toUpperCase().indexOf(queryString.toUpperCase()) !=
            -1 ||
          item.fieldNameZh.indexOf(queryString) != -1
        ) {
          var temp = {
            key: item.fieldNameEn,
            value: item.fieldNameZh,
          }
          resultList.push(temp)
        }
      })
      cb(resultList)
    },
    fieldSearch(key) {
      this.fieldNameZhFilter = key
      this.filterAll()
    },
    filterAll() {
      let _this = this
      this.dataQualityFilterList = this.dataQualityConfigList
        .filter((item, i) => {
          //过滤语义类型
          if (
            _this.sameWordFilter.length == 0 ||
            _this.sameWordFilter.length == 2
          ) {
            return true
          }
          return _this.sameWordFilter.indexOf('null') != -1
            ? item.sameId == null
            : item.sameId != null
        })
        .filter((item, i) => {
          //过滤属性完整性
          if (
            _this.attributeCompletionFilter.length == 0 ||
            _this.attributeCompletionFilter.length == 2
          ) {
            return true
          }
          return _this.attributeCompletionFilter.indexOf(false) != -1
            ? item.attributeCompletion == null ||
                item.attributeCompletion == false
            : item.attributeCompletion != null &&
                item.attributeCompletion == true
        })
        .filter((item, i) => {
          //过滤数据唯一性
          if (
            _this.fieldUniquenessFilter.length == 0 ||
            _this.fieldUniquenessFilter.length == 2
          ) {
            return true
          }
          return _this.fieldUniquenessFilter.indexOf(false) != -1
            ? item.fieldUniqueness == null || item.fieldUniqueness == false
            : item.fieldUniqueness != null && item.fieldUniqueness == true
        })
        .filter((item, i) => {
          //过滤检测规则
          if (
            _this.regularFilter.length == 0 ||
            _this.regularFilter.length == 2
          ) {
            return true
          }
          return _this.regularFilter.indexOf('null') != -1
            ? item.ruleConfigId == null || item.ruleConfigId == ''
            : item.ruleConfigId != null && item.ruleConfigId != ''
        })
        .filter((item, i) => {
          if (
            _this.fieldNameZhFilter != null &&
            _this.fieldNameZhFilter != ''
          ) {
            return (
              item.fieldNameZh == _this.fieldNameZhFilter ||
              item.fieldId == _this.fieldNameZhFilter ||
              item.fieldNameEn == _this.fieldNameZhFilter
            )
          }
          return true
        })
      this.currentPage = 1
      this.rePagination()
    },

    clearTable() {
      this.uniqueFieldOptions = []
      this.businessTimeOptions = []
      this.dataQualityConfigList = []
      this.dataQualityFilterList = []
      this.dataQualityTableData = []
      this.totalCount = 0
    },
    /** 远程搜索数据名称 */
    remoteMethodDataName(query, type) {
      let _this = this
      _this.loading = true
      let params = {
        searchValue: query,
      }
      getQualityTableInfo(params)
        .then((response) => {
          if (type == 'bill') {
            _this.dataNameOptions = response.data
            _this.ruleForm.tableNameZh = response.data[0].objectId
            _this.dataNameValueChange(_this.ruleForm.tableNameZh)
          } else {
            _this.dataNameOptions = response.data
            if (response.data.length == 0) {
              this.sendMessage(
                '无可用数据集，所有数据集已完成规则配置',
                'warning'
              )
            }
          }
          _this.loading = false
        })
        .catch((error) => {
          _this.loading = false
        })
    },
    /** 获取字段列表 */
    getTableFields(objectId) {
      let _this = this
      let params = {
        objectId: objectId,
      }
      getTableFields(params)
        .then((response) => {
          _this.uniqueFieldOptions = response.data.filter((item, i) => {
            return item.pkRecno > 0
          })
          _this.businessTimeOptions = response.data
          _this.dataQualityConfigList = response.data

          _this.dataQualityConfigList.forEach((element) => {
            element.dataCommonConfigId = this.id
            if (element.needValue == 1 || element.sameId != null) {
              element.attributeCompletion = true
            }
            if (element.md5Index != null && element.md5Index != '') {
              element.fieldUniqueness = true
            }
          })
          _this.dataQualityTableData = _this.dataQualityConfigList.slice(
            (_this.currentPage - 1) * _this.pageSize,
            _this.currentPage * _this.pageSize
          )
          _this.totalCount = response.data.length
          //需要将主键唯一性点上
          if (_this.uniqueFieldOptions.length > 0) {
            this.uniqueChange(true)
          } else {
            this.uniqueChange(false)
          }
          _this.dataQualityFilterList = _this.dataQualityConfigList
        })
        .catch((error) => {})
    },

    /** 获取时间字段列表 */
    getDateFormat() {
      getDateFormat()
        .then((response) => {
          var timeFieldOptionsResult = []
          var timeFieldOptions = response.data
          if (timeFieldOptions && timeFieldOptions.length > 0) {
            timeFieldOptions.forEach((element) => {
              let dataMap = {}
              dataMap['label'] = element
              dataMap['value'] = element
              timeFieldOptionsResult.push(dataMap)
            })
          }
          this.timeFieldOptions = timeFieldOptionsResult
        })
        .catch((error) => {})
    },
    /** 获取检测规则列表*/
    handleRegex(query, row) {
      let params = {
          currentValue: query,
          fieldNameEN: row.fieldName,
          fieldID: row.fieldId,
        },
        _this = this
      return new Promise((resolve, reject) => {
        regularNameByFieldInfo(params)
          .then((response) => {
            _this.effectivenessRuleOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取一系列*/
    getRegularInfoList(row) {
      getRegularInfoByName({
        regularName: row.regularName,
      }).then((response) => {
        this.$set(row, 'codeValueTable', response.data.codeValueTable)
        this.$set(row, 'formatValidity', response.data.formatValidity)
        this.$set(row, 'formatValidityMemo', response.data.formatValidityMemo)
        this.$set(row, 'logicValidity', response.data.logicValidity)
        this.$set(row, 'logicValidityMemo', response.data.logicValidityMemo)
        this.$set(row, 'rangeValidity', response.data.rangeValidity)
        this.$set(row, 'rangeValidityMemo', response.data.rangeValidityMemo)
        this.$set(row, 'ruleConfigId', response.data.ruleConfigId)
      })
    },
    /** 点击配置按钮弹出告警设置 */
    openAlarmSettingDialog() {
      this.alarmDialogVisible = true
      this.$nextTick(() => {
        this.$bus.$emit('alarmId', this.alarmId)
      })
    },
    childrenVisable(childrenVisable) {
      this.alarmDialogVisible = childrenVisable
    },
    alarmID(alarmID) {
      this.alarmId = alarmID
    },
    selectAttributeCompletion(row, column, cell, event) {
      if (event.target.tagName === 'INPUT') {
        return
      }
      let element
      this.dataQualityConfigList.forEach((e) => {
        if (e == row) {
          element = e
        }
      })
      if (column.property == 'fieldUniqueness') {
        //数据唯一性
        element.fieldUniqueness = element.fieldUniqueness
          ? !element.fieldUniqueness
          : true
      }
      if (column.property == 'attributeCompletion') {
        //属性完整性
        element.attributeCompletion = element.attributeCompletion
          ? !element.attributeCompletion
          : true
      }
      if (
        column.property == 'formatValidityMemo' ||
        column.property == 'logicValidityMemo' ||
        column.property == 'rangeValidityMemo' ||
        column.property == 'codeValueTable'
      ) {
        //弹出规则编辑界面
        this.handleOneRowEdit(row)
      }
    },
    updateTask() {
      var params = {
        alarmId: this.alarmId,
        configUser: this.configUser,
        focusOn: this.focusOn,
        id: this.id,
        inceptRealTimeFieldFormat: this.ruleForm.inceptRealTimeFieldFormat,
        inceptRealTimeFieldNameEn: this.ruleForm.inceptRealTimeFieldNameEn,
        objectId: this.objectId,
        origin: '',
        primaryKey: this.ruleForm.primaryKey,
        recordCompletion: this.ruleForm.recordCompletion,
        tableId: this.tableId,
        tableNameEn: this.tableNameEn,
        tableNameZh: this.tableNameZh,
        userId: this.userId,
        detectValiditys: this.dataQualityConfigList,
      }
      updateTask(JSON.stringify(params))
        .then(() => {
          this.saveFlag = false
          this.$router.push({ name: `detectionRule` })
        })
        .catch(() => {
          this.saveFlag = false
        })
    },
    /** 保存配置接口 */
    saveOrUpdateConfig() {
      var params = {
        alarmId: this.alarmId,
        configUser: this.configUser,
        focusOn: this.focusOn,
        id: this.id,
        inceptRealTimeFieldFormat: this.ruleForm.inceptRealTimeFieldFormat,
        inceptRealTimeFieldNameEn: this.ruleForm.inceptRealTimeFieldNameEn,
        objectId: this.objectId,
        origin: '',
        primaryKey: this.ruleForm.primaryKey,
        recordCompletion: this.ruleForm.recordCompletion,
        tableId: this.tableId,
        tableNameEn: this.tableNameEn,
        tableNameZh: this.tableNameZh,
        userId: this.userId,
        userName: this.userName,
        detectValiditys: this.dataQualityConfigList,
      }
      console.log(this.dataQualityConfigList)
      this.saveFlag = true
      saveOrUpdateConfig(JSON.stringify(params))
        .then((response) => {
          this.saveFlag = false
          this.$message.success('保存成功!')
          if (response.message == 'updateTask') {
            this.$confirm('是否要应用于已经配置的任务?', '提示', {
              confirmButtonText: '应用',
              cancelButtonText: '不了,谢谢',
              type: 'warning',
            })
              .then(() => {
                this.updateTask()
              })
              .catch(() => {
                this.$message({
                  type: 'info',
                  message: '已取消应用',
                })
              })
          }
          this.$router.push({ name: `detectionRule` })
        })
        .catch((error) => {
          reject(error)
        })
    },
    /** 数据名称改变 */
    dataNameValueChange(val) {
      this.objectId = val
      if (val == '') {
        this.tableNameEn = ''
        this.tableNameZh = ''
        this.tableId = ''
      } else {
        this.dataNameOptions.forEach((element) => {
          if (element.objectId == val) {
            this.tableNameEn = element.tableName
            this.tableId = element.tableId
            this.tableNameZh = element.objectName
          }
        })
      }
      this.ruleForm.recordCompletion = false
      this.ruleForm.timed = false
      this.ruleForm.inceptRealTimeFieldFormat = ''
      this.ruleForm.inceptRealTimeFieldNameEn = ''
      this.ruleForm.unique = false
      this.ruleForm.primaryKey = ''
      this.focusOn = false
      if (val !== '') {
        this.getTableFields(val)
      }
    },
    /** 接入及时性改变 */
    timedChange(val) {
      if (!val) {
        this.$refs['ruleForm'].clearValidate([
          'inceptRealTimeFieldNameEn',
          'inceptRealTimeFieldFormat',
        ])
        this.ruleForm.inceptRealTimeFieldNameEn = ''
        this.ruleForm.inceptRealTimeFieldFormat = ''
      } else {
        this.businessTimeOptions.forEach((element) => {
          // if(element.sameId == "LTIME") {
          //    this.ruleForm.inceptRealTimeFieldNameEn = element.fieldNameEn;
          //    this.ruleForm.inceptRealTimeFieldFormat = "TimeStamp(10)";
          // }
          if (element.fieldNameEn == 'CAPTURE_TIME') {
            this.ruleForm.inceptRealTimeFieldNameEn = element.fieldNameEn
            this.ruleForm.inceptRealTimeFieldFormat = 'TimeStamp(10)'
          }
        })
      }
    },
    /** 字段唯一性改变 */
    uniqueChange(val) {
      if (!val) {
        this.$refs['ruleForm'].clearValidate(['primaryKey'])
        this.ruleForm.primaryKey = ''
      } else {
        this.ruleForm.unique = true
        for (var i = 0; i < this.uniqueFieldOptions.length; i++) {
          if (
            this.uniqueFieldOptions[i].fieldNameEn.toUpperCase() == 'MD_ID' ||
            this.uniqueFieldOptions[i].fieldNameEn.toUpperCase() == 'SID'
          ) {
            this.ruleForm.primaryKey = this.uniqueFieldOptions[i].fieldNameEn
            return
          }
          if (this.uniqueFieldOptions[i].pkRecno == 1) {
            this.ruleForm.primaryKey = this.uniqueFieldOptions[i].fieldNameEn
          }
        }
      }
    },
    selectFocus() {
      if (this.ruleForm.timed) {
        if (this.ruleForm.tableNameZh == '') {
          this.sendMessage('请先选择数据名称', 'error')
        }
      }
    },
    selectUniqueFocus() {
      if (this.ruleForm.unique) {
        if (this.ruleForm.tableNameZh == '') {
          this.sendMessage('请先选择数据名称', 'error')
        }
      }
    },
    focusOnHandle() {
      this.focusOn = !this.focusOn
    },
    handleSizeChange(val) {
      this.pageSize = val
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.rePagination()
    },

    rePagination() {
      this.$forceUpdate()
      this.dataQualityTableData = this.dataQualityFilterList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
      this.totalCount = this.dataQualityFilterList.length
    },
    /** 属性完整性全选 */
    selectAllCompletion() {
      this.dataQualityFilterList.forEach((e) => {
        this.$set(e, 'attributeCompletion', this.attributeCompletionSelectAll)
      })
    },
    /** 数据唯一性全选  */
    selectAllFieldUniqueness() {
      this.dataQualityFilterList.forEach((e) => {
        this.$set(e, 'fieldUniqueness', this.fieldUniquenessSelectAll)
      })
    },
    /** 有效性检测规则 */
    selectEffectivenessTrigger(row) {
      if (row.regularName != '') {
        this.getRegularInfoList(row)
      } else {
        row.formatValidity = ''
        row.formatValidityMemo = ''
        row.logicValidity = ''
        row.logicValidityMemo = ''
        row.rangeValidity = ''
        row.rangeValidityMemo = ''
        row.codeValueTable = ''
        row.ruleConfigId = ''
      }
    },
    /** 保存 */
    saveQualityConfigContent(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (!this.saveFlag) {
            this.saveOrUpdateConfig()
          }
        } else {
          this.$message.error('请填写提示信息!')
          return false
        }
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
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
    uuid() {
      var s = []
      var hexDigits = '0123456789abcdef'
      for (var i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
      }
      s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = ''
      var uuid = s.join('')
      return uuid
    },
    getDataQualityKonwledgeList(tableId) {
      var _this = this
      let param = {
        currentPage: 1, //当前页
        pageSize: 20, //每页的大小
        searchValue: tableId, // 搜索
      }
      getDataQualityKonwledgeList(param)
        .then((response) => {
          if (
            response.data &&
            response.data.list &&
            response.data.list.length > 0
          ) {
            let dataQualityTestConfigFromStandard = response.data.list[0]
            this.backfillConfig(dataQualityTestConfigFromStandard)
            this.id = dataQualityTestConfigFromStandard.id
          }
        })
        .catch((error) => {})
    },
    // 回填
    backfillConfig(dataQualityTestConfig) {
      this.alarmId = dataQualityTestConfig.alarmId
      this.ruleForm.tableNameZh = dataQualityTestConfig.tableNameZh
      this.tableNameZh = this.ruleForm.tableNameZh
      this.tableNameEn = dataQualityTestConfig.tableNameEn
      this.ruleForm.recordCompletion = dataQualityTestConfig.recordCompletion
      this.ruleForm.recordCompletion = dataQualityTestConfig.recordCompletion
      this.ruleForm.inceptRealTimeFieldFormat =
        dataQualityTestConfig.inceptRealTimeFieldFormat
      this.ruleForm.inceptRealTimeFieldNameEn =
        dataQualityTestConfig.inceptRealTimeFieldNameEn
      if (
        this.ruleForm.inceptRealTimeFieldFormat !== null &&
        this.ruleForm.inceptRealTimeFieldFormat !== '' &&
        this.ruleForm.inceptRealTimeFieldNameEn !== null &&
        this.ruleForm.inceptRealTimeFieldNameEn !== ''
      ) {
        this.ruleForm.timed = true
      }
      this.ruleForm.primaryKey = dataQualityTestConfig.primaryKey
      if (
        this.ruleForm.primaryKey !== null &&
        this.ruleForm.primaryKey !== ''
      ) {
        this.ruleForm.unique = true
      }
      this.dataQualityConfigList = dataQualityTestConfig.detectValiditys
      this.dataQualityFilterList = this.dataQualityConfigList
      this.rePagination()

      this.attributeCompletionSelectAll = true
      this.fieldUniquenessSelectAll = true
      if (this.dataQualityConfigList.length < 1) {
        this.fieldUniquenessSelectAll = false
        this.attributeCompletionSelectAll = false
      }
      this.dataQualityConfigList.forEach((element) => {
        if (element.attributeCompletion == false) {
          this.attributeCompletionSelectAll = false
        }
        if (element.fieldUniqueness == false) {
          this.fieldUniquenessSelectAll = false
        }
      })

      this.objectId = dataQualityTestConfig.objectId
      this.tableId = dataQualityTestConfig.tableId
      this.totalCount = this.dataQualityConfigList.length
      this.uniqueFieldOptions = dataQualityTestConfig.detectValiditys.filter(
        (item, i) => {
          return item.pkRecno > 0
        }
      )

      this.businessTimeOptions = dataQualityTestConfig.detectValiditys
      this.focusOn = dataQualityTestConfig.focusOn
    },
    initConfigInfo() {
      if (
        sessionStorage.getItem('userName') == undefined ||
        sessionStorage.getItem('userName') == null
      ) {
        this.configUser = ''
      } else {
        this.configUser = sessionStorage.getItem('userName')
      }
      console.log('userName:' + this.configUser)
      if (
        sessionStorage.getItem('userId') == undefined ||
        sessionStorage.getItem('userId') == null
      ) {
        this.userId = ''
      } else {
        this.userId = sessionStorage.getItem('userId')
      }
      console.log('userId:' + this.userId)
      if (this.$route.query.id == undefined || this.$route.query.id == null) {
        this.id = ''
      } else {
        this.id = this.$route.query.id
      }
      this.operateType = this.$route.query.operateType
      if (this.operateType == 'update') {
        let dataQualityTestConfigFromList = JSON.parse(
          sessionStorage.getItem('dataQualityTestConfig')
        )
        this.backfillConfig(dataQualityTestConfigFromList)
      } else if (this.operateType == 'view') {
        this.tableId = this.$route.query.tableId
        this.getDataQualityKonwledgeList(this.tableId)
      } else if (this.operateType == 'new') {
        this.tableId = this.$route.query.tableId
        this.remoteMethodDataName(this.tableId, 'bill')
      }
      if (this.alarmId == '' || this.alarmId == null) {
        this.alarmId = this.uuid()
      }
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 420 + 'px'
    },
    dialogHeight: function () {
      return window.innerHeight - 190 + 'px'
    },
  },
  mounted() {
    this.initConfigInfo()
    this.getDateFormat()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.initConfigInfo()
      this.getDateFormat()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  beforeDestroy() {
    this.$bus.$off('alarmId')
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.container {
  margin: 15px;
  font-size: 12px;
  color: #606266;
  position: relative;
  .config-wrap {
    .label-name {
      line-height: 32px;
      margin-right: 10px;
      display: inline-block;
    }
    .first {
      display: inline-block;
      width: 400px;
      line-height: 33px;
      margin-left: 20px;
    }
    .second {
      display: inline-block;
      width: 370px;
      margin-left: 10px;
    }
    .title {
      border-left: 4px solid $mainColor;
      padding-left: 10px;
      font-size: 14px;
      margin-bottom: 15px;
    }
  }
  .tab-btn {
    position: absolute;
    right: 0;
    top: 5px;
  }
}
</style>

<style lang="scss">
.noborder-area {
  .el-textarea__inner {
    border: none;
  }
}
.base-config-box {
  .el-checkbox__label {
    font-size: 12px;
  }
  .el-form-item__content {
    font-size: 12px;
  }
  .el-form-item--small.el-form-item {
    margin: 0;
  }
}

.el-tooltip__popper {
  max-width: 500px;
  line-height: 18px;
}

.field-search {
  .search-input {
    width: 233px;
  }
}
</style>
