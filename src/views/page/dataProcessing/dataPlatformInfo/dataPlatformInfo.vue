<template>
  <!-- 数据分发 -->
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>协议{{ this.$route.query.resourceName }}的平台输出信息</div>
    </div>
    <div class="page-content">
      <el-button size="mini" @click="openDialog('addVisible')">
        <el-icon><el-icon-plus /></el-icon>添加
      </el-button>
      <div class="tab-content">
        <!--  v-loading="this.$store.state.golbalLoading" -->
        <el-table
          class="my-table"
          :data="tableData"
          ref="singleTable"
          style="width: 100%"
          border
          header-cell-class-name="headerRowClassName"
        >
          <el-table-column
            prop="platformName"
            label="平台"
            align="center"
          ></el-table-column>
          <el-table-column label="操作" align="center" width="300px">
            <template slot-scope="scope">
              <div class="column-cus">
                <div>
                  <el-button
                    @click="openFieldDialog('fieldVisible', scope.row)"
                    type="text"
                    size="small"
                    title="查看"
                    class="column-btn"
                    style="width: 16px; border: none"
                  >
                    <i class="column-btn"></i>
                  </el-button>
                </div>
                <div>
                  <el-button
                    @click="openProtocolDialog('protocolVisible', scope.row)"
                    type="text"
                    size="small"
                    title="查看"
                    class="column-btn"
                    style="width: 16px; border: none"
                  >
                    <i class="column-btn"></i>
                  </el-button>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" align="center">
            <template slot-scope="scope">
              <el-button
                @click.native.stop="deleteRow(scope.row)"
                type="text"
                size="mini"
                title="删除"
                class="column-btn delete"
              ></el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <field-dialog
      :dialogVisible="fieldVisible"
      :oObjGuid="oObjGuid"
      :rowObj="rowObj"
      @hideDialog="hideDialog"
    ></field-dialog>
    <protocol-dialog
      :dialogVisible="protocolVisible"
      :oObjGuid="oObjGuid"
      :rowObj="rowObj"
      :protocolFields="protocolFields"
      @hideDialog="hideDialog"
    ></protocol-dialog>
    <add-dialog
      :dialogVisible="addVisible"
      :oObjGuid="oObjGuid"
      @hideDialog="hideDialog"
    ></add-dialog>
    <depend-field
      :dialogVisible="dependVisible"
      :oObjGuid="oObjGuid"
      :rowObj="rowObj"
      :protocolFields="protocolFields"
      @hideDialog="hideDialog"
    ></depend-field>
  </div>
</template>

