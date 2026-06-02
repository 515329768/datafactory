<template>
  <el-dialog
    title="正则校验"
    width="500px"
    custom-class="regx-dialog"
    :visible.sync="regexModal"
    :close-on-click-modal="false"
    @close="resetRegxFn"
  >
    <div class="regx-content">
      <el-form
        :model="regexForm"
        :rules="regxRules"
        ref="regexForm"
        size="small"
        label-width="110px"
      >
        <el-form-item label="正则表达式验证:" prop="regex" class="relative">
          <el-input
            v-model="regexForm.regex"
            type="textarea"
            size="mini"
            clearable
            @input.native="setValid('regexForm')"
          ></el-input>
          <template v-if="regexForm.regex && regexForm.isValid">
            <i
              :class="[
                'regex-icon',
                {
                  'success el-icon-circle-check': regexForm.isSuccess,
                  'error el-icon-circle-close': !regexForm.isSuccess,
                },
              ]"
            ></i>
          </template>
        </el-form-item>
        <el-form-item class="tr">
          <el-button
            type="primary"
            size="mini"
            :loading="regexForm.loading"
            @click="checkRegex('regexForm')"
            >验证</el-button
          >
        </el-form-item>
      </el-form>
      <el-form
        :model="regexDataForm"
        :rules="regxDataRules"
        ref="regexDataForm"
        size="small"
        label-width="110px"
      >
        <el-form-item label="检测样例验证:" prop="data" class="relative">
          <el-input
            v-model="regexDataForm.data"
            type="textarea"
            size="mini"
            clearable
            @input.native="setValid('regexDataForm')"
          ></el-input>
          <template v-if="regexDataForm.data && regexDataForm.isValid">
            <i
              :class="[
                'regex-icon',
                {
                  'success el-icon-circle-check': regexDataForm.isSuccess,
                  'error el-icon-circle-close': !regexDataForm.isSuccess,
                },
              ]"
            ></i>
          </template>
        </el-form-item>
        <el-form-item class="tr">
          <el-button
            type="primary"
            size="mini"
            :loading="regexDataForm.loading"
            @click="checkRegex('regexDataForm')"
            >验证</el-button
          >
        </el-form-item>
      </el-form>
    </div>
  </el-dialog>
</template>

<script>
const DefaultRegexForm = {
  regex: null,
  data: null,
  isValid: false,
  isSuccess: false,
  loading: false,
}

import { validRegex, validRegexWithData } from '@/api/dataQuality/qualityManage'
export default {
  name: 'validRegexModal',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      regexModal: false, // 正则校验弹窗
      regexForm: {
        // 正则表达式验证数据
        regex: null,
        isValid: false,
        isSuccess: false,
        loading: false,
      },
      regexDataForm: {
        // 检测样例验证数据
        data: null,
        isValid: false,
        isSuccess: false,
        loading: false,
      },
      regxRules: {
        // 正则表达式验证规则
        regex: [
          { required: true, message: '请输入正则表达式', trigger: 'blur' },
        ],
      },
      regxDataRules: {
        // 检测样例验证规则
        data: [{ required: true, message: '请输入检测样例', trigger: 'blur' }],
      },
    }
  },
  watch: {
    visible(newData) {
      this.regexModal = newData
      if (newData && this.$refs.regexForm && this.$refs.regexDataForm) {
        this.$refs.regexForm.resetFields()
        this.$refs.regexDataForm.resetFields()
      }
    },
  },
  methods: {
    /**
     * @description: 隐藏弹窗时重置数据
     */
    resetRegxFn() {
      const setData = (data, key) => {
        if (data.hasOwnProperty(key)) data[key] = DefaultRegexForm[key]
      }
      Object.keys(DefaultRegexForm).forEach((key) => {
        setData(this.regexForm, key)
        setData(this.regexDataForm, key)
      })
      this.$emit('update:visible', false)
    },
    /**
     * @description: 点击验证按钮
     * @param {String} formName 表单名称
     */
    checkRegex(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          formName === 'regexForm'
            ? this._validRegex(formName)
            : this._validRegexWithData(formName)
        }
      })
    },
    /**
     * @description: 设置loading
     * @param {String} formName 表单名称
     */
    setLoading(formName, flag) {
      this[formName]['loading'] = flag
    },
    /**
     * @description: 输入框改变处理isValid值
     * @param {String} formName 表单名称
     */
    setValid(formName) {
      console.log(formName)
      this[formName]['isValid'] = false
    },
    /**
     * @description: 校验正则表达式
     * @param {String} formName 表单名称
     */
    _validRegex(formName) {
      if (this[formName]['loading']) return
      this.setLoading(formName, true)
      const params = { regex: this.regexForm.regex }
      validRegex(params)
        .then((res) => {
          this.regexCallback(res, formName)
        })
        .catch((err) => {
          const message = (err && err.message) || '出错了'
          this.$message.error(message)
        })
        .finally(() => {
          this.setLoading(formName, false)
        })
    },
    /**
     * @description: 校验检测样例
     * @param {String} formName 表单名称
     */
    _validRegexWithData(formName) {
      if (this[formName]['loading']) return
      const { regex } = this.regexForm
      if (!regex) return this.$message.warning('请先输入正则表达式')
      const params = {
        regex,
        data: this.regexDataForm.data,
      }
      this.setLoading(formName, true)
      validRegexWithData(params)
        .then((res) => {
          this.regexCallback(res, formName)
        })
        .catch((err) => {
          const message = (err && err.message) || '出错了'
          this.$message.error(message)
        })
        .finally(() => {
          this.setLoading(formName, false)
        })
    },
    /**
     * @description: 校验检测2接口数据处理
     * @param {Object} res 接口返回的数据
     * @param {String} formName 表单名称
     */
    regexCallback(res, formName) {
      let [isSuccess, isValid] = [true, true]

      this[formName]['isSuccess'] = isSuccess
      this[formName]['isValid'] = isValid
    },
  },
}
</script>

<style lang="scss" scoped>
.regx-dialog {
  .regx-content {
    padding-right: 20px;
    .tr {
      text-align: right;
    }
    .relative {
      position: relative;
    }
    .regex-icon {
      position: absolute;
      top: 12px;
      right: -25px;
      font-size: 18px;
      &.success {
        color: rgb(0, 194, 222);
      }
      &.error {
        color: red;
      }
    }
  }
}
</style>
