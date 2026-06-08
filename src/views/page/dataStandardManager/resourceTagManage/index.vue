<template>
  <div class="resource-tag-container">
    <div class="tree-bar">
      <div class="top-search">
        <el-input
          placeholder="请输入关键字搜索"
          size="small"
          clearable
          v-model.trim="filterText"
          @keyup.enter.native="searchVal"
          :prefix-icon="ElIconSearch"
          style="width: 210px"
        ></el-input>
      </div>
      <el-tree
        v-if="treeData.length > 0"
        ref="nodeTree"
        class="custom-tree"
        :data="treeData"
        :highlight-current="true"
        :props="defaultProps"
        node-key="id"
        @node-click="handleNodeClick"
        default-expand-all
        :filter-node-method="filterNode"
      >
        <template #default="{ node }">
          <div class="tree-content">
          <img
            v-if="node.level == 1"
            src="@/assets/image/icon-datacenter.png"
            alt
            class="img-icon"
          />
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
      <div v-else class="no-tree">
        <el-empty
          :image-size="200"
          :image="getImageUrl('@/assets/image/notree.png')"
        ></el-empty>
      </div>
    </div>
    <div class="content-right">
      <div class="handle-area mb-m">
        <simple-search
          ref="simpleSearch"
          class="handle-area-item"
          @suggestions="resourceNameSuggestions"
          placehodlerContent="请输入标签名称关键字"
          @search="search"
          @handleEnterKey="search"
          :disabled="disabledQuery"
        ></simple-search>
        <div class="handle-area-item">
          <el-button
            plain
            size="small"
            @click="addResourceTag"
            :disabled="disabledAdd"
            >新增</el-button
          >
          <simple-button
            style="margin: 0 10px"
            buttonValue="导入"
            buttonType="importBut"
            :uploadUrl="uploadAction"
            @fileUploadSuccess="fileUploadSuccess"
            :disabled="disabledAdd"
          ></simple-button>
          <el-button
            plain
            size="small"
            @click="openExport"
            :disabled="disabledQuery"
            >导出</el-button
          >
          <el-button plain size="small" @click="templateDownload"
            >模板下载</el-button
          >
        </div>
      </div>
      <div class="table-list">
        <baseTable
          ref="myTable"
          :rowEditable="true"
          :rowDeletable="true"
          :frontPagination="true"
          :columns="columns"
          :data="resourceTagTableList"
          :pager="pager"
          :loading="loading"
          :height="tableHeight"
          @handleOneRowEdit="handleOneRowEdit"
          @handleOneRowDelete="handleOneRowDelete"
          @filterChange="filterChange"
          @sortChangeTable="sortChangeTable"
          :disabled-edit="disabledEdit"
          :disabled-query="disabledQuery"
          :disabled-del="disabledDel"
        ></baseTable>
      </div>
    </div>
    <el-dialog
      :title="dialogTitle"
      v-model="dialogVisible"
      :close-on-click-modal="false"
      @close="closeDialogVisible"
      width="500px"
    >
      <el-form
        :model="dialogForm"
        :rules="dialogRules"
        ref="dialogForm"
        size="small"
        label-width="150px"
        class="dialog-form"
      >
        <el-form-item label="标签类型：" prop="labelLevel">
          <el-select
            v-model="dialogForm.labelLevel"
            placeholder="请选择标签类型"
            style="width: 220px"
            :disabled="labelLevelDisabled"
            @change="getLabelCodeByLevelChange(dialogForm.labelLevel)"
          >
            <el-option
              v-for="(item, index) in labelLevelOptions"
              :key="index"
              :label="item.name"
              :value="Number(item.id)"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="标签名称：" prop="labelName">
          <el-input
            v-model="dialogForm.labelName"
            style="width: 220px"
          ></el-input>
        </el-form-item>
        <el-form-item label="标签代码值：" prop="labelCode">
          <el-input
            v-model="dialogForm.labelCode"
            style="width: 220px"
            :disabled="labelCodeDisabled"
          ></el-input>
        </el-form-item>
        <el-form-item label="常用组织分类：" prop="classId">
          <el-select
            v-model="dialogForm.classId"
            placeholder="请选择常用组织分类"
            style="width: 220px"
          >
            <el-option
              v-for="(item, index) in classIdOptions"
              :key="index"
              :label="item.name"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="修订人：" prop="author">
          <el-input
            v-model="dialogForm.author"
            style="width: 220px"
            :disabled="authorDisabled"
          ></el-input>
        </el-form-item>
        <el-form-item label="修订时间：" prop="modDateStr">
          <el-input
            v-model="dialogForm.modDateStr"
            style="width: 220px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="标签说明：" prop="labelDescribe">
          <el-input
            type="textarea"
            v-model="dialogForm.labelDescribe"
            style="width: 220px"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialogVisible">取 消</el-button>
        <el-button type="primary" @click="submitForm('dialogForm')"
          >保 存</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  getLabelTreeData,
  getLabelManageData,
  getLabelTypeList,
  getClassidTypeList,
  delLabelById,
  downloadLabelsTableExcel,
  exportLabelsErrorMessage,
  downloadTemplateExcel,
  addUpdateLabelManageData,
  getLabelCodeByLevel,
  checkLabelCodeIsExist,
} from '@/api/resourceTagManage'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import BaseUrl from '@/utils/baseUrl'