<script>
import { Plus as ElIconPlus } from '@element-plus/icons'
// import { mixin } from "../mixins/treeNode.js";
import {
  platformRelateListApi,
  platformEnumApi,
  protocolInfoApi,
  deletePlatformRelateApi,
} from '@/api/dataProcessing/dataPlatformInfo'
import fieldDialog from './fieldDialog.vue'
import protocolDialog from './protocolDialog.vue'
import addDialog from './addDialog.vue'
import dependField from './dependField.vue'
export default {
  components: {
    fieldDialog,
    protocolDialog,
    addDialog,
    dependField,
    ElIconPlus,
  },
  name: 'dataPlatformInfo',
  // mixins: [mixin],
  data() {
    return {
      fieldVisible: false,
      protocolVisible: false,
      addVisible: false,
      dependVisible: false,
      rowObj: {},
      tableData: [],
      platformList: [],
      protocolFields: [],
    }
  },
  watch: {
    oObjGuid(val) {
      if (val === '') {
        this.tableData = []
        return
      }
      this.getPlatformInfoList()
    },
  },
  created() {
    this.oObjGuid = this.$route.query.resourceId
    if (this.oObjGuid === '') return
    this.getPlatformInfoList()
    this.getPlatformEnum()
  },
  mounted() {},
  computed: {},
  methods: {
    // 获取平台信息列表
    getPlatformInfoList() {
      let params = {
        oObjGuid: this.oObjGuid,
      }
      return new Promise((resolve, reject) => {
        platformRelateListApi(params)
          .then((res) => {
            this.tableData = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 获取平台类型
    getPlatformEnum() {
      let params = {
        oObjGuid: this.oObjGuid,
      }
      return new Promise((resolve, reject) => {
        platformEnumApi(params)
          .then((res) => {
            this.platformList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    hideDialog(val, name) {
      this[name] = val
    },
    openFieldDialog(type, row) {
      this[type] = true
      this.rowObj = row || null
    },
    openDialog(type, row) {
      console.log(row)
      // odbs: 2
      // if (row && row.platformId === 2) {
      //   this.dependVisible = true;
      // } else {
      //   this[type] = true;
      // }
      this[type] = true
      this.rowObj = row || null
    },
    async openProtocolDialog(type, row) {
      this.rowObj = row || null
      this.protocolFields = await this.getprotocolInfo()
      console.log(this.protocolFields)
      if (
        this.protocolFields.length > 0 &&
        this.protocolFields[0].name === '子协议适配'
      ) {
        // 自协议适配表格
        console.log('自协议适配表格-------------')
        this.dependVisible = true
      } else {
        // 表单
        console.log('表单----------')
        this[type] = true
      }
    },
    getprotocolInfo() {
      let params = {
        oObjGuid: this.oObjGuid,
        pfrGuid: this.rowObj.guid, //协议平台关系guid
      }

      return new Promise((resolve) => {
        protocolInfoApi(params)
          .then((res) => {
            const fields = res.data && res.data.fields ? res.data.fields : []
            resolve(fields)
          })
          .catch(() => {
            resolve([])
          })
      })
    },
    deleteRow(row) {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deletePlatformRelate(row)
        })
        .catch(() => {})
    },
    // 删除平台信息
    deletePlatformRelate(row) {
      console.log(row)
      let params = {
        oObjGuid: this.oObjGuid,
        platformType: row.platformId,
      }
      deletePlatformRelateApi(params).then(() => {
        this.$message({
          type: 'success',
          message: '删除成功!',
        })
        this.getPlatformInfoList()
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.page-content {
  padding: 20px;
  .tab-content {
    margin-top: 20px;
  }
}
.custom-btn {
  margin-right: 13px;
}

.delete {
  /*background-image: url("~@/assets/image/dataProcessing/delelte.png");*/
  background-image: url('~@/assets/image/dataProcessing/delelteactive.png');
  /*&:hover {*/
  /*  background-image: url("~@/assets/image/dataProcessing/delelteactive.png");*/
  /*}*/
}

.column-cus {
  //   border: 1px solid red;
  display: flex;
  justify-content: flex-start;
  div {
    flex: 1;
    // border: 1px solid red;
    text-align: center;
    // line-height: 10px;
    span {
      display: flex;
      justify-content: center;
      cursor: pointer;
      i {
        display: inline-block;
        // border: 1px solid blue;
        width: 16px;
        height: 16px;
        margin: 3px 4px 0 0;
      }
    }
  }
  div:first-child {
    border-right: 1px solid #ccc;
    span {
      i {
        /*background-image: url("~@/assets/image/dataProcessing/card.png");*/
        background-image: url('~@/assets/image/dataProcessing/cardactive.png');
        color: #409eff;
      }
    }
    /*&:hover {*/
    /*  color: #409eff;*/
    /*  span {*/
    /*    i {*/
    /*      background-image: url("~@/assets/image/dataProcessing/cardactive.png");*/
    /*    }*/
    /*  }*/
    /*}*/
  }
  div:last-child {
    span {
      i {
        /*background-image: url("~@/assets/image/dataProcessing/register.png");*/
        background-image: url('~@/assets/image/dataProcessing/registeractive.png');
        color: #409eff;
      }
    }
    /*&:hover {*/
    /*  color: #409eff;*/
    /*  span {*/
    /*    i {*/
    /*      background-image: url("~@/assets/image/dataProcessing/registeractive.png");*/
    /*    }*/
    /*  }*/
    /*}*/
  }
}
</style>
