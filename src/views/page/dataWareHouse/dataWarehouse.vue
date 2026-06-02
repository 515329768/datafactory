<template>
  <div class="warehouse-content">
    <div class="content-left">
      <div class="search-wrap">
        <el-input
          class="search-input"
          placeholder="请输入关键字"
          size="small"
          :prefix-icon="ElIconSearch"
          style="width: 91%; vertical-align: middle"
          @keyup.enter.native="inputVal(inputValSearch)"
          v-model.trim="inputValSearch"
        ></el-input>
      </div>
      <el-tree
        class="filter-tree"
        :data="treeData"
        node-key="id"
        v-loading="loadingTree"
        :props="defaultProps"
        :highlight-current="true"
        :expand-on-click-node="true"
        ref="dataSourceTree"
        :default-expanded-keys="expandedList"
        @node-expand="nodeExpand"
        @node-collapse="nodeCollapse"
        :filter-node-method="filterNode"
        @node-click="handleNodeClick"
      >
        <span slot-scope="{ node, data }" style="padding-left: 20px">
          <span
            v-if="data.type == 3"
            :title="node.label"
            style="padding-left: 18px"
          >
            <i
              :class="
                data.status == 0
                  ? 'tree-icon tree-connect-status-unknown'
                  : data.status == 1
                  ? 'tree-icon tree-connect-status-success'
                  : 'tree-icon tree-connect-status-error'
              "
            ></i>
            {{ node.label }}
          </span>
          <span
            v-else-if="data.type == 2"
            :title="node.label"
            style="padding-left: 7px"
          >
            <i
              class="tree-icon"
              :style="{
                width: '17px',
                background: 'url(' + imgUrl + data.image + ') no-repeat center',
                backgroundSize: '100% 100%',
              }"
            ></i>
            {{ node.label }}({{ data.size }})
          </span>
          <span v-else :title="node.label">
            <i class="tree-icon data-center-icon"></i>
            {{ node.label }}({{ data.size }})
          </span>
        </span>
      </el-tree>
    </div>
    <div class="content-right">
      <div v-if="!infoVisible">
        <div class="search-div">
          <div class="search-div-con">
            <el-date-picker
              style="width: 356px; margin-right: 12px"
              v-model="dataTime"
              type="datetimerange"
              size="small"
              align="right"
              clearable
              unlink-panels
              range-separator="~"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              value-format="yyyy-MM-dd HH:mm:ss"
            ></el-date-picker>

            <el-input
              ref="resNameInput"
              style="vertical-align: top; margin-right: 12px"
              v-model="resNameInput"
              placeholder="输入仓库名称或描述"
              @keyup.enter.native="searchWarehouse"
              size="small"
              clearable
            ></el-input>

            <el-button
              type="primary"
              size="small"
              :disabled="disabledQuery"
              @click="searchWarehouse"
              >搜索</el-button
            >
          </div>

          <div>
            <el-button
              class="el-icon-circle-plus"
              plain
              size="small"
              :disabled="disabledAdd"
              @click="addWarehouse"
              >新增</el-button
            >
            <el-button
              class="el-icon-menu"
              plain
              size="small"
              @click="toggleShow"
              >{{ showType === 'card' ? ' 表格' : ' 卡片' }}</el-button
            >
          </div>
        </div>

        <div
          class="card-div"
          v-loading="loadingTree"
          v-if="showType === 'card'"
        >
          <el-row class="warehouse-box">
            <el-col :span="6" v-for="item in listData">
              <el-card
                class="warehouse-box-card"
                style="background-color: #fff; cursor: pointer"
                @click.native="textClickHandle(null, item)"
              >
                <div class="card-left" @click="textClickHandle(null, item)">
                  <img :src="imgUrl + item.image" />
                </div>
                <div class="card-right" @click="textClickHandle(null, item)">
                  <el-row class="cardContent">
                    <el-col :span="24" class="cardSpan">
                      <div
                        v-if="item.status == 2"
                        class="connect-status connect-status-error"
                      ></div>
                    </el-col>
                  </el-row>
                  <el-row class="cardContent">
                    <el-col
                      :span="24"
                      class="cardSpan card-span-heavy"
                      style="
                        margin-bottom: 14px;
                        margin-top: 25px;
                        color: #00c2de;
                      "
                      >{{ item.label }}</el-col
                    >
                  </el-row>
                  <el-row class="cardContent">
                    <el-col
                      :span="24"
                      class="cardSpan card-span-medium"
                      style="color: #999"
                      >{{ item.centerName }}</el-col
                    >
                  </el-row>
                </div>
                <div class="clearfix"></div>
              </el-card>
            </el-col>
          </el-row>
          <div class="pagination">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              style="text-align: right; margin: 10px 0"
              :current-page="pager.pageNo"
              :page-size="pager.limit"
              :page-sizes="pager.sizes"
              :total="pager.total"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
        </div>
        <div
          class="list-div"
          v-loading="loadingTree"
          v-if="showType === 'list'"
        >
          <baseTable
            :frontPagination="true"
            :isIndex="true"
            :columns="columns"
            :data="tableList"
            :pager="pager"
            :loading="loadingTree"
            :height="tableHeight"
            @textClickHandle="textClickHandle"
            @filterChange="filterChange"
            @sortChangeTable="sortChangeTable"
          >
            <el-table-column
              slot="special_oper"
              align="center"
              min-width="90px"
              label="操作"
            >
              <template slot-scope="scope">
                <i
                  :class="[
                    'el-icon-edit-outline',
                    'my-middle',
                    {
                      'my-icon': !disabledEdit,
                      'cursor-not-allow': disabledEdit,
                    },
                  ]"
                  title="编辑"
                  @click="handleOneRowEdit(scope.row)"
                />
                <i
                  :class="[
                    'el-icon-delete',
                    'my-middle',
                    {
                      'my-icon': !disabledDel,
                      'cursor-not-allow': disabledDel,
                    },
                  ]"
                  title="删除"
                  style="margin-left: 10px"
                  @click="handleOneRowDelete(scope.row)"
                />
              </template>
            </el-table-column>
          </baseTable>
        </div>
      </div>

      <div v-else>
        <WarehouseInfo
          ref="warehouseInfo"
          :resourceId="resourceId"
          :key="resourceId"
          :resourceType="resourceType"
          :version="version"
          :isLocal="isLocal"
          :classify="classify"
          @editDataResource="editDataResource"
          @refreshResourceTree="refreshResourceTree"
        ></WarehouseInfo>
      </div>
    </div>

    <el-dialog
      class="detail-dialog"
      :title="title"
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      @close="closeDialog"
    >
      <WarehouseType
        v-if="dialogVisible && stepOne"
        ref="typeSelected"
        @nextStep="nextStep"
      ></WarehouseType>
      <WarehouseDetail
        v-if="dialogVisible && !stepOne"
        ref="formCreated"
        :resId="resourceId"
        :isLocal="isLocalDetail"
        :resType="resourceType"
        :resInfo="resInfo"
        @closeDialog="closeDialog"
        @testConnectFinish="testConnectFinish"
        @setIsLocalDetail="setIsLocalDetail"
      ></WarehouseDetail>
      <div v-if="dialogVisible" slot="footer" class="dialog-footer">
        <el-button size="small" @click="closeDialog()" v-if="!stepOne"
          >取 消</el-button
        >
        <el-button
          size="small"
          type="primary"
          @click="lastStep()"
          v-if="!stepOne && title == '新增数据仓库信息'"
          >上一步</el-button
        >
        <el-button
          size="small"
          type="primary"
          @click="testConnect()"
          v-if="!stepOne"
          :icon="testIcon"
          >测试</el-button
        >
        <el-button
          size="small"
          type="primary"
          @click="submitForm()"
          v-if="!stepOne"
          >确定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import isEqual from 'lodash/isEqual'
