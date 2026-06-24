<template>
  <div class="dataTableBuilding">
    <div class="topBar">
      <el-button plain size="small" @click="closeTab">取 消</el-button>
      <el-button
        type="primary"
        size="small"
        :disabled="isDisabledBtn"
        @click="handleSave"
        >建 表</el-button
      >
    </div>
    <div class="container" v-loading="loading">
      <div class="header-title">表存储位置设置</div>
      <el-form
        :model="createdTableInfo"
        :rules="rules"
        ref="createdTableForm"
        size="small"
        label-width="150px"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="所属数据中心：" prop="dataCentName">
              <el-select
                v-model="createdTableInfo.dataCentName"
                @focus.stop="getDataCenter"
                :loading="loadingSelect"
                @change="dataCenterChange"
                placeholder=""
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataCenterList"
                  :key="item.label"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="所属仓库类型：" prop="dataResourceType">
              <el-select
                v-model="createdTableInfo.dataResourceType"
                @focus.stop="getDataPlatFormTypeVue"
                @change="dataResourceTypeChange"
                :loading="loadingSelect"
                placeholder=""
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataPlatFormType"
                  :key="item"
                  :label="item"
                  :value="item"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="所属数据仓库：" prop="dataResourceName">
              <el-select
                v-model="createdTableInfo.dataId"
                filterable
                @focus.stop="getDataResourceNameByCenterId"
                :loading="loadingSelect"
                placeholder=""
                @change="dataResourceChange"
                style="width: 100%"
              >
                <el-option
                  v-for="item in resourceList"
                  :key="item.label"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="所属空间（用户）：" prop="projectName">
              <el-select
                v-model="createdTableInfo.projectName"
                filterable
                @focus.stop="getSchemaApproved"
                :loading="loadingSelect"
                placeholder=""
                style="width: 100%"
              >
                <el-option
                  v-for="item in projectList"
                  :key="item"
                  :label="item"
                  :value="item"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="建表名称：" prop="tableName">
              <el-input v-model="createdTableInfo.tableName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="建表说明：">
              <el-input v-model="createdTableInfo.tableNameCH"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="!isOracle && !isAds && !isDatahub && !isAdb">
            <el-form-item label="是否分区表：">
              <el-radio-group
                v-model="createdTableInfo.isPartition"
                @change="partitionChange"
              >
                <el-radio :label="0">是</el-radio>
                <el-radio :label="1">否</el-radio>
              </el-radio-group>
              <el-popover placement="right" trigger="hover">
                <span>默认创建分区表，便于后期数据组织加工使用</span>
                <el-icon style="color: #999999; margin-left: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </el-form-item>
          </el-col>
          <el-col
            :span="8"
            v-if="!isOracle && !isAds && !isDatahub && !isOdps && !isAdb"
          >
            <el-form-item label="分区类型：">
              <el-select
                v-model="createdTableInfo.partitionType"
                placeholder=""
                :disabled="createdTableInfo.isPartition == 1"
                style="width: 100%"
              >
                <el-option
                  v-for="item in partitionTypeList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <!-- ads配置-->
          <el-col :span="8" v-if="isAds || isAdb">
            <el-form-item prop="partitionFirst">
              <template #label>
                一级分区字段：
                <el-popover
                  placement="top-start"
                  width="200"
                  trigger="hover"
                  content="若无一级分区字段，需去字段编辑页面设置分区列标示，且一级分区数必填。"
                >
                  <el-icon style="color: #999999; margin-left: 8px"
                    ><el-icon-question
                  /></el-icon>
                </el-popover>
              </template>
              <el-select
                v-model="createdTableInfo.partitionFirst"
                value-key="partitionFirst"
                placeholder="请选择一级分区字段"
                style="width: 70%"
                @focus.stop="loadPartitionSecond"
              >
                <el-option
                  v-for="(item, index) in partitionFirstOptions"
                  :key="index"
                  :label="item"
                  :value="item"
                >
                </el-option>
              </el-select>
              <el-input
                onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                v-model="createdTableInfo.partitionFirstNum"
                style="width: 30%"
                placeholder="分区数"
                :disabled="partitionFirstNumDisabled"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isAds || isAdb">
            <el-form-item>
              <template #label>
                二级分区字段：
                <el-popover
                  placement="top-start"
                  width="200"
                  trigger="hover"
                  content="ads二级分区字段只能选择DT字段且为主键，若选择二级分区，二级分区数必填。"
                >
                  <el-icon style="color: #999999; margin-left: 8px"
                    ><el-icon-question
                  /></el-icon>
                </el-popover>
              </template>
              <el-select
                v-model="createdTableInfo.partitionSecond"
                value-key="partitionSecond"
                placeholder="请选择二级分区字段"
                style="width: 70%"
                :disabled="partitionSecondDisabled"
              >
                <el-option
                  v-for="(item, index) in partitionSecondOptions"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
              <el-input
                onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                v-model="createdTableInfo.partitionSecondNum"
                style="width: 30%"
                placeholder="分区数"
                :disabled="
                  createdTableInfo.partitionSecond && isAds ? false : true
                "
              ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="8" v-if="!isOracle && !isAds && !isDatahub">
            <el-form-item label="表生命周期：">
              <el-radio-group v-model="createdTableInfo.lifeCycle">
                <el-radio label="0">永久</el-radio>
                <el-radio label="1">非永久</el-radio>
              </el-radio-group>
              <el-input
                v-model="createdTableInfo.lifeDays"
                onkeyup="value=value.replace(/[^\d]/g,'')"
                :disabled="createdTableInfo.lifeCycle == '0' ? true : false"
                size="small"
                style="width: 180px; margin: 0 8px"
              ></el-input
              >天
            </el-form-item>
          </el-col>

          <!-- hbase配置 -->
          <el-col :span="8" v-if="isHbase">
            <el-form-item label="HBASE分区类型：" prop="regionType">
              <el-select
                v-model="createdTableInfo.regionType"
                placeholder="请选择HBASE分区类型"
                style="width: 100%"
                @change="regionTypeChange"
              >
                <el-option
                  v-for="(item, index) in regionTypeList"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isHbase">
            <el-form-item>
              <template #label v-if="createdTableInfo.regionType == -1">
                无效分区：</template
              >
              <template #label
                v-else-if="createdTableInfo.regionType == 0"
              >
                每天一个分区：</template
              >
              <template #label
                v-else-if="createdTableInfo.regionType == 2"
              >
                HBASE分区个数：</template
              >
              <template #label
                v-else-if="createdTableInfo.regionType == 1"
              >
                HBASE总分区个数：</template
              >
              <template #label v-else> HBASE分区天数:</template>
              <el-input
                v-model.number="createdTableInfo.regionCount"
                style="width: 100%"
                :disabled="
                  createdTableInfo.regionType == 0 ||
                  createdTableInfo.regionType == -1
                "
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isHbase">
            <el-form-item prop="geoRedundant">
              <template #label>Geohash是否冗余:</template>
              <el-select
                v-model="createdTableInfo.geoRedundant"
                value-key="geoRedundant"
                placeholder="请选择Geohash是否冗余"
                style="width: 100%"
                disabled
              >
                <el-option
                  v-for="(item, index) in geoRedundantList"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isHbase">
            <el-form-item label="ES索引类型:" prop="esSplitType">
              <el-select
                v-model="createdTableInfo.esSplitType"
                placeholder="请选择ES索引类型"
                style="width: 100%"
                @change="esSplitTypeChange"
              >
                <el-option
                  v-for="(item, index) in esSplitTypeList"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isHbase">
            <el-form-item label="ES单索引天数:">
              <el-input
                v-model="createdTableInfo.esSplitCount"
                :disabled="createdTableInfo.esSplitType != 3"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isHbase">
            <el-form-item label="ES单索引分片数:">
              <el-input
                v-model="createdTableInfo.esShards"
                :disabled="createdTableInfo.esSplitType == -1"
              ></el-input>
            </el-form-item>
          </el-col>

          <!--                    <el-col :span="8" v-if="isDatahub">-->
          <!--                      <el-form-item prop="topicName">-->
          <!--                        <template #label>topicName :</template>-->
          <!--                        <el-input-->
          <!--                          v-model.number="createdTableInfo.topicName"-->
          <!--                          style="width: 100%"-->
          <!--                          disabled-->
          <!--                        ></el-input>-->
          <!--                      </el-form-item>-->
          <!--                    </el-col>-->
          <el-col :span="8" v-if="isDatahub">
            <el-form-item prop="shardCount">
              <template #label>通道数 :</template>
              <el-input
                onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                v-model.number="createdTableInfo.shardCount"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isDatahub">
            <el-form-item prop="dataHublifeCycle">
              <template #label>生命周期 :</template>
              <el-input
                onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                v-model.number="createdTableInfo.dataHublifeCycle"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div class="header-title">建表字段设置</div>
      <div class="hand-box mb-m">
        <div class="search-groups">
          <el-input
            v-model="searchVal"
            @keyup.enter.native="searchHandle"
            size="small"
            placeholder="请输入中文名或英文名关键词"
            style="width: 180px"
          ></el-input>
          <el-button type="primary" size="small" @click="searchHandle">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button plain size="small" @click="showCreateTableSql">
            查看SQL
          </el-button>
        </div>
      </div>
      <div class="table-wrap">
        <div class="table-body">
          <el-table
            class="table-lined"
            ref="multipleTable"
            border
            :data="tableData"
            height="100%"
            tooltip-effect="light"
            style="width: 100%"
            @header-dragend="headerDragend"
          >
        <el-table-column
          prop="recno"
          align="center"
          label="序号"
          min-width="50"
        ></el-table-column>
        <el-table-column
          prop="fieldChineseName"
          show-overflow-tooltip
          label="中文名描述"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="columnName"
          show-overflow-tooltip
          label="建表字段名"
          min-width="120px"
        >
          <template #default="scope">
            <el-input
              type="text"
              v-model="scope.row.columnName"
              size="mini"
            ></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="fieldType"
          label="字段类型"
          align="center"
          min-width="130px"
        >
          <template #default="scope">
            <el-select
              v-model="scope.row.fieldType"
              size="mini"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option
                v-for="item in fieldTypeList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="fieldLen"
          label="字段长度"
          align="center"
          min-width="120px"
        >
          <template #default="scope">
            <el-input
              type="text"
              v-model="scope.row.fieldLen"
              onkeyup="value=value.replace(/([^-|(\d)])/g,'')"
              size="mini"
            ></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="defaultValue"
          show-overflow-tooltip
          label="默认值"
          align="center"
          min-width="120px"
        >
          <template #default="scope">
            <el-input
              type="text"
              v-model="scope.row.defaultValue"
              size="mini"
            ></el-input>
          </template>
        </el-table-column>
        <el-table-column
          prop="needValue"
          label="必填项"
          align="center"
          width="100px"
        >
          <template #default="scope">
            <el-checkbox
              v-model="scope.row.needValue"
              :true-label="1"
              :false-label="0"
            ></el-checkbox>
          </template>
        </el-table-column>
        <el-table-column
          prop="pkRecnoStatus"
          :formatter="
            (row) => {
              return row.pkRecnoStatus ? '是' : '否'
            }
          "
          label="主键"
          align="center"
          width="100px"
        >
        </el-table-column>
        <el-table-column
          prop="isIndex"
          show-overflow-tooltip
          label="可建索引"
          align="center"
          width="100px"
        >
          <template #default="scope">
            <el-switch
              class="tableBuilding-switch"
              v-model="scope.row.isIndex"
              active-color="#00c2de"
              disabled
              :active-value="1"
              :inactive-value="0"
              @click.native="changeIndexState(scope.row)"
            ></el-switch>
          </template>
        </el-table-column>
        <el-table-column
          prop="indexType"
          show-overflow-tooltip
          label="索引类型"
          align="center"
          min-width="130px"
        >
          <template #default="scope">
            <el-select
              v-model="scope.row.indexType"
              :disabled="scope.row.isIndex == 0"
              size="mini"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option
                v-for="item in tableIndexOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </template>
        </el-table-column>
        <!--              <el-table-column-->
        <!--                prop="partitionRecno"-->
        <!--                show-overflow-tooltip-->
        <!--                label="分区列"-->
        <!--                align="center"-->
        <!--                min-width="120px">-->
        <!--                 <template #default="scope">-->
        <!--                    <el-select-->
        <!--                      v-model="scope.row.partitionRecno"-->
        <!--                      size="mini"-->
        <!--                      filterable-->
        <!--                      clearable-->
        <!--                      placeholder="请选择"-->
        <!--                    >-->
        <!--                        <el-option-->
        <!--                          v-for="item in partitionList"-->
        <!--                          :key="item.value"-->
        <!--                          :label="item.label"-->
        <!--                          :value="item.value">-->
        <!--                        </el-option>-->
        <!--                    </el-select>-->
        <!--                </template>-->
        <!--              </el-table-column>-->
        <!-- ck所需的列 -->
        <el-table-column
          prop="isCkPartition"
          label="分区字段"
          align="center"
          width="100px"
          v-if="isCk"
        >
          <template #default="scope">
            <el-checkbox
              v-model="scope.row.isCkPartition"
              @change="isCkPartitionChange($event, scope.row)"
              :true-label="1"
              :false-label="0"
            ></el-checkbox>
          </template>
        </el-table-column>
        <el-table-column
          v-if="isCk"
          prop="isCkPartitionType"
          show-overflow-tooltip
          label="分区字段函数"
          align="center"
          min-width="140px"
        >
          <template #default="scope">
            <el-cascader
              v-model="scope.row.isCkPartitionType"
              :disabled="!scope.row.isCkPartition"
              size="mini"
              :options="getCascaderOptions(scope.row)"
              :props="{ expandTrigger: 'hover' }"
            >
            </el-cascader>
          </template>
        </el-table-column>
        <el-table-column
          prop="idCkOrder"
          label="排序字段"
          align="center"
          width="100px"
          v-if="isCk"
        >
          <template #default="scope">
            <el-checkbox
              v-model="scope.row.idCkOrder"
              @change="idCkOrderChange($event, scope.row)"
              :true-label="1"
              :false-label="0"
            ></el-checkbox>
          </template>
        </el-table-column>
        <el-table-column
          v-if="isCk"
          prop="idCkOrderType"
          show-overflow-tooltip
          label="排序字段函数"
          align="center"
          min-width="140px"
        >
          <template #default="scope">
            <el-cascader
              v-model="scope.row.idCkOrderType"
              :disabled="!scope.row.idCkOrder"
              size="mini"
              :options="getCascaderOptions(scope.row)"
              :props="{ expandTrigger: 'hover' }"
            >
            </el-cascader>
          </template>
        </el-table-column>
          </el-table>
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

    <!-- SQL生成结果 -->
    <el-dialog title="SQL生成结果" v-model="dialogVisible" width="520px">
      <el-input
        type="textarea"
        v-model="createSqlTextarea"
        :rows="16"
        readonly
      ></el-input>
    </el-dialog>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import isEqual from 'lodash/isEqual'
