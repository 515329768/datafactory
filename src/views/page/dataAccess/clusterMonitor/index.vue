<template>
  <div class="cluster-monitor">
    <el-tabs v-model="activeName">
      <el-tab-pane label="综合" name="0"></el-tab-pane>
      <el-tab-pane label="配置" name="1"></el-tab-pane>
    </el-tabs>

    <div class="tab-container" v-if="activeName == 0">
      <div class="cluster-node">
        <div class="header-title">集群节点</div>
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入节点名称"
          @search="searchHandle"
          style="float: left"
          class="mb-m"
        ></simple-search>
        <div style="float: right">
          <el-button plain size="small" @click="handleStart">启用</el-button>
          <el-button plain size="small" @click="handleDelete">删除</el-button>
          <el-button plain size="small" @click="runModeSet">运行设置</el-button>

          <el-button plain size="small" @click="handleSet">参数设置</el-button>
        </div>
        <el-table
          class="my-table"
          ref="multipleTable"
          border
          :data="nodeTableData"
          tooltip-effect="light"
          v-loading="loading"
          @filter-change="filterChange"
          @selection-change="handleSelectionChange"
          height="calc(100% - 116px)"
          @header-dragend="headerDragend"
          style="width: 100%"
        >
          <el-table-column fixed type="selection" width="40"></el-table-column>
          <el-table-column
            fixed
            sortable
            prop="instanceId"
            show-overflow-tooltip
            label="节点"
            min-width="170px"
          ></el-table-column>
          <el-table-column
            sortable
            prop="netWorkType"
            show-overflow-tooltip
            label="部署网络"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            sortable
            prop="allCpuSize"
            show-overflow-tooltip
            label="CPU核数"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column
            sortable
            prop="allRamSize"
            show-overflow-tooltip
            label="内存(MB)"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column
            sortable
            prop="allDiskSize"
            show-overflow-tooltip
            label="磁盘(GB)"
            min-width="120px"
            align="right"
          ></el-table-column>
          <el-table-column
            prop="runState"
            show-overflow-tooltip
            label="运行状态"
            min-width="120px"
          >
            <template slot-scope="scope">
              <span v-if="scope.row.runState === 'UP'" class="dot dot1"></span>
              <span v-else class="dot dot2"></span>
              <span>{{ scope.row.runState == 'UP' ? '良好' : '断开' }}</span>
            </template>
          </el-table-column>

          <el-table-column
            sortable
            prop="runMode"
            show-overflow-tooltip
            label="运行模式"
            align="center"
            width="120px"
          ></el-table-column>

          <el-table-column
            prop="systemRamSize"
            show-overflow-tooltip
            label="操作系统预留内存(GB)"
            width="190px"
            align="right"
          >
            <template slot-scope="{}" slot="header">
              <span>操作系统预留内存(GB)</span>
              <el-popover placement="right" trigger="hover">
                <el-table :data="memoryData" style="width: 100%">
                  <el-table-column
                    prop="data1"
                    label="每台机子内存"
                    width="120"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="data2"
                    label="系统需要的内存"
                    width="120"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="data3"
                    label="TaskNode需要的内存"
                    width="180"
                  >
                  </el-table-column>
                </el-table>
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column
            prop="otherRamSize"
            show-overflow-tooltip
            label="其他预留内存(MB)"
            width="160px"
            align="right"
          >
            <template slot-scope="{}" slot="header">
              <span>其他预留内存(GB)</span>
              <el-popover placement="right" trigger="hover">
                <el-table :data="memoryData" style="width: 100%">
                  <el-table-column
                    prop="data1"
                    label="每台机子内存"
                    width="120"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="data2"
                    label="系统需要的内存"
                    width="120"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="data3"
                    label="TaskNode需要的内存"
                    width="180"
                  >
                  </el-table-column>
                </el-table>
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column
            prop="cpuVirtualMultiple"
            show-overflow-tooltip
            label="CPU虚拟倍数"
            width="140px"
            align="right"
          >
          </el-table-column>
          <el-table-column
            prop="maxThreadSize"
            show-overflow-tooltip
            label="最大并行任务数"
            width="140px"
            align="right"
          >
            <template slot-scope="{}" slot="header">
              <span>最大并行任务数</span>
              <el-popover placement="right" trigger="hover" width="200">
                <span
                  >计算方式：<br />JVM大小为空时，最多并行任务数=CPu核数x虚拟倍数；否则，最多并行任务数=min
                  (Cpu虚拟化倍数*Cpu核数,(总物理内存-系统预用内存-程序预用内存)
                  / 任务最小内存</span
                >
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </template>
            <template slot-scope="scope">
              {{
                scope.row.maxThreadSize === '' ||
                scope.row.maxThreadSize === undefined ||
                scope.row.maxThreadSize === null
                  ? '-'
                  : scope.row.maxThreadSize
              }}
            </template>
          </el-table-column>
          <el-table-column
            prop="useThreadSize"
            show-overflow-tooltip
            label="已分配任务数"
            min-width="130px"
            align="right"
          >
            <template slot-scope="scope">
              {{
                scope.row.useThreadSize === '' ||
                scope.row.useThreadSize === undefined ||
                scope.row.useThreadSize === null
                  ? '-'
                  : scope.row.useThreadSize
              }}
            </template>
          </el-table-column>
          <el-table-column
            prop="useState"
            show-overflow-tooltip
            label="启用状态"
            align="center"
            width="120px"
          >
            <template slot-scope="scope">
              <el-switch
                class="cluster-switch"
                v-model="scope.row.useState"
                active-color="#00c2de"
                disabled
                active-value="UP"
                inactive-value="DOWN"
                @click.native="changeState(scope.row)"
              ></el-switch>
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
          style="text-align: right; margin-top: 10px"
          :current-page="page.currentpage"
          :page-size="page.pagesize"
          :page-sizes="page.sizes"
          :total="page.total"
          layout="total, sizes, prev, pager, next, jumper"
        >
        </el-pagination>
      </div>
    </div>

    <div
      class="tab-container tab-config"
      v-if="activeName == 1"
      v-loading="configLoading"
    >
      <div style="text-align: right" class="mb-m">
        <el-button type="primary" size="small" @click="setTaskConfig"
          >保存</el-button
        >
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="configTableData"
        tooltip-effect="light"
        height="calc(100% - 42px)"
        style="width: 100%"
        @header-dragend="headerDragend"
      >
        <el-table-column
          prop="paramsName"
          show-overflow-tooltip
          label="参数"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="paramValue"
          show-overflow-tooltip
          label="值"
          width="300px"
        >
          <template slot-scope="scope">
            <el-switch
              v-if="scope.row.paramsKey == 'jvmSwitch'"
              v-model="scope.row.paramValue"
              active-color="#00c2de"
              :active-value="true"
              :inactive-value="false"
              @change="jvmChange"
            ></el-switch>
            <el-select
              v-if="scope.row.paramsKey == 'jvmRamMax'"
              v-model="scope.row.paramValue"
              :disabled="!configTableData[0].paramValue"
              size="small"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
            <el-input-number
              v-if="
                scope.row.paramsKey == 'byteSize' ||
                scope.row.paramsKey == 'recordSize'
              "
              v-model="scope.row.paramValue"
              :min="0"
              controls-position="right"
              size="small"
              style="width: 100%"
            ></el-input-number>
            <!-- 通道数 -->
            <el-input-number
              v-if="scope.row.paramsKey == 'channelSize'"
              v-model="scope.row.paramValue"
              :min="1"
              :max="32"
              controls-position="right"
              size="small"
              style="width: 100%"
            ></el-input-number>
            <!-- 通道缓冲大小(MB) -->
            <el-input-number
              v-if="scope.row.paramsKey == 'channelByteSize'"
              v-model="scope.row.paramValue"
              :min="0"
              :max="256"
              controls-position="right"
              size="small"
              style="width: 100%"
            ></el-input-number>
            <!-- 通道缓冲记录数 -->
            <el-input-number
              v-if="scope.row.paramsKey == 'channelRecordSize'"
              v-model="scope.row.paramValue"
              :min="0"
              :max="100000"
              controls-position="right"
              size="small"
              style="width: 100%"
            ></el-input-number>
          </template>
        </el-table-column>
        <el-table-column
          prop="paramsDes"
          show-overflow-tooltip
          label="描述"
          min-width="180px"
        ></el-table-column>
      </el-table>
    </div>

    <!-- 参数设置 -->
    <el-dialog
      title="参数设置"
      :visible.sync="paramsVisible"
      width="580px"
      @close="paramsCancle"
      :close-on-click-modal="false"
    >
      <div>
        <el-form ref="paramsForm" :model="paramsForm" label-width="150px">
          <el-form-item
            label="操作系统预留内存："
            prop="systemRamSize"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
          >
            <el-input-number
              v-model="paramsForm.systemRamSize"
              :controls="false"
              size="small"
              :min="0"
              style="width: 280px"
            ></el-input-number
            >&nbsp;GB
          </el-form-item>
          <el-form-item label="其他预留内存：" prop="otherRamSize">
            <el-input-number
              v-model="paramsForm.otherRamSize"
              :controls="false"
              size="small"
              :min="0"
              style="width: 280px"
            ></el-input-number
            >&nbsp;GB
          </el-form-item>
          <el-form-item
            label="CPU虚拟倍数："
            prop="cpuVirtualMultiple"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
          >
            <el-input-number
              v-model="paramsForm.cpuVirtualMultiple"
              :controls="false"
              size="small"
              :min="0"
              style="width: 280px"
            ></el-input-number>
          </el-form-item>
          <el-form-item label="所属局域网：" prop="netWorkType">
            <el-input
              v-model.trim="paramsForm.netWorkType"
              placeholder="例：公安网、技侦网等"
              size="small"
              style="width: 280px"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="paramsCancle">取 消</el-button>
        <el-button type="primary" @click="paramsConfirm">确 定</el-button>
      </span>
    </el-dialog>

    <!-- 详情 -->
    <el-dialog
      title="资源监控"
      :visible.sync="resourceVisible"
      width="680px"
      :close-on-click-modal="false"
    >
      <div style="text-align: center">
        <el-radio-group v-model="radio" size="mini">
          <el-radio-button label="1">实时</el-radio-button>
          <el-radio-button label="2">当天</el-radio-button>
          <el-radio-button label="3">一周内</el-radio-button>
        </el-radio-group>
        <commonChart
          id="line-chart"
          height="320"
          :option="lineOptionData"
        ></commonChart>
      </div>
    </el-dialog>

    <!-- 运行设置 -->
    <el-dialog
      title="运行设置"
      :visible.sync="runSetVisible"
      width="580px"
      height="400px"
      @close="runSetCancle"
      :close-on-click-modal="false"
    >
      <div>
        <el-form ref="runSetForm" :model="runSetForm" label-width="180px">
          <el-form-item label="运行模式：" prop="runMode">
            <el-radio-group v-model="runSetForm.runMode" size="mini">
              <el-radio-button label="集群">集群模式</el-radio-button>
              <el-radio-button label="单机">单机模式</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="runSetCancle">取 消</el-button>
        <el-button type="primary" @click="runSetConfirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  queryNodeInfoPage,
  nodeStart,
  nodeStop,
  nodeDelete,
  setNodeInfo,
  getTaskConfig,
  setTaskConfig,
  setRunSet,
} from '@/api/dataAccess/dataAccess'

