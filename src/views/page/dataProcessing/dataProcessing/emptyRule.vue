<template>
  <div class="page-dealwrapper" v-loading="loading">
    <div class="page-title">
      <div>空规则展示</div>
    </div>
    <div class="page-content">
      <div class="empty-rule">
        <el-form
          :rules="rules"
          ref="mapForm"
          :model="mapForm"
          label-width="160px"
          class="map-form"
        >
          <el-form-item label="源协议系统：" prop="sourceSystemId">
            <el-select
              v-model="mapForm.sourceSystemId"
              size="small"
              clearable
              filterable
              @change="sourceSystemIdChange"
            >
              <el-option
                v-for="item in systemList"
                :key="item.sysId"
                :value="item.sysId"
                :label="item.sysChiName"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item
            label="源协议中文名称："
            prop="sourceId"
            v-if="mapForm.sourceSystemId"
          >
            <el-select
              v-model="mapForm.sourceId"
              size="small"
              clearable
              filterable
              @change="sourceIdChange"
            >
              <el-option
                v-for="item in sourceList"
                :key="item.objGuid"
                :value="item.objGuid"
                :label="`${item.objChiName}（${item.objEngName}）`"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="目标协议系统：" prop="resourceSystemId">
            <el-select
              v-model="mapForm.resourceSystemId"
              size="small"
              clearable
              filterable
              @change="resourceSystemIdChange"
            >
              <el-option
                v-for="item in systemList"
                :key="item.sysId"
                :value="item.sysId"
                :label="item.sysChiName"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item
            label="目标协议中文名称："
            prop="resourceId"
            v-if="mapForm.resourceSystemId"
          >
            <el-select
              v-model="mapForm.resourceId"
              size="small"
              clearable
              filterable
            >
              <el-option
                v-for="item in resourceList"
                :key="item.objGuid"
                :value="item.objGuid"
                :label="`${item.objChiName}（${item.objEngName}）`"
              ></el-option>
            </el-select>
          </el-form-item>

          <div class="btn-item">
            <el-button size="small" plain @click="submitForm('mapForm')"
              >建立映射</el-button
            >
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import {
  getSysEnum,
  getSource,
  createInputObjectRelate,
  getOutputObjectListBySysApi,
  getsourceVendorListsApi,
} from '@/api/dataProcessing/dataProcessing'
import isEqual from 'lodash/isEqual'

