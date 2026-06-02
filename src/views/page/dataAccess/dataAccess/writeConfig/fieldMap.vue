<template>
  <div class="field-map" v-if="isTableMap || isFileMap">
    <div class="header-title">字段映射</div>
    <el-row style="margin-bottom: 12px">
      <el-col :span="11">
        <div class="dot-title">读取来源字段</div>
        <div class="flex-div">
          <div class="flex-div">
            <simple-search
              ref="simpleSearch"
              placehodlerContent="请输入字段名称关键字"
              @search="searchHandle"
              style="margin-right: 10px"
            ></simple-search>
            <el-popover
              placement="right"
              trigger="hover"
              width="200"
              v-if="isRefresh"
            >
              <span>读取数据来源已更改，请刷新后重新配置字段映射!</span>
              <el-button
                slot="reference"
                plain
                size="small"
                style="margin-right: 10px"
                @click="handleRefreshField"
                >刷新</el-button
              >
            </el-popover>
            <el-button plain size="small" v-if="isFileMap" @click="copyField"
              >输出字段</el-button
            >
          </div>
          <el-button
            type="primary"
            class="refresh"
            size="small"
            @click="refreshSrouceField"
            >刷新</el-button
          >
        </div>
      </el-col>
      <el-col :span="2" style="height: 36px"></el-col>
      <el-col :span="11">
        <div class="dot-title">输出目标字段</div>
        <el-button plain size="small" v-if="!isFileMap" @click="sameRow"
          >同行映射</el-button
        >
        <el-button
          plain
          size="small"
          v-if="!isFileMap"
          ref="sameBtn"
          @click="sameName"
          >同名映射</el-button
        >
        <el-button plain size="small" v-if="!isFileMap" @click="clearMap"
          >清空映射</el-button
        >
        <el-button plain size="small" v-if="isFileMap" @click="clearField"
          >清除字段</el-button
        >
        <el-button
          plain
          size="small"
          v-if="isFileMap"
          @click="showAddFieldDialog"
          >新建字段</el-button
        >
        <simple-tooltip
          class="ml-4"
          v-if="isFileMap"
          message="输出目标非数据库时，按字段名关联输出"
        ></simple-tooltip>
      </el-col>
    </el-row>
    <!-- 新增字段 -->
    <el-dialog title="新增字段" width="450px" :visible.sync="addFieldVisible">
      <el-form
        ref="addFieldForm"
        :rules="addFieldFormValidRules"
        :model="addFieldModel"
        size="small"
        label-width="80px"
      >
        <el-form-item label="序号" prop="no" size="small">
          <el-input-number
            v-model="addFieldModel.no"
            :min="1"
            :max="customFieldMaxNo"
            label="描述文字"
          >
          </el-input-number>
        </el-form-item>
        <el-form-item label="字段名" prop="name" size="small" class="mt-4">
          <el-input v-model="addFieldModel.name"></el-input>
        </el-form-item>
        <el-form-item label="字段类型" size="small" class="mt-4">
          <el-input v-model="addFieldModel.type" :disabled="true"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="addFieldConfirm">确认</el-button>
          <el-button @click="addFieldVisible = false">取消</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 来源表 -->
    <el-row>
      <el-col :span="11">
        <el-table
          class="my-table"
          :data="inputTableData"
          tooltip-effect="light"
          border
          style="width: 100%"
          ref="multipleTable"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            width="50"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="no"
            label="序号"
            align="center"
            width="50"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="fieldName"
            label="字段名"
            min-width="120"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="comments"
            label="中文说明"
            min-width="100"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="type"
            label="类型"
            min-width="75"
            show-overflow-tooltip
          ></el-table-column>
          <!-- <el-table-column prop="length" label="长度" min-width="50" show-overflow-tooltip></el-table-column> -->
          <el-table-column label="操作" align="center">
            <template slot-scope="scope">
              <el-link
                type="primary"
                size="mini"
                @click="openTransConfigDialog(scope.row, scope.$index)"
                :underline="false"
              >
                <span>配置</span>
                <el-icon class="icon-color"><el-icon-success /></el-icon>
              </el-link>
            </template>
          </el-table-column>
          <template slot="empty">
            <el-empty
              :image-size="200"
              :image="require(`@/assets/image/nodata.png`)"
            ></el-empty>
          </template>
        </el-table>
      </el-col>
      <el-col :span="2" v-if="!isFileMap">
        <div style="width: 100%; padding: 36px 10px 0">
          <div
            style="
              height: 36px;
              line-height: 36px;
              display: flex;
              align-items: center;
            "
            v-for="(item, index) in tableLine"
            :key="index"
          >
            <div class="line" v-show="item.isLine"></div>
            <div class="arrow" v-show="item.isLine"></div>
          </div>
        </div>
      </el-col>
      <el-col :span="2" v-if="isFileMap" style="height: 36px"> </el-col>
      <!-- 表字段映射---目标表 -->
      <el-col :span="11" v-if="isTableMap">
        <el-table
          class="my-table"
          :data="outputTableData"
          tooltip-effect="light"
          border
          row-key="id"
          style="width: 100%"
        >
          <el-table-column
            prop="no"
            label="序号"
            align="center"
            width="50"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column prop="fieldName" label="字段英文名" min-width="110">
            <template slot-scope="scope">
              <edit-row
                :row="scope.row"
                :sIndex="scope.$index"
                :options="writeFieldInfo"
                @change="fieldNameChange"
                :fields="writeFields"
              ></edit-row>
            </template>
          </el-table-column>
          <el-table-column
            prop="comments"
            label="中文说明"
            min-width="110"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="type"
            label="类型"
            width="75"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="length"
            label="长度"
            width="80"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            v-if="isRedis"
            prop="isKey"
            label="key值"
            width="80"
            show-overflow-tooltip
          >
            <template slot-scope="scope">
              {{
                scope.row.isKey == 2 ? '是' : scope.row.isKey == 1 ? '否' : ''
              }}
            </template>
          </el-table-column>
          <el-table-column
            v-if="isRedis"
            prop="isValue"
            label="value值"
            width="80"
            show-overflow-tooltip
          >
            <template slot-scope="scope">
              {{
                scope.row.isValue == 2
                  ? '是'
                  : scope.row.isValue == 1
                  ? '否'
                  : ''
              }}
            </template>
          </el-table-column>
          <template slot="empty">
            <el-empty
              :image-size="200"
              :image="require(`@/assets/image/nodata.png`)"
            ></el-empty>
          </template>
        </el-table>
      </el-col>

      <!-- 文件服务器---目标表 -->
      <el-col :span="11" v-if="isFileMap">
        <el-table
          class="my-table"
          :data="fieldRelation.outputTable"
          tooltip-effect="light"
          border
          row-key="id"
          style="width: 100%"
        >
          <el-table-column
            type="index"
            label="序号"
            align="center"
            width="50"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="fieldName"
            label="字段名"
            min-width="120"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="type"
            label="类型"
            width="120"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column label="操作" width="145px">
            <template
              slot-scope="scope"
              v-if="checkOperable(scope.row.fieldName)"
            >
              <div v-if="editIndex == scope.$index">
                <el-input-number
                  v-model="targetNo"
                  placeholder="新序号"
                  size="mini"
                  :controls="false"
                  :min="1"
                  :max="fieldMaxNo"
                  style="width: 70px"
                ></el-input-number>
                <el-link
                  type="primary"
                  class="ml-4"
                  :underline="false"
                  @click="sortConfirm(scope.$index)"
                  >确认</el-link
                >
              </div>
              <div v-else>
                <el-link
                  :type="scope.$index == 0 ? 'info' : 'primary'"
                  :underline="false"
                  :disabled="scope.$index == 0"
                  :icon="ElIconTop"
                  title="上移"
                  @click="upGo(scope.row, scope.$index)"
                >
                </el-link>
                <el-link
                  :type="
                    scope.$index == fieldRelation.outputTable.length - 1
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="scope.$index + 1 >= fieldMaxNo"
                  style="margin: 0 10px"
                  :icon="ElIconBottom"
                  title="下移"
                  @click="downGo(scope.row, scope.$index)"
                >
                </el-link>
                <el-link
                  type="primary"
                  :underline="false"
                  :icon="ElIconEditOutline"
                  title="调整行号"
                  @click="handleSort(scope.row, scope.$index)"
                >
                </el-link>
                <el-link
                  type="primary"
                  :underline="false"
                  style="margin-left: 10px"
                  :icon="ElIconDelete"
                  title="删除"
                  @click="handleDeleteFile(scope.row, scope.$index)"
                >
                </el-link>
              </div>
            </template>
          </el-table-column>
          <template slot="empty">
            <el-empty
              :image-size="200"
              :image="require(`@/assets/image/nodata.png`)"
            ></el-empty>
          </template>
        </el-table>
      </el-col>
    </el-row>

    <!-- 字段映射--字段处理规则 -->
    <el-dialog
      :title="`【${rowData.fieldName}】字段`"
      :visible.sync="transSetVisible"
      width="60%"
      @close="transConfigCancle"
      :close-on-click-modal="false"
    >
      <el-header style="padding: 0px">
        <el-row type="flex" justify="center" align="middle">
          <el-col :span="3">
            <span>规则选项：</span>
          </el-col>
          <el-col :span="16">
            <el-select
              v-model="selectedTransOptions"
              multiple
              filterable
              placeholder="请选择"
              style="width: 100%"
              @change="transOptionChange"
            >
              <el-option
                v-for="item in transSelectOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-col>
        </el-row>
      </el-header>
      <el-main style="padding: 0px">
        <el-tabs
          class="fieldProcessRule"
          type="card"
          v-model="activeTabName"
          style="height: 500px; width: 100%"
        >
          <el-tab-pane
            v-for="(item, index) in transTabs"
            :key="item.name"
            :label="item.title"
            :name="item.name"
          >
            <component
              :is="item.name"
              :ref="item.ref"
              :ruleData.sync="item.ruleData"
            ></component>
          </el-tab-pane>
        </el-tabs>
      </el-main>
      <span slot="footer" class="dialog-footer">
        <el-button @click="transConfigCancle">取 消</el-button>
        <el-button type="primary" @click="transConfigConfirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  Success as ElIconSuccess,
  Top as ElIconTop,
  Bottom as ElIconBottom,
  EditOutline as ElIconEditOutline,
  Delete as ElIconDelete,
} from '@element-plus/icons'
import { pushStandardizeMetaInfo } from '@/api/dataAccess/dataAccess'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import simpleToolTip from '@/components/commons/tooltip'
import filterRule from '@/components/fieldRule/filterRule.vue'
import dateformatRule from '@/components/fieldRule/dateformatRule.vue'
import translateRule from '@/components/fieldRule/translateRule.vue'
import defaultRule from '@/components/fieldRule/defaultRule.vue'
import editRow from './edit-row.vue'

