<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>
        {{
          this.$route.query.ruleId
            ? this.$route.query.ruleName
            : '第1组提取规则'
        }}
      </div>
    </div>

    <div class="page-content" style="padding: 0px 20px 20px">
      <div class="extract-rules-gro">
        <div class="gro-wrapper">
          <el-row :gutter="12">
            <el-col :span="12" style="padding-top: 15px; padding-right: 30px">
              <div class="table-name">
                <el-input
                  type="text"
                  placeholder="请输入字段英文名/数据元搜索"
                  size="small"
                  style="width: 220px"
                  :suffix-icon="ElIconSearch"
                  v-model="sourceQuery"
                  @input.native="sourceHandle"
                  clearable
                ></el-input>
                <div class="title-na">
                  源协议{{ this.$route.query.sourceChiName }}
                </div>
              </div>

              <el-table
                class="table-lined"
                :data="sourceList"
                border
                tooltip-effect="light"
                height="550"
                v-loading="loading"
                @row-click="sourceRowClick"
                style="width: 100%"
              >
                <el-table-column width="40" align="center">
                  <template #default="scope">
                    <el-checkbox
                      v-model="scope.row.checked"
                      @click.native.prevent
                    ></el-checkbox>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="id"
                  label="字段序号"
                  width="80"
                  align="center"
                ></el-table-column>
                <el-table-column
                  prop="internCode"
                  min-width="120"
                  label="字段数据元"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="engName"
                  min-width="120"
                  label="字段英文名"
                  show-overflow-tooltip
                >
                  <template #default="scope">{{
                    `${scope.row.dbName || scope.row.engName}`
                  }}</template>
                </el-table-column>
                <el-table-column
                  prop="chiName"
                  min-width="120"
                  label="字段中文名"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="mappingTime"
                  label="映射次数"
                  width="80"
                  align="center"
                  show-overflow-tooltip
                ></el-table-column>
                <template #empty>
                  <el-empty
                    :image-size="200"
                    :image="getImageUrl('@/assets/image/nodata.png')"
                  ></el-empty>
                </template>
              </el-table>
            </el-col>
            <el-col :span="12" style="padding-top: 15px; padding-left: 30px">
              <div class="table-name">
                <el-input
                  type="text"
                  placeholder="请输入字段英文名/数据元搜索"
                  size="small"
                  style="width: 220px"
                  :suffix-icon="ElIconSearch"
                  v-model="resourceQuery"
                  @input.native="resourceHandle"
                  clearable
                ></el-input>
                <div class="title-na">
                  目标协议{{ this.$route.query.resourceChiName }}
                </div>
              </div>

              <el-table
                class="table-lined"
                tooltip-effect="light"
                :data="resourceList"
                border
                style="width: 100%"
                height="550"
                v-loading="loading"
                @row-click="resourceRowClick"
              >
                <el-table-column width="40" align="center">
                  <template #default="scope">
                    <el-checkbox
                      v-model="scope.row.checked"
                      @click.native.prevent
                    ></el-checkbox>
                  </template>
                </el-table-column>

                <el-table-column
                  prop="id"
                  label="字段序号"
                  width="80"
                  align="center"
                ></el-table-column>
                <el-table-column
                  prop="internCode"
                  min-width="120"
                  label="字段数据元"
                  show-overflow-tooltip
                ></el-table-column>

                <el-table-column
                  prop="engName"
                  min-width="120"
                  label="字段英文名"
                  show-overflow-tooltip
                >
                  <template #default="scope">{{
                    `${scope.row.dbName || scope.row.engName}`
                  }}</template>
                </el-table-column>

                <el-table-column
                  prop="chiName"
                  min-width="120"
                  label="字段中文名"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="mappingTime"
                  label="映射次数"
                  width="80"
                  align="center"
                  show-overflow-tooltip
                ></el-table-column>
                <template #empty>
                  <el-empty
                    :image-size="200"
                    :image="getImageUrl('@/assets/image/nodata.png')"
                  ></el-empty>
                </template>
              </el-table>
            </el-col>
          </el-row>
          <div style="padding: 15px 0; text-align: right">
            <el-button
              @click="handleExport"
              :disabled="
                sourceSelectedList.length > 0 || resourceSelectedList.length > 0
              "
              type="primary"
              size="small"
              >导 入</el-button
            >
            <el-button
              @click="creatMapClickMind"
              :disabled="
                sourceSelectedList.length > 0 || resourceSelectedList.length > 0
              "
              type="primary"
              size="small"
              >智能映射</el-button
            >
            <el-button
              @click="creatMapClickAuto"
              :disabled="
                sourceSelectedList.length > 0 || resourceSelectedList.length > 0
              "
              type="primary"
              size="small"
              >自动映射</el-button
            >
            <el-button
              @click="creatMapClick"
              :disabled="
                sourceSelectedList.length == 0 &&
                resourceSelectedList.length == 0
              "
              type="primary"
              size="small"
              >手动映射</el-button
            >
          </div>
        </div>
        <div>
          <created-table
            :importedList="importedList"
            @updateImportList="updateImportList"
            :mapId="this.$route.query.mapId"
            :ruleId="this.$route.query.ruleId"
            :sourceList="sourceList"
            :defaultSelectObj="defaultSelectObj"
          ></created-table>
        </div>
      </div>
    </div>

    <suggest-dialog
      :dialogVisible="dialogSuggestVisible"
      :dialogObj="suggestMessage"
      @hideDialog="dialogSuggestVisible = false"
    ></suggest-dialog>

    <promp-dialog
      :dialogVisible="dialogPrompVisible"
      :dialogObj="creatMessage"
      :dialogType="dialogType"
      @hideDialog="hideDialog"
    ></promp-dialog>

    <el-dialog
      title="选择要上传的文件（.xls/.xlsx）"
      v-model="excelVisible"
      width="600px"
      @close="cancelDialog"
      :close-on-click-modal="false"
    >
      <el-form :model="excelForm" ref="excelForm" label-width="160px">
        <el-form-item
          label="字段信息所在sheet："
          prop="sheetNumber"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-input-number
            v-model="excelForm.sheetNumber"
            :min="0"
            size="small"
          ></el-input-number>
        </el-form-item>
        <el-form-item
          prop="fileName"
          :rules="[
            { required: true, message: '请选择文件', trigger: 'change' },
          ]"
          label-width="10px"
        >
          <div class="rule-upload">
            <el-input
              v-model="excelForm.fileName"
              size="small"
              clearable
              style="width: 360px"
              placeholder="请选择"
              readonly
            ></el-input>
            <el-upload
              :action="''"
              accept=".xls, .xlsx"
              ref="upload"
              :before-upload="beforeUpload"
              :http-request="httpUpload"
              :show-file-list="false"
            >
              <el-button :icon="ElIconFolderOpened" size="small" type="primary"
                >选择文件</el-button
              >
            </el-upload>
          </div>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="cancelDialog">取 消</el-button>
        <el-button type="primary" @click="saveDialog">确 定</el-button>
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Search as ElIconSearch,
  FolderOpened as ElIconFolderOpened,
} from '@element-plus/icons'
import { debounce } from '../common/debounce'
import createdTable from './createdTable.vue'
import prompDialog from './prompDialog.vue'
import suggestDialog from './suggestDialog.vue'
import {
  getCreatMapListApi,
  createFieldsMappingApi,
  autoMappingByFieldCodeApi,
  saveOrUpdateFieldMappingApi,
  importFieldsMappingApi,
  getGroupCommonFieldMapping,
  getDefaultOrFixedValueEnum,
} from '@/api/dataProcessing/creatMap'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      defaultSelectObj: {},
      dialogPrompVisible: false,
      dialogSuggestVisible: false,
      sourceQuery: '',
      resourceQuery: '',
      //源协议选中
      sourceSelection: [],
      //目标协议选中
      resourceSelection: [],
      //源协议字段
      sourceList: [],
      //目标协议字段
      resourceList: [],
      //模糊查存储数据
      queryResourceList: [],
      //模糊查存储数据
      querySourceList: [],
      importedList: [],
      creatMessage: {
        success: [],
        error: [],
        existed: [],
      },
      suggestMessage: {
        leftData: [],
        rightData: [],
      },
      loading: false,
      //源协议已选
      sourceSelectedList: [],
      //目标协议已选
      resourceSelectedList: [],
      dialogType: '',
      excelVisible: false,
      excelForm: {
        sheetNumber: 0,
        fileName: '',
        file: null,
      },
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconSearch,
      ElIconFolderOpened,
    }
  },
  components: { createdTable, prompDialog, suggestDialog },
  name: 'creatMap',
  watch: {
    sourceQuery(val) {
      if (val === '') {
        this.sourceList = this.querySourceList
      }
    },
    resourceQuery(val) {
      if (val === '') {
        console.log('清空resourceList')
        this.resourceList = this.queryResourceList
      }
    },
  },
  created() {
    this.loadFlag = false
    this.initFn()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.initFn()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getImageUrl,
    async initFn() {
      await this.getDefaultOrFixedValueEnumFn()
      this.getCreatMapList(true)
      this.queryValue = Object.assign({}, this.$route.query)
    },
    getDefaultOrFixedValueEnumFn() {
      return new Promise((resolve) => {
        getDefaultOrFixedValueEnum()
          .then((res) => {
            let arr = res.data || []
            let obj = {}

            arr.forEach((item) => {
              obj[item.value] = item.value2
            })
            this.defaultSelectObj = obj
            resolve()
          })
          .catch(() => {
            resolve()
          })
      })
    },

    // 查询源协议字段列表、目标协议字段列表和已导入规则字段列表
    getCreatMapList(isInit) {
      let params = {
        iorGuid: this.$route.query.mapId,
        groupId: this.$route.query.ruleId,
      }

      if (isInit && this.$route.query.isJump) {
        getGroupCommonFieldMapping({
          sortColName: '',
          sortOrder: -1,
          ...params,
        })
          .then((res) => {
            let arr = res.data || []
            this.handlerImportList(arr)

            this.getCreatMapListApiFn(params, isInit)
          })
          .catch((error) => {
            console.log(error)
          })
      } else {
        this.getCreatMapListApiFn(params, isInit)
      }
    },
    handlerImportList(arr) {
      const brr = arr.map((item) => {
        return {
          ...item,
          defaultValTxt:
            this.defaultSelectObj[item.defaultVal] || item.defaultVal,
          fixValTxt: this.defaultSelectObj[item.fixVal] || item.fixVal,
        }
      })

      this.importedList = brr
    },
    getCreatMapListApiFn(params, isInit) {
      this.loading = true
      getCreatMapListApi(params)
        .then((res) => {
          if (res.data) {
            // 获取源协议字段列表
            this.dataDeal(
              res.data.inputFieldList,
              'sourceList',
              'querySourceList'
            )
            // 获取目标协议字段列表
            this.dataDeal(
              res.data.outputFieldList,
              'resourceList',
              'queryResourceList'
            )

            if (!(isInit && this.$route.query.isJump)) {
              const arr = res.data.importedList || []
              this.handlerImportList(arr)
            }
          }
        })
        .catch((error) => {})
        .finally(() => {
          this.loading = false
        })
    },
    // 子组件触发更新
    updateImportList() {
      this.getCreatMapList()
    },
    dataDeal(list, name, queryName) {
      if (!list || list.length == 0) return

      this[name] = list.map((item) => {
        item['checked'] = false
        item.dbName = item.dbName || item.engName
        return item
      })

      this[queryName] = JSON.parse(JSON.stringify(list))

      localStorage.setItem(name, JSON.stringify(list))
    },

    // input检索去抖
    sourceHandle: debounce(function () {
      this.querySourceList.forEach((item) => {
        item.checked = false
      })
      if (this.sourceQuery == '') {
        this.sourceList = this.querySourceList
        return
      }
      // let arr = this.querySourceList.filter((item) => {
      //   return (
      //     item.engName.toLowerCase().indexOf(this.sourceQuery.toLowerCase()) !==
      //       -1 ||
      //     item.internCode
      //       .toLowerCase()
      //       .indexOf(this.sourceQuery.toLowerCase()) !== -1
      //   );
      // });

      let arr = this.querySourceList.filter((item) => {
        return (
          item.dbName.toLowerCase().indexOf(this.sourceQuery.toLowerCase()) !==
            -1 ||
          item.internCode
            .toLowerCase()
            .indexOf(this.sourceQuery.toLowerCase()) !== -1
        )
      })

      this.sourceList = arr
    }),
    resourceHandle: debounce(function () {
      console.log(this.resourceQuery)
      this.queryResourceList.forEach((item) => {
        item.checked = false
      })
      if (this.resourceQuery == '') {
        this.resourceList = this.queryResourceList
        return
      }
      // let arr = this.queryResourceList.filter((item) => {
      //   return (
      //     item.engName
      //       .toLowerCase()
      //       .indexOf(this.resourceQuery.toLowerCase()) !== -1 ||
      //     item.internCode
      //       .toLowerCase()
      //       .indexOf(this.resourceQuery.toLowerCase()) !== -1
      //   );
      // });

      let arr = this.queryResourceList.filter((item) => {
        return (
          item.dbName
            .toLowerCase()
            .indexOf(this.resourceQuery.toLowerCase()) !== -1 ||
          item.internCode
            .toLowerCase()
            .indexOf(this.resourceQuery.toLowerCase()) !== -1
        )
      })

      this.resourceList = arr
    }),
    goBack() {
      // this.$router.go(-1);
      this.$router.replace({
        name: 'extractRulesGro',
        path: '/extractRulesGro',
        query: {
          mapId: this.$route.query.mapId,
          sourceName: this.$route.query.sourceName,
          resourceName: this.$route.query.resourceName,
          ruleId: this.$route.query.ruleId,
          sourceChiName: this.$route.query.sourceChiName,
          resourceChiName: this.$route.query.resourceChiName,
        },
      })
    },
    // 源协议checkbox
    handleSourceCheckbox(val, index) {
      console.log(val)
      console.log(index)
      if (val === true) {
        // 需要判断目标协议是否多选，目标协议已多选，源协议只能单选
        let arr = this.resourceList.filter((item) => {
          return item.checked === true
        })

        if (arr.length > 1) {
          this.sourceList.map((item) => {
            item.checked = false
          })
          this.sourceList[index].checked = true
        }
      }
      this.sourceSelectedList = this.sourceList.filter((item) => {
        return item.checked === true
      })
    },
    // 源协议表格点击一整行
    sourceRowClick(row) {
      console.log('源协议表格点击一整行')
      console.log(row)
      // console.log(val1);
      // row.checked = !row.checked;
      let arr = this.resourceList.filter((item) => {
        return item.checked === true
      })
      console.log(arr)
      if (arr.length > 1) {
        this.sourceList.map((item) => {
          item.checked = false
        })
      }
      row.checked = !row.checked
      this.sourceSelectedList = this.sourceList.filter((item) => {
        return item.checked === true
      })
    },
    // 目标协议checkbox
    handleTargetCheckbox(val, index, name) {
      console.log(val)
      console.log(index)
      if (val === true) {
        // 需要判断源协议是否多选，源协议已多选，目标协议只能单选
        let arr = this.sourceList.filter((item) => {
          return item.checked === true
        })
        console.log(arr)
        if (arr.length > 1) {
          this.resourceList.map((item) => {
            item.checked = false
          })
          this.resourceList[index].checked = true
        }
      }
      this.resourceSelectedList = this.resourceList.filter((item) => {
        return item.checked === true
      })
    },
    // 目标协议表格点击一整行
    resourceRowClick(row) {
      console.log('源协议表格点击一整行')
      console.log(row)
      // console.log(val1);
      // row.checked = !row.checked;
      let arr = this.sourceList.filter((item) => {
        return item.checked === true
      })
      console.log(arr)
      if (arr.length > 1) {
        this.resourceList.map((item) => {
          item.checked = false
        })
      }
      row.checked = !row.checked
      this.resourceSelectedList = this.resourceList.filter((item) => {
        return item.checked === true
      })
    },
    // 2020-5-19 新增自动创建映射按钮
    creatMapClickAuto() {
      console.log('自动创建映射按钮')
      this.$confirm('是否继续自动映射操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let params = {
            objRelateGuid: this.$route.query.mapId,
            groupId: this.$route.query.ruleId,
          }
          return new Promise((resolve, reject) => {
            createFieldsMappingApi(params)
              .then((res) => {
                this.creatMessage = res.data || {
                  success: [],
                  error: [],
                  existed: [],
                }
                this.dialogPrompVisible = true
                this.dialogType = ''
              })
              .catch((err) => {
                reject(err)
              })
          })
        })
        .catch(() => {})
    },
    // 2021-3-10 增加智能映射按钮
    creatMapClickMind() {
      this.$confirm('是否继续智能映射操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let params = {
            objRelateGuid: this.$route.query.mapId,
            groupId: this.$route.query.ruleId,
          }
          return new Promise((resolve, reject) => {
            autoMappingByFieldCodeApi(params)
              .then((res) => {
                this.creatMessage = res.data || {
                  success: [],
                  error: [],
                  existed: [],
                }
                this.dialogPrompVisible = true
                this.dialogType = 'mind'
              })
              .catch((err) => {
                reject(err)
              })
          })
        })
        .catch(() => {})
    },
    // 手动创建映射按钮
    creatMapClick() {
      // 源协议字段id
      let iofGuidList = this.sourceList.filter((item) => {
        return item.checked === true
      })
      if (iofGuidList.length == 0) {
        return this.$message.error('请选择源协议字段！')
      }
      // 目标协议字段id
      let oofGuidList = this.resourceList.filter((item) => {
        return item.checked === true
      })
      if (oofGuidList.length == 0) {
        return this.$message.error('请选择目标协议字段！')
      }

      this.suggestMessage.leftData = iofGuidList
      this.suggestMessage.rightData = oofGuidList
      this.dialogSuggestVisible = true
    },
    // 建立映射http请求
    saveOrUpdateFieldMapping(iofGuid, oofGuidList) {
      let params = {
        iorGuid: this.$route.query.mapId,
        groupId: this.$route.query.ruleId,
        iofGuid: iofGuid,
        oofGuidList: oofGuidList,
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateFieldMappingApi(params)
          .then((res) => {
            this.creatMessage = res.data || []
            this.dialogPrompVisible = true
            this.dialogType = ''
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    hideDialog(val) {
      this.dialogPrompVisible = val
      this.dialogType = ''
      this.sourceSelectedList = []
      this.resourceSelectedList = []
      this.getCreatMapList()
    },

    handleExport() {
      this.excelVisible = true
      this.$nextTick(() => {
        this.$refs.excelForm.clearValidate()
      })
    },
    saveDialog() {
      this.$refs.excelForm.validate((valid) => {
        if (valid) {
          let formData = new FormData()
          formData.append('file', this.excelForm.file)
          let paramsUrl = {
            sheet: this.excelForm.sheetNumber,
            objRelateGuid: this.$route.query.mapId,
            groupId: this.$route.query.ruleId,
          }
          // FormData、QueryStringParameters同时传参
          return new Promise((resolve, reject) => {
            importFieldsMappingApi(formData, paramsUrl)
              .then((res) => {
                this.$message({
                  type: 'success',
                  message: '导入成功!',
                })
                this.cancelDialog()

                this.creatMessage = res.data
                this.dialogPrompVisible = true
                this.dialogType = ''
              })
              .catch((err) => {
                reject(err)
              })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    cancelDialog() {
      this.$refs.upload.clearFiles()
      this.excelForm.fileName = ''
      this.excelForm.file = null
      this.excelVisible = false
    },
    //上传之前验证上传格式是否正确
    beforeUpload(file) {
      let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)
      if (fileType !== 'xls' && fileType !== 'xlsx') {
        this.$message.error('上传文件只能是xls和xlsx格式')
        return false
      }
      return true
    },
    // 导入适配规则
    httpUpload(file) {
      this.excelForm.fileName = file.file.name
      this.excelForm.file = file.file
    },
  },
}
</script>

<style lang="scss" scoped>
.extract-rules-gro {
  .gro-title,
  .gro-btn {
    text-align: center;
    padding: 20px 0;
    font-size: 14px;
  }
}
.table-name {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  .title-na {
    font-size: 14px;
    color: #303133;
    font-weight: bold;
  }
}
.rule-upload {
  display: flex;
  justify-content: flex-start;
  :deep(.el-input--small .el-input__inner){
    border-radius: 4px 0 0 4px;
  }
  :deep(.el-button--small){
    width: 100px;
    border-radius: 0 3px 3px 0;
  }
  :deep(.el-upload--text){
    border: none;
    display: inline-block;
    width: auto;
    height: auto;
    border-radius: 0;
  }
}
</style>
