<template>
  <div class="dialog-quote">
    <div class="mb-m">
      <el-form
        ref="adapteForm"
        :model="adapteFormData"
        size="small"
        label-width="200px"
      >
        <el-form-item
          label="选择原始数据字典："
          prop="dictionaryId"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-select
            v-model="adapteFormData.dictionaryId"
            filterable
            size="small"
            placeholder
            style="width: 260px"
            @change="changeFn"
          >
            <el-option
              v-for="(item, index) in dictionaryList"
              :key="index"
              :label="item.label"
              :value="item.id"
            ></el-option>
          </el-select>
          <el-button
            plain
            @click="openDictionary"
            :disabled="adapteFormData.dictionaryId == ''"
            style="margin-left: 10px"
            >查看字典</el-button
          >
        </el-form-item>
        <el-form-item
          label="原始数据对应列："
          prop="srcColumnEngName"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-select
            v-model="adapteFormData.srcColumnEngName"
            filterable
            size="small"
            placeholder
            style="width: 260px"
            @change="changeFn"
          >
            <el-option
              v-for="(item, index) in columnList"
              :key="index"
              :label="item.columnChiName"
              :value="item.columnEngName"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="目标数据对应列："
          prop="targetColumnEngName"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-select
            v-model="adapteFormData.targetColumnEngName"
            filterable
            size="small"
            placeholder
            style="width: 260px"
            @change="changeFn"
          >
            <el-option
              v-for="(item, index) in columnList"
              :key="index"
              :label="item.columnChiName"
              :value="item.columnEngName"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="未适配数据：">
          <el-radio-group
            v-model="adapteFormData.notAdaptedHandle.handleType"
            @change="handleTypeChange"
          >
            <el-radio label="0">清空</el-radio>
            <el-radio label="1">原样输出</el-radio>
            <el-radio label="2">
              转换成指定值
              <el-input
                v-model="adapteFormData.notAdaptedHandle.assignedValue"
                :disabled="adapteFormData.notAdaptedHandle.handleType != 2"
                placeholder
                style="width: 100px; margin-left: 5px"
              ></el-input>
            </el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <el-table
        ref="adapteMultipleTable"
        :data="adapteTable"
        height="300px"
        @sort-change="sortChange"
        border
        size="mini"
        tooltip-effect="light"
        class="table-lined"
        style="width: 100%"
      >
        <el-table-column
          prop="srcCode"
          sortable="custom"
          label="原值"
          show-overflow-tooltip
          align="center"
        ></el-table-column>
        <el-table-column
          prop="dstCode"
          sortable="custom"
          label="转换后的值"
          show-overflow-tooltip
          align="center"
        ></el-table-column>
      </el-table>

      <el-pagination
        @size-change="adapteHandleSizeChange"
        @current-change="adapteHandleCurrentChange"
        style="text-align: right; margin-top: 10px"
        :current-page="adaptePage.currentpage"
        :page-size="adaptePage.pagesize"
        :page-sizes="adaptePage.sizes"
        :total="adaptePage.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>

    <div class="dialog-footer">
      <el-button plain @click="closeDialog">取 消</el-button>
      <el-button @click="clearFn" type="warning">清 空</el-button>
      <el-button type="primary" @click="saveDialog">提 交</el-button>
    </div>
    <!-- 查看字典 -->
    <el-dialog
      :title="dictionaryTitle"
      v-model="dictionaryVisible"
      width="660px"
      :append-to-body="true"
      :close-on-click-modal="false"
    >
      <div>
        <el-table
          :data="allAdapteTable"
          height="60vh"
          border
          size="mini"
          tooltip-effect="light"
          class="table-lined"
          style="width: 100%"
        >
          <el-table-column
            prop="codeValValue"
            label="原始代码"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="codeValText"
            label="原始代码名称"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="standardCodeValValue"
            label="标准代码"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="standardCodeValText"
            label="标准代码名称"
            show-overflow-tooltip
          ></el-table-column>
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
        ></el-pagination>
      </div>
    </el-dialog>
  </div>
</template>

<script>
const DefaultPageData = {
  currentpage: 1,
  pagesize: 20,
  sizes: [10, 20, 30, 50, 100],
  total: 0,
}
import {
  getDictionaryList,
  getDictionaryColumns,
  getPageDataByDictionaryCondition,
  getAdapterFieldList,
  saveAdapterDictionaryRules,
  deleteAdapterDictionaryRules,
} from '@/api/dataProcessing/creatMap'