export default {
  data() {
    return {
      // 读取来源数据fieldInfo
      readFieldInfo: [],
      isRefresh: false,
      searchVal: '',
      rowData: {},
      editIndex: -1,
      targetNo: undefined,
      selection: [],
      transSetVisible: false,
      addFieldVisible: false,
      //插件必须以syn前缀命名
      transSelectOptions: [
        { value: 'synFilter', label: '数据过滤' },
        { value: 'synTranslate', label: '码表翻译' },
        { value: 'synDateformat', label: '日期归一化' },
        { value: 'synDefaultValue', label: '默认值回填' },
      ],
      selectedTransOptions: [],
      transTabs: [],
      activeTabName: '',
      transMap: new Map(),
      customFieldMaxNo: 0,
      addFieldModel: {
        no: '',
        name: '',
        type: 'STRING',
      },
      addFieldFormValidRules: {
        no: [{ required: true, message: '请选择输入格式', trigger: 'change' }],
        name: [
          { required: true, message: '请选择输出格式', trigger: 'change' },
        ],
      },
      ElIconTop,
      ElIconBottom,
      ElIconEditOutline,
      ElIconDelete,
    }
  },
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    synFilter: filterRule,
    synTranslate: translateRule,
    synDateformat: dateformatRule,
    synDefaultValue: defaultRule,
    'simple-tooltip': simpleToolTip,
    'edit-row': editRow,
    ElIconSuccess,
  },
  name: 'writePolicy',
  props: {
    writeId: {
      type: String,
      default: '',
    },
    taskId: {
      type: String,
      default: '',
    },
    dataSourceType: {
      type: String,
      default: 'ftp',
    },
    isGoProcess: {
      type: Boolean,
      default: false,
    },
    fieldRelation: {
      type: Object,
      defalut: {
        inputTable: [],
        outputTable: [],
        relations: [],
      },
    },
    writeFieldInfo: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    writeFields() {
      return this.fieldRelation.outputTable.map(
        (item) => item && item.fieldName
      )
    },
    // 不同映射显示控制
    isTableMap() {
      // 表字段映射
      let list = [
        'kingbase',
        'oracle',
        'mysql',
        'sdb',
        'ads',
        'odps',
        'Hive-HuaWei',
        'Hive-CDH',
        'hive-transwarp',
        'clickhouse',
        'HBase-HuaWei',
        'HBase-CDH',
        'postgreSql',
        'datahub',
        'redis',
        'dameng',
        'gbase-8a',
        'gbase-8s',
      ].map((item) => item.toUpperCase())
      return list.includes(this.dataSourceType.toUpperCase())
    },
    isFileMap() {
      // 文件字段映射
      let list = ['ftp', 'sftp', 'nfs', 'samba', 'KAFKA', 'rabbitmq'].map(
        (item) => item.toUpperCase()
      )
      return list.includes(this.dataSourceType.toUpperCase())
    },
    isRedis() {
      return this.dataSourceType.toUpperCase() == 'REDIS'
    },
    // 数据处理按钮disabled状态
    isGoProcessFlag() {
      return this.isGoProcess
    },
    // 来源表格数据
    inputTableData() {
      let arr = this.fieldRelation.inputTable.filter(
        (data) =>
          !this.searchVal ||
          (data.fieldName &&
            data.fieldName
              .toLowerCase()
              .includes(this.searchVal.toLowerCase())) ||
          (data.comments &&
            data.comments.toLowerCase().includes(this.searchVal.toLowerCase()))
      )
      return arr
    },
    // 目标表格数据
    outputTableData() {
      let arr = this.fieldRelation.outputTable
        .filter((outputItem, outputIndex) => {
          let flag = this.inputTableData.some(
            (item) =>
              item.fieldName ==
              (this.fieldRelation.inputTable[outputIndex]
                ? this.fieldRelation.inputTable[outputIndex].fieldName
                : '')
          )
          if (!this.fieldRelation.inputTable[outputIndex]) {
            console.log(
              this.fieldRelation.outputTable[outputIndex],
              '=====outputTableData======='
            )
          }
          return flag
        })
        .filter((item) => item)

      // const brr = this.$deepcopy(this.fieldRelation.specialArr);
      return arr //arr.concat(brr);
    },

    // 字段映射连线情况
    tableLine() {
      let arr = []
      this.outputTableData.forEach((item, index) => {
        if (
          index <= this.inputTableData.length - 1 &&
          item &&
          !!item.fieldName
        ) {
          arr.push({
            isLine: true,
          })
        } else {
          arr.push({
            isLine: false,
          })
        }
      })
      return arr
    },
    query() {
      return this.$route.query
    },

    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据接入'] || []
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
    goProcessBtnDisabled() {
      const flag = !this.isGoProcessFlag //  || this.disabledAdd
      this.setGoProcessBtnDisabled(flag)
      return flag
    },
    fieldMaxNo() {
      let index = 1
      this.fieldRelation.outputTable.forEach((e) => {
        e.no = index++
        if (!e.fieldName) {
        }
      })
      const findField = this.fieldRelation.outputTable.find(
        (item) =>
          item.fieldName.toLowerCase() === 'guid' ||
          item.fieldName.toLowerCase() === 'inceptDataId'.toLowerCase() ||
          item.fieldName.toLowerCase() === 'inceptDataTime'.toLowerCase()
      )
      if (findField) {
        let maxNo = findField.no - 1
        this.customFieldMaxNo = maxNo >= 1 ? maxNo : 1
      } else {
        this.customFieldMaxNo = this.fieldRelation.outputTable.length
      }
      return this.customFieldMaxNo
    },
  },
  created() {
    // 读取来源选择表名后获取读取数据来源
    this.$bus.$on('getReadFieldInfo', (val) => {
      this.getReadFieldInfo(val)
    })

    // 输出目标表名修改时，输出目标字段数据重置
    this.$bus.$on('getwriteFieldInfo', (val) => {
      if (val == this.writeId) {
        this.getWriteFieldInfo(val)
      }
    })

    // 仓库类型change，清空输出目标字段
    this.$bus.$on('dataSourceTypeChange', (val) => {
      if (val == this.writeId) {
        this.fieldRelation.outputTable = []
        this.fieldRelation.relations = []
      }
    })
  },
  mounted() {
    this.bindTaskHandleQuery()
    this.setGoProcessFn()
  },
  watch: {
    isGoProcess: {
      handler(newVal) {
        const flag = !newVal // || this.disabledAdd
        this.setGoProcessBtnDisabled(flag)
      },
      deep: true,
      immediate: true,
    },
    inputTableData() {
      this.selection = []
    },
  },
  beforeDestory() {
    this.$bus.$off('emitTaskHandleQuery')
  },
  methods: {
    initTransInfo() {
      //初始化默认值
      this.rowData = {}
      this.transTabs = []
      this.selectedTransOptions = []
      //插件基础配置
      this.transSelectOptions.forEach((e) => {
        this.transMap.set(e.value, {})
      })
    },
    setGoProcessBtnDisabled(val) {
      this.$store.commit('dataAccess/SET_DATA', {
        key: 'goProcessBtnDisabled',
        val,
      })
    },
    setGoProcessFn() {
      this.$store.commit('dataAccess/SET_DATA', {
        key: 'goProcessFn',
        val: () => this.goProcess(this.taskId),
      })
    },
    // 过滤规则radio选中事件
    handleSelectionChange(scope) {
      this.selection = scope
    },
    /**
     * 绑定监控保存的事件
     */
    bindTaskHandleQuery() {
      this.$bus.$on('pushStandardizeMetaInfo', (taskId) => {
        this.goProcess(taskId)
      })
    },
    checkOperable(name) {
      //guid、inceptDataId、inceptDataTime
      if (
        name === 'guid' ||
        name === 'inceptDataId' ||
        name === 'inceptDataTime'
      ) {
        return false
      }
      return true
    },
    refreshSrouceField() {
      this.$bus.$emit('refreshSrouceField')
      this.clearField()
    },
    // 跳转到数据处理
    goProcess(taskId) {
      if (!taskId || !this.taskId) {
        return this.$bus.$emit('emitTaskHandleQuery')
      }
      const {
        centerId,
        dataId,
        firstLevel,
        inSourceFirmCode,
        inSourceProtocol,
        outSourceSystem,
        outSysChiName,
        outTableName,
        secondLevel,
        sourceId,
        tableId,
        tableNameEn,
        title,
      } = this.query
      const params = {
        jobId: this.taskId || taskId,
        writerId: this.writeId,
        centerId,
        dataId,
        firstLevel,
        inSourceFirmCode,
        inSourceProtocol,
        outSourceSystem,
        outSysChiName,
        outTableName,
        secondLevel,
        sourceId,
        tableId,
        tableNameEn,
        title,
      }
      return new Promise((resolve, reject) => {
        pushStandardizeMetaInfo(params)
          .then((response) => {
            this.$router.push({
              name: 'emptyRule',
              query: {
                inSourceProtocol: response.data.inSourceProtocol,
                inSourceSystem: response.data.inSourceSystem,
                inTableName: response.data.inTableName,
                inSourceFirmCode: response.data.inSourceFirmCode,
                inSysChiName: response.data.inSysChiName,
                outTableName: response.data.outTableName,
                outSysChiName: response.data.outSysChiName,
                outSourceSystem: response.data.outSourceSystem,
              },
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 从读取来源tab中获取来源数据
    getReadFieldInfo(val) {
      this.clearSearchHandle()
      let arr = []
      val.forEach((item) => {
        arr.push({
          no: item.no,
          fieldName: item.fieldName,
          comments: item.comments,
          type: item.type,
          length: item.length,
          defaultValue: null,
          fieldFilters: null,
        })
      })
      this.readFieldInfo = this.$deepcopy(arr)
      this.fieldRelation.inputTable = this.$deepcopy(arr)
      // 表字段映射下，且输出已选过表名，初始化输出目标
      if (this.isTableMap && this.writeFieldInfo.length != 0) {
        this.fieldRelation.outputTable = []
        this.fieldRelation.relations = []
        this.fieldRelation.inputTable.forEach((item) => {
          this.fieldRelation.outputTable.push({
            no: '',
            fieldName: '',
            comments: '',
            type: '',
            length: '',
            isKey: '',
            isValue: '',
          })
        })
      }
    },
    // 刷新（从读取来源tab中获取最新的来源数据）
    handleRefreshField() {
      // 读取数据刷新
      this.fieldRelation.inputTable = this.$deepcopy(this.readFieldInfo)
      this.inputTable = this.fieldRelation.inputTable
      this.clearSearchHandle()
      this.isRefresh = false

      // 输出目标数据重置
      this.fieldRelation.outputTable = []
      this.fieldRelation.relations = []

      if (this.isTableMap && this.writeFieldInfo.length != 0) {
        this.fieldRelation.inputTable.forEach((item) => {
          this.fieldRelation.outputTable.push({
            no: '',
            fieldName: '',
            comments: '',
            type: '',
            length: '',
            isKey: '',
            isValue: '',
          })
        })
      }
    },

    // 输出目标表名修改后重新获取输出目标字段
    getWriteFieldInfo() {
      if (this.isTableMap) {
        const arr = Array.isArray(this.fieldRelation.specialArr)
          ? this.$deepcopy(this.fieldRelation.specialArr)
          : [] // || relations;
        // 表字段映射，输出数据重置
        this.fieldRelation.outputTable = [...arr]
        this.fieldRelation.relations = []
        this.fieldRelation.inputTable.forEach((item) => {
          this.fieldRelation.outputTable.push({
            no: '',
            fieldName: '',
            comments: '',
            type: '',
            length: '',
            isKey: '',
            isValue: '',
          })
        })

        // redis时默认同名映射
        if (this.isRedis) {
          this.$nextTick(() => {
            this.sameName()
            this.$refs.sameBtn &&
              this.$refs.sameBtn.$el &&
              this.$refs.sameBtn.$el.focus()
          })
        }
      }
    },

    // 输出目标字段选择后，回填该行内容，设置连线关系
    fieldNameChange(val, row, index) {
      let obj = this.writeFieldInfo.find((item) => item.fieldName == val)
      this.$set(row, 'no', (obj && obj.no) || '')
      this.$set(row, 'comments', (obj && obj.comments) || '')
      this.$set(row, 'type', (obj && obj.type) || '')
      this.$set(row, 'length', (obj && obj.length) || '')
      this.$set(row, 'isKey', (obj && obj.isKey) || '')
      this.$set(row, 'isValue', (obj && obj.isValue) || '')

      let sourcefield = this.inputTableData[index].fieldName
      let targetfield = row.fieldName
      let isIndex = this.fieldRelation.relations.findIndex(
        (item) => item.sourcefield == sourcefield
      )
      if (val) {
        if (isIndex == -1) {
          this.fieldRelation.relations.push({
            sourcefield: sourcefield,
            targetfield: targetfield,
          })
        } else {
          this.$set(
            this.fieldRelation.inputTable[index],
            'targetfield',
            targetfield
          )
        }
      } else {
        this.fieldRelation.relations.splice(isIndex, 1)
      }
    },

    // 同行映射
    sameRow() {
      if (this.fieldRelation.outputTable.length == 0) return
      this.clearSearchHandle()
      this.fieldRelation.relations = []
      this.fieldRelation.inputTable.forEach((item, index) => {
        let obj = this.writeFieldInfo.find(
          (fieldItem) => fieldItem.no == item.no
        )
        if (obj) {
          Object.assign(this.fieldRelation.outputTable[index], obj)
          this.fieldRelation.relations.push({
            sourcefield: item.fieldName,
            targetfield: obj.fieldName,
          })
        } else {
          Object.assign(this.fieldRelation.outputTable[index], {
            no: '',
            fieldName: '',
            comments: '',
            type: '',
            length: '',
            isKey: null,
            isValue: null,
          })
        }
      })
    },
    // 同名映射
    sameName() {
      if (this.fieldRelation.outputTable.length == 0) return
      this.clearSearchHandle()
      this.fieldRelation.relations = []
      this.fieldRelation.inputTable.forEach((item, index) => {
        let obj = this.writeFieldInfo.find(
          (fieldItem) =>
            fieldItem.fieldName.toLowerCase() == item.fieldName.toLowerCase()
        )

        if (obj) {
          Object.assign(this.fieldRelation.outputTable[index], obj)
          this.fieldRelation.relations.push({
            sourcefield: item.fieldName,
            targetfield: obj.fieldName,
          })
        } else {
          Object.assign(this.fieldRelation.outputTable[index], {
            no: '',
            fieldName: '',
            comments: '',
            type: '',
            length: '',
            isKey: null,
            isValue: null,
          })
        }
      })
    },
    // 清空映射
    clearMap() {
      this.$confirm('是否清除当前映射?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const arr = Array.isArray(this.fieldRelation.specialArr)
            ? this.$deepcopy(this.fieldRelation.specialArr)
            : [] // || relations;
          // 表字段映射，输出数据重置
          this.fieldRelation.outputTable = [...arr]

          this.fieldRelation.relations = []
          this.fieldRelation.inputTable.forEach((item) => {
            this.fieldRelation.outputTable.unshift({
              no: '',
              fieldName: '',
              comments: '',
              type: '',
              length: '',
              isKey: '',
              isValue: '',
            })
          })
        })
        .catch(() => {})
    },

    // 读取数据筛选
    searchHandle(val) {
      this.searchVal = val
    },
    clearSearchHandle() {
      this.searchVal = ''
      this.$nextTick(() => {
        this.$refs.simpleSearch && this.$refs.simpleSearch.clearInputVal()
      })
    },
    transOptionChange(options) {
      //添加tab
      options.forEach((option) => {
        let exists = false
        this.transTabs.forEach((tab) => {
          if (option === tab.name) {
            exists = true
          }
        })
        if (!exists) {
          const item = this.transSelectOptions.find(
            (item) => item.value === option
          )
          const config = {
            title: item.label,
            name: option,
            ref: option,
            ruleData: this.transMap.get(option),
          }
          this.transTabs.push(config)
          this.activeTabName = option
        }
      })
      //移除tab
      let newTransTabs = []
      this.transTabs.forEach((tab) => {
        let name = tab.name
        if (options.includes(name)) {
          newTransTabs.push(tab)
        }
      })
      this.transTabs = newTransTabs
    },
    // 过滤
    openTransConfigDialog(row) {
      //变量初始化
      this.initTransInfo()
      this.rowData = row
      this.transMap.forEach((value, key) => {
        if (this.rowData.transformer && this.rowData.transformer[key]) {
          this.transMap.set(key, this.rowData.transformer[key])
          //复选框设置
          this.selectedTransOptions.push(key)
        }
      })
      //回显配置
      this.transOptionChange(this.selectedTransOptions)
      this.activeTabName = this.selectedTransOptions[0]
      this.transSetVisible = true
    },
    async transConfigConfirm() {
      try {
        if (this.transTabs.length > 0) {
          //组件校验表单
          const promises = []
          let transInfo = {}
          this.transTabs.forEach((e) => {
            const name = e.ref
            const transRef = this.$refs[name][0]
            //验证form
            promises.push(transRef.validate())
            //获取配置
            this.$set(transInfo, name, transRef.ruleData)
          })
          await Promise.all(promises)
          //设置到字段信息
          this.rowData = {
            ...this.rowData,
            transformer: transInfo,
          }
          this.transSetVisible = false
        } else {
          this.$set(this.rowData, 'transformer', null)
        }
        const index = this.inputTableData.findIndex(
          (item) => item.fieldName === this.rowData.fieldName
        )
        if (index != -1) {
          //替换编辑字段元素
          this.inputTableData.splice(index, 1, this.rowData)
          this.fieldRelation.inputTable.splice(index, 1, this.rowData)
        }
        this.transSetVisible = false
      } catch (e) {
        console.error(e)
      }
    },
    transConfigCancle() {
      this.transSetVisible = false
    },
    // 复制
    copyField() {
      if (this.selection.length === 0) {
        this.$message.info('请先选择数据')
        return
      }

      const arr = this.$deepcopy(this.selection)
      const brr = Array.isArray(this.fieldRelation.specialArr)
        ? this.$deepcopy(this.fieldRelation.specialArr)
        : [] // || relations;
      this.fieldRelation.outputTable = [...arr, ...brr]

      this.fieldRelation.outputTable.forEach((e) => {
        e.type = 'STRING'
      })
      this.selection = []
      this.$refs.multipleTable.clearSelection()
    },

    clearField() {
      const brr = Array.isArray(this.fieldRelation.specialArr)
        ? this.$deepcopy(this.fieldRelation.specialArr)
        : [] // || relations;
      this.fieldRelation.outputTable = [...brr]
      this.fieldRelation.relations = []
    },
    showAddFieldDialog() {
      this.addFieldVisible = true
    },
    addFieldConfirm() {
      this.$refs.addFieldForm.validate((valid) => {
        if (valid) {
          let no = this.addFieldModel.no
          let fieldName = this.addFieldModel.name
          let type = this.addFieldModel.type
          const findField = this.fieldRelation.outputTable.find(
            (item) =>
              item.fieldName.toUpperCase() === fieldName.trim().toUpperCase()
          )
          if (findField) {
            this.$message.info('序号[' + findField.no + ']存在同名字段')
            return
          } else {
            let fieldObject = {
              no: '' + no,
              fieldName: fieldName,
              comments: '',
              type: type,
              length: '',
              isKey: '',
              isValue: '',
            }
            this.fieldRelation.outputTable.splice(no - 1, 0, fieldObject)
            this.addFieldVisible = false
          }
          this.$refs.addFieldForm.resetFields()
        } else {
          return false
        }
      })
    },
    // 排序
    handleSort(row, index) {
      this.editIndex = index
      this.targetNo = undefined
    },
    sortConfirm(index) {
      if (this.targetNo && this.targetNo >= 1) {
        const sortItem = this.fieldRelation.outputTable[index]
        this.fieldRelation.outputTable.splice(index, 1)
        this.fieldRelation.outputTable.splice(this.targetNo - 1, 0, sortItem)
      }
      this.editIndex = -1
    },
    // 上移
    upGo(row, index) {
      let fieldIndex = this.fieldRelation.outputTable.findIndex(
        (item) => item.fieldName == row.fieldName
      )
      this.fieldRelation.outputTable[fieldIndex] =
        this.fieldRelation.outputTable.splice(
          fieldIndex - 1,
          1,
          this.fieldRelation.outputTable[fieldIndex]
        )[0]
    },
    // 下移
    downGo(row, index) {
      let fieldIndex = this.fieldRelation.outputTable.findIndex(
        (item) => item.fieldName == row.fieldName
      )
      this.fieldRelation.outputTable[fieldIndex] =
        this.fieldRelation.outputTable.splice(
          fieldIndex + 1,
          1,
          this.fieldRelation.outputTable[fieldIndex]
        )[0]
    },
    handleDeleteFile(row, index) {
      this.fieldRelation.outputTable.splice(index, 1)
    },
    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
    },
  },
}
</script>

<style lang="scss" scoped>
.line {
  width: calc(100% - 15px);
  height: 1px;
  background-color: #999999;
}
.arrow {
  display: inline-block;
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 8px solid #999999;
}
.dot-title {
  height: 28px;
  line-height: 28px;
  padding-left: 10px;
  margin-bottom: 5px;
  font-size: 14px;
  color: #141736;
  font-weight: bold;
  &::before {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    background-color: #00c2de;
    border-radius: 50%;
    vertical-align: middle;
    margin-right: 10px;
  }
}
.flex-div {
  display: flex;
  flex-shrink: 0;
  flex-wrap: wrap;
}
.flex-between {
  justify-content: space-between;
  overflow-x: scroll;
}
.refresh {
  margin-left: 10px;
}
.el-table {
  .cell {
    img {
      vertical-align: middle;
      cursor: pointer;
      & + img {
        margin-left: 15px;
      }
    }
  }
}
.el-table.formTable.el-table--mini .cell {
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
  }
}
/deep/ .fieldProcessRule .el-tabs__header {
  padding: 0;
  margin-right: 0px;
}
.icon-color {
  color: #67c23a;
}
</style>
