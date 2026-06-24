<template>
  <div class="item-tab" v-loading="loadingItem">
    <div class="header-title">原始数据来源信息</div>
    <div style="padding: 0 10px 10px">
      <el-table
        class="table-lined source-table"
        ref="sourceTable"
        border
        :data="sourceTableData"
        tooltip-effect="light"
        style="width: 100%"
      >
        <el-table-column
          prop="centerName"
          show-overflow-tooltip
          label="数据中心"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="dataIdCh"
          show-overflow-tooltip
          label="数据源"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="tableNameCN"
          show-overflow-tooltip
          label="数据名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="tableNameEN"
          show-overflow-tooltip
          label="数据表名"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="sourceId"
          show-overflow-tooltip
          label="数据协议"
          min-width="120px"
        ></el-table-column>
        <el-table-column label="操作" width="120" align="center">
          <template #default="scope">
            <el-button
              type="text"
              size="mini"
              @click="toJumpExplorationAnalysis(scope.row)"
              >探查分析信息</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="header-title">数据项信息</div>
    <div class="data-section">
      <div class="hand-box search-line mb-m">
        <df-search
          ref="simpleSearch"
          placehodlerContent="输入数据项中文名/英文名关键词"
          @search="searchHandle"
        ></df-search>
        <div class="search-line-actions btn-groups">
          <el-button
            type="primary"
            size="small"
            @click="createTable"
            :disabled="isCreate"
            >新建表</el-button
          >
          <el-button plain size="small" @click="addVisible = true"
            >添加公共数据项</el-button
          >
          <el-button plain size="small" @click="handleImportSource"
            >导入原始数据项</el-button
          >
          <el-button plain size="small" @click="handleAdd">新增数据项</el-button>
          <el-dropdown trigger="click" @command="handleCommand">
            <el-button plain size="small">
              更多操作<el-icon class="el-icon--right"
                ><el-icon-arrow-down
              /></el-icon>
            </el-button>
            <template #dropdown><el-dropdown-menu>
              <el-dropdown-item command="check">
                <el-button size="small" type="text">已建表信息</el-button>
              </el-dropdown-item>
              <el-dropdown-item command="delete">
                <el-button size="small" type="text">批量删除</el-button>
              </el-dropdown-item>
            </el-dropdown-menu></template>
          </el-dropdown>
        </div>
      </div>
      <div class="main-table-wrap">
        <div class="table-body">
          <el-table
            class="table-lined"
            ref="multipleTable"
            border
            :data="
              objectFieldListFilter.slice(
                (page.currentpage - 1) * page.pagesize,
                page.currentpage * page.pagesize
              )
            "
            @selection-change="handleSelectionChange"
            :row-class-name="tableRowClassName"
            tooltip-effect="light"
            height="100%"
            style="width: 100%"
          >
      <el-table-column type="selection" align="center" fixed></el-table-column>
      <el-table-column
        prop="recno"
        align="center"
        label="序号"
        min-width="50"
        fixed
      ></el-table-column>
      <el-table-column
        prop="fieldChineseName"
        label="中文名描述"
        show-overflow-tooltip
        min-width="160px"
        fixed
      ></el-table-column>
      <el-table-column
        prop="columnName"
        label="英文名"
        show-overflow-tooltip
        min-width="160px"
        fixed
      ></el-table-column>
      <el-table-column
        prop="fieldType"
        show-overflow-tooltip
        label="字段类型"
        min-width="120px"
      >
        <template #default="scope">
          <span>{{ fieldTypeListMap[scope.row.fieldType] || '' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldLen"
        label="字段长度"
        align="right"
        min-width="120px"
      ></el-table-column>
      <!--          <el-table-column prop="fieldId" label="数据项唯一编码" show-overflow-tooltip min-width="160px">-->
      <!--               <template #default="scope">-->
      <!--                  <span>{{scope.row.label && scope.row.fieldId ? `${scope.row.fieldId}(${scope.row.label})` : scope.row.fieldId}}</span>-->
      <!--              </template>-->
      <!--          </el-table-column>-->
      <el-table-column
        prop="gadsjFieldId"
        label="数据元"
        width="120px"
      ></el-table-column>
      <el-table-column
        prop="determinerName"
        label="限定词"
        min-width="140px"
      ></el-table-column>
      <el-table-column
        prop="isQuery"
        label="可查询"
        align="center"
        min-width="80px"
      >
        <template #default="scope">
          <span>{{ scope.row.isQuery ? '是' : '否' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="isContorl"
        label="可布控"
        align="center"
        min-width="80px"
      >
        <template #default="scope">
          <span>{{ scope.row.isContorl ? '是' : '否' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldClassCh"
        label="字段分类"
        show-overflow-tooltip
        min-width="180px"
      ></el-table-column>
      <el-table-column
        prop="securityLevelCh"
        label="安全级别"
        min-width="120px"
      ></el-table-column>
      <el-table-column prop="sjlygcfl" label="数据项类型" min-width="140px">
        <template #default="scope">
          <span>{{ sjlygcflOptionsMap[scope.row.sjlygcfl] || '' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="pkRecnoStatus"
        label="主键"
        align="center"
        min-width="80px"
      >
        <template #default="scope">
          <span>{{ scope.row.pkRecnoStatus ? '是' : '否' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="md5IndexStatus"
        label="MD5计算列"
        align="center"
        min-width="100px"
      >
        <template #default="scope">
          <span>{{ scope.row.md5IndexStatus ? '是' : '否' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="reconciliationType"
        label="对账标识"
        align="center"
        min-width="120px"
      >
        <template #default="scope">
          <span v-if="scope.row.reconciliationType == 1">{{
            '对账标识字段'
          }}</span>
          <span v-else-if="scope.row.reconciliationType == 2">{{
            '对账时间字段'
          }}</span>
          <span v-else>{{ '' }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="partitionRecno"
        label="分区列标示"
        align=""
        min-width="120"
      >
        <template #default="scope">
          <span v-if="scope.row.partitionRecno == 1">{{ '一级分区列' }}</span>
          <span v-else-if="scope.row.partitionRecno == 2">{{
            '二级分区列'
          }}</span>
          <span v-else>{{ '非分区列' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="120" align="center" fixed="right">
        <template #default="scope">
          <el-icon class="icon-op" style="margin-right: 10px"
            ><el-icon-edit
          /></el-icon>
          <el-icon class="icon-op"><el-icon-delete /></el-icon>
        </template>
      </el-table-column>
        <template #empty>
          <el-empty
            :image-size="250"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
          </el-table>
        </div>
        <div class="table-footer">
          <div class="base-table-checkbox">
            <span style="padding-right: 20px"
              >已选择{{ multipleSelectionLength }}条数据</span
            >
            <el-checkbox
              v-model="checkAllTable"
              :indeterminate="isIndeterminate"
              @change="handleCheckAllChange"
              >全选</el-checkbox
            >
          </div>
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            class="page-right"
            :current-page="page.currentpage"
            :page-size="page.pagesize"
            :page-sizes="page.sizes"
            :total="page.total"
            layout="total, sizes, prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
      </div>
    </div>

    <!-- 已建表信息 -->
    <el-dialog
      v-if="createdInfoVisible"
      title="已建表信息"
      v-model="createdInfoVisible"
      width="1000px"
      @closed="createdInfoVisible = false"
      :close-on-click-modal="false"
    >
      <div>
        <CreatedInfoTab
          :isEdit="false"
          :editButtonDisabled="true"
          :dataInfoForm="dataInfoForm"
          @closeModal="createdInfoVisible = false"
          ref="CreatedInfoTab"
        />
      </div>
      <template #footer><span class="dialog-footer"> </span></template>
    </el-dialog>
    <!-- 数据项信息编辑 -->
    <el-dialog
      v-if="editVisible"
      :title="isEdit ? '数据项编辑' : '新增数据项'"
      v-model="editVisible"
      width="840px"
      @closed="closeItemEdit"
      :close-on-click-modal="false"
    >
      <div>
        <el-form
          :model="fieldData"
          ref="fieldForm"
          :rules="fieldRules"
          size="small"
          label-width="120px"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item label="中文名描述：" prop="fieldChineseName">
                <el-input
                  type="text"
                  v-model.trim="fieldData.fieldChineseName"
                  clearable
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="英文名：" prop="columnName">
                <el-input
                  type="text"
                  clearable
                  v-model.trim="fieldData.columnName"
                  :disabled="isDisabledFieldName(fieldData)"
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="字段类型：" prop="fieldType">
                <el-select
                  v-model="fieldData.fieldType"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in fieldTypeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="字段长度：" prop="fieldLen">
                <el-input
                  type="text"
                  v-model="fieldData.fieldLen"
                  clearable
                  onkeyup="value=value.replace(/([^-|(\d)])/g,'')"
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数据元：" prop="gadsjFieldId">
                <el-select
                  v-model="fieldData.gadsjFieldId"
                  :loading="loadingSelect"
                  clearable
                  filterable
                  remote
                  :remote-method="getGadsjFieldByText"
                  @focus.stop="getGadsjFieldByText()"
                  @change="gadsjFieldChange($event, fieldData)"
                  :disabled="isDisabledFieldName(fieldData)"
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in gadsjFieldList"
                    :key="item.value"
                    :label="`${item.value}(${item.label})`"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="限定词：" prop="determinerId">
                <el-select
                  v-model="fieldData.determinerId"
                  filterable
                  clearable
                  :disabled="isDisabledSelect(fieldData)"
                  @change="determinerIdChange"
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in determineList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
                <el-icon class="icon-op" style="margin-left: 10px"
                  ><el-icon-refresh-right
                /></el-icon>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="数据项唯一编码：" prop="fieldId">
                <el-input
                  type="text"
                  :disabled="true"
                  v-model.trim="fieldData.fieldId"
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="可查询：" prop="isQuery">
                <el-radio-group
                  v-model="fieldData.isQuery"
                  @change="isQueryChange($event, fieldData)"
                >
                  <el-radio :label="1">是</el-radio>
                  <el-radio :label="0">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="可布控：" prop="isContorl">
                <el-radio-group v-model="fieldData.isContorl">
                  <el-radio :label="1">是</el-radio>
                  <el-radio :label="0">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="字段分类：">
                <el-cascader
                  ref="fieldCascader"
                  v-model="fieldData.fieldClassArr"
                  :options="fieldClassList"
                  :props="{ expandTrigger: 'hover' }"
                  clearable
                  @change="fieldClassIdChange($event, fieldData)"
                  style="width: 220px"
                >
                </el-cascader>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="安全级别：">
                <el-select
                  v-model="fieldData.securityLevel"
                  @change="securityLevelChange($event, fieldData)"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in securityLevelList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :disabled="item.disabled"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数据项类型：">
                <el-select
                  v-model="fieldData.sjlygcfl"
                  filterable
                  clearable
                  @change="sjxlxChange($event, fieldData)"
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in sjlygcflOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                    <span>{{ `${item.label}(${item.value})` }}</span>
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="对账标识：">
                <el-select
                  v-model="fieldData.reconciliationType"
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in reconciliationTypeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                    <span>{{ `${item.label}(${item.value})` }}</span>
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="主键：">
                <el-radio-group
                  v-model="fieldData.pkRecnoStatus"
                  @change="changePK"
                >
                  <el-radio :label="true">是</el-radio>
                  <el-radio :label="false">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="MD5计算列：">
                <el-radio-group v-model="fieldData.md5IndexStatus">
                  <el-radio :label="true">是</el-radio>
                  <el-radio :label="false">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="分区列标示：">
                <el-select
                  v-model="fieldData.partitionRecno"
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in partitionRecnoOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                    :disabled="item.disabled"
                  >
                    <span>{{ `${item.label}` }}</span>
                  </el-option>
                </el-select>
                <el-popover placement="right" trigger="hover">
                  <div>
                    建表字段为DT时，只能选择二级分区列；
                    <br />一级分区列必须是主键
                  </div>
                  <el-icon style="margin-left: 5px"
                    ><el-icon-question
                  /></el-icon>
                </el-popover>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeItemEdit">取 消</el-button>
        <el-button type="primary" @click="editConfirm">确 定</el-button>
      </span></template>
    </el-dialog>

    <!-- 添加公共数据项 -->
    <el-dialog
      title="公共数据项选择"
      v-model="addVisible"
      width="1000px"
      @closed="closeAddPublicData"
      :close-on-click-modal="false"
    >
      <div>
        <span>公共数据项分组：</span>
        <el-select
          v-model="groupName"
          value-key="value"
          @change="groupChange"
          size="small"
          style="width: 300px; margin-bottom: 15px"
        >
          <el-option
            v-for="item in groupList"
            :key="item.label"
            :label="item.label"
            :value="item"
          ></el-option>
        </el-select>
        <div class="header-title">数据项信息预览</div>
        <div class="dialog-table-wrap dialog-table-wrap--tall">
          <el-table
            class="table-lined"
            ref="addMultipleTable"
            border
            :data="publicDataFieldList"
            height="100%"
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
            prop="fieldChineseName"
            show-overflow-tooltip
            label="数据项中文名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldId"
            show-overflow-tooltip
            label="数据项唯一编码"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldName"
            show-overflow-tooltip
            label="数据项英文名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="gadsjFieldId"
            show-overflow-tooltip
            label="数据元"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="determinerName"
            show-overflow-tooltip
            label="限定词"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="isQuery"
            label="可查询"
            align="center"
            min-width="90px"
            :disabled="noChoose"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.isQuery"
                :true-label="1"
                :false-label="0"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            prop="isContorl"
            label="可布控"
            align="center"
            min-width="90px"
            :disabled="noChoose"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.isContorl"
                :true-label="1"
                :false-label="0"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            prop="md5IndexStatus"
            label="MD5计算列"
            align="center"
            min-width="110px"
            :disabled="noChoose"
          >
            <template #default="scope">
              <el-checkbox v-model="scope.row.md5IndexStatus"></el-checkbox>
            </template>
          </el-table-column>
          <template #empty>
            <el-empty
              :image-size="250"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
          </el-table>
        </div>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="addVisible = false">取 消</el-button>
        <el-button type="primary" @click="addPublicData">确 定</el-button>
      </span></template>
    </el-dialog>
    <!-- 导入原始数据项 -->
    <el-dialog
      title="导入原始数据项"
      v-model="importVisible"
      width="830px"
      :close-on-click-modal="false"
    >
      <div>
        <df-search
          ref="simpleSearch"
          placehodlerContent="输入中文名或英文名关键词"
          @search="importSearchHandle"
          class="mb-m"
        ></df-search>
        <div class="dialog-table-wrap dialog-table-wrap--compact">
          <el-table
            class="table-lined mb-m"
            ref="importMultipleTable"
            border
            :data="importSourceTableDataFilter"
            @selection-change="handleSelectionChangeImport"
            height="100%"
            tooltip-effect="light"
            style="width: 100%"
          >
          <el-table-column
            type="selection"
            width="45"
            align="center"
          ></el-table-column>
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="fieldChineseName"
            show-overflow-tooltip
            label="中文描述"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldName"
            show-overflow-tooltip
            label="英文名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldType"
            show-overflow-tooltip
            label="数据类型"
            min-width="100px"
          ></el-table-column>
          <el-table-column
            prop="fieldLen"
            show-overflow-tooltip
            label="数据长度"
            align="right"
            min-width="100px"
          ></el-table-column>
          <el-table-column
            prop="fieldId"
            show-overflow-tooltip
            label="数据元"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="determinerId"
            show-overflow-tooltip
            label="限定词"
            min-width="120px"
          ></el-table-column>
          </el-table>
        </div>
        <el-checkbox
          v-model="checkAll"
          :indeterminate="
            importMultipleSelection.length > 0 &&
            importMultipleSelection.length != importSourceTableData.length
          "
          @change="checkChange"
        >
          {{ checkAll ? '反选' : '全选' }}
        </el-checkbox>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="importVisible = false">取 消</el-button>
        <el-button type="primary" @click="confirmImportSource">确 定</el-button>
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images';
import {
  ArrowDown as ElIconArrowDown,
  Edit as ElIconEdit,
  Delete as ElIconDelete,
  RefreshRight as ElIconRefreshRight,
  QuestionFilled as ElIconQuestion } from
'@element-plus/icons';
import { mapState } from 'vuex';
import cloneDeep from 'lodash/cloneDeep';
import uniqBy from 'lodash/uniqBy';

import SimpleButton from '@/components/df-commons/df-button';
import {
  getDataResourceInformation,
  sourceRelationShipDataGet,
  resourceManageObjectField,
  getAllFieldClassList,
  searchFieldSecurityLevelList,
  getGadsjFieldByText,
  searchSynlteFieldById,
  addTableColumnByEtl,
  initSourceFieldTable } from
'@/api/dataDefinition/dataDefinition';
// eslint-disable-next-line no-unused-vars
import CreatedInfoTab from '@/views/page/dataStandardManager/components/CreatedInfoTab';
import {
  searchDeterminerNameList,
  searchGroupName,
  searchPublicDataByGroupName } from
'@/api/dataStandardManager/dataSetManagement';
import uuidv1 from 'uuid/v1';
export default {
  components: {

    'simple-button': SimpleButton,
    CreatedInfoTab,
    ElIconArrowDown,
    ElIconEdit,
    ElIconDelete,
    ElIconRefreshRight,
    ElIconQuestion
  },
  name: 'dataItem',
  data() {
    return {
      loadingItem: false,
      loadingSelect: false,
      noChoose: true,
      currentInputVal: '',
      sourceTableData: [],
      objectFieldList: [], // 从接口取到的原始数据
      objectFieldListFilter: [], // 搜索之后的数据
      multipleSelection: [],
      editVisible: false,
      createdInfoVisible: false,
      fieldData: {
        fieldChineseName: '',
        columnName: '',
        fieldType: '',
        fieldLen: '',
        label: '',
        synlteFieldMemo: '',
        gadsjId: '',
        fieldId: '',
        gadsjFieldId: '',
        determinerId: '',
        determinerName: '',
        isQuery: '',
        isContorl: '',
        fieldClassArr: [],
        fieldClassId: '',
        fieldClassCh: '',
        securityLevel: '',
        securityLevelCh: '',
        sjlygcfl: '',
        pkRecnoStatus: '',
        md5IndexStatus: '',
        reconciliationType: '',
        partitionRecno: '0'
      },
      isEdit: false,
      fieldRules: {
        fieldChineseName: [
        { required: true, message: '请输入', trigger: 'change' }],

        columnName: [{ required: true, message: '请输入', trigger: 'change' }],
        fieldLen: [{ required: true, message: '请输入', trigger: 'change' }],
        fieldId: [{ required: true, message: '请选择', trigger: 'change' }],
        gadsjFieldId: [
        { required: true, message: '请选择', trigger: 'change' }]

      },

      determineList: [],
      fieldClassList: [],
      securityLevelList: [
      {
        value: '01',
        label: '第一级'
      },
      {
        value: '02',
        label: '第二级'
      },
      {
        value: '03',
        label: '第三级'
      },
      {
        value: '04',
        label: '第四级'
      },
      {
        value: '05',
        label: '第五级'
      },
      {
        value: '06',
        label: '第六级'
      },
      {
        value: '07',
        label: '第七级'
      },
      {
        value: '08',
        label: '第八级'
      }],

      sjlygcflOptions: [
      {
        label: '原始数据项',
        value: 0
      },
      {
        label: '标签数据项',
        value: 1
      },
      {
        label: '关联数据项',
        value: 2
      },
      {
        label: '标准化数据项',
        value: 3
      },
      {
        label: '回溯数据项',
        value: 4
      },
      {
        label: '公共数据项',
        value: 5
      }],

      reconciliationTypeOptions: [
      {
        label: '对账标识字段',
        value: 1
      },
      {
        label: '对账时间字段',
        value: 2
      }],

      partitionRecnoOptions: [
      {
        label: '非分区列',
        value: '0',
        disabled: false
      },
      {
        label: '一级分区列',
        value: '1',
        disabled: false
      },
      {
        label: '二级分区列',
        value: '2',
        disabled: false
      }],

      sjlygcflOptionsMap: {
        0: '原始数据项',
        1: '标签数据项',
        2: '关联数据项',
        3: '标准化数据项',
        4: '回溯数据项',
        5: '公共数据项'
      },
      gadsjFieldList: [],
      fieldTypeList: [
      {
        label: '整型',
        value: '0'
      },
      {
        label: '浮点型',
        value: '1'
      },
      {
        label: '字符串类型',
        value: '2'
      },
      {
        label: '日期型，格式为yyyyMMdd',
        value: '3'
      },
      {
        label: '日期型，格式为yyyyMMddHH:mm:ss',
        value: '4'
      },
      {
        label: 'Long类型',
        value: '6'
      },
      {
        label: 'double类型',
        value: '7'
      }],

      fieldTypeListMap: {
        0: '整型',
        1: '浮点型',
        2: '字符串类型',
        3: '日期型，格式为yyyyMMdd',
        4: '日期型，格式为yyyyMMddHH:mm:ss',
        6: 'Long类型',
        7: 'double类型'
      },
      groupName: {},
      groupList: [],
      publicDataFieldList: [],
      addVisible: false,
      importVisible: false,
      importSourceTableData: [],
      importSourceTableDataFilter: [],
      checkAll: true,
      importMultipleSelection: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0
      },
      validateItem: [],
      goToETLParams: {
        dataCenterId: '',
        dataCenterName: '',
        dataId: '',
        dataIdCh: '',
        tableId: '',
        sourceProtocol: '',
        sourceFirmCode: '',
        tableType: '', // 平台类型
        tableProjec: '', // 项目名
        tableNameReal: '' // 数据表名
      },
      multipleSelectionLength: 0,
      checkAllTable: false,
      isIndeterminate: false,
      dataInfoForm: {
        realTablename: '',
        tableId: '',
        dataSourceName: ''
      }
    };
  },
  computed: {
    // 数据集定义tab页 数据分级、使用状态值、建表disabled状态
    ...mapState('dataStandardDefinition', [
    'dataLevel',
    'storageTableStatus',
    'isCreate',
    'tableId']
    ),
    tableId() {
      return (
        this.$parent.$parent.$children[1].$children &&
        this.$parent.$parent.$children[1].$children[0].dataInfoForm.tableId);

    },
    realTablename() {
      return (
        this.$parent.$parent.$children[1].$children &&
        this.$parent.$parent.$children[1].$children[0].dataInfoForm.
        realTablename);

    },
    dataSourceName() {
      return (
        this.$parent.$parent.$children[1].$children &&
        this.$parent.$parent.$children[1].$children[0].dataInfoForm.
        dataSourceName);

    },
  },
  watch: {
    dataLevel(val) {
      // 根据最新的数据集定义的数据分级、设置数据项定义的安全级别禁用选项
      this.securityLevelListDisabled();
    },
    loadingItem(val) {
      this.$store.commit('dataStandardDefinition/SET_DATAITEM_LOADING', val);
    },
    tableId() {
      return (
        this.$parent.$parent.$children[1].$children &&
        this.$parent.$parent.$children[1].$children[0].dataInfoForm.tableId);

    }
  },
  mounted() {
    this.searchHandle(); // 前端分页数据浅拷贝
    this.initDataItem();
  },
  methods: {
    getImageUrl,
    initDataItem() {
      this.loadingItem = true;
      // 获取数据项信息 (从数据定义进来、探查进来(编辑)才调用)
      let resourceRequest =
      this.$route.query.jumpType == 'edit' ?
      this.resourceManageObjectField() :
      new Promise((resolve, reject) => {
        resolve('success');
      });
      Promise.all([
      this.getDataResourceInformationAndSourceRelationShipDataGet(), // 获取数据来源信息
      resourceRequest]
      ).
      then((res) => {
        this.loadingItem = false;
      }).
      catch((err) => {
        this.loadingItem = false;
      });

      // 限定词下拉数据
      this.searchDeterminerNameList();
      // 字段分类下拉框
      this.getAllFieldClassList();
      // 公共数据项分组下拉数据
      this.getGroupList();
    },

    /** 主键改变 */
    changePK() {
      let columnText = this.fieldData.columnName;
      if (this.fieldData.pkRecnoStatus) {
        if (columnText.trim().toUpperCase() == 'DT') {
          this.partitionRecnoOptions.forEach((element) => {
            element.disabled = false;
            if (element.label == '一级分区列') {
              element.disabled = true;
            }
          });
        } else {
          this.partitionRecnoOptions.forEach((element) => {
            element.disabled = false;
            if (element.label == '二级分区列') {
              element.disabled = true;
            }
          });
        }
      } else {
        this.partitionRecnoOptions.forEach((element) => {
          if (element.label == '二级分区列' || element.label == '一级分区列') {
            element.disabled = true;
          }
        });
        this.fieldData.partitionRecno = '0';
      }
      this.$forceUpdate();
    },

    // 安全级别禁用选项处理
    securityLevelListDisabled() {
      if (this.dataLevel === '01') {
        this.securityLevelList.forEach((item) => {
          let flag = item.value == '01' ? false : true;
          item.disabled = flag;
        });
      }
      if (this.dataLevel === '02') {
        this.securityLevelList.forEach((item) => {
          let flag =
          item.value == '01' || item.value == '02' || item.value == '03' ?
          false :
          true;
          item.disabled = flag;
        });
      }
      if (this.dataLevel === '03') {
        this.securityLevelList.forEach((item) => {
          let flag = item.value == '07' || item.value == '08' ? true : false;
          item.disabled = flag;
        });
      }
      if (this.dataLevel === '04') {
        this.securityLevelList.forEach((item) => {
          item.disabled = false;
        });
      }
      this.securityLevelDefault();
    },
    // 根据数据集定义的数据分级，确定安全级别默认值
    securityLevelDefault() {
      this.objectFieldListFilter.forEach((item) => {
        if (this.checkIsNull(item.securityLevel)) {
          item.securityLevel = '01';
          item.securityLevelCh = '第一级';
        }
      });
    },
    //判断是否为空
    checkIsNull(value) {
      if (
      value == 'undefine' ||
      value == null ||
      value == 'NaN' ||
      value == '')
      {
        return true;
      }
      return false;
    },

    // 获取数据来源信息
    getDataResourceInformationAndSourceRelationShipDataGet() {
      this.sourceTableData = [];
      let methodsUrl = sourceRelationShipDataGet,
        params = {};
      /** 1. 从数据定义进来时 */
      if (this.$route.query.jumpUrl == 'dataDefinition') {
        methodsUrl = sourceRelationShipDataGet;
        params = {
          tableId: this.tableId
        };
      }
      /** 2. 从探查进来时 */
      if (this.$route.query.jumpUrl == 'explorationAnalysis') {
        methodsUrl = getDataResourceInformation;
        params = {
          dataId: this.$route.query.dataId,
          project: this.$route.query.project,
          tableName: this.$route.query.tableName
        };
      }
      return new Promise((resolve, reject) => {
        methodsUrl(params).
        then((response) => {
          if (!!response.data) {
            let obj = {};
            /** 1. 从数据定义进来时 */
            if (
            this.$route.query.jumpUrl == 'dataDefinition' &&
            response.data.length > 0)
            {
              let res = response.data && response.data[0] || {};
              obj = Object.assign({}, res, {
                tableNameCN: res && res.dataName,
                tableNameEN: res && res.realTableName,
                resourceId: res && res.dataId,
                dataId: res && res.dataId
              });
              this.goToETLParams.dataCenterId = res && res.centerId;
              this.goToETLParams.dataCenterName = res && res.centerName;
              this.goToETLParams.dataId = res && res.dataId;
              this.goToETLParams.dataIdCh = res && res.dataIdCh;
              this.goToETLParams.tableId = res && res.tableId;
              this.goToETLParams.sourceFirmCode = res && res.sourceFirm;
              this.goToETLParams.sourceProtocol = res && res.sourceProtocol;
              this.goToETLParams.tableType = res && res.resType;
              this.goToETLParams.tableProjec = res && res.project;
              this.goToETLParams.tableNameReal = res && res.realTableName;
            }
            /** 2. 从探查进来时 */
            if (this.$route.query.jumpUrl == 'explorationAnalysis') {
              obj = Object.assign({}, response.data, {
                sourceProtocol: response.data.sourceId,
                sourceId: response.data.sourceId,
                sourceSystem: response.data.sourceProtocolCode,
                sourceFirm: response.data.sourceFirmCode,
                tableNameCN: response.data.tableNameCh || '',
                tableNameEN: response.data.dataSourceName,
                project: response.data.project,
                resourceId: response.data.dataBaseId,
                dataId: response.data.dataBaseId,
                resType: response.data.dataBaseId,
                dataIdCh: response.data.resName,
                tableId: this.tableId
              });
              let res = response.data;
              this.goToETLParams.dataCenterId = res && res.centerId;
              this.goToETLParams.dataCenterName = res && res.centerName;
              this.goToETLParams.dataId = res && res.dataBaseId;
              this.goToETLParams.dataIdCh = res && res.resName;
              this.goToETLParams.tableId = this.tableId;
              this.goToETLParams.sourceFirmCode = res && res.sourceFirmCode;
              this.goToETLParams.sourceProtocol =
              res && res.sourceProtocolCode;
              this.goToETLParams.tableType = res && res.resType;
              this.goToETLParams.tableProjec = res && res.project;
              this.goToETLParams.tableNameReal = res && res.dataSourceName;
            }
            if (Object.keys(obj).length > 0) {
              this.sourceTableData.push(obj);
              this.$store.commit(
                'dataStandardDefinition/SET_SOURCE_DATA',
                this.sourceTableData
              );
              this.addTableColumnByEtl(this.sourceTableData[0] || {});
            }
          }

          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },
    getGoToETLParams() {
      return this.goToETLParams;
    },
    // 把原始数据项存入库中
    addTableColumnByEtl(obj) {
      let params = {
        sourceProtocol: obj && obj.sourceProtocol,
        sourceSystem: obj && obj.sourceSystem,
        sourceFirm: obj && obj.sourceFirm,
        tableName: obj && obj.tableNameEN,
        tableId: obj && obj.tableId,
        dataCenterId: obj && obj.centerId,
        project: obj && obj.project,
        resourceId: obj && obj.resourceId
      };
      return new Promise((resolve, reject) => {
        addTableColumnByEtl(params).
        then((response) => {
          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },
    // 获取数据项信息
    resourceManageObjectField() {
      let params = {
        tableId: this.tableId
      };
      return new Promise((resolve, reject) => {
        resourceManageObjectField(params).
        then((response) => {
          if (response.data) {
            // 数据项信息
            let arr = response.data || [];
            arr.forEach((item) => {
              // 1、解析fieldId的值来回显数据元gadsjId
              let gadsjId = '';
              if (!!item.fieldId) {
                let indexFlag = item.fieldId.indexOf('_') > -1;
                gadsjId = indexFlag ?
                item.fieldId.substring(item.fieldId.indexOf('_') + 1) :
                item.fieldId;
              }
              // 2、gadsjFieldId为空时不回显
              if (!item.gadsjFieldId) {
                gadsjId = '';
              }
              item.gadsjId = gadsjId;
              item.uuid = uuidv1();
            });
            this.objectFieldList = cloneDeep(arr);
            this.objectFieldListFilter = this.objectFieldList;
            this.page.total = this.objectFieldListFilter.length;
          }
          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },

    // 根据二级节点value查找对应的一级节点
    getParentsById(list, id) {
      for (let i in list) {
        if (list[i].value == id) {
          return [list[i].value];
        }
        if (list[i].children) {
          let node = this.getParentsById(list[i].children, id);
          if (node !== undefined) {
            node.unshift(list[i].value);
            return node;
          }
        }
      }
    },

    // 数据项搜索
    searchHandle(val) {
      this.currentInputVal = val;
      if (!val) {
        this.objectFieldListFilter = this.objectFieldList;
        this.resetTable();
      } else {
        this.objectFieldListFilter = this.objectFieldList.filter((item) => {
          if (
          item.fieldChineseName &&
          item.fieldChineseName.indexOf(val) > -1 ||
          item.columnName && item.columnName.indexOf(val) > -1)
          {
            return item;
          }
        });
        this.resetTable();
      }
    },
    clearSearchHandle() {
      this.currentInputVal = '';
      this.$refs.simpleSearch.clearInputVal();
    },
    // 搜索后重置表格数据
    resetTable() {
      this.page.currentpage = 1;
      this.page.total = this.objectFieldListFilter.length;
    },
    handleCurrentChange(val) {
      this.page.currentpage = val;
    },
    handleSizeChange(val) {
      this.page.pagesize = val;
    },
    // 多选
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    //表格全选
    handleCheckAllChange(val) {
      this.isIndeterminate = false;
      if (val) {
        this.multipleSelectionLength = this.page.total;
        this.multipleSelection = this.objectFieldListFilter;
        this.$nextTick(() => {
          this.objectFieldListFilter.forEach((row) => {
            this.$refs.multipleTable.toggleRowSelection(row, true);
          });
        });
      } else {
        this.multipleSelectionLength = 0;
        this.multipleSelection = [];
        this.$nextTick(() => {
          this.$refs.multipleTable.clearSelection();
        });
      }
    },

    // 新增数据项信息
    handleAdd() {
      this.isEdit = false;
      this.editVisible = true;
      let recno =
      this.objectFieldList.length == 0 ?
      0 :
      this.objectFieldList[this.objectFieldList.length - 1].recno + 1;
      let obj = {
        recno: recno,
        uuid: uuidv1(),
        columnName: '',
        fieldChineseName: '',
        fieldName: '',
        fieldType: '',
        fieldLen: '',
        label: '',
        synlteFieldMemo: '',
        gadsjId: '', // 前端用到的字段
        gadsjFieldId: '',
        fieldClassArr: [], // 前端用到的字段(用于el-Cascader回显数据)
        fieldId: '',
        determinerId: '',
        determinerName: '',
        isQuery: 0,
        isContorl: 0,
        fieldClassId: '',
        securityLevel: '01',
        securityLevelCh: '第一级',
        pkRecnoStatus: false,
        md5IndexStatus: false,
        reconciliationType: '',
        updateStatus: 1, // 新增
        sjlygcfl: 3, // 新增数据项类型默认：标准数据项
        partitionRecno: '0'
      };
      this.$nextTick(() => {
        Object.assign(this.fieldData, obj);
      });
      this.changePK();
    },
    // 编辑数据项信息
    handleEditRow(row) {
      this.isEdit = true;
      this.editVisible = true;
      // 弹框中数据项唯一编码回显
      this.gadsjFieldList = [];
      if (row.fieldId && row.label && row.synlteFieldMemo) {
        this.gadsjFieldList.unshift({
          value: row.fieldId,
          label: row.label,
          memo: row.synlteFieldMemo
        });
      }
      // 字段分类el-Cascader回显
      let fieldClassArr =
      this.getParentsById(this.fieldClassList, row.fieldClassId) || [];
      row.fieldClassArr = fieldClassArr;
      this.$nextTick(() => {
        Object.assign(this.fieldData, row);
      });
      this.changePK();
    },
    // 已建表信息
    handleCreatedInfoRow() {
      this.dataInfoForm.tableId = this.tableId;
      this.dataInfoForm.realTablename = this.realTablename.toUpperCase();
      this.dataInfoForm.dataSourceName = this.dataSourceName;
      this.$nextTick(() => {
        this.$refs.CreatedInfoTab.getAllStandardTableCreatedList(this.tableId);
      });
      this.createdInfoVisible = true;
    },
    editConfirm() {
      // 数据项信息中文名、英文名、字段长度、数据元不能为空
      this.$refs.fieldForm.validate((valid) => {
        if (valid) {
          // 不同行的中文名(fieldChineseName)、英文名列(columnName)不能重复，数据元+限定词不能重复(相同的数据元要设置不同的限定词)
          let nameCH = this.objectFieldList.some(
            (item) =>
            item.uuid != this.fieldData.uuid &&
            item.fieldChineseName == this.fieldData.fieldChineseName
          );
          if (nameCH) {
            this.$message({
              type: 'warning',
              message: '数据项信息中文名不能重复！'
            });
            return;
          }
          let nameEN = this.objectFieldList.some(
            (item) =>
            item.uuid != this.fieldData.uuid &&
            item.columnName == this.fieldData.columnName
          );
          if (nameEN) {
            this.$message({
              type: 'warning',
              message: '数据项信息英文名不能重复！'
            });
            return;
          }
          let flag = this.objectFieldList.some(
            (item) =>
            item.uuid != this.fieldData.uuid &&
            item.gadsjFieldId == this.fieldData.gadsjFieldId &&
            item.determinerId == this.fieldData.determinerId
          );
          if (flag) {
            this.$message({
              type: 'warning',
              message:
              '数据项信息中有相同的数据元+限定词的组合，请添加或更改限定词！'
            });
            return;
          }

          // 字段分类默认值
          if (this.fieldData.fieldClassArr.length == 0) {
            this.fieldData.fieldClassId = '90';
            this.fieldData.fieldClassCh = '其他未归类信息';
          }

          if (this.isEdit) {
            this.objectFieldListFilter.forEach((item) => {
              if (item.uuid == this.fieldData.uuid) {
                Object.assign(item, this.fieldData);
              }
            });
          } else {
            this.objectFieldListFilter.push(this.fieldData);
            this.page.total = this.objectFieldListFilter.length;
          }
          this.closeItemEdit();
        } else {
          return false;
        }
      });
    },
    closeItemEdit() {
      ;this.fieldData = {
        fieldChineseName: '',
        columnName: '',
        fieldType: '',
        fieldLen: '',
        label: '',
        synlteFieldMemo: '',
        gadsjId: '',
        fieldId: '',
        gadsjFieldId: '',
        determinerId: '',
        determinerName: '',
        isQuery: '',
        isContorl: '',
        fieldClassArr: [],
        fieldClassId: '',
        fieldClassCh: '',
        securityLevel: '',
        securityLevelCh: '',
        sjlygcfl: '',
        pkRecnoStatus: '',
        md5IndexStatus: '',
        reconciliationType: '',
        partitionRecno: '0'
      },
      this.$refs.fieldForm.clearValidate();
      this.editVisible = false;
    },

    // 行状态用来提示校验结果
    tableRowClassName({ row, rowIndex }) {
      if (this.validateItem.indexOf(row.uuid) != -1) {
        return 'warning-row';
      }
      return '';
    },

    // 数据项信息校验
    objectFieldTableValidate() {
      let chineseNameObj = {},
        columnNameObj = {},
        idStrObj = {};
      this.objectFieldList.forEach((item) => {
        // 中文名集合
        let fieldChineseName = item.fieldChineseName;
        if (Object.keys(chineseNameObj).indexOf(fieldChineseName) === -1) {
          chineseNameObj[fieldChineseName] = [];
        }
        chineseNameObj[fieldChineseName].push(item);
        // 英文名集合
        let columnName = item.columnName;
        if (Object.keys(columnNameObj).indexOf(columnName) === -1) {
          columnNameObj[columnName] = [];
        }
        columnNameObj[columnName].push(item);
        // 数据元、限定词集合
        let idStr = item.gadsjFieldId + '/' + item.determinerId;
        if (Object.keys(idStrObj).indexOf(idStr) === -1) {
          idStrObj[idStr] = [];
        }
        idStrObj[idStr].push(item);
      });

      // 3.不同行的中文名(fieldChineseName) 不能重复
      let uuidArr = [];
      for (let k in chineseNameObj) {
        if (chineseNameObj[k].length > 1) {
          uuidArr = uuidArr.concat(chineseNameObj[k].map((item) => item.uuid));
        }
      }
      // this.validateItem = uuidArr
      // if(this.validateItem.length > 0) {
      //   this.$parent.activeName = '1'
      //   this.$message({
      //     showClose: true,
      //     type: 'warning',
      //     message: '数据项信息中文名不能重复！',
      //     duration: 5000,
      //   });
      //   return false;
      // }

      // 3.不同行的英文名列(columnName) 不能重复
      uuidArr = [];
      for (let k in columnNameObj) {
        if (columnNameObj[k].length > 1) {
          uuidArr = uuidArr.concat(columnNameObj[k].map((item) => item.uuid));
        }
      }
      this.validateItem = uuidArr;
      if (this.validateItem.length > 0) {
        this.$parent.activeName = '1';
        this.$message({
          showClose: true,
          type: 'warning',
          message: '数据项信息英文名不能重复！',
          duration: 5000
        });
        return false;
      }

      // // 3.不同行的 数据元+限定词不能重复(相同的数据元要设置不同的限定词)
      // uuidArr = []
      // for(let k in idStrObj) {
      //   if(idStrObj[k].length > 1) {
      //     uuidArr = uuidArr.concat(idStrObj[k].map(item => item.uuid))
      //   }
      // }
      // this.validateItem = uuidArr
      // if(this.validateItem.length > 0) {
      //   this.$parent.activeName = '1'
      //   this.$message({
      //     showClose: true,
      //     type: 'warning',
      //     message: '数据项信息中有相同的数据元+限定词的组合，请添加或更改限定词！',
      //     duration: 5000,
      //   });
      //   return false;
      // } else {
      //   return true;
      // }
      return true;
    },

    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message({
          showClose: true,
          message: '请至少选择一条数据进行操作',
          type: 'warning'
        });
        return;
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
      }).
      then(() => {
        this.handleDeleteAll();
      }).
      catch(() => {});
    },
    handleDeleteAll() {
      this.objectFieldList = this.objectFieldList.filter((item) => {
        return this.multipleSelection.every((n) => {
          return n.uuid != item.uuid;
        });
      });
      this.searchHandle(this.currentInputVal);
    },
    handleDeleteRow(row) {
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
      }).
      then(() => {
        this.objectFieldList = this.objectFieldList.filter(
          (item) => item.uuid != row.uuid
        );
        this.searchHandle(this.currentInputVal);
      }).
      catch(() => {});
    },
    // 更多操作
    handleCommand(val) {
      if (val == 'delete') {
        this.beforeDelete();
      }
      if (val == 'check') {
        this.handleCreatedInfoRow();
      }
    },

    // 跳转至来源数据对应的数据探查分析详情页面
    toJumpExplorationAnalysis(row) {
      let obj = this.sourceTableData[0] || {};
      let param = {
        resourceId: obj && obj.resourceId || '',
        resourceType: obj && obj.resType || '',
        detectId: '',
        project: obj && obj.project,
        tableNameEN: obj && obj.tableNameEN || '',
        tableNameCN: obj && obj.tableNameCN || '',
        tableType: 1
      };
      let routeData = this.$router.resolve({
        path: '/dataJobs/explorationAnalysis',
        query: param
      });
      window.open(routeData.href, '_blank');
    },

    // 建表
    createTable() {
      this.$router.push({
        name: 'dataTableBuilding',
        query: {
          tableId: this.tableId
        }
      });
    },

    // 获取数据项分组
    getGroupList() {
      return new Promise((resolve, reject) => {
        searchGroupName().
        then((response) => {
          this.groupList = [...response.data];

          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },
    groupChange(val) {
      let params = {
        groupName: val.label
      };
      return new Promise((resolve, reject) => {
        searchPublicDataByGroupName(params).
        then((response) => {
          this.publicDataFieldList = response.data.publicDataFieldList || [];

          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },
    addPublicData() {
      if (!this.groupName || Object.keys(this.groupName).length == 0) {
        this.$message({
          showClose: true,
          message: '请选择公共数据项分组',
          type: 'warning'
        });
        return;
      }
      if (this.publicDataFieldList.length == 0) {
        this.$message({
          showClose: true,
          message: '选择的公共数据项为空，无法添加',
          type: 'warning'
        });
        return;
      }
      this.addVisible = false;
      this.clearSearchHandle();
      let arr = this.publicDataFieldList;
      arr.forEach((item) => {
        // 1、解析fieldId的值来回显数据元gadsjId
        let gadsjId = '';
        if (!!item.fieldId) {
          let indexFlag = item.fieldId.indexOf('_') > -1;
          gadsjId = indexFlag ?
          item.fieldId.substring(item.fieldId.indexOf('_') + 1) :
          item.fieldId;
        }
        // 2、gadsjFieldId为空时不回显
        if (!item.gadsjFieldId) {
          gadsjId = '';
        }
        item.gadsjId = gadsjId;
        item.updateStatus = 1; // 新增
        item.uuid = uuidv1();
        item.sjlygcfl = 5;
        item.fieldClassArr = []; // 字段分类
        item.securityLevel = '01'; // 安全级别
        item.securityLevelCh = '第一级';
        item.gadsjFieldId = item.fieldId;
        item.reconciliationType = '';
        item.partitionRecno = '0';
        if (!this.checkIsNull(item.determinerId)) {
          let fieldId = this.createFieldId(item.determinerId, item.gadsjFieldId);
          item.fieldId = fieldId;
        }
      });
      this.objectFieldList = [...arr, ...this.objectFieldList];
      this.objectFieldListFilter = this.objectFieldList;
      this.resetTable();
    },
    closeAddPublicData() {
      this.groupName = '';
      this.publicDataFieldList = [];
    },
    // 原始数据项搜索
    importSearchHandle(val) {
      if (!val) {
        this.importSourceTableDataFilter = this.importSourceTableData;
      } else {
        this.importSourceTableDataFilter = this.importSourceTableData.filter(
          (item) => {
            if (
            item.fieldChineseName &&
            item.fieldChineseName.indexOf(val) > -1 ||
            item.fieldName && item.fieldName.indexOf(val) > -1)
            {
              return item;
            }
          }
        );
      }
    },
    // 导入原始数据项
    handleImportSource() {
      if (this.sourceTableData.length == 0) {
        this.$message({
          showClose: true,
          message: '请先指定原始数据来源信息，再进行导入操作',
          type: 'warning'
        });
        return;
      }
      this.importVisible = true;
      this.importSourceTableData = [];
      this.importSourceTableDataFilter = [];
      this.checkAll = true;
      let obj = this.sourceTableData[0] || {};
      let params = {
        sourceProtocol: obj && obj.sourceProtocol,
        sourceSystem: obj && obj.sourceSystem,
        sourceFirm: obj && obj.sourceFirm,
        tableName: obj && obj.tableNameEN,
        tableId: obj && obj.tableId
      };
      return new Promise((resolve, reject) => {
        initSourceFieldTable(params).
        then((response) => {
          resolve(response);
          this.importSourceTableData = [...response.data];
          this.importSourceTableDataFilter = this.importSourceTableData;
          this.importSourceTableDataFilter.forEach((item) => {
            item.sjlygcfl = 0;
          });
          // 默认全选
          this.checkChange(true);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },
    // 多选
    handleSelectionChangeImport(val) {
      this.importMultipleSelection = val;
      if (val.length == 0) {
        this.checkAll = false;
      }
      if (val.length == this.importSourceTableData) {
        this.checkAll = true;
      }
    },
    // 全选、反选
    checkChange(val) {
      this.importSourceTableData.forEach((item) => {
        this.$nextTick(() => {
          this.$refs.importMultipleTable.toggleRowSelection(item, val);
        });
      });
      this.importMultipleSelection = val ?
      this.$deepcopy(this.importSourceTableData) :
      [];
    },
    // 原始数据项导入
    confirmImportSource() {
      if (this.importMultipleSelection.length == 0) {
        this.$message({
          showClose: true,
          message: '请选择原始数据项',
          type: 'warning'
        });
        return;
      }
      this.importVisible = false;
      this.clearSearchHandle();
      let arr = this.importMultipleSelection;
      let recno = this.objectFieldList.length;
      arr.forEach((item) => {
        // item.fieldId = !!item.gadsjFieldId ? item.gadsjFieldId : item.fieldId  // gadsjFieldId存在时 fieldId取gadsjFieldId值
        item.gadsjId = item.fieldId;
        item.updateStatus = 1;
        item.uuid = uuidv1();
        item.fieldClassArr = [];
        if (this.checkIsNull(item.securityLevel)) {
          item.securityLevel = '01';
          item.securityLevelCh = '第一级';
        }
        item.label = !!item.fieldChineseName ? item.fieldChineseName : '';
        recno = recno + 1;
        item.recno = recno;
        item.gadsjFieldId = item.fieldId;
        item.reconciliationType = '';
        item.partitionRecno = '0';
        // 合成fieldId（objectfield.gadsj_fieldId + '_' + 限定词ID）
        if (
        !this.checkIsNull(item.determinerId) &&
        !this.checkIsNull(item.gadsjFieldId))
        {
          let filedId = this.createFieldId(item.determinerId, item.gadsjFieldId);
          item.fieldId = filedId;
        }
        // 字段类型代码
        item.fieldType = !!item.fieldTypeCode ? item.fieldTypeCode : item.fieldType;
      });
      this.objectFieldList = [...this.objectFieldList, ...arr];
      this.objectFieldListFilter = this.objectFieldList;
      this.resetTable();
    },

    // 英文名 disabled
    isDisabledFieldName(row) {
      return (
        this.$route.query.jumpType &&
        this.$route.query.jumpType.toLowerCase() === 'edit' &&
        !row.updateStatus);

    },
    // 数据元、限定词 disabled
    isDisabledSelect(row) {
      return (
        this.$route.query.jumpType &&
        this.$route.query.jumpType.toLowerCase() === 'edit' &&
        this.storageTableStatus == '已发布' &&
        !row.updateStatus);

    },
    determinerIdChange(val) {
      let arr = this.determineList.find((item) => item.value == val);
      this.fieldData.determinerName = arr.label;
      if (!this.checkIsNull(this.fieldData.gadsjFieldId)) {
        let fieldId = this.createFieldId(val, this.fieldData.gadsjFieldId);
        this.fieldData.fieldId = fieldId;
      }
    },

    // 数据元(fieldId) change
    gadsjFieldChange(val, row) {
      if (!val) {
        row.gadsjId = '';
        row.gadsjFieldId = '';
        row.fieldId = '';
        return;
      }
      let obj = this.gadsjFieldList.find((item) => item.value == val);
      row.label = obj && obj.label || '';
      row.synlteFieldMemo = obj && obj.memo || '';
      let params = {
        fieldId: val
      };
      return new Promise((resolve, reject) => {
        searchSynlteFieldById(params).
        then((response) => {
          if (response.data) {
            let obj = response.data;
            // 设置 gadsjFieldId、fieldId
            row.gadsjFieldId = val;
            if (!this.checkIsNull(row.determinerId)) {
              let fileId = this.createFieldId(row.determinerId, val);
              row.fieldId = fileId;
            } else {
              row.fieldId = val;
            }
            // 更新以下非空项
            let columnName = row.columnName ? row.columnName : obj.columnName;
            let fieldChineseName = row.fieldChineseName ?
            row.fieldChineseName :
            obj.fieldChineseName;
            let fieldType = row.fieldType ? row.fieldType : obj.fieldType + '';
            let fieldLen = row.fieldLen ?
            row.fieldLen >= obj.fieldLen ?
            row.fieldLen :
            obj.fieldLen :
            obj.fieldLen;
            row.columnName = columnName;
            row.fieldChineseName = fieldChineseName;
            row.fieldType = fieldType;
            row.fieldLen = fieldLen;
            // 英文名不可编辑时 不和数据元联动
            if (!this.isDisabledFieldName(row)) {
              let fieldName = row.fieldName ? row.fieldName : obj.fieldName;
              row.fieldName = fieldName;
            }
          }
          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },

    // 拼接fieldId
    createFieldId(determinerId, gadsjFieldId) {
      return determinerId + '_' + gadsjFieldId;
    },
    // 数据元下拉框
    getGadsjFieldByText(query) {
      this.loadingSelect = true;
      let params = {
        searchText: query
      };
      return new Promise((resolve, reject) => {
        getGadsjFieldByText(params).
        then((response) => {
          this.gadsjFieldList = [...response.data];
          /**
           * 数据元列绑定前端定义字段gadsjId，原因：
           *  1、memo ===》 gadsjFieldId 在数据元下拉数据中有重复值
           *  2、value ===》 fieldId 是下拉数据中的唯一值
           *  保存时数据项中的fieldId(当不同行选择相同数据元时，需设置不同的限定词，进行数据元和限定词的拼接，保证表格数据中fieldId唯一)
           *  数据项表格数据只返回拼接后的fieldId，无法直接回显出相应数据元，需前端定义gadsjId来处理
           *
           */

          this.loadingSelect = false;
          resolve(response);
        }).
        catch((error) => {
          this.loadingSelect = false;
          reject(error);
        });
      });
    },
    /**
     * 数据元下拉为远程搜索
     * 获取当前页中数据元value值对应的中文名 组成下拉数据，用于回显出相应的中文名
     */
    getGadsjFieldList() {
      this.gadsjFieldList = [];
      let arr = [];
      this.objectFieldListFilter.forEach((item) => {
        if (item.gadsjId && item.label && item.synlteFieldMemo) {
          arr.push({
            value: item.gadsjId,
            label: item.label,
            memo: item.synlteFieldMemo
          });
        }
      });
      this.gadsjFieldList = uniqBy(arr, 'value');
    },
    // 字段分类下拉框
    getAllFieldClassList() {
      return new Promise((resolve, reject) => {
        getAllFieldClassList().
        then((response) => {
          this.fieldClassList = [...response.data];

          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },

    // 限定词下拉框
    searchDeterminerNameList() {
      let params = {
        searchName: ''
      };
      return new Promise((resolve, reject) => {
        searchDeterminerNameList(params).
        then((response) => {
          this.determineList = [...response.data];

          resolve(response);
        }).
        catch((error) => {
          reject(error);
        });
      });
    },
    // 可查询 change
    isQueryChange(val, row) {
      row.isIndex = val;
    },
    // 字段分类 change
    fieldClassIdChange(val, row) {
      if (!this.checkIsNull(val) && val.length >= 2) {
        this.$nextTick(() => {
          let strCh =
          this.$refs['fieldCascader'].getCheckedNodes()[0].pathLabels;
          row.fieldClassCh = strCh[1];
          row.fieldClassId = val[1];
        });
      }
    },
    // 安全级别 change
    securityLevelChange(val, row) {
      // let arr = []
      // this.objectFieldList.forEach(item => {
      //   if(!!item.securityLevel) {
      //     arr.push(item.securityLevel*1)
      //   }
      // })
      // let max = arr.length > 0 ? Math.max(...arr) : 1
      // this.$bus.emit("getDataLevel", max);
      if (!val) {
        row.securityLevelCh = '';
        return;
      }
      let obj = this.securityLevelList.filter(
        (item) => item.value == row.securityLevel
      )[0];
      row.securityLevelCh = obj.label || '';
    },
    sjxlxChange(val, row) {
      if (val || val === 0) {
        let arr = this.sjlygcflOptions.filter((item) => item.value == val)[0];
        row.sjxlx = arr.value;
      } else {
        row.sjxlx = '';
      }
    }
  }
};</script>

<style lang="scss" scoped>
.item-tab {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;

  .search-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .search-line-actions {
    flex-shrink: 0;
  }
  .data-section {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .main-table-wrap {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .table-body {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .table-footer {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-shrink: 0;
    margin-top: 12px;
  }
  .dialog-table-wrap {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .dialog-table-wrap--tall {
    height: 420px;
  }
  .dialog-table-wrap--compact {
    height: 320px;
  }
  .base-table-checkbox {
    margin: 0;
    float: none;
    flex-shrink: 0;
  }
  :deep(.table-body .el-table),
  :deep(.dialog-table-wrap .el-table) {
    flex: 1;
    min-height: 0;
  }
  :deep(.table-footer .page-right) {
    width: auto;
    margin-left: auto;
  }
  :deep(.source-table .el-table__empty-block){
    min-height: 40px;
    .el-table__empty-text {
      line-height: 40px;
    }
  }
}
:deep(.el-dropdown-menu__item){
  text-align: center;
  .el-button--small {
    font-size: 14px;
  }
}
:deep(.el-table .warning-row){
  background: oldlace;
}
</style>