export default {
  data() {
    var checkLabelCode = (rule, value, callback) => {
      if (
        this.dialogForm.labelLevel == null ||
        this.dialogForm.labelLevel == ''
      ) {
        callback(new Error('请先选择标签类型'))
      }
      if (!value) {
        callback(new Error('请输入标签代码值'))
      } else {
        let patrn = /^[0-9]\d*$/
        let vlueLengthIs4 = patrn.test(value) && value.length == 4
        // 标签代码值第一位与标签类型代码相等
        let flag = value.slice(0, 1) == this.dialogForm.labelLevel
        if (!(flag && vlueLengthIs4)) {
          callback(new Error('请输入4位数字，且第一位和标签类型匹配'))
        } else {
          callback()
        }
      }
    }
    var checkLabelName = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入标签名称'))
      } else {
        let patrn = /[`~!@#$%^&*()_+<>?:"{}|,.\\\-\=\/;'[\]]/im
        if (patrn.test(value)) {
          callback(new Error('您输入的标签名称含有非法字符'))
        } else {
          callback()
        }
      }
    }
    return {
      uploadAction: BaseUrl.importLabelsTableExcelUrl,
      filterText: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      resourceTagTableList: [],
      columns: [
        {
          show: true,
          prop: 'labelName',
          label: '标签名称',
          sortable: 'custom',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'labelLevelStr',
          label: '标签类型',
          sortable: 'custom',
          filters: [],
          columnKey: 'labelLevelStr',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'labelCode',
          label: '标签代码',
          sortable: 'custom',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'classIdStr',
          label: '常用组织分类',
          sortable: 'custom',
          filters: [],
          columnKey: 'classIdStr',
          minWidth: '150',
          align: 'left',
        },
        {
          show: true,
          prop: 'labelDescribe',
          label: '标签说明',
          minWidth: '200',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableCount',
          label: '关联数据',
          sortable: 'custom',
          minWidth: '120',
          align: 'left',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      dialogTitle: '新增',
      dialogVisible: false,
      labelLevelOptions: [],
      classIdOptions: [],
      dialogForm: {
        labelLevel: '', // 标签类型
        labelName: '', // 标签名称
        labelCode: '', // 标签代码
        classId: '', // 常用组织分类
        author: '', //修订人
        modDateStr: '', // 修订时间
        labelDescribe: '', //标签说明
      },
      dialogRules: {
        labelLevel: [
          { required: true, message: '请选择标签类型', trigger: 'change' },
        ],
        labelName: [
          { required: true, validator: checkLabelName, trigger: 'blur' },
        ],
        labelCode: [
          { required: true, validator: checkLabelCode, trigger: 'blur' },
        ],
        classId: [
          { required: true, message: '请选择常用组织分类', trigger: 'change' },
        ],
      },
      treeId: '',
      searchName: '',
      sortOrder: 'desc',
      sort: '',
      labelLevelStrFilter: [],
      classIdStrFilter: [],
      labelLevelDisabled: false,
      labelCodeDisabled: false,
      authorDisabled: false,
      handleType: 'add',
      ElIconSearch,
    }
  },
  name: 'resourceTagManage',
  components: {
    SimpleButton,
    baseTable,
    SimpleSearch,
  },
  mounted() {
    this.getLabelTypeList()
    this.getClassidTypeList()
    this.getLabelTreeData()
    this.getLabelManageData()
  },
  methods: {
    getImageUrl,
    /** 获取标签代码值 */
    getLabelCodeByLevelChange(val) {
      let params = {
        level: val,
      }
      getLabelCodeByLevel(params).then((response) => {
        this.dialogForm.labelCode = response.data
      })
    },
    /** 获取列表 */
    getLabelManageData() {
      let params = {
        treeId: this.treeId,
        searchName: this.searchName,
        sortOrder: this.sortOrder,
        sort: this.sort,
        labelLevelStrFilter: this.labelLevelStrFilter,
        classIdStrFilter: this.classIdStrFilter,
      }
      this.loading = true
      getLabelManageData(params).then((response) => {
        this.loading = false
        this.resourceTagTableList = response.data.tableList
        this.pager.total = response.data.tableList.length
        this.columns.forEach((element) => {
          if (element.columnKey == 'labelLevelStr') {
            element.filters = response.data.labelLevelFilter
          } else if (element.columnKey == 'classIdStr') {
            element.filters = response.data.classIdsFilter
          }
        })
      })
    },
    /** 表格过滤 */
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 标签类型
      if (row === 'labelLevelStr') {
        this.labelLevelStrFilter = filters.labelLevelStr
      } else if (row === 'classIdStr') {
        // 常用组织分类
        this.classIdStrFilter = filters.classIdStr
      }
      this.getLabelManageData()
    },
    /** 表格排序 */
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.getLabelManageData()
    },
    /** 获取标签类型下拉菜单 */
    getLabelTypeList() {
      getLabelTypeList().then((response) => {
        this.labelLevelOptions = response.data || []
      })
    },
    /** 获取常用组织分类下拉菜单 */
    getClassidTypeList() {
      getClassidTypeList().then((response) => {
        this.classIdOptions = response.data || []
      })
    },
    /** 获取左侧树  */
    getLabelTreeData() {
      getLabelTreeData().then((response) => {
        this.treeData = response.data || []
      })
    },
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    searchVal() {
      this.$refs.nodeTree.filter(this.filterText)
    },
    handleNodeClick(data) {
      console.log(data)
      this.pager.pageNo = 1
      this.clearAllFliter()
      this.treeId = data.id
      this.getLabelManageData()
    },
    clearAllFliter() {
      this.searchName = ''
      this.sortOrder = 'desc'
      this.sort = ''
      this.labelLevelStrFilter = []
      this.classIdStrFilter = []
      this.$refs.simpleSearch.clearInputVal()
      this.$refs.myTable.clearAllCondition()
    },
    /** 新增 */
    addResourceTag() {
      this.handleType = 'add'
      this.dialogVisible = true
      this.dialogTitle = '新增'
      let timeToday = parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}')
      this.dialogForm.modDateStr = timeToday
      this.dialogForm.author = sessionStorage.getItem('userName') || ''
    },
    /** 导入成功 */
    fileUploadSuccess(respones) {
      this.loading = true
      let status = respones.status
      if (status === 1) {
        let param = respones.data
        // this.$message.info("文件导入成功，有"+ param.length+ "条数据导入失败")
        this.getLabelTreeData()
        this.clearAllFliter()
        this.treeId = ''
        this.getLabelManageData()
        this.$message.info(param)
        // if(param.length>0){
        //     return new Promise((resolve, reject) => {
        //     exportLabelsErrorMessage(
        //       param
        //     ).then(response => {
        //       resolve(response);
        //       const blob = new Blob([response], {type: "application/binary;charset=utf-8"});
        //       let fileName = "数据资源标签管理信息错误数据文件.xlsx";
        //       const elink = document.createElement('a');
        //       elink.download = fileName;
        //       elink.style.display = 'none';
        //       elink.href = URL.createObjectURL(blob);
        //       document.body.appendChild(elink);
        //       elink.click();
        //       URL.revokeObjectURL(elink.href);
        //       document.body.removeChild(elink);
        //       this.loading = false;
        //     }).catch(error => {
        //       reject(error);
        //       this.loading = false;
        //     });
        //   });
        // }else{
        //    this.loading = false;
        // }
      } else {
        this.$message.error(respones.message)
        this.loading = false
      }
    },
    templateDownload() {
      return new Promise((resolve, reject) => {
        downloadTemplateExcel()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '数据资源标签管理信息模板.xlsx'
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
    /** 导出 */
    downloadLabelsTableExcel() {
      return new Promise((resolve, reject) => {
        downloadLabelsTableExcel(this.resourceTagTableList)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '数据资源标签管理信息.xlsx'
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
    openExport() {
      this.$confirm('确定要导出吗？', '提示', {
        confirmButtonText: '导出',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.downloadLabelsTableExcel()
        })
        .catch((action) => {
          this.$message({
            type: 'info',
            message: '已取消导出',
          })
        })
    },
    /** 搜索输入建议 */
    resourceNameSuggestions(queryString, cb) {
      let resultList = []
      if (queryString == '' || this.resourceTagTableList.length == 0) {
        cb(resultList)
      }
      this.resourceTagTableList.forEach((item, i) => {
        if (item.labelName.indexOf(queryString) != -1) {
          var temp = {
            key: item.labelName,
            value: item.labelName,
          }
          resultList.push(temp)
        }
      })
      cb(resultList)
    },
    /** 搜索 */
    search(val) {
      this.searchName = val
      this.getLabelManageData()
    },
    /** 编辑 */
    handleOneRowEdit(row) {
      this.dialogVisible = true
      this.dialogTitle = '编辑'
      this.handleType = 'update'
      this.labelLevelDisabled = true
      this.labelCodeDisabled = true
      this.authorDisabled = true
      this.$nextTick(() => {
        this.dialogForm = { ...row }
      })
    },
    delLabelById(id, labelCode) {
      let params = {
        id: id,
        labelCode: labelCode,
      }
      delLabelById(params).then((response) => {
        this.$message.success(response.data)
        this.getLabelManageData()
      })
    },
    /** 删除 */
    handleOneRowDelete(row) {
      this.$confirm('确定要删除此条记录吗？', '删除', {
        confirmButtonText: '确 定',
        cancelButtonText: '取 消',
        type: 'error',
      })
        .then(() => {
          this.delLabelById(row.id, row.labelCode)
        })
        .catch((action) => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    /** 关闭弹窗 */
    closeDialogVisible() {
      this.dialogVisible = false
      this.labelLevelDisabled = false
      this.labelCodeDisabled = false
      this.authorDisabled = false
      this.$refs.dialogForm.resetFields()
    },
    /** 保存 */
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addUpdateLabelManageData()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    addUpdateLabelManageData() {
      let params = {}
      if (this.handleType == 'add') {
        params = {
          labelLevel: this.dialogForm.labelLevel, // 标签类型
          labelName: this.dialogForm.labelName, // 标签名称
          labelCode: this.dialogForm.labelCode, // 标签代码
          classId: this.dialogForm.classId, // 常用组织分类
          author: this.dialogForm.author, //修订人
          labelDescribe: this.dialogForm.labelDescribe, //标签说明
          addUpdateTag: this.handleType, // 更新标志
        }
        let checkParam = {
          labelLevel: this.dialogForm.labelLevel, // 标签类型
          labelCode: this.dialogForm.labelCode, // 标签代码
        }
        return new Promise((resolve, reject) => {
          checkLabelCodeIsExist(checkParam).then((response) => {
            if (response.data == true) {
              return new Promise((res, rej) => {
                addUpdateLabelManageData(params).then((responsen) => {
                  if (responsen.status === 1) {
                    this.$message.success(responsen.data)
                    this.closeDialogVisible()
                    this.getLabelManageData()
                  } else {
                    this.$message.error(responsen.message)
                  }
                })
              })
            } else {
              this.$message.error(
                '该标签代码值在当前类型下已存在，请更换标签代码值或标签类型'
              )
            }
          })
        })
      } else {
        params = { ...this.dialogForm }
        params.addUpdateTag = 'update'
        addUpdateLabelManageData(params).then((response) => {
          this.$message.success(response.data)
          this.closeDialogVisible()
          this.getLabelManageData()
        })
      }
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 255
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据标准'] || []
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
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.resource-tag-container {
  display: flex;
  flex-direction: row;
  height: 100%;
  .tree-bar {
    width: 230px;
    height: 100%;
    flex-shrink: 0;
    padding-top: 26px;
    background-color: #fafafa;
    font-size: 14px;
    .top-search {
      margin: 0 10px 10px 10px;
    }
    .custom-tree {
      height: calc(100% - 42px);
    }
    .no-tree {
      height: calc(100% - 42px);
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .content-right {
    padding: 15px;
    .handle-area {
      background-color: #fff;
      padding: 0 10px 0px 10px;
      height: 55px;
      width: 100%;
      display: flex;
      justify-content: space-between;
      .btn-group {
        border-radius: 4px 4px 4px 4px;
        border: 1px solid $mainColor;
      }
      .handle-area-item {
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    .table-list {
      background-color: #fff;
      padding: 15px;
    }
  }
}
</style>

<style lang="scss">
.resource-tag-container {
  .el-dialog {
    min-width: 500px;
  }
}
</style>
