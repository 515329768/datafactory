<!--
 * @Author: dingguanfei dingguanfei@sanhui.cn
 * @Date: 2024-03-05 10:36:20
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-03 10:51:07
 * @FilePath: \governance\src\views\page\dataJobs\dataReconciliation\reconcliliationConfiguration\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!--对账管理 -->
<template>
  <div class="reconciliation-monitoring">
    <div class="reconciliation-monitoring-inner">
      <data-form
        :filterTableFlag="filterTableFlag"
        @updateValue="handleUpdateValueByForm"
        @filterTable="filterTable"
        @btnClick="handleClickByForm"
      >
      </data-form>
      <df-table-main
        v-if="isTableRender"
        v-loading="loading"
        class="mt-10"
        size="small"
        height="calc(100vh - 255px)"
        :data="tableData"
        :clear-all="clearAll"
        :page-config="pageConfig"
        :columns="tableColumns"
        @sortChange="sortChange"
        @pageChange="pageChange"
        @sizeChange="sizeChange"
        @filterChange="filterChange"
        @selectionChange="handleSelectionChange"
      >


        <template #row-settings="scope">
          <el-link type="primary" :test="scope" :underline="false" @click="handleClickTableItem(scope.row, 'edit')">编辑</el-link>
          <el-divider direction="vertical"></el-divider>
          <el-link type="primary" :test="scope" :underline="false" @click="handleClickTableItem(scope.row, 'dz')">对账</el-link>
        </template>
      </df-table-main>
    </div>

    <component
      :is="dialogConfig.component"
      :type="dialogConfig.type"
      :visible="dialogVisible"
      :dialog-config="dialogConfig"
      :row-data="currentRowData"
      :selection-data="multipleSelection"
      @close="handleCloseDialog"
      @updateValue="handleUpdateList"
    >
    </component>

  </div>
</template>
<script>
import { markRaw } from 'vue'
import {
  DataForm,
  TableColumnsDialog,
  AddSetting,
  PushSetting,
  WarnSetting,
  ConfimSetting,
} from "./components/index";
import { DfTableMain } from "@/components/df-table-main";
import { TableColumns } from "./config";
import { getDataOrgFromConfig, getConfigList } from "@/api/dataJob/dataReconciliation";
import { objClearEmptyData, objectFreeze } from "@/utils/index";
import { formatDateDayjs } from "@/utils/dayjs";
import commonMessage from "@/mixins/common-message";
import { DfBaseDialog } from "@/components/df-base-dialog";
// 弹窗配置
const DailogSetting = {
  add: {
    title: "新增数据资源对账配置",
    width: "950px",
    component: markRaw(AddSetting),
  },
  edit: {
    title: "编辑数据资源对账配置",
    width: "950px",
    component: markRaw(AddSetting),
  },
  push: {
    title: "数据对账结果推送配置",
    width: "950px",
    component: markRaw(PushSetting),
  },
  multiplePush: {
    title: "数据对账结果推送配置",
    width: "950px",
    component: markRaw(PushSetting),
  },
  warn: {
    title: "告警",
    component: markRaw(WarnSetting),
    width: "950px",
  },
  enable: {
    title: "启用",
    width: "450px",
    tip: "是否继续本次操作？",
    component: markRaw(ConfimSetting),
  },
  disable: {
    title: "禁用",
    width: "450px",
    tip: "是否继续本次操作？",
    component: markRaw(ConfimSetting),
  },
  del: {
    title: "删除",
    width: "450px",
    tip: "是否继续本次操作？",
    component: markRaw(ConfimSetting),
  },
};

