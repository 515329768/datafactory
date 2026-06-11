<template>
  <!-- 入库管理 -->

  <div class="page-dealwrapper">
    <div class="page-title">
      <div>入库管理</div>
    </div>
    <div class="page-content" style="padding: 20px">
      <div style="margin-top: 20px" class="btn">
        <el-radio-group v-model="radio" size="mini" @change="radiochange">
          <el-radio-button
            :label="item.id"
            v-for="(item, index) in options"
            :key="index"
            >{{ item.value2 }}</el-radio-button
          >
        </el-radio-group>
        <div class="rightbtn">
          <el-icon @click="editvisible = true"><Edit /></el-icon>
          <!-- <span class="el-icon-plus" @click="newvisible=true"></span> -->
        </div>
      </div>
      <div class="table">
        <el-table
          :data="tableData"
          border
          class="table-lined"
          :height="tableHeight"
          :header-cell-style="{ height: '38px', padding: '0px 0' }"
          :cell-style="{ height: '30px', padding: '3px 0' }"
          header-cell-class-name="headerRowClassName"
          style="width: 100%"
        >
          <el-table-column
            min-width="120"
            prop="dataSource"
            label="数据来源"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="dataOrg"
            label="数据组织"
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="objChiName"
            label="协议中文名"
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="objName"
            label="协议英文名"
          ></el-table-column>
        </el-table>
        <mixin-page
          :total="total"
          :currentPage="currentPage"
          :pageSize="pageSize"
          :pageSizes="[5, 10, 15, 20]"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
        ></mixin-page>
      </div>
      <div class="dialog">
        <el-dialog
          v-model="editvisible"
          width="50%"
          :before-close="handleClose"
          :close-on-click-modal="this.$store.state.dialogClose"
          title="平台协议信息"
        >
          <div v-if="filterarr.length == 0" class="nodata">暂无数据</div>
          <el-form
            ref="editform"
            :model="item"
            label-width="120px"
            :inline="true"
            v-for="(item, index) in filterarr"
            :key="index"
            :rules="rules"
          >
            <el-form-item label="平台类型：" prop="platformId">
              <el-select
                v-model="item.platformId"
                placeholder="请选择"
                size="mini"
                :disabled="true"
              >
                <el-option
                  v-for="item in options"
                  :key="item.id"
                  :label="item.value"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="平台英文名：" prop="platformName">
              <el-input
                v-model="item.platformName"
                placeholder="请输入内容"
                style="width: 217px"
                size="mini"
                :disabled="true"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="平台中文名："
              style="margin-top: 10px"
              prop="platformChiName"
            >
              <el-input
                v-model="item.platformChiName"
                placeholder="请输入内容"
                style="width: 217px"
                size="mini"
                :disabled="true"
              ></el-input>
            </el-form-item>
            <el-form-item label="状态：" style="margin-top: 10px" prop="status">
              <el-select v-model="item.status" placeholder="请选择" size="mini">
                <el-option
                  v-for="item in options2"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <template #footer><div class="dialog-footer">
            <span class="cancel-btn" @click="editvisible = false">取 消</span>
            <span class="save-btn" @click="submiteditForm('editform')"
              >保 存</span
            >
          </div></template>
        </el-dialog>
        <!-- 新增 -->
        <el-dialog
          title="平台协议信息"
          style="font-size: 16px"
          v-model="newvisible"
          width="50%"
          :before-close="handleClose"
        >
          <el-form
            ref="newfoem"
            :model="newfoem"
            label-width="120px"
            :inline="true"
            :rules="newrules"
          >
            <el-form-item label="平台类型：" prop="type">
              <el-select
                v-model="newfoem.type"
                placeholder="请选择"
                size="mini"
              >
                <el-option
                  v-for="item in options"
                  :key="item.id"
                  :label="item.value"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="平台英文名：" prop="EnglishName">
              <el-input
                v-model="newfoem.EnglishName"
                placeholder="请输入内容"
                size="mini"
                style="width: 217px"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="平台中文名："
              style="margin-top: 10px"
              prop="ChineseName"
            >
              <el-input
                v-model="newfoem.ChineseName"
                placeholder="请输入内容"
                size="mini"
                style="width: 217px"
              ></el-input>
            </el-form-item>
            <el-form-item label="状态：" style="margin-top: 10px" prop="status">
              <el-select
                v-model="newfoem.status"
                placeholder="请选择"
                size="mini"
              >
                <el-option
                  v-for="item in options2"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <template #footer><div class="dialog-footer">
            <span class="cancel-btn" @click="cancel('newfoem', 'newvisible')"
              >取 消</span
            >
            <span class="save-btn" @click="submitForm('newfoem')">保 存</span>
          </div></template>
        </el-dialog>
      </div>
    </div>
  </div>
</template>