import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import commonChart from '@/components/commonChart/index.vue'
import echarts from 'echarts'
export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    commonChart,
    ElIconQuestion,
  },
  name: 'clusterMonitor',
  data() {
    return {
      runSetVisible: false,
      runSetForm: {
        runMode: undefined,
      },
      loading: false,
      configLoading: false,
      activeName: '0',
      searchVal: '',
      nodeTableData: [],
      multipleSelection: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      configTableData: [
        {
          paramsName: '启用Jvm控制',
          paramsDes: 'JVM最小/最大内存是否启用的控制',
          paramsKey: 'jvmSwitch',
          paramValue: false,
        },
        {
          paramsName: 'JVM最大内存(GB)',
          paramsDes:
            '限制jvm最大内存，可防止个别任务过多占用资源，无启动时不指定JVM参数',
          paramsKey: 'jvmRamMax',
          paramValue: '',
        },
        {
          paramsName: '通道数',
          paramsDes: '默认: 1,对可切片任务，增大可提高性能',
          paramsKey: 'channelSize',
          paramValue: '',
        },
        {
          paramsName: '通道缓冲大小(MB)',
          paramsDes: '默认: 64,控制任务使用内存',
          paramsKey: 'channelByteSize',
          paramValue: '',
        },
        {
          paramsName: '通道缓冲记录数',
          paramsDes: '默认: 500,控制任务使用内存',
          paramsKey: 'channelRecordSize',
          paramValue: '',
        },
        {
          paramsName: '节点字节流限速(MB/S)',
          paramsDes: '默认: 0 表示不限制，对每个任务限制接入性能',
          paramsKey: 'byteSize',
          paramValue: '',
        },
        {
          paramsName: '节点记录数限速(条/S)',
          paramsDes: '默认: 0 表示不限制，对每个任务限制接入性能',
          paramsKey: 'recordSize',
          paramValue: '',
        },
      ],
      options: [
        {
          label: '1G',
          value: 1,
        },
        {
          label: '2G',
          value: 2,
        },
        {
          label: '4G',
          value: 4,
        },
        {
          label: '8G',
          value: 8,
        },
        {
          label: '16G',
          value: 16,
        },
        {
          label: '32G',
          value: 32,
        },
      ],

      checked1: true,
      checked2: true,
      checked3: true,
      checked4: true,
      checked5: true,
      value1: undefined,
      value2: undefined,
      value3: undefined,
      value4: undefined,
      value5: undefined,
      resourceVisible: false,
      radio: '1',
      lineOptionData: {},
      paramsVisible: false,
      paramsForm: {
        systemRamSize: undefined,
        otherRamSize: undefined,
        cpuVirtualMultiple: undefined,
        netWorkType: '',
      },

      memoryData: [
        {
          data1: '4GB~8GB',
          data2: '1GB',
          data3: '1GB',
        },
        {
          data1: '8GB~16GB',
          data2: '2GB',
          data3: '1GB',
        },
        {
          data1: '16GB~24GB',
          data2: '2GB',
          data3: '2GB',
        },
        {
          data1: '24GB~48GB',
          data2: '4GB',
          data3: '4GB',
        },
        {
          data1: '48GB~64GB',
          data2: '6GB',
          data3: '8GB',
        },
        {
          data1: '64GB~72GB',
          data2: '8GB',
          data3: '8GB',
        },
        {
          data1: '72GB~96GB',
          data2: '8GB',
          data3: '8GB',
        },
        {
          data1: '96GB~128GB',
          data2: '12GB',
          data3: '16GB',
        },
        {
          data1: '128GB~255GB',
          data2: '24GB',
          data3: '24GB',
        },
        {
          data1: '255GB~512GB',
          data2: '32GB',
          data3: '32GB',
        },
        {
          data1: '512GB',
          data2: '64GB',
          data3: '64GB',
        },
      ],
    }
  },
  created() {
    this.getTableData()
    this.getTaskConfig()
  },
  methods: {
    headerDragend() {
      if (this.$refs.multipleTable && this.$refs.multipleTable.doLayout) {
        this.$nextTick(() => {
          this.$refs.multipleTable.doLayout()
        })
      }
    },

    runModeSet() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.runSetVisible = true
    },
    runSetCancle() {
      this.runSetForm = {
        runMode: undefined,
      }
      this.$nextTick(() => {
        this.$refs.runSetForm.clearValidate()
      })
      this.runSetVisible = false
    },
    runSetConfirm() {
      if (this.runSetForm.runMode === undefined) {
        return
      }

      let params = Object.assign({}, this.runSetForm, {
        ids: this.multipleSelection.map((item) => item.id),
      })
      return new Promise((resolve, reject) => {
        setRunSet(params)
          .then((response) => {
            if (response.status === 1) {
              this.$message.success('设置成功')
              this.getTableData()
              this.runSetCancle()
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    searchHandle(val) {
      this.searchVal = val
      this.getTableData()
    },
    clearSearchHandle() {
      this.searchVal = ''
      this.$nextTick(() => {
        this.$refs.simpleSearch && this.$refs.simpleSearch.clearInputVal()
      })
    },
    getTableData() {
      this.loading = true
      let params = {
        instanceId: this.searchVal,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
      }
      return new Promise((resolve, reject) => {
        queryNodeInfoPage(params)
          .then((response) => {
            this.loading = false
            this.nodeTableData = response.data.list || []
            this.page.total = response.data.total

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 过滤
    filterChange(filters) {},
    filterMethod(value, row) {
      return true
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },

    // 配置tab
    getTaskConfig() {
      this.configLoading = true
      return new Promise((resolve, reject) => {
        getTaskConfig()
          .then((response) => {
            this.configLoading = false
            let data = response.data || {}
            this.configTableData.forEach((item) => {
              this.$set(item, 'paramValue', data[item.paramsKey])
            })
            resolve(response)
          })
          .catch((error) => {
            this.configLoading = false
            reject(error)
          })
      })
    },
    setTaskConfig() {
      this.configLoading = true
      let params = {}
      this.configTableData.forEach((item) => {
        this.$set(params, item.paramsKey, item.paramValue)
      })
      return new Promise((resolve, reject) => {
        setTaskConfig(params)
          .then((response) => {
            this.configLoading = false
            this.$message.success('配置保存成功')

            resolve(response)
          })
          .catch((error) => {
            this.configLoading = false
            reject(error)
          })
      })
    },
    jvmChange(val) {
      this.configTableData.forEach((item) => {
        if (item.paramsKey == 'jvmRamMax') {
          this.$set(item, 'paramValue', val ? 2 : '')
        }
      })
    },

    handleStart() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否启用当前选中的任务?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let ids = this.multipleSelection.map((item) => item.id)
          this.nodeStart(ids)
        })
        .catch(() => {})
    },
    nodeStart(ids) {
      this.loading = true
      return new Promise((resolve, reject) => {
        nodeStart(ids)
          .then(() => {
            this.loading = false
            this.$message.success('启用节点成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    nodeStop(ids) {
      this.loading = true
      return new Promise((resolve, reject) => {
        nodeStop(ids)
          .then(() => {
            this.loading = false
            this.$message.success('停止启用节点成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    changeState(row) {
      //if(row.useState == 'UP' && row.useThreadSize > 0) {
      //this.$message.warning("已分配任务数大于0, 不可操作");
      //return;
      //}
      const h = this.$createElement
      const html = h('p', null, [
        h('span', null, '确认 '),
        h(
          'span',
          { style: 'color: #FF5959' },
          `${row.useState == 'UP' ? '关闭' : '开启'}`
        ),
        h('span', null, ' 该节点吗？'),
      ])
      this.$confirm(html, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let ids = [row.id]
          if (row.useState == 'UP') {
            this.nodeStop(ids)
          } else {
            this.nodeStart(ids)
          }
        })
        .catch(() => {})
    },

    handleDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的任务?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.nodeDelete()
        })
        .catch(() => {})
    },
    nodeDelete() {
      if (this.multipleSelection.some((item) => item.useState == 'UP')) {
        this.$message.warning('启用中的节点不可删除！')
        return
      }
      if (this.multipleSelection.some((item) => item.runState == 'UP')) {
        this.$message.warning('运行状态良好的节点不可删除！')
        return
      }
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.id)
      return new Promise((resolve, reject) => {
        nodeDelete(ids)
          .then(() => {
            this.loading = false
            this.$message.success('删除成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    handleSet() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.paramsVisible = true
    },
    paramsConfirm() {
      let flag = true
      this.$refs.paramsForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return false

      let params = Object.assign({}, this.paramsForm, {
        ids: this.multipleSelection.map((item) => item.id),
      })
      return new Promise((resolve, reject) => {
        setNodeInfo(params)
          .then(() => {
            this.$message.success('参数设置成功')
            this.getTableData()
            this.paramsCancle()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    paramsCancle() {
      this.paramsForm = {
        systemRamSize: undefined,
        otherRamSize: undefined,
        cpuVirtualMultiple: undefined,
        netWorkType: '',
      }
      this.$nextTick(() => {
        this.$refs.paramsForm.clearValidate()
      })
      this.paramsVisible = false
    },

    handleResource() {
      this.resourceVisible = true
      this.getLineData()
    },
    // 数据量趋势(折线图)
    getLineData() {
      let params = {
        dateDate: ['4/1', '4/2', '4/3', '4/4', '4/5'],
        average: ['5169', 7628, 2984, 9153, 2846],
        maxCount: [5615, 9648, 7683, 5364, 5974],
        minCount: [4123, 4006, 10511, 6228, 7963],
      }
      this.lineOptionData = {
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          data: ['平均', '最大值', '最小值'],
          top: '20',
        },
        grid: {
          left: '3%',
          right: '5%',
          bottom: '10%',
          top: '20%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: params.dateDate,
          boundaryGap: false,
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
        },
        yAxis: {
          type: 'value',
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
        },
        series: [
          {
            name: '平均',
            type: 'line',
            data: params.average,
            label: {
              show: true,
              position: 'top',
            },
            smooth: true,
            symbolSize: 8,
            itemStyle: {
              normal: {
                color: '#3578fb',
                lineStyle: {
                  width: 3,
                  shadowColor: 'rgba(64, 112, 252, .2)',
                  shadowBlur: 4,
                  shadowOffsetY: 10,
                  color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    {
                      // 右/下/左/上
                      offset: 0,
                      color: '#3578fb',
                    },
                    {
                      offset: 1,
                      color: '#3ecee5',
                    },
                  ]),
                },
              },
            },
          },
          {
            name: '最大值',
            type: 'line',
            data: params.maxCount,
            smooth: true,
            showSymbol: false,
            itemStyle: {
              normal: {
                color: '#ff6001',
                lineStyle: {
                  width: 3,
                  shadowColor: 'rgba(255, 111, 5, .2)',
                  shadowBlur: 4,
                  shadowOffsetY: 10,
                  color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    {
                      offset: 0,
                      color: '#ff6001',
                    },
                    {
                      offset: 1,
                      color: '#ffd11d',
                    },
                  ]),
                },
              },
            },
          },
          {
            name: '最小值',
            type: 'line',
            data: params.minCount,
            smooth: true,
            showSymbol: false,
            itemStyle: {
              normal: {
                color: '#525766',
                lineStyle: {
                  width: 3,
                  shadowColor: 'rgba(93, 98, 113, .2)',
                  shadowBlur: 4,
                  shadowOffsetY: 10,
                  color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    {
                      offset: 0,
                      color: '#525766',
                    },
                    {
                      offset: 1,
                      color: '#c0c2c7',
                    },
                  ]),
                },
              },
            },
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
</style>

<style lang="scss" scoped>
.cluster-monitor {
  width: 100%;
  height: 100%;
  color: #606266;
  padding: 15px 20px;
  background-color: #ebeef7;
  .tab-container {
    width: 100%;
    padding-top: 20px;
    height: calc(100% - 32px);
  }
  .tab-config {
    height: calc(100% - 52px);
    margin-top: 20px;
    padding: 10px 25px 25px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .card-bar {
    display: flex;
    padding: 32px 0 20px 0;
    .card-item {
      display: flex;
      flex-grow: 1;
      height: 100px;
      padding-top: 16px;
      background-color: #ffffff;
      box-shadow: inset 0px 2px 0px 0px #ffffff;
      border-radius: 10px;
      margin-right: 6px;
      div {
        color: #818590;
      }
      span {
        font-size: 14px;
        line-height: 22px;
      }
      p {
        font-size: 28px;
      }
      &:hover {
        cursor: pointer;
        background-image: linear-gradient(0deg, #00c2de 0%, #0083de 100%);
        background: url(~@/assets/image/dataset-bg.png) center no-repeat;
        background-size: 100% 100%;
        box-shadow: none;
        & > div {
          color: #ffffff !important;
        }
      }
    }
  }
  .cluster-node {
    width: 100%;
    height: 100%;
    padding: 15px 20px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 1px solid #ffffff;
    margin-right: 10px;
  }
  .dot1 {
    background-color: #00de7d;
    box-shadow: 0px 0px 8px 3px rgba(0, 222, 125, 0.4);
  }
  .dot2 {
    background-color: #ff5959;
    box-shadow: 0px 0px 8px 3px rgba(255, 89, 89, 0.4);
  }
  .checkbox-line {
    margin: 0 0 15px 120px;
  }
  :deep(.el-tabs__nav-wrap::after){
    background-color: #e0e0e9;
  }
  :deep(.cluster-switch.el-switch.is-disabled){
    margin-left: 10px;
    opacity: 1;
    .el-switch__core {
      cursor: pointer;
    }
  }
  :deep(.el-input-number.is-controls-right .el-input__inner){
    text-align: left;
  }
}
</style>
