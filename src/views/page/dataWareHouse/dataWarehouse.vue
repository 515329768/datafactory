<template>
  <div class="warehouse-content">
    <div class="content-left">
      <div class="search-wrap">
        <df-search
          inputWidth="180px"
          placehodlerContent="请输入仓库名称查询"
          @input="handleTreeInput"
          @search="handleTreeSearch"
        ></df-search>
      </div>
      <el-tree
        class="filter-tree custom-tree"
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
        <template #default="{ node, data }">
          <span style="padding-left: 20px">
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
        </template>
      </el-tree>
    </div>
    <div class="content-right">
      <div v-if="!infoVisible">
        <div class="search-div">
          <div class="search-groups">
            <el-date-picker
              style="width: 356px"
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
              style="width: 180px"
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
              ><el-icon><Search /></el-icon>搜索</el-button
            >
          </div>

          <div class="btn-groups">
            <el-button plain
              size="small"
              :disabled="disabledAdd"
              @click="addWarehouse"><el-icon><CirclePlus /></el-icon>新增</el-button>
            <el-button plain
              size="small"
              @click="toggleShow"><el-icon><Menu /></el-icon>{{ showType === 'card' ? ' 表格' : ' 卡片' }}</el-button>
          </div>
        </div>
        <div
          class="card-div"
          v-loading="loadingTree"
          v-if="showType === 'card'"
        >
          <el-row class="warehouse-box" >
            <el-col :span="6" v-for="item in listData">
              <el-card
                class="warehouse-box-card"
                @click.native="textClickHandle(null, item)"
              >
                <el-row>
                  <el-col :span="6">
                    <div :class="[
                      'connect-status',
                      item.status == 0
                        ? 'connect-status-unknown'
                        : item.status == 1
                        ? 'connect-status-success'
                        : 'connect-status-error',
                      ]"
                    ></div>
                  </el-col>
                </el-row>
                <el-row justify="center">
                  <el-col :span="24">
                    <div class="card-img-container" @click="textClickHandle(null, item)">
                      <el-image class="card-img" :src="imgUrl + item.image" :fit="contain" />
                    </div>
                    <div class="card-title">
                      {{ item.label }}
                    </div>
                  </el-col>
                </el-row>
              </el-card>
            </el-col>
          </el-row>
        </div>
        <div
          class="list-div"
          v-loading="loadingTree"
          v-if="showType === 'list'"
        >
          <el-table
            class="table-lined"
            border
            :data="pagedTableList"
            :height="tableHeight"
            v-loading="loadingTree"
            size="small"
            tooltip-effect="light"
            @filter-change="filterChange"
            @sort-change="sortChangeTable"
          >
            <el-table-column label="序号" align="center" width="70">
              <template #default="scope">
                <span>{{ (pager.pageNo - 1) * pager.limit + scope.$index + 1 }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="label"
              label="数据仓库名称"
              min-width="110px"
              show-overflow-tooltip
            >
              <template #default="scope">
                <span class="click-text" @click="textClickHandle(null, scope.row)">
                  {{ scope.row.label }}
                </span>
              </template>
            </el-table-column>
            <el-table-column
              prop="resType"
              label="类型"
              sortable="custom"
              min-width="110px"
              show-overflow-tooltip
            />
            <el-table-column
              prop="isLocal"
              column-key="isLocal"
              label="标识"
              sortable="custom"
              min-width="110px"
              :filters="isLocalFilters"
              :filter-multiple="true"
              filter-placement="bottom-end"
              :formatter="formatIsLocal"
              show-overflow-tooltip
            />
            <el-table-column
              prop="status"
              label="连通性"
              column-key="status"
              min-width="90px"
              :filters="statusFilters"
              :filter-multiple="true"
              filter-placement="bottom-end"
              show-overflow-tooltip
            >
              <template #default="scope">
                <i :class="getStatusIconClass(scope.row)"></i>
              </template>
            </el-table-column>
            <el-table-column
              prop="tableCount"
              label="数据数目"
              min-width="110px"
              show-overflow-tooltip
            />
            <el-table-column
              prop="centerName"
              label="所属数据中心"
              sortable="custom"
              min-width="130px"
              show-overflow-tooltip
            />
            <el-table-column
              prop="createTime"
              label="创建时间"
              sortable="custom"
              min-width="160px"
              show-overflow-tooltip
            />
            <el-table-column
              align="center"
              min-width="90px"
              label="操作"
            >
              <template #default="scope">
                <el-icon
                  :class="[
                    'icon-op',
                    {
                      'cursor-not-allow': disabledEdit,
                    },
                  ]"
                  title="编辑"
                  @click="handleOneRowEdit(scope.row)"
                ><el-icon-edit-outline /></el-icon>
                <el-icon
                  :class="[
                    'icon-op',
                    {
                      'cursor-not-allow': disabledDel,
                    },
                  ]"
                  title="删除"
                  @click="handleOneRowDelete(scope.row)"
                ><el-icon-delete /></el-icon>
              </template>
            </el-table-column>
          </el-table>
        </div>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          class="page-right"
          :current-page="pager.pageNo"
          :page-size="pager.limit"
          :page-sizes="pager.sizes"
          :total="pager.total"
          layout="total, sizes, prev, pager, next, jumper"
        ></el-pagination>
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
    v-model="dialogVisible"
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
      <template #footer><div v-if="dialogVisible" class="dialog-footer">
        <el-button plain size="small" @click="closeDialog()" v-if="!stepOne"
          >取 消</el-button
        >
        <el-button
          size="small"
          plain
          @click="lastStep()"
          v-if="!stepOne && title == '新增仓库'"
          >上一步</el-button
        >
        <el-button
          size="small"
          plain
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
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { Loading as ElIconLoading } from '@element-plus/icons';
import isEqual from 'lodash/isEqual';
import '@/assets/iconfont/iconfont.css';
import BaseUrl from '@/utils/baseUrl';
import WarehouseInfo from './warehouseInfo';
import WarehouseDetail from './warehouseDetail';
import WarehouseType from './warehouseType';