import cloneDeep from 'lodash/cloneDeep'
export default {
  name: 'adaptDialog',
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
      loading: false,
      isShow: this.dialogVisible,
      adapteFormData: {
        transformType: '',
        dictionaryId: '',
        srcColumnEngName: '',
        targetColumnEngName: '',
        notAdaptedHandle: {
          handleType: '0',
          assignedValue: '',
        },
        userDefined: [],
      },
      dictionaryList: [],
      columnList: [], // 原始/目标数据对应列
      sortOrder: '',
      sortName: '',
      adapteTable: [],
      allAdapteTable: [],
      dictionaryVisible: false,
      dictionaryTitle: '',
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      adaptePage: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      guid: '',
    }
  },
  created() {
    this.setPageData()
    this.initData()
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.adapteTable = []
        this.adapteFormData = {
          transformType: '',
          dictionaryId: '',
          srcColumnEngName: '',
          targetColumnEngName: '',
          notAdaptedHandle: {
            handleType: '0',
            assignedValue: '',
          },
          userDefined: [],
        }

        this.setPageData()
        this.initData()
      }
    },
  },
  methods: {
    clearFn() {
      this.$confirm('是否继续清空操作?', '清空', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      }).then(() => {
        this.adapteTable = []
        this.adapteFormData = {
          transformType: '',
          dictionaryId: '',
          srcColumnEngName: '',
          targetColumnEngName: '',
          notAdaptedHandle: {
            handleType: '0',
            assignedValue: '',
          },
          userDefined: [],
        }

        this.adaptePage.currentpage = 1
        this.adaptePage.total = 0

        let params = {
          guid: this.guid,
          iofrGuid: this.dialogObj.iofrGuid,
          iorGuid: this.dialogObj.iorGuid,
          id: this.adapteFormData.dictionaryId,
          originVal: this.adapteFormData.srcColumnEngName,
          targetVal: this.adapteFormData.targetColumnEngName,
          adapterType: this.adapteFormData.notAdaptedHandle.handleType,
          assignedValue: this.adapteFormData.notAdaptedHandle.assignedValue,
        }

        this.deleteAdapterDictionaryRulesFn(params)
      })
    },
    deleteAdapterDictionaryRulesFn(params) {
      deleteAdapterDictionaryRules(params)
        .then((response) => {
          this.$message({
            type: 'success',
            message: '清空成功!',
          })
          this.$refs.adapteForm && this.$refs.adapteForm.resetFields()
          this.$refs.adapteForm && this.$refs.adapteForm.clearValidate()
          this.initData()
          this.$emit('change', false, 'quote')
        })
        .catch((error) => {})
    },
    /**
     * @description 初始化分页数据
     */
    setPageData() {
      this.page = cloneDeep(DefaultPageData)
      this.adaptePage = cloneDeep(DefaultPageData)
    },
    /**
     * @description 初始化数据
     */
    async initData() {
      this.$refs.adapteForm && this.$refs.adapteForm.clearValidate()
      await this.getDictionaryList()
      await this.getDictionaryColumns()
      await this.getAdapterFieldList()
    },
    getDictionaryList() {
      let params = {
        content: '',
      }
      return new Promise((resolve, reject) => {
        getDictionaryList(params)
          .then((response) => {
            this.dictionaryList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDictionaryColumns() {
      return new Promise((resolve, reject) => {
        getDictionaryColumns()
          .then((response) => {
            this.columnList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    handleTypeChange(val) {
      if (val != 2) {
        this.adapteFormData.notAdaptedHandle.assignedValue = ''
      }
      this.changeFn()
    },
    changeFn() {
      // this.$nextTick(() => {
      //   const { dictionaryId, srcColumnEngName, targetColumnEngName } = this.adapteFormData
      //   if (dictionaryId && srcColumnEngName && targetColumnEngName) {
      //     this.page.currentpage = 1;
      //     this.getAdapterFieldList();
      //   }
      // });
      this.$emit('change', true, 'quote')
    },
    openDictionary() {
      this.page = cloneDeep(DefaultPageData)
      this.dictionaryVisible = true
      this.dictionaryTitle = this.dictionaryList.filter(
        (item) => item.id === this.adapteFormData.dictionaryId
      )[0].label
      this.getDataByDictionaryId()
    },

    // 查看字典
    getDataByDictionaryId() {
      let params = {
        dictionaryId: this.adapteFormData.dictionaryId,
        pageSize: this.page.pagesize,
        pageNo: this.page.currentpage,
        sortName: '',
        sortOrder: '',
      }
      return new Promise((resolve, reject) => {
        getPageDataByDictionaryCondition(params)
          .then((response) => {
            if (!response.data) return
            this.allAdapteTable = [...response.data.list]
            this.page.total = response.data.total

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 适配信息列表
    getAdapterFieldList() {
      let params = {
        iofrGuid: this.dialogObj.iofrGuid,
        iorGuid: this.dialogObj.iorGuid,
        pageSize: this.adaptePage.pagesize,
        pageNo: this.adaptePage.currentpage,
        sortColName: this.sortName,
        sortOrder: this.sortOrder,
      }

      return new Promise((resolve, reject) => {
        getAdapterFieldList(params)
          .then((response) => {
            if (!response.data || !response.data.adapterInfoVOPage) return

            this.guid = response.data.guid
            const { list, total } = response.data.adapterInfoVOPage
            this.adapteTable = list
            this.adaptePage.total = total
            this.setAdapteFormData(response.data)

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**
     * @description 返回过滤后的对象
     * @param {Array} list 过滤数据
     * @param {String} value 对应的值
     * @param {String} key 对应的key
     */
    getItemFromArr(list, value, key) {
      return list.find((item) => item[key] === value)
    },
    /**
     * @description 设置表单的值
     * @param {Object} data 接口返回的数据
     */
    setAdapteFormData(data) {
      const {
        adapterType,
        assignedValue,
        label,
        originChiName,
        targetChiName,
      } = data

      const dictionary = this.getItemFromArr(
        this.dictionaryList,
        label,
        'label'
      ) //原始数据字典ID label
      if (dictionary) this.adapteFormData.dictionaryId = dictionary.id

      const originCh = this.getItemFromArr(
        this.columnList,
        originChiName,
        'columnChiName'
      )
      if (originCh)
        this.adapteFormData.srcColumnEngName = originCh.columnEngName // 原始数据对应列 originChiName

      const targetCh = this.getItemFromArr(
        this.columnList,
        targetChiName,
        'columnChiName'
      )
      if (targetCh)
        this.adapteFormData.targetColumnEngName = targetCh.columnEngName // 目标数据对应列 targetChiName

      this.adapteFormData.notAdaptedHandle.handleType = `${adapterType}` // 未适配数据类型,0: 清空,1：原样输出，2：转换成指定值 adapterType
      this.adapteFormData.notAdaptedHandle.assignedValue =
        adapterType === 2 ? assignedValue : '' // assignedValue
    },
    // 查看字典分页
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getDataByDictionaryId()
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getDataByDictionaryId()
    },
    // 原值、转换后的值分页
    adapteHandleSizeChange(val) {
      this.adaptePage.pagesize = val
      this.getAdapterFieldList()
    },
    adapteHandleCurrentChange(val) {
      this.adaptePage.currentpage = val
      this.getAdapterFieldList()
    },
    sortChange(data) {
      this.sortName = data.prop
      this.sortOrder = data.order === 'ascending' ? 'asc' : 'desc'
      // 重新获取列表
      this.getAdapterFieldList()
    },

    saveDialogFn() {
      let params = {
        iofrGuid: this.dialogObj.iofrGuid,
        iorGuid: this.dialogObj.iorGuid,
        id: this.adapteFormData.dictionaryId,
        originVal: this.adapteFormData.srcColumnEngName,
        targetVal: this.adapteFormData.targetColumnEngName,
        adapterType: this.adapteFormData.notAdaptedHandle.handleType,
        assignedValue: this.adapteFormData.notAdaptedHandle.assignedValue,
      }
      return new Promise((resolve, reject) => {
        saveAdapterDictionaryRules(params)
          .then((response) => {
            this.$message({
              type: 'success',
              message: '提交成功!',
            })
            this.initData()
            this.$emit('change', false, 'quote')

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    saveDialog() {
      this.$refs.adapteForm.validate((valid) => {
        if (valid) {
          this.saveDialogFn()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    closeDialog() {
      this.sortName = ''
      this.sortOrder = ''
      this.adapteTable = []
      this.adapteFormData.dictionaryId = ''
      this.adapteFormData.srcColumnEngName = ''
      this.adapteFormData.targetColumnEngName = ''
      this.adapteFormData.notAdaptedHandle.handleType = '0'
      this.adapteFormData.notAdaptedHandle.assignedValue = ''
      this.$refs.adapteMultipleTable &&
        this.$refs.adapteMultipleTable.clearSort()
      this.$refs.adapteForm && this.$refs.adapteForm.clearValidate()
      this.isShow = false
      this.$emit('hideDialog', false)
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-quote {
  :deep(.el-form-item){
    margin-bottom: 20px !important;
  }
}
</style>
