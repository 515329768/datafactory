<template>
  <div class="cont-wrap">
    <div class="content">
      <div style="margin-top: 10px">
        <el-form
          ref="form"
          :model="queryParams"
          label-width="90px"
          size="small"
          :inline="true"
        >
          <el-form-item label="对账环节：">
            <el-select
              v-model="queryParams.linkType"
              style="width: 100%"
              placeholder="请选择"
            >
              <el-option
                v-for="item in linkTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="对账日期：">
            <el-date-picker
              v-model="queryParams.checkTime"
              type="daterange"
              range-separator="~"
              value-format="yyyy-MM-dd"
              size="small"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item style="margin-top: -1px">
            <el-input
              v-model="queryParams.resourceName"
              :prefix-icon="ElIconSearch"
              placeholder="请输入数据名称"
              class="searchInput"
              @keyup.enter.native="queryButtonClick"
              clearable
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              :icon="ElIconSearch"
              size="small"
              :disabled="disabledQuery"
              @click="queryButtonClick()"
              >搜索</el-button
            >
          </el-form-item>
        </el-form>
      </div>

      <el-table
        class="syn-table"
        stripe
        border
        :data="analysisList"
        tooltip-effect="dark"
        size="small"
        style="width: 100%; overflow-y: auto"
        :height="scrollerHeight - 240"
        @sort-change="sortChange"
        :row-class-name="tableRowClass"
        :header-cell-style="{ height: '38px', padding: '0px 0' }"
        highlight-current-row
        v-loading="isLoading"
      >
        <el-table-column
          type="index"
          align="center"
          show-overflow-tooltip
          width="120"
          label="序号"
        >
          <template #default="scope">
            <span>{{ scope.$index + (pageIndex - 1) * pageSize + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="rrId"
          v-if="false"
          min-width="120"
          align="center"
          label="序号"
        >
        </el-table-column>
        <el-table-column
          prop="resourceName"
          min-width="120"
          align="center"
          label="数据名称"
        >
        </el-table-column>
        <el-table-column
          prop="resourceId"
          min-width="120"
          align="center"
          label="数据集编码"
        >
        </el-table-column>
        <el-table-column
          prop="linkType"
          align="center"
          min-width="120"
          label="对账环节"
        >
          <template #default="scope">
            <div>
              {{ scope.row.linkType | linkTypeFormat(scope.row.linkType) }}
            </div>
          </template>
        </el-table-column>

        <el-table-column
          prop="checkTime"
          sortable="custom"
          :formatter="checkTimeFormat"
          align="center"
          min-width="120"
          label="对账日期"
        >
        </el-table-column>
        <el-table-column
          prop="sumCount"
          sortable="custom"
          align="center"
          min-width="120"
          label="总账单数"
        >
        </el-table-column>
        <el-table-column
          prop="successCount"
          sortable="custom"
          align="center"
          min-width="120"
          label="对账成功数"
        >
        </el-table-column>
        <el-table-column
          prop="faildCount"
          sortable="custom"
          align="center"
          min-width="120"
          label="对账失败数"
        >
        </el-table-column>
        <el-table-column
          prop="successPercent"
          sortable="custom"
          align="center"
          min-width="120"
          label="成功率(%)"
        >
        </el-table-column>

        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>

      <el-pagination
        @size-change="pageSizeChange"
        @current-change="pageIndexChange"
        style="text-align: right; margin: 10px 0 0 0"
        :current-page="this.pageIndex"
        :page-size="this.pageSize"
        :page-sizes="this.pageSizes"
        :total="this.totalCount"
        layout="total, sizes,prev, pager, next, jumper"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { ElMessage as Message } from 'element-plus'
import { getReconciliationAnalysisInfo } from "@/api/analysis";
export default {
    data() {

      return {
          index: 1,
isLoading: false,
analysisList: [],
queryParams: {
linkType: 0,
billType: 0,
checkTime: [],
resourceName: "",
},
linkTypeOptions: [
{
value: 0,
label: "全部",
},
{
value: 1,
label: "接入环节",
},
{
value: 2,
label: "处理环节",
},
{
value: 3,
label: "入库环节",
},
],
billTypeOptions: [
{
value: 0,
label: "全部",
},
{
value: 2,
label: "接收方对账单",
},
{
value: 1,
label: "提供方对账单",
},
],
pageSize: 30,
pageIndex: 1,
pageSizes: [20, 30, 40, 50, 100],
totalCount: 0,
sortColumn: "",
sortType: "",
          ElIconSearch,
      }
    },
    name: "reconciliationAnalysis",
mounted() {
this.queryButtonClick(true);
},
methods: {
    getImageUrl,
sortChange(column) {
this.sortColumn = column.prop;
if (column.order === "ascending") {
  this.sortType = "asc";
} else {
  this.sortType = "desc";
}
this.queryAnalysisList();
},
billTypeFormat(row) {
var billTypeStr;
switch (row.billType) {
  case 1:
    billTypeStr = "提供方对账单";
    break;
  case 2:
    billTypeStr = "接收方对账单";
    break;
}
return billTypeStr;
},
// 每页展示条数选择
pageSizeChange(val) {
this.pageSize = val;
this.queryAnalysisList();
},
// 页号变化
pageIndexChange(val) {
this.pageIndex = val;
this.queryAnalysisList();
},
// 页号变化
queryButtonClick(init) {
if (!init && this.disabledQuery) {
  return;
}
this.pageIndex = 1;
this.queryAnalysisList();
},
checkTimeFormat(row) {
var checkTime = row.checkTime;
const zoneDate = new Date(checkTime).toJSON();
var date = new Date(+new Date(zoneDate) + 8 * 3600 * 1000)
  .toLocaleDateString()
  .replace(/T/g, " ")
  .replace(/\.[\d]{3}Z/, "");
return date;
},
setQueryParams() {
var startDate = "";
var endDate = "";
if (this.queryParams.checkTime != null) {
  startDate = this.queryParams.checkTime[0];
  endDate = this.queryParams.checkTime[1];
}
let params = {
  resourceName: this.queryParams.resourceName,
  linkType: this.queryParams.linkType,
  startCheckTime: startDate,
  endCheckTime: endDate,
  pageNum: this.pageIndex,
  pageSize: this.pageSize,
  sortColumn: this.sortColumn,
  sortType: this.sortType,
};
return params;
},
queryAnalysisList() {
let params = this.setQueryParams();
this.isLoading = true;
return new Promise((resolve, reject) => {
  getReconciliationAnalysisInfo(params)
    .then((response) => {
      resolve(response);
      let result = response.data;
      this.analysisList = result.records;
      this.totalCount = result.total;
    })
    .catch((error) => {
      this.totalCount = 0;
      this.isLoading = false;
      this.analysisList = [];
      var errorMsg = "调用对账分析查询接口失败：" + error.toString();
      reject(errorMsg);
    })
    .finally((this.isLoading = false));
});
},
sendMessage(messageText, type) {
if (type === "error") {
  return Message({
    message: messageText,
    type: "error",
    duration: 2 * 1000,
  });
} else {
  return Message({
    message: messageText,
    type: "info",
    duration: 2 * 1000,
  });
}
},
// 行样式
tableRowClass({ row, rowIndex }) {
if (rowIndex % 2 !== 0) {
  return "bgf8f9fc";
} else {
  return "";
}
},
},
filters: {
linkTypeFormat(linkType) {
var linkTypeStr;
switch (linkType) {
  case 1:
    linkTypeStr = "接入环节";
    break;
  case 2:
    linkTypeStr = "处理环节";
    break;
  case 3:
    linkTypeStr = "入库环节";
    break;
}
return linkTypeStr;
},
},
computed: {
scrollerHeight: function () {
return window.innerHeight;
},
operateAuth: function () {
return this.$store.state.permission.operateAuth["数据对账"] || [];
},
disabledAdd: function () {
return !this.operateAuth.includes("新增");
},
disabledEdit: function () {
return !this.operateAuth.includes("编辑");
},
disabledDel: function () {
return !this.operateAuth.includes("删除");
},
disabledQuery: function () {
return !this.operateAuth.includes("查询");
},
}
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-wrap {
  display: flex;
  flex: 1;
  height: calc(100% - 15px);
  .content {
    overflow-y: auto;
    background: #fff;
    height: 100%;
    width: 100%;
    padding: 10px 20px 0px;
  }
}
.table-select-column {
  width: 110px;
  padding-left: 0px;
  padding-right: 0px;
  left: -20px;
  height: 30px;
  display: block;
}
</style>