import {
  resourceManageObjectDetail,
  resourceManageObjectField,
  getDataCenter,
  getDataPlatFormTypeVue,
  getDataResourceNameByCenterId,
  getSchemaApproved,
  getPartitionType,
  columnCorrespondClick,
  buildTable,
  createHuaWeiTable,
  showCreateTableSql,
} from '@/api/dataDefinition/dataDefinition'
export default {
  data() {
    var checkPartitionFirst = (rule, value, callback) => {
      if (value == '' || value == null) {
        return callback(new Error('一级分区字段不能为空'))
      } else {
        if (!this.createdTableInfo.partitionFirstNum && this.isAds) {
          return callback(new Error('选择分区字段后，分区数不能为空'))
        } else {
          callback()
        }
      }
    }
    return {
      loading: false,
      loadingSelect: false,
      isDisabledBtn: false,
      searchVal: '',
      dataInfoForm: {
        realTablename: '',
        dataSourceName: '',
        objectId: '',
        tableId: '',
        organizationClassify: '',
        classIds: '',
        sourceClassify: '',
        sourceClassIds: '',
        isActiveTable: 0,
      },
      createdTableInfo: {
        dataCentName: '',
        dataResourceType: '',
        dataId: '',
        dataResourceName: '',
        projectName: '',
        tableName: '',
        tableNameCH: '',
        isPartition: 0,
        partitionType: null,
        lifeCycle: '0',
        lifeDays: '',
        regionType: 3, //HBASE分区类型
        regionCount: '1', //HBASE分区天数
        geoRedundant: false, //是否冗余
        esSplitType: 3, //ES索引类型
        esSplitCount: '1', //ES索引天数
        esShards: '', //ES索引分片数
        partitionFirst: '', // ads一级分区字段
        partitionFirstNum: '', // ads一级分区数
        partitionSecond: '', // ads二级分区字段
        partitionSecondNum: '', // ads二级分区数
        topicName: '', // 主题名
        shardCount: '50', // 通道数
        dataHublifeCycle: '', // 生命周期
        comment: '', // 备注
      },
      partitionFirstOptions: [],
      partitionSecondOptions: [],
      partitionSecondDisabled: true,
      dataCenterList: [],
      dataPlatFormType: [],
      resourceList: [],
      projectList: [],
      partitionTypeList: [],
      regionTypeList: [
        { label: '多天一个分区', value: 3 },
        { label: '每天一个分区', value: 0 },
        { label: '一天多个分区', value: 2 },
        { label: '无效分区', value: -1 },
        { label: '固定分区', value: 1 },
      ],
      geoRedundantList: [
        { label: '是', value: true },
        { label: '否', value: false },
      ],
      esSplitTypeList: [
        { label: '多天一个索引', value: 3 },
        { label: '每天一个索引', value: 0 },
        { label: '无效索引', value: -1 },
        { label: '总共一个索引', value: 1 },
      ],
      rules: {
        dataCentName: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        dataResourceType: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        dataResourceName: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        projectName: [{ required: true, message: '请选择', trigger: 'change' }],
        tableName: [{ required: true, message: '请输入', trigger: 'change' }],
        regionType: [{ required: true, message: '请选择', trigger: 'change' }],
        esSplitType: [{ required: true, message: '请选择', trigger: 'change' }],
        geoRedundant: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        partitionFirst: [
          { required: true, validator: checkPartitionFirst, trigger: 'change' },
        ],
        dataHublifeCycle: [
          { required: true, message: '请填写生命周期数', trigger: 'blur' },
        ],
        shardCount: [
          { required: true, message: '请填写通道数', trigger: 'blur' },
        ],
        topicName: [
          { required: true, message: '请填写topicName', trigger: 'blur' },
        ],
        comment: [{ required: true, message: '请填写备注', trigger: 'blur' }],
      },
      objectFieldList: [],
      objectFieldListFilter: [],
      tableData: [],
      fieldTypeList: [
        {
          label: '整型',
          value: '0',
        },
        {
          label: '浮点型',
          value: '1',
        },
        {
          label: '字符串类型',
          value: '2',
        },
        {
          label: '日期型，格式为yyyyMMdd',
          value: '3',
        },
        {
          label: '日期型，格式为yyyyMMddHH:mm:ss',
          value: '4',
        },
        {
          label: '二级制类型',
          value: '5',
        },
      ],
      tableIndexOptions: [
        {
          label: '不建立索引',
          value: 0,
        },
        {
          label: '建立分词索引',
          value: 1,
        },
        {
          label: '建立非分词索引',
          value: 2,
        },
        {
          label: '位图索引',
          value: 3,
        },
      ],
      partitionList: [
        {
          label: '非分区列',
          value: '0',
          disabled: false,
        },
        {
          label: '一级分区列',
          value: '1',
          disabled: false,
        },
        {
          label: '二级分区列',
          value: '2',
          disabled: false,
        },
      ],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dialogVisible: false,
      createSqlTextarea: '',
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  components: {
    ElIconQuestion,
  },
  name: 'dataTableBuilding',
  computed: {
    isCk() {
      return (
        this.createdTableInfo.dataResourceType.toUpperCase() == 'CLICKHOUSE'
      )
    },
    isHbase() {
      let list = ['HBASE-CDH', 'HBASE-HUAWEI']
      return (
        list.includes(this.createdTableInfo.dataResourceType.toUpperCase()) &&
        !this.isDisabledBtn
      ) // 建表信息回填时不展示
    },
    isOracle() {
      return this.createdTableInfo.dataResourceType.toUpperCase() == 'ORACLE'
    },
    isAds() {
      return this.createdTableInfo.dataResourceType.toUpperCase() == 'ADS'
    },
    isDatahub() {
      return this.createdTableInfo.dataResourceType.toUpperCase() == 'DATAHUB'
    },
    isOdps() {
      return this.createdTableInfo.dataResourceType.toUpperCase() == 'ODPS'
    },
    isAdb() {
      return this.createdTableInfo.dataResourceType.toUpperCase() == 'ADB'
    },

    partitionFirstNumDisabled() {
      const { partitionFirst } = this.createdTableInfo
      if (partitionFirst && !this.isAdb) {
        return false
      } else {
        return true
      }
    },
  },
  created() {
    // 分区类型
    this.getPartitionType()
    // 表存储位置、建表字段
    this.resourceManageObjectDetailAndField()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      // 分区类型
      this.getPartitionType()
      this.resourceManageObjectDetailAndField()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    headerDragend() {
      if (this.$refs.multipleTable && this.$refs.multipleTable.doLayout) {
        this.$refs.multipleTable.doLayout()
      }
    },
    /**
     * 数据源类型ads:加载分区字段
     */
    loadPartitionSecond() {
      if (this.isAdb) {
        this.createdTableInfo.partitionFirstNum = ''
      }
      this.partitionSecondDisabled = false
      this.createdTableInfo.partitionSecond = ''
      let dataResourceTypeVal = this.createdTableInfo.dataResourceType

      if (dataResourceTypeVal.toUpperCase() === 'ADS') {
        let partitionSecondOptions = []
        for (let i = 0; i < this.objectFieldList.length; i++) {
          if (
            this.objectFieldList[i].partitionRecno == 2 &&
            this.objectFieldList[i].columnName.toUpperCase() == 'DT' &&
            this.objectFieldList[i].pkRecno >= 1
          ) {
            let obj = {
              value: this.objectFieldList[i].columnName,
              label: this.objectFieldList[i].columnName,
            }
            partitionSecondOptions.push(obj)
          }
        }
        this.partitionSecondOptions = partitionSecondOptions
      }
    },
    // 从建表信息管理跳转进来 ====== 进行表存储位置信息回填
    getQueryParams() {
      this.isDisabledBtn = false
      if (this.$route.query.jumpUrl == 'tableBuildingManage') {
        this.isDisabledBtn = true
        let row = JSON.parse(this.$route.query.row)
        // 数据中心、仓库类型、数据仓库、所属空间
        this.createdTableInfo.dataCentName = row.centerId || ''
        this.createdTableInfo.dataResourceType = row.storeTypeCh || ''
        this.createdTableInfo.dataId = row.resId || ''
        this.createdTableInfo.dataResourceName = row.resName || ''
        this.createdTableInfo.projectName = row.projectName || ''
        this.dataCenterList = [
          {
            label: row.centerName,
            value: row.centerId,
          },
        ]
        this.resourceList = [
          {
            label: row.resName,
            value: row.resId,
          },
        ]
        this.projectList = [row.projectName]

        // 表分区、分区类型
        this.createdTableInfo.isPartition = row.isPartition == 0 ? 0 : 1
        this.createdTableInfo.partitionType = row.partitionType || ''

        // 表生命周期
        if (row.lifeCycle == 0) {
          this.createdTableInfo.lifeCycle = '0'
          this.createdTableInfo.lifeDays = ''
        } else {
          this.createdTableInfo.lifeCycle = '1'
          this.createdTableInfo.lifeDays = row.lifeCycle
        }
      }
    },
    resourceManageObjectDetailAndField() {
      this.loading = true
      this.getQueryParams() // 表存储位置信息回填
      Promise.all([
        this.resourceManageObjectDetail(),
        this.resourceManageObjectField(),
      ])
        .then((res) => {
          this.loading = false
        })
        .catch((err) => {
          this.loading = false
        })
    },
    // 获取数据集信息
    resourceManageObjectDetail() {
      let params = {
        tableId: this.$route.query.tableId,
      }
      return new Promise((resolve, reject) => {
        resourceManageObjectDetail(params)
          .then((response) => {
            Object.assign(this.dataInfoForm, response.data)
            this.createdTableInfo.tableName = this.dataInfoForm.realTablename
            this.createdTableInfo.topicName = this.dataInfoForm.realTablename
            this.createdTableInfo.tableNameCH = this.dataInfoForm.dataSourceName
            this.createdTableInfo.comment = this.dataInfoForm.dataSourceName

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 建表字段
    resourceManageObjectField() {
      let params = {
        tableId: this.$route.query.tableId,
      }
      return new Promise((resolve, reject) => {
        resourceManageObjectField(params)
          .then((response) => {
            this.objectFieldList = response.data || []

            let partitionFirstOptions = []
            this.objectFieldList.forEach((item) => {
              if (item.partitionRecno === 1 && item.pkRecno >= 1) {
                partitionFirstOptions.push(item.columnName)
              }
            })
            this.partitionFirstOptions = partitionFirstOptions

            this.objectFieldListFilter = this.objectFieldList
            this.tableData = this.objectFieldListFilter.slice(
              (this.page.currentpage - 1) * this.page.pagesize,
              this.page.currentpage * this.page.pagesize
            )
            this.page.total = this.objectFieldListFilter.length

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    searchHandle() {
      if (!this.searchVal) {
        this.objectFieldListFilter = this.objectFieldList
        this.resetTable(this.objectFieldListFilter)
      } else {
        this.objectFieldListFilter = this.objectFieldList.filter((item) => {
          if (
            (item.fieldChineseName &&
              item.fieldChineseName.indexOf(this.searchVal) > -1) ||
            (item.fieldName && item.fieldName.indexOf(this.searchVal) > -1)
          ) {
            return item
          }
        })
        this.resetTable(this.objectFieldListFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.tableData = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = array.length
    },
    // 前端分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.tableData = this.objectFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.tableData = this.objectFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    // 分区列formatter
    partitionRecnoFormatter(row) {
      if (row.partitionRecno == 1) {
        return '一级分区列'
      } else if (row.partitionRecno == 2) {
        return '二级分区列'
      } else {
        return '非分区列'
      }
    },

    // HBASE分区类型change
    regionTypeChange(val) {
      // 如果是无效分区 值设置为-1 其他设置为1
      if (val == '-1') {
        this.createdTableInfo.regionCount = -1
      } else {
        this.createdTableInfo.regionCount = 1
      }
    },
    /**
     * HBASE类型的ES索引改变
     */
    esSplitTypeChange(val) {
      // 无效索引,ES单索引天数 默认-1，其他为1
      // 无效索引,ES单索引分片数 默认0，其他为1
      if (val == -1) {
        this.createdTableInfo.esSplitCount = -1
        this.createdTableInfo.esShards = 0
      } else {
        this.createdTableInfo.esSplitCount = 1
        this.createdTableInfo.esShards = 1
      }
    },

    // 数据中心 change
    dataCenterChange() {
      this.createdTableInfo.dataId = ''
      this.createdTableInfo.dataResourceName = ''
      this.resourceList = []
      this.createdTableInfo.projectName = ''
      this.projectList = []
    },
    // 数据中心下拉
    getDataCenter() {
      let params = {
        searchText: '',
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getDataCenter(params)
          .then((response) => {
            this.dataCenterList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    dataResourceTypeChange() {
      this.createdTableInfo.dataId = ''
      this.createdTableInfo.dataResourceName = ''
      this.createdTableInfo.projectName = ''
      this.resourceList = []
      this.projectList = []
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
    // 数据源类型下拉
    dataResourceChange(val) {
      let obj = this.resourceList.find((item) => item.value == val)
      this.createdTableInfo.dataResourceName = obj.label
    },
    // 仓库类型下拉
    getDataPlatFormTypeVue() {
      let params = {
        searchText: '',
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getDataPlatFormTypeVue(params)
          .then((response) => {
            this.dataPlatFormType = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 所属仓库下拉
    getDataResourceNameByCenterId() {
      if (!this.createdTableInfo.dataCentName) {
        this.$message({
          showClose: true,
          message: '请先选择所属数据中心!',
          type: 'warning',
        })
        return
      }
      if (!this.createdTableInfo.dataResourceType) {
        this.$message({
          showClose: true,
          message: '请先选择所属仓库类型!',
          type: 'warning',
        })
        return
      }
      this.loadingSelect = true
      let params = {
        centerId: this.createdTableInfo.dataCentName,
        type: this.createdTableInfo.dataResourceType,
      }
      return new Promise((resolve, reject) => {
        getDataResourceNameByCenterId(params)
          .then((response) => {
            this.resourceList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 项目空间下拉
    getSchemaApproved() {
      if (!this.createdTableInfo.dataId) {
        this.$message({
          showClose: true,
          message: '请先选择所属数据仓库!',
          type: 'warning',
        })
        return
      }
      let params = {
        dataId: this.createdTableInfo.dataId,
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getSchemaApproved(params)
          .then((response) => {
            this.projectList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    partitionChange(val) {
      if (val == 1) {
        this.createdTableInfo.partitionType = null
        this.createdTableInfo.lifeCycle = '0'
      } else {
        this.createdTableInfo.partitionType = '1'
      }
    },
    // 分区类型下拉
    getPartitionType() {
      return new Promise((resolve, reject) => {
        getPartitionType()
          .then((response) => {
            this.partitionTypeList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getCascaderOptions(row) {
      let isDisabled = row.fieldType == '3' || row.fieldType == '4'
      return [
        {
          value: 'column',
          label: '字段',
        },
        {
          value: 'dateFunction',
          label: '函数',
          disabled: !isDisabled,
          children: [
            {
              value: 'toDayOfYear',
              label: 'toDayOfYear',
            },
            {
              value: 'toMonth',
              label: 'toMonth',
            },
            {
              value: 'toYYYYMM',
              label: 'toYYYYMM',
            },
            {
              value: 'toYYYYMMDD',
              label: 'toYYYYMMDD',
            },
            {
              value: 'toYear',
              label: 'toYear',
            },
          ],
        },
      ]
    },
    idCkOrderChange(val, row) {
      if (!val) {
        row.idCkOrderType = []
      }
    },
    isCkPartitionChange(val, row) {
      if (!val) {
        row.isCkPartitionType = []
      }
    },
    // 更新索引字段状态
    changeIndexState(row) {
      const h = this.$createElement
      const html = h('p', null, [
        h('span', null, '确认 '),
        h(
          'span',
          { style: 'color: #FF5959' },
          `${row.isIndex ? '取消' : '启用'}`
        ),
        h('span', null, ' 此字段建立索引？'),
      ])
      this.$confirm(html, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          row.isIndex = row.isIndex == 1 ? 0 : 1
        })
        .catch(() => {})
    },

    // 建表前处理建表字段
    columnCorrespondClick() {
      let params = {
        dataBaseType: this.createdTableInfo.dataResourceType,
        columnData: this.objectFieldList,
      }
      return new Promise((resolve) => {
        columnCorrespondClick(params)
          .then((response) => {
            resolve(response.data || [])
          })
          .catch(() => {
            resolve([])
          })
      })
    },
    // 建表
    saveTable(columnData) {
      let dataResourceType =
        this.createdTableInfo.dataResourceType.toUpperCase()
      let typeArr1 = ['ODPS', 'ADS', 'DATAHUB']
      let methodsUrl = buildTable,
        params = {}
      // 'ODPS', 'ADS', 'DATAHUB' 建表
      if (typeArr1.indexOf(dataResourceType) != -1) {
        methodsUrl = buildTable
        params = {
          userId: this.getUserId(),
        }
        if (this.isAds || this.isAdb) {
          Object.assign(params, {
            isPartition: 0,
            isActiveTable: this.dataInfoForm.isActiveTable,
            partitionFirst: this.createdTableInfo.partitionFirst || null,
            partitionFirstNum: this.createdTableInfo.partitionFirstNum,
            partitionSecond: this.createdTableInfo.partitionSecond || null,
            partitionSecondNum: this.createdTableInfo.partitionSecondNum,
          })
        }
        if (this.isDatahub) {
          let checkFlag = this.checkDatahubMessageIsNull()
          if (checkFlag) {
            this.loading = false
            return
          }
          Object.assign(params, {
            topicName: this.createdTableInfo.tableName,
            shardCount: this.createdTableInfo.shardCount,
            lifeCycle: this.createdTableInfo.dataHublifeCycle,
            comment: this.createdTableInfo.tableNameCH,
          })
        }
      }
      // 除 'ODPS', 'ADS', 'DATAHUB' 以外的建表
      else {
        methodsUrl = createHuaWeiTable
        // ck建表所需参数
        if (this.isCk) {
          let ckOrderByColumn = [],
            ckPartitionColumn = []
          this.objectFieldList.forEach((item) => {
            if (!!item.idCkOrderType && item.idCkOrderType.length > 0) {
              ckOrderByColumn.push({
                columnName: item.columnName,
                partitionType: item.idCkOrderType[0],
                partitionFunction:
                  item.idCkOrderType.length > 1 ? item.idCkOrderType[1] : '',
              })
            }
            if (!!item.isCkPartitionType && item.isCkPartitionType.length > 0) {
              ckPartitionColumn.push({
                columnName: item.fieldName,
                partitionType: item.isCkPartitionType[0],
                partitionFunction:
                  item.isCkPartitionType.length > 1
                    ? item.isCkPartitionType[1]
                    : '',
              })
            }
          })
          params = {
            ckOrderByColumn: ckOrderByColumn,
            ckPartitionColumn: ckPartitionColumn,
          }
        }
        // HBASE建表所需参数
        if (this.isHbase) {
          params = {
            regionType: this.createdTableInfo.regionType,
            regionCount: this.createdTableInfo.regionCount,
            geoRedundant: this.createdTableInfo.geoRedundant,
            esSplitType: this.createdTableInfo.esSplitType,
            esSplitCount: this.createdTableInfo.esSplitCount,
            esShards: this.createdTableInfo.esShards,
          }
        }
      }
      Object.assign(params, {
        objectId: this.dataInfoForm.objectId,
        tableId: this.dataInfoForm.tableId,
        tableName: this.createdTableInfo.tableName,
        tableNameCH: this.createdTableInfo.tableNameCH,
        dataCenterName: this.createdTableInfo.dataCentName,
        dsType: this.createdTableInfo.dataResourceType,
        dataId: this.createdTableInfo.dataId,
        dataResourceName: this.createdTableInfo.dataResourceName,
        projectName: this.createdTableInfo.projectName,
        schema: this.createdTableInfo.projectName,
        isPartition: this.createdTableInfo.isPartition,
        partitionType: this.createdTableInfo.partitionType,
        lifeCycle:
          this.createdTableInfo.lifeCycle == '0'
            ? '0'
            : this.createdTableInfo.lifeDays,
        organizationCh: this.dataInfoForm.organizationClassify,
        organizationId: this.dataInfoForm.classIds,
        datasourceCh: this.dataInfoForm.sourceClassify,
        datasourceId: this.dataInfoForm.sourceClassIds,
        username: this.getUserName(),
        columnData: columnData,
      })
      methodsUrl(params)
        .then((response) => {
          this.loading = false
          this.$message({
            showClose: true,
            message: '建表成功',
            type: 'success',
          })
        })
        .catch((error) => {
          this.loading = false
        })
    },
    handleSave() {
      this.$refs.createdTableForm.validate((valid) => {
        if (valid) {
          // 字段长度校验（20240829：毛加楠说取消长度验证）
          // for (let i = 0; i < this.objectFieldList.length; i++) {
          //   let columnName = this.objectFieldList[i].columnName;
          //   if (columnName.length > 30) {
          //     let msg = "建表字段<" + columnName + ">长度不能超过30,请修改！";
          //     this.loading = false;
          //     this.$message({ showClose: true, message: msg, type: "warning" });
          //     return;
          //   }
          // }
          // 字段重复校验
          let columnNameAll = this.objectFieldList.map((item) =>
            item.columnName.toUpperCase()
          )
          let columnNameNotRep = new Set()
          let columnNameRepeat = new Set()
          columnNameAll.forEach((item) => {
            columnNameNotRep.has(item)
              ? columnNameRepeat.add(item)
              : columnNameNotRep.add(item)
          })
          console.log(columnNameRepeat)
          if (columnNameRepeat.size > 0) {
            let msg =
              '建表字段<' +
              Array.from(columnNameRepeat).join(',') +
              '>重复,请修改！'
            this.$message({ showClose: true, message: msg, type: 'warning' })
            return
          }

          // ck建表校验
          let ckOrderLen = this.objectFieldList.filter(
            (item) => !!item.idCkOrderType && item.idCkOrderType.length > 0
          ).length
          if (this.isCk && ckOrderLen == 0) {
            this.loading = false
            this.$message({
              showClose: true,
              message: '请最少选择一行排序字段函数!',
              type: 'warning',
            })
            return
          }
          // ads建表校验
          if (this.isAds) {
            if (this.checkAds()) {
              return
            }
          }
          this.loading = true
          this.columnCorrespondClick()
            .then((columnData) => {
              this.saveTable(columnData)
            })
            .catch((error) => {
              this.loading = false
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 判断 datahub 数据库类型的参数是否为空
    checkDatahubMessageIsNull() {
      // Dt字段必须存在，且是最后一个字段
      let tableSize = this.objectFieldList.length
      if (this.checkIsNull(this.createdTableInfo.dataHublifeCycle)) {
        this.$message.error('生命周期不能为空')
        return true
      }
      if (tableSize === 0) {
        this.$message.error('字段不能为空')
        return true
      }
      let columnNameLast = this.objectFieldList[tableSize - 1]
      if ('DT' !== columnNameLast.columnName.toUpperCase()) {
        this.$message.error('Dt字段必须存在，且是最后一个字段')
        return true
      }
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
            this.$bus.emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == null ||
        value == 'NaN' ||
        value == ''
      ) {
        return true
      }
      return false
    },
    /** 生成SQL */
    showCreateTableSql() {
      this.$refs.createdTableForm.validate((valid) => {
        if (valid) {
          // 字段长度校验（20240829：毛加楠说取消长度验证）
          // for (let i = 0; i < this.objectFieldList.length; i++) {
          //   let columnName = this.objectFieldList[i].columnName;
          //   if (columnName.length > 30) {
          //     let msg = "建表字段<" + columnName + ">长度不能超过30,请修改！";
          //     this.loading = false;
          //     this.$message({ showClose: true, message: msg, type: "warning" });
          //     return;
          //   }
          // }
          // ck建表校验
          let ckOrderLen = this.objectFieldList.filter(
            (item) => !!item.idCkOrderType && item.idCkOrderType.length > 0
          ).length
          if (this.isCk && ckOrderLen == 0) {
            this.loading = false
            this.$message({
              showClose: true,
              message: '请最少选择一行排序字段函数!',
              type: 'warning',
            })
            return
          }
          if (
            this.isHbase &&
            this.checkIsNull(this.createdTableInfo.regionType) &&
            this.checkIsNull(this.createdTableInfo.esSplitType) &&
            this.checkIsNull(this.createdTableInfo.regionCount) &&
            this.checkIsNull(this.createdTableInfo.esSplitCount)
          ) {
            this.loading = false
            this.$message({
              showClose: true,
              message: '请选择HABSE分区类型和ES索引类型!',
              type: 'warning',
            })
            return
          }
          // ads建表校验
          if (this.isAds) {
            if (this.checkAds()) {
              return
            }
          }
          // datahub校验
          if (this.isDatahub) {
            // this.$message.info("DATAHUB不能使用SQL来创建topic");
            // return;
          }
          this.loading = true
          this.columnCorrespondClick()
            .then((columnData) => {
              this.showCreateTableSqlHandle(columnData)
            })
            .catch((error) => {
              this.loading = false
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    checkAds() {
      let checkFlag = false
      if (this.checkIsNull(this.createdTableInfo.partitionFirst)) {
        this.$message.error('一级分区字段不能为空')
        checkFlag = true
      }
      if (
        (!this.checkIsNull(this.createdTableInfo.partitionFirst) &&
          this.checkIsNull(this.createdTableInfo.partitionFirstNum)) ||
        (this.createdTableInfo.partitionSecond &&
          !this.createdTableInfo.partitionSecondNum)
      ) {
        this.$message({
          showClose: true,
          message: '选择分区字段后，分区数不能为空!',
          type: 'warning',
        })
        checkFlag = true
      }
      return checkFlag
    },
    showCreateTableSqlHandle(columnData) {
      this.createSqlTextarea = ''
      let params = {
        objectId: this.dataInfoForm.objectId,
        tableId: this.dataInfoForm.tableId,
        tableName: this.createdTableInfo.tableName,
        tableNameCH: this.createdTableInfo.tableNameCH,
        dsType: this.createdTableInfo.dataResourceType,
        dataId: this.createdTableInfo.dataId,
        dataCenterName: this.createdTableInfo.dataCentName,
        projectName: this.createdTableInfo.projectName,
        schema: this.createdTableInfo.projectName,
        isPartition: this.createdTableInfo.isPartition,
        lifeCycle:
          this.createdTableInfo.lifeCycle == '0'
            ? '0'
            : this.createdTableInfo.lifeDays,
        organizationCh: this.dataInfoForm.organizationClassify,
        organizationId: this.dataInfoForm.classIds,
        datasourceCh: this.dataInfoForm.sourceClassify,
        datasourceId: this.dataInfoForm.sourceClassIds,
        partitionType: this.createdTableInfo.partitionType,
        columnData: columnData,
      }
      // ck建表所需参数
      if (this.isCk) {
        let ckOrderByColumn = [],
          ckPartitionColumn = []
        this.objectFieldList.forEach((item) => {
          if (!!item.idCkOrderType && item.idCkOrderType.length > 0) {
            ckOrderByColumn.push({
              columnName: item.columnName,
              partitionType: item.idCkOrderType[0],
              partitionFunction:
                item.idCkOrderType.length > 1 ? item.idCkOrderType[1] : '',
            })
          }
          if (!!item.isCkPartitionType && item.isCkPartitionType.length > 0) {
            ckPartitionColumn.push({
              columnName: item.fieldName,
              partitionType: item.isCkPartitionType[0],
              partitionFunction:
                item.isCkPartitionType.length > 1
                  ? item.isCkPartitionType[1]
                  : '',
            })
          }
        })
        Object.assign(params, {
          ckOrderByColumn: ckOrderByColumn,
          ckPartitionColumn: ckPartitionColumn,
        })
      }
      if (this.isHbase) {
        Object.assign(params, {
          regionType: this.createdTableInfo.regionType,
          regionCount: this.createdTableInfo.regionCount,
          geoRedundant: this.createdTableInfo.geoRedundant,
          esSplitType: this.createdTableInfo.esSplitType,
          esSplitCount: this.createdTableInfo.esSplitCount,
          esShards: this.createdTableInfo.esShards,
        })
      }
      if (this.isAds || this.isAdb) {
        Object.assign(params, {
          partitionFirst: this.createdTableInfo.partitionFirst,
          partitionFirstNum: this.createdTableInfo.partitionFirstNum,
          partitionSecond: this.createdTableInfo.partitionSecond,
          partitionSecondNum: this.createdTableInfo.partitionSecondNum,
        })
      }
      if (this.isDatahub) {
        let checkFlag = this.checkDatahubMessageIsNull()
        if (checkFlag) {
          this.loading = false
          return
        }
        Object.assign(params, {
          topicName: this.createdTableInfo.tableName,
          shardCount: this.createdTableInfo.shardCount,
          lifeCycle: this.createdTableInfo.dataHublifeCycle,
          comment: this.createdTableInfo.tableNameCH,
        })
      }
      return new Promise((resolve, reject) => {
        showCreateTableSql(JSON.stringify(params))
          .then((response) => {
            this.loading = false
            resolve(response)

            this.dialogVisible = true
            this.createSqlTextarea = response.data
          })
          .catch((error) => {
            this.loading = false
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
    getUserId() {
      let userId
      try {
        userId = sessionStorage.getItem('userId')
      } catch (e) {
        userId = ''
      }
      return userId
    },
  },
}
</script>

<style lang="scss" scoped>
.dataTableBuilding {
  width: 100%;
  height: 100%;
  color: #606266;
  padding: 15px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  .topBar {
    text-align: right;
    padding: 0 15px 0 15px;
    flex-shrink: 0;
  }
  .container {
    flex: 1;
    min-height: 0;
    padding: 15px;
    margin-top: 15px;
    background-color: #ffffff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    .el-row {
      padding: 0 20px;
    }
    .hand-box {
      margin-bottom: 10px;
    }
    .table-wrap {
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
    :deep(.el-table) {
      flex: 1;
      min-height: 0;
    }
    :deep(.page-right) {
      flex-shrink: 0;
      margin-top: 12px;
    }
  }
}
:deep(.tableBuilding-switch.el-switch.is-disabled){
  margin-left: 10px;
  opacity: 1;
  .el-switch__core {
    cursor: pointer;
  }
}
</style>