<script>
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import {
  platformListApi,
  platformObj2Api,
  existsPlatformEnumApi,
  addPlatformApi,
} from '@/api/dataProcessing/stockmanagement'
export default {
  components: { mixinPage },
  mixins: [mixin],
  data() {
    return {
      pageSize: 15,
      currentPage: 1,
      total: 0,
      radio: 1,
      tableData: [],
      editvisible: false,
      newvisible: false,
      editform: {
        type: '',
        EnglishName: '',
        ChineseName: '',
        status: '',
      },
      newfoem: {
        type: '',
        EnglishName: '',
        ChineseName: '',
        status: '',
      },
      options: [],
      options2: [
        {
          value: 0,
          label: '禁用',
        },
        {
          value: 1,
          label: '启用',
        },
      ],
      fields: [],
      platformId: 0,
      filterarr: [],
      filteredit: [],
      rules: {
        platformId: [
          { required: true, message: '请选择平台类型', trigger: 'change' },
        ],
        platformName: [
          { required: true, message: '请输入平台英文名', trigger: 'blur' },
        ],
        platformChiName: [
          { required: true, message: '请输入平台中文名', trigger: 'blur' },
        ],
        status: [{ required: true, message: '请选择状态', trigger: 'change' }],
      },
      newrules: {
        type: [
          { required: true, message: '请选择平台类型', trigger: 'change' },
        ],
        EnglishName: [
          { required: true, message: '请输入平台英文名', trigger: 'blur' },
        ],
        ChineseName: [
          { required: true, message: '请输入平台中文名', trigger: 'blur' },
        ],
        status: [{ required: true, message: '请选择状态', trigger: 'change' }],
      },
    }
  },
  mounted() {
    // this.getdistributeCityList();
  },
  created() {
    this.getplatformEnum()
    // this.getplatformList();
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 250 + 'px'
    },
  },
  watch: {
    options: {
      handler: function (newVal) {
        if (newVal.length > 0) {
          this.getdistributeCityList(newVal[0].id)
        }
      },
      immediate: true,
      deep: true,
    },
    editvisible: {
      handler: function (val) {
        if (val == true) {
          platformListApi().then((res) => {
            this.filteredit = res.data
            res.data.forEach((element) => {
              element.platformId = element.platformId.toString()
            })
            var arr = res.data.filter((item) => {
              if (item.platformId == this.radio) {
                return item
              }
            })
            this.filterarr = arr
          })
        }
      },
    },
  },
  methods: {
    handleSizeChange(val) {
      this.currentPage = 1
      this.pageSize = val
      this.getdistributeCityList(this.radio)
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getdistributeCityList(this.radio)
    },
    rowClass({ rowIndex }) {
      if (rowIndex === 0) {
        return 'background:#f5f7fa'
      }
    },
    handleClose(done) {
      done()
    },
    //获取列表信息
    getdistributeCityList(ID) {
      var params = {
        pageSize: this.pageSize,
        pageNum: this.currentPage,
        platformId: ID,
      }
      console.log(params)
      platformObj2Api(params).then((res) => {
        this.tableData = res.data && res.data.list
        this.total = res.data && res.data.total
      })
    },
    //平台枚举
    getplatformEnum() {
      var params = {
        oObjGuid: 0,
      }
      existsPlatformEnumApi(params).then((res) => {
        this.radio = res.data[0].id
        this.options = res.data
      })
    },
    radiochange(val) {
      console.log(val)
      this.currentPage = 1
      this.getdistributeCityList(val)
    },
    //保存编辑后的内容
    submiteditForm(formName) {
      this.$refs[formName][0].validate((valid) => {
        if (valid) {
          this.$confirm('确定保存吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              this.$refs[formName][0].model.platformId = Number(
                this.$refs[formName][0].model.platformId
              )

              addPlatformApi(this.$refs[formName][0].model).then((res) => {
                this.$message.success(res.message)
                this.editvisible = false
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消保存',
              })
            })
        } else {
          console.log('error submit!!')
        }
      })
    },
    //新增
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('确定保存吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              // console.log(this.newfoem);
              var params = {
                platformChiName: this.newfoem.ChineseName,
                platformName: this.newfoem.EnglishName,
                platformId: Number(this.newfoem.type),
                status: this.newfoem.status,
              }
              console.log(params)
              addPlatformApi(params).then((res) => {
                this.$message.success(res.message)
                this.cancel(formName, 'newvisible')
                this.radio = 1
                this.getdistributeCityList()
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消保存',
              })
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    cancel(formName, type) {
      this[type] = false
      this.$refs[formName].resetFields()
    },
  },
}
</script>

<style lang="scss" scoped>
.rightbtn {
  width: 30px;
  height: 32px;
  border: 1px solid #ced1d6;
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  .el-icon-edit {
    &:hover {
      color: #409eff;
    }
  }
  // .el-icon-plus {
  //   &:hover {
  //     color: #409eff;
  //   }
  // }
}
.btn {
  display: flex;
  justify-content: space-between;
}
.table {
  margin-top: 20px;
  margin-bottom: 20px;
}
.nodata {
  // border: 1px solid red;
  width: 100px;
  margin: 0 auto;
  font-size: 16px;
}
</style>
