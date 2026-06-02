<template>
  <div class="page-dealwrapper" v-loading="this.$store.state.golbalLoading">
    <div class="page-title">
      <div>
        从{{ this.$route.query.sourceChiName }}协议到{{
          this.$route.query.resourceChiName
        }}协议的提取规则
      </div>
    </div>
    <div class="page-content">
      <div class="extract-rules-gro">
        <el-tabs v-model="activeName" type="card" @tab-click="tabClick()">
          <el-tab-pane
            v-for="item in ruleNameList"
            :key="item.ruleId"
            :label="item.ruleName"
            :name="item.ruleId"
          >
            <span slot="label" class="slot-label-rule">{{
              item.ruleName
            }}</span>
            <div style="padding: 12px 0; text-align: right">
              <!-- 暂时注释:disabled="disabledEdit" -->

              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goCreatMap(item)"
                >编辑</el-button
              >
              <el-button
                plain
                size="small"
                :disabled="disabledDel"
                @click="deleteRule(item)"
                >删除</el-button
              >
            </div>
            <el-table
              :data="tableGroData"
              max-height="500"
              class="my-table"
              border
              @sort-change="sortChange"
            >
              <el-table-column
                prop="iofId"
                sortable
                label="源字段序号"
                width="120"
              ></el-table-column>
              <el-table-column
                min-width="160"
                prop="inputInternCode"
                label="源字段数据元"
              ></el-table-column>
              <el-table-column
                min-width="160"
                prop="iofEngName"
                label="源字段英文名"
                show-overflow-tooltip
              ></el-table-column>
              <el-table-column
                min-width="160"
                prop="iofChiName"
                label="源字段中文名"
                show-overflow-tooltip
              ></el-table-column>
              <el-table-column
                prop="oofId"
                sortable
                label="目标字段序号"
                width="160"
              ></el-table-column>
              <el-table-column
                min-width="160"
                prop="outputInternCode"
                label="目标字段数据元"
              ></el-table-column>

              <el-table-column
                min-width="160"
                prop="oofDbName"
                label="目标字段英文名"
                show-overflow-tooltip
              ></el-table-column>

              <el-table-column
                min-width="160"
                prop="oofChiName"
                label="目标字段中文名"
                show-overflow-tooltip
              ></el-table-column>
              <el-table-column
                prop="defaultValTxt"
                label="缺省值"
                width="120"
              ></el-table-column>
              <el-table-column
                prop="fixValTxt"
                label="固定值"
                width="120"
              ></el-table-column>
              <el-table-column
                prop="handleRule"
                label="处理规则"
                min-width="160"
                show-overflow-tooltip
              ></el-table-column>
              <el-table-column
                prop="priority"
                label="优先等级"
                width="110"
              ></el-table-column>
              <template slot="empty">
                <el-empty
                  :image-size="300"
                  :image="require(`@/assets/image/nodata.png`)"
                ></el-empty>
              </template>
            </el-table>
          </el-tab-pane>

          <el-tab-pane label="编辑新规则" name="add">
            <span
              slot="label"
              @click.stop="addNewRule"
              :disabled="disabledAdd"
              :class="['slot-label-rule', { 'disabled-cursor': disabledAdd }]"
            >
              <el-icon><el-icon-plus /></el-icon> 编辑新规则
            </span>
          </el-tab-pane>
        </el-tabs>
        <div
          v-if="ruleNameList.length == 0"
          style="text-align: center; line-height: 100px; color: #909399"
        >
          暂无规则组数据
        </div>
        <mixin-page
          :total="total"
          :currentPage="currentPage"
          :pageSize="pageSize"
          :pageSizes="[10, 20, 50]"
          eventName="getRulesGroLists"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
        ></mixin-page>
      </div>
    </div>

    <el-dialog
      class="dialog-width"
      title="提取规则导入"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <div class="search-wrap">
        <div>
          <span>需要导入的提取规则：</span>
          <el-select
            v-model="ruleId"
            placeholder="请选择"
            size="mini"
            style="width: 180px"
          >
            <el-option
              v-for="item in ruleNameList"
              :key="item.ruleId"
              :label="item.ruleName"
              :value="item.ruleId"
            ></el-option>
          </el-select>
        </div>
        <div>
          <el-input
            placeholder="请输入内容"
            v-model="keyWord"
            size="mini"
            style="width: 320px"
            :suffix-icon="ElIconSearch"
            @input.native="keyWordHandle"
          >
            <el-select
              v-model="fieldType"
              slot="prepend"
              placeholder="请选择字段类型"
              style="width: 160px"
            >
              <!-- 0:所有 1.源协议元素编码 2.源协议英文名 3.目标协议元素编码 4.目标协议英文名 -->
              <el-option label="源字段数据元" :value="1"></el-option>
              <el-option label="源字段英文名" :value="2"></el-option>
              <el-option label="目标字段数据元" :value="3"></el-option>
              <el-option label="目标字段英文名" :value="4"></el-option>
            </el-select>
          </el-input>
        </div>
      </div>
      <el-table
        :data="extractFieldList"
        max-height="400"
        style="width: 100%"
        class="my-table"
        border
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="45"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="inputInternCode"
          min-width="160"
          label="源字段数据元"
        ></el-table-column>
        <el-table-column
          prop="iofEngName"
          min-width="160"
          label="源字段英文名"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="iofChiName"
          min-width="160"
          label="源字段中文名"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="outputInternCode"
          min-width="160"
          label="目标字段数据元"
        ></el-table-column>
        <el-table-column
          prop="oofDbName"
          min-width="160"
          label="目标字段英文名"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="oofChiName"
          min-width="160"
          label="目标字段中文名"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column prop="defaultValTxt" label="缺省值"></el-table-column>
        <el-table-column prop="fixValTxt" label="固定值"></el-table-column>
        <el-table-column
          prop="handleRule"
          label="处理规则"
          show-overflow-tooltip
        ></el-table-column>
        <template slot="empty">
          <el-empty
            :image-size="200"
            :image="require(`@/assets/image/nodata.png`)"
          ></el-empty>
        </template>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button plain @click="jumpOut">跳过</el-button>
        <el-button plain @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="saveExtract">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Plus as ElIconPlus, Search as ElIconSearch } from '@element-plus/icons'
