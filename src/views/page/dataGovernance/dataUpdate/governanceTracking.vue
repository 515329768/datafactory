<template>
  <div class="governance-tracking">
    <div class="governance-tracking-content">
      <div class="search-bar">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入关键词"
          @search="searchHandle"
          :disabled="disabledQuery"
        ></simple-search>
        <div>
          <el-button
            plain
            size="small"
            @click="handleAdd"
            :disabled="disabledAdd"
            >新增</el-button
          >
          <el-button
            plain
            size="small"
            @click="beforeDelete"
            :disabled="disabledDel"
            >删除</el-button
          >
          <el-dropdown @command="handleExport">
            <el-button
              plain
              size="small"
              style="margin-left: 10px"
              :disabled="disabledQuery"
            >
              导出<el-icon class="el-icon--right"
                ><el-icon-arrow-down
              /></el-icon>
            </el-button>
            <template #dropdown><el-dropdown-menu>
              <el-dropdown-item command="1">导出excel</el-dropdown-item>
              <el-dropdown-item command="2">导出csv</el-dropdown-item>
              <el-dropdown-item command="3">导出word</el-dropdown-item>
            </el-dropdown-menu></template>
          </el-dropdown>
        </div>
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        v-loading="loading"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <el-table-column fixed type="selection" width="40"></el-table-column>
        <el-table-column
          prop="link"
          show-overflow-tooltip
          label="治理模块"
          column-key="link"
          :filters="linkFilterList"
          width="120px"
        ></el-table-column>
        <el-table-column
          prop="dataName"
          show-overflow-tooltip
          label="数据名称"
          min-width="110px"
        ></el-table-column>
        <el-table-column
          prop="message"
          show-overflow-tooltip
          label="内容"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="updateTime"
          sortable
          show-overflow-tooltip
          label="最新时间"
          width="160px"
        ></el-table-column>
        <el-table-column
          prop="sponsor"
          show-overflow-tooltip
          label="发起人员"
          column-key="sponsor"
          :filters="sponsorFilterList"
          width="120px"
        ></el-table-column>
        <el-table-column
          prop="manager"
          show-overflow-tooltip
          label="治理人员"
          column-key="manager"
          :filters="managerFilterList"
          width="120px"
        ></el-table-column>
        <el-table-column
          prop="status"
          show-overflow-tooltip
          label="治理状态"
          width="120px"
        ></el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <i
              :class="[
                'el-icon-view',
                { 'icon-op': !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              title="查看"
              @click="handleView(scope.row)"
            />
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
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

    <el-dialog
      title="数据治理进程"
      v-model="trackingVisible"
      width="800px"
      @close="closeTrack"
      :close-on-click-modal="false"
    >
      <div :style="{ height: scrollerHeight + 'px', overflowY: 'auto' }">
        <el-form
          :model="configData"
          ref="trackingForm"
          size="small"
          label-width="100px"
          style="padding-right: 15px"
        >
          <el-row>
            <el-col :span="3" style="text-align: right">
              <img src="@/assets/image/dataquality/photo.png" alt="" />
            </el-col>
            <el-col :span="21">
              <el-col :span="12">
                <el-form-item
                  label="治理模块："
                  prop="link"
                  :rules="[
                    {
                      required: !configData.id,
                      message: '请选择',
                      trigger: 'change',
                    },
                  ]"
                >
                  <span v-if="configData.id != ''">{{ configData.link }}</span>
                  <el-select v-else v-model="configData.link" placeholder="">
                    <el-option
                      v-for="item in linkSelect"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="数据名称："
                  prop="dataName"
                  :rules="[
                    {
                      required: !configData.id,
                      message: '请输入',
                      trigger: 'change',
                    },
                  ]"
                >
                  <span v-if="configData.id != ''">{{
                    configData.dataName
                  }}</span>
                  <el-input v-else v-model="configData.dataName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="数据表名：">
                  <span v-if="configData.id != ''">{{
                    configData.tableName
                  }}</span>
                  <el-input
                    v-else
                    v-model="configData.tableName"
                    style="width: 215px"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="数据协议：">
                  <span v-if="configData.id != ''">{{
                    configData.tableId
                  }}</span>
                  <el-input v-else v-model="configData.tableId"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="治理人员："
                  prop="manager"
                  :rules="[
                    {
                      required: !configData.id,
                      message: '请输入',
                      trigger: 'change',
                    },
                  ]"
                >
                  <!--                          治理人员改为手动输入-->
                  <span v-if="configData.id != ''">{{
                    configData.manager
                  }}</span>
                  <el-input v-else v-model="configData.manager"></el-input>
                </el-form-item>
                <!--                          <el-form-item label="治理人员：" prop="manager" :rules="[{ required: !configData.id, message: '请选择', trigger: 'change' }]">-->
                <!--                            <span v-if="configData.id != ''">{{configData.manager}}</span>-->
                <!--                            <el-select v-else v-model="configData.manager" filterable placeholder="">-->
                <!--                                <el-option -->
                <!--                                  v-for="item in managerSelect" -->
                <!--                                  :key="item.label" -->
                <!--                                  :label="item.value"-->
                <!--                                  :value="item.value"-->
                <!--                                ></el-option>-->
                <!--                            </el-select>-->
                <!--                          </el-form-item>-->
              </el-col>
              <el-col :span="12">
                <el-form-item label="治理状态：">{{
                  configData.status
                }}</el-form-item>
              </el-col>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item
              label="内容："
              label-width="80px"
              prop="message"
              :rules="[
                {
                  required: !configData.id,
                  message: '请输入',
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                type="textarea"
                v-model="configData.message"
                :autosize="{ minRows: 4 }"
              ></el-input>
            </el-form-item>
          </el-row>
        </el-form>
        <div class="step-content">
          <p>治理进度</p>
          <el-steps :active="activeStep" align-center>
            <el-step title="创建任务">
              <template #description>
                <div>{{ configData.sponsor }}</div>
                <div>{{ configData.sponsorTime }}</div>
              </template>
            </el-step>
            <el-step title="数据治理">
              <template #description v-if="activeStep >= 2">
                <div>{{ configData.manager }}</div>
                <div v-if="activeStep > 2">{{ configData.managerTime }}</div>
                <el-button v-else type="text" @click="handleReview"
                  >操作</el-button
                >
              </template>
            </el-step>
            <el-step title="治理审核">
              <template #description v-if="activeStep >= 3">
                <div>{{ configData.sponsor }}</div>
                <div v-if="activeStep > 3">{{ configData.reviewerTime }}</div>
                <el-button v-else type="text" @click="handleReview"
                  >操作</el-button
                >
              </template>
            </el-step>
            <el-step title="治理完成"></el-step>
          </el-steps>
        </div>
        <el-form
          v-for="(item, index) in conclusionList"
          :key="index"
          label-width="100px"
        >
          <el-form-item label="时间：" style="margin-bottom: 0 !important">{{
            item.operationTime
          }}</el-form-item>
          <el-form-item
            :label="`${
              item.operationType && item.operationType.substr(0, 2)
            }结论：`"
          >
            <el-input
              type="textarea"
              v-model="item.conclusion"
              readonly
              autosize
              style="width: 630px"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeTrack">取 消</el-button>
        <el-button type="primary" @click="trackConfirm">保 存</el-button>
      </span></template>
    </el-dialog>

    <el-dialog
      title="审核"
      width="500px"
      v-model="reviewVisible"
      @close="reviewClose"
      :close-on-click-modal="false"
    >
      <el-form
        :model="reviewObj"
        ref="reviewForm"
        size="small"
        label-width="80px"
        style="padding-right: 15px"
      >
        <el-form-item label="人员：">{{ getUserName() }}</el-form-item>
        <el-form-item
          label="结论："
          prop="conclusion"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-input
            type="textarea"
            v-model="reviewObj.conclusion"
            :autosize="{ minRows: 9 }"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer><span class="dialog-footer">
        <el-button @click="reviewClose">取 消</el-button>
        <el-button type="primary" @click="updateConclusion('不通过')"
          >不 通 过</el-button
        >
        <el-button type="primary" @click="updateConclusion('通过')"
          >通 过</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { ArrowDown as ElIconArrowDown } from '@element-plus/icons'
import isEqual from 'lodash/isEqual'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import { timeStampToTime } from '@/utils/index'
import {
  getDGFData,
  alarmcenterGetSelectList,
  deleteDFGData,
  saveDGFData,
  updateConclusion,
  exportDFGData,
} from '@/api/dataUpdate/dataUpdate'
import { setTimeout } from 'timers'
export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconArrowDown,
  },
  name: 'knowledgeBase',
  data() {
    return {
      loading: false,
      currentInputVal: '',
      tableData: [],
      linkFilter: [],
      sponsorFilter: [],
      managerFilter: [],
      linkFilterList: [],
      managerFilterList: [],
      sponsorFilterList: [],
      uploadAction: BaseUrl.knowledgeImportFile,
      multipleSelection: [], // 选中的数据
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      trackingVisible: false,
      configData: {
        id: '',
        link: '',
        dataName: '',
        tableName: '',
        tableId: '',
        message: '',
        status: '',
        manager: '', // 治理人员
        managerTime: '', // 治理时间
        sponsor: '', // 发起人员
        sponsorTime: '', // 发起时间
        reviewerTime: '', // 审核时间
      },
      linkSelect: [],
      managerSelect: [],
      activeStep: 1,
      reviewVisible: false,
      reviewObj: {
        conclusion: '',
      },
      conclusionList: '',

      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 300
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据治理跟踪'] || []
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
  created() {
    this.alarmcenterGetSelectList()
    this.getDGFData()
    this.jumpPage()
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
      this.clearSearchHandle()
      this.alarmcenterGetSelectList()
      this.getDGFData()
      this.jumpPage()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getImageUrl,
    jumpPage() {
      // 从告警中心跳转进来直接新增
      if (this.$route.query.jumpUrl == 'alarmCenter') {
        let row = this.$route.query.row
        Object.assign(this.configData, {
          link: row.alarmmodule,
          dataName: row.tableNameCh,
          tableName: row.tableNameEn,
          tableId: row.tableId,
          message: row.alarmcontent,
          status: '跟踪中',
          sponsor: this.getUserName(),
          sponsorTime: timeStampToTime(new Date()),
        })
        this.activeStep = 1
        this.trackingVisible = true
      }
    },
    searchHandle(val) {
      if (this.disabledQuery) {
        return
      }
      this.currentInputVal = val
      this.page.currentpage = 1
      this.getDGFData()
    },
    clearSearchHandle() {
      this.currentInputVal = ''
      this.$refs.simpleSearch.clearInputVal()
    },
    getDGFData() {
      let params = {
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchName: this.currentInputVal,
        linkFilter: this.linkFilter.join(','),
        sponsorFilter: this.sponsorFilter.join(','),
        managerFilter: this.managerFilter.join(','),
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getDGFData(params)
          .then((response) => {
            if (response.status === 1 && response.data) {
              this.tableData = [...response.data.rows]
              this.linkFilterList = [...response.data.linkFilterList]
              this.managerFilterList = [...response.data.managerFilterList]
              this.sponsorFilterList = [...response.data.sponsorFilterList]
              this.page.total = response.data.total
            } else {
              this.$message.error(response.message)
            }
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'link') {
        this.linkFilter = filters.link
      } else if (row === 'sponsor') {
        this.sponsorFilter = filters.sponsor
      } else if (row == 'manager') {
        this.managerFilter = filters.manager
      }
      this.page.currentpage = 1
      this.getDGFData()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getDGFData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getDGFData()
    },

    // 新增
    handleAdd() {
      Object.assign(this.configData, {
        status: '跟踪中',
        sponsor: this.getUserName(),
        sponsorTime: timeStampToTime(new Date()),
      })
      this.activeStep = 1
      this.trackingVisible = true
    },
    // 编辑
    handleView(row) {
      if (this.disabledEdit) {
        return
      }
      Object.assign(this.configData, row)
      let conclusion = JSON.parse(row.conclusion)
      this.conclusionList = (conclusion && conclusion.data) || []
      if (row.id == '') {
        this.activeStep = 1
      } else {
        this.activeStep =
          row.status === '跟踪中' ? 2 : row.status === '审核中' ? 3 : 4
      }
      this.trackingVisible = true
    },

    trackConfirm() {
      if (!this.configData.id) {
        this.$refs.trackingForm.validate((valid) => {
          if (valid) {
            this.saveDGFData()
          } else {
            console.log('error submit!!')
            return false
          }
        })
      } else {
        this.saveDGFData()
      }
    },
    saveDGFData() {
      this.loading = true
      let params = this.configData
      return new Promise((resolve, reject) => {
        saveDGFData(params)
          .then((response) => {
            this.loading = false
            if (response.status === 1) {
              this.closeTrack()
              this.$message.success(response.message)
              this.getDGFData()
            } else {
              this.$message.error(response.message)
            }
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    closeTrack() {
      this.conclusionList = []
      this.configData = {
        id: '',
        link: '',
        dataName: '',
        tableName: '',
        tableId: '',
        message: '',
        status: '',
        manager: '',
        managerTime: '',
        sponsor: '',
        sponsorTime: '',
        reviewerTime: '',
      }
      this.$refs.trackingForm.resetFields()
      this.trackingVisible = false
    },

    // 治理、审核
    handleReview() {
      this.reviewVisible = true
    },
    updateConclusion(pass) {
      this.$refs.reviewForm.validate((valid) => {
        if (valid) {
          let status = ''
          if (this.activeStep == 2) {
            status = pass == '通过' ? '审核中' : '跟踪中'
          } else if (this.activeStep == 3) {
            status = pass == '通过' ? '治理完成' : '跟踪中'
          } else {
            status = pass == '通过' ? '治理完成' : '审核中'
          }
          let params = {
            id: this.configData.id,
            title: this.activeStep == 2 ? '治理操作' : '审核操作',
            pass: pass,
            conclusion: this.reviewObj.conclusion,
            status: status,
          }
          this.loading = true
          return new Promise((resolve, reject) => {
            updateConclusion(params)
              .then((response) => {
                if (response.status === 1 && response.data) {
                  this.conclusionList = response.data.data
                  this.reviewClose()
                  this.getDGFData()
                  if (pass == '通过') {
                    this.activeStep++
                  }
                  if (pass == '不通过' && status == '跟踪中') {
                    this.activeStep = 2
                  }
                } else {
                  this.$message.error(response.message)
                }
                this.loading = false
                resolve(response)
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    reviewClose() {
      this.reviewObj.conclusion = ''
      this.$refs.reviewForm.resetFields()
      this.reviewVisible = false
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

    // 治理模块下拉数据
    alarmcenterGetSelectList() {
      return new Promise((resolve, reject) => {
        alarmcenterGetSelectList()
          .then((response) => {
            if (response.status === 1) {
              this.linkSelect = [...response.data.linkSelect]
              this.managerSelect = [...response.data.managerSelect]
            } else {
              this.$message.error(response.message)
            }
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.handleDeleteAll()
        })
        .catch(() => {})
    },
    // 删除
    handleDeleteAll() {
      this.loading = true
      let params = {
        ids: this.multipleSelection.map((item) => item.id).join(','),
      }
      return new Promise((resolve, reject) => {
        deleteDFGData(params)
          .then((response) => {
            this.loading = false
            if (response.status === 1) {
              this.$message.success('删除成功')
              this.getDGFData()
            } else {
              this.$message.error(response.message)
            }
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 导出
    handleExport(val) {
      let params = {
        ids: this.multipleSelection.map((item) => item.id).join(','),
        type: val,
      }
      return new Promise((resolve, reject) => {
        exportDFGData(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let type = val == 1 ? 'xlsx' : val == 2 ? 'csv' : 'docx'
            let fileName = `数据治理跟踪.${type}`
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
            this.loading = false
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';
</style>

<style lang="scss" scoped>
.governance-tracking {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .governance-tracking-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .search-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  .icon-op {
    cursor: pointer;
    &:hover {
      color: #00c2de;
    }
    & + .icon-op {
      margin-left: 10px;
    }
  }
  .step-content {
    p {
      height: 46px;
      line-height: 26px;
      margin: 0;
      padding: 10px 10px 10px 20px;
      color: #141736;
      font-weight: bold;
    }
    :deep(.el-step__description.is-finish){
      padding-top: 10px;
      color: #818590;
      div + div {
        margin-top: 5px;
      }
    }
  }
}
</style>
