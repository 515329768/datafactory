<template>
  <div class="unitOrganization-manage">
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
        :filter-node-method="filterNode"
      >
        <div slot-scope="{ node }" class="tree-content">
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
      </el-tree>
      <div v-else class="no-tree">
        <el-empty
          :image-size="200"
          :image="require(`@/assets/image/notree.png`)"
        ></el-empty>
      </div>
    </div>
    <div class="unit-main">
      <div class="unit-content">
        <div class="handle-area mb-m">
          <simple-search
            ref="simpleSearch"
            placehodlerContent="输入机构名/代码关键词"
            @search="search"
            @handleEnterKey="search"
            :disabled="disabledQuery"
          ></simple-search>
          <div>
            <el-button
              plain
              size="small"
              @click="addUnit"
              :disabled="disabledAdd"
              >新 建</el-button
            >
            <el-button
              plain
              size="small"
              @click="beforeDelete"
              :disabled="disabledDel"
              >删 除</el-button
            >
            <el-button
              plain
              size="small"
              @click="handleExport"
              :disabled="disabledQuery"
              >导 出</el-button
            >
          </div>
        </div>
        <el-table
          class="my-table"
          ref="multipleTable"
          border
          :data="tableData"
          tooltip-effect="light"
          v-loading="loading"
          @filter-change="filterChange"
          @selection-change="handleSelectionChange"
          @sort-change="sortChange"
          height="calc(100% - 84px)"
          style="width: 100%"
        >
          <el-table-column type="selection" width="40"></el-table-column>
          <el-table-column
            prop="sIndex"
            label="序号"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="unitName"
            align="left"
            show-overflow-tooltip
            label="机构名称"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="unitCode"
            align="left"
            show-overflow-tooltip
            label="机构代码"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="unitType"
            align="left"
            show-overflow-tooltip
            label="机构类型"
            :formatter="
              (row) => {
                return row.unitType == 1 ? '政府机构' : '非政府机构'
              }
            "
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="unitLevel"
            align="left"
            show-overflow-tooltip
            column-key="unitLevel"
            :formatter="levelFormatter"
            :filters="unitLevelFilter"
            :filter-method="filterMethod"
            sortable
            label="机构级别"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="unitArea"
            align="left"
            show-overflow-tooltip
            label="所属地区行政区划"
            min-width="135px"
          ></el-table-column>
          <el-table-column
            prop="parentUnitName"
            align="left"
            show-overflow-tooltip
            label="上级机构名称"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="memo"
            align="left"
            show-overflow-tooltip
            label="机构描述信息"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="操作"
            width="100"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <i
                :class="[
                  'el-icon-edit-outline',
                  { 'my-icon': !disabledEdit, 'disabled-cursor': disabledEdit },
                ]"
                title="编辑"
                @click="handleEdit(scope.row)"
              />
              <i
                :class="[
                  'el-icon-delete',
                  { 'my-icon': !disabledDel, 'disabled-cursor': disabledDel },
                ]"
                title="删除"
                @click="handleDeleteRow(scope.row)"
              />
            </template>
          </el-table-column>
          <template slot="empty">
            <el-empty
              :image-size="300"
              :image="require(`@/assets/image/nodata.png`)"
            ></el-empty>
          </template>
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
    </div>
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      @close="closeDialogVisible"
      width="500px"
    >
      <!-- 编辑状态下，所属地区、机构编码改成不可以编辑状态 -->

      <el-form
        :model="dialogForm"
        :rules="dialogRules"
        ref="dialogForm"
        size="small"
        label-width="130px"
      >
        <el-form-item label="机构类型：" prop="unitType">
          <el-radio-group v-model="dialogForm.unitType">
            <el-radio :label="1">政府机构</el-radio>
            <el-radio :label="2">非政府机构</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="父级机构：" prop="parentUnitCode">
          <el-popover
            ref="selectBoard"
            transition="el-zoom-in-top"
            placement="bottom-start"
            trigger="click"
            @show="showPopver"
            @hide="hidePopver"
          >
            <div slot="reference" class="input-wrap">
              <el-input
                v-model="dialogForm.parentUnitName"
                placeholder="请选择"
                style="width: 260px"
                size="small"
                @mouseover.native="hover"
                @mouseleave.native="leave"
                :readonly="true"
              >
                <i
                  slot="suffix"
                  class="suffixIcon"
                  :class="iconSelect"
                  @click="iconClick"
                ></i>
              </el-input>
            </div>
            <el-tree
              style="
                min-height: 50px;
                max-height: 300px;
                min-width: 260px;
                overflow: scroll;
              "
              ref="inputTree"
              class="input-tree"
              :data="treeData"
              node-key="id"
              :props="defaultProps"
              :render-after-expand="true"
              :highlight-current="true"
              :default-expand-all="true"
            >
              <span
                @dblclick="nodeDbClick(node)"
                class="custom-tree-node"
                slot-scope="{ node }"
              >
                <div>
                  <span class="tree-text" onselectstart="return false">{{
                    node.data.id == 1 || node.data.id == 2
                      ? node.data.unitName.split('(')[0]
                      : node.data.unitName
                  }}</span>
                </div>
              </span>
            </el-tree>
          </el-popover>
        </el-form-item>
        <el-form-item label="机构级别：" prop="unitLevel">
          <el-input
            v-model="dialogForm.unitLevel"
            style="width: 260px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="所属地区：" prop="unitAreaId">
          <el-cascader
            ref="areaCascader"
            v-model="dialogForm.unitAreaId"
            :options="areaList"
            :props="{ emitPath: false }"
            :show-all-levels="false"
            @change="areaInfoChange"
            filterable
            :disabled="handleType === 'edit'"
            placeholder="请选择"
            change-on-select
            style="width: 260px"
          ></el-cascader>
        </el-form-item>
        <el-form-item label="行政区划：" prop="unitAreaId">
          <el-input
            v-model="dialogForm.unitAreaId"
            style="width: 260px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="机构编码：" prop="unitCode">
          <el-input
            v-model="dialogForm.unitCode"
            oninput="value=value.replace(/[^\d.]/g, '')"
            placeholder="请输入6位数字"
            style="width: 260px"
            :disabled="handleType === 'edit'"
          ></el-input>
        </el-form-item>
        <el-form-item label="机构名称：" prop="unitName">
          <el-input
            v-model="dialogForm.unitName"
            style="width: 260px"
          ></el-input>
        </el-form-item>
        <el-form-item label="机构描述：" prop="memo">
          <el-input
            type="textarea"
            v-model="dialogForm.memo"
            style="width: 260px"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeDialogVisible">取 消</el-button>
        <el-button type="primary" @click="submitForm('dialogForm')"
          >保 存</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  unitOrganizationTree,
  searchUnitOrganizationTable,
  deleteOneUnitOrganization,
  downloadUnitOrganization,
  getAreaInfo,
  addOneUnitOrganization,
  updateOneUnitOrganization,
  getLevelFilterObject,
} from '@/api/dataStandardManager/elementCodeSetManage'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import SimpleSearch from '@/components/commons/simplesearch'
export default {
  data() {
    var numberLen = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入6位数字'))
      } else {
        if (value.length != 6) {
          callback(new Error('请输入6位数字'))
        } else {
          callback()
        }
      }
    }
    return {
      loading: false,
      filterText: '',
      treeData: [],
      defaultProps: {
        children: 'childrenUnit',
        label: 'unitName',
        value: 'id',
        expandTrigger: 'hover',
        checkStrictly: true,
      },
      treeId: {
        id: '',
        unitType: '',
      },
      currentInputVal: '',
      tableData: [],
      multipleSelection: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      handleType: 'add',
      dialogTitle: '新建机构',
      dialogVisible: false,
      areaList: [],
      dialogForm: {
        unitType: '',
        unitTypeCh: '',
        parentUnitName: '',
        parentUnitCode: '',
        unitLevel: '',
        unitArea: '',
        unitAreaId: '',
        unitCode: '',
        unitName: '',
        memo: '',
      },
      dialogRules: {
        unitType: [{ required: true, message: '请选择', trigger: 'change' }],
        unitAreaId: [{ required: true, message: '请选择', trigger: 'change' }],
        unitName: [{ required: true, message: '请输入', trigger: 'change' }],
        unitCode: [
          {
            required: true,
            validator: numberLen,
            message: '请输入6位数字',
            trigger: 'blur',
          },
        ],
      },
      //等级筛选框
      unitLevelFilter: [],
      unitLevelFilterList: [],
      sortTableDict: {
        column: '',
        order: '',
      },
      iconSelect: 'el-icon-arrow-down',
      ElIconSearch,
    }
  },
  name: 'unitOrganizationManage',
  components: {
    SimpleButton,
    baseTable,
    SimpleSearch,
  },
  computed: {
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
  mounted() {
    this.unitOrganizationTree()
    this.getAreaInfo()
    this.getTableData()
    this.getLevelFilterObject()
  },
  methods: {
    // 获取左侧树
    unitOrganizationTree() {
      return new Promise(() => {
        unitOrganizationTree().then((response) => {
          this.treeData = response.data
        })
      })
    },
    filterMethod() {
      return true
    },
    levelFormatter(row) {
      let name = ''
      this.unitLevelFilter.forEach((item) => {
        if (row.unitLevel == item.value) {
          name = item.value
        }
      })
      return name
    },
    getLevelFilterObject() {
      return new Promise(() => {
        getLevelFilterObject().then((response) => {
          this.unitLevelFilter = response.data
        })
      })
    },
    filterChange(filters) {
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'unitLevel') {
        this.unitLevelFilterList = filters.unitLevel
      }
      this.getTableData()
    },
    searchVal() {
      this.$refs.nodeTree.filter(this.filterText)
    },
    filterNode(val, data) {
      if (!val) return true
      return (
        data.unitName.indexOf(val.toUpperCase()) !== -1 ||
        data.unitName.indexOf(val.toLowerCase()) !== -1
      )
    },
    handleNodeClick(data) {
      this.treeId = data
      this.dialogForm.unitLevel = data.unitLevel + 1
      if (!this.checkIsNull(data.unitType)) {
        this.dialogForm.unitType = data.unitType
      }
      if (data.unitName.includes('(')) {
        this.dialogForm.parentUnitName = data.unitName.split('(')[0]
      }
      this.currentInputVal = ''
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.getTableData()
    },
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == undefined ||
        value == null ||
        value == 'NaN' ||
        value == '' ||
        value == []
      ) {
        return true
      }
      return false
    },
    // 获取列表
    getTableData() {
      this.loading = true
      let params = {
        pageIndex: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchText: this.currentInputVal,
        unitLevelFilterList: this.unitLevelFilterList,
        sortOrder: this.sortTableDict.order ? this.sortTableDict.order : 'asc',
        unitCode:
          this.treeId.id == 1 || this.treeId.id == 2 ? '' : this.treeId.id,
        unitType: this.treeId.unitType,
      }

      const { currentpage, pagesize } = this.page

      return new Promise(() => {
        searchUnitOrganizationTable(params).then((response) => {
          this.loading = false
          const rows = response.data.rows || []

          const arr = rows.map((item, index) => {
            return {
              ...item,
              sIndex: (currentpage - 1) * pagesize + index + 1,
            }
          })

          this.tableData = arr

          this.page.total = response.data.total
        })
      })
    },
    // 搜索
    search(val) {
      this.currentInputVal = val
      this.getTableData()
    },
    // 排序
    sortChange(data) {
      this.sortTableDict.column = data.prop == 'unitLevel' ? '' : 'unitLevel'
      this.sortTableDict.order = data.order === 'ascending' ? 'asc' : 'desc'
      // 重新获取列表
      this.getTableData()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },

    // 单个删除
    handleDeleteRow(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.handleDeleteAll(row.unitCode)
        })
        .catch(() => {})
    },
    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let unitCode = this.multipleSelection
            .map((item) => item.unitCode)
            .join(',')
          this.handleDeleteAll(unitCode)
        })
        .catch(() => {})
    },
    // 删除
    handleDeleteAll(unitCode) {
      this.loading = true
      let params = {
        unitCode: unitCode,
      }
      deleteOneUnitOrganization(params)
        .then(() => {
          this.loading = false
          this.$message.success('删除成功')
          this.getTableData()
        })
        .catch(() => {
          this.loading = false
        })
    },

    // 所属地区下拉
    getAreaInfo() {
      getAreaInfo().then((response) => {
        let arr = response.data || []
        arr.forEach((item) => this.handel(item, 'children'))
        this.areaList = arr
      })
    },
    handel(item, attr) {
      item[attr] && item[attr].length
        ? item[attr].forEach((row) => this.handel(row, attr))
        : delete item[attr]
    },

    // 导出
    handleExport() {
      return new Promise((resolve, reject) => {
        downloadUnitOrganization(this.tableData)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '单位机构管理信息.xlsx'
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

    // 父级机构 input-tree
    hover() {
      if (!!this.dialogForm.parentUnitName) {
        this.iconSelect = 'el-icon-circle-close'
      }
    },
    leave() {
      if (this.$refs.selectBoard.showPopper) {
        this.iconSelect = 'el-icon-arrow-up'
      } else {
        this.iconSelect = 'el-icon-arrow-down'
      }
    },
    showPopver() {
      this.iconSelect = 'el-icon-arrow-up'
      this.$nextTick(() => {
        if (!!this.dialogForm.parentUnitCode) {
          this.$refs.inputTree.setCurrentKey(this.dialogForm.parentUnitCode)
        } else {
          this.$refs.inputTree.setCurrentKey(null)
        }
      })
    },
    hidePopver() {
      this.iconSelect = 'el-icon-arrow-down'
    },
    iconClick(e) {
      if (this.iconSelect == 'el-icon-circle-close') {
        this.dialogForm.parentUnitName = ''
        this.dialogForm.parentUnitCode = ''
        e.stopPropagation()
      }
    },
    nodeDbClick(node) {
      this.dialogForm.parentUnitName =
        node.data.id == 1 || node.data.id == 2
          ? node.data.unitName.split('(')[0]
          : node.data.unitName
      this.dialogForm.parentUnitCode = node.data.id
      this.dialogForm.unitLevel = node.data.unitLevel + 1
      this.$refs.selectBoard.doClose()
    },

    areaInfoChange() {
      let node = this.$refs.areaCascader.getCheckedNodes()[0]
      this.dialogForm.unitArea = node.label
    },

    // 编辑
    handleEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.handleType = 'edit'
      this.dialogVisible = true
      this.dialogTitle = '编辑机构'
      this.$nextTick(() => {
        let len = row.unitCode.length
        this.dialogForm = Object.assign({}, row, {
          unitCode: row.unitCode.substring(len - 6, len),
        })
      })
    },

    // 新增
    addUnit() {
      this.handleType = 'add'
      this.dialogVisible = true
      this.dialogTitle = '新建机构'
      Object.assign(this.dialogForm, {
        unitType: this.treeId.unitType || '',
        parentUnitCode: this.treeId.id || '',
        parentUnitName: this.treeId.unitName || '',
      })
    },

    addOrUpdateUnitOrganization() {
      let methodsUrl = addOneUnitOrganization
      if (this.handleType == 'edit') {
        methodsUrl = updateOneUnitOrganization
      }
      let params = Object.assign({}, this.dialogForm, {
        unitTypeCh: this.dialogForm.unitType == 1 ? '政府机构' : '非政府机构',
        unitCode: this.dialogForm.unitAreaId + this.dialogForm.unitCode,
      })
      if (this.dialogForm.parentUnitName.includes('(')) {
        params.parentUnitName = this.dialogForm.parentUnitName.split('(')[0]
      }
      return new Promise((resolve, reject) => {
        methodsUrl(params)
          .then((response) => {
            this.$message.success(response.message)
            this.getTableData()
            this.unitOrganizationTree()
            this.closeDialogVisible()

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    /** 关闭弹窗 */
    closeDialogVisible() {
      this.$refs.dialogForm.resetFields()
      this.dialogVisible = false
    },
    /** 保存 */
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addOrUpdateUnitOrganization()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.unitOrganization-manage {
  .disabled-cursor {
    cursor: not-allowed;
  }
  display: flex;
  width: 100%;
  height: 100%;
  background-color: #ebeef7;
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
  .unit-main {
    width: calc(100% - 230px);
    height: 100%;
    padding: 15px;
    .unit-content {
      width: 100%;
      height: 100%;
      padding: 15px;
      background-color: #ffffff;
      border-radius: 4px;
    }
    .handle-area {
      width: 100%;
      display: flex;
      justify-content: space-between;
      .btn-group {
        border-radius: 4px 4px 4px 4px;
        border: 1px solid $mainColor;
      }
    }
  }
  .input-wrap {
    /deep/ .el-input__suffix {
      right: 10px;
    }
  }
}
.input-tree {
  /deep/ .el-tree-node__content {
    height: 32px;
  }
}
</style>