export default {
  name: "ReconcliliationConfiguration",
  components: {
    DfTableMain,
    DfBaseDialog,
    TableColumnsDialog,
    DataForm,
    AddSetting,
    PushSetting,
    WarnSetting,
    ConfimSetting,
  },
  mixins: [commonMessage],
  data() {
    return {
      form: {}, // 接收表单搜索的条件
      sort: {}, // 接收表格排序字段
      filter: {}, // 接收表格筛选条件
      dialogVisible: false,
      params: {
        // sortFiled: "checkTime",
        // sortType: "desc"
      }, // 接收表格筛选条件，为0是要传
      pageConfig: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      tableData: [], // 表格数据
      tableColumns: [], // 表格配置数据
      tableColumnsDialogVisible: false, // 筛选器功能
      isTableRender: false, // table 重新刷新
      loading: false, // 加载标志
      tableTimer: null, // setTimeout
      filterTableFlag: true, // true 没过滤过
      diffHeight: 265, //calc(100vh - 265px)
      exportLoading: false, // 导出中判断值
      defaultDate: [new Date(), new Date()], // 默认日期
      currentRowData: {},
      multipleSelection: [],
      dialogVisibleTimer: null,
      dialogConfig: {},
      dialogTitle: "",
      dialogType: "add",
      dialogWidth: "400px",
      clearAll: true // 清空表格
    };
  },
  created() {
    this.initTableColumns();
    //this._getConfigList();
    this._getDataOrg();
  },
  methods: {
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    handleClickTableItem(row, type) {
      if (type === "dz") return this.goPage(row);
      this.currentRowData = row;
      this.setDialogConfig(type);
      this.setDiaologVisible();
    },
    /**
     * @description 设置弹窗的值
     */
    setDiaologVisible() {
      clearTimeout(this.dialogVisibleTimer);
      this.dialogVisibleTimer = setTimeout(() => {
        this.dialogVisible = true;
      }, 10);
    },
    /**
     * @description 获取表单的数据
     * @param {Object} data 表单值
     */
    handleUpdateValueByForm(data, type) {
      if (type === "reset") {
        this.sort = {};
        this.filter = {};
        this.clearAll = true;
      }
      this.form = data;
      this.pageConfig.pageNo = 1;
      this._getConfigList();
    },
    /**
     * @description 关闭弹窗，重置配置
     */
    handleCloseDialog() {
      this.dialogVisible = false;
      this.dialogConfig = {};
    },
    /**
     * @description 刷新列表
     */
    handleUpdateList() {
      this.handleCloseDialog();
      this._getConfigList();
    },
    /**
     * @description 设置弹窗
     */
    setDialogConfig(type) {
      const item = DailogSetting[type] || {};
      this.dialogConfig = {
        type,
        ...this.dialogConfig,
        ...item,
      };
    },
    /**
     * @description 按钮点击集合
     * @param {Object} data 按钮配置数据和表单数据
     */
    handleClickByForm(data) {
      this.dialogVisible = false;
      if (data.type !== "add" && !this.multipleSelection.length)
        return this._showEorrMessage("请先选择需要操作的数据", "warning");
      this.setDialogConfig(data.type);
      this.setDiaologVisible();
    },
    /**
     * @description 显示表格过滤字段弹窗
     */
    filterTable() {
      this.tableColumnsDialogVisible = true;
    },
    /**
     * @description 初始化table表格字段
     */
    initTableColumns() {
      this.tableColumns = objectFreeze(TableColumns);
      this.isTableRender = true;
      //this.filterTableFlag = filterColumns.length === TableColumns.length;
    },
    /**
     * @description 获取数据
     */
    setTableColumns(columns) {
      this.isTableRender = false;
      const filterColumns = [];
      columns.forEach((item) => {
        if (item.checked || item.disabled) {
          const obj = TableColumns.find((t) => t.prop === item.prop);
          filterColumns.push(obj);
        }
      });
      this.tableColumns = objectFreeze(filterColumns);
      this.filterTableFlag = TableColumns.length === filterColumns.length;
      this.tableTimer && clearTimeout(this.tableTimer);
      this.tableTimer = setTimeout(() => {
        this.isTableRender = true;
      }, 200);
    },
    /**
     * @description 打开对账管理页面
     * @param {Object} row 对账某行值
     * //参数为:accMethod为这条记录的对账方法 & searchType=dataResourceId & searchVal=这条记录的数据资源标识
     */
    goPage(row) {

      this.$router.push({
        name: "dataReconcilitionItem",
        query: {
          accMethod: row.accMethod,
          searchType: 'dataResourceId',
          searchVal: row.dataResourceId
        }
      });
    },
    /**
     * @description 表格筛选 过滤字段
     * @param {Object} filters 过滤字段值
     */
    filterChange(filters) {
      if (filters) {
        const key = Object.keys(filters)[0];
        const value =
          filters[key] && filters[key].length ? filters[key].join(",") : "";
        let data = { [key]: value };
        this.filter = {
          ...this.filter,
          ...data
        };
        this.pageConfig.pageNo = 1;
        this._getConfigList();
      }
    },
    /**
     * @description 表格排序，默认updateTime-账单日期
     * @param {Object} sort 表格自定义排序返回的对象，order,prop
     */
    sortChange(sort) {
      if (sort) {
        const sortOrder = sort.order === "ascending" ? "asc" : "desc";
        let sortName = !sort.order ? "updateTime" : sort.prop;
        if (sortName === 'accTimeStr') sortName = 'accTime';
        const data = { sortName, sortOrder };
        this.sort = data;
        this.pageConfig.pageNo = 1;
        this._getConfigList();
      }
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    sizeChange(size) {
      this.pageConfig.limit = size;
      this._getConfigList();
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    pageChange(page) {
      this.pageConfig.pageNo = page;
      this._getConfigList();
    },
    /**
     * @description 设置默认日期
     */
    getDate() {
      const [updateTimeBegin, updateTimeEnd] = this.defaultDate;
      const format = "YYYY-MM-DD";
      return {
        updateTimeBegin: formatDateDayjs(updateTimeBegin, format),
        updateTimeEnd: formatDateDayjs(updateTimeEnd, format),
      };
    },
    /**
     * @description 合并请求参数
     */
    getParams() {
      const { limit: pageSize, pageNo: currentPage } = this.pageConfig;
      const form = objClearEmptyData(this.form);
      const filter = objClearEmptyData(this.filter, true);
      const mergeData = {
        ...this.params,
        ...this.sort,
        ...filter,
        ...form,
        pageSize,
        currentPage,
      };
      return mergeData;
    },
    /**
     * 获取数据源数据
     */
    async _getDataOrg() {
      this.loading = true;
      const res = await getDataOrgFromConfig({})
      const result = res.data || [];
      const filters = result.map(item => {
        return {
          text: item,
          value: item
        };
      });
      this.tableColumns.find(item => {
        if (item.prop === "dataOrgType") {
          item.filters = filters;
        }
      });
      this._getConfigList();
    },
    /**
     * 获取数据
     */
    async _getConfigList() {
      this.loading = true;
      const params = this.getParams();
      const mergeParams = {
        accMethod: "", // 对账方法
        //dataOrg: "jz", //数据来源:多个值之间使用逗号隔开
        searchType: "all", // 查询类型
        searchVal: "", // 查询值
        sortName: "updateTime", // 排序字段名称
        sortOrder: "desc", // 排序方式:desc/asc
        status: "", // 状态
        updateTimeBegin: "", // 更新开始时间
        updateTimeEnd: "", // 更新结束时间
        currentPage: 1, // 当前页
        pageSize: 10, // 页大小
        ...params,
      };
      try {
        const res = await getConfigList(mergeParams);
        if (res && res.data) {
          const { list, total } = res.data;
          this.tableData = list || [];
          this.pageConfig.total = total;
        }
      } catch (error) {}
      setTimeout(() => {
        this.loading = false;
        this.clearAll = false;
      }, 100);
    },
  },
};
</script>
<style lang="scss" scoped>
@import "src/styles/main-content.scss";
.reconciliation-monitoring {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
  }
}
</style>
