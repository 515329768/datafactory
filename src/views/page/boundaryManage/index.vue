<template>
  <div class="boundary-manage">
    <div class="boundary-manage-container">
      <div class="hand-box mb-m">
        <simple-search
          @suggestions="boundaryNameSuggestions"
          placehodlerContent="请输入边界名称关键字"
          @search="searchHandle"
          @handleEnterKey="searchHandle"
        ></simple-search>
        <div>
          <simple-button
            buttonValue="新增"
            buttonType="defaultBut"
            @handleClick="addBoundaryManage"
          />
          <simple-button
            buttonValue="导入"
            buttonType="importBut"
            :uploadUrl="uploadAction"
            @fileUploadSuccess="fileUploadSuccess"
            style="margin: 0 10px"
          ></simple-button>
          <simple-button
            buttonValue="导出"
            buttonType="defaultBut"
            @handleClick="exportHandle"
          ></simple-button>
          <simple-button
            buttonValue="模板下载"
            buttonType="defaultBut"
            @handleClick="exportTemplateFile"
          ></simple-button>
        </div>
      </div>
      <baseTable
        :frontPagination="true"
        :columns="columns"
        :data="boundaryManageList"
        :pager="pager"
        :loading="loading"
        height="100%"
        :showSelection="true"
        @sortChangeTable="sortChangeTable"
        @textClickHandle="textClickHandle"
        style="height: calc(100% - 84px)"
      >
        <el-table-column slot="special_oper" align="center" label="操作">
          <template slot-scope="scope">
            <span
              class="el-icon-edit my-icon"
              title="编辑"
              @click="editBoundaryManage(scope.row)"
            ></span>
            <span
              class="el-icon-delete my-icon"
              title="删除"
              @click="deleteBoundaryManage(scope.row)"
            ></span>
          </template>
        </el-table-column>
      </baseTable>
      <div class="my-dialog">
        <el-dialog
          title="传输信息展示"
          :visible.sync="channelDataDialogVisible"
          :close-on-click-modal="false"
          width="800px"
          @close="closeChannelDataDialog"
        >
          <div
            :style="{
              maxHeight: scrollerHeight,
              overflowY: 'auto',
              padding: '0px 15px 0 15px',
            }"
            ref="dialogDiv"
          >
            <baseTable
              :frontPagination="true"
              :columns="channelDataColumns"
              :data="channelDataList"
              :pager="channelDataPager"
              :loading="channelDataLoading"
              :height="scrollerHeight - 50"
              :showSelection="true"
            ></baseTable>
          </div>
        </el-dialog>
      </div>
      <!-- 新增页面的编写 -->
      <div class="my-dialog">
        <el-dialog
          :title="dialogTitle"
          :visible.sync="boundaryManageDialogVisible"
          :close-on-click-modal="false"
          width="800px"
          @close="closeBoundarytDialog('boundaryManageForm')"
        >
          <!-- <div :style="{maxHeight: scrollerHeight,overflowY: 'auto',padding: '0px 15px 0 15px'}"> -->
          <el-form
            :model="boundaryManageForm"
            :rules="boundaryManageRules"
            ref="boundaryManageForm"
            size="small"
            class="dialog-form"
            label-width="140px"
          >
            <div class="dialog-title">基本信息</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item
                    label="网络边界名称："
                    prop="networkBoundaryName"
                  >
                    <el-input
                      style="width: 220px"
                      placeholder="请输入网络边界名称"
                      v-model="boundaryManageForm.networkBoundaryName"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="通道名称：" prop="channelName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入通道名称"
                      v-model="boundaryManageForm.channelName"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="管理单位名称：" prop="manageUnit">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入管理单位名称"
                      v-model="boundaryManageForm.manageUnit"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="维护人员：" prop="maintainer">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入维护人员信息"
                      v-model="boundaryManageForm.maintainer"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item
                    label="维护人员电话："
                    prop="maintainerPhoneNumber"
                  >
                    <el-input
                      style="width: 220px"
                      placeholder="请输入维护人员电话"
                      v-model="boundaryManageForm.maintainerPhoneNumber"
                      onkeyup="value=value.replace(/[^\d]/g, '')"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="备注：" prop="memo">
                    <el-input
                      type="textarea"
                      v-model="boundaryManageForm.memo"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">前置机信息</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="IP地址：" prop="frontendIp">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入IP地址"
                      v-model="boundaryManageForm.frontendIp"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="端口号：" prop="frontendPort">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入端口号"
                      v-model.number="boundaryManageForm.frontendPort"
                      onkeyup="value=value.replace(/[^\d]/g, '')"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="登陆账号：" prop="frontendName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入登陆账号"
                      v-model="boundaryManageForm.frontendName"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="登陆密码：" prop="frontendPassWord">
                    <el-input
                      type="password"
                      style="width: 220px"
                      placeholder="请输入登陆密码"
                      v-model="boundaryManageForm.frontendPassWord"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">后置机信息</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="IP地址：" prop="backendIp">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入IP地址"
                      v-model="boundaryManageForm.backendIp"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="端口号：" prop="backendPort">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入端口号"
                      v-model.number="boundaryManageForm.backendPort"
                      onkeyup="value=value.replace(/[^\d]/g, '')"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="登陆账号：" prop="backendName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入登陆账号"
                      v-model="boundaryManageForm.backendName"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="登陆密码：" prop="backendPassWord">
                    <el-input
                      type="password"
                      style="width: 220px"
                      placeholder="请输入登陆密码"
                      v-model="boundaryManageForm.backendPassWord"
                      clearable
                    >
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="closeBoundarytDialog('boundaryManageForm')"
              >取 消</el-button
            >
            <el-button
              class="footer-btn-submit"
              type="primary"
              @click="submit('boundaryManageForm')"
              >保 存</el-button
            >
          </div>
          <!-- </div> -->
        </el-dialog>
      </div>
    </div>
  </div>