export default {
  name: 'emptyRule',
  data() {
    return {
      isFrom: false,
      loading: false,
      mapForm: {
        iObjEnName: '',
        oObjEnName: '',
        sourceSystemId: '',
        sourceId: '',
        sourceVendorId: '',
        resourceSystemId: '',
        resourceId: '',
        sourceSystemName: '',
        sourceVendorName: '',
        resourceSystemName: '',
      },
      // mapForm: {},
      rules: {
        sourceSystemId: [
          { required: true, message: '请选择源协议系统', trigger: 'change' },
        ],
        sourceId: [
          { required: true, message: '请选择源协议名称', trigger: 'change' },
        ],
        sourceVendorId: [
          {
            required: true,
            message: '请选择源协议来源厂商',
            trigger: 'change',
          },
        ],
        resourceSystemId: [
          { required: true, message: '请选择目标协议系统', trigger: 'change' },
        ],
        resourceId: [
          { required: true, message: '请选择目标协议名称', trigger: 'change' },
        ],
      },
      allLists: {},
      mapId: '',
      systemList: [], //源协议系统
      sourceList: [], //源协议名称
      sourceVendorList: [], //源协议来源厂商
      resourceList: [], //目标协议名称

      loadFlag: true, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息
    }
  },
  watch: {},
  computed: {},
  created() {
    this.getInitPage()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getInitPage()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    getInitPage() {
      // 外部页面进入,,,执行回调
      console.log(this.$route.query)
      this.isFrom =
        this.$route.query.inSourceSystem &&
        this.$route.query.inSourceSystem != ''
      console.log(this.isFrom)
      // 判断源协议系统是否存在
      if (this.isFrom) {
        console.log('判断源协议系统是否存在')
        this.iframeInSourceSystem()
      }
      // 判断目标协议系统是否存在
      let outSourceSystem =
        this.$route.query.outSourceSystem &&
        this.$route.query.outSourceSystem !== ''
      console.log(outSourceSystem)
      if (outSourceSystem) {
        console.log('判断目标协议系统是否存在')
        this.iframeOutSourceSystem()
        return
      }
      this.getSystemList()
    },

    async iframeInSourceSystem() {
      let SystemListdata = await this.getSystemList()
      let sourceisExited = this.isExited(
        SystemListdata,
        this.$route.query.inSourceSystem,
        'sysId'
      )
      if (!sourceisExited) {
        this.$message.error('源协议系统不存在')
      } else {
        this.mapForm.sourceSystemId = Number(this.$route.query.inSourceSystem)
        // 判断源协议名称是否存在
        if (this.$route.query.inTableName) {
          let SourceListsdata = await this.getSourceLists()
          let isExitedname = this.isExited(
            SourceListsdata,
            this.$route.query.inTableName,
            'objEngName'
          )
          if (!isExitedname) {
            return this.$message.error('源协议中文名称不存在')
          }
          this.mapForm.sourceId =
            this.getProtocolId(
              'sourceList',
              'objEngName',
              'objGuid',
              this.$route.query.inTableName
            ) || ''
        }
      }
    },
    async iframeOutSourceSystem() {
      let data = await this.getSystemList()
      let isoutSourceSystem = this.isExited(
        data,
        this.$route.query.outSourceSystem,
        'sysId'
      )

      if (!isoutSourceSystem) {
        return this.$message.error('目标协议系统不存在')
      }
      this.mapForm.resourceSystemId = Number(this.$route.query.outSourceSystem) //目标协议系统id
      if (!this.$route.query.outTableName) {
        return
      }
      let BySysData = await this.getOutputObjectListBySys()
      let isExited = this.isExited(
        BySysData,
        this.$route.query.outTableName,
        'objEngName'
      )
      if (!isExited) {
        return this.$message.error('目标协议中文名称不存在')
      }
      this.mapForm.resourceId =
        this.getProtocolId(
          'resourceList',
          'objEngName',
          'objGuid',
          this.$route.query.outTableName
        ) || ''
    },
    isExited(data, param, id) {
      let isExited
      data.map((item) => {
        if (param == item[id]) {
          isExited = true
        }
      })
      return isExited
    },
    // 源协议系统change事件
    sourceSystemIdChange(val) {
      if (val) {
        // 查询源协议名称列表
        this.getSourceLists()
      }
      // 清空源协议系统，源协议名称和来源厂商都要清除
      this.mapForm.sourceId = ''
      this.mapForm.sourceVendorId = ''
    },
    // 源协议名称change事件
    sourceIdChange(val) {
      if (val) {
        // 查询源协议来源厂商列表
        this.getsourceVendorLists()
      }
      // 清空源协议名称，来源厂商要清除
      this.mapForm.sourceVendorId = ''
    },
    //目标协议系统change事件
    resourceSystemIdChange(val) {
      if (val) {
        // 查询目标协议名称列表
        this.getOutputObjectListBySys()
      }
      // 清空目标协议系统，目标协议名称要清除
      this.mapForm.resourceId = ''
    },
    // 获取源协议系统
    getSystemList() {
      return new Promise((resolve, reject) => {
        getSysEnum()
          .then((res) => {
            this.systemList = res.data
            resolve(this.systemList)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 获取源协议名称
    getSourceLists() {
      console.log(this.mapForm)
      console.log(this.mapForm.sourceSystemId)
      let params = {
        sysId: this.mapForm.sourceSystemId,
      }
      return new Promise((resolve, reject) => {
        getSource(params)
          .then((res) => {
            this.sourceList = res.data
            resolve(this.sourceList)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 获取源协议来源厂商
    getsourceVendorLists() {
      let params = {
        sysId: this.mapForm.sourceSystemId,
        objName: this.getProtocolName(
          'sourceList',
          'objGuid',
          'objEngName',
          this.mapForm.sourceId
        ),
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        getsourceVendorListsApi(params)
          .then((res) => {
            this.sourceVendorList = res.data
            resolve(this.sourceVendorList)
          })
          .catch(() => {
            reject()
          })
      })
    },
    // 获取目标协议名称
    getOutputObjectListBySys() {
      let params = {
        sysId: this.mapForm.resourceSystemId,
      }
      return new Promise((resolve, reject) => {
        getOutputObjectListBySysApi(params)
          .then((res) => {
            this.resourceList = res.data || []
            resolve(this.resourceList)
          })
          .catch(() => {
            reject()
          })
      })
    },
    // 根据协议id获取英文名称
    getProtocolName(list, form, to, id) {
      let proName
      this[list].map((item) => {
        if (id == item[form]) {
          proName = item[to]
        }
      })
      return proName
    },
    // 根据协议英文名称获取id
    getProtocolId(list, form, to, name) {
      let proId
      this[list].map((item) => {
        if (name == item[form]) {
          proId = item[to]
        }
      })
      return proId
    },
    // 根据协议英文名称获取数据
    getProtocolObj(list, value) {
      let obj = {}
      this[list].map((item) => {
        if (value === item.objGuid) {
          obj = {
            value: item.objEngName,
            label: item.objChiName,
          }
        }
      })
      return obj
    },
    // 点击创建映射按钮
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('submit!')
          this.getCreatProtocolMap()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 发送创建映射请求
    getCreatProtocolMap() {
      const iObjEnNameMap = this.getProtocolObj(
        'sourceList',
        this.mapForm.sourceId
      )
      const oObjEnNameMap = this.getProtocolObj(
        'resourceList',
        this.mapForm.resourceId
      )
      const params = {
        iObjSysId: this.mapForm.sourceSystemId,
        iObjEnName: iObjEnNameMap.value,
        // iObjSourceId: this.mapForm.sourceVendorId,
        // 源协议来源厂商默认全部
        iObjSourceId: 0,
        oObjSysId: this.mapForm.resourceSystemId,
        oObjEnName: oObjEnNameMap.value,
      }
      this.loading = true
      createInputObjectRelate(params)
        .then((res) => {
          this.loading = false

          this.$confirm(
            `${res.data.resDescribe}，请点击‘确定’按钮返回数据处理首页，查看映射详情`,
            '创建映射',
            {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'info',
              closeOnClickModal: false,
            }
          ).then(() => {
            this.$router.push({
              name: 'dataProcessing',
              query: {
                sourceId: iObjEnNameMap.label,
                resourceId: oObjEnNameMap.label,
              },
            })
          })
        })
        .catch((err) => {})
    },
    goBack() {
      this.$router.push({
        name: 'dataProcessing',
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.empty-rule {
  padding: 20px;
  .map-form {
    .el-select {
      width: 240px;
    }
  }
  .btn-item {
    padding-top: 20px;
  }
}
</style>
