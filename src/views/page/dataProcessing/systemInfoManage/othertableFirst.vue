<template>
  <div class="page-dealwrapper">
    <div>
      <div class="title">FTP,OSS,高密存储配置</div>
    </div>
    <div class="btn">
      <el-radio-group v-model="radio4" size="small" @change="radiochange">
        <el-radio-button
          :label="item.id"
          v-for="(item, index) in storeType"
          :key="index"
          >{{ item.value }}</el-radio-button
        >
      </el-radio-group>
      <el-button-group>
        <el-button
          size="small"
          plain
          :icon="ElIconSetting"
          title="导入设置"
          @click="fileimportVisible = true"
        ></el-button>
        <el-button
          size="small"
          plain
          :icon="ElIconPlus"
          title="新增"
          @click="addVisible = true"
        ></el-button>
      </el-button-group>
    </div>
    <div class="page-content">
      <el-table
        class="table-lined"
        :data="
          tableData.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        "
        border
        highlight-current-row
      >
        <el-table-column
          :prop="item"
          :label="item"
          v-for="(item, index) in ConfigList"
          :key="index"
        ></el-table-column>
        <el-table-column
          width="100px"
          label="操作"
          align="center"
          v-if="ConfigList.length != 0"
        >
          <template #default="scope">
            <el-icon class="icon-op" @click="edit(scope.row)"><Edit /></el-icon>
            <el-icon class="icon-op" @click="delet(scope.row)"><Delete /></el-icon>
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
      <el-pagination
        style="margin-top: 10px; text-align: right"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[5, 10, 15, 20]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
      ></el-pagination>
    </div>

    <div class="page-dialog">
      <!-- 编辑对话框 -->
      <el-dialog
        v-model="editdialogVisible"
        width="580px"
        :before-close="handleClose"
        :close-on-click-modal="this.$store.state.dialogClose"
        title="连线参数设置"
      >
        <el-form
          ref="editform"
          size="small"
          :model="editform"
          label-width="180px"
          :inline="true"
        >
          <!-- 存储类型默认为都存在 -->
          <el-form-item
            label="存储类型："
            prop="storage"
            :rules="[
              { required: true, message: '不能为空', trigger: 'change' },
            ]"
          >
            <el-select
              v-model="editform.storage"
              placeholder="请选择"
              :disabled="true"
            >
              <el-option
                v-for="item in storeType"
                :key="item.id"
                :label="item.value"
                :value="item.id"
              ></el-option>
            </el-select>
          </el-form-item>
          <!-- :rules="[{required: true, message: '不能为空', trigger: ['blur', 'change']}]" -->
          <el-form-item
            :label="item.name + '：'"
            v-for="(item, index) in editform.fields"
            :key="index"
            :prop="'fields.' + index + '.value'"
            :rules="[
              {
                required: item.dbName == 'Path' ? false : true,
                message: '不能为空',
                trigger: ['blur', 'change'],
              },
            ]"
          >
            <el-select
              v-model="item.value"
              placeholder="请选择"
              v-if="item.type == 1"
            >
              <el-option
                v-for="items in item.List"
                :key="items.id"
                :label="items.value"
                :value="items.id"
              ></el-option>
            </el-select>
            <el-input
              v-model="item.value"
              v-if="item.type == 0"
              :show-password="item.id == 3"
              style="width: 215px"
            ></el-input>
            <el-select
              v-model="item.value"
              placeholder="请选择"
              v-if="item.type == 2"
              multiple
            >
              <el-option
                v-for="items in item.List"
                :key="items.id"
                :label="items.value"
                :value="items.id"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer><span class="dialog-footer">
          <el-button plain @click="editdialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveMemoryConfig('editform')"
            >确 定</el-button
          >
        </span></template>
      </el-dialog>

      <!-- 新增对话框 -->
      <el-dialog
        v-model="addVisible"
        width="580px"
        :before-close="handleClose"
        :close-on-click-modal="this.$store.state.dialogClose"
        title="连线参数设置"
      >
        <el-form
          ref="addform"
          size="small"
          :model="addform"
          label-width="180px"
          :inline="true"
        >
          <el-form-item
            label="存储类型："
            prop="storage"
            :rules="[
              { required: true, message: '不能为空', trigger: 'change' },
            ]"
          >
            <el-select
              v-model="addform.storage"
              placeholder="请选择"
              @change="addstorage"
            >
              <el-option
                v-for="item in storeType"
                :key="item.id"
                :label="item.value"
                :value="item.id"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            :label="item.name + '：'"
            v-for="(item, index) in addform.fields"
            :key="index"
            :prop="'fields.' + index + '.value'"
            :rules="[
              {
                required: item.dbName == 'Path' ? false : true,
                message: '不能为空',
                trigger: ['blur', 'change'],
              },
            ]"
          >
            <el-select
              v-model="item.value"
              placeholder="请选择"
              v-if="item.type == 1"
              :allow-create="item.dbName == 'Group' ? true : false"
              :filterable="item.dbName == 'Group' ? true : false"
              clearable
            >
              <el-option
                v-for="items in item.List"
                :key="items.value"
                :label="items.value"
                :value="items.id"
              ></el-option>
            </el-select>
            <el-input
              v-model="item.value"
              v-if="item.type == 0"
              :show-password="item.id == 3"
              style="width: 215px"
            ></el-input>
            <el-select
              v-model="item.value"
              placeholder="请选择"
              v-if="item.type == 2"
              multiple
            >
              <el-option
                v-for="items in item.List"
                :key="items.value"
                :label="items.value"
                :value="items.id"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer><span class="dialog-footer">
          <el-button plain @click="cancel('addform', 'addVisible')"
            >取 消</el-button
          >
          <el-button type="primary" @click="addMemoryConfig('addform')"
            >确 定</el-button
          >
        </span></template>
      </el-dialog>
    </div>

    <!--文件导入设置对话框-->
    <div class="fileimport">
      <el-dialog
        v-model="fileimportVisible"
        width="796px"
        :before-close="handleClose"
        :close-on-click-modal="this.$store.state.dialogClose"
        title="文件导入设置"
      >
        <el-form
          :model="fileimportform"
          :rules="filerules"
          ref="fileimportform"
          label-width="120px"
          size="small"
          :inline="true"
        >
          <el-form-item label="文件格式：" prop="format">
            <el-select v-model="fileimportform.format">
              <el-option
                v-for="item in options"
                :key="item.id"
                :label="item.value"
                :value="item.id"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="文件路径：" style="margin-right: 0">
            <el-input
              v-model="input"
              style="width: 215px"
              placeholder="请选择"
              :disabled="true"
            ></el-input>
            <el-upload
              class="rule-upload"
              :action="uploadUrl()"
              accept=".xls, .xlsx, .txt"
              ref="upload"
              :before-upload="beforeUpload"
              :on-success="uploadSuccess"
              :on-change="fileChange"
              :http-request="httpUpload"
              :show-file-list="false"
              :file-list="fileList"
            >
              <el-button
                class="browse"
                style="background-color: #e9ebf2; border: 1px solid #c4c6cc"
                >浏览</el-button
              >
            </el-upload>
          </el-form-item>
        </el-form>
        <div class="dialogtable">
          <el-table :data="da" class="table-lined" border highlight-current-row>
            <el-table-column
              :prop="item"
              :label="item"
              width="180"
              v-for="(item, index) in ConfigList"
              :key="index"
            ></el-table-column>
          </el-table>
        </div>
        <span class="setformat mb-m">格式设置</span>
        <el-row>
          <el-col :span="12">
            <div class="formattable">
              <el-table
                class="table-lined"
                :data="setformattableData"
                border
                highlight-current-row
              >
                <el-table-column
                  type="index"
                  label="序号"
                  width="70px;"
                  align="center"
                ></el-table-column>
                <el-table-column
                  label="列名"
                  min-width="100px;"
                  prop="columnName"
                ></el-table-column>
                <el-table-column label="列号" width="100px;" prop="remark">
                  <template #default="{ row, $index }">
                    <el-form
                      :model="row"
                      :rules="formattablerules"
                      :ref="'formatt' + $index"
                    >
                      <el-form-item prop="remark">
                        <el-input
                          v-model="row.remark"
                          size="mini"
                          placeholder="请输入"
                        ></el-input>
                      </el-form-item>
                    </el-form>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="setformatform">
              <el-form
                ref="setformatform"
                :model="setformatform"
                label-width="120px"
                size="small"
                :label-position="labelPosition"
              >
                <el-form-item label="开始处理行数：">
                  <el-input
                    v-model="setformatform.line"
                    placeholder="请输入内容"
                    size="mini"
                  ></el-input>
                </el-form-item>
                <el-form-item label="字段分隔符：">
                  <el-select
                    v-model="setformatform.separator"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in options3"
                      :key="item.id"
                      :label="item.value"
                      :value="item.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="文字识别符：">
                  <el-select
                    v-model="setformatform.literature"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in options4"
                      :key="item.id"
                      :label="item.value"
                      :value="item.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-form>
            </div>
          </el-col>
        </el-row>
        <template #footer><span class="dialog-footer">
          <el-button plain @click="canclebtn('fileimportVisible')"
            >取 消</el-button
          >
          <el-button
            type="primary"
            @click="importfile('fileimportform', 'formatt')"
            >确 定</el-button
          >
        </span></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Setting as ElIconSetting,
  Plus as ElIconPlus,
} from '@element-plus/icons'
import {
  ftpTypeEnumApi,
  memoryConfigListApi,
  storeTypeEnumApi,
  storeGroupsApi,
  saveMemoryConfigApi,
  deleteMemoryConfigApi,
  fileTypeEnumApi,
  importMemConfigApi,
  fieldSplitEnumApi,
  textFlagEnumApi,
} from '@/api/dataProcessing/othertableFirst'
import { getEnumListApi } from '@/api/dataProcessing/dataPlatformInfo'
export default {
  data() {
    return {
      //表格数据
      tableData: [],
      //表格prop及表头
      ConfigList: [],
      //编辑模态框
      editdialogVisible: false,
      editform: {
        storage: '',
        fields: [],
      },
      addform: {
        storage: '',
        fields: [],
      },
      //存储类型枚举
      storeType: [],
      radio4: 1,
      btnradio: 1,
      store: [],
      value: 1,
      guid: '',
      addVisible: false,
      type: [],
      //文件导入dialog
      fileimportVisible: false,
      fileimportform: {
        format: '', //文件格式
      },
      //文件格式枚举
      options: [],
      filerules: {
        format: [
          { required: true, message: '请选择文件格式', trigger: 'change' },
        ],
      },
      fileList: [],
      input: '',
      //excel表格
      da: [],
      filterpropdata: [],
      setformattableData: [],
      formattablerules: {
        remark: [{ required: true, message: '请输入', trigger: 'blur' }],
      },
      setformatform: {
        line: '', //开始处理行数
        separator: '', //字段分隔符
        literature: '', //文字识别符
      },
      labelPosition: 'right',
      options3: [],
      options4: [],
      seconddata: [],
      memoryConfigList: [],
      pageSize: 10,
      currentPage: 1,
      total: 10,
      file: '',
      storeGroups: [],
      ftpTypeEnum: [],
      newradio: '',
      modifyList: [],
      trueallow: true,
      falseallow: false,
      newvhange: 0,
      ElIconSetting,
      ElIconPlus,
    }
  },
  created() {
    this.getmemoryConfigList() //获取存储配置列表
    this.storeTypeEnum() //获取存储类型
    this.fileTypeEnum() //文件格式枚举
    this.fieldSplitEnum() //字段分隔符枚举
    this.textFlagEnum() //文字识别符枚举
    this.getftpTypeEnum()
  },
  mounted() {},
  methods: {
    getImageUrl,
    rowClass({ rowIndex }) {
      if (rowIndex === 0) {
        return 'background:#f5f7fa'
      }
    },
    uploadUrl() {
      return ''
    },
    handleClose(done) {
      done()
    },
    //Ftp类型枚举
    getftpTypeEnum() {
      ftpTypeEnumApi().then((res) => {
        this.ftpTypeEnum = res.data || []
      })
    },
    //获取存储配置列表
    getmemoryConfigList() {
      memoryConfigListApi().then((res) => {
        this.currentPage = 1
        this.modifyList = res.data
        var memoryConfigList //获取表格中所有数据
        res.data.forEach((item) => {
          if (item.storeType == this.btnradio) {
            memoryConfigList = item.memoryConfigList
          }
        })
        console.log(memoryConfigList)
        this.memoryConfigList = memoryConfigList
        if (memoryConfigList == undefined) {
          this.tableData = []
          this.ConfigList = []
          this.setformattableData = []
          this.total = 0
        } else {
          this.total = memoryConfigList.length
          //表格内容
          var arr = memoryConfigList.map((items) => {
            var obj = {}
            items.fields.forEach((v) => {
              obj[v.name] = v.value
              obj.guid = items.guid
            })
            return obj
          })
          console.log(arr)
          this.tableData = arr
          //格式设置表格
          memoryConfigList.forEach((k) => {
            var arrrr = k.fields.map((p) => {
              var secobj = {}
              secobj['columnName'] = p.name
              secobj['id'] = p.id
              return secobj
            })
            this.seconddata = arrrr
          })
          this.setformattableData = this.seconddata
          //表头
          this.ConfigList = Object.keys(arr[0]).filter((m) => {
            return m !== 'guid'
          })
        }
      })
    },
    //datasouceurl
    async getoption() {
      console.log(this.editform.fields)
      for (let i = 0; i < this.editform.fields.length; i++) {
        if (this.editform.fields[i].dataSourceUrl !== '') {
          if (this.editform.fields[i].dataSourceUrl.indexOf('?') == -1) {
            console.log(this.editform.fields[i].dataSourceUrl)
            this.editform.fields[i]['List'] = await this.getEnumList(
              this.editform.fields[i].dataSourceUrl,
              ''
            )
            console.log(this.editform.fields)
            console.log(this.editform.fields[i]['List'])
          } else {
            console.log(this.editform.fields[i].dataSourceUrl)
            let params = this.getUrlParams(
              this.editform.fields[i].dataSourceUrl
            )
            console.log(params)
            this.editform.fields[i]['List'] = await this.getEnumList(
              this.editform.fields[i].dataSourceUrl.split('?')[0],
              params
            )
            console.log(this.editform.fields)
          }
        }
      }
    },
    // 获取url参数
    getUrlParams(url) {
      let obj = {}
      let urlArr = url.split('?')
      if (urlArr.length > 1) {
        let params = urlArr[1].split('&') //多个参数的情况
        if (params.length === 1) {
          if (decodeURI(params[0].split('=')[1]) == 'null') {
            obj[params[0].split('=')[0]] = null
            console.log(obj)
          } else {
            obj[params[0].split('=')[0]] = decodeURI(params[0].split('=')[1]) //只有一个参数时
            console.log(decodeURI(params[0].split('=')[1]))
          }
        } else {
          params.map((item) => {
            obj[item.split('=')[0]] = decodeURI(item.split('=')[1]) //多个参数时
          })
        }
        return obj
      }
      return ''
    },
    getEnumList(url, params) {
      return new Promise((resolve, reject) => {
        getEnumListApi(url, params)
          .then((res) => {
            resolve(res.data)
          })
          .catch(() => {
            reject()
          })
      })
    },
    //根据id获取存储类型中文
    storeTypeEnumChinese(id) {
      let name
      this.storeType.map((item) => {
        if (item.id == id) {
          name = item.value
        }
      })
      return name
    },
    storeTypeEnumid(name) {
      let id
      this.storeType.map((item) => {
        if (item.value == name) {
          id = item.id
        }
      })
      return id
    },
    //获取存储类型
    storeTypeEnum(val, id) {
      storeTypeEnumApi().then((res) => {
        this.type = JSON.parse(JSON.stringify(res.data))
        console.log(res.data)
        this.store = res.data
        var arr = res.data.map((item) => {
          var obj = {
            id: item.id,
            value: item.value,
          }
          return obj
        })
        this.storeType = arr
        res.data.forEach((items) => {
          if (items.value == 'FTP') {
            this.editform.storage = this.storeTypeEnumChinese(1)
            this.editform.fields = items.fields
          } else if (items.value == val) {
            this.editform.fields = items.fields
            this.editform.storage = this.storeTypeEnumChinese(id)
          }
        })
      })
    },
    //新增时修改存储类型
    async addstorage(val) {
      this.newvhange = val
      var params = {
        type: val,
      }
      storeGroupsApi(params).then((res) => {
        for (var i = 0; i < this.type.length; i++) {
          if (this.type[i].id == val) {
            console.log(this.type[i])
            for (var j = 0; j < this.type[i].fields.length; j++) {
              if (this.type[i].fields[j].dbName == 'Group') {
                this.type[i].fields[j]['List'] = res.data
              } else if (this.type[i].fields[j].dbName == 'Type') {
                this.type[i].fields[j]['List'] = this.ftpTypeEnum
              }
            }
            console.log(this.type[i].fields)
            this.addform.fields = this.type[i].fields
          }
        }
      })
    },
    //新增
    addMemoryConfig() {
      this.newMemoryConfig()
    },
    //根据FTP类型id获取value
    getvalue(name) {
      let id
      this.addform.fields.map((item) => {
        if (item.List !== undefined) {
          item.List.forEach((n) => {
            if (name == n.value) {
              id = n.id
              // console.log(id)
            }
          })
        }
      })
      return id
    },
    newMemoryConfig() {
      //获取四个类型的storeName
      var hasstoreType = this.modifyList.map((h) => {
        return h.storeName
      })
      //是否存在这个类型的数据
      if (
        hasstoreType.indexOf(this.storeTypeEnumChinese(this.newvhange)) != -1
      ) {
        //若存在，则对KAFKA和其余类型进行去重判断
        if (this.storeTypeEnumChinese(this.newvhange) !== 'KAFKA') {
          //其余类型
          var filtermodifyList
          //获取当前新增类型的所有数据
          JSON.parse(JSON.stringify(this.modifyList)).forEach((i) => {
            if (i.storeType == this.newvhange) {
              filtermodifyList = i.memoryConfigList
            }
          })
          console.log(filtermodifyList)
          //对数据进行处理
          var filterfields = filtermodifyList.map((t) => {
            var obj = {}
            t.fields.forEach((b) => {
              if (b.dbName !== 'Pwd') {
                obj[b.dbName] = b.value
              }
              if (b.dbName == 'Type') {
                obj[b.dbName] = this.getvalue(b.value)
              }
            })
            return obj
          })
          console.log(filterfields)
          //对新增表单数据处理
          var filtersList = []
          var obj2 = {}
          this.addform.fields.forEach((g) => {
            if (g.dbName == 'Path' && g.value == undefined) {
              g.value = ''
            }
            if (g.dbName !== 'Pwd') {
              obj2[g.dbName] = g.value
            }
          })
          filtersList.push(obj2)
          console.log(filtersList)
          //判断是否有重复数据
          var isequal = filterfields.some((aqual) => {
            return this.isobjectValueEqual(aqual, filtersList[0])
          })
          if (isequal) {
            this.$message.error('重复数据，不可新增')
          } else {
            var params = {
              guid: '',
              storeType: Number(this.addform.storage),
              storeName: this.storeTypeEnumChinese(
                Number(this.addform.storage)
              ),
              fields: this.addform.fields,
            }
            console.log(this.addform.fields)
            return new Promise(() => {
              saveMemoryConfigApi(params).then((res) => {
                this.$message.success(res.message)
                this.$refs.addform.resetFields()
                this.getmemoryConfigList()
                this.radio4 = this.newvhange
                this.radiochange(this.radio4)
                this.addVisible = false
              })
            })
          }
        } else {
          //KAFKA类型
          console.log('KAFKA新增')
          var arr = this.modifyList.filter((item) => {
            return item.storeName == 'KAFKA'
          })
          var arrr = []
          arr[0].memoryConfigList.forEach((items) => {
            items.fields.forEach((p) => {
              if (p.dbName == 'CityCode') {
                arrr.push(p.value)
              }
            })
          })
          console.log(arrr)
          this.addform.fields.forEach((m) => {
            if (m.dbName == 'CityCode') {
              var isrepeat = arrr.some((k) => {
                return k == m.value
              })
              if (isrepeat) {
                this.$message.error('该地市标识已存在，不允许重复新增')
              } else {
                var params = {
                  guid: '',
                  storeType: Number(this.addform.storage),
                  storeName: this.storeTypeEnumChinese(
                    Number(this.addform.storage)
                  ),
                  fields: this.addform.fields,
                }
                return new Promise(() => {
                  saveMemoryConfigApi(params).then((res) => {
                    this.$message.success(res.message)
                    this.$refs.addform.resetFields()
                    this.getmemoryConfigList()
                    this.radio4 = this.newvhange
                    this.radiochange(this.radio4)
                    this.addVisible = false
                  })
                })
              }
            }
          })
        }
      } else {
        //若不存在，则不进行去重判断，直接新增
        this.addform.fields.forEach((g) => {
          if (g.dbName == 'Path' && g.value == undefined) {
            g.value = ''
          }
        })
        var params = {
          guid: '',
          storeType: Number(this.addform.storage),
          storeName: this.storeTypeEnumChinese(Number(this.addform.storage)),
          fields: this.addform.fields,
        }
        return new Promise(() => {
          saveMemoryConfigApi(params).then(() => {
            this.$message.success(res.message)
            this.$refs.addform.resetFields()
            this.getmemoryConfigList()
            this.radio4 = this.newvhange
            this.radiochange(this.radio4)
            this.addVisible = false
          })
        })
      }
    },
    //判断两个对象是否相等
    isobjectValueEqual(a, b) {
      //取对象a和b的属性名
      var aProps = Object.getOwnPropertyNames(a)
      var bProps = Object.getOwnPropertyNames(b)
      //判断属性名的length是否一致
      if (aProps.length != bProps.length) {
        return false
      }
      //循环取出属性名，在判断属性值是否一致
      for (var i = 0; i < aProps.length; i++) {
        var propName = aProps[i]
        if (a[propName] !== b[propName]) {
          return false
        }
      }
      return true
    },
    radiochange(val) {
      console.log(val)
      this.btnradio = val
      this.getmemoryConfigList()
      this.storeTypeEnum(this.storeTypeEnumChinese(val), val)
    },
    //编辑
    async edit(val) {
      console.log(val)
      this.guid = val.guid
      this.editdialogVisible = true
      let arrr = JSON.parse(JSON.stringify(this.editform.fields))
      var params = {
        type: this.btnradio,
      }
      return new Promise(() => {
        storeGroupsApi(params).then((res) => {
          arrr.forEach((items) => {
            items.value = val[items.name]
            if (items.dbName == 'Group') {
              items['List'] = res.data
            } else if (items.dbName == 'Type') {
              items['List'] = this.ftpTypeEnum
            }
          })

          this.editform.fields = arrr
        })
      })
    },
    //更新编辑后保存
    saveMemoryConfig(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('确定保存吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              this.updata()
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
    //更新表单
    updata() {
      if (this.editform.storage !== 'KAFKA') {
        console.log('进入其他配置编辑页面')
        var filterConfigList = this.memoryConfigList.map((n) => {
          var obj = {}
          n.fields.forEach((b) => {
            if (b.dbName !== 'Pwd') {
              obj[b.dbName] = b.value
            }
            if (b.dbName == 'Type') {
              obj[b.dbName] = this.getvalue(b.value)
            }
          })
          return obj
        })
        var filtersList = []
        var obj2 = {}
        this.editform.fields.forEach((g) => {
          if (g.dbName !== 'Pwd') {
            obj2[g.dbName] = g.value
          }
        })
        filtersList.push(obj2)
        console.log(filtersList)
        var isequal = filterConfigList.some((aqual) => {
          return this.isobjectValueEqual(aqual, filtersList[0])
        })
        console.log(isequal)
        if (isequal) {
          this.$message.error('重复数据，不可编辑')
        } else {
          var params = {
            guid: this.guid,
            storeName: this.editform.storage,
            storeType: this.storeTypeEnumid(this.editform.storage),
            fields: this.editform.fields,
          }
          return new Promise(() => {
            saveMemoryConfigApi(params).then((res) => {
              this.$message.success(res.message)
              this.getmemoryConfigList()
              this.editdialogVisible = false
            })
          })
        }
      } else {
        var params = {
          guid: this.guid,
          storeName: this.editform.storage,
          storeType: this.storeTypeEnumid(this.editform.storage),
          fields: this.editform.fields,
        }
        var arrr = []
        this.memoryConfigList.forEach((item) => {
          item.fields.forEach((items) => {
            if (items.dbName == 'CityCode') {
              arrr.push(items.value)
            }
          })
        })
        params.fields.forEach((m) => {
          if (m.dbName == 'CityCode') {
            var isrepeat = arrr.some((k) => {
              return k == m.value
            })
            if (isrepeat) {
              this.$message.error('该地市标识已存在，不允许重复编辑')
            } else {
              return new Promise(() => {
                saveMemoryConfigApi(params).then((res) => {
                  this.$message.success(res.message)
                  this.getmemoryConfigList()
                  this.editdialogVisible = false
                })
              })
            }
          }
        })
      }
    },
    //删除
    delet(val) {
      this.$confirm('此操作将永久删除该文件, 是否继续?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          var params = {
            guid: val.guid,
            type: this.radio4,
          }
          deleteMemoryConfigApi(params).then((res) => {
            this.$message.success(res.message)
            this.getmemoryConfigList()
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    //文件格式枚举
    fileTypeEnum() {
      fileTypeEnumApi().then((res) => {
        this.options = res.data
      })
    },
    //上传之前验证上传格式是否正确
    beforeUpload(file) {
      console.log('上传前的校验')
      console.log(file)
      let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)
      console.log(fileType)

      if (fileType !== 'xls' && fileType !== 'xlsx' && fileType !== 'txt') {
        this.$message.error('上传文件只能是xls,xlsx和txt格式')
        return false
      }
      // this.importfxx(this.fileTemp);
      return true
    },
    //上传成功
    uploadSuccess(file) {
      console.log(file)
    },
    //改变文件
    fileChange(file, fileList) {
      console.log('改变文件')
      console.log(file)
      this.input = file.name
      if (fileList.length > 0) {
        this.fileList = [fileList[fileList.length - 1]] // 这一步，是展示最后一次选择的文件
      }
      console.log(fileList)
      console.log(this.fileList)
    },
    // 导入适配规则
    httpUpload(file) {
      console.log('正在上传中')
      this.file = file
    },
    importfile(formName1, formName2) {
      const p1 = new Promise((resolve, reject) => {
        this.$refs[formName1].validate((valid) => {
          if (valid) resolve()
        })
      })
      const p2 = new Promise((resolve, reject) => {
        this.setformattableData.forEach((item, index) => {
          this.$refs[formName2 + index].validate((valid) => {
            if (valid) resolve()
          })
        })
      })
      Promise.all([p1, p2]).then(() => {
        console.log('验证成功')
        var obj = {}
        this.setformattableData.forEach((item, index) => {
          obj[item.id] = Number(item.remark)
        })
        let formData = new FormData()
        formData.append('file', this.file.file)
        formData.append('memoryType', Number(this.btnradio))
        formData.append('type', Number(this.fileimportform.format))
        formData.append('style', JSON.stringify(obj))
        formData.append('colSplit', Number(this.setformatform.separator))
        formData.append('startCol', Number(this.setformatform.line))
        formData.append('textFlag', Number(this.setformatform.literature))
        importMemConfigApi(formData).then((res) => {
          var arr = res.data.slice(0, 3)
          console.log(arr)
          var arrr = arr.map((items) => {
            var obj = {}
            items.fields.forEach((v) => {
              obj[v.name] = v.value
            })
            return obj
          })
          this.da = arrr
        })
      })
    },
    //字段分隔符枚举
    fieldSplitEnum() {
      fieldSplitEnumApi().then((res) => {
        this.options3 = res.data
      })
    },
    //文字识别符枚举
    textFlagEnum() {
      textFlagEnumApi().then((res) => {
        this.options4 = res.data
      })
    },
    //取消
    cancel(formName, isShow) {
      this[isShow] = false
      this.$refs[formName].resetFields()
      this.addform.fields = []
    },
    handleSizeChange(val) {
      this.currentPage = 1
      this.pageSize = val
    },
    handleCurrentChange(val) {
      this.currentPage = val
    },
    canclebtn(isShow) {
      this.fileimportform.format = ''
      this.input = ''
      this.da = []
      this.setformattableData.forEach((item) => {
        item.remark = ''
      })
      this.setformatform.line = ''
      this.setformatform.separator = ''
      this.setformatform.literature = ''
      this[isShow] = false
    },
  },
}
</script>

<style lang="scss" scoped>
.btn {
  display: flex;
  justify-content: space-between;
  margin: 15px 0;
}
:deep(.el-list-enter-active),
:deep(.el-list-leave-active){
  transition: none;
}
:deep(.el-list-enter),
:deep(.el-list-leave-active){
  opacity: 0;
}
:deep(.el-upload-list){
  height: 40px;
}
.fileimport :deep(.el-upload--text){
  width: auto;
  height: auto;
  border: 0;
}
.setformat {
  display: block;
  margin-top: 20px;
  font-weight: 700;
}
.title {
  font-size: 16px;
  font-weight: 700;
}
.formattable :deep(.el-form-item__error){
  line-height: 0.5px;
}
.rule-upload {
  width: 60px;
  height: 40px;
  float: right;
  margin-left: 5px;
}
:deep(.el-table__empty-block){
  border-top: 1px solid #dbdce1;
}
</style>
