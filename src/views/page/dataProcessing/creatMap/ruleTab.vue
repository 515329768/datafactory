<template>
  <div>
    <div class="flex-between mb-m">
      <div class="flex-start">
        <el-input
          ref="resNameInput"
          style="width: 300px; margin-right: 10px"
          v-model="filterStr"
          placeholder="请输入原值/目标值"
          @keyup.enter.native="filterDataFn"
          size="small"
          clearable
          class="mr-middle"
        >
          <el-button
            slot="append"
            :icon="ElIconSearch"
            @click="filterDataFn"
          ></el-button>
        </el-input>
        <el-button type="primary" @click="resetFn" class="search-input-br0"
          >重置</el-button
        >
      </div>
      <div class="flex-start">
        <el-upload
          class="rule-upload mr-middle"
          :action="uploadUrl()"
          accept=".xls, .xlsx"
          :limit="1"
          ref="upload"
          :before-upload="beforeUpload"
          :on-success="uploadSuccess"
          :on-change="fileChange"
          :http-request="httpUpload"
          :show-file-list="false"
          :file-list="fileList"
        >
          <el-button size="mini" plain>导入</el-button>
        </el-upload>
        <el-button
          size="mini"
          plain
          @click.stop="exportTable"
          v-if="exportTableData.length > 0"
          class="mr-middle"
          >导出</el-button
        >
      </div>
    </div>

    <div class="mb-MIDDLE">
      <el-table
        class="my-table"
        :data="tableData"
        tooltip-effect="light"
        border
        style="width: 720px"
        max-height="300"
        header-cell-class-name="headerRowClassName"
        v-loading="this.$store.state.golbalLoading"
      >
        <el-table-column
          prop="originVal"
          label="原值"
          align="center"
          width="120"
        >
          <template slot-scope="scope">
            <el-input
              type="text"
              v-model="scope.row.originVal"
              placeholder="请输入"
              size="mini"
              v-if="scope.row.isSelect"
              @change="() => scopeChange(scope)"
            ></el-input>
            <span v-else>{{ scope.row.originVal }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="targetVal"
          label="目标值"
          align="center"
          width="120"
        >
          <template slot-scope="scope">
            <el-input
              type="text"
              v-model="scope.row.targetVal"
              placeholder="请输入"
              size="mini"
              v-if="scope.row.isSelect"
              @change="() => scopeChange(scope)"
            ></el-input>
            <span v-else>{{ scope.row.targetVal }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="adapCompany"
          label="适配厂商"
          align="center"
          width="120"
        >
          <template slot-scope="scope">
            <el-select
              v-model="scope.row.companyId"
              size="mini"
              @change="adapCompanyChange(scope)"
              v-if="scope.row.isSelect"
            >
              <el-option
                v-for="item in adapCompanyList"
                :key="item.sourceId"
                :value="item.sourceId"
                :label="item.sourceEngName"
              ></el-option>
            </el-select>
            <span v-else>{{ scope.row.adapCompany }}</span>
          </template>
        </el-table-column>

        <el-table-column
          prop="adapCity"
          label="适配城市"
          width="250"
          align="center"
        >
          <template slot-scope="scope">
            <el-form
              :model="scope.row"
              class="adapCityFormSec"
              ref="adapCityForm"
              v-if="scope.row.isSelect"
              @submit.native.prevent
            >
              <el-form-item
                label
                prop="adapCity"
                :rules="[{ validator: checkCity, trigger: 'blur' }]"
              >
                <!-- 校验规则为六位数字且最后两位都是0,不能以0开头 -->
                <el-input
                  type="text"
                  v-model="scope.row.adapCity"
                  placeholder="请输入"
                  size="mini"
                  class="adapCity"
                  @change="() => scopeChange(scope)"
                ></el-input>
                <el-popover
                  placement="right"
                  trigger="hover"
                  style="margin-left: 5px; margin-top: 1px"
                >
                  <div>须六位数字最后两位都为0且开头不能为0</div>
                  <el-icon><el-icon-question /></el-icon>
                </el-popover>
              </el-form-item>
            </el-form>
            <span v-else>{{ scope.row.adapCity }}</span>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="90" align="center">
          <template slot-scope="scope">
            <el-icon class="my-icon"><el-icon-edit /></el-icon>
            <el-icon class="my-icon"><el-icon-tickets /></el-icon>
            <el-icon class="my-icon"><el-icon-delete /></el-icon>
          </template>
        </el-table-column>
      </el-table>
      <div class="addRule">
        <span class="rule-span" @click="addNewRule">
          <span class="el-icon-plus"></span>
          <span>新增</span>
        </span>
      </div>
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button plain @click="closeDialog">取 消</el-button>
      <el-button size="mini" type="warning" @click.stop="clearTableFn"
        >清空</el-button
      >
      <el-button type="primary" @click="saveRules">确 定</el-button>
    </div>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Edit as ElIconEdit,
  Tickets as ElIconTickets,
  Delete as ElIconDelete,
  Search as ElIconSearch,
} from '@element-plus/icons'
import {
  getManufactorListApi,
  saveAdapRulesApi,
  importAdapRuleApi,
  exportAdapRuleApi,
  getAdapRulesApi,
  queryAdapRules,
} from '@/api/dataProcessing/creatMap'
export default {
  data() {
    let reg = /^(\d{4})([0])([0])$/
    let regNOZero = /^([1-9])(\d{3})([0])([0])$/
    var checkCity = (rule, value, callback) => {
      console.log(value)
      console.log(typeof value)
      if (value === '' || !value) {
        callback()
      } else if (!reg.test(value)) {
        callback(new Error('须六位数字且最后两位都为0'))
      } else if (!regNOZero.test(value)) {
        callback(new Error('数字开头不能为0'))
      } else {
        callback()
      }
    }
    return {
      filterStr: '',
      checkCity: checkCity,
      loading: false,
      isShow: this.dialogVisible,
      tableData: [],
      //保存删除的原始数据
      deleteList: [],
      fileList: [],
      adapCompanyList: [],
      ruleForm: {},
      textData: [],
      exportTableData: [],
      // uploadUrl: "/importAdapRule"
      defaultTableData: [],
      deleteArr: [],
      ElIconSearch,
    }
  },
  components: {
    ElIconQuestion,
    ElIconEdit,
    ElIconTickets,
    ElIconDelete,
  },
  name: 'rulesDialog',
  props: ['dialogVisible', 'dialogObj'],
  watch: {
    dialogVisible: {
      handler(val) {
        this.isShow = val
        if (val) {
          this.filterStr = ''
          // 更新适配规则列表
          this.tableData = []
          this.getAdapRules()
        } else {
          // 重置适配规则模态框数据
          this.resetDialog()
        }
      },
      deep: true,
      immediate: true,
    },
    fileList: {
      handler(val) {
        console.log(val)
      },
      deep: true,
    },
  },
  created() {
    // 获取适配厂商
    this.getManufactorList()
    // this.resetFn();
  },
  mounted() {},
  methods: {
    resetFn() {
      this.filterStr = ''
      this.tableData = []
      this.deleteList = []
      this.deleteArr = []
      this.getAdapRules()
    },
    // 过滤表格数据
    filterDataFn() {
      let params = {
        condition: this.filterStr,
        iofrGuid: this.dialogObj.iofrGuid,
        iorGuid: this.dialogObj.iorGuid,
        groupId: this.dialogObj.groupId,
      }

      this.loading = true
      return new Promise((resolve, reject) => {
        queryAdapRules(params)
          .then((res) => {
            this.loading = false
            this.tableData = res.data || []
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
      //   queryAdapRules
    },
    // 数据回显，获取适配规则列表
    getAdapRules() {
      let params = {
        iofrGuid: this.dialogObj.iofrGuid,
        iorGuid: this.dialogObj.iorGuid,
        groupId: this.dialogObj.groupId,
      }
      this.loading = true
      this.exportTableData = []
      return new Promise((resolve, reject) => {
        getAdapRulesApi(params)
          .then((res) => {
            this.loading = false
            res.data &&
              res.data.forEach((item) => {
                item['isSelect'] = false
                item['isEdit'] = false
              })
            this.exportTableData = res.data
            this.textData = res.data
            let total = res.data.length
            let index = 0
            this.timeLoop(total, index)
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
    // 优化分批渲染dom
    timeLoop(curTotal, curIndex) {
      if (curTotal < 0) return
      let pageCount = Math.min(curTotal, 30)
      window.requestAnimationFrame(() => {
        for (let i = 0; i < pageCount; i++) {
          let soIndex = curIndex + i
          this.tableData.push(this.textData[soIndex])
        }

        this.timeLoop(curTotal - pageCount, curIndex + pageCount)
      })
    },
    // 获取适配厂商
    getManufactorList() {
      return new Promise((resolve, reject) => {
        getManufactorListApi()
          .then((res) => {
            this.adapCompanyList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 点击编辑和保存按钮
    editField(scope) {
      if (!this.$refs.adapCityForm) {
        scope.row.isEdit = !scope.row.isEdit
        scope.row.isSelect = scope.row.isEdit ? true : false
      } else {
        this.$refs.adapCityForm.validate((valid) => {
          if (valid) {
            scope.row.isEdit = !scope.row.isEdit
            scope.row.isSelect = scope.row.isEdit ? true : false
          } else {
            return false
          }
        })
      }
      this.$emit('change', true, 'rule')
    },
    confirmDelete(scope) {
      var index = this.tableData.indexOf(scope)
      if (index !== -1) {
        this.tableData.splice(index, 1)
      }
      /// 新增数据，删除不用记录
      if (scope.objaGuid) {
        // 已保存原始数据，删除需要记录
        scope.operator = 3
        this.deleteList.push(scope)
      }
      this.$emit('change', true, 'rule')
    },
    // 点击新增按钮
    addNewRule() {
      let rowObj = {
        objaGuid: '',
        originVal: '',
        targetVal: '',
        adapCompany: '',
        adapCity: '',
        isSelect: true,
        isEdit: true,
        operator: 1,
      }
      this.tableData.push(rowObj)
      this.$emit('change', true, 'rule')
    },
    // 点击保存按钮
    saveRules() {
      if (this.$refs.adapCityForm) {
        this.$refs.adapCityForm.validate((valid) => {
          if (valid) {
            this.saveRulesConfirm()
          } else {
            console.log('error submit!!')
            return false
          }
        })
      } else {
        this.saveRulesConfirm()
      }
    },
    // 保存适配规则http请求
    saveAdapRulesFn(fixedList, clear) {
      if (!clear && fixedList.length === 0) {
        this.$message({
          type: 'info',
          message: '无改动!',
        })
        return
      }
      let params = {
        iofrGuid: this.dialogObj.iofrGuid,
        saveAdaRule: fixedList || [],
      }

      saveAdapRulesApi(params)
        .then((res) => {
          this.$message({
            type: 'success',
            message: clear ? '清空成功!' : '保存成功!',
          })
          this.resetFn()
          this.$emit('change', false, 'rule')
        })
        .catch((err) => {})
    },
    saveRulesConfirm() {
      // 0:默认 1.新增 2.修改 3.删除
      let fixedList = this.tableData.filter((item) => {
        return item.operator == 1 || item.operator == 2 || item.operator == 3
      })
      fixedList = fixedList.concat(this.deleteList)

      let brr = this.deleteArr.filter((item) => item.objaGuid)

      if (brr.length !== 0) {
        this.saveAdapRulesFn(brr, true)
        return
      }

      if (fixedList.length === 0) {
        this.saveAdapRulesFn(fixedList)
        return
      }

      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          this.saveAdapRulesFn(fixedList)
        })
        .catch(() => {})
    },

    // 适配厂商select change事件
    adapCompanyChange(scope) {
      // 0:默认 1.新增 2.修改 3.删除
      scope.row.adapCompany = this.getCompanyName(scope.row.companyId)

      // 只要点击编辑按钮，就记录为已修改，只保存修改过和新增的
      if (scope.row.objaGuid) {
        scope.row.operator = 2
      } else {
        scope.row.operator = 1
      }
    },
    scopeChange(scope) {
      // 0:默认 1.新增 2.修改 3.删除

      // 只要点击编辑按钮，就记录为已修改，只保存修改过和新增的
      if (scope.row.objaGuid) {
        scope.row.operator = 2
      } else {
        scope.row.operator = 1
      }
    },
    getCompanyName(id) {
      let name = ''
      this.adapCompanyList.map((item) => {
        if (id == item.sourceId) {
          name = item.sourceEngName
        }
      })
      return name
    },
    // 重置模态框数据
    resetDialog() {
      this.deleteList = []
    },
    // 文件上传代码区域
    beforeUpload(file) {
      console.log(file)
      let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)
      console.log(fileType)
      if (fileType !== 'xls' && fileType !== 'xlsx') {
        this.$message.error('上传文件只能是xls和xlsx格式')
        return false
      }
      return true
    },
    uploadUrl() {
      return ''
    },
    uploadSuccess(file) {
      console.log(file)
    },
    fileChange(file, fileList) {
      console.log(file)
      console.log(fileList)
      console.log(this.fileList)
    },
    httpUpload(file) {
      console.log(file)
      let params = {
        iofrGuid: this.dialogObj.iofrGuid,
        file: file.file,
      }
      let formData = new FormData()
      formData.append('iofrGuid', this.dialogObj.iofrGuid)
      formData.append('file', file.file)

      return new Promise((resolve, reject) => {
        importAdapRuleApi(formData)
          .then((res) => {
            this.$refs.upload.clearFiles()
            let arr = res.data || []
            let brr = arr.map((item) => {
              return { ...item, isEdit: false, operator: 1 }
            })

            this.tableData = [...brr, ...this.tableData]
            this.$message({
              type: 'success',
              message: '导入成功!',
            })
            this.$emit('change', true, 'rule')
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    exportTable() {
      let params = {
        iofrGuid: this.dialogObj.iofrGuid,
      }

      exportAdapRuleApi(params).then((res) => {
        const blob = new Blob([res], {
          type: 'application/binary;charset=utf-8',
        })
        let fileName
        fileName = '适配规则.xlsx'
        const elink = document.createElement('a')
        elink.download = fileName
        elink.style.display = 'none'
        elink.href = URL.createObjectURL(blob)
        document.body.appendChild(elink)
        elink.click()
        URL.revokeObjectURL(elink.href)
        document.body.removeChild(elink)
      })
    },
    clearTableFn() {
      this.$confirm('是否继续清空操作?', '清空', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      }).then(() => {
        this.$emit('change', true, 'rule')
        let fixedList = this.tableData.map((item) => {
          return { ...item, operator: 3 }
        })
        this.deleteArr = fixedList
        // this.saveAdapRulesFn(fixedList, true);
        this.tableData = []
      })
    },

    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow)
    },
  },
}
</script>

<style lang="scss" scoped>
.addRule {
  border: 1px solid #ebeef5;
  margin-top: -1px;
  padding: 12px 0;
  text-align: center;
  .rule-span {
    margin: 0 auto;
    display: flex;
    justify-content: center;
    width: 60px;
    cursor: pointer;
    span {
      color: #00c2de;
      display: inline-block;
      height: 18px;
      line-height: 18px;
    }
    span:first-child {
      width: 18px;
      height: 18px;
      border-radius: 200px;
      background-color: #00c2de;
      color: #fff;
    }
    span:last-child {
      margin-left: 3px;
      font-size: 14px;
    }
  }
}
.rule-upload {
  margin-right: 12px;
  :deep(.el-upload--text){
    border: none;
    display: inline-block;
    width: auto;
    height: auto;
    border-radius: 0;
  }
}

.adapCity {
  width: 80%;
}
.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.flex-start {
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.adapCityFormSec {
  :deep(.el-form-item){
    margin-bottom: 0px !important;
  }
  :deep(.el-form-item__error){
    top: 40px;
    left: 38px;
  }
}
</style>
