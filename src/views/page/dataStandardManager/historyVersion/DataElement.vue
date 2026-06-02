<template>
  <div class="dataelement-div">
    <div class="stucture-search mb-m">
      <div style="width: 80px; display: inline-block">
        <span class="lineWidthSpan">小版本:</span>
      </div>
      <div class="date-div">
        <el-date-picker
          :shortcuts="pickerOptions && pickerOptions.shortcuts"
          :disabled-date="pickerOptions && pickerOptions.disabledDate"
          :cell-class-name="pickerOptions && pickerOptions.cellClassName"
          v-model="searchTime"
          size="small"
          style="width: 370px; margin-right: 10px"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="起始日期"
          end-placeholder="截止日期"
          @change="dateChanged"
        ></el-date-picker>
      </div>
      <simple-search
        ref="simpleSearch"
        isSingleBtn
        @suggestions="determinerSuggestions"
        placehodlerContent="请输入数据元关键字"
        @search="search"
        @handleEnterKey="search"
        :disabled="disabledQuery"
      ></simple-search>
    </div>

    <!--数据元表格-->
    <div class="table-div">
      <baseTable
        :frontPagination="true"
        ref="myTable"
        border
        style="width: 100%"
        :columns="columns"
        :data="tableDataList"
        :pager="pager"
        :loading="loading"
        @rowClick="rowClick"
        @handleSelectionChange="handleSelectionChange"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @filterChange="filterChange"
        @sortChangeTable="sortChangeTable"
        @textClickHandle="textClickHandle"
      >
        <el-table-column
          slot="special_oper"
          fixed="right"
          align="center"
          label="操作"
          min-width="70"
        >
          <template slot-scope="scope">
            <div class="blue-box">
              <span title="查看" @click="dialogShowChange(scope.row)">
                <i
                  :class="[
                    'el-icon-view',
                    'operation-icon',
                    'my-icon',
                    {
                      'cursor-pointer': !disabledQuery,
                      'cursor-not-allow': disabledQuery,
                    },
                  ]"
                  title="查看数据元信息"
                  style="font-size: 16px"
                />
              </span>
            </div>
          </template>
        </el-table-column>
      </baseTable>
    </div>

    <!--对话框-->
    <div class="my-dialog">
      <el-dialog
        :title="dataElementTitle"
        :visible.sync="dataElementDialogVisible"
        :close-on-click-modal="false"
        width="800px"
        @close="closeElementDialog"
      >
        <div
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
            padding: '20px 15px 0 15px',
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                    <el-radio-group
                      :disabled="isDisabled"
                      v-model="dataElementForm.fieldStandard"
                    >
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                    <el-radio-group
                      :disabled="isDisabled"
                      v-model="dataElementForm.isNorMal"
                    >
                      <el-radio :label="1">是</el-radio>
                      <el-radio :label="0">否</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="计量单位：" prop="unit">
                    <el-input
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
                      :disabled="isDisabled"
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
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeElementDialog">取 消</el-button>
          <!--                    <el-button type="primary" @click="submitFieldForm('dataElementForm')">保 存</el-button>-->
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import dataElementDialog from '../dataElementManage/dataElementDialog'
import baseTable from '@/components/baseTable/index'
import SearchInput from '@/components/SearchInp'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import {
  getDataElementTableData,
  getHistoryVersionFilterObject,
  getOldSynlteField,
} from '@/api/dataStandardManager/historyVersionInfo'
import { transformArrayToStr } from '@/utils/dqcUtil'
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
  name: 'DataElement',
  components: {
    baseTable: baseTable,
    SearchInput,
    SimpleSearch,
    dataElementDialog,
  },
  data() {
    return {
      // 数据元数据列
      columns: [
        {
          show: true,
          prop: 'fieldChineseName',
          label: '数据元名称',
          sortable: 'custom',
          minWidth: '120',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldId',
          label: '数据源标识符',
          sortable: 'custom',
          minWidth: '120',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'version',
          label: '小版本号',
          sortable: 'custom',
          minWidth: '100',
          align: 'left',
        },
        {
          show: true,
          prop: 'versions',
          label: '大版本号',
          sortable: 'custom',
          columnKey: 'versions',
          minWidth: '100',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'updateTime',
          label: '修订时间',
          sortable: 'custom',
          minWidth: '130',
          align: 'left',
        },
        {
          show: true,
          prop: 'author',
          label: '修订人',
          minWidth: '100',
          columnKey: 'author',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '修订内容',
          minWidth: '180',
          align: 'left',
        },
      ],
      loading: false,
      // 表格分页
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [1, 15, 20, 30],
        total: 0,
      },
      tableDataList: [], // 表格数据列表
      placeholder: '请输入数据元名称',
      // 日期控件
      pickerOptions: {
        shortcuts: [
          {
            text: '一周内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 7)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '一月内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 30)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '半年内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 180)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
      searchTime: '', // 数据最后更新时间
      searchTimeBegin: '', // 数据最后更新时间起始值
      searchTimeEnd: '', // 数据最后更新时间结束值
      searchText: '',
      versionsList: [],
      authorList: [],
      // 对话框相关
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
      dataElementTitle: '查看数据元',
      dataElementDialogVisible: false,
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
      isDisabled: true,
      facturerOptions: [], // 管理厂商
      sortOrder: 'asc',
      sort: '',
      searchStr: '',
      dataElementColumns: {
        attributeWord: '', // 特性词长度不能超过50
        codeId: '', //元数据代码表ID
        codeIdDetal: '1111', //值域描述信息
        codeIdStr: '', //代码表id的中文翻译值
        columnName: 'DEVICE_ID', //数据库字段
        constraint: '', //应用约束
        context: '', //语境
        createTime: null, //创建时间
        creator: '数据工厂', //创建人
        defaultValue: '', //默认值
        expressionWord: '名称', //表示词
        facturer: '', //厂商名称
        fieldChineseName: '前端设备ID', //中文名称
        fieldClass: '13', //字段分类代码值
        fieldDescribe: '前端设备ID', //元素项字段描述
        fieldId: '08A0018', //内部标识符
        fieldIdVersion: null, //数据元历史表主键
        fieldLen: '128', //字段长度
        fieldName: 'DEVICE_ID', //元素项英文描述
        fieldStandard: 0, //是否属于部标
        fieldType: 2, //字段类型
        fullChinese: 'qianduanshebeiID', //中文全拼
        fuseFieldId: '', //融合单位元素编码
        fuseType: '', //融合单位类型
        is530New: '0', //是否530新增
        isNorMal: 0, //归一化标识的值只能为0/1
        memo: '', //备注信息
        objectType: '112', //对象类词
        onDate: '20210817', //批准日期
        regOrg: '', //注册机构
        relate: '无', //关系
        relatedTablesCount: 194, //关联表  数量
        releaseDate: 20210817, //版本发布日期
        sameId: 'DTime', //语义类型
        secretClass: '02', //字段敏感度分类代码值
        simChinese: 'qdsb', //标识符
        status: '发布', //状态的翻译 中文
        statusNum: '05', //状态
        subAuthor: '', //主要起草人
        subOrg: '111', //提交机构
        synonyName: '', //同义名称
        unit: 'cm', //计量单位
        updateTime: '2021-08-17 15:02:36', //更新时间
        updater: '数据工厂', //更新人
        versions: '1.0', //数据元版本
      },
    }
  },
  created() {},
  mounted() {
    this.initPage()
  },
  methods: {
    initPage() {
      this.initData()
    },
    initData() {
      this.initParm()
      this.getAllSourceTableData()
      this.getHistoryVersionFilterObject()
      // 获取字段分类
      this.getAllFieldClassListHandle()
      // 字段安全分级
      this.getSecurityLevelSelect()
    },
    // 初始化参数值、
    initParm() {
      // this.storgaeSizeBegin = undefined;
      // this.storgaeSizeEnd = undefined;
    },
    handleClick(tab) {},
    // 初始化表格数据-节点信息
    getAllSourceTableData() {
      this.loading = true
      let param = {
        searchText: this.searchText,
        startTimeText: this.searchTimeBegin,
        endTimeText: this.searchTimeEnd,
        // 大版本号的 filter列表
        versionsList: this.versionsList,
        // 修订人的 filter列表
        authorList: this.authorList,
        sort: this.sortName,
        sortOrder: this.sortBy,
      }
      return new Promise((resolve, reject) => {
        getDataElementTableData(param)
          .then((response) => {
            this.loading = false
            this.pager.total = response.data.length
            this.tableDataList = response.data
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.pager.pageNo = val
      console.log('点击的页数:' + val)
    },
    // 每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pager.limit = size
      console.log('每页的条数:' + size)
    },
    // 获取过滤项
    getHistoryVersionFilterObject() {
      let param = {
        table: 'synlteField',
      }
      return new Promise((resolve, reject) => {
        getHistoryVersionFilterObject(param)
          .then((response) => {
            this.columns.forEach((element) => {
              if (element.columnKey) {
                if (element.columnKey == 'versions') {
                  element.filters = response.data && response.data.versionsList
                } else if (element.columnKey == 'author') {
                  element.filters = response.data && response.data.authorList
                }
              }
            })
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 表格过滤
    filterChange(filters) {
      console.log(filters)
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 大版本列表
      if (row === 'versions') {
        this.versionsList = filters.versions
      }
      // 修订人列表
      else if (row === 'author') {
        this.authorList = filters.author
      }
      this.getAllSourceTableData()
    },
    // 点击的排序的字段
    sortChangeTable(result) {
      let column = result.prop
      let order = result.order
      this.sortName = column
      this.sortBy = order
      this.getAllSourceTableData()
    },
    // 改变后的日期
    dateChanged() {
      // 小版本号日期
      if (
        this.searchTime === null ||
        this.searchTime[0] === '' ||
        this.searchTime[0] == null
      ) {
        this.searchTimeBegin = ''
      } else {
        this.searchTimeBegin = parseTime(this.searchTime[0], '{y}{m}{d}')
        // this.searchTimeBegin = parseTime(this.searchTime[0],'{y}-{m}-{d} {h}:{i}:{s}');
      }
      if (
        this.searchTime === null ||
        this.searchTime[1] === '' ||
        this.searchTime[1] == null
      ) {
        this.searchTimeEnd = ''
      } else {
        this.searchTimeEnd = parseTime(this.searchTime[1], '{y}{m}{d}')
        // this.searchTimeEnd = parseTime(this.searchTime[1],'{y}-{m}-{d} {h}:{i}:{s}');
      }
      console.log('searchTimeBegin=======' + this.searchTimeBegin)
      console.log('searchTimeEnd=========' + this.searchTimeEnd)
    },
    messageBox() {
      this.$alert('一键更新完成', '提示', {
        confirmButtonText: '确定',
        // callback: action => {
        //     this.$message({
        //         type: 'info',
        //         message: `action: ${ action }`
        //     });
        // }
      })
    },
    // 选中
    selectAll(selection) {
      this.selectedRow = selection
    },
    rowClick(rowIndex, rowData, column) {
      // console.log('rowIndex', rowIndex);
      // console.log('rowData', rowData);
      // console.log('column', column);
      if (rowIndex) {
        this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)
        return
      }
    },
    handleSelectionChange(row) {
      this.selectedRow = row
      console.log('select-group-change', row)
      console.log('row.lentth:' + this.selectedRow.length)
    },
    textClickHandle() {},
    // 查询
    search(inputVal) {
      this.searchText = inputVal
      this.getAllSourceTableData()
    },
    determinerSuggestions(queryString, cb) {
      let resultList = []
      if (queryString == '' || this.tableDataList.length == 0) {
        cb(resultList)
      }
      this.tableDataList.forEach((item, i) => {
        if (item.fieldChineseName.indexOf(queryString) != -1) {
          var temp = {
            key: item.fieldChineseName,
            value: item.fieldChineseName,
          }
          resultList.push(temp)
        }
      })
      cb(resultList)
    },
    // 查看
    dialogShowChange(row) {
      if (this.disabledQuery) return
      this.dataElementDialogVisible = true
      this.dataElementTitle = '查看数据元'
      this.dataElementForm.fieldChineseName = row.fieldChineseName
      this.dataElementForm.fieldId = row.fieldId
      this.searchStr = row.fieldId
      this.getSimChinese()
      this.getOldSynlteField(row)
    },

    /*对话框相关*/
    /** 获取数据元内容 */
    getOldSynlteField(row) {
      this.loading = true
      return new Promise((resolve, reject) => {
        getOldSynlteField(row)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.dataElementColumns = response.data
            this.dataElementForm.fieldChineseName =
              this.dataElementColumns.fieldChineseName
            this.dataElementForm.fullChinese =
              this.dataElementColumns.fullChinese
            this.dataElementForm.fieldName = this.dataElementColumns.fieldName
            this.dataElementForm.simChinese = this.dataElementColumns.simChinese
            this.dataElementForm.columnName = this.dataElementColumns.columnName
            this.dataElementForm.context = this.dataElementColumns.context
            this.dataElementForm.synonyName = this.dataElementColumns.synonyName
            this.dataElementForm.versions = this.dataElementColumns.versions
            this.dataElementForm.fieldStandard =
              this.dataElementColumns.fieldStandard
            this.dataElementForm.objectType = this.dataElementColumns.objectType
            this.dataElementForm.sameId = this.dataElementColumns.sameId
            this.dataElementForm.constraint = this.dataElementColumns.constraint
            this.dataElementForm.fieldDescribe =
              this.dataElementColumns.fieldDescribe
            this.dataElementForm.memo = this.dataElementColumns.memo
            this.dataElementForm.fieldClass = this.dataElementColumns.fieldClass
            this.dataElementForm.secretClass =
              this.dataElementColumns.secretClass
            this.dataElementForm.relate = this.dataElementColumns.relate
            this.dataElementForm.facturer = this.dataElementColumns.facturer
            this.dataElementForm.expressionWord =
              this.dataElementColumns.expressionWord
            this.dataElementForm.fieldType = this.dataElementColumns.fieldType
            this.dataElementForm.codeIdDetal =
              this.dataElementColumns.codeIdDetal
            this.dataElementForm.isNorMal = this.dataElementColumns.isNorMal
            this.dataElementForm.unit = this.dataElementColumns.unit
            this.dataElementForm.subOrg = this.dataElementColumns.subOrg
            this.dataElementForm.onDate = this.dataElementColumns.releaseDate
            this.dataElementForm.subAuthor = this.dataElementColumns.subAuthor
            // this.dataElementForm.statusNum=this.dataElementColumns.statusNum;
            this.dataElementForm.statusNum = this.dataElementColumns.status
            this.dataElementForm.fuseType = this.dataElementColumns.fuseType
            this.dataElementForm.fuseFieldId =
              this.dataElementColumns.fuseFieldId

            // 初始化语义类型
            if (this.dataElementForm.sameId) {
              this.remoteMethods(this.dataElementForm.sameId)
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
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
            this.dataElementForm.simChinese = response.message
          })
          .catch((error) => {
            reject(error)
          })
        if (!this.dataElementForm.fullChinese) {
          getFullChineseByName(params)
            .then((response) => {
              resolve(response)
              this.dataElementForm.fullChinese = response.message
            })
            .catch((error) => {
              reject(error)
            })
        }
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
            if (name == 'SYNLTEFIELD_STATUS') {
              this.statusOptions = response.data
            } else {
              this.expressionWordOptions = response.data
            }
            resolve(response)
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
      console.log(query)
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
    /** 获取字段分类 */
    getAllFieldClassListHandle() {
      getAllFieldClassList()
        .then((response) => {
          this.fieldClassChOptions = response.data
        })
        .catch(() => {})
    },
    /** 获取数据安全分级下拉菜单 */
    getSecurityLevelSelect() {
      getSecurityLevelList()
        .then((response) => {
          this.sensitivityLevelOptions = response.data
        })
        .catch(() => {})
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
    closeElementDialog() {
      this.dataElementDialogVisible = false
      this.$refs.dialogDiv.scrollTop = 0
      this.$refs['dataElementForm'].resetFields()
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 301 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 245
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据标准'] || []
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  watch: {},
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dataelement-div {
  margin-top: 10px;
  .search-wrap {
    width: 270px;
    padding: 0px 0px 0px 10px;
  }
  .cont-table {
    margin-top: 10px;
  }
  .stucture-search {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    float: left;
    .search-wrap {
      padding: 0px;
    }
  }
  .lineWidthSpan {
    /*margin-bottom: 15px;*/
    margin-left: 20px;
    margin-right: 10px;
    font-size: 14px;
    float: right;
  }
  .date-div {
    display: inline-block;
  }
  .blue-box {
    .pointer-box {
      padding: 0 5px;
      cursor: pointer;
      img {
        width: 16px;
        vertical-align: middle;
      }
    }

    .operation-icon {
      padding: 0 3px;
      font-size: 18px;
      cursor: not-allowed;
      color: #ddd;
    }
  }
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
    margin-left: 10px;
  }
}
</style>

<style lang="scss">
.dataelement-div {
  .el-dialog__body {
    padding: 0;
  }
}
</style>
