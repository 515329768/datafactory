<template>
  <div class="warehouse-data warehouse-data-ftp">
    <div class="content-div">
      <div class="content-right">
        <div class="title-div">
          <span>数据信息</span>
        </div>
        <div class="search-div" style="padding: 0 10px; margin: 20px 0px 10px">
          <div class="search-input-button">
            <el-input
              size="small"
              placeholder="模糊检索（数据名称）"
              :prefix-icon="ElIconSearch"
              style="width: 200px"
              @keyup.enter.native="query"
              v-model="dataName"
            ></el-input>
            <el-button
              class="iconBtn"
              type="primary"
              :icon="ElIconSearch"
              size="small"
              @click="query"
            ></el-button>
          </div>
          <div class="operate-div">
            <el-button
              size="small"
              :icon="ElIconPlus"
              @click="downDataFormExcelFile"
              >下载数据结构文件</el-button
            >
            <el-button
              size="small"
              :icon="ElIconPlus"
              :disabled="disabledAdd"
              plain
              @click="newData('tabOne')"
              >新增数据</el-button
            >
          </div>
        </div>
        <div class="show-div">
          <div class="tab-zero-div">
            <el-table
              class="my-table"
              border
              ref="detectedInfoTable"
              :data="detectedList"
              tooltip-effect="light"
              :height="tableHeight"
              v-loading="loadingTable"
              @filter-change="filterChange"
            >
              <el-table-column
                type="index"
                align="center"
                label="序号"
                width="80"
              >
                <template slot-scope="scope">
                  <span>{{
                    (currentPage - 1) * pageSize + scope.$index + 1
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="parentName"
                column-key="parentName"
                align="center"
                show-overflow-tooltip
                label="数据库"
              ></el-table-column>
              <el-table-column
                min-width="180"
                prop="dataNameCN"
                align="center"
                show-overflow-tooltip
                column-key="dataNameCN"
                label="数据名称"
              ></el-table-column>
              <el-table-column
                min-width="180"
                prop="subName"
                column-key="subName"
                align="center"
                show-overflow-tooltip
                label="数据表名"
              ></el-table-column>
              <el-table-column
                prop="serialFormat"
                align="center"
                show-overflow-tooltip
                column-key="serialFormat"
                label="数据结构"
              ></el-table-column>
              <el-table-column
                min-width="140"
                prop="detectedType"
                column-key="detectedType"
                :filters="[
                  { text: '未探查', value: '1' },
                  { text: '已探查', value: '2' },
                ]"
                align="left"
                show-overflow-tooltip
                label="数据探查"
              >
                <template slot-scope="scope">
                  <span v-if="scope.row.detectedType == 2">已探查</span>
                  <span v-else>未探查</span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="150" align="center">
                <template slot-scope="scope">
                  <i
                    :class="[
                      'el-icon-edit-outline',
                      {
                        'my-icon': !disabledEdit,
                        'cursor-not-allow': disabledEdit,
                      },
                    ]"
                    title="编辑"
                    @click="detailEdit(scope.row)"
                  />
                  <el-icon class="my-icon"><el-icon-view /></el-icon>
                  <i
                    :class="[
                      'el-icon-delete',
                      {
                        'my-icon': !disabledDel,
                        'cursor-not-allow': disabledDel,
                      },
                    ]"
                    title="删除"
                    @click="detailDelete(scope.row)"
                    :disabled="disabledDel"
                  />
                </template>
              </el-table-column>
              <template slot="empty">
                <el-empty
                  :image-size="300"
                  :image="require(`@/assets/image/nodata.png`)"
                ></el-empty>
              </template>
            </el-table>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              style="text-align: right; margin: 10px 0 0 0"
              :current-page="currentPage"
              :page-size="pageSize"
              :page-sizes="pageSizes"
              :total="totalCount"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
        </div>
      </div>
      <div class="clearfix"></div>
      <div class="my-dialog">
        <el-dialog
          :title="dialogTitle"
          @close="closeNewData()"
          :visible.sync="newDataDialogVisible"
          :close-on-click-modal="false"
        >
          <div class="handle-btns">
            <el-tabs v-model="stepShow" @tab-click="stepShowChange(stepShow)">
              <el-tab-pane label="基本信息" name="stepOne"></el-tab-pane>
              <el-tab-pane label="数据结构" name="stepTwo"></el-tab-pane>
              <!--                            <el-tab-pane label="数据样例" name="stepThree"></el-tab-pane>-->
            </el-tabs>
          </div>
          <div
            class="step-div"
            style="height: 558px"
            v-loading="loadingDataInfo"
          >
            <div class="step-one-div" v-show="stepShow === 'stepOne'">
              <el-form
                ref="baseInfoForm"
                size="small"
                :model="baseInfo"
                :rules="baseInfoRules"
              >
                <div class="div-title mb-m">
                  <span>数据信息</span>
                </div>
                <el-form-item style="display: none" prop="detectId">
                  <el-input
                    v-model="baseInfo.detectId"
                    style="display: none"
                  ></el-input>
                </el-form-item>
                <el-form-item style="display: none" prop="updateTime">
                  <el-input
                    v-model="baseInfo.updateTime"
                    style="display: none"
                  ></el-input>
                </el-form-item>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="数据库"
                      :label-width="formLabelWidth"
                      prop="projectName"
                    >
                      <el-select
                        v-model="baseInfo.projectName"
                        size="small"
                        placeholder="请选择数据库"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="item in projectList"
                          :key="item.projectName"
                          :label="item.projectName"
                          :value="item.projectName"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="数据名称"
                      :label-width="formLabelWidth"
                      prop="tableNameCN"
                    >
                      <el-input v-model="baseInfo.tableNameCN"></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="数据表名"
                      :label-width="formLabelWidth"
                      prop="tableNameEN"
                    >
                      <el-input v-model="baseInfo.tableNameEN"></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="24">
                    <el-form-item
                      label="数据描述"
                      :label-width="formLabelWidth"
                      prop="comments"
                    >
                      <el-input
                        type="textarea"
                        rows="3"
                        v-model="baseInfo.comments"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <div class="div-title mb-m">
                  <span>数据格式</span>
                </div>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="数据结构"
                      :label-width="formLabelWidth"
                      prop="serialFormat"
                    >
                      <el-select
                        v-model="baseInfo.serialFormat"
                        size="small"
                        placeholder="请选择数据结构"
                        style="width: 100%"
                        @change="serialFormatChange"
                      >
                        <el-option label="String" value="String"></el-option>
                        <el-option label="Hash" value="Hash"></el-option>
                        <el-option label="List" value="List"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="value格式"
                      :label-width="formLabelWidth"
                      prop="valueFormat"
                    >
                      <el-select
                        v-model="baseInfo.valueFormat"
                        size="small"
                        placeholder="请选择value格式"
                        style="width: 100%"
                        :disabled="baseInfo.serialFormat != 'List'"
                      >
                        <el-option label="文本" value="txt"></el-option>
                        <el-option label="json" value="json"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item
                      label="value字段分隔符"
                      :label-width="formLabelWidth"
                      prop="separator"
                    >
                      <el-select
                        v-model="baseInfo.separator"
                        size="small"
                        placeholder="请选择value字段分隔符"
                        style="width: 100%"
                        @change="separatorChange"
                        clearable
                      >
                        <el-option label="Tab制表符" value="\t"></el-option>
                        <el-option label="逗号" value=","></el-option>
                        <el-option label="空格" value=" "></el-option>
                        <el-option label="其他" value="其他"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="4">
                    <el-form-item label label-width="0" prop="separatorOther">
                      <el-input
                        v-if="
                          baseInfo.separator &&
                          baseInfo.separator != '\\t' &&
                          baseInfo.separator != ',' &&
                          baseInfo.separator != ' '
                        "
                        v-model="baseInfo.separatorOther"
                        style="width: 100px; margin-left: 10px"
                        size="small"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="key值"
                      :label-width="formLabelWidth"
                      prop="keySource"
                    >
                      <el-radio v-model="baseInfo.keySource" :label="1"
                        >取字段内容</el-radio
                      >
                      <el-radio v-model="baseInfo.keySource" :label="2"
                        >固定常量</el-radio
                      >
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item
                      label="key字段分隔符"
                      :label-width="formLabelWidth"
                      prop="recordSeparator"
                    >
                      <el-select
                        v-model="baseInfo.recordSeparator"
                        size="small"
                        placeholder="请选择key字段分隔符"
                        style="width: 100%"
                        @change="recordSeparatorChange"
                        clearable
                      >
                        <el-option label="逗号" value=","></el-option>
                        <el-option label="下划线" value="_"></el-option>
                        <el-option label="空格" value=" "></el-option>
                        <el-option label="Tab制表符" value="\t"></el-option>
                        <el-option label="其他" value="其他"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="4">
                    <el-form-item
                      label
                      label-width="0"
                      prop="recordSeparatorOther"
                    >
                      <el-input
                        v-if="
                          baseInfo.recordSeparator &&
                          baseInfo.recordSeparator != '\\t' &&
                          baseInfo.recordSeparator != ',' &&
                          baseInfo.recordSeparator != '_' &&
                          baseInfo.recordSeparator != ' '
                        "
                        v-model="baseInfo.recordSeparatorOther"
                        style="width: 100px; margin-left: 10px"
                        size="small"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
            <div class="step-two-div" v-show="stepShow === 'stepTwo'">
              <div class="search-div">
                <div class="search-input-button">
                  <el-input
                    size="small"
                    placeholder="模糊搜索(字段名称/描述)"
                    :prefix-icon="ElIconSearch"
                    style="width: 200px"
                    clearable
                    @keyup.enter.native="queryStructure"
                    v-model="queryName"
                  ></el-input>
                  <el-button
                    class="iconBtn"
                    type="primary"
                    :icon="ElIconSearch"
                    size="small"
                    @click="queryStructure"
                  ></el-button>
                </div>
                <div class="operate-div">
                  <el-button
                    size="small"
                    plain
                    @click="importField"
                    style="width: 105px; margin-right: 20px"
                    >数据结构导入</el-button
                  >
                </div>
              </div>
              <div class="structure-div">
                <el-icon><el-icon-row-add /></el-icon>
                <el-icon><el-icon-row-delete /></el-icon>
                <el-form
                  :model="structureForm"
                  ref="structureForm"
                  :rules="structureForm.rules"
                  :show-message="true"
                >
                  <el-table
                    class="my-table"
                    border
                    ref="structureTable"
                    :data="structureForm.structureList"
                    tooltip-effect="light"
                    size="small"
                    :row-class-name="tableRowClassName"
                    :highlight-current-row="isHightLight"
                    :height="detailTableHeight"
                    v-loading="loadingStructure"
                    @row-click="rowClick"
                  >
                    <el-table-column
                      type="index"
                      align="center"
                      label="序号"
                      width="60"
                    >
                      <template slot-scope="scope">
                        <span>{{ scope.$index + 1 }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="fieldName"
                      align="center"
                      label="字段名称"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.fieldName'"
                          :rules="structureForm.rules.fieldName"
                        >
                          <el-input
                            size="mini"
                            placeholder="请输入内容"
                            v-model="scope.row['fieldName']"
                            :validate-event="false"
                          ></el-input>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="comments"
                      align="center"
                      label="字段描述"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.comments'"
                        >
                          <el-input
                            size="mini"
                            v-model="scope.row['comments']"
                          ></el-input>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="type"
                      align="center"
                      label="类型"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.type'"
                          :rules="structureForm.rules.type"
                        >
                          <el-select
                            size="mini"
                            v-model="scope.row['type']"
                            :validate-event="false"
                            @change="fieldTypeChange(scope.row)"
                          >
                            <el-option
                              v-for="item in fieldTypeList"
                              :key="item.value"
                              :label="item.label"
                              :value="item.value"
                            ></el-option>
                          </el-select>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="fieldFormat"
                      align="center"
                      label="格式"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <el-form-item
                          :prop="
                            'structureList.' + scope.$index + '.fieldFormat'
                          "
                          :rules="structureForm.rules.fieldFormat"
                        >
                          <el-select
                            clearable
                            size="mini"
                            v-model="scope.row['fieldFormat']"
                            :validate-event="false"
                          >
                            <el-option
                              v-for="item in fieldFormatList[scope.$index]"
                              :key="item.value"
                              :label="item.label"
                              :value="item.value"
                            ></el-option>
                          </el-select>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="length"
                      align="center"
                      label="长度"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.length'"
                          :rules="structureForm.rules.length"
                        >
                          <el-input
                            size="mini"
                            placeholder="请输入内容"
                            v-model="scope.row['length']"
                            onkeypress="return(/^[0-9]*$/.test(String.fromCharCode(event.keyCode)))"
                            :validate-event="false"
                          ></el-input>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="nullAble"
                      align="center"
                      label="可为空"
                      width="65"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <span @click="stopProp">
                          <el-checkbox
                            size="mini"
                            v-model="scope.row['nullAble']"
                            :true-label="2"
                            :false-label="1"
                          ></el-checkbox>
                        </span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="isKey"
                      align="center"
                      label="key值"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <span @click="stopProp">
                          <el-checkbox
                            size="mini"
                            v-model="scope.row['isKey']"
                            :true-label="2"
                            :false-label="1"
                          ></el-checkbox>
                        </span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="isValue"
                      align="center"
                      label="value值"
                      show-overflow-tooltip
                    >
                      <template slot-scope="scope">
                        <span @click="stopProp">
                          <el-checkbox
                            size="mini"
                            v-model="scope.row['isValue']"
                            :true-label="2"
                            :false-label="1"
                          ></el-checkbox>
                        </span>
                      </template>
                    </el-table-column>
                    <template slot="empty">
                      <el-empty
                        :image-size="300"
                        :image="require(`@/assets/image/nodata.png`)"
                      ></el-empty>
                    </template>
                  </el-table>
                </el-form>
              </div>
            </div>
            <div class="step-three-div" v-if="stepShow === 'stepThree'">
              <baseTable
                v-loading="loadingSample"
                :frontPagination="true"
                :columns="sampleColumns"
                :data="sampleList"
                :pager="samplePager"
                :height="detailTableHeight"
              ></baseTable>
            </div>
          </div>
          <div slot="footer" class="dialog-footer">
            <el-button size="small" @click="closeNewData()">取 消</el-button>
            <el-button
              size="small"
              type="primary"
              @click="lastStep()"
              v-if="stepShow != 'stepOne'"
              >上一步</el-button
            >
            <el-button
              size="small"
              type="primary"
              @click="nextStep()"
              v-if="stepShow != 'stepTwo'"
              >下一步</el-button
            >
            <el-button
              size="small"
              type="primary"
              @click="submitForm()"
              v-if="stepShow === 'stepTwo'"
              >提 交</el-button
            >
          </div>
        </el-dialog>
      </div>
      <div class="my-dialog">
        <el-dialog
          title="提示"
          @close="closeImportDialog"
          :visible.sync="importDialogVisible"
          :close-on-click-modal="false"
          style="width: 700px; margin: 0px auto"
        >
          <span class="import-title mb-m"
            >选择整理好的数据结构文件（xls/xlsx）</span
          >
          <el-row>
            <el-col :span="12">
              <el-input
                v-model="uploadFileName"
                size="small"
                :readonly="true"
                style="width: 320px"
              ></el-input>
            </el-col>
            <el-col :span="12">
              <el-upload
                ref="fieldUpload"
                :action="uploadUrl"
                :multiple="false"
                :limit="1"
                accept=".xls, .xlsx"
                :file-list="fileList"
                :show-file-list="false"
                :on-change="uploadChange"
                :on-exceed="uploadExceed"
                :auto-upload="false"
              >
                <el-button
                  slot="trigger"
                  type="primary"
                  size="small"
                  style="width: 80px"
                  >打开</el-button
                >
                <el-button
                  type="default"
                  style="margin-left: 10px"
                  size="small"
                  @click="downloadTemplate()"
                  >下载模板</el-button
                >
              </el-upload>
            </el-col>
          </el-row>
          <div slot="footer" class="dialog-footer">
            <el-button class="footer-btn" @click="cancelImportDialog"
              >取 消</el-button
            >
            <el-button
              class="footer-btn-submit"
              type="primary"
              @click="uploadFile"
              >确 定</el-button
            >
          </div>
        </el-dialog>
      </div>
    </div>
  </div>
</template>

<script>
import {
  View as ElIconView,
  RowAdd as ElIconRowAdd,
  RowDelete as ElIconRowDelete,
  Search as ElIconSearch,
  Plus as ElIconPlus,
} from '@element-plus/icons'
import { escapeReg, unescapeReg } from '@/utils/index'
import BaseUrl from '@/utils/baseUrl'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import {
  uploadFile,
  downloadTemplate,
} from '@/api/dataWarehouse/dataExploration'
import {
  deleteDetectedTableInfo,
  getDetectedTopicDataInfo,
  getDetectedTopicDataDetail,
  saveDetectedFileSystem,
  getTopicExampleData,
  getProjectList,
  downDataFormExcel,
  exportTableExampleData,
} from '@/api/dataWarehouse/dataWarehouse'

export default {
  data() {
    let validateTableNameEN = (rule, value, callback) => {
      if (value === '' || value === undefined || value === null) {
        callback(new Error('请输入数据表名'))
      } else if (!/^\w+$/.test(value)) {
        callback(new Error('表名必须由字母、数字、下划线组成'))
      } else {
        callback()
      }
    }
    return {
      loadingTable: false,
      loadingDataInfo: false,
      loadingSample: false,
      tabShow: 'tabZero',
      dataName: '',
      fileName: '',
      projectName: '',
      detectedType: '',
      detectId: '',
      isDetected: false,
      dataStructure: [],
      dataStructureColumns: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'length',
          label: '长度',
        },
        {
          show: true,
          prop: 'nullAble',
          label: '可为空',
          formatter: function (row) {
            if (row.nullAble == 2) {
              return '是'
            } else {
              return '否'
            }
          },
        },
      ],
      dataStructurePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dataSample: null,
      dataSampleColumns: [],
      dataSamplePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      currentPage: 1,
      pageSize: 20,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      detectedList: [],
      dialogTitle: '新增数据信息',
      newDataDialogVisible: false,
      stepShow: 'stepOne',
      formLabelWidth: '115px',
      baseInfo: {
        detectId: '',
        updateTime: '',
        projectName: 'db0',
        tableNameCN: '',
        tableNameEN: '',
        comments: '',
        serialFormat: 'String',
        valueFormat: 'txt',
        keySource: 1,
        separator: '\\t',
        separatorOther: '',
        recordSeparator: ',',
        recordSeparatorOther: '',
      },
      baseInfoRules: {
        projectName: [
          { required: true, message: '请选择数据库', trigger: 'change' },
        ],
        tableNameCN: [
          { required: true, message: '请输入数据名称', trigger: 'blur' },
        ],
        tableNameEN: [
          { validator: validateTableNameEN, required: true, trigger: 'blur' },
        ],
        serialFormat: [
          { required: true, message: '请选择数据格式', trigger: 'change' },
        ],
        separator: [
          { required: true, message: '请选择value字段分隔符', trigger: 'blur' },
        ],
      },
      queryName: '',
      structureForm: {
        structureList: [],
        rules: {
          fieldName: [
            { required: true, message: '字段名称不能为空', trigger: 'blur' },
          ],
          type: [
            { required: true, message: '类型不能为空', trigger: 'change' },
          ],
          length: [
            { required: false, message: '长度不能为空', trigger: 'blur' },
          ],
        },
      },
      structureListAll: [],
      loadingStructure: false,
      isHightLight: false,
      fieldTypeList: [
        { value: 'STRING', label: 'STRING' },
        { value: 'DATE', label: 'DATE' },
        { value: 'NUMBER', label: 'NUMBER' },
        { value: 'FLOAT', label: 'FLOAT' },
      ],
      fieldFormatList: {},
      fieldFormatListDate: [
        { value: 'yyyy/MM/dd HH:mm:ss.SSS', label: 'yyyy/MM/dd HH:mm:ss.SSS' },
        {
          value: 'yyyy/MM/dd HH:mm:ss.SSS XXX',
          label: 'yyyy/MM/dd HH:mm:ss.SSS XXX',
        },
        { value: 'yyyy/MM/dd HH:mm:ss', label: 'yyyy/MM/dd HH:mm:ss' },
        { value: 'yyyy/MM/dd HH:mm:ss XXX', label: 'yyyy/MM/dd HH:mm:ss XXX' },
        { value: 'yyyyMMddHHmmss', label: 'yyyyMMddHHmmss' },
        { value: 'yyyy/MM/dd', label: 'yyyy/MM/dd' },
        { value: 'yyyy-MM-dd', label: 'yyyy-MM-dd' },
        { value: 'yyyy-MM-dd HH:mm:ss', label: 'yyyy-MM-dd HH:mm:ss' },
        { value: 'yyyy-MM-dd HH:mm:ss XXX', label: 'yyyy-MM-dd HH:mm:ss XXX' },
        { value: 'yyyyMMdd', label: 'yyyyMMdd' },
        { value: 'MM/dd/yyyy', label: 'MM/dd/yyyy' },
        { value: 'MM/dd/yyyy HH:mm:ss', label: 'MM/dd/yyyy HH:mm:ss' },
        { value: 'MM-dd-yyyy', label: 'MM-dd-yyyy' },
        { value: 'MM-dd-yyyy HH:mm:ss', label: 'MM-dd-yyyy HH:mm:ss' },
        { value: 'MM/dd/yy', label: 'MM/dd/yy' },
        { value: 'MM-dd-yy', label: 'MM-dd-yy' },
        { value: 'dd/MM/yyyy', label: 'dd/MM/yyyy' },
        { value: 'dd-MM-yyyy', label: 'dd-MM-yyyy' },
        {
          value: "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
          label: "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
        },
      ],
      fieldFormatListNumber: [
        { value: '#,##0.###', label: '#,##0.###' },
        { value: '0.00', label: '0.00' },
        { value: '0000000000000', label: '0000000000000' },
        { value: '#.#', label: '#.#' },
        { value: '#', label: '#' },
        { value: '###,###,###.#', label: '###,###,###.#' },
        { value: '#######.###', label: '#######.###' },
        { value: '#####.###%', label: '#####.###%' },
      ],
      notNullList: [
        { value: '1', label: '是' },
        { value: '2', label: '否' },
      ],
      fieldIndex: 0,
      fieldSequence: 0,
      selectedRow: {
        fieldIndex: 0,
        fieldNo: 0,
      },
      importDialogVisible: false,
      uploadUrl: BaseUrl.uploadFileUrl,
      fileList: [],
      uploadFileName: '',
      uploadSetting: [1],
      sampleList: [],
      sampleColumns: [],
      samplePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      projectList: [{ projectName: 'db0' }],
      toStandardObject: {
        project: '',
        resourceId: '',
        tableNameEn: '',
      },
      ElIconSearch,
      ElIconPlus,
    }
  },
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    ElIconView,
    ElIconRowAdd,
    ElIconRowDelete,
  },
  name: 'WarehouseDataRedis',
  props: {
    resourceId: String,
    resourceType: String,
    version: String,
    isDataExchange: Boolean,
  },
  mounted() {
    this.query()
    this.getProjectList()
  },
  methods: {
    // // 导出
    // exportSampleData() {

    //   const params = {
    //     project: this.toStandardObject.project,
    //     resourceId: this.toStandardObject.resourceId,
    //     tableNameEn: this.toStandardObject.tableNameEn,
    //   }

    //   exportTableExampleData(params)
    //     .then((response) => {
    //       if (response.status === 0 || response.status === 1) {
    //         message(response.message || "出错了!");
    //         return;
    //       }
    //       const blob = new Blob([response], {
    // type: "application/vnd.ms-excel;charset=utf-8",
    //       });
    //       let fileName = `数据样例` + new Date().getTime() + ".xlsx"
    //       const elink = document.createElement("a");
    //       elink.download = fileName;
    //       elink.style.display = "none";
    //       elink.href = URL.createObjectURL(blob);
    //       document.body.appendChild(elink);
    //       elink.click();
    //       URL.revokeObjectURL(elink.href);
    //       document.body.removeChild(elink);
    //     })
    //     .catch((error) => {
    //     });

    // },

    //表格过滤操作
    filterChange(filters) {
      let filterValue = null
      for (const filterName in filters) {
        filterValue = filters[filterName]
        if ('detectedType' === filterName) {
          this.detectedType = filterValue[0]
          //全选则不设置该过滤条件
          if (filterValue.length == 2) {
            this.detectedType = ''
          }
        }
      }
      this.query()
    },
    // 数据库获取
    getProjectList() {
      let params = {
          resourceId: this.resourceId,
        },
        _this = this
      return new Promise((resolve, reject) => {
        getProjectList(params)
          .then((response) => {
            resolve(response)
            _this.projectList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据格式选择
    serialFormatChange(val) {
      if (val != 'List') {
        this.baseInfo.valueFormat = 'txt'
      }
      this.$refs.baseInfoForm.clearValidate('separator')
      if (
        this.baseInfo.serialFormat &&
        (this.baseInfo.serialFormat.indexOf('String') != -1 ||
          this.baseInfo.serialFormat.indexOf('List') != -1)
      ) {
        this.baseInfoRules.separator = [
          { required: true, message: '请选择value字段分隔符', trigger: 'blur' },
        ]
      } else {
        this.baseInfoRules.separator = []
      }
    },
    // 字段分隔符选择
    separatorChange(val) {
      this.$refs.baseInfoForm.clearValidate('separatorOther')
      if (
        this.baseInfo.separator &&
        this.baseInfo.separator != '\\t' &&
        this.baseInfo.separator != ',' &&
        this.baseInfo.separator != ' '
      ) {
        this.baseInfoRules.separatorOther = [
          { required: true, message: '请输入value字段分隔符', trigger: 'blur' },
        ]
      } else {
        this.baseInfoRules.separatorOther = []
      }
      this.baseInfo.separatorOther = ''
    },
    // key字段分隔符选择
    recordSeparatorChange(val) {
      this.$refs.baseInfoForm.clearValidate('recordSeparatorOther')
      if (
        this.baseInfo.recordSeparator &&
        this.baseInfo.recordSeparator != '\\t' &&
        this.baseInfo.recordSeparator != ',' &&
        this.baseInfo.recordSeparator != '_' &&
        this.baseInfo.recordSeparator != ' '
      ) {
        this.baseInfoRules.recordSeparatorOther = [
          { required: true, message: '请输入key字段分隔符', trigger: 'blur' },
        ]
      } else {
        this.baseInfoRules.recordSeparatorOther = []
      }
      this.baseInfo.recordSeparatorOther = ''
    },
    // 字段类型选择
    fieldTypeChange(row) {
      if (row['type'] == 'DATE') {
        this.fieldFormatList[row.index] = this.fieldFormatListDate
      } else if (row['type'] == 'NUMBER' || row['type'] == 'FLOAT') {
        this.fieldFormatList[row.index] = this.fieldFormatListNumber
      } else {
        this.fieldFormatList[row.index] = this.fieldFormatListDate.concat(
          this.fieldFormatListNumber
        )
      }
    },
    // 定义信息删除
    detailDelete(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否删除当前记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = {
              resId: this.resourceId,
              detectId: row.detectId,
            },
            _this = this
          return new Promise((resolve, reject) => {
            deleteDetectedTableInfo(params)
              .then((response) => {
                resolve(response)
                _this.addDialogVisible = false
                _this.sendMessage('删除成功', 'success')
                _this.query('true')
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 样例获取
    getExampleData() {
      let _this = this
      _this.sampleList = []
      _this.samplePager.total = 0
      _this.$refs['baseInfoForm'].validate((valid) => {
        if (valid) {
          if (_this.structureListAll.length == 0) {
            _this.sendMessage('数据结构信息不能为空', 'warning')
            return
          }
          _this.$refs['structureForm'].validate((valid) => {
            if (valid) {
              _this.stepShow = 'stepThree'
              let params = { ..._this.baseInfo }
              params.resId = _this.resourceId
              params.resType = _this.resourceType
              params.fieldInfos = _this.structureListAll
              this.loadingSample = true
              return new Promise((resolve, reject) => {
                getTopicExampleData(params)
                  .then((response) => {
                    this.loadingSample = false
                    resolve(response)
                    this.handleFieldInfos(response.data)
                    this.sampleList = response.data
                    this.samplePager.total = response.data.length
                  })
                  .catch((error) => {
                    this.loadingSample = false
                    reject(error)
                  })
              })
            } else {
              _this.sendMessage('请填写数据结构必填项', 'warning')
              return
            }
          })
        } else {
          _this.sendMessage('请填写基本信息必填项', 'warning')
          return
        }
      })
    },
    // 查询
    query() {
      this.currentPage = 1
      this.detectedList = []
      this.totalCount = 0
      this.getDetectedDataInfo()
    },
    // 数据信息列表获取
    getDetectedDataInfo() {
      let params = {
        resId: this.resourceId,
        topic: '',
        detectedType: this.detectedType,
        pageNum: this.currentPage,
        pageSize: this.pageSize,
        query: this.dataName,
      }
      this.loadingTable = true
      return new Promise((resolve, reject) => {
        getDetectedTopicDataInfo(params)
          .then((response) => {
            resolve(response)
            this.loadingTable = false
            this.detectedList = response.data.list
            this.totalCount = response.data.total
          })
          .catch((error) => {
            this.loadingTable = false
            reject(error)
          })
      })
    },
    // 探查
    detect(row) {
      if (this.disabledAdd) {
        return
      }
      let param = {
        resourceId: row.resId,
        resourceType: 'redis',
        detectId: row.detectId,
        project: row.parentName,
        tableNameEN: row.subName,
        tableNameCN: row.dataNameCN,
        tableType: row.type,
      }
      let routeData = this.$router.resolve({
        path: '/dataJobs/explorationAnalysis',
        query: param,
      })
      window.open(routeData.href, '_blank')
    },
    // 每页数量调整
    handleSizeChange(val) {
      this.pageSize = val
      this.getDetectedDataInfo()
    },
    // 翻页
    handleCurrentChange(val) {
      this.currentPage = val
      this.getDetectedDataInfo()
    },
    // 编辑数据信息
    detailEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.dialogTitle = '编辑数据信息'
      this.newDataDialogVisible = true
      // 数据回显
      let params = {
        resId: this.resourceId,
        topic: row.parentName,
        detectId: row.detectId,
      }
      this.loadingDataInfo = true
      return new Promise((resolve, reject) => {
        getDetectedTopicDataDetail(params)
          .then((response) => {
            resolve(response)
            this.loadingDataInfo = false
            let data = response.data
            // 序列化信息
            if (
              data.separator &&
              data.separator != '\\t' &&
              data.separator != ',' &&
              data.separator != ' '
            ) {
              data.separatorOther = unescapeReg(data.separator)
              data.separator = '其他'
            } else {
              this.baseInfoRules.separatorOther = []
              data.separatorOther = ''
            }
            if (
              data.recordSeparator &&
              data.recordSeparator != '\\t' &&
              data.recordSeparator != ',' &&
              data.recordSeparator != '_' &&
              data.recordSeparator != ' '
            ) {
              data.recordSeparatorOther = unescapeReg(data.recordSeparator)
              data.recordSeparator = '其他'
            } else {
              this.baseInfoRules.recordSeparatorOther = []
              data.recordSeparatorOther = ''
            }
            if (!data.valueFormat) {
              data.valueFormat = 'txt'
            }
            if (!data.keySource) {
              data.keySource = 1
            }
            this.baseInfo = data
            if (data) {
              // 数据结构
              let fieldInfos = response.data.fieldInfos
              fieldInfos.forEach((v, i) => {
                v.fieldNo = i
                // V1.8字段类型默认STRING
                v.type = 'STRING'
                this.fieldFormatList[v.fieldNo] =
                  this.fieldFormatListDate.concat(this.fieldFormatListNumber)
              })
              this.fieldSequence = fieldInfos.length
              this.structureForm.structureList = JSON.parse(
                JSON.stringify(fieldInfos)
              )
              this.structureListAll = JSON.parse(JSON.stringify(fieldInfos))
              // 样例数据
              this.handleFieldInfos(response.data.exampleData)
              this.sampleList = response.data.exampleData
              this.samplePager.total = response.data.exampleData
                ? response.data.exampleData.length
                : 0
            }
          })
          .catch((error) => {
            this.loadingDataInfo = false
            reject(error)
          })
      })
    },
    // tab切换
    stepShowChange(step) {
      if (step) {
        this.stepShow = step
      }
      this.isHightLight = false
      this.selectedRow.fieldIndex = 0
      if (this.stepShow == 'stepThree') {
        this.getExampleData()
      }
    },
    // 新增数据
    newData() {
      let _this = this
      _this.dialogTitle = '新增数据信息'
      _this.newDataDialogVisible = true
    },
    // 数据信息弹框关闭
    closeNewData() {
      this.newDataDialogVisible = false
      this.stepShowChange('stepOne')
      this.$refs.baseInfoForm.resetFields()
      this.structureForm.structureList = []
      this.structureListAll = []
      this.selectedRow.fieldIndex = 0
      this.selectedRow.fieldNo = 0
      this.fieldSequence = 0
      this.sampleList = []
      this.sampleColumns = []
      this.samplePager.total = 0
    },
    // 导入
    importField() {
      this.importDialogVisible = true
    },
    // 导入弹框关闭
    closeImportDialog() {
      this.importDialogVisible = false
      this.uploadSetting = [1]
      this.fileList = []
      this.uploadFileName = ''
    },
    // 上传
    uploadFile() {
      if (this.fileList.length == 0) {
        this.sendMessage('请选择要上传的文件', 'warning')
        return
      }
      let formData = new FormData()
      formData.append('multipartFile', this.fileList[0])
      // 默认字段信息
      formData.append('type', 1)
      this.loadingStructure = true
      return new Promise((resolve, reject) => {
        uploadFile(formData)
          .then((response) => {
            resolve(response)
            this.loadingStructure = false

            this.sendMessage('导入成功', 'success')
            this.closeImportDialog()
            this.queryName = ''
            let fieldInfos = this.structureListAll.concat(response.data)
            fieldInfos.forEach((v, i) => {
              v.fieldNo = i
              // V1.8字段类型默认STRING
              v.type = v.type ? v.type : 'STRING'
              this.fieldFormatList[v.fieldNo] = this.fieldFormatListDate.concat(
                this.fieldFormatListNumber
              )
            })
            this.fieldSequence = fieldInfos.length
            this.structureForm.structureList = JSON.parse(
              JSON.stringify(fieldInfos)
            )
            this.structureListAll = JSON.parse(JSON.stringify(fieldInfos))
            // 样例数据列表表头
            let fieldNames = fieldInfos.map((item) => {
              return item.fieldName
            })
            for (let i = 0; i < fieldNames.length; i++) {
              let column = {
                show: true,
                prop: fieldNames[i],
                label: fieldNames[i],
              }
              this.sampleColumns.push(column)
            }
          })
          .catch((error) => {
            this.loadingStructure = false
            reject(error)
          })
      })
    },
    // 处理表结构数据
    handleFieldInfos(data) {
      this.sampleColumns = []
      if (data.length > 0) {
        let fieldNames = this.structureListAll.map((item) => {
          return item.fieldName
        })
        if (Object.keys(data[0]).length > fieldNames.length) {
          for (let key in data[0]) {
            if (fieldNames.indexOf(key) == -1) {
              fieldNames.push(key)
            }
          }
        }
        for (let i = 0; i < fieldNames.length; i++) {
          let column = {
            show: true,
            prop: fieldNames[i],
            label: fieldNames[i],
          }
          this.sampleColumns.push(column)
        }
      }
    },
    // 选择文件
    uploadChange(file, fileList) {
      let fileName = file.name
      if (!fileName.endsWith('xls') && !fileName.endsWith('xlsx')) {
        this.sendMessage('只支持"xls、xlsx"类型文件上传', 'warning')
        fileList = []
        this.fileList = []
        return false
      } else {
        this.uploadFileName = fileName
        this.fileList = fileList.length > 0 ? [file.raw] : []
      }
    },
    // 重选文件
    uploadExceed(files, fileList) {
      this.$set(fileList[0], 'raw', files[0])
      this.$set(fileList[0], 'name', files[0].name)
      this.$refs['fieldUpload'].clearFiles()
      this.$refs['fieldUpload'].handleStart(files[0])
    },
    // 取消
    cancelImportDialog() {
      this.importDialogVisible = false
      this.uploadFileName = ''
      this.fileList = []
      this.uploadSetting = [1]
    },
    // 下载模板
    downloadTemplate() {
      return new Promise((resolve, reject) => {
        downloadTemplate()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '源数据物理结构模板.xlsx'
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

    //下载数据结构Excel文档
    downDataFormExcelFile() {
      console.info(this.$refs.detectedInfoTable.data)
      let dataForm = []
      this.$refs.detectedInfoTable.data.forEach((item) =>
        dataForm.push({
          resId: item.resId,
          projectName: item.parentName,
          tableNameEN: item.subName,
          tableNameCN: item.dataNameCN,
        })
      )

      return new Promise((resolve, reject) => {
        downDataFormExcel(dataForm)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = 'dataFormExcel.zip'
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

    // 搜索
    queryStructure() {
      if (this.queryName) {
        let temp = this.structureListAll.filter(
          (i) =>
            (i.fieldName &&
              i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
                -1) ||
            (i.comments && i.comments.indexOf(this.queryName) != -1)
        )
        this.structureForm.structureList = temp
      } else {
        this.structureForm.structureList = JSON.parse(
          JSON.stringify(this.structureListAll)
        )
      }
      this.isHightLight = false
      this.selectedRow.fieldIndex = 0
    },
    // 设置index
    tableRowClassName({ row, rowIndex }) {
      row.index = rowIndex
      return 'rows'
    },
    // 行点击
    rowClick(row) {
      this.selectedRow.fieldIndex = row.index
      this.selectedRow.fieldNo = row.fieldNo
      this.isHightLight = true
    },
    // 插入字段
    insertField() {
      let obj = {
        fieldNo: this.fieldSequence++,
        nullAble: 2,
        type: 'STRING',
        fieldFormat: '',
        isValue: 2,
      }
      if (this.isHightLight) {
        let position = this.structureListAll.findIndex(
          (i) => i.fieldNo == this.selectedRow.fieldNo
        )
        this.structureListAll.splice(position, 0, obj)
      } else {
        this.structureListAll.push(obj)
      }
      this.isHightLight = false
      this.selectedRow.fieldIndex = 0
      this.fieldFormatList[obj.fieldNo] = this.fieldFormatListDate.concat(
        this.fieldFormatListNumber
      )
    },
    // 删除字段
    deleteField() {
      let lenAll = this.structureListAll.length
      if (this.isHightLight) {
        let position = this.structureListAll.findIndex(
          (i) => i.fieldNo == this.selectedRow.fieldNo
        )
        this.structureListAll.splice(
          position > lenAll - 1 ? lenAll - 1 : position,
          1
        )
      } else {
        this.structureListAll.splice(lenAll - 1, 1)
      }
      this.isHightLight = false
    },
    // 下一步
    nextStep() {
      let _this = this
      if (_this.stepShow == 'stepOne') {
        _this.$refs['baseInfoForm'].validate((valid) => {
          if (valid) {
            let repeatList = this.detectedList.filter(
              (i) =>
                i.subName == this.baseInfo.tableNameEN &&
                i.detectId != this.baseInfo.detectId
            )
            if (repeatList.length > 0) {
              _this.sendMessage(
                '已存在数据表名为' + this.baseInfo.tableNameEN + '的数据信息',
                'warning'
              )
              return
            } else {
              _this.stepShow = 'stepTwo'
            }
          } else {
            _this.sendMessage('请填写基本信息必填项', 'warning')
            return
          }
        })
      } else if (_this.stepShow == 'stepTwo') {
        this.getExampleData()
      }
    },
    // 上一步
    lastStep() {
      if (this.stepShow == 'stepThree') {
        this.stepShow = 'stepTwo'
      } else if (this.stepShow == 'stepTwo') {
        this.stepShow = 'stepOne'
      }
    },
    // 提交
    submitForm() {
      // 保存数据信息
      let _this = this
      _this.$refs['baseInfoForm'].validate((valid) => {
        if (valid) {
          if (_this.structureListAll.length == 0) {
            _this.sendMessage('数据结构信息不能为空', 'warning')
            return
          }
          _this.$refs['structureForm'].validate((valid) => {
            if (valid) {
              let params = { ..._this.baseInfo }
              if (params.separator && params.separator == '其他') {
                params.separator = escapeReg(params.separatorOther)
              }
              if (params.recordSeparator && params.recordSeparator == '其他') {
                params.recordSeparator = escapeReg(params.recordSeparatorOther)
              }
              params.resId = _this.resourceId
              params.resType = _this.resourceType
              // 数据结构默认值
              _this.structureListAll.forEach((item) => {
                if (!item.isKey || item.isKey == 0) {
                  item.isKey = 1
                }
                if (!item.isValue || item.isValue == 0) {
                  item.isValue = 1
                }
              })
              // 选择框校验
              let noSelectList = _this.structureListAll.filter(
                (i) => i.isKey != 2 && i.isValue != 2
              )
              if (noSelectList.length > 0) {
                let fieldNames = [
                  ...new Set(noSelectList.map((item) => item.fieldName)),
                ].join(',')
                _this.sendMessage(
                  fieldNames + '的"key值"列或"value值"列至少有一个被勾选',
                  'warning'
                )
                return
              }
              let keyList = _this.structureListAll.filter((i) => i.isKey == 2)
              if (params.keySource != 2 && keyList.length == 0) {
                _this.sendMessage('至少选择一个字段作为key值', 'warning')
                return
              }
              let nullAbleList = keyList.filter((i) => i.nullAble == 2)
              if (nullAbleList.length > 0) {
                let fieldNames = [
                  ...new Set(nullAbleList.map((item) => item.fieldName)),
                ].join(',')
                _this.sendMessage(
                  fieldNames + '被选择作为key值，不可为空',
                  'warning'
                )
                return
              }
              let valueList = _this.structureListAll.filter(
                (i) => i.isValue == 2
              )
              if (valueList.length == 0) {
                _this.sendMessage('至少选择一个字段作为value值', 'warning')
                return
              }
              params.fieldInfos = _this.structureListAll
              params.exampleData = _this.sampleList
              return new Promise((resolve, reject) => {
                saveDetectedFileSystem(params)
                  .then((response) => {
                    resolve(response)
                    _this.sendMessage('操作成功', 'success')
                    _this.closeNewData()
                    _this.query()
                  })
                  .catch((error) => {
                    reject(error)
                  })
              })
            } else {
              _this.sendMessage('请填写数据结构必填项', 'warning')
            }
          })
        } else {
          _this.sendMessage('请填写基本信息必填项', 'warning')
        }
      })
    },
    // 阻止冒泡
    stopProp(e) {
      e.stopPropagation()
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 338 + 'px'
    },
    detailTableHeight: function () {
      return '509px'
    },
    dataSampleTableHeight: function () {
      return window.innerHeight - 380 + 'px'
    },

    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  watch: {
    structureListAll(newVal, oldVal) {
      if (this.queryName) {
        let temp = newVal.filter(
          (i) =>
            (i.fieldName &&
              i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
                -1) ||
            (i.comments && i.comments.indexOf(this.queryName) != -1)
        )
        this.structureForm.structureList = temp
      } else {
        this.structureForm.structureList = newVal
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.warehouse-data {
  width: 100%;
  height: 100%;
  padding: 0px 18px;
  .search-div {
    height: 50px;
    background-color: #fff;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    i.el-icon-refresh-left {
      font-size: 18px;
      cursor: pointer;
      vertical-align: middle;
      &:hover {
        color: $mainColor;
      }
    }

    .search-input-button {
      .el-input {
        vertical-align: top;
      }
      /deep/ .el-input input {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
      .iconBtn {
        width: 46px;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        padding: 5px 12px;
        /deep/ .el-icon-search:before {
          font-size: 20px;
        }
      }
    }

    .input-div .el-input {
      width: 200px;
      margin: 0px 10px;
      input {
        position: relative;
        vertical-align: middle;
      }
    }

    .input-div .handle-btn,
    .operate-div .handle-btn {
      height: 30px;
      line-height: 30px;
      border: 1px solid $mainColor;
      margin-right: 10px;
      border-radius: 4px;
    }

    .input-div .handle-btn:active,
    .operate-div .handle-btn:active {
      height: 30px;
      line-height: 30px;
      border: 1px solid $mainColor;
      border-radius: 4px;
    }
  }
  .content-div {
    position: relative;
    margin-top: 10px;
    height: calc(100%);

    & > div {
      float: left;
      background-color: #fff;
    }
    .content-right {
      width: 100%;
      .title-div {
        width: 100%;
        height: 48px;
        padding-left: 20px;
        border-bottom: 1px solid #eee;
        span {
          font-size: 14px;
          color: #333;
          border-left: 4px solid #00c2de;
          padding-left: 5px;
          margin: 18px 0px;
          display: inline-block;
        }
      }
      .tab-serial-div {
        margin-top: 10px;
        min-height: 90px;
      }
      .show-div {
        width: 100%;
        height: calc(100% - 520px);
        padding: 0px 5px 0px 10px;
        .el-row {
          margin: 12px 0px;
          span {
            display: table-cell;
          }
        }
        .info-label {
          width: 70px;
          display: inline-block;
          text-align-last: justify;
          margin-right: 20px;
        }
        .info-value {
          word-break: break-all;
        }
      }
    }
  }
  .my-dialog .handle-btns {
    padding: 0px 0px 15px 0px;
    .handle-btn {
      width: 90px;
    }
  }
  .step-one-div,
  .tab-two-div {
    padding-right: 12px;
    .div-title {
      width: 100%;
      height: 25px;
      background-color: #e0f1f5;
      span {
        margin-left: 10px;
        line-height: 25px;
      }
    }
    .span-read-file {
      cursor: pointer;
      padding-left: 8px;
      display: inline-block;
      line-height: 40px;
      i.icon-read-file {
        display: inline-block;
        width: 14px;
        height: 16px;
        background: url(~@/assets/image/icon-file-selected.png) center no-repeat;
        background-size: 100% 100%;
      }
    }
  }
  .step-two-div {
    .structure-div {
      margin-right: 20px;
    }
    .el-form-item {
      margin-bottom: 0px;
    }
    .search-btn {
      height: 30px;
      border-radius: 2px;
      border: 1px solid $mainColor;
      color: $mainColor;
      padding: 6px 21px;
      &:hover {
        @include transitionBg;
      }
    }
    .el-icon-row-add {
      width: 24px;
      height: 24px;
      background: url(~@/assets/image/icon-row-add.png) center center no-repeat;
      cursor: pointer;
      position: absolute;
      right: 10px;
      top: 200px;
    }
    .el-icon-row-delete {
      width: 24px;
      height: 24px;
      background: url(~@/assets/image/icon-row-delete.png) center center
        no-repeat;
      cursor: pointer;
      position: absolute;
      right: 10px;
      top: 240px;
    }
  }
  .import-title {
    color: $mainColor;
    display: inline-block;
  }
  .file-list {
    height: 500px;
    overflow-y: auto;
    p {
      margin: 8px 0px;
    }
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.warehouse-data
  .el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  color: #818590;
  background-color: #f1f1fb;
}
.warehouse-data .el-tree-node__content {
  height: 36px;
}
.warehouse-data .el-table__body tr.current-row td {
  background: rgba(64, 158, 255, 0.3) !important;
}
.el-icon-detect {
  width: 16px;
  height: 16px;
  vertical-align: middle;
  background: url(~@/assets/image/icon-detect.png) no-repeat;
}
.warehouse-data-ftp .el-input .el-input__inner {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}
.warehouse-data-ftp
  .tab-topic-div
  .el-input
  .el-input__inner[readonly='readonly'] {
  border: none;
}
.warehouse-data-ftp .el-table th.gutter {
  display: table-cell !important;
}
.warehouse-data-ftp .content-div .content-right .show-div .tab-one-div .el-row,
.warehouse-data-ftp .content-div .content-right .show-div .tab-two-div .el-row {
  margin: 20px 0px;
}
.warehouse-data-ftp
  .content-div
  .content-right
  .show-div
  .tab-two-div
  .info-label {
  width: 115px;
  text-align: right;
  text-align-last: initial;
  margin-right: 0px;
}
.warehouse-data-ftp .my-dialog .el-dialog__wrapper .el-dialog {
  width: 700px;
  min-width: 700px;
  display: flex;
  flex-direction: column;
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}
</style>
