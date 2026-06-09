<template>
  <div class="warehouse-detail" :resType="resType" :resId="resId">
    <el-form :model="form" ref="warehouseForm" size="small" :rules="formRules">
      <el-row>
        <el-col :span="24">
          <el-form-item style="display: none" prop="resId">
            <el-input v-model="form.resId" style="display: none"></el-input>
          </el-form-item>
          <el-form-item style="display: none" prop="creater">
            <el-input v-model="form.creater" style="display: none"></el-input>
          </el-form-item>
          <el-form-item style="display: none" prop="gmtModified">
            <el-input
              v-model="form.gmtModified"
              style="display: none"
            ></el-input>
          </el-form-item>
          <el-form-item style="display: none" prop="status">
            <el-input v-model="form.status" style="display: none"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="数据中心"
            :label-width="formLabelWidth"
            prop="centerId"
          >
            <el-select
              v-model="form.centerId"
              size="small"
              style="width: 100%"
              @change="selectDataCenter"
            >
              <el-option
                v-for="item in centerList"
                :key="item.centerId"
                :label="item.centerName"
                :value="item.centerId"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="仓库名称"
            :label-width="formLabelWidth"
            prop="resName"
          >
            <el-input
              v-model="form.resName"
              placeholder="唯一的仓库名称（100字数以内）"
              maxlength="100"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24" v-if="!commonVersion">
          <el-form-item
            label="版本号"
            :label-width="formLabelWidth"
            prop="version"
          >
            <el-select
              v-model="form.version"
              size="small"
              style="width: 100%"
              placeholder="数据源版本号"
            >
              <el-option
                v-for="item in versionList"
                :key="item.value"
                :label="item.text == '*' ? '通用' : item.text"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="仓库类型"
            :label-width="formLabelWidth"
            prop="resType"
          >
            <span>{{ form.resType }}</span>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="仓库标识"
            :label-width="formLabelWidth"
            prop="isLocal"
          >
            <el-radio
              v-model="form.isLocal"
              :label="2"
              @change="selectIsLocal"
              :disabled="isLocal == 1"
              >托管</el-radio
            >
            <el-radio
              v-model="form.isLocal"
              :label="1"
              @change="selectIsLocal"
              :disabled="isLocal == 1"
              >未托管</el-radio
            >
            <el-popover placement="right" width="350" trigger="hover">
              <div>
                托管仓库：数据可注册到数据资源目录，如ODPS、ADS、HIVE、HBase等仓库；<br />非托管仓库：数据不可注册到数据资源目录，如待接入的外部数据源FTP、Kafka等。
              </div>
              <template #reference>
                <el-icon style="color: #999999"><el-icon-question /></el-icon>
              </template>
            </el-popover>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <form-create
      ref="createdForm"
      :rule="formCreateRule"
      v-model="formCreate"
      :option="options"
    />
    <el-form :model="form" ref="additionalForm" size="small">
      <el-row>
        <el-col :span="24">
          <el-form-item
            label="外部对账ID"
            :label-width="formLabelWidth"
            prop="checkId"
          >
            <el-input v-model="form.checkId"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="管理单位"
            :label-width="formLabelWidth"
            prop="manageUnit"
          >
            <el-input v-model="form.manageUnit"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="管理人员"
            :label-width="formLabelWidth"
            prop="manager"
          >
            <el-input v-model="form.manager"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            label="仓库描述"
            :label-width="formLabelWidth"
            prop="remark"
          >
            <el-input
              type="textarea"
              :rows="3"
              v-model="form.remark"
              placeholder="详细的仓库描述信息"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import BaseUrl from '@/utils/baseUrl'
import {
  getResourcePluginConfigJson,
  isConnected,
  saveOrUpdateDataResource,
  getResourceById,
  getConnectInfoByFile,
  getResourcePluginTypes,
} from '@/api/dataWarehouse/dataWarehouse'
import { getDataCenterList } from '@/api/dataWarehouse/dataCenter'
import { desDecode } from '@/plugins/crypopjs'

