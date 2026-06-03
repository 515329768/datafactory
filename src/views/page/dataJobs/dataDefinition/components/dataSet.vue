<template>
  <div class="set-tab" v-loading="loading">
    <el-form
      :model="dataInfoForm"
      ref="dataSetForm"
      :rules="rules"
      size="small"
      label-width="150px"
    >
      <div class="header-title">数据基本信息</div>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="数据集中文名：" prop="dataSourceName">
            <el-input
              v-model="dataInfoForm.dataSourceName"
              @change="dataSetChange"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据集英文名：" prop="realTablename">
            <el-input
              v-model="dataInfoForm.realTablename"
              :disabled="realTablenameDisabled"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据集编码：" prop="tableId">
            <el-input
              v-model="dataInfoForm.tableId"
              @change="dataSetChange"
              :disabled="tableIdDisabled"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="系统名称：" prop="codeTextTd">
            <CasderTreeSelect
              ref="codeTextTdCascader"
              placeholder="请选择系统名称"
              show-all-levels
              clearable
              size="small"
              filterable
              :data="systemList"
              :value="dataInfoForm.codeTextTd"
              @change="handleCodeTextTdChange"
              style="width: 100%"
            ></CasderTreeSelect>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="使用状态：">
            <el-select
              v-model="dataInfoForm.storageTableStatus"
              placeholder
              style="width: 100%"
            >
              <el-option
                v-for="item in statusList"
                :key="item"
                :label="item"
                :value="item"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="定义创建人：">
            <el-input v-model="dataInfoForm.creator" :disabled="true">
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="创建时间：">
            <el-date-picker
              v-model="dataInfoForm.createTime"
              type="date"
              placeholder="选择日期"
              style="width: 100%"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="数据集描述：">
            <el-input
              type="textarea"
              :rows="3"
              v-model="dataInfoForm.objectMemo"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <div class="header-title">数据分类定义</div>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="数据组织分类：" prop="classIds">
            <CasderTreeSelect
              ref="organizationCascader"
              placeholder="请选择数据组织分类"
              show-all-levels
              clearable
              filterable
              size="small"
              :data="organizationClassifyArray"
              :value="dataInfoForm.classIds"
              @change="handleOrganizationClassifyChange"
              style="width: 100%"
            ></CasderTreeSelect>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据来源分类：" prop="sourceClassIds">
            <CasderTreeSelect
              ref="sourceCascader"
              placeholder="请选择数据来源分类"
              show-all-levels
              clearable
              filterable
              size="small"
              :data="sourceClassifyArray"
              :value="dataInfoForm.sourceClassIds"
              @change="handleSourceClassifyIdChange"
              style="width: 100%"
            ></CasderTreeSelect>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据分级：" prop="dataLevel">
            <el-select
              v-model="dataInfoForm.dataLevel"
              style="width: 100%"
              placeholder="请选择数据分级分类"
            >
              <el-option
                v-for="item in dataLevelOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
            <el-popover
              placement="right"
              width="260"
              trigger="hover"
              style="position: absolute; right: -20px"
            >
              <div class="popover-text">
                数据分级限定数据项的安全级别：公开数据对应的数据安全级别为第一级（01），
                一般数据对应的安全级别为第二级至第三级（02-03），
                重要数据对应的安全级别为第四级至第六级（04-06），
                特殊数据对应的安全级别为第七级至第八级（07-08）
              </div>
              <el-icon style="color: #999999"><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
        <el-col
          :span="8"
          v-for="(item, index) in labelLevelOptions"
          :key="index"
        >
          <el-form-item :label="`资源标签 ${index + 1}：`" :prop="item.prop">
            <el-select
              v-model="dataInfoForm[item.prop]"
              clearable
              placeholder
              style="width: 100%"
            >
              <el-option
                v-for="item in item.labelCodeOption"
                :key="item.label"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  resourceManageObjectDetail,
  getDataResourceInformation,
} from '@/api/dataDefinition/dataDefinition'
import {
  getSysToSelect,
  getAllClassifyLayui,
  queryTableIsExist,
  getEnFlagByChnType,
  getOrganizationTableId,
  getSecurityLevel,
} from '@/api/dataStandardManager/resourceManage'
import {
  getLabelTypeList,
  getLabelSelectByClassId,
} from '@/api/resourceTagManage'
import CasderTreeSelect from '@/components/CasderTreeSelect/index.vue'