</template>

<script>
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import BaseUrl from '@/utils/baseUrl'
import {
  exportBoundaryManage,
  getSearchNameSuggest,
  saveOrUpdateBoundaryData,
  getBoundaryDataList,
  getChannelDataList,
  deleteBoundaryById,
  exportTemplateFile,
  exportBoundarySystemError,
} from '@/api/boundaryManage'
import { validateMobilePhone } from '../../../utils/validate'

export default {
  name: 'boundaryManage',
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    baseTable: baseTable,
  },
  data() {
    let validatePort = (rule, value, callback) => {
      if (parseInt(value, 10) > 65535 || parseInt(value, 10) < 0) {
        callback(new Error('输入范围是0~65535'))
      } else {
        callback()
      }
    }
    let validatePhone = (rule, value, callback) => {
      if (value === '' || value === undefined || value === null) {
        callback()
      }
      if (!validateMobilePhone(value)) {
        callback(new Error('请输入正确的手机号码'))
      } else {
        callback()
      }
    }
    let validateIp = (rule, value, callback) => {
      if (value == '' || value == undefined || value == null) {
        callback()
      } else {
        const reg =
          /^(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])$/
        if (!reg.test(value) && value != '') {
          callback(new Error('请输入正确的IP地址'))
        } else {
          callback()
        }
      }
    }
    return {
      channelDataLoading: false,
      channelDataList: [],
      channelDataPager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      channelDataColumns: [
        { show: true, prop: 'no', label: '序号', width: 80 },
        { show: true, prop: 'dataName', label: '数据名称', align: 'left' },
        { show: true, prop: 'sourceId', label: '数据协议名', align: 'left' },
      ],
      channelDataDialogVisible: false,
      searchName: '',
      dialogTitle: '新增边界信息',
      operationType: 'add',
      columns: [
        { show: true, prop: 'no', label: '序号', width: 60 },
        {
          show: true,
          prop: 'networkBoundaryName',
          label: '网络边界名称',
          width: 120,
          align: 'left',
        },
        { show: true, prop: 'channelName', label: '通道名称', align: 'left' },
        {
          show: true,
          prop: 'frontendIp',
          label: '前置机IP地址',
          sortable: 'custom',
          width: 140,
          align: 'left',
        },
        {
          show: true,
          prop: 'backendIp',
          label: '后置机IP地址',
          sortable: 'custom',
          width: 140,
          align: 'left',
        },
        { show: true, prop: 'manageUnit', label: '管理单位', align: 'left' },
        { show: true, prop: 'maintainer', label: '维护人员', align: 'left' },
        {
          show: true,
          prop: 'maintainerPhoneNumber',
          label: '维护人员电话号码',
          width: 140,
          align: 'left',
        },
        {
          show: true,
          prop: 'dataCount',
          label: '传输数据种类',
          sortable: 'custom',
          width: 140,
          type: 'click',
        },
        { show: true, prop: 'memo', label: '备注', align: 'left' },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      sortOrder: 'asc',
      sort: '',
      loading: false,
      boundaryManageList: [],
      uploadAction: BaseUrl.importBoundaryManageUrl,
      boundaryManageDialogVisible: false,
      boundaryManageForm: {
        networkBoundaryName: '', //网络边界名称
        channelName: '', // 通道名称
        manageUnit: '', //管理单位名称
        maintainer: '', // 维护人员
        maintainerPhoneNumber: '', // 维护人员电话号码
        memo: '', //备注
        frontendIp: '', //前置机ip
        frontendPort: '', //前置机端口号
        frontendName: '', // 前置机登陆账号
        frontendPassWord: '', // 前置机登陆密码
        backendIp: '', //后置机ip
        backendPort: '', //后置机端口号
        backendName: '', // 后置机登陆账号
        backendPassWord: '', // 后置机登陆密码
      },
      boundaryManageRules: {
        networkBoundaryName: [
          { required: true, message: '请输入网络边界名称', trigger: 'change' },
        ],
        channelName: [
          { required: true, message: '请输入通道名称', trigger: 'change' },
        ],
        frontendIp: [
          { required: true, message: '请输入IP地址', trigger: 'change' },
          { required: true, validator: validateIp, trigger: 'change' },
        ],
        frontendPort: [
          { required: true, trigger: 'change', validator: validatePort },
        ],
        frontendName: [
          { required: true, message: '请输入登陆账号', trigger: 'change' },
        ],
        frontendPassWord: [
          { required: true, message: '请输入登陆密码', trigger: 'change' },
        ],
        backendIp: [
          { required: true, message: '请输入IP地址', trigger: 'change' },
          { required: true, validator: validateIp, trigger: 'change' },
        ],
        backendPort: [
          { required: true, trigger: 'change', validator: validatePort },
        ],
        backendName: [
          { required: true, message: '请输入登陆账号', trigger: 'change' },
        ],
        backendPassWord: [
          { required: true, message: '请输入登陆密码', trigger: 'change' },
        ],
        maintainerPhoneNumber: [
          { required: false, validator: validatePhone, trigger: 'change' },
        ],
      },
    }
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
    scrollerHeight: function () {
      return window.innerHeight - 301
    },
  },
  mounted() {
    this.queryTable()
  },
  methods: {
    closeChannelDataDialog() {
      this.channelDataDialogVisible = false
      this.channelDataList = []
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    // 提交数据
    submit(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let params = {
            ...this.boundaryManageForm,
            type: this.operationType,
          }
          return new Promise((resolve, reject) => {
            saveOrUpdateBoundaryData(params)
              .then((response) => {
                this.sendMessage(response.message, 'success')
                this.closeBoundarytDialog('boundaryManageForm')
                this.queryTable()
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        } else {
          this.$message.error('请填写提示信息!')
          return false
        }
      })
    },
    // 传输数据种类的点击事件
    textClickHandle(column, row, prop) {
      if (prop === 'dataCount') {
        // 点击数据种类之后 开始获取具体的信息
        this.channelDataDialogVisible = true
        this.channelDataLoading = true
        let params = {
          id: row.id,
        }
        return new Promise((resolve, reject) => {
          getChannelDataList(params)
            .then((response) => {
              resolve(response)
              this.channelDataLoading = false
              this.channelDataPager.pageNo = 1
              this.channelDataList = response.data
              this.channelDataPager.total = response.data.length
            })
            .catch((error) => {
              this.channelDataLoading = false
              reject(error)
            })
        })
      }
    },
    // 查询网络边界表格中的数据
    searchHandle(value) {
      this.searchName = value
      this.queryTable()
    },
    queryTable() {
      let params = {
        searchName: this.searchName,
        sort: this.sort,
        sortOrder: this.sortOrder,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getBoundaryDataList(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.boundaryManageList = response.data
            this.pager.total = response.data.length
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 删除具体的数据
    deleteBoundaryManage(row) {
      this.$confirm('确定要删除这条数据？', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.deleteBoundaryById(row)
        })
        .catch(() => {
          this.loading = false
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    deleteBoundaryById(row) {
      this.loading = true
      let id = row.id
      if (id === '' || id === undefined || id === null) {
        this.sendMessage('该条记录的id值为空，请先刷新数据再删除', 'warning')
        this.loading = false
        return
      }
      let params = {
        id: id,
      }
      return new Promise((resolve, reject) => {
        deleteBoundaryById(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.sendMessage(response.message, 'success')
            this.queryTable()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 编辑
    editBoundaryManage(row) {
      this.dialogTitle = '编辑网络边界信息'
      this.operationType = 'edit'
      this.boundaryManageDialogVisible = true
      // this.boundaryManageForm =  this.$deepcopy(row);
      this.$nextTick(() => {
        this.boundaryManageForm = this.$deepcopy(row)
      })
    },
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.queryTable()
    },
    // 搜索提示框
    boundaryNameSuggestions(queryString, cb) {
      let params = {
        searchName: queryString,
      }
      return new Promise(() => {
        getSearchNameSuggest(params).then((response) => {
          let resultArray = []
          response.data.forEach((element) => {
            var resultObj = {}
            resultObj.value = element
            resultArray.push(resultObj)
          })
          cb(resultArray)
        })
      })
    },
    // 新增关闭的按钮
    closeBoundarytDialog(formName) {
      this.boundaryManageDialogVisible = false
      // this.$refs.dialogDiv.scrollTop = 0;
      // 'boundaryManageForm'
      this.$refs[formName].resetFields()
      this.boundaryManageForm.id = ''
    },
    // 新增数据的按钮
    addBoundaryManage() {
      this.dialogTitle = '新增网络边界信息'
      this.operationType = 'add'
      this.boundaryManageDialogVisible = true
    },
    // 上传成功 重新查询一次数据
    fileUploadSuccess(respones) {
      this.loading = true
      let status = respones.status
      if (status === 1) {
        let param = respones.data
        if (param.length > 0) {
          // this.sendMessage("文件导入成功，有"+ param.length+ "条数据导入失败","warning");
          return new Promise((resolve, reject) => {
            //需去设置方法的第四个参数为"arraybuffer"
            exportBoundarySystemError(param)
              .then((response) => {
                resolve(response)
                const blob = new Blob([response], {
                  type: 'application/binary;charset=utf-8',
                })
                let fileName = '网络边界导入报错信息文件.xls'
                const elink = document.createElement('a')
                elink.download = fileName
                elink.style.display = 'none'
                elink.href = URL.createObjectURL(blob)
                document.body.appendChild(elink)
                elink.click()
                URL.revokeObjectURL(elink.href)
                document.body.removeChild(elink)
                this.loading = false
              })
              .catch((error) => {
                reject(error)
                this.loading = false
              })
          })
        } else {
          this.loading = false
        }
      } else {
        this.sendMessage(respones.message, 'error')
        this.loading = false
      }
      this.queryTable()
    },
    exportTemplateFile() {
      return new Promise((resolve, reject) => {
        exportTemplateFile()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '网络边界模板文件.xlsx'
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
    // 导出数据
    exportHandle() {
      let params = this.boundaryManageList
      return new Promise((resolve, reject) => {
        exportBoundaryManage(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '网络边界信息管理.xlsx'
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
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.boundary-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .boundary-manage-container {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
}
.boundary-manage-container {
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
  }
  .hand-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.boundary-manage-container {
  .el-dialog__body {
    padding: 15px;
  }
}
</style>