import {
  getResourceTree,
  deleteDataResource } from
'@/api/dataWarehouse/dataWarehouse';

export default {
  data() {
    return {
      dataTime: '',
      imgUrl: BaseUrl.dataresourceImgUrl,

      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label'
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
          return true;
        }
      },
      {
        show: true,
        prop: 'resType',
        label: '类型',
        sortable: 'custom',
        minWidth: '110px'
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
        { text: '托管', value: 2 }],

        formatter: function (row) {
          if (row.isLocal == 1) {
            return '未托管';
          } else if (row.isLocal == 2) {
            return '托管';
          }
        }
      },
      {
        show: true,
        prop: 'status',
        label: '连通性',
        type: 'icon',
        columnKey: 'status',
        filters: [
        { text: '连通', value: 1 },
        { text: '不通', value: 2 }],

        iconClass: function (row) {
          if (row.status == 0) {
            return '';
          } else if (row.status == 1) {
            return 'warehouse-success';
          } else {
            return 'warehouse-error';
          }
        },
        minWidth: '90px'
      },
      {
        show: true,
        prop: 'tableCount',
        label: '数据数目',
        minWidth: '110px'
      },
      {
        show: false,
        prop: 'tableCount',
        label: '探查表数目',
        minWidth: '110px'
      },
      {
        show: false,
        prop: 'tableCount',
        label: '主题数',
        minWidth: '110px'
      },
      {
        show: true,
        prop: 'centerName',
        label: '所属数据中心',
        sortable: 'custom',
        minWidth: '130px'
      },
      {
        show: true,
        prop: 'createTime',
        label: '创建时间',
        sortable: 'custom',
        minWidth: '160px'
      }],

      pager: {
        pageNo: 1,
        limit: 16,
        sizes: [16, 32, 48, 80, 96],
        total: 0
      },
      statusFilters: [
        { text: '连通', value: 1 },
        { text: '不通', value: 2 }
      ],
      isLocalFilters: [
        { text: '未托管', value: 1 },
        { text: '托管', value: 2 }
      ],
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
      testIcon: null,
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
        order: 'desc'
      }
    };
  },
  name: 'dataWarehouse',
  components: {
    WarehouseType,
    WarehouseDetail,
    WarehouseInfo


  },
  mounted() {
    if (this.$route.query.centerId && this.$route.query.centerName) {
      this.expandedList.push(this.$route.query.centerId);
      this.currentNode = {
        id: this.$route.query.centerId,
        label: this.$route.query.centerName,
        type: 1
      };
    }
    this.getResourceTree();
    this.queryValue = Object.assign({}, this.$route.query);
    this.loadFlag = false;
  },
  activated() {
    // 从数据中心跳转过来时 要重新加载数据
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query);
      this.expandedList = [];
      if (this.$route.query.centerId && this.$route.query.centerName) {
        this.expandedList.push(this.$route.query.centerId);
        this.currentNode = {
          id: this.$route.query.centerId,
          label: this.$route.query.centerName,
          type: 1
        };
      }
      this.getResourceTree();
    }
  },
  deactivated() {
    this.loadFlag = true;
  },
  methods: {
    // 图标获取
    getIcon(icon) {
      let style = 'url(data:image/png;base64,' + icon + ') no-repeat';
      return { background: style };
    },
    // 数据仓库树形图
    getResourceTree() {
      const startDate = this.dataTime ? this.dataTime[0] : '';
      const endDate = this.dataTime ? this.dataTime[1] : '';

      const params = {
        queryKey: this.resNameInput,
        startDate,
        endDate
      };
      this.loadingTree = true;
      return new Promise((resolve, reject) => {
        getResourceTree(params).
        then((response) => {
          resolve(response);
          this.loadingTree = false;
          // 树形图
          this.treeData = response.data;
          // 卡片列表
          this.tableList = [];
          this.listData = [];
          this.listDataAll = [];
          for (let i = 0; i < this.treeData.length; i++) {
            if (this.treeData[i].children.length == 0) {
              continue;
              1;
            }
            for (let j = 0; j < this.treeData[i].children.length; j++) {
              // 类型节点ID处理
              this.treeData[i].children[j].id =
              this.treeData[i].children[j].pid +
              this.treeData[i].children[j].id;
              if (this.treeData[i].children[j].children.length == 0) {
                continue;
              }
              for (
              let k = 0;
              k < this.treeData[i].children[j].children.length;
              k++)
              {
                this.listDataAll.push(
                  this.treeData[i].children[j].children[k]
                );
              }
            }
          }
          if (this.currentNode) {
            this.$nextTick(() => {
              this.$refs.dataSourceTree.setCurrentKey(this.currentNode.id);
              this.handleNodeClick(this.currentNode);
            });
          }
          // 卡片
          this.pager.pageNo = 1;
          this.listData = this.listDataAll.slice(
            (this.pager.pageNo - 1) * this.pager.limit,
            this.pager.pageNo * this.pager.limit
          );
          this.pager.total = this.listDataAll.length;
          // 列表
          this.tableList = this.listDataAll;
          this.listDataTemp = this.tableList;
          this.sortChangeTable(this.currentSort);
        }).
        catch((error) => {
          this.treeData = [];
          this.initPagination();
          this.loadingTree = false;
          reject(error);
        });
      });
    },
    // 点击的排序的字段
    sortChangeTable(result) {
      let column = result.prop;
      let order = result.order;
      this.tableList = this.listDataTemp.sort(this.compare(column, order));
      this.currentSort = {
        prop: column,
        order: order
      };
    },
    compare(prop, sort) {
      return function (obj1, obj2) {
        var value1 = obj1[prop];
        var value2 = obj2[prop];
        if (typeof value1 === 'string' && typeof value2 === 'string') {
          const res = value1.localeCompare(value2, 'zh');
          return sort === 'asc' || sort === 'ascending' ? res : -res;
        } else {
          if (value1 <= value2) {
            return sort === 'asc' || sort === 'ascending' ? -1 : 1;
          } else if (value1 > value2) {
            return sort === 'asc' || sort === 'ascending' ? 1 : -1;
          }
        }
      };
    },
    formatIsLocal(row) {
      if (row.isLocal == 1) {
        return '未托管';
      } else if (row.isLocal == 2) {
        return '托管';
      }
      return '';
    },
    getStatusIconClass(row) {
      if (row.status == 1) {
        return 'warehouse-success';
      } else if (row.status == 2) {
        return 'warehouse-error';
      }
      return '';
    },
    // 表格过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null;
      for (const i in filters) {
        row = i;
      }
      // 连通性状态
      if (row === 'status') {
        this.statusFilter = filters.status;
      }
      // 标识
      if (row === 'isLocal') {
        this.isLocalFilter = filters.isLocal;
      }
      if (this.statusFilter.length > 0) {
        this.tableList = this.listDataTemp.filter(
          (item) => this.statusFilter.indexOf(item.status) > -1
        );
        this.pager.total = this.tableList.length;
      } else if (this.isLocalFilter.length > 0) {
        this.tableList = this.listDataTemp.filter(
          (item) => this.isLocalFilter.indexOf(item.isLocal) > -1
        );
        this.pager.total = this.tableList.length;
      } else {
        this.tableList = this.listDataTemp;
        this.pager.total = this.tableList.length;
      }
    },
    // 树形图搜索 — 实时键入
    handleTreeInput(val) {
      this.$refs.dataSourceTree.filter(val);
    },
    // 树形图搜索 — 回车提交
    handleTreeSearch(val) {
      this.$refs.dataSourceTree.filter(val);
    },
    // 树节点过滤
    filterNode(value, data) {
      if (!value) return true;
      return data.label.toUpperCase().indexOf(value.toUpperCase()) !== -1;
    },
    // 树节点展开
    nodeExpand(node) {
      let nodeId = node.id;
      this.expandedList.push(nodeId);
    },
    // 树节点收缩
    nodeCollapse(node) {
      let nodeId = node.id;
      this.expandedList.splice(this.expandedList.indexOf(nodeId), 1);
    },
    // 展开节点记录清除
    beforeUnmount() {
      this.expandedList = [];
    },
    // 树节点选择
    handleNodeClick(data) {
      this.currentNode = data;
      this.pager.pageNo = 1;
      if (data.type == 1 || data.type == 2) {
        if (data.type == 1) {
          this.listDataTemp = this.listDataAll.filter(
            (item) => data.label == item.centerName
          );
        } else {
          this.listDataTemp = this.listDataAll.filter(
            (item) => data.label == item.resType && data.pid == item.centerId
          );
        }
        this.listData = this.listDataTemp.slice(
          (this.pager.pageNo - 1) * this.pager.limit,
          this.pager.pageNo * this.pager.limit
        );
        this.pager.total = this.listDataTemp.length;
        this.tableList = this.listDataTemp;
        this.sortChangeTable(this.currentSort);
        this.infoVisible = false;
      } else if (data.type == 3) {
        this.infoVisible = true;
        this.resourceId = data.id;
        this.resourceType = data.resType;
        this.version = data.version;
        this.isLocal = data.isLocal;
        this.classify = data.classify;
      }
    },
    // 每页展示记录数选择
    handleSizeChange(val) {
      this.pager.limit = val;
      this.listData = this.tableList.slice(
        (this.pager.pageNo - 1) * this.pager.limit,
        this.pager.pageNo * this.pager.limit
      );
    },
    // 分页
    handleCurrentChange(val) {
      this.pager.pageNo = val;
      this.listData = this.tableList.slice(
        (this.pager.pageNo - 1) * this.pager.limit,
        this.pager.pageNo * this.pager.limit
      );
    },
    // 表格初始化
    initPagination() {
      this.pager.pageNo = 1;
      this.pager.limit = 16;
      this.pager.total = 0;
      this.listData = [];
      this.listDataAll = [];
    },
    // 详情跳转
    textClickHandle(column, row, prop) {
      this.infoVisible = true;
      this.resourceId = row.id;
      this.resourceType = row.resType;
      this.expandedList.push(row.id);
      this.currentNode = row;
      this.getResourceTree();
    },
    // 数据仓库编辑
    handleOneRowEdit(row) {
      if (this.disabledEdit) {
        return;
      }
      this.resourceId = row.id;
      this.resourceType = row.resType;
      this.title = '编辑数据仓库信息';
      this.dialogVisible = true;
      this.stepOne = false;
    },
    // 数据仓库删除
    handleOneRowDelete(row) {
      if (this.disabledDel) {
        return;
      }
      this.$confirm('是否删除当前记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error'
      }).
      then(() => {
        let params = {
            resourceId: row.id
          },
          _this = this;
        return new Promise((resolve, reject) => {
          deleteDataResource(params).
          then((response) => {
            resolve(response);
            _this.addDialogVisible = false;
            _this.sendMessage('删除成功', 'success');
            _this.getResourceTree();
          }).
          catch((error) => {
            reject(error);
          });
        });
      }).
      catch(() => {});
    },
    // 数据仓库列表查询
    searchWarehouse() {
      if (this.disabledQuery) {
        return;
      }
      this.getResourceTree();
    },
    // 编辑数据仓库信息
    editDataResource(data) {
      if (this.disabledEdit) {
        return;
      }
      this.stepOne = false;
      this.title = '编辑数据仓库信息';
      this.dialogVisible = true;
      if (this.$refs.formCreated) {
        this.$refs.formCreated.form = {};
      }
      this.resInfo = JSON.parse(JSON.stringify(data));
    },
    // 是否托管处理
    setIsLocalDetail(isLocalDetail) {
      this.isLocalDetail = isLocalDetail;
    },
    // 下一步
    nextStep(resourceType, isLocalDetail) {
      if (!resourceType) {
        this.sendMessage('请选择数据仓库类型', 'warning');
        return;
      }
      this.stepOne = false;
      this.title = '新增仓库';
      this.resourceType = resourceType;
      this.isLocalDetail = isLocalDetail;
      this.resourceId = '';
    },
    // 上一步
    lastStep() {
      this.stepOne = true;
      this.title = '选择数据仓库类型';
    },
    // 测试连通
    testConnect() {
      this.testIcon = ElIconLoading;
      this.$refs.formCreated.testConnect();
    },
    // 测试loading结束
    testConnectFinish() {
      this.testIcon = null;
      this.testConnected = true;
    },
    // 提交表单
    submitForm() {
      this.$refs.formCreated.submitForm();
    },
    // 新增数据源
    addWarehouse() {
      if (this.disabledAdd) {
        return;
      }
      this.dialogVisible = true;
    },
    // 切换展示
    toggleShow() {
      this.showType = this.showType == 'card' ? 'list' : 'card';
      this.showContent =
      this.showType == 'card' ? '切换图表展示' : '切换图形展示';
    },
    // 关闭弹框
    closeDialog(type) {
      this.dialogVisible = false;
      this.stepOne = true;
      this.resInfo = null;
      this.isLocalDetail = 0;
      if (this.$refs.formCreated) {
        const f = this.$refs.formCreated;
        f.$refs.warehouseForm?.resetFields();
        f.$refs.additionalForm?.resetFields();
        f.$refs.createdForm?.$f?.clearValidateState?.();
        f.$refs.createdForm?.$f?.destroy?.();
      }
      if (this.testConnected) {
        // 仓库概况刷新
        if (this.infoVisible) {
          this.$refs.warehouseInfo.refreshDataResource();
        }
        // 仓库列表刷新
        if (!this.infoVisible) {
          this.searchWarehouse();
        }
      }
      this.testConnected = false;
      this.testIcon = null;
      if (type == 'submit') {
        // 仓库概况刷新
        if (!this.dialogVisible && this.infoVisible) {
          this.$refs.warehouseInfo.refreshDataResource();
          this.getResourceTree();
        }
        // 仓库列表刷新
        if (!this.dialogVisible && !this.infoVisible) {
          this.searchWarehouse();
        }
      }
    },
    // 刷新树形图
    refreshResourceTree(node) {
      this.currentNode = node;
      if (undefined != this.currentNode && this.currentNode != null) {
        this.refreshResourceTreeNode();
      } else {
        this.getResourceTree();
      }
    },
    refreshResourceTreeNode() {
      // console.info(this.currentNode)
      for (let i = 0; i < this.treeData.length; i++) {
        if (this.treeData[i].children.length == 0) {
          continue;
        }
        for (let j = 0; j < this.treeData[i].children.length; j++) {
          // 类型节点ID处理
          this.treeData[i].children[j].id =
          this.treeData[i].children[j].pid + this.treeData[i].children[j].id;
          if (this.treeData[i].children[j].children.length == 0) {
            continue;
          }
          for (
          let k = 0;
          k < this.treeData[i].children[j].children.length;
          k++)
          {
            let resNode = this.treeData[i].children[j].children[k];
            if (resNode.id === this.currentNode.id) {
              resNode.status = this.currentNode.status;
              return;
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
        showClose: true
      });
    }
  },
  computed: {
    pagedTableList: function () {
      const start = (this.pager.pageNo - 1) * this.pager.limit;
      const end = start + this.pager.limit;
      return this.tableList.slice(start, end);
    },
    scrollerHeight: function () {
      return window.innerHeight - 280;
    },
    tableHeight: function () {
      return window.innerHeight - 218;
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || [];
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增');
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑');
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除');
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询');
    }
  },
  watch: {
    tableList() {
      this.pager.pageNo = 1;
    }
  }
};</script>

