<template>
  <div class="benchmarking-tab">
    <div class="card">
      <div class="header-title">数据集对标</div>
      <div class="box-container">
        <div class="box">
          <div>
            <img
              src="@/assets/image/dataDefinition/column.png"
              alt=""
            />原始汇聚库
          </div>
          <div>
            <img src="@/assets/image/dataDefinition/star.png" alt="" />
            <span :title="dataSourceName">数据名称：{{ dataSourceName }}</span>
          </div>
          <div>
            <img src="@/assets/image/dataDefinition/star.png" alt="" />
            <span :title="tableId">标准编码：{{ tableId }}</span>
          </div>
          <div>
            <img src="@/assets/image/dataDefinition/star.png" alt="" />
            <span>数据项数：{{ objectFieldList.length }}</span>
          </div>
        </div>
        <div class="line"></div>
        <div class="arrow"></div>
        <div class="box">
          <div>
            <img
              src="@/assets/image/dataDefinition/column2.png"
              alt=""
            />原始标准库
          </div>
          <div>
            <img src="@/assets/image/dataDefinition/star2.png" alt="" />
            <span :title="standardObject.standardObjectName"
              >数据名称：{{ standardObject.standardObjectName }}</span
            >
            <el-icon><el-icon-edit /></el-icon>
          </div>
          <div>
            <img src="@/assets/image/dataDefinition/star2.png" alt="" />
            <span :title="standardObject.standardTableId"
              >标准编码：{{ standardObject.standardTableId }}</span
            >
          </div>
          <div>
            <img src="@/assets/image/dataDefinition/star2.png" alt="" />
            <span>数据项数：{{ standardObject.standardFieldCount }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="spaceLine mb-m"></div>
    <div class="card" v-loading="loading">
      <div class="header-title">数据项对标</div>
      <div class="mb-m">
        <el-select v-model="searchSelect" size="small">
          <el-option label="全表" value="0"></el-option>
          <el-option label="原始字段" value="1"></el-option>
          <el-option label="标准库字段" value="2"></el-option>
        </el-select>
        <el-input
          v-model="searchInput"
          clearable
          size="small"
          placeholder="请输入"
          style="width: 200px; margin: 0 10px"
        ></el-input>
        <el-button
          :icon="ElIconSearch"
          plain
          size="small"
          @click="handleSearch(searchInput)"
          >搜索</el-button
        >
        <!-- <el-button plain size="small" @click="refreshOriginalTable">刷新字段</el-button> -->

        <!-- 数据项字段自动映射方式 -->
        <el-radio-group
          v-if="!!standardObject.standardObjectId"
          v-model="benchmarkingType"
          size="small"
          style="float: right"
        >
          <el-radio-button
            label="1"
            @click.native.prevent="benchmarkingClick('1')"
            >探查推荐映射</el-radio-button
          >
          <el-radio-button
            label="2"
            @click.native.prevent="benchmarkingClick('2')"
            >数据元映射</el-radio-button
          >
          <el-radio-button
            label="3"
            @click.native.prevent="benchmarkingClick('3')"
            >同行映射</el-radio-button
          >
        </el-radio-group>
      </div>

      <el-table
        class="my-table"
        border
        ref="fieldTable"
        :data="objectFieldRelationTable"
        tooltip-effect="light"
        size="small"
        style="width: 100%"
      >
        <el-table-column align="center" label="原始库数据项">
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="60"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="columnName"
            label="字段名称"
            min-width="100"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="fieldChineseName"
            label="字段描述"
            min-width="100"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="gadsjFieldId"
            label="数据元"
            min-width="90"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="dictionaryRef"
            label="引用数据字典"
            min-width="105"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="dictionaryContent"
            label="引用字典内容"
            width="110"
            show-overflow-tooltip
          ></el-table-column>
        </el-table-column>
        <el-table-column align="center" label="原始标准库数据项">
          <el-table-column prop="recno" align="center" label="序号" width="60">
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <div class="objectSpan">{{ objectItem.recno }}</div>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="columnName" label="字段名称" min-width="140">
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <el-tooltip
                  :disabled="
                    !objectItem.columnName || objectItem.columnName.length < 8
                  "
                  :content="objectItem.columnName"
                  placement="top"
                  effect="light"
                >
                  <div class="objectSpan">
                    {{ objectItem.columnName ? objectItem.columnName : '' }}
                  </div>
                </el-tooltip>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="fieldChineseName"
            label="字段描述"
            min-width="110"
          >
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <el-tooltip
                  :disabled="
                    !objectItem.fieldChineseName ||
                    objectItem.fieldChineseName.length < 8
                  "
                  :content="objectItem.fieldChineseName"
                  placement="top"
                  effect="light"
                >
                  <div class="objectSpan">
                    {{ objectItem.fieldChineseName }}
                  </div>
                </el-tooltip>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="gadsjFieldId" label="数据元" min-width="100">
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <div class="objectSpan">{{ objectItem.gadsjFieldId }}</div>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="dictionaryRef"
            label="引用数据字典"
            min-width="120"
          >
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <el-tooltip
                  :disabled="
                    !objectItem.dictionaryRef ||
                    objectItem.dictionaryRef.length < 5
                  "
                  :content="objectItem.dictionaryRef"
                  placement="top"
                  effect="light"
                >
                  <div class="objectSpan">{{ objectItem.dictionaryRef }}</div>
                </el-tooltip>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="dictionaryContent"
            label="标准字典内容"
            width="110"
          >
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <div class="objectSpan">
                  {{
                    objectItem.dictionaryContent
                      ? objectItem.dictionaryContent
                      : ''
                  }}
                </div>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column align="center" label="操作" width="140">
            <template slot-scope="scope">
              <div
                v-for="(objectItem, objectIndex) in scope.row
                  .objectFieldRelationMapping"
                :key="objectIndex"
              >
                <div class="objectSpan">
                  <el-icon class="my-icon"><el-icon-edit /></el-icon>
                  <el-icon class="my-icon"><el-icon-plus /></el-icon>
                  <el-icon class="my-icon"><el-icon-delete /></el-icon>
                </div>
                <div
                  class="objectLine"
                  v-if="
                    objectIndex !=
                    scope.row.objectFieldRelationMapping.length - 1
                  "
                ></div>
              </div>
            </template>
          </el-table-column>
        </el-table-column>
        <template slot="empty">
          <el-empty
            :image-size="250"
            :image="require(`@/assets/image/nodata.png`)"
          ></el-empty>
        </template>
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
    <!-- 标准数据集选择 -->
    <el-dialog
      title="标准数据集选择"
      :visible.sync="dataSetVisible"
      width="400px"
      class="data-set"
      :close-on-click-modal="false"
    >
      <div>
        <el-radio
          v-model="setStandardType"
          @change="standardTypeChange"
          label="1"
          >探查分析推荐标准数据集</el-radio
        >
        <el-row>
          <el-radio
            v-model="setStandardType"
            @change="standardTypeChange"
            label="2"
            >全部标准数据集标准</el-radio
          >
        </el-row>
        <!-- 探查分析推荐标准数据集 -->
        <el-select
          v-if="setStandardType == '1'"
          v-model="standardValue"
          value-key="value"
          @focus.stop="getDatasetDetectSimilarResult"
          filterable
          size="small"
          placeholder="请选择"
          style="width: 360px"
        >
          <el-option
            v-for="item in explorationStandardList"
            :label="`${item.label}(相似契合度${item.memo})`"
            :key="item.value"
            :value="item"
          ></el-option>
        </el-select>
        <!-- 全部标准数据集标准 -->
        <el-select
          v-else-if="setStandardType == '2'"
          v-model="standardValue"
          value-key="value"
          :loading="loadingSelect"
          @focus.stop="searchAllDataSetStandard"
          filterable
          size="small"
          placeholder="请选择"
          style="width: 360px"
        >
          <el-option
            v-for="item in allStandardList"
            :key="item.value"
            :label="`${item.label}(${item.value})`"
            :value="item"
          ></el-option>
        </el-select>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelDataSet">取 消</el-button>
        <el-button type="primary" @click="dataSetConfirm">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 数据项信息编辑 -->
    <el-dialog
      v-if="editVisible"
      title="数据项对标编辑"
      :visible.sync="editVisible"
      width="840px"
      @closed="closeItemEdit"
      :close-on-click-modal="false"
    >
      <div>
        <el-form
          :model="fieldData"
          ref="fieldForm"
          size="small"
          label-width="120px"
        >
          <el-row>
            <el-col :span="24">
              <div class="dialog-title">原始库数据项</div>
            </el-col>
            <el-col :span="12">
              <el-form-item label="引用数据字典：">
                <el-select
                  v-model="fieldData.dictionaryRefId"
                  @change="dictionaryRefIdChange($event, fieldData)"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in dictionaryList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="引用字典内容：">
                <el-select
                  v-model="fieldData.dictionaryContentId"
                  @change="dictionaryContentIdChange($event, fieldData)"
                  :disabled="!fieldData.dictionaryRefId"
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in dictionaryContentList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <div class="dialog-title">原始标准库数据项</div>
            </el-col>
            <el-col :span="12">
              <el-form-item label="字段名称：">
                <el-select
                  v-model="
                    fieldData.objectFieldRelationMapping[fieldRelationMapIndex]
                      .columnName
                  "
                  @change="
                    columnNameChange($event, fieldData, fieldRelationMapIndex)
                  "
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in columnNameList"
                    :key="item.columnName"
                    :label="`${item.fieldChineseName}(${item.columnName})`"
                    :value="item.columnName"
                    :disabled="
                      disabledColumnName(
                        fieldData,
                        fieldRelationMapIndex,
                        item.columnName
                      )
                    "
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数据元：">
                {{
                  fieldData.objectFieldRelationMapping[fieldRelationMapIndex]
                    .gadsjFieldId || ''
                }}
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="引用数据字典：">
                <el-select
                  v-model="
                    fieldData.objectFieldRelationMapping[fieldRelationMapIndex]
                      .dictionaryRef
                  "
                  @change="
                    standardDictionaryRefIdChange(
                      $event,
                      fieldData.objectFieldRelationMapping[
                        fieldRelationMapIndex
                      ]
                    )
                  "
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in standardDictionaryList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="引用字典内容：">
                <el-select
                  v-model="
                    fieldData.objectFieldRelationMapping[fieldRelationMapIndex]
                      .dictionaryContentId
                  "
                  @change="
                    dictionaryContentIdChange(
                      $event,
                      fieldData.objectFieldRelationMapping[
                        fieldRelationMapIndex
                      ]
                    )
                  "
                  :disabled="
                    !fieldData.objectFieldRelationMapping[fieldRelationMapIndex]
                      .dictionaryRefId
                  "
                  placeholder="请选择"
                  style="width: 220px"
                >
                  <el-option
                    v-for="item in dictionaryContentList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <!--                  <el-col :span="12">-->
            <!--                    <el-form-item label="引用数据字典：">-->
            <!--                      <span>{{fieldData.objectFieldRelationMapping[fieldRelationMapIndex].dictionaryRef || ''}}</span>-->
            <!--                    </el-form-item>-->
            <!--                  </el-col>-->
            <!--                  <el-col :span="12">-->
            <!--                    <el-form-item label="标准字典内容：">-->
            <!--                      <el-select-->
            <!--                          v-model="fieldData.objectFieldRelationMapping[fieldRelationMapIndex].dictionaryContentId"-->
            <!--                          :disabled="!fieldData.objectFieldRelationMapping[fieldRelationMapIndex].dictionaryRefId"-->
            <!--                          @change="dictionaryContentIdChange($event, fieldData.objectFieldRelationMapping[fieldRelationMapIndex])"-->
            <!--                          placeholder="请选择"-->
            <!--                          style="width: 220px;"-->
            <!--                        >-->
            <!--                            <el-option-->
            <!--                              v-for="item in dictionaryContentList"-->
            <!--                              :key="item.value"-->
            <!--                              :label="item.label"-->
            <!--                              :value="item.value">-->
            <!--                            </el-option>-->
            <!--                        </el-select>-->
            <!--                    </el-form-item>-->
            <!--                  </el-col>-->
          </el-row>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeItemEdit">取 消</el-button>
        <el-button type="primary" @click="editConfirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  Edit as ElIconEdit,
  Plus as ElIconPlus,
  Delete as ElIconDelete,
  Search as ElIconSearch,
} from '@element-plus/icons'
import { mapState } from 'vuex'
import cloneDeep from 'lodash/cloneDeep'
import {
  getDataSetDetectSimilarResult,
  searchAllDataSetStandard,
  searchDictionaryList,
  getDataSetMapping,
  getObjectRelation,
  dataFieldMapping,
  getColumnNameList,
} from '@/api/dataDefinition/dataDefinition'
import { getOriginalDictionaryNameList } from '@/api/dataStandardManager/elementCodeSetManage'
export default {
  data() {
    return {
      loading: false,
      loadingSelect: false,
      objectRelationManageId: {
        originalId: '',
        originalParentId: '',
        standardParentId: '',
      },
      standardObject: {
        // 原始标准库数据
        standardObjectId: '',
        standardObjectName: '',
        standardTableId: '',
        standardFieldCount: '',
      },
      benchmarkingType: '',
      searchSelect: '0',
      searchInput: '',
      dataSetVisible: false,
      setStandardType: '1',
      standardValue: {},
      explorationStandardList: [],
      objectFieldRelation: [],
      objectFieldRelationFilter: [],
      objectFieldRelationTable: [],
      allStandardList: [],
      columnNameList: [],
      // 原始库数据项下拉
      dictionaryList: [],
      // 原始标准库数据项下拉
      standardDictionaryList: [],
      dictionaryContentList: [
        {
          label: '代码值',
          value: '01',
        },
        {
          label: '代码描述',
          value: '02',
        },
      ],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      editVisible: false,
      fieldRelationMapIndex: 0,
      fieldData: {
        dictionaryRefId: '',
        dictionaryRef: '',
        dictionaryContentId: '',
        dictionaryContent: '',
        objectFieldRelationMapping: [],
      },
      ElIconSearch,
    }
  },
  components: {
    ElIconEdit,
    ElIconPlus,
    ElIconDelete,
  },
  name: 'dataBenchmarking',
  computed: {
    // 数据集定义tab页数据
    ...mapState('dataStandardDefinition', [
      'dataSourceName',
      'tableId',
      'objectId',
      'sourceTableData',
    ]),

    objectFieldList() {
      // return this.$parent.$refs.DataItemTab && this.$parent.$refs.DataItemTab.objectFieldList
      return (
        this.$parent.$parent.$children[2].$children &&
        this.$parent.$parent.$children[2].$children[0].objectFieldList
      )
    },
    tableId() {
      return (
        this.$parent.$parent.$children[1].$children &&
        this.$parent.$parent.$children[1].$children[0].dataInfoForm.tableId
      )
    },
  },
  created() {
    this.initBenchmarkingPage()
  },
  methods: {
    initBenchmarkingPage() {
      this.searchDictionaryList()
      this.getOriginalDictionaryNameList()
      // 编辑时回显数据集对标信息
      if (
        this.$route.query.jumpType &&
        this.$route.query.jumpType.toLowerCase() === 'edit'
      ) {
        this.getDataSetMapping()
      }
    },
    // 获取数据集对标信息(编辑时)
    getDataSetMapping() {
      this.loading = true
      let params = {
        tableId: this.tableId,
      }
      return new Promise((resolve, reject) => {
        getDataSetMapping(params)
          .then((response) => {
            // 获得原始标准库数据卡片数据
            let { originalId, originalParentId, standardParentId } =
              response.data || {}
            this.objectRelationManageId = {
              originalId,
              originalParentId,
              standardParentId,
            }
            let {
              standardObjectId,
              standardObjectName,
              standardTableId,
              standardFieldCount,
            } = response.data || {}
            this.standardObject = {
              standardObjectId,
              standardObjectName,
              standardTableId,
              standardFieldCount,
            }
            // 数据项对标表格数据
            this.objectFieldRelation =
              (response.data && response.data.objectFieldRelation) || []
            this.objectFieldRelationFilter = this.objectFieldRelation
            this.resetTable(this.objectFieldRelationFilter)
            this.getColumnNameList()

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // ** 标准库切换 start **/
    standardTypeChange(val) {
      this.standardValue = ''
    },
    dataSetConfirm() {
      if (!this.standardValue || Object.keys(this.standardValue).length == 0) {
        this.$message({
          showClose: true,
          message: '请选择标准数据集',
          type: 'warning',
        })
        return
      }

      // 未选过数据集时
      if (!this.standardObject.standardObjectId) {
        this.updateStandard()
        return
      }
      // 与当前选中数据集不一致 && 数据项对标列表中对标字段已配置，进行提示
      let isConfig = this.objectFieldRelationTable.filter((item) => {
        if (
          item.objectFieldRelationMapping.filter(
            (relationItem) => !!relationItem.columnName
          ).length > 0
        ) {
          return item
        }
      })
      if (
        this.standardValue.value != this.standardObject.standardObjectId &&
        isConfig
      ) {
        this.$confirm(
          '更改标准库数据集,会清空数据项对标列表中已配置信息,确定要继续操作吗?',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          }
        )
          .then(() => {
            this.updateStandard()
          })
          .catch(() => {
            this.cancelDataSet()
          })
      } else {
        // 一致时直接关闭弹框,不做操作
        this.cancelDataSet()
      }
    },
    // 更新数据项对标信息
    updateStandard() {
      this.searchSelect = '0'
      this.searchInput = ''
      this.standardObject.standardObjectId = this.standardValue.memo
      this.standardObject.standardObjectName = this.standardValue.label
      this.standardObject.standardTableId = this.standardValue.value
      this.benchmarkingType = this.setStandardType
      this.cancelDataSet()
      // 选择数据集后去获取数据集对标信息及标准字段名称下拉
      this.getObjectRelationAndColumnNameList()
      this.dataFieldMapping()
    },
    cancelDataSet() {
      this.allStandardList = []
      this.explorationStandardList = []
      this.setStandardType = '1'
      this.standardValue = ''
      this.dataSetVisible = false
    },
    getObjectRelationAndColumnNameList() {
      this.loading = true
      Promise.all([this.getObjectRelation(), this.getColumnNameList()])
        .then((res) => {
          this.loading = false
        })
        .catch((err) => {
          this.loading = false
        })
    },
    // 获取数据集对标信息
    getObjectRelation() {
      this.loading = true
      let params = {
        originalObjectId: this.objectId,
        originalObjectName: this.dataSourceName,
        originalTableId: this.tableId,
        // standardObjectId: this.standardObject.standardObjectId,
        standardObjectId: '',
        standardObjectName: this.standardObject.standardObjectName,
        standardTableId: this.standardObject.standardTableId,
        objectFieldRelation: this.objectFieldList,
        resId:
          (this.sourceTableData[0] && this.sourceTableData[0].resourceId) || '',
        projectName:
          (this.sourceTableData[0] && this.sourceTableData[0].project) || '',
        tableNameEn:
          (this.sourceTableData[0] && this.sourceTableData[0].dataSourceName) ||
          '',
        type:
          this.benchmarkingType == '1'
            ? 'detect'
            : this.benchmarkingType == '2'
            ? 'gadsjField'
            : 'recno',
      }
      return new Promise((resolve, reject) => {
        getObjectRelation(params)
          .then((response) => {
            this.standardObject.standardFieldCount =
              response.data.standardFieldCount
            this.standardObject.standardObjectId =
              response.data.standardObjectId
            let { originalId, originalParentId, standardParentId } =
              response.data || {}
            this.objectRelationManageId = {
              originalId,
              originalParentId,
              standardParentId,
            }
            // 数据项对标表格数据
            this.objectFieldRelation =
              (response.data && response.data.objectFieldRelation) || []
            this.objectFieldRelationFilter = this.objectFieldRelation
            this.resetTable(this.objectFieldRelationFilter)

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 标准库字段名称下拉
    getColumnNameList() {
      if (!this.standardObject.standardTableId) return
      let params = {
        searchText: '',
        tableId: this.standardObject.standardTableId,
      }
      return new Promise((resolve, reject) => {
        getColumnNameList(params)
          .then((response) => {
            this.columnNameList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 映射方式 change
    benchmarkingClick(val) {
      if (this.benchmarkingType == val) return
      this.$confirm(
        '更改映射方式,会清空数据项对标列表中已配置信息,确定要继续操作吗?',
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
      )
        .then(() => {
          this.benchmarkingType = val
          this.dataFieldMapping()
        })
        .catch(() => {})
    },
    dataFieldMapping() {
      let params = {
        originalObjectName: this.dataSourceName,
        originalTableId: this.tableId,
        standardObjectName: this.standardObject.standardObjectName,
        standardTableId: this.standardObject.standardTableId,
        objectFieldRelation: this.objectFieldList,
        resId:
          (this.sourceTableData[0] && this.sourceTableData[0].resourceId) || '',
        projectName:
          (this.sourceTableData[0] && this.sourceTableData[0].project) || '',
        tableNameEn:
          (this.sourceTableData[0] && this.sourceTableData[0].dataSourceName) ||
          '',
        type:
          this.benchmarkingType == '1'
            ? 'detect'
            : this.benchmarkingType == '2'
            ? 'gadsjField'
            : 'recno',
      }
      return new Promise((resolve, reject) => {
        dataFieldMapping(params)
          .then((response) => {
            this.standardObject.standardFieldCount =
              response.data.standardFieldCount
            let { originalId, originalParentId, standardParentId } =
              response.data || {}
            this.objectRelationManageId = {
              originalId,
              originalParentId,
              standardParentId,
            }
            // 数据项对标表格数据
            this.objectFieldRelation =
              (response.data && response.data.objectFieldRelation) || []
            this.objectFieldRelationFilter = this.objectFieldRelation
            this.resetTable(this.objectFieldRelationFilter)

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // ** 标准库切换 end **/

    // 数据项tab中信息有变动时，更新原始库数据项
    refreshOriginalTable() {
      if (!this.standardObject.standardTableId) return
      let updateObjectFieldRelationMapping = [] // 存储更新后的对标数据
      this.objectFieldList.forEach((objectItem) => {
        let newItem = {}
        let relationField = this.objectFieldRelation.find(
          (relationItem) => relationItem.columnName == objectItem.columnName
        )
        // 与数据项中有相同的columnName时,保留之前的原始标准库数据项数据的配置
        if (relationField) {
          newItem = Object.assign({}, relationField, {
            fieldChineseName: objectItem.fieldChineseName,
            fieldName: objectItem.fieldName,
            columnName: objectItem.columnName,
            gadsjFieldId: objectItem.gadsjFieldId,
          })
        }
        // 新的columnName时，原始标准库数据项数据默认为空
        else {
          let objectFieldRelationMapping = [
            {
              recno: '',
              columnName: '',
              fieldChineseName: '',
              gadsjFieldId: '',
              dictionaryRefId: '',
              dictionaryRef: '',
              dictionaryContentId: '',
              dictionaryContent: '',
            },
          ]
          newItem = Object.assign(
            {},
            {
              dictionaryContent: '',
              dictionaryContentId: '',
              dictionaryRef: '',
              dictionaryRefId: '',
              fieldChineseName: objectItem.fieldChineseName,
              fieldName: objectItem.fieldName,
              columnName: objectItem.columnName,
              gadsjFieldId: objectItem.gadsjFieldId,
              objectFieldRelationMapping: objectFieldRelationMapping,
            }
          )
        }
        updateObjectFieldRelationMapping.push(newItem)
      })
      this.objectFieldRelation = updateObjectFieldRelationMapping
      this.objectFieldRelationFilter = this.objectFieldRelation
      this.resetTable(this.objectFieldRelationFilter)
    },

    // 数据项对标搜索
    handleSearch(val) {
      if (!val) {
        this.objectFieldRelationFilter = this.objectFieldRelation
        this.resetTable(this.objectFieldRelationFilter)
      } else {
        // 按原始字段筛选
        if (this.searchSelect == 1) {
          this.objectFieldRelationFilter = this.objectFieldRelation.filter(
            (item) => {
              if (
                (item.fieldChineseName &&
                  item.fieldChineseName.indexOf(val) > -1) ||
                (item.columnName && item.columnName.indexOf(val) > -1) ||
                (item.gadsjFieldId && item.gadsjFieldId.indexOf(val) > -1)
              ) {
                return item
              }
            }
          )
        }
        // 按标准字段筛选
        else if (this.searchSelect == 2) {
          this.objectFieldRelationFilter = this.objectFieldRelation.filter(
            (item) => {
              return item.objectFieldRelationMapping.some((mappingItem) => {
                if (
                  (mappingItem.fieldChineseName &&
                    mappingItem.fieldChineseName.indexOf(val) > -1) ||
                  (mappingItem.columnName &&
                    mappingItem.columnName.indexOf(val) > -1) ||
                  (mappingItem.gadsjFieldId &&
                    mappingItem.gadsjFieldId.indexOf(val) > -1)
                ) {
                  return true
                }
              })
            }
          )
        }
        // 全表筛选
        else {
          this.objectFieldRelationFilter = this.objectFieldRelation.filter(
            (item) => {
              let flag1 =
                (item.fieldChineseName &&
                  item.fieldChineseName.indexOf(val) > -1) ||
                (item.columnName && item.columnName.indexOf(val) > -1) ||
                (item.gadsjFieldId && item.gadsjFieldId.indexOf(val) > -1)
              let flag2 = item.objectFieldRelationMapping.some(
                (mappingItem) => {
                  if (
                    (mappingItem.fieldChineseName &&
                      mappingItem.fieldChineseName.indexOf(val) > -1) ||
                    (mappingItem.columnName &&
                      mappingItem.columnName.indexOf(val) > -1) ||
                    (mappingItem.gadsjFieldId &&
                      mappingItem.gadsjFieldId.indexOf(val) > -1)
                  ) {
                    return true
                  }
                }
              )
              if (flag1 || flag2) {
                return item
              }
            }
          )
        }
        this.resetTable(this.objectFieldRelationFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.objectFieldRelationTable = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = array.length
    },
    // 前端分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.objectFieldRelationTable = this.objectFieldRelationFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.objectFieldRelationTable = this.objectFieldRelationFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleAdd(row) {
      row.objectFieldRelationMapping.push({
        recno: '',
        columnName: '',
        fieldChineseName: '',
        gadsjFieldId: '',
        dictionaryRefId: '',
        dictionaryRef: '',
        dictionaryContentId: '',
        dictionaryContent: '',
      })
    },
    handleDeleteRow(row, index) {
      row.objectFieldRelationMapping.splice(index, 1)
    },

    handleEditRow(row, index) {
      this.fieldRelationMapIndex = index
      Object.assign(this.fieldData, cloneDeep(row))
      this.editVisible = true
    },
    editConfirm() {
      this.objectFieldRelationTable.forEach((item) => {
        if (item.columnName == this.fieldData.columnName) {
          Object.assign(item, this.fieldData)
        }
      })
      this.closeItemEdit()
    },
    closeItemEdit() {
      this.editVisible = false
    },

    // 原始数据字典 change
    dictionaryRefIdChange(val, row) {
      if (!val) {
        this.$set(row, 'dictionaryRef', '')
        this.$set(row, 'dictionaryContentId', '')
        this.$set(row, 'dictionaryContent', '')
        return
      } else {
        this.$set(row, 'dictionaryRefId', val)
      }
      if (!row.dictionaryContentId) {
        this.$set(row, 'dictionaryContentId', '01')
        this.$set(row, 'dictionaryContent', '代码值')
      }
      let obj = this.dictionaryList.find(
        (item) => item.value == row.dictionaryRefId
      )
      this.$set(row, 'dictionaryRef', (obj && obj.label) || '')
    },
    // 标准数据字典 change
    standardDictionaryRefIdChange(val, row) {
      if (!val) {
        this.$set(row, 'dictionaryRef', '')
        this.$set(row, 'dictionaryContentId', '')
        this.$set(row, 'dictionaryContent', '')
        return
      } else {
        this.$set(row, 'dictionaryRefId', val)
      }
      if (!row.dictionaryContentId) {
        this.$set(row, 'dictionaryContentId', '01')
        this.$set(row, 'dictionaryContent', '代码值')
      }
      let obj = this.standardDictionaryList.find(
        (item) => item.value == row.dictionaryRefId
      )
      this.$set(row, 'dictionaryRef', (obj && obj.label) || '')
    },
    // 字典内容 change
    dictionaryContentIdChange(val, row) {
      this.$set(row, 'dictionaryContent', val == '01' ? '代码值' : '代码描述')
    },
    // 字段名称 change
    columnNameChange(val, row, objIndex) {
      let obj = {}
      if (!this.checkIsNull(val)) {
        obj = this.columnNameList.find((item) => item.columnName == val)
      }
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'recno',
        (obj && obj.recno) || ''
      )
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'fieldChineseName',
        (obj && obj.fieldChineseName) || ''
      )
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'gadsjFieldId',
        (obj && obj.gadsjFieldId) || ''
      )
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'dictionaryRefId',
        (obj && obj.dictionaryRefId) || ''
      )
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'dictionaryRef',
        (obj && obj.dictionaryRef) || ''
      )
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'dictionaryContentId',
        (obj && obj.dictionaryContentId) || ''
      )
      this.$set(
        row.objectFieldRelationMapping[objIndex],
        'dictionaryContent',
        (obj && obj.dictionaryContent) || ''
      )
    },
    // 标准字段名称 列的不同行内容不可重复
    disabledColumnName(row, objIndex, value) {
      let arr = []
      this.objectFieldRelation.forEach((item) => {
        item.objectFieldRelationMapping.forEach((mappingItem, mapIndex) => {
          if (
            this.checkIsNull(mappingItem.columnName) ||
            (item.columnName == this.fieldData.columnName &&
              mapIndex == objIndex)
          )
            return
          arr.push(mappingItem.columnName)
        })
      })
      if (arr.find((relationItem) => relationItem == value)) {
        return true
      } else {
        return false
      }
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
    //获取探查分析推荐下拉
    getDatasetDetectSimilarResult() {
      let isNull =
        this.sourceTableData.length == 0 ||
        this.checkIsNull(this.sourceTableData[0].resourceId) ||
        this.checkIsNull(this.sourceTableData[0].project) ||
        this.checkIsNull(this.sourceTableData[0].dataSourceName)
      if (isNull) return

      let params = {
        resId: this.sourceTableData[0].resourceId,
        projectName: this.sourceTableData[0].project,
        tableNameEn: this.sourceTableData[0].dataSourceName,
      }
      return new Promise((resolve, reject) => {
        getDataSetDetectSimilarResult(params)
          .then((response) => {
            this.explorationStandardList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 全部标准数据集下拉
    searchAllDataSetStandard() {
      this.loadingSelect = true
      let params = {
        searchText: '',
      }
      return new Promise((resolve, reject) => {
        searchAllDataSetStandard(params)
          .then((response) => {
            this.allStandardList = response.data || []

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 原始字典下拉项
    getOriginalDictionaryNameList() {
      let _this = this
      return new Promise((resolve, reject) => {
        getOriginalDictionaryNameList()
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.dictionaryList = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 标准字典下拉
    searchDictionaryList() {
      let params = {
        searchText: '',
      }
      return new Promise((resolve, reject) => {
        searchDictionaryList(params)
          .then((response) => {
            this.standardDictionaryList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取保存时所需的数据集对标中的数据
    getobjectRelationManage() {
      let params = {
        originalId: this.objectRelationManageId.originalId || '',
        originalObjectId: this.objectId,
        originalObjectName: this.dataSourceName,
        originalTableId: this.tableId,
        originalParentId: this.objectRelationManageId.originalParentId,
        standardObjectId: this.standardObject.standardObjectId,
        standardObjectName: this.standardObject.standardObjectName,
        standardTableId: this.standardObject.standardTableId,
        standardParentId: this.objectRelationManageId.standardParentId,
        objectFieldRelation: this.objectFieldRelation,
      }
      return params
    },
  },
}
</script>

<style lang="scss" scoped>
.benchmarking-tab {
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid #00c2de;
    color: #606266;
    margin-bottom: 8px;
    margin-left: 10px;
  }
  .card {
    // padding: 10px 15px;
    border-radius: 4px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .card:nth-of-type(1) {
    padding-bottom: 10px;
  }
  .spaceLine {
    width: 100%;
    height: 10px;
    background-color: #ebeef7;
    margin-left: -15px;
    position: relative;
    &:after {
      content: '';
      position: absolute;
      right: -30px;
      width: 30px;
      height: 10px;
      background-color: #ebeef7;
    }
  }
  .box-container {
    display: flex;
    justify-content: center;
    align-items: center;
    .box {
      width: 420px;
      height: 150px;
      border: 1px solid #dbdce1;
      div {
        padding-left: 33px;
        height: 32px;
        line-height: 32px;
        color: #818590;
        font-size: 12px;
        vertical-align: middle;
      }
      div:first-child {
        height: 36px;
        line-height: 36px;
        margin-bottom: 8px;
        color: #595959;
        background-color: #efeff3;
        border-bottom: 1px solid #dbdce1;
      }
      img {
        vertical-align: middle;
        margin-right: 10px;
      }
      span {
        display: inline-block;
        vertical-align: middle;
        width: calc(100% - 60px);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      i {
        float: right;
        font-size: 16px;
        cursor: pointer;
        margin: 5px 15px 0 0;
      }
    }
    .line {
      width: 120px;
      height: 2px;
      background-color: #d5d9e1;
      margin-left: 5px;
    }
    .arrow {
      display: inline-block;
      width: 0;
      height: 0;
      border-top: 8px solid transparent;
      border-bottom: 8px solid transparent;
      border-left: 12px solid #d5d9e1;
      margin-right: 5px;
    }
  }
  /deep/ .el-table .cell {
    padding-top: 4px;
    padding-bottom: 4px;
  }
  .objectSpan {
    height: 28px;
    line-height: 28px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .objectLine {
    height: 1px;
    background-color: #dbdce1;
    margin: 5px -15px;
  }
  /deep/ .data-set .el-dialog {
    min-width: 400px !important;
    .el-row {
      margin: 10px 0;
    }
  }
  /deep/ .el-radio-button:focus:not(.is-focus):not(:active):not(.is-disabled) {
    box-shadow: none;
  }
}
</style>
