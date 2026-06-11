<template>
  <div class="tab-content">
    <div class="main-content">
      <div class="form-title">数据堆积设置</div>
      <div class="pushSet">
        <div class="btn-group">
          <simple-button
            buttonValue="删除"
            buttonType="deleteBut"
            @beforeDelete="beforeDelete"
            @handleDelete="del"
            style="margin-left: 10px"
          ></simple-button>
          <el-button
            :disabled="multipleSelection.length !== 1"
            plain
            size="small"
            @click="edit"
            >编辑</el-button
          >
          <simple-button
            buttonValue="新增"
            buttonType="defaultBut"
            @handleClick="add"
          ></simple-button>
        </div>
        <el-table
          :data="dataSoruce"
          class="table-lined"
          border
          tooltip-effect="light"
          style="width: 100%"
          :class="'dirtyDataTanle'"
          @selection-change="handleSelectionChange"
          v-loading="loading"
        >
          <el-table-column type="selection" width="40"></el-table-column>
          <el-table-column
            label="数据名称"
            prop="dataName"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="数据中心"
            prop="dataCenterName"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="数据仓库"
            prop="dataWarehouseName"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="启用状态"
            prop="isEnable"
            :formatter="
              (row) => {
                return row.isEnable == 'true' ? '是' : '否'
              }
            "
            align="center"
            min-width="150px"
          ></el-table-column>
          <el-table-column
            label="偏移量阈值(一般)"
            prop="yiban"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="偏移量阈值(警告)"
            prop="jinggao"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="偏移量阈值(严重)"
            prop="yanzhong"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="备注"
            prop="remark"
            align="center"
            min-width="150px"
          ></el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
      </div>
    </div>
    <el-dialog
      class="addDialog"
      :title="isEdit ? '编辑' : '新增'"
      v-model="dialogFormVisible"
    >
      <el-form :rules="rules" ref="form" :model="form" label-width="120px">
        <el-form-item label="数据名称 ：" prop="dataName">
          <el-input
            v-model="form.dataName"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <el-form-item label="数据中心：" prop="dataCenter">
          <el-select
            v-model="form.dataCenterID"
            @focus.stop="getDataCenter"
            @change="dataCenterChange"
            :loading="loadingSelect"
            filterable
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option
              v-for="item in dataCenterList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="数据仓库：" prop="dataWarehouse">
          <el-select
            v-model="form.dataWarehouseID"
            @focus.stop="getDataResource"
            @change="dataResourceChange"
            :loading="loadingSelect"
            filterable
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option
              v-for="item in dataResourceNameList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="主题名：" prop="consumTopic">
          <el-select
            v-model="form.consumTopic"
            @focus.stop="getProjects"
            :loading="loadingSelect"
            filterable
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option
              v-for="item in projectList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="消费组名：" prop="consumGroup">
          <el-input
            v-model="form.consumGroup"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>

        <el-form-item label="一般：" prop="yiban">
          <el-input
            v-model="form.yiban"
            size="small"
            autocomplete="off"
            type="number"
          ></el-input>
        </el-form-item>
        <el-form-item label="警告：" prop="jinggao">
          <el-input
            v-model="form.jinggao"
            size="small"
            autocomplete="off"
            type="number"
          ></el-input>
        </el-form-item>
        <el-form-item label="严重：" prop="yanzhong">
          <el-input
            v-model="form.yanzhong"
            size="small"
            autocomplete="off"
            type="number"
          ></el-input>
        </el-form-item>

        <el-form-item label="启用状态：" prop="isEnable">
          <el-radio v-model="form.isEnable" :label="true">是</el-radio>
          <el-radio v-model="form.isEnable" :label="false">否</el-radio>
        </el-form-item>
        <el-form-item label="备注 ：">
          <el-input
            v-model="form.remark"
            type="textarea"
            rows="3"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleOk">确 定</el-button>
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import SimpleButton from '@/components/commons/simplebutton'
import {
  getGeneralSetting,
  saveOrUpdateGeneralSetting,
  delPushSetting,
  getDataCenter,
  getDataResourceByDataCenterIdAndType,
  getDataResourceById,
  getProjects,
} from '@/api/resourceManage/generalManage'
import { type } from 'os'
export default {
  name: 'dataPiledMonitor',
  components: {
    'simple-button': SimpleButton,
  },
  created() {
    this.getSetting()
  },
  data() {
    return {
      loading: false,
      loadingOK: false,
      loadingSelect: false,
      dataSoruce: [],
      dialogFormVisible: false,
      multipleSelection: [], // 选中的数据
      isEdit: false,
      dataCenterList: [], // 数据中心列表
      dataResourceNameList: [], // 数据源列表
      projectList: [], // 项目（主题）列表
      form: {
        dataName: '', // 数据名称
        dataCenterID: '', // 数据中心
        dataCenterName: '', // 数据中心Id
        dataWarehouseID: '', // 数据仓库
        dataWarehouseName: '', // 数据仓库
        consumTopic: '', // 消费主题
        consumGroup: '', // 消费组名
        yiban: '', // 一般
        jinggao: '', // 警告
        yanzhong: '', // 严重
        isEnable: true, // 启用状态
        remark: '', // 备注
        connectInfo: '', // 数据源信息
      },
      rules: {
        dataName: {
          required: true,
          message: '请输入数据名称！',
          trigger: 'blur',
        },
        dataCenterID: {
          required: true,
          message: '请选择数据中心！',
          trigger: 'change',
        },
        dataWarehouseID: {
          required: true,
          message: '请选择数据仓库！',
          trigger: 'change',
        },
        consumTopic: {
          required: true,
          message: '请选择消费主题！',
          trigger: 'change',
        },
        consumGroup: {
          required: true,
          message: '请输入消费组名！',
          trigger: 'blur',
        },
        isEnable: {
          required: true,
          message: '启用状态必选！',
          trigger: 'blur',
        },
        yiban: {
          required: true,
          message: '请输入一般阈值(数字)！',
          trigger: 'blur',
        },
        jinggao: {
          required: true,
          message: '请输入警告阈值(数字)！',
          trigger: 'blur',
        },
        yanzhong: {
          required: true,
          message: '请输入严重阈值(数字)！',
          trigger: 'blur',
        },
      },
    }
  },
  methods: {
    getImageUrl,
    getSetting() {
      this.loading = true
      let params = {
        parentId: 'dataPiled',
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            this.loading = false
            const { data } = response
            this.dataSoruce = data
          })
          .catch((error) => {
            this.loading = false
            reject(error)
            $message({
              type: 'faile',
            })
          })
      })
    },
    initForm() {
      this.$refs.form && this.$refs.form.clearValidate()
      this.form = {
        dataName: '',
        dataCenter: '',
        dataCenterID: '',
        dataCenterName: '',
        dataWarehouseID: '',
        dataWarehouseName: '',
        consumTopic: '',
        consumGroup: '',
        yiban: '',
        jinggao: '',
        yanzhong: '',
        isEnable: true,
        remark: '',
        connectInfo: '',
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    add() {
      this.initForm()
      this.dialogFormVisible = true
    },
    edit() {
      this.initForm()
      if (this.multipleSelection.length !== 1) {
        this.$message.warning('请选择且只选择一条数据进行操作')
      } else {
        this.dialogFormVisible = true
        this.isEdit = true
        let row = this.multipleSelection[0]
        let isEnable = JSON.parse(row.isEnable)
        this.form = {
          ...this.multipleSelection[0],
          isEnable: isEnable,
        }
        this.getDataCenter()
        this.getDataResource()
      }
    },
    beforeDelete(callBack) {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },
    del() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.id).join(',')
      let params = {
        parentId: 'dataPiled',
        id: ids,
      }
      return new Promise((resolve, reject) => {
        delPushSetting(params)
          .then(() => {
            this.loading = false
            this.$message.success('删除成功')
            this.getSetting()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    handleOk(boolean, obj) {
      this.$refs.form.validate((valid) => {
        console.log(valid)
        if (valid) {
          this.handleSubmit()
        } else {
          return false
        }
      })
    },
    handleSubmit() {
      this.loadingOK = true
      let params = {
        parentId: 'dataPiled',
        name: this.form.dataName,
        treeType: '3',
        isActive: '1',
      }
      let thresholdValueAlarmPush = this.form
      console.log(thresholdValueAlarmPush)
      thresholdValueAlarmPush.isEnable = JSON.parse(this.form.isEnable)
      params.dataPiledSetting = thresholdValueAlarmPush
      return new Promise((resolve, reject) => {
        saveOrUpdateGeneralSetting(params)
          .then(() => {
            this.loadingOK = false
            this.$message.success('添加成功')
            this.getSetting()
            this.dialogFormVisible = false
          })
          .catch((error) => {
            this.loadingOK = false
            this.dialogFormVisible = false
            reject(error)
          })
      })
    },
    // 数据中心下拉数据
    getDataCenter() {
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getDataCenter()
          .then((response) => {
            this.dataCenterList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 数据中心change
    dataCenterChange(val) {
      console.log(val)
      let dataCenterName = this.dataCenterList.find(
        (item) => item.value == val
      ).label
      this.form.dataCenterName = dataCenterName
    },
    // 获取数据源名称下拉
    getDataResource() {
      if (!this.form.dataCenterID) return
      this.loadingSelect = true
      let params = {
        centerId: this.form.dataCenterID,
        resType: 'kafka',
      }
      return new Promise((resolve, reject) => {
        getDataResourceByDataCenterIdAndType(params)
          .then((response) => {
            this.dataResourceNameList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 数据源名称change
    dataResourceChange(val) {
      console.log(val)
      let dataSourceName = this.dataResourceNameList.find(
        (item) => item.value == val
      ).label
      this.form.dataWarehouseName = dataSourceName
      this.getDataResourceById(val)
    },
    getDataResourceById(resId) {
      if (!resId) return
      this.loadingSelect = true
      let params = {
        resId: resId,
      }
      return new Promise((resolve, reject) => {
        getDataResourceById(params)
          .then((response) => {
            this.form.connectInfo = response.data.connectInfo
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 项目信息下拉(主题列表)
    getProjects() {
      if (!this.form.dataWarehouseID) return
      this.loadingSelect = true
      let params = {
        resId: this.form.dataWarehouseID,
      }
      return new Promise((resolve, reject) => {
        getProjects(params)
          .then((response) => {
            this.projectList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.tab-content {
  .main-content {
    .form-title {
      height: 32px;
      line-height: 32px;
      color: #141736;
      font-size: 16px;
      font-weight: bold;
      vertical-align: middle;
      margin-left: 24px;
      margin-top: 15px;
      &::before {
        content: '';
        width: 3px;
        height: 16px;
        background-color: #00c2de;
        display: inline-block;
        vertical-align: middle;
        margin-right: 8px;
      }
    }
    .pushSet {
      padding: 0 30px;
      .btn-group {
        width: 100%;
        display: flex;
        flex-direction: row-reverse;
        margin-bottom: 8px;
      }
    }
  }
}
</style>

<style>
.addDialog .el-dialog {
  width: 600px;
  height: 560px;
  min-width: 560px;
  min-width: 600px;
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}

.addDialog .el-dialog__body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 40px 20px 20px;
}
</style>
