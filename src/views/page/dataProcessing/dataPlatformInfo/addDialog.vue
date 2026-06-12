<template>
  <div>
    <el-dialog
      title="平台协议信息"
      :model-value="isShow"
      width="370px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div style="padding: 0px">
        <el-form
          :model="ruleForm"
          ref="ruleForm"
          :rules="rules"
          label-width="110px"
        >
          <el-form-item label="平台类型:" prop="platformId">
            <el-select
              v-model="ruleForm.platformId"
              placeholder="请选择"
              size="mini"
              clearable
              style="width: 200px"
            >
              <el-option
                v-for="(item, index) in platformList"
                :key="index"
                :value="Number(item.id)"
                :label="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="平台中文名:" prop="platformChiName">
            <el-input
              v-model="ruleForm.platformChiName"
              placeholder="平台中文名"
              size="mini"
              clearable
              style="width: 200px"
              disabled
            ></el-input>
          </el-form-item>
          <el-form-item label="平台英文名:" prop="platformName">
            <el-input
              v-model="ruleForm.platformName"
              placeholder="平台英文名"
              size="mini"
              clearable
              style="width: 200px"
              disabled
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >保 存</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  validPlatformEnumApi,
  addPlatformRelateApi,
} from '@/api/dataProcessing/dataPlatformInfo'
export default {
  name: 'addDialog',
  props: {
    dialogVisible: {
      type: null
    },
    rowObj: {
      type: null
    },
    oObjGuid: {
      type: null
    }
  }
  filters: {
    filterA(val) {
      console.log('filters------------------')
      return this.platformList
    },
  },
  data() {
    return {
      isShow: this.dialogVisible,
      ruleForm: {
        platformId: '', //平台id
        platformName: '', //平台名称
        platformChiName: '', //平台中文名称
      },
      rules: {
        platformId: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        platformName: [{ required: false, message: '请输入', tigger: 'blur' }],
        platformChiName: [
          { required: false, message: '请输入', tigger: 'blur' },
        ],
      },
      platformList: [],
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.getplatformList()
      } else {
        this.$refs.ruleForm.resetFields()
      }
    },
    platformId(val) {
      this.platformList.map((item) => {
        if (val == item.id) {
          this.ruleForm.platformName = item.value
          this.ruleForm.platformChiName = item.value2
        }
      })
    },
  },
  computed: {
    platformId() {
      return this.ruleForm.platformId
    },
  },
  created() {},
  mounted() {},
  methods: {
    // 数据分发-平台类型枚举
    getplatformList() {
      validPlatformEnumApi().then((res) => {
        this.platformList = res.data || []
      })
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.addPlatformRelate()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    addPlatformRelate() {
      let params = {
        oObjGuid: this.oObjGuid,
        platformId: this.ruleForm.platformId,
      }
      addPlatformRelateApi(params).then(() => {
        this.closeDialog()
        this.$message({
          type: 'success',
          message: '保存成功!',
        })
        this.$parent.$parent.getPlatformInfoList()
      })
    },
    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow, 'addVisible')
    },
  },
}
</script>

<style lang="scss" scoped></style>