<style lang="scss" scoped>
@import '@/assets/iconfont/iconfont.css';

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
  background-color: #fff;
  .content-left {
    width: 230px;
    height: 100%;
    float: left;
    padding: 15px 5px;
    box-sizing: border-box;
    border-right: 1px solid #cccfd1;
    .search-wrap {
      text-align: center;
    }
    .filter-tree {
      height: calc(100% - 75px);
      overflow: auto;
      .tree-icon {
        display: inline-block;
        vertical-align: middle;
        width: 14px;
        height: 14px;
        margin-right: 10px;
      }
      .data-center-icon {
        background: url(@/assets/image/icon-datacenter.png) center center
          no-repeat;
        background-size: 100% 100%;
      }
    }
  }
    .content-right {
      float: left;
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      padding: 10px;
      box-sizing: border-box;
      overflow: hidden;
      .search-div {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;
        height: 32px;
        flex-shrink: 0;
        padding-top: 0px;
      }
      .el-card__header{
        height: 10px;
      }
      .card-div {
        width: 100%;
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;

        .card-content {
          flex: 1;
          min-height: 0;
          overflow: auto;
        }

        .card-img-container {
          width: 100%;
          height: 100px;
          text-align: center;
          .card-img {
            width: 150px;
            height: 100px;
          }
        }
      }
      .card-div.el-loading-parent--relative {
        position: static !important;
      }
      .list-div {
        width: 100%;
        flex: 1;
        min-height: 0;
        padding: 12px 0 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
  }
  .content-right > div {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .connect-status-error {
    background: url(@/assets/image/connect-error.png) no-repeat center right;
    background-size: 100% 100%;
  }
  .tree-connect-status-unknown {
    background: url(@/assets/image/icon-tree-unknown.png) no-repeat center
      right;
    background-size: 100% 100%;
  }
  .tree-connect-status-success {
    background: url(@/assets/image/icon-warehouse-success.png) no-repeat center
      right;
    background-size: 100% 100%;
  }
  .tree-connect-status-error {
    background: url(@/assets/image/icon-warehouse-error.png) no-repeat center
      right;
    background-size: 100% 100%;
  }
}

.warehouse-box {
  height: calc(100% - 40px);
  border: 1px solid #f5f7f8;
  border-radius: 8px;
}

:deep(.warehouse-box .warehouse-box-card){
  border: 1px solid transparent;
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, rgba(109, 110, 110, 0.514), rgba(114, 113, 113, 0.459) 45%, rgba(124, 123, 123, 0.199)) border-box;
  cursor: pointer;
  position: relative;
  box-shadow: 0 2px 8px rgba(48, 49, 51, 0.06);
  transition: box-shadow 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

:deep(.warehouse-box .warehouse-box-card:hover){
  transform: translateY(-2px);
  background:
    linear-gradient(#fff, #fff) padding-box,
    linear-gradient(135deg, rgba(0, 194, 222, 0.9), rgba(98, 224, 237, 0.72) 52%, rgba(0, 194, 222, 0.34)) border-box;
  box-shadow: 0 8px 20px rgba(0, 194, 222, 0.14);
}

.card-context {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  line-height: 1.2;
  text-align: center;
}

.card-title {
  color: #303133;
  font-size: 14px;
  width: 100%;
  // background-color: #c71a1a;
  text-align: center;
}

.click-text {
  color: #00c2de;
  cursor: pointer;
}

.connect-status {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 18px;
  height: 18px;
  z-index: 1;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 100% 100%;
}

.connect-status-unknown {
  background-image: url(@/assets/image/icon-tree-unknown.png);
}

.connect-status-success {
  background-image: url(@/assets/image/icon-warehouse-success.png);
}

.connect-status-error {
  background-image: url(@/assets/image/icon-warehouse-error.png);
}

</style>

<style lang="scss">
.warehouse-content .warehouse-success {
  width: 17px;
  height: 17px;
  display: inline-block;
  background: url(@/assets/image/icon-warehouse-success.png) no-repeat center;
  background-size: 100% 100%;
}
.warehouse-content .warehouse-error {
  width: 17px;
  height: 17px;
  display: inline-block;
  background: url(@/assets/image/icon-warehouse-error.png) no-repeat center;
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

.warehouse-content .el-table th.gutter {
  display: table-cell !important;
}

.warehouse-box .el-card {
  margin: 5px;
  border-radius: 8px;
}

.warehouse-box .el-card__body {
  padding: 4%;
  background-color: #fff;
}

.detail-dialog {
  padding: 0;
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

  .el-dialog__header {
    padding: 0 20px;
    margin-right: 0;
    height: 50px;
    line-height: 50px;
  }

  .el-dialog__headerbtn {
    height: 50px;
  }

  .el-dialog__body {
    flex: 1;
    overflow-y: auto;
    padding: 20px 40px 20px 20px;
  }

  .el-dialog__footer {
    padding: 16px 24px;
    border-top: 1px solid #F0F2F5;
  }

}
</style>