export default {
  components: {
    CasderTreeSelect,
    ElIconQuestion,
  },
  name: 'dataSet',
  data() {
    return {
      loading: false,
      realTablenameDisabled: true,
      tableIdDisabled: false,
      dataInfoForm: {
        objectId: '',
        dataSourceName: '', // 数据集中文名
        realTablename: '', // 数据集英文名
        tableId: '', // 数据集编码
        codeTextCh: '',
        codeTextTd: [], // 系统名称
        storageTableStatus: '', // 使用状态
        creator: '', // 创建人
        createTime: '', // 创建时间
        objectMemo: '', // 数据集描述
        classIds: [], // 数据组织分类
        organizationClassify: '', // 数据组织分类
        sourceClassIds: [], // 数据来源分类
        sourceClassify: '', // 数据来源分类
        dataLevel: '01', // 数据分级
        sjzybq1: '', // 资源标签
        sjzybq2: '',
        sjzybq3: '',
        sjzybq4: '',
        sjzybq5: '',
        sjzybq6: '',
      },
      backFilePojo: {
        mianClassfical: '',
        subClassfical: '',
        dataName: '',
        tableName: '',
      },
      labelLevelOptions: [
        {
          prop: 'sjzybq1',
          labelCodeOption: [],
          labelLevel: '1',
          labelLevel: '标签一',
        },
        {
          prop: 'sjzybq2',
          labelCodeOption: [],
          labelLevel: '2',
          labelLevel: '标签二',
        },
        {
          prop: 'sjzybq3',
          labelCodeOption: [],
          labelLevel: '3',
          labelLevel: '标签三',
        },
        {
          prop: 'sjzybq4',
          labelCodeOption: [],
          labelLevel: '4',
          labelLevel: '标签四',
        },
        {
          prop: 'sjzybq5',
          labelCodeOption: [],
          labelLevel: '5',
          labelLevel: '标签五',
        },
        {
          prop: 'sjzybq6',
          labelCodeOption: [],
          labelLevel: '6',
          labelLevel: '标签六',
        },
      ],
      rules: {
        dataSourceName: [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        realTablename: [{ required: true, message: '请输入', trigger: 'blur' }],
        tableId: [{ required: true, message: '请输入', trigger: 'blur' }],
        codeTextTd: [{ required: true, message: '请选择', trigger: 'change' }],
        organizationClassifyId: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        classIds: [{ required: true, message: '请选择', trigger: 'change' }],
        sourceClassIds: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        dataLevel: [{ required: true, message: '请选择', trigger: 'change' }],
        sjzybq1: [{ required: true, message: '请选择', trigger: 'change' }],
        sjzybq2: [{ required: true, message: '请选择', trigger: 'change' }],
      },
      codeTextTdDisabled: false,
      statusList: ['已发布', '未发布', '停用'],
      systemList: [],
      dataLevelOptions: [], // 数据分级数组
      organizationClassifyArray: [],
      sourceClassifyArray: [],
    }
  },
  watch: {
    'dataInfoForm.dataLevel'(val) {
      this.$store.commit('dataStandardDefinition/SET_DATA_LEVEL', val)
    },
    'dataInfoForm.storageTableStatus'(val) {
      this.$store.commit('dataStandardDefinition/SET_STORAGE_STATUS', val)
    },
  },
  mounted() {
    this.initSetPage(true)
  },
  methods: {
    initSetPage(isFirst) {
      // 系统名称下拉
      this.getSysChiNum()
      // 数据分级下拉
      this.getDataLevel()
      // 资源标签下拉
      this.getLabelTypeList()
      // 数据组织分类下拉
      this.getOrganizationClassify()
      // 数据来源分类下拉
      this.getSourceClassify()
      // 获取数据集信息 (才调用)
      // 1.从数据定义进来、探查进来(编辑)
      if (this.$route.query.jumpType == 'edit') {
        if (isFirst) {
          this.dataInfoForm.tableId = this.$route.query.tableId
        }
        this.resourceManageObjectDetail()
      }
      // 2.从探查进来(新建)
      else {
        this.dataInfoForm.sourceClassIds = this.getSecondSourceClassId()
        if (isFirst) {
          this.realTablenameDisabled = false
          ;(this.dataInfoForm.dataSourceName =
            this.$route.query.dataSourceName || ''),
            (this.dataInfoForm.realTablename =
              this.$route.query.realTablename || ''),
            (this.dataInfoForm.codeTextTd = this.$route.query.codeTextTd || ''),
            (this.dataInfoForm.dataLevel = this.$route.query.dataLevel || '01')

          this.dataInfoForm.tableId = this.$route.query.sourceId || ''
          this.originalTableIdChange()
        } else {
          this.resourceManageObjectDetail()
        }
        this.realTableNameChange()
        this.$forceUpdate()
      }
    },
    getSecondSourceClassId() {
      let sourceClassId = this.$route.query.sourceClassIds,
        tempArr = []
      for (let element = 0; element < sourceClassId.length; element++) {
        if (element == 0) {
          let firstSourceClassId = 'GACODE000404' + sourceClassId[element]
          tempArr.push(firstSourceClassId)
        }
        if (element == 1) {
          let secondSourceClassId = tempArr[0] + sourceClassId[element]
          tempArr.push(secondSourceClassId)
        }
      }
      return tempArr
    },

    /**判断表是否已经存在实际表*/
    queryTableIsExist() {
      // tableId(数据集编码)禁用逻辑同步数据集管理
      this.tableIdDisabled = this.dataInfoForm.objectId === '' ? false : true
      if (this.checkIsNull(this.dataInfoForm.realTablename)) {
        this.realTablenameDisabled = false
        return
      }
      let params = {
        tableName: this.dataInfoForm.realTablename,
      }
      return new Promise((resolve, reject) => {
        queryTableIsExist(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              this.realTablenameDisabled = true
            } else {
              this.realTablenameDisabled = false
            }
          })
          .catch((error) => {
            this.realTablenameDisabled = false
            reject(error)
          })
      })
    },
    /** 标准协议编码自动生成(原始数据时) */
    originalTableIdChange() {
      if (this.realTablenameDisabled) {
        return
      }
      let dataSourceClassifyStr = this.dataInfoForm.sourceClassify
      dataSourceClassifyStr = dataSourceClassifyStr
        ? dataSourceClassifyStr
        : this.dataInfoForm.tableId.split('_')[2]
      if (dataSourceClassifyStr !== '') {
        let code = this.dataInfoForm.tableId.split('_')[3]
        let params = {
          dataSourceClassify: dataSourceClassifyStr,
          code: code,
        }
        return new Promise((resolve, reject) => {
          getOrganizationTableId(params)
            .then((response) => {
              if (response.data != null) {
                this.dataInfoForm.tableId = response.data
              }
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      } else {
        this.tableIdDisabled = false
      }
    },
    //物理表名(真实表名、表英文名)
    realTableNameChange() {
      if (this.realTablenameDisabled) {
        return
      }
      let tableName = this.dataInfoForm.realTablename
      //根据数据组织 和数据名来回填真实表名
      let oldTableNameList = tableName.split('_')
      this.dataInfoForm.sourceClassify = this.dataInfoForm.sourceClassify
        ? this.dataInfoForm.sourceClassify
        : this.dataInfoForm.tableId.split('_')[2]
      if (!this.checkIsNull(this.dataInfoForm.organizationClassify)) {
        this.fillBackRealName(
          this.dataInfoForm.organizationClassify,
          this.dataInfoForm.sourceClassify,
          this.dataInfoForm.dataSourceName.replace(
            /_|\(|\)|\（|\）|-|,|，|—/g,
            ''
          )
        ).then((result) => {
          if (result.status == 1) {
            this.backFilePojo.tableName = result.data.toLowerCase()
            if (
              !this.checkIsNull(oldTableNameList) &&
              oldTableNameList[oldTableNameList.length - 1]
                .trim()
                .toLowerCase() !== 'xxx'
            ) {
              if (oldTableNameList.length === 4) {
                this.dataInfoForm.realTablename =
                  this.backFilePojo.tableName +
                  oldTableNameList[oldTableNameList.length - 1].trim()
              } else {
                this.dataInfoForm.realTablename =
                  this.backFilePojo.tableName + '001'
              }
            } else {
              this.dataInfoForm.realTablename =
                this.backFilePojo.tableName + '001'
            }
          } else {
            this.$message.error(result.message)
          }
        })
      } else {
        this.dataInfoForm.realTablename = this.backFilePojo.tableName + '001'
      }
    },
    fillBackRealName(organizationClassifys, sourceClassifys, dataSourceName) {
      if (!this.checkIsNull(organizationClassifys)) {
        let organizationArray = organizationClassifys.split('/')
        let flag = '原始库' === organizationArray[0] ? true : false
        let params = {
          organizationClassifys: organizationClassifys,
          sourceClassifys: sourceClassifys,
          dataSourceName: dataSourceName,
          flag: flag,
        }
        return new Promise((resolve, reject) => {
          getEnFlagByChnType(params)
            .then((response) => {
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == null ||
        value == 'NaN' ||
        value == ''
      ) {
        return true
      }
      return false
    },
    // 获取数据集信息
    resourceManageObjectDetail() {
      this.loading = true
      let params = {
        tableId: this.dataInfoForm.tableId,
      }
      return new Promise((resolve, reject) => {
        resourceManageObjectDetail(params)
          .then((response) => {
            if (response.data) {
              Object.assign(this.dataInfoForm, response.data, {
                codeTextTd:
                  !!response.data.parentCodeTextId && !!response.data.codeTextTd
                    ? [response.data.parentCodeTextId, response.data.codeTextTd]
                    : [],
                classIds: response.data.classIds.split(','),
                sourceClassIds: response.data.sourceClassIds.split(','),
                dataLevel: !!response.data.dataLevel
                  ? response.data.dataLevel
                  : '01', // 数据分级设置默认值
                creator: !!response.data.creator
                  ? response.data.creator
                  : this.getUserName(), // 创建人设置默认值
                createTime: !!response.data.createTime
                  ? response.data.createTime
                  : new Date(), // 创建时间设置默认值
              })
              // 获得数据集后，用于数据集对标的显示控制
              this.$bus.$emit(
                'getResourceManageObjectDetail',
                this.dataInfoForm
              )
              // 存储数据集定义tab中的值
              this.$store.commit(
                'dataStandardDefinition/SET_DATASET_INFO',
                this.dataInfoForm
              )
              this.realTableNameChange()
              this.queryTableIsExist()
            }
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    dataSetChange() {
      this.$store.commit(
        'dataStandardDefinition/SET_DATASET_INFO',
        this.dataInfoForm
      )
      this.realTableNameChange()
    },
    // 获取保存时所需的数据集定义中的数据
    getResourceManageObject() {
      let params = {
        objectId: this.dataInfoForm.objectId, // 标准id
        tableId: this.dataInfoForm.tableId, // 标准协议编码
        sourceId: this.dataInfoForm.sourceId, // 来源协议编码
        classIds:
          this.dataInfoForm.classIds && this.dataInfoForm.classIds.join(','), // 组织分类id
        organizationClassify: this.dataInfoForm.organizationClassify, // 组织分类中文
        sourceClassIds:
          this.dataInfoForm.sourceClassIds &&
          this.dataInfoForm.sourceClassIds.join(','), // 数据来源分类id
        sourceClassify: this.dataInfoForm.sourceClassify, // 数据来源分类中文
        codeTextCh: this.dataInfoForm.codeTextCh, // 系统名称中文
        codeTextTd:
          (this.dataInfoForm.codeTextTd.length > 1 &&
            this.dataInfoForm.codeTextTd[1]) ||
          '', // 源应用系统代码值
        dataLevel: this.dataInfoForm.dataLevel, // 数据分级代码值
        dataSourceName: this.dataInfoForm.dataSourceName, // 数据集中文名
        objectMemo: this.dataInfoForm.objectMemo, // 数据集描述
        realTablename: this.dataInfoForm.realTablename, // 数据集英文名
        storageTableStatus: this.dataInfoForm.storageTableStatus, // 表使用状态
        sjzybq1: this.dataInfoForm.sjzybq1,
        sjzybq2: this.dataInfoForm.sjzybq2,
        sjzybq3: this.dataInfoForm.sjzybq3,
        sjzybq4: this.dataInfoForm.sjzybq4,
        sjzybq5: this.dataInfoForm.sjzybq5,
        sjzybq6: this.dataInfoForm.sjzybq6,
        creator: this.dataInfoForm.creator, // 创建人
        updater: this.getUserName(), // 更新人(当前用户)
      }
      if (this.$route.query.jumpUrl == 'dataDefinition') {
        Object.assign(params, {
          standardType: 99,
        })
      }
      return params
    },
    // 系统名称 change
    handleCodeTextTdChange(val, label, node) {
      this.dataInfoForm.codeTextTd = val
      this.dataInfoForm.codeTextCh = node.bakLabel || ''
    },
    // 数据组织分类 change
    handleOrganizationClassifyChange(val, label, node) {
      this.dataInfoForm.classIds = val
      this.dataInfoForm.organizationClassify = node.bakLabel || ''

      // 数据集英文名生成规则与数据集管理统一
      if (val != null && val.length >= 1) {
        this.realTableNameChange()
      } else {
        this.$message.error('数据组织回填的classid有问题，回填值为' + val)
      }
    },
    // 数据来源分类 change
    handleSourceClassifyIdChange(val, label, node) {
      this.dataInfoForm.sourceClassIds = val

      this.dataInfoForm.sourceClassify = node.bakLabel || ''
      this.originalTableIdChange()
      // 数据集英文名生成规则与数据集管理统一
      if (val != null && val.length >= 1) {
        this.realTableNameChange()
      } else {
        this.$message.error('数据来源回填的classid有问题，回填值为' + val)
      }
    },
    /** 系统名称下拉 */
    getSysChiNum() {
      getSysToSelect()
        .then((response) => {
          this.systemList = response.data
          resolve(response)
        })
        .catch((error) => {})
    },
    /** 数据组织分类下拉 */
    getOrganizationClassify() {
      let params = {
        mainClassifyCh: '数据组织分类',
      }
      getAllClassifyLayui(params)
        .then((response) => {
          let arr = response.data || []
          // 只取原始库->原始汇聚层包含的所有三级选项
          arr = arr.filter(
            (item) =>
              item.value == 'JZCODEGASJZZFL01' ||
              item.value == 'JZCODEGASJZZFL04' ||
              item.value == 'JZCODEJZSJZZFL01' ||
              item.value == 'JZCODEJZSJZZFL04'
          )
          arr.forEach((item) => {
            if (item.value == 'JZCODEGASJZZFL01') {
              item.children = item.children.filter(
                (childrenItem) => childrenItem.value == 'JZCODEGASJZZFL010191'
              )
            }
            if (item.value == 'JZCODEJZSJZZFL01') {
              item.children = item.children.filter(
                (childrenItem) => childrenItem.value == 'JZCODEJZSJZZFL010191'
              )
            }
          })
          arr.forEach((item) => this.handel(item, 'children'))
          this.organizationClassifyArray = arr
        })
        .catch((error) => {})
    },
    /** 数据来源分类下拉 */
    getSourceClassify() {
      let params = {
        mainClassifyCh: '数据来源分类',
      }
      getAllClassifyLayui(params)
        .then((response) => {
          let arr = response.data || []
          arr.forEach((item) => this.handel(item, 'children'))
          this.sourceClassifyArray = arr
        })
        .catch((error) => {})
    },
    handel(item, attr) {
      item[attr] && item[attr].length
        ? item[attr].forEach((row) => this.handel(row, attr))
        : delete item[attr]
    },
    /** 获取标签类型下拉菜单 */
    getLabelTypeList() {
      getLabelTypeList()
        .then((response) => {
          response.data.forEach((element, index) => {
            this.$set(this.labelLevelOptions[index], 'id', element.id)
            // 获取下拉标签
            this.getLabelSelectByClassId(element.id, index)
          })
        })
        .catch(() => {})
    },
    getLabelSelectByClassId(labelLevel, index) {
      let params = {
        classId: '',
        labelLevel: labelLevel,
      }
      getLabelSelectByClassId(params).then((response) => {
        if (response.data) {
          this.$set(
            this.labelLevelOptions[index],
            'labelCodeOption',
            response.data.list || []
          )
        }
      })
    },
    /** 获取安全级别下拉信息 */
    getDataLevel() {
      getSecurityLevel().then((response) => {
        this.dataLevelOptions = response.data
      })
    },

    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },
  },
}
</script>

<style lang="scss" scoped>
.set-tab {
  .el-row {
    padding: 0 20px;
  }
}
</style>