import { debounce } from '../common/debounce'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import {
  getExtractListApi,
  getExtractFieldListApi,
  importExtractApi,
  deleteExtractGroupApi,
} from '@/api/dataProcessing/extractRulesGro'

import { getDefaultOrFixedValueEnum } from '@/api/dataProcessing/creatMap'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      activeName: '',
      //规则组
      tableGroData: [],
      dialogFormVisible: false,
      ruleId: '',
      fieldType: 1,
      keyWord: '',
      //规则组名称
      ruleNameList: [],
      pageSize: 10,
      extractFieldList: [],
      selection: [],
      groupList: [],
      sortColName: '',
      sortOrder: -1,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      defaultObj: {},
      ElIconSearch,
    }
  },
  components: {
    mixinPage,
    ElIconPlus,
  },
  name: 'extractRulesGro',
  mixins: [mixin],
  watch: {
    ruleId() {
      this.getExtractFieldList()
    },
    dialogFormVisible(val) {
      if (!val) {
        this.resetFilterBy()
      }
    },
    fieldType() {
      if (this.ruleId) {
        this.getExtractFieldList()
      }
    },
  },
  created() {
    this.initFn()
    this.loadFlag = false
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据处理'] || []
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
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.initFn()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    async initFn() {
      await this.getDefaultOrFixedValueEnumFn()
      this.queryValue = Object.assign({}, this.$route.query)
      this.getInitPage()
    },
    getDefaultOrFixedValueEnumFn() {
      return new Promise((resolve) => {
        getDefaultOrFixedValueEnum()
          .then((res) => {
            let brr = res.data || []
            let obj = {}

            brr.forEach((item) => {
              obj[item.value] = item.value2
            })

            this.defaultObj = obj

            resolve()
          })
          .catch(() => {
            resolve()
          })
      })
    },
    getInitPage() {
      this.getGroupList()
      this.activeName = this.$route.query.ruleId
        ? this.$route.query.ruleId
        : null
    },
    // 查询规则组 groupList
    getGroupList() {
      let params = {
        iorGuid: this.$route.query.mapId,
        groupId: '',
        pageNo: 1,
        pageSize: 10,
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        getExtractListApi(params)
          .then((res) => {
            this.groupList = res.data.groupList
            this.ruleNameList = this.groupList.map((item, index) => {
              // let ruleIndex = index + 1;
              let ruleIndex = item.substring(5)
              let ruleName = '第' + ruleIndex + '组规则'
              let obj = {
                ruleIndex: ruleIndex,
                ruleName: ruleName,
                ruleId: item,
              }
              return obj
            })
            this.getRulesGroLists()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 查询提取规则组列表
    getRulesGroLists() {
      let groupId
      if (this.groupList.includes(this.activeName)) {
        groupId = this.activeName
      } else {
        // groupId = this.groupList[this.groupList.length - 1];
        groupId = this.groupList[0]
        this.activeName = this.groupList[0]
      }
      let params = {
        iorGuid: this.$route.query.mapId,
        groupId: groupId,
        pageNo: this.currentPage,
        pageSize: this.pageSize,
        sortColName: this.sortColName,
        sortOrder: this.sortOrder,
      }
      this.tableGroData = []
      return new Promise((resolve, reject) => {
        getExtractListApi(params)
          .then((res) => {
            console.log(res)
            this.total = res.data.groupInfo.total

            const arr = res.data.groupInfo.extractFieldList || []

            const brr = arr.map((item) => {
              return {
                ...item,
                defaultValTxt:
                  this.defaultObj[item.defaultVal] || item.defaultVal,
                fixValTxt: this.defaultObj[item.fixVal] || item.fixVal,
              }
            })

            this.tableGroData = brr
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    sortChange(data) {
      this.sortColName = data.prop
      this.sortOrder =
        data.order === null ? -1 : data.order === 'ascending' ? 0 : 1
      this.getRulesGroLists()
    },
    // 获取提取字段列表
    getExtractFieldList() {
      let params = {
        iorGuid: this.$route.query.mapId,
        groupId: this.ruleId,
        type: this.fieldType,
        keyWord: this.keyWord,
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        getExtractFieldListApi(params)
          .then((res) => {
            this.extractFieldList = res.data
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 输入关键字模糊查
    keyWordHandle: debounce(function () {
      if (this.ruleId) {
        this.getExtractFieldList()
      }
    }),
    // table checkbox选择事件
    handleSelectionChange(val) {
      console.log(val)
      this.selection = val
    },
    // 点击保存按钮
    saveExtract() {
      this.importExtract()
    },
    // 提取规则确认导入接口
    importExtract() {
      let fields = this.selection.map((item) => {
        return item.iofrGuid
      })
      let params = {
        iorGuid: this.$route.query.mapId,
        groupId: this.ruleId,
        fields: fields,
      }

      return new Promise((resolve, reject) => {
        importExtractApi(params)
          .then((res) => {
            console.log(res)
            this.$message({
              type: 'success',
              message: '导入成功!',
            })
            this.dialogFormVisible = false
            this.refreshHttp()
            setTimeout(() => {
              this.$router.push({
                name: 'creatMap',
                query: {
                  sourceName: this.$route.query.sourceName,
                  resourceName: this.$route.query.resourceName,
                  mapId: this.$route.query.mapId,
                  ruleId: res.data,
                  ruleName: '第' + res.data.substring(5) + '组规则',
                  sourceChiName: this.$route.query.sourceChiName,
                  resourceChiName: this.$route.query.resourceChiName,
                },
              })
            }, 500)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    jumpOut() {
      let ruleIndex = this.ruleNameList[this.ruleNameList.length - 1].ruleIndex
      let newGroup = Number(ruleIndex) + 1

      this.$router.push({
        name: 'creatMap',
        query: {
          sourceName: this.$route.query.sourceName,
          resourceName: this.$route.query.resourceName,
          mapId: this.$route.query.mapId,
          ruleId: `GROUP${newGroup}`,
          ruleName: `第${newGroup}组规则`,
          sourceChiName: this.$route.query.sourceChiName,
          resourceChiName: this.$route.query.resourceChiName,
          isJump: true,
        },
      })
      this.dialogFormVisible = false
    },
    refreshHttp() {
      this.currentPage = 1
      this.pageSize = 10
      this.getRulesGroLists()
      this.activeName = this.ruleNameList[0].ruleId
    },
    goBack() {
      this.$router.push({
        name: 'dataProcessing',
      })
    },
    // 点击删除当前规则组操作
    deleteRule(scope) {
      console.log(scope)
      this.$confirm('确认删除' + scope.ruleName + '?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteExtractGroup(scope)
        })
        .catch(() => {})
    },
    deleteExtractGroup(scope) {
      console.log(scope)
      let params = {
        objRelateGuid: this.$route.query.mapId,
        groupId: scope.ruleId,
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        deleteExtractGroupApi(params)
          .then((res) => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.getGroupList()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 点击进入编辑按钮，跳转到创建映射页面
    goCreatMap(scope) {
      this.$router.push({
        name: 'creatMap',
        query: {
          sourceName: this.$route.query.sourceName,
          resourceName: this.$route.query.resourceName,
          mapId: this.$route.query.mapId,
          ruleId: scope.ruleId,
          ruleName: scope.ruleName,
          sourceChiName: this.$route.query.sourceChiName,
          resourceChiName: this.$route.query.resourceChiName,
        },
      })
    },
    // 选项卡切换
    tabClick(event) {
      this.currentPage = 1
      this.pageSize = 10
      this.getRulesGroLists()
    },
    // 点击编辑新规则按钮,弹出模态框
    addNewRule() {
      if (this.disabledAdd) {
        return
      }
      if (this.ruleNameList.length == 0) {
        this.$router.push({
          name: 'creatMap',
          query: {
            sourceChiName: this.$route.query.sourceChiName,
            resourceChiName: this.$route.query.resourceChiName,
            sourceName: this.$route.query.sourceName,
            resourceName: this.$route.query.resourceName,
            mapId: this.$route.query.mapId,
            ruleId: 'GROUP1',
            ruleName: '第1组规则',
            isJump: true,
          },
        })
        return
      }
      this.dialogFormVisible = true
    },
    // 重置模态框
    resetFilterBy() {
      this.selection = []
      this.extractFieldList = []
      this.ruleId = ''
      this.fieldType = 1
      this.keyWord = ''
    },
  },
}
</script>

<style lang="scss" scoped>
.extract-rules-gro {
  padding: 20px;
  .gro-title {
    text-align: center;
    padding: 20px 0;
    font-size: 14px;
  }
  .gro-wrapper {
    border: 1px solid #e4e7ed;
    margin-bottom: 30px;
  }
  .gro-btn {
    text-align: center;
    padding-bottom: 20px;
  }
}

.disabled-cursor {
  cursor: not-allowed !important;
  &:hover {
    color: #141736 !important;
    cursor: not-allowed !important;
  }
  &:focus {
    color: #141736 !important;
    cursor: not-allowed !important;
  }
}
.slot-label-rule {
  display: inline-block;
  padding: 0 10px;
}
/deep/ .el-tabs__item,
/deep/ .el-tabs__item:last-child {
  padding: 0px !important;
  height: 38px;
  line-height: 38px;
}
.search-wrap {
  display: flex;
  justify-content: space-between;
  margin: 12px 0 15px 0;
  /deep/ .el-input-group__prepend {
    background-color: #fff;
    border-right: none;
  }
}
/deep/ .el-dialog {
  max-width: 1000px;
  min-width: 600px;
  width: auto;
}
</style>