export default {
  components: {
    ElIconQuestion,
  },
  name: 'warehouseDetail',
  emits: ['setIsLocalDetail', 'testConnectFinish', 'closeDialog'],
  props: {
    resId: String,
    resType: String,
    isLocal: Number,
    resInfo: Object,
  },
  data() {
    return {
      form: {
        resId: '',
        centerId: '',
        centerName: '',
        resName: '',
        version: '',
        resType: '',
        isLocal: '',
        status: 0,
        creater: '',
        gmtModified: '',
        remark: '',
        manageUnit: '',
        manager: '',
        purpose: 0,
        checkId: '',
      },
      formRules: {
        centerId: [
          { required: true, message: '请选择数据中心', trigger: 'change' },
        ],
        resName: [
          { required: true, message: '请输入仓库名称', trigger: 'blur' },
        ],
        resType: [{ required: true, message: '请输入仓库类型' }],
        version: [{ required: true, message: '请选择版本号' }],
        isLocal: [{ required: true, message: '请选择仓库标识' }],
      },
      versionList: [],
      versionWebConfig: new Map(),
      centerList: [],
      formLabelWidth: '125px',
      commonVersion: false,
      formCreate: {},
      options: {
        form: {
          size: 'small',
        },
        submitBtn: false,
        resetBtn: false,
      },
      uploadUrl: BaseUrl.uploadFileUrl,
      fileList: [],
      uploadMap: new Map(),
      formCreateRule: [],
    }
  },
  created() {
    this.form.resType = this.resType
    this.form.resId = this.resId
    if (this.isLocal == 1) {
      this.form.isLocal = this.isLocal
    }
    this.initData()
    this.getDataCenter()
    this.getUserInfo()
  },
  mounted() {
    this.mountChangeEvent()
  },
  methods: {
    // change事件监听
    mountChangeEvent() {
      if (this.resType == 'kafka') {
        this.$refs.createdForm?.$f?.on('linktype-change', this.linkTypeChange)
      }
    },
    // 选择文件
    changeFile(file, fileList, fileName, fieldName) {
      let theFileName = file.name
      if (theFileName != fileName) {
        this.sendMessage('请选择文件' + fileName, 'warning')
        fileList = []
        this.fileList = []
        this.uploadMap.set(fieldName, this.fileList)
        return false
      } else {
        this.$refs.createdForm.$f.form[fieldName + '_showInput'] = file.name
        this.fileList = fileList.length > 0 ? [file.raw] : []
        this.uploadMap.set(fieldName, this.fileList)
      }
    },
    // 初始化数据
    initData: function () {
      let _this = this,
        params = { type: this.resType }
      return new Promise((resolve, reject) => {
        getResourcePluginConfigJson(params)
          .then((response) => {
            resolve(response)
            if (response.data && response.data.length > 0) {
              for (let i = 0; i < response.data.length; i++) {
                let version = response.data[i].version
                _this.versionList.push({ text: version, value: version })
                let webConfig = JSON.parse(response.data[i].webConfigJson)
                _this.versionWebConfig.set(version, webConfig)
              }
              if (
                response.data.length == 1 &&
                response.data[0].version == '*'
              ) {
                _this.commonVersion = true
                _this.form.version = '*'
              }
            } else {
              _this.commonVersion = true
            }
            let ruleArray = []
            if (_this.form.version) {
              ruleArray = _this.versionWebConfig.get(_this.form.version)
            }
            if (ruleArray.length == 0 && _this.versionList.length > 0) {
              ruleArray = _this.versionWebConfig.get(_this.versionList[0].value)
                ? _this.versionWebConfig.get(_this.versionList[0].value)
                : []
            }
            if (
              this.resType.indexOf('hive') != -1 ||
              this.resType.indexOf('hbase-huawei') != -1 ||
              this.resType.indexOf('kafka') != -1
            ) {
              ruleArray.forEach((v) => {
                if (v.type == 'upload') {
                  v.props.onChange = (file, fileList) =>
                    _this.changeFile(file, fileList, v.fileName, v.field)
                }
              })
            }
            _this.formCreateRule = ruleArray

            if (_this.resInfo) {
              // 数据概况编辑
              _this.form = this.resInfo
              let connectInfo = JSON.parse(_this.resInfo.connectInfo)
              // jdbcUrl处理
              if (
                null != connectInfo &&
                undefined != connectInfo.jdbcUrl &&
                null != connectInfo.jdbcUrl
              ) {
                connectInfo.jdbcUrl = connectInfo.jdbcUrl.join(',')
              }
              if (
                null != connectInfo &&
                undefined != connectInfo.projects &&
                null != connectInfo.projects
              ) {
                connectInfo.projects = connectInfo.projects.join(',')
              }
              // 文件名处理
              _this.formCreateRule.forEach((v, i) => {
                if (v.fileName && v.field.indexOf('showInput') != -1) {
                  // 文件存在不必传
                  let f = v.field.replace('Path_showInput', '')
                  if (f == 'userKeytab') {
                    f = 'userKeytabVersion'
                  }
                  connectInfo[v.field] = connectInfo[f] ? v.fileName : ''
                }
              })
              // 密码处理
              if (null != connectInfo) {
                this.handleDesdecode(connectInfo)
              }
              _this.$nextTick(() => {
                _this.$refs.createdForm?.$f?.setValue(connectInfo)
              })
              _this.handleIsLocal(_this.form.resType)
              if (_this.form.resType == 'kafka') {
                _this.$nextTick(() => {
                  _this.linkTypeChange()
                })
              }
            } else if (_this.resId) {
              // 数据仓库列表编辑
              _this.getResourceById(_this.resId)
            }
          })
          .catch((error) => {
            // 数据仓库列表编辑
            reject(error)
          })
      })
    },
    // 获取数据源信息
    getResourceById(resourceId) {
      let params = { resourceId: resourceId }
      return new Promise((resolve, reject) => {
        getResourceById(params)
          .then((response) => {
            resolve(response)
            this.form = response.data
            let connectInfo = JSON.parse(response.data.connectInfo)
            // jdbcUrl处理
            if (
              null != connectInfo &&
              undefined != connectInfo.jdbcUrl &&
              null != connectInfo.jdbcUrl
            ) {
              connectInfo.jdbcUrl = connectInfo.jdbcUrl.join(',')
            }
            if (
              null != connectInfo &&
              undefined != connectInfo.projects &&
              null != connectInfo.projects
            ) {
              connectInfo.projects = connectInfo.projects.join(',')
            }
            // 文件名处理
            this.formCreateRule.forEach((v, i) => {
              if (v.fileName) {
                connectInfo[v.field] = v.fileName
              }
            })
            // 密码处理
            if (null != connectInfo) {
              this.handleDesdecode(connectInfo)
            }
            this.$nextTick(() => {
              this.$refs.createdForm?.$f?.setValue(connectInfo)
            })
            this.handleIsLocal(this.form.resType)
            if (this.form.resType == 'kafka') {
              this.$nextTick(() => {
                this.linkTypeChange()
              })
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 密码处理
    handleDesdecode(connectInfo) {
      if (this.form.resType.indexOf('hive') != -1) {
        let pwd = connectInfo['hivePassword']
        if (pwd) {
          connectInfo['hivePassword'] = desDecode(pwd)
        }
      } else if (
        this.form.resType == 'odps' ||
        this.form.resType == 'datahub'
      ) {
        let pwd = connectInfo['accessKey']
        if (pwd) {
          connectInfo['accessKey'] = desDecode(pwd)
        }
      } else {
        let pwd = connectInfo['password']
        if (pwd) {
          connectInfo['password'] = desDecode(pwd)
        }
      }
    },
    // 是否托管处理
    handleIsLocal(resType) {
      if ('oracle' == resType) {
        return
      }
      let flag = false
      return new Promise((resolve, reject) => {
        getResourcePluginTypes({})
          .then((response) => {
            resolve(response)
            let pluginTypes = response.data
            let bigData = pluginTypes['大数据存储']
            if (bigData) {
              for (let b in bigData) {
                if (b == resType) {
                  flag = true
                  break
                }
              }
              if (!flag) {
                this.$emit('setIsLocalDetail', 1)
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据中心信息列表
    getDataCenter() {
      return new Promise((resolve, reject) => {
        getDataCenterList({
          name: '',
          startTime: '',
          endTime: '',
          userName: '',
          centerLevel: '',
        })
          .then((response) => {
            resolve(response)
            this.centerList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 登录用户信息获取
    getUserInfo() {
      if (
        sessionStorage.getItem('userId') == undefined ||
        sessionStorage.getItem('userId') == null
      ) {
        this.form.creater = ''
      } else {
        this.form.creater = sessionStorage.getItem('userId')
      }
    },
    // 数据中心选择
    selectDataCenter(val) {
      this.form.centerName = val
        ? this.centerList.find((e) => e.centerId === val).centerName
        : ''
    },
    // 是否托管选择
    selectIsLocal(val) {
      this.$refs.warehouseForm.validateField('isLocal')
    },
    // 验证方式选择
    linkTypeChange() {
      if (this.formCreate.linkType == '1') {
        this.$refs.createdForm?.$f?.hidden(false, 'userName')
        this.$refs.createdForm?.$f?.hidden(false, 'saslKerberosServiceName')
        this.$refs.createdForm?.$f?.hidden(false, 'userKeytabPath_showInput')
        this.$refs.createdForm?.$f?.hidden(false, 'userKeytabPath')
        this.$refs.createdForm?.$f?.hidden(false, 'krb5ConfPath_showInput')
        this.$refs.createdForm?.$f?.hidden(false, 'krb5ConfPath')
      } else {
        this.$refs.createdForm?.$f?.hidden(true, 'userName')
        this.$refs.createdForm?.$f?.hidden(true, 'saslKerberosServiceName')
        this.$refs.createdForm?.$f?.hidden(true, 'userKeytabPath_showInput')
        this.$refs.createdForm?.$f?.hidden(true, 'userKeytabPath')
        this.$refs.createdForm?.$f?.hidden(true, 'krb5ConfPath_showInput')
        this.$refs.createdForm?.$f?.hidden(true, 'krb5ConfPath')
      }
    },
    // 测试连接
    testConnect() {
      let _this = this
      _this.$refs.warehouseForm.validate((valid) => {
        if (valid) {
          _this.$refs.createdForm.$f.validate((valid) => {
            if (valid) {
              _this.handleConnect()
            } else {
              _this.sendMessage('非空项必填', 'warning')
              this.$emit('testConnectFinish')
              return false
            }
          })
        } else {
          _this.$refs.createdForm.$f.validate((valid) => {
            _this.sendMessage('非空项必填', 'warning')
            this.$emit('testConnectFinish')
            return false
          })
        }
      })
    },
    // 生成连接信息并测试
    handleConnect() {
      let params = this.getFormData()
      if (
        this.resType.indexOf('hive') != -1 ||
        this.resType.indexOf('hbase-huawei') != -1 ||
        (this.resType.indexOf('kafka') != -1 &&
          this.formCreate.linkType != '0')
      ) {
        this.getConnectInfoByFile(params, 'test')
      } else {
        this.isConnected(params)
      }
    },
    // 是否连接
    isConnected(params) {
      return new Promise((resolve, reject) => {
        isConnected(params)
          .then((response) => {
            let data = response.data || { status: 2, gmtModified: '' }
            const { status, gmtModified } = data
            this.form.status = status
            this.form.gmtModified = gmtModified

            if (status === 1) {
              this.sendMessage('数据仓库连接成功', 'success')
            } else {
              let message = response.message
                ? '数据仓库连接失败，失败原因：' + (response.message || '未知')
                : '数据仓库连接失败'
              this.sendMessage(message, 'error')
            }
            this.$emit('testConnectFinish')

            resolve(response)
          })
          .catch((error) => {
            this.$emit('testConnectFinish')
            reject(error)
          })
      })
    },
    // 提交表单
    submitForm() {
      let _this = this
      _this.$refs.warehouseForm.validate((valid) => {
        if (valid) {
          const api = _this.$refs.createdForm?.$f
          if (!api) {
            this.handleSaveDataResource()
            return true
          }
          api.validate((valid) => {
            if (valid) {
              this.handleSaveDataResource()
              return true
            } else {
              return false
            }
          })
        } else {
          const api = _this.$refs.createdForm?.$f
          if (!api) return false
          api.validate((valid) => {
            return false
          })
        }
      })
    },
    // 生成连接信息
    getConnectInfoByFile(params, type) {
      getConnectInfoByFile(params)
        .then((response) => {
          let param = { ...this.form }
          param.connectInfo = response.data
          if (type == 'save') {
            this.saveOrUpdateDataResource(param)
          } else if (type == 'test') {
            this.isConnected(param)
          }
        })
        .catch(() => {
          if (type == 'test') {
            this.$emit('testConnectFinish')
          }
        })
    },
    // 生成连接信息并保存数据源
    handleSaveDataResource() {
      let params = this.getFormData()
      if (
        this.resType.indexOf('hive') != -1 ||
        this.resType.indexOf('hbase-huawei') != -1 ||
        (this.resType.indexOf('kafka') != -1 &&
          this.formCreate.linkType != '0')
      ) {
        this.getConnectInfoByFile(params, 'save')
      } else {
        this.saveOrUpdateDataResource(params)
      }
    },
    // 表单数据获取
    getFormData() {
      // 基本信息
      let params = { ...this.form }
      // 连接信息
      let connectInfo = { ...this.formCreate }
      // jdbcUrl处理
      if (
        null != connectInfo &&
        undefined != connectInfo.jdbcUrl &&
        null != connectInfo.jdbcUrl
      ) {
        if (this.resType == 'clickhouse') {
          let jdbcUrlArray = []
          jdbcUrlArray.push(connectInfo.jdbcUrl)
          connectInfo.jdbcUrl = jdbcUrlArray
        } else {
          let jdbcUrlArray = connectInfo.jdbcUrl.split(',')
          connectInfo.jdbcUrl = jdbcUrlArray
        }
      }
      if (
        null != connectInfo &&
        undefined != connectInfo.projects &&
        null != connectInfo.projects
      ) {
        let projectsArray = connectInfo.projects.split(',')
        connectInfo.projects = projectsArray
      }
      // 文件参数处理
      if (
        this.resType.indexOf('hive') != -1 ||
        this.resType.indexOf('hbase-huawei') != -1 ||
        (this.resType.indexOf('kafka') != -1 &&
          this.formCreate.linkType != '0')
      ) {
        let formData = new FormData()
        let fileList = []
        for (let [key, value] of this.uploadMap) {
          if (value.length > 0) {
            connectInfo[key] = value[0]
            fileList.push(value[0])
            formData.append('fileList', value[0])
          }
        }
        params.connectInfo = JSON.stringify(connectInfo)
        formData.append('dataResourceInfo', JSON.stringify(params))
        return formData
      }
      if (this.resType == 'ftp' && connectInfo.ftpType) {
        params.purpose = parseInt(connectInfo.ftpType)
      }
      params.connectInfo = JSON.stringify(connectInfo)
      return params
    },
    // 数据源信息保存
    saveOrUpdateDataResource(params) {
      return new Promise((resolve, reject) => {
        saveOrUpdateDataResource(params)
          .then((response) => {
            resolve(response)
            this.sendMessage('保存成功', 'success')
            this.$emit('closeDialog', 'submit')
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
.warehouse-detail {
  .el-select {
    width: 100%;
  }
  .el-upload {
    display: block;
  }
  ._fc-upload .fc-upload-btn,
  ._fc-upload .fc-files {
    width: 100%;
    height: 30px;
    line-height: 30px;
    display: none;
  }
  ._fc-upload > div {
    display: block;
    height: 30px;
    width: 100%;
  }

  .el-icon-upload2:before {
    content: '选择文件';
    color: rgb(129, 133, 144) !important;
  }
}
</style>
