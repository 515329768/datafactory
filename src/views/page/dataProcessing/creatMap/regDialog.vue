<template>
  <div>
    <el-dialog
      :model-value="isShow"
      title="正则表达式修正"
      width="350px"
      @close="closeDialog"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <div>
        <el-form
          ref="regForm"
          :rules="rules"
          :model="regForm"
          label-position="left"
          class="regForm"
        >
          <el-form-item label="正则表达式：" prop="regId">
            <el-select
              v-model="regForm.regId"
              size="mini"
              clearable
              style="width: 180px"
            >
              <el-option
                v-for="item in typeList"
                :key="item.regId"
                :value="item.regId"
                :label="item.regName"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="前部固定值："
            prop="frontName"
            v-if="regForm.regId == 10"
            style="min-width: 100px"
          >
            <el-select
              clearable
              filterable
              allow-create
              default-first-option
              v-model="regForm.frontName"
              size="mini"
              style="width: 180px"
            >
              <el-option
                v-for="item in valList"
                :key="item.val"
                :value="item.val"
                :label="item.val"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="后部固定值："
            prop="backendName"
            v-if="regForm.regId == 10"
            style="min-width: 100px"
          >
            <el-select
              clearable
              filterable
              allow-create
              default-first-option
              v-model="regForm.backendName"
              size="mini"
              style="width: 180px"
            >
              <el-option
                v-for="item in valList"
                :key="item.val"
                :value="item.val"
                :label="item.val"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <!-- #doto -->
      <template #footer><div class="dialog-footer">
        <el-button plain @click="isShow = false">取 消</el-button>
        <el-button type="primary" @click="saveReg('regForm')">确 定</el-button>
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getRegListApi,
  saveRegApi,
  getRegDataApi,
} from '@/api/dataProcessing/creatMap'
export default {
  name: 'regDialog',
  props: {
    dialogVisible: {
      type: null
    },
    dialogObj: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      regForm: {
        regId: '',
        frontId: '',
        frontName: '',
        backendId: '',
        backendName: '',
      },
      rules: {
        regId: [
          { required: false, message: '请选择正则表达式', trigger: 'change' },
        ],
        // frontName: [
        //   { required: true, message: "请选择前部固定值", trigger: "change" }
        // ],
        // backendName: [
        //   { required: true, message: "请选择后部固定值", trigger: "change" }
        // ]
      },
      regName: '',
      typeList: [], //正则表达式数据
      valList: [], //固定值数据
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        // 数据回显更新
        console.log(this.dialogObj)
        this.getRegData()
      }
    },
    regId(val) {
      this.regName = this.getName(val)
    },
  },
  computed: {
    regId() {
      return this.regForm.regId
    },
  },
  created() {
    this.getRegList()
  },
  mounted() {},
  methods: {
    // 查询正则表达式枚举数据
    getRegList() {
      return new Promise((resolve, reject) => {
        getRegListApi()
          .then((res) => {
            this.typeList = (res.data && res.data.typeList) || []
            this.valList = (res.data && res.data.valList) || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 查询正则表达式数据回显
    getRegData() {
      let params = {
        iorGuid: this.dialogObj.iorGuid,
        iofrGuid: this.dialogObj.iofrGuid,
        groupId: this.dialogObj.groupId,
      }
      return new Promise((resolve, reject) => {
        getRegDataApi(params)
          .then((res) => {
            Object.keys(this.regForm).map((item) => {
              this.regForm[item] = res.data ? res.data[item] : ''
            })
            if (this.regForm.regId !== 10) {
              this.regForm.frontId = ''
              this.regForm.backendId = ''
            }
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    getName(val) {
      let name
      this.typeList.map((item) => {
        if (val == item.regId) {
          name = item.regName
        }
      })
      return name
    },
    getId(name) {
      let id
      this.valList.map((item) => {
        if (name == item.val) {
          id = item.valId
        }
      })
      return id ? id : ''
    },
    // 模态框保存按钮
    saveReg(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('submit!')
          if (
            this.regForm.regId == 10 &&
            this.regForm.frontName == '' &&
            this.regForm.backendName == ''
          ) {
            this.$message({
              type: 'warning',
              message: '前部固定值、后部固定值不能同时为空！',
            })
            return
          }
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveRegPost()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 保存正则表达式http请求
    saveRegPost() {
      console.log(this.regForm)
      let params = {
        iorGuid: this.dialogObj.iorGuid,
        iofrGuid: this.dialogObj.iofrGuid,
        groupId: this.dialogObj.groupId,
        regType: this.regForm.regId,
        frontId: this.getId(this.regForm.frontName),
        frontVal: this.regForm.frontName,
        backendId: this.getId(this.regForm.backendName),
        backendVal: this.regForm.backendName,
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        saveRegApi(params)
          .then(() => {
            this.$message({
              type: 'success',
              message: '保存成功!',
            })
            this.closeDialog()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow)
      this.$refs.regForm.resetFields()
    },
  },
}
</script>

<style lang="scss" scoped>
.regForm :deep(.el-form-item__error){
  left: 107px !important;
}
</style>
