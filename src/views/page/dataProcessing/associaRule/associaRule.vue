<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>{{ this.$route.query.resourceChiName }}协议的关联规则</div>
    </div>
    <div class="page-content" v-loading="loading">
      <div class="ckeckAll">
        <el-checkbox
          :indeterminate="isIndeterminate"
          v-model="checkAll"
          @change="handleCheckAllChange"
          >全选</el-checkbox
        >
      </div>
      <div class="filterBy-gro">
        <el-checkbox-group v-model="checkboxGroup" size="mini">
          <el-checkbox
            v-for="item in ruleTypeData"
            :label="item.id"
            :key="item.id"
            border
            >{{ item.name }}</el-checkbox
          >
        </el-checkbox-group>
      </div>
      <div class="associa-content">
        <div style="text-align: right">
          <el-button type="primary" @click="addAssocia" size="small"
            >新增规则</el-button
          >
        </div>
        <div class="item-wrapper">
          <div
            v-if="tableData.length == 0"
            style="text-align: center; font-size: 14px; color: #606266"
          >
            暂无数据
          </div>
          <div
            class="item-content"
            v-for="(item, index) in tableData"
            :key="item.asGuid"
          >
            <div class="item-index">
              {{ (currentPage - 1) * pageSize + index + 1 }}
            </div>
            <div class="item-defecult">
              <div class="ruleContent">
                <div class="rule-type">
                  {{
                    item.typeName === '自定义关联' && item.asName
                      ? item.typeName + '(' + item.asName + ')'
                      : item.typeName
                  }}
                </div>
                <div class="split-line">
                  <span>规则字段</span>
                </div>
                <div class="cus-left">
                  <div
                    v-for="(associa, index) in item.fields"
                    :key="index"
                  ></div>
                </div>
                <div class="cus-right">
                  <div v-for="(associa, index) in item.fields" :key="index">
                    <span :title="associa.associateFieldName">{{
                      associa.associateFieldName
                    }}</span>
                  </div>
                </div>
                <div class="split-line" style="margin-left: 20px">
                  <span>标准字段</span>
                </div>
                <div class="cus-left">
                  <div
                    v-for="(associa, index) in item.fields"
                    :key="index"
                  ></div>
                </div>
                <div class="cus-right">
                  <div v-for="(associa, index) in item.fields" :key="index">
                    <span :title="associa.standardFieldName">{{
                      associa.standardFieldName
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="item-btn">
              <el-icon class="my-icon"><el-icon-edit /></el-icon>
              <el-icon class="my-icon"><el-icon-delete /></el-icon>
            </div>
          </div>

          <div style="padding-top: 10px; text-align: right; height: 46px">
            <mixin-page
              :total="total"
              :currentPage="currentPage"
              :pageSize="pageSize"
              :pageSizes="[5, 10, 20]"
              eventName="getAssociateList"
              @handleSizeChange="handleSizeChange"
              @handleCurrentChange="handleCurrentChange"
            ></mixin-page>
          </div>
        </div>
      </div>
    </div>
    <associa-dialog
      :dialogVisible="dialogAssociaVisible"
      :dialogObj="dialogObj"
      :asGuid="asGuid"
      :ruleTypeData="ruleTypeData"
      @hideDialog="hideDialog"
    ></associa-dialog>
  </div>
</template>

<script>
import { Edit as ElIconEdit, Delete as ElIconDelete } from '@element-plus/icons'
import associaDialog from './associaDialog.vue'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import {
  getAssociateTypeApi,
  deleteAssociateApi,
  getAssociateListApi,
} from '@/api/dataProcessing/associaRule'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    associaDialog,
    mixinPage,
    ElIconEdit,
    ElIconDelete,
  },
  name: 'associaRule',
  mixins: [mixin],
  data() {
    return {
      loading: false,
      checkAll: false,
      isIndeterminate: false,
      dialogAssociaVisible: false,
      checkboxGroup: [],
      ruleTypeData: [],
      tableData: [],
      asGuid: '',
      dialogObj: {
        sourceName: this.$route.query.sourceName,
        resourceName: this.$route.query.resourceName,
        resourceId: this.$route.query.resourceId,
      },
      pageSize: 5,
      loadFlag: true, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息
    }
  },
  watch: {
    checkboxGroup(val) {
      console.log(val)
      let checkedCount = val.length
      this.checkAll = checkedCount === this.ruleTypeData.length
      this.isIndeterminate =
        checkedCount > 0 && checkedCount < this.ruleTypeData.length
      this.currentPage = 1
      this.getAssociateList()
    },
  },
  created() {
    this.getAssociateType()
    this.getAssociateList()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getAssociateList()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    // 查询规则类型
    getAssociateType() {
      return new Promise((resolve, reject) => {
        getAssociateTypeApi()
          .then((res) => {
            this.ruleTypeData = res.data || []
            this.checkboxGroup = this.ruleTypeData.map((item) => {
              return item.id
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 获取关联规则列表数据
    getAssociateList() {
      if (this.checkboxGroup.length === 0) {
        this.tableData = []
        this.total = 0
        return
      }
      let params = {
        oObjGuid: this.$route.query.resourceId,
        type: this.checkboxGroup.map((item) => {
          return item
        }),
        pageNo: this.currentPage,
        pageSize: this.pageSize,
      }
      this.loading = true
      getAssociateListApi(params)
        .then((res) => {
          const arr = res.data ? res.data.associateList : []

          const brr = arr.map((item) => {
            const { srcFields, fields } = item || {
              srcFields,
              fields: [],
            }

            return {
              ...item,
              fields: srcFields ? [...srcFields, ...fields] : fields,
            }
          })

          this.tableData = brr

          this.total = res.data ? res.data.total : 0

          this.$nextTick(() => {
            this.loading = false
          })
        })
        .catch(() => {
          this.loading = false
        })
    },
    // 点击编辑按钮
    editor(row) {
      console.log(row)
      this.asGuid = row.asGuid
      this.dialogAssociaVisible = true
    },
    // 点击删除按钮
    deleteSingle(row) {
      console.log(row)
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteSinglePost(row.asGuid)
        })
        .catch(() => {})
    },
    // 删除单条关联规则接口操作
    deleteSinglePost(asGuid) {
      let params = {
        asGuid: asGuid,
        oObjGuid: this.$route.query.resourceId,
      }
      return new Promise((resolve, reject) => {
        deleteAssociateApi(params)
          .then(() => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })

            this.currentPage = 1
            this.getAssociateList()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 打开模态框
    addAssocia() {
      this.asGuid = ''
      this.dialogAssociaVisible = true
    },
    // 关闭模态框
    hideDialog(val, ruleType) {
      this.dialogAssociaVisible = false
      console.log(val)
      console.log(ruleType)
      if (val) {
        // 当新增关联，点击保存返回时，应该显示该关联规则对应的所有规则信息
        if (ruleType !== '') {
          this.checkboxGroup = [ruleType]
          console.log(this.checkboxGroup)
        }
        this.currentPage = 1
        this.getAssociateList()
      }
    },
    // 全选按钮事件
    handleCheckAllChange(val) {
      this.checkAll = val
      this.checkboxGroup = val
        ? this.ruleTypeData.map((item) => {
            return item.id
          })
        : []
      this.isIndeterminate = false
    },
  },
}
</script>

<style lang="scss" scoped>
.ckeckAll {
  padding: 20px 20px 0px 20px;
}
.filterBy-gro {
  border-bottom: 1px solid #e4e7ed;
  padding: 10px 20px 5px 20px;
  background-color: #fafbfc;
  /deep/ .el-checkbox__input {
    display: none;
  }
  /deep/ .el-checkbox__label {
    padding-left: 4px;
    padding-top: 4px;
  }
  /deep/ .el-checkbox.is-bordered + .el-checkbox.is-bordered {
    margin-left: 0px;
    margin-bottom: 15px;
  }
  /deep/ .el-checkbox.is-bordered.el-checkbox--mini {
    border-radius: 0px;
  }
}
.associa-content {
  padding: 20px;
}
.item-wrapper {
  // border: 1px solid blue;
  margin-top: 20px;
  .item-content {
    // border: 1px solid red;
    font-size: 12px;
    display: flex;
    justify-content: flex-start;
    margin-bottom: -1px;
    .item-index {
      width: 6%;
      min-width: 60px;
      border: 1px solid #e4e7ed;
    }
    .item-defecult {
      flex: 1;
      text-align: center;
      border: 1px solid #e4e7ed;
      margin: 0 -1px 0 -1px;
      padding: 30px 20px;
      .ruleContent {
        display: flex;
        justify-content: flex-start;
        align-items: center;
        color: #606266;
        min-width: 600px;
        .rule-type {
          padding: 6px 10px;
          border: 1px solid #d0d3d9;
        }
        .split-line {
          border-bottom: 1px solid #d0d3d9;
          width: 100px;
          height: 0px;
          span {
            position: relative;
            top: -20px;
            left: 0;
          }
        }
        .cus-left {
          div {
            width: 60px;
            height: 80px;
            border-top: 1px solid #d0d3d9;
            border-left: 1px solid #d0d3d9;
          }
          div:last-child {
            border-top: 1px solid #d0d3d9;
            border-left: none;
            height: 0;
          }
        }
        .cus-right {
          margin-left: 10px;
          text-align: left;
          div {
            height: 80px;
            width: auto;
            border-top: 1px solid transparent;
            max-width: 300px;
            span {
              display: block;
              width: 100%;
              height: 100%;
              text-overflow: ellipsis;
              overflow: hidden;
              white-space: nowrap;
              position: relative;
              top: -8px;
            }
          }
          div:last-child {
            border-left: none;
            height: 0;
            span {
              height: 20px;
            }
          }
        }
      }
    }
    .item-btn {
      width: 10%;
      min-width: 120px;
      text-align: center;
      border: 1px solid #e4e7ed;
    }
    .item-index,
    .item-defecult,
    .item-btn {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .item-content:empty::before {
    content: '11111111111';
  }
}
</style>