import '@/assets/iconfont/iconfont.css'
import BaseUrl from '@/utils/baseUrl'
import WarehouseInfo from './warehouseInfo'
import WarehouseDetail from './warehouseDetail'
import WarehouseType from './warehouseType'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import {
  getResourceTree,
  deleteDataResource,
} from '@/api/dataWarehouse/dataWarehouse'

export default {
  data() {
    return {
      dataTime: '',
      imgUrl: BaseUrl.dataresourceImgUrl,
      inputValSearch: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      expandedList: [],
      currentNode: null,
      loadingTree: false,
      resNameInput: '',
      showType: 'card',
      showContent: '切换图表展示',
      tableList: [],
      columns: [
        {
          show: true,
          prop: 'label',
          label: '数据仓库名称',
          minWidth: '110px',
          type: 'click',
          templet: function (d) {
            return true
          },
        },
        {
          show: true,
          prop: 'resType',
          label: '类型',
          sortable: 'custom',
          minWidth: '110px',
        },
        {
          show: true,
          prop: 'isLocal',
          columnKey: 'isLocal',
          label: '标识',
          sortable: 'custom',
          minWidth: '110px',
          filters: [
            { text: '未托管', value: 1 },
            { text: '托管', value: 2 },
          ],
          formatter: function (row) {
            if (row.isLocal == 1) {
              return '未托管'
            } else if (row.isLocal == 2) {
              return '托管'
            }
          },
        },
        {
          show: true,
          prop: 'status',
          label: '连通性',
          type: 'icon',
          columnKey: 'status',
          filters: [
            { text: '连通', value: 1 },
            { text: '不通', value: 2 },
          ],
          iconClass: function (row) {
            if (row.status == 0) {
              return ''
            } else if (row.status == 1) {
              return 'warehouse-success'
            } else {
              return 'warehouse-error'
            }
          },
          minWidth: '90px',
        },
        {
          show: true,
          prop: 'tableCount',
          label: '数据数目',
          minWidth: '110px',
        },
        {
          show: false,
          prop: 'tableCount',
          label: '探查表数目',
          minWidth: '110px',
        },
        {
          show: false,
          prop: 'tableCount',
          label: '主题数',
          minWidth: '110px',
        },
        {
          show: true,
          prop: 'centerName',
          label: '所属数据中心',
          sortable: 'custom',
          minWidth: '130px',
        },
        {
          show: true,
          prop: 'createTime',
          label: '创建时间',
          sortable: 'custom',
          minWidth: '160px',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 16,
        sizes: [16, 32, 48, 80, 96],
        total: 0,
      },
      infoVisible: false,
      resourceId: '',
      resourceType: '',
      version: '',
      isLocal: 0,
      isLocalDetail: 0,
      resInfo: null,
      stepOne: true,
      title: '选择数据仓库类型',
      dialogVisible: false,
      listData: [],
      listDataAll: [],
      listDataTemp: [],
      testConnected: false,
      testIcon: '',
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      // 分类
      classify: '',
      // 连通性过滤列表
      statusFilter: [],
      // 托管标识过滤列表
      isLocalFilter: [],
      // 排序
      currentSort: {
        prop: 'createTime',
        order: 'desc',
      },
      ElIconSearch,
    }
  },
  name: 'dataWarehouse',
  components: {
    WarehouseType,
    WarehouseDetail,
    WarehouseInfo,
    'simple-button': SimpleButton,
    baseTable: baseTable,
  },
  mounted() {
    if (this.$route.query.centerId && this.$route.query.centerName) {
      this.expandedList.push(this.$route.query.centerId)
      this.currentNode = {
        id: this.$route.query.centerId,
        label: this.$route.query.centerName,
        type: 1,
      }
    }
    this.getResourceTree()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    // 从数据中心跳转过来时 要重新加载数据
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.expandedList = []
      if (this.$route.query.centerId && this.$route.query.centerName) {
        this.expandedList.push(this.$route.query.centerId)
        this.currentNode = {
          id: this.$route.query.centerId,
          label: this.$route.query.centerName,
          type: 1,
        }
      }
      this.getResourceTree()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    // 图标获取
    getIcon(icon) {
      let style = 'url(data:image/png;base64,' + icon + ') no-repeat'
      return { background: style }
    },
    // 数据仓库树形图
    getResourceTree() {
      const startDate = this.dataTime ? this.dataTime[0] : ''
      const endDate = this.dataTime ? this.dataTime[1] : ''

      const params = {
        queryKey: this.resNameInput,
        startDate,
        endDate,
      }
      this.loadingTree = true
      return new Promise((resolve, reject) => {
        getResourceTree(params)
          .then((response) => {
            resolve(response)
            this.loadingTree = false
            // 树形图
            this.treeData = response.data
            // 卡片列表
            this.tableList = []
            this.listData = []
            this.listDataAll = []
            for (let i = 0; i < this.treeData.length; i++) {
              if (this.treeData[i].children.length == 0) {
                continue
                1
              }
              for (let j = 0; j < this.treeData[i].children.length; j++) {
                // 类型节点ID处理
                this.treeData[i].children[j].id =
                  this.treeData[i].children[j].pid +
                  this.treeData[i].children[j].id
                if (this.treeData[i].children[j].children.length == 0) {
                  continue
                }
                for (
                  let k = 0;
                  k < this.treeData[i].children[j].children.length;
                  k++
                ) {
                  this.listDataAll.push(
                    this.treeData[i].children[j].children[k]
                  )
                }
              }
            }
            if (this.currentNode) {
              this.$nextTick(() => {
                this.$refs.dataSourceTree.setCurrentKey(this.currentNode.id)
                this.handleNodeClick(this.currentNode)
              })
            }
            // 卡片
            this.pager.pageNo = 1
            this.listData = this.listDataAll.slice(
              (this.pager.pageNo - 1) * this.pager.limit,
              this.pager.pageNo * this.pager.limit
            )
            this.pager.total = this.listDataAll.length
            // 列表
            this.tableList = this.listDataAll
            this.listDataTemp = this.tableList
            this.sortChangeTable(this.currentSort)
          })
          .catch((error) => {
            this.treeData = []
            this.initPagination()
            this.loadingTree = false
            reject(error)
          })
      })
    },
    // 点击的排序的字段
    sortChangeTable(result) {
      let column = result.prop
      let order = result.order
      this.tableList = this.listDataTemp.sort(this.compare(column, order))
      this.currentSort = {
        prop: column,
        order: order,
      }
    },
    compare(prop, sort) {
      return function (obj1, obj2) {
        var value1 = obj1[prop]
        var value2 = obj2[prop]
        if (typeof value1 === 'string' && typeof value2 === 'string') {
          const res = value1.localeCompare(value2, 'zh')
          return sort === 'asc' || sort === 'ascending' ? res : -res
        } else {
          if (value1 <= value2) {
            return sort === 'asc' || sort === 'ascending' ? -1 : 1
          } else if (value1 > value2) {
            return sort === 'asc' || sort === 'ascending' ? 1 : -1
          }
        }
      }
    },
    // 表格过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 连通性状态
      if (row === 'status') {
        this.statusFilter = filters.status
      }
      // 标识
      if (row === 'isLocal') {
        this.isLocalFilter = filters.isLocal
      }
      if (this.statusFilter.length > 0) {
        this.tableList = this.listDataTemp.filter(
          (item) => this.statusFilter.indexOf(item.status) > -1
        )
        this.pager.total = this.tableList.length
      } else if (this.isLocalFilter.length > 0) {
        this.tableList = this.listDataTemp.filter(
          (item) => this.isLocalFilter.indexOf(item.isLocal) > -1
        )
        this.pager.total = this.tableList.length
      } else {
        this.tableList = this.listDataTemp
        this.pager.total = this.tableList.length
      }
    },
    // 树形图点击搜索按钮
    inputVal(inputVal) {
      this.inputValSearch = inputVal
      // 前端过滤
      this.$refs.dataSourceTree.filter(this.inputValSearch)
    },
    // 树节点过滤
    filterNode(value, data) {
      if (!value) return true
      return data.label.toUpperCase().indexOf(value.toUpperCase()) !== -1
    },
    // 树节点展开
    nodeExpand(node) {
      let nodeId = node.id
      this.expandedList.push(nodeId)
    },
    // 树节点收缩
    nodeCollapse(node) {
      let nodeId = node.id
      this.expandedList.splice(this.expandedList.indexOf(nodeId), 1)
    },
    // 展开节点记录清除
    beforeDestroy() {
      this.expandedList = []
    },
    // 树节点选择
    handleNodeClick(data) {
      this.currentNode = data
      this.pager.pageNo = 1
      if (data.type == 1 || data.type == 2) {
        if (data.type == 1) {
          this.listDataTemp = this.listDataAll.filter(
            (item) => data.label == item.centerName
          )
        } else {
          this.listDataTemp = this.listDataAll.filter(
            (item) => data.label == item.resType && data.pid == item.centerId
          )
        }
        this.listData = this.listDataTemp.slice(
          (this.pager.pageNo - 1) * this.pager.limit,
          this.pager.pageNo * this.pager.limit
        )
        this.pager.total = this.listDataTemp.length
        this.tableList = this.listDataTemp
        this.sortChangeTable(this.currentSort)
        this.infoVisible = false
      } else if (data.type == 3) {
        this.infoVisible = true
        this.resourceId = data.id
        this.resourceType = data.resType
        this.version = data.version
        this.isLocal = data.isLocal
        this.classify = data.classify
      }
    },
    // 每页展示记录数选择
    handleSizeChange(val) {
      this.pager.limit = val
      this.listData = this.tableList.slice(
        (this.pager.pageNo - 1) * this.pager.limit,
        this.pager.pageNo * this.pager.limit
      )
    },
    // 分页
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.listData = this.tableList.slice(
        (this.pager.pageNo - 1) * this.pager.limit,
        this.pager.pageNo * this.pager.limit
      )
    },
    // 表格初始化
    initPagination() {
      this.pager.pageNo = 1
      this.pager.limit = 16
      this.pager.total = 0
      this.listData = []
      this.listDataAll = []
    },
    // 详情跳转
    textClickHandle(column, row, prop) {
      this.infoVisible = true
      this.resourceId = row.id
      this.resourceType = row.resType
      this.expandedList.push(row.id)
      this.currentNode = row
      this.getResourceTree()
    },
    // 数据仓库编辑
    handleOneRowEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.resourceId = row.id
      this.resourceType = row.resType
      this.title = '编辑数据仓库信息'
      this.dialogVisible = true
      this.stepOne = false
    },
    // 数据仓库删除
    handleOneRowDelete(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否删除当前记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = {
              resourceId: row.id,
            },
            _this = this
          return new Promise((resolve, reject) => {
            deleteDataResource(params)
              .then((response) => {
                resolve(response)
                _this.addDialogVisible = false
                _this.sendMessage('删除成功', 'success')
                _this.getResourceTree()
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 数据仓库列表查询
    searchWarehouse() {
      if (this.disabledQuery) {
        return
      }
      this.getResourceTree()
    },
    // 编辑数据仓库信息
    editDataResource(data) {
      if (this.disabledEdit) {
        return
      }
      this.stepOne = false
      this.title = '编辑数据仓库信息'
      this.dialogVisible = true
      if (this.$refs.formCreated) {
        this.$refs.formCreated.form = {}
      }
      this.resInfo = JSON.parse(JSON.stringify(data))
    },
    // 是否托管处理
    setIsLocalDetail(isLocalDetail) {
      this.isLocalDetail = isLocalDetail
    },
    // 下一步
    nextStep(resourceType, isLocalDetail) {
      if (!resourceType) {
        this.sendMessage('请选择数据仓库类型', 'warning')
        return
      }
      this.stepOne = false
      this.title = '新增数据仓库信息'
      this.resourceType = resourceType
      this.isLocalDetail = isLocalDetail
      this.resourceId = ''
    },
    // 上一步
    lastStep() {
      this.stepOne = true
      this.title = '选择数据仓库类型'
    },
    // 测试连通
    testConnect() {
      this.testIcon = 'el-icon-loading'
      this.$refs.formCreated.testConnect()
    },
    // 测试loading结束
    testConnectFinish() {
      this.testIcon = ''
      this.testConnected = true
    },
    // 提交表单
    submitForm() {
      this.$refs.formCreated.submitForm()
    },
    // 新增数据源
    addWarehouse() {
      if (this.disabledAdd) {
        return
      }
      this.dialogVisible = true
    },
    // 切换展示
    toggleShow() {
      this.showType = this.showType == 'card' ? 'list' : 'card'
      this.showContent =
        this.showType == 'card' ? '切换图表展示' : '切换图形展示'
    },
    // 关闭弹框
    closeDialog(type) {
      this.dialogVisible = false
      this.stepOne = true
      this.resInfo = null
      this.isLocalDetail = 0
      if (this.$refs.formCreated) {
        this.$refs.formCreated.resetFields()
      }
      if (this.testConnected) {
        // 仓库概况刷新
        if (this.infoVisible) {
          this.$refs.warehouseInfo.refreshDataResource()
        }
        // 仓库列表刷新
        if (!this.infoVisible) {
          this.searchWarehouse()
        }
      }
      this.testConnected = false
      this.testIcon = ''
      if (type == 'submit') {
        // 仓库概况刷新
        if (!this.dialogVisible && this.infoVisible) {
          this.$refs.warehouseInfo.refreshDataResource()
          this.getResourceTree()
        }
        // 仓库列表刷新
        if (!this.dialogVisible && !this.infoVisible) {
          this.searchWarehouse()
        }
      }
    },
    // 刷新树形图
    refreshResourceTree(node) {
      this.currentNode = node
      if (undefined != this.currentNode && this.currentNode != null) {
        this.refreshResourceTreeNode()
      } else {
        this.getResourceTree()
      }
    },
    refreshResourceTreeNode() {
      console.info(this.currentNode)
      for (let i = 0; i < this.treeData.length; i++) {
        if (this.treeData[i].children.length == 0) {
          continue
        }
        for (let j = 0; j < this.treeData[i].children.length; j++) {
          // 类型节点ID处理
          this.treeData[i].children[j].id =
            this.treeData[i].children[j].pid + this.treeData[i].children[j].id
          if (this.treeData[i].children[j].children.length == 0) {
            continue
          }
          for (
            let k = 0;
            k < this.treeData[i].children[j].children.length;
            k++
          ) {
            let resNode = this.treeData[i].children[j].children[k]
            if (resNode.id === this.currentNode.id) {
              resNode.status = this.currentNode.status
              return
            }
          }
        }
      }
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
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 280
    },
    tableHeight: function () {
      return window.innerHeight - 242
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || []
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
  watch: {
    tableList() {
      this.pager.pageNo = 1
    },
    inputValSearch(val) {
      this.inputVal(val)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.warehouse-content {
  width: 100%;
  height: 100%;
  position: relative;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-direction: row;
  flex-direction: row;
  font-size: 14px;
  .content-left {
    width: 230px;
    height: 100%;
    float: left;
    background-color: #fcfbfd;
    .search-wrap {
      margin: 25px 0px 15px 0px;
      text-align: center;
      .search-btn {
        height: 30px;
        border-radius: 2px;
        border-color: $mainColor;
        color: $mainColor;
        white-space: nowrap;
        background-color: white;
        display: inline-block;
        vertical-align: top;
        &:hover {
          @include transitionBg;
        }
      }
    }
    .filter-tree {
      height: calc(100% - 75px);
      background: #fcfbfd;
      overflow: auto;
      .tree-icon {
        display: inline-block;
        vertical-align: middle;
        width: 14px;
        height: 14px;
        margin-right: 10px;
      }
      .data-center-icon {
        background: url(~@/assets/image/icon-datacenter.png) center center
          no-repeat;
        background-size: 100% 100%;
      }
    }
  }
  .content-right {
    float: left;
    .search-div {
      height: 55px;
      background-color: #fff;
      margin: 30px 20px 0px 20px;
      padding: 0 10px 0px 10px;
      display: -ms-flexbox;
      display: flex;
      -ms-flex-pack: justify;
      justify-content: space-between;
      -ms-flex-align: center;
      align-items: center;
      .el-input {
        width: 232px;
      }
      /deep/ .el-icon-search {
        width: 46px;
        height: 32px;
        padding: 0;
        font-size: 20px;
        line-height: 32px;
        border-top-left-radius: 0 !important;
        border-bottom-left-radius: 0 !important;
      }
      .operation-div {
        i {
          width: 30px;
          height: 30px;
          display: inline-block;
          line-height: 30px;
          font-size: 14px;
          position: relative;
          text-align: center;
          cursor: pointer;
        }
        i.el-icon-circle-plus {
          color: rgb(170, 170, 170);
          width: 150px;
          font-size: 16px;
          span {
            font-size: 14px;
          }
        }
        i.el-icon-circle-plus:hover,
        i.active {
          color: $mainColor;
        }
        .icon-card-list {
          width: 125px;
          height: 30px;
          line-height: 30px;
          display: inline-block;
          background: url(~@/assets/image/card-list.png) no-repeat center left;
          font-size: 14px;
          color: $mainColor;
          position: relative;
          text-align: center;
          cursor: pointer;
          font-family: element-icons !important;
          speak: none;
          font-style: normal;
          font-weight: 400;
          font-variant: normal;
          text-transform: none;
          vertical-align: baseline;
          display: inline-block;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .icon-card:before {
          content: '\e6ad';
        }
        .icon-list:before {
          content: '\e6ad';
        }
      }
    }
    .card-div {
      margin-top: 20px;
      // 卡片本身还有个15的边距
      padding: 0px 15px;
      font-size: 14px;
      height: calc(100% - 155px);
      overflow-y: auto;
      .card-left {
        width: 150px;
        height: 100px;
        float: left;
      }
      .card-right {
        width: calc(100% - 160px);
        float: right;
        position: relative;
        .connect-status {
          width: 17px;
          height: 17px;
          position: absolute;
          right: 0;
        }
        .card-span-heavy {
          font-weight: bold;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          word-break: break-all;
        }
        .card-span-medium {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          word-break: break-all;
        }
      }
    }
    .card-div.el-loading-parent--relative {
      position: static !important;
    }
    .pagination {
      padding: 0px 20px;
      position: absolute;
      right: 0px;
      bottom: 0px;
    }
    .list-div {
      padding: 15px 20px 0px 20px;
    }
  }
  .content-right > div {
    height: 100%;
    overflow-y: auto;
  }
  .connect-status-error {
    background: url(~@/assets/image/connect-error.png) no-repeat center right;
    background-size: 100% 100%;
  }
  .tree-connect-status-unknown {
    background: url(~@/assets/image/icon-tree-unknown.png) no-repeat center
      right;
    background-size: 100% 100%;
  }
  .tree-connect-status-success {
    background: url(~@/assets/image/icon-warehouse-success.png) no-repeat center
      right;
    background-size: 100% 100%;
  }
  .tree-connect-status-error {
    background: url(~@/assets/image/icon-warehouse-error.png) no-repeat center
      right;
    background-size: 100% 100%;
  }
  .el-icon-operate-edit {
    background: url(~@/assets/image/icon-operate-edit.png) center center
      no-repeat;
    width: 12px;
    height: 12px;
  }
  .el-icon-operate-view {
    background: url(~@/assets/image/icon-operate-view.png) center center
      no-repeat;
    width: 16px;
    height: 12px;
  }
  .el-icon-operate-delete {
    background: url(~@/assets/image/icon-operate-delete.png) center center
      no-repeat;
    width: 15px;
    height: 15px;
  }
}

/deep/ .warehouse-box .warehouse-box-card:hover {
  transform: scale(1.03);
}
/deep/ .detail-dialog .el-dialog {
  width: 600px;
  min-width: 600px;
  height: 620px;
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
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.warehouse-content .warehouse-success {
  width: 17px;
  height: 17px;
  display: inline-block;
  background: url(~@/assets/image/icon-warehouse-success.png) no-repeat center;
  background-size: 100% 100%;
}
.warehouse-content .warehouse-error {
  width: 17px;
  height: 17px;
  display: inline-block;
  background: url(~@/assets/image/icon-warehouse-error.png) no-repeat center;
  background-size: 100% 100%;
}

.warehouse-content > .content-left .el-tree {
  width: 100%;
  overflow: scroll;
}
.warehouse-content > .content-left .el-tree > .el-tree-node {
  display: inline-block;
  min-width: 100%;
}

.warehouse-content
  > .content-left
  .el-tree--highlight-current.el-tree
  > .el-tree-node.is-current
  > .el-tree-node__content,
.warehouse-content
  > .content-left
  .el-tree--highlight-current.el-tree
  > .el-tree-node
  > .el-tree-node__children
  > .el-tree-node.is-current
  > .el-tree-node__content {
  background: url(~@/assets/image/icon-root-bg.png) no-repeat bottom left;
  background-color: #fff;
}
.warehouse-content
  > .content-left
  .el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  color: #818590;
  background-color: #f1f1fb;
}
.warehouse-content
  > .content-right
  .el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  color: #818590;
  background-color: #f1f1fb;
}
.warehouse-content .el-tree-node__content {
  height: 36px;
}
.warehouse-content .el-table th.gutter {
  display: table-cell !important;
}
.filter-tree .el-tree-node__expand-icon {
  position: absolute;
  right: 4%;
}

.filter-tree .el-icon-caret-right:before {
  content: '\E6E0';
}

.filter-tree .el-tree-node__label {
  padding-left: 15px;
}

.warehouse-box .el-card {
  margin: 5px;
  border-radius: 8px;
}

.warehouse-box .el-card__body {
  padding: 4%;
  background-color: #fff;
}

.warehouse-content .search-wrap .el-input--small .el-input__inner {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}
.warehouse-content
  .search-div
  .el-input--small.search-input-br0
  .el-input__inner {
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}

.detail-dialog .el-dialog__body {
  max-height: 518px;
  overflow-y: auto;
  padding: 20px 40px 20px 20px;
}

.detail-dialog .el-dialog__footer {
  position: absolute;
  width: 600px;
  right: 0px;
  bottom: 0px;
}

.search-div-con {
  display: flex;
  align-items: center;
  flex-direction: row;
}
</style>
