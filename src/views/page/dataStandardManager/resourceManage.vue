<template>
  <div
    class="resource-table-container"
    v-loading="allLoading"
    v-if="isActivated"
  >
    <div class="wrap data-info-wrap">
      <div
        class="model-title"
        style="margin-bottom: 25px; position: relative; top: 8px"
      >
        数据信息
      </div>
      <div class="model-btn" v-if="isEdit">
        <el-button @click="cancelEdit" plain size="small">取消</el-button>
        <el-button
          @click="saveResourceManageTableHandle"
          type="primary"
          size="small"
          >保存</el-button
        >
      </div>
      <div class="model-btn" v-else>
        <el-button
          @click="editContent"
          size="small"
          plain
          :disabled="editButtonDisabled"
          >编辑</el-button
        >
      </div>
      <div>
        <el-form
          :model="dataInfoForm"
          :rules="dataInfoFormRules"
          ref="dataInfoForm"
          label-width="140px"
          size="small"
          class="data-info-form"
          :disabled="!isEdit"
        >
          <el-row>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="数据中文名：" prop="dataSourceName">
                  <el-input
                    style="width: calc(100% - 28px)"
                    placeholder="请输入数据中文名"
                    v-model="dataInfoForm.dataSourceName"
                    @input.native="realTableNameChange"
                    :disabled="!isEdit"
                  ></el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="数据组织分类：" prop="classIds">
                  <div style="width: calc(100% - 28px)">
                    <CasderTreeSelect
                      placeholder="请选择数据组织分类"
                      :key="cascaderIndex"
                      ref="organizationCascader"
                      :disabled="!isEdit"
                      clearable
                      filterable
                      :title="dataInfoForm.organizationClassify"
                      :data="organizationClassifyArray"
                      :value="dataInfoForm.classIds"
                      @change="handleOrganizationClassifyChange"
                    ></CasderTreeSelect>
                  </div>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="数据来源分类：" prop="sourceClassIds">
                  <div style="width: calc(100% - 28px)">
                    <CasderTreeSelect
                      placeholder="请选择数据来源分类"
                      :key="cascaderIndex"
                      ref="sourceCascader"
                      :disabled="!isEdit"
                      clearable
                      filterable
                      :title="dataInfoForm.sourceClassify"
                      :data="sourceClassifyArray"
                      :value="dataInfoForm.sourceClassIds"
                      @change="handleSourceClassifyIdChange"
                    ></CasderTreeSelect>
                  </div>
                </el-form-item>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="数据分级：" prop="dataLevel">
                  <el-select
                    v-model="dataInfoForm.dataLevel"
                    style="width: calc(100% - 28px)"
                    placeholder="请选择数据分级分类"
                    @change="handleLevelClassifyChange"
                    :disabled="!isEdit"
                  >
                    <el-option
                      v-for="item in dataLevelOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="系统名称：" prop="codeTextTd">
                  <el-cascader
                    :key="cascaderIndex + 2"
                    ref="codeTextTdCascader"
                    v-model="dataInfoForm.codeTextTd"
                    @change="handleCodeTextTdChange"
                    :options="systemList"
                    placeholder="请选择系统名称"
                    style="width: calc(100% - 28px)"
                    filterable
                    clearable
                  ></el-cascader>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="标准协议编码：" prop="tableId">
                  <el-input
                    style="width: calc(100% - 28px)"
                    :placeholder="tableIdPlaceholder"
                    v-model="dataInfoForm.tableId"
                    :disabled="isEdit ? tableIdDisabled : false"
                  ></el-input
                  >&nbsp;
                  <el-popover placement="right" width="200" trigger="hover">
                    <div class="popover-text">
                      原始库：由系统生成，规则为GA_RESOURCE_5位数据来源代码_6位行政区划_5位流水号；非原始库：用户录入，原规则未变动。
                    </div>
                    <el-icon><el-icon-question /></el-icon>
                  </el-popover>
                </el-form-item>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="物理表名：" prop="realTablename">
                  <el-input
                    style="width: calc(100% - 28px)"
                    v-model="dataInfoForm.realTablename"
                    :disabled="isEdit ? realTablenameDisabled : false"
                  ></el-input
                  >&nbsp;
                  <el-popover placement="right" width="200" trigger="click">
                    <div class="popover-text">goToTableNameExposition</div>
                    <el-icon><el-icon-question /></el-icon>
                  </el-popover>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="物理存储类型：" prop="isActiveTable">
                  <el-select
                    v-model="dataInfoForm.isActiveTable"
                    style="width: calc(100% - 28px)"
                    placeholder="请选择物理存储类型"
                    :disabled="!isEdit"
                  >
                    <el-option
                      v-for="item in isActiveTableOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="存储表状态：" prop="storageTableStatus">
                  <el-select
                    v-model="dataInfoForm.storageTableStatus"
                    style="width: calc(100% - 28px)"
                    placeholder="请选择存储表状态"
                    :disabled="!isEdit"
                  >
                    <el-option
                      v-for="item in storageTableStatusOptions"
                      :key="item"
                      :label="item"
                      :value="item"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="定义创建人：" prop="creator">
                  <el-input
                    style="width: calc(100% - 28px)"
                    :disabled="true"
                    v-model="dataInfoForm.creator"
                  ></el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="定义创建时间：" prop="createTime">
                  <el-input
                    style="width: calc(100% - 28px)"
                    :disabled="true"
                    v-model="dataInfoForm.createTime"
                  ></el-input>
                </el-form-item>
              </div>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="最新修改人：" prop="updater">
                  <el-input
                    style="width: calc(100% - 28px)"
                    :disabled="true"
                    v-model="dataInfoForm.updater"
                  ></el-input>
                </el-form-item>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="data-info-list">
                <el-form-item label="最新修改时间：" prop="updateTime">
                  <el-input
                    style="width: calc(100% - 28px)"
                    :disabled="true"
                    v-model="dataInfoForm.updateTime"
                  ></el-input>
                </el-form-item>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <div class="data-info-list">
                <el-form-item
                  label="数据描述："
                  label-width="140px"
                  prop="objectMemo"
                >
                  <el-input
                    :disabled="!isEdit"
                    type="textarea"
                    v-model="dataInfoForm.objectMemo"
                  ></el-input>
                </el-form-item>
              </div>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </div>
    <div class="wrap data-tag-wrap">
      <el-form
        :model="dataInfoForm"
        ref="dataResourceTagForm"
        :rules="dataInfoFormRules"
        size="small"
        label-width="140px"
      >
        <div
          class="model-title"
          style="margin-bottom: 25px; position: relative; top: 8px"
        >
          资源标签信息
        </div>
        <el-row :gutter="20">
          <el-col
            :span="8"
            v-for="(item, index) in labelLevelOptions"
            :key="index"
            style="margin-bottom: 10px"
          >
            <el-form-item :label="`资源标签 ${index + 1}：`" :prop="item.prop">
              <el-select
                style="width: calc(100% - 28px)"
                v-model="dataInfoForm[item.prop]"
                clearable
                placeholder="请选择标签名称"
                :disabled="isEdit ? false : true"
                size="small"
                @change="$forceUpdate()"
              >
                <el-option
                  v-for="(item, index) in item.labelCodeOption"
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

    <div class="wrap data-table-wrap">
      <el-tabs
        v-model="configTabsValue"
        style="width: 100%"
        :before-leave="beforeLeaveHandle"
      >
        <el-tab-pane label="字段定义" name="objectFieldTab">
          <ObjectFieldTab
            :createdInfoTabAndSearchbarIsShow="createdInfoTabAndSearchbarIsShow"
            :isEdit="isEdit"
            @editContent="editContent"
            :editButtonDisabled="editButtonDisabled"
            :oldStorageTableStatus="oldStorageTableStatus"
            :dataInfoForm="dataInfoForm"
            @openIframe="openIframe"
            @giveList="giveList"
            :isGoTo="isGoTo"
            :objectFieldList="objectFieldList"
            :createApprovalId="createApprovalId"
            :GLOBAL="GLOBAL"
            @isChildEdit="isChildEdit"
            ref="ObjectFieldTab"
          />
        </el-tab-pane>
        <el-tab-pane
          label="来源关系"
          name="resourceShipTab"
          v-if="resourceShipTabShow"
        >
          <ResourceShipTab
            @childFun="getResourceTableDataUrlHandle"
            :editButtonDisabled="editButtonDisabled"
            @editContent="editContent"
            @originalTableIdChange="originalTableIdChange"
            @giveResourceShipDataList="giveResourceShipDataList"
            :dataInfoForm="dataInfoForm"
            :isEdit="isEdit"
            :centerId="centerId"
            :sourceRelationShipList="sourceRelationShipList"
            :GLOBAL="GLOBAL"
            @isChildEdit="isChildEdit"
            ref="ResourceShipTab"
          />
        </el-tab-pane>
        <el-tab-pane
          label="已建表信息"
          name="createdInfoTab"
          v-if="createdInfoTabAndSearchbarIsShow"
        >
          <CreatedInfoTab
            :isEdit="isEdit"
            :dataInfoForm="dataInfoForm"
            :editButtonDisabled="editButtonDisabled"
            @openIframe="openIframe"
            ref="CreatedInfoTab"
          />
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog
      title="协议编码生成规则"
      :visible.sync="viewDialogVisible"
      :close-on-click-modal="false"
      width="50%"
    >
      <div class="kv-main">
        协议编码的生成规则,由五部分组成:
        <p>1.前两个部分是GA_SOURCE,是固定的</p>
        <p>
          2.第三部分是根据数据源来源二级分类和三级分类，对应的代码数字值组成(例如:公安执法数据/法制与执勤
          对应的数字代码为:01018)
        </p>
        <p>3.第四部分是当地的六位行政区划号码</p>
        <p>
          4.第五部分是五位唯一性数字，根据数据源来源的不同，进行自增，从00001到99999,该值会自动修改,不需要自己编写相关值
        </p>
      </div>
    </el-dialog>
    <div class="my-dialog">
      <el-dialog
        title="审批申请"
        :visible.sync="importApprovalInfoDialogVisible"
        :close-on-click-modal="false"
        width="64%"
      >
        <iframe
          style="
            height: 360px;
            width: 100%;
            border: none;
            margin: 0;
            vertical-align: top;
          "
          :src="approvalInfoHtml"
          frameborder="0"
          allowtransparency="true"
        ></iframe>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import isEqual from 'lodash/isEqual'
import { parseTime } from '@/utils/index'
import ObjectFieldTab from './components/ObjectFieldTab'
import ResourceShipTab from './components/ResourceShipTab'
import CreatedInfoTab from './components/CreatedInfoTab'
import {
  resourceManageObjectDetail,
  getSysToSelect,
  getAllClassifyLayui,
  getSourceRelationData,
  getDataResourceInformation,
  queryTableIsExist,
  getResourceTableDataUrl,
  getResourceManageByApprovalId,
  getEnFlagByChnType,
  getOrganizationTableId,
  checTableNamekIsExit,
  saveResourceManageTable,
  getNewSourceIdById,
  getAllStandardFieldJson,
  getSecurityLevel,
  getDefaultXZQH,
} from '@/api/dataStandardManager/resourceManage'
import { searchValtextInfo } from '@/api/dataElementManage'
import {
  getClassidTypeList,
  getLabelTypeList,
  getLabelSelectByClassId,
} from '@/api/resourceTagManage'

import CasderTreeSelect from '@/components/CasderTreeSelect/index.vue'
export default {
  components: {
    ObjectFieldTab,
    ResourceShipTab,
    CreatedInfoTab,
    CasderTreeSelect,
    ElIconQuestion,
  },
  name: 'resourceManage',
  // 如果是从历史版本信息跳转过来则禁止操作页面
  beforeRouteEnter(to, from, next) {
    if (to.query && to.query.from === 'historyVersionInfo') {
      next((vm) => {
        // 禁用所有按钮
        vm.editButtonDisabled = true
        // 隐藏来源关系tab
        vm.resourceShipTabShow = false
        // 隐藏已建表信息tab及搜索栏
        vm.createdInfoTabAndSearchbarIsShow = false
        vm.isHistoryVersionInfoJump = true
      })
    } else {
      next(true)
    }
  },
  data() {
    return {
      isActivated: true, // 用于重绘dom
      //系统名称列表
      systemList: [],
      oldStorageTableStatus: '',
      allLoading: false,
      orginResourceTags: [],
      // labelLevelOptions: [],
      elementTags: [], //数据要素标签
      elementTagsOptions: [],
      elementTagDialogVisible: false,
      columns: [
        {
          show: true,
          prop: 'text',
          label: '要素名称',
        },
        {
          show: true,
          prop: 'value',
          label: '要素标识符',
        },
      ],
      loading: false,
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      classIdOptions: [],
      resourceTagDialogVisible: false,
      resourceTags: [],
      editButtonDisabled: false,
      SJHQFS_CHOptions: [
        {
          label: '侦控',
          value: '01',
        },
        {
          label: '管控',
          value: '02',
        },
        {
          label: '管理',
          value: '03',
        },
        {
          label: '公开',
          value: '04',
        },
      ],
      SJZYWZ_CHOptions: [
        {
          label: '部',
          value: '1',
        },
        {
          label: '省',
          value: '2',
        },
        {
          label: '市',
          value: '3',
        },
        {
          label: '网站',
          value: '4',
        },
      ],
      editPage: false,
      resourceShipTabShow: true, // 来源关系tab是否展示
      createdInfoTabAndSearchbarIsShow: true, // 已建表信息tab是否展示
      importApprovalInfoDialogVisible: false,
      approvalInfoHtml: '',
      tableIdDisabled: false,
      sourceIdSpanFlag: false,
      tableIdPlaceholder: '',
      viewDialogVisible: false,
      isEdit: false,
      ownerFactoryDisabled: false,
      codeTextTdDisabled: false,
      dataLevelOptions: [], //数据分级数组
      dataInfoForm: {
        dataLevelCh: '', //数据分级中文名称
        dataLevel: '', //数据分级
        dataSourceName: '', // 数据中文名
        ownerFactory: '', //源提供厂商
        codeTextTd: '', // 系统名称id
        codeTextCh: '', // 系统名称
        tableId: '', // 标准协议编码(资源标识)
        realTablename: '', // 物理表名
        isActiveTable: '', // 物理存储类型
        storageTableStatus: '', // 存储表状态
        creator: '', // 创建人
        createTime: '', // 创建时间
        updater: '', // 修改人
        updateTime: '', // 修改时间
        objectMemo: '', // 数据描述
        sourceClassify: '', // 数据来源分类
        organizationClassify: '', // 数据组织分类
        organizationClassifyId: [], // 数据组织分类ids
        classIds: [], // 数据组织分类ids
        organizationClassifyLabel: [], // 数据组织分类选中的label
        sourceClassifyLabel: [], // 数据来源分类选中的label
        sourceClassIds: [], // 数据来源分类ids
        sourceId: '', // 表ID的数据信息
        objectId: '', //
        sjzybq1: '', // 资源标签
        sjzybq2: '',
        sjzybq3: '',
        sjzybq4: '',
        sjzybq5: '',
        sjzybq6: '',
      },
      formInitData: null,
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
      sourceRelationObj: {
        SOURCEID: '',
      },
      organizationClassifyArray: [],
      sourceClassifyArray: [],
      sourceFirmOptions: [],
      objectNameOptions: [],
      isActiveTableOptions: [
        { label: '实时表', value: '1' },
        { label: '批量表', value: '0' },
      ],
      storageTableStatusOptions: ['已发布', '未发布', '停用'],
      dataInfoFormRules: {
        dataLevel: [
          { required: true, message: '请选择数据分级', trigger: 'change' },
        ],
        dataSourceName: [
          {
            required: true,
            message: '请输入数据中文名',
            trigger: ['change', 'blur'],
          },
        ],
        classIds: [
          {
            type: 'array',
            required: true,
            message: '请选择数据组织分类',
            trigger: 'change',
          },
        ],
        sourceClassIds: [
          {
            type: 'array',
            required: true,
            message: '请选择数据来源分类',
            trigger: 'change',
          },
        ],
        tableId: [{ required: true, message: '标准协议编码不能为空' }],
        realTablename: [
          { required: true, message: '物理表名不能为空', trigger: 'change' },
        ],
        sjzybq1: [
          { required: true, message: '请选择资源标签', trigger: 'change' },
        ],
        sjzybq2: [
          { required: true, message: '请选择资源标签', trigger: 'change' },
        ],
      },
      configTabsValue: 'objectFieldTab',
      GLOBAL: {
        dwParams: {
          standardId: '',
          sourceProtocol: '',
          tableName: '',
          sourceFirm: '',
          sourceSystem: '',
          belongSystemCode: '',
          centerId: '',
        },
        tableID: 'JZ_RESOURCE_MEE',
        tableStructJsonStr: '', //列信息
        dwTableInfo: {},
        isFlow: true, //是否是流程
        turnIndex: '', //审批流程被驳回重新编辑后跳转在办列表
      },
      realTablenameDisabled: false,
      createApprovalId: '',
      isGoTo: false,
      objectFieldList: [], //字段定义列表
      sourceRelationShipList: [], //来源关系列表
      centerId: '',
      backFilePojo: {
        mianClassfical: '',
        subClassfical: '',
        dataName: '',
        tableName: '',
      },
      pageUrl: '',
      forCancelOrganizationClassify: '',
      forCancelSourceClassify: '',
      deepUpdater: '',
      orginSourceRelationShipList: '',
      orginObjectFieldList: '',
      // 是否从版本管理跳转过来
      isHistoryVersionInfoJump: false,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      cascaderIndex: 0,
      // 默认行政区划
      defaultXZQH: '',
    }
  },
  methods: {
    beforeLeaveHandle(active, oldActive) {
      if (active == 'objectFieldTab') {
        // 进入数据项定义tab页时，根据最新的数据集定义的数据分级、刷新数据项定义的安全级别禁用选项
        this.$nextTick(() => {
          this.$refs.ObjectFieldTab.securityLevelListDisabled(
            this.dataInfoForm.dataLevel
          )
        })
      }
    },
    // 系统名称 change
    handleCodeTextTdChange() {
      let strCh = this.$refs.codeTextTdCascader
        .getCheckedNodes()[0]
        .pathLabels.join('/')
      this.dataInfoForm.codeTextCh = strCh || ''
    },
    /** 系统名称下拉 */
    getSysChi() {
      return new Promise((resolve, reject) => {
        getSysToSelect()
          .then((response) => {
            resolve(response)
            this.systemList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取厂商信息 */
    searchValtextInfo() {
      return new Promise((resolve, reject) => {
        searchValtextInfo()
          .then((response) => {
            resolve(response)
            this.sourceFirmOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取安全级别下拉信息 */
    getDataLevel() {
      getSecurityLevel().then((response) => {
        this.dataLevelOptions = response.data
      })
    },

    /** 调用字段定义子组件的获取数据安全分级方法 */
    handleLevelClassifyChange(val) {
      this.$refs.ObjectFieldTab.getFieldSecurityLevelList(val)
    },

    classIdChanged(classId, labelLevel) {
      this.$forceUpdate()
    },

    /** 获取标签类型下拉菜单 */
    getLabelTypeList() {
      getLabelTypeList().then((response) => {
        if (response.data) {
          response.data.forEach((element, index) => {
            this.$set(this.labelLevelOptions[index], 'id', element.id)
            // 获取下拉标签
            this.getLabelSelectByClassId(element.id, index)
          })
        }
      })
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
        } else {
          this.$message.error(response.message)
        }
      })
    },
    /** 表格排序 */
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.getElementManageData()
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 标签类型
      if (row != null && row === 'isElementType') {
        this.elementTypeFilter = filters.isElementType
      }
      this.getElementManageData()
    },

    /** 获取常用组织分类下拉菜单 */
    getClassidTypeList() {
      getClassidTypeList().then((response) => {
        this.classIdOptions = response.data
      })
    },
    closeDialogVisible() {
      this.resourceTagDialogVisible = false
      this.getLabelTypeList()
    },
    resourceTagSetting() {
      this.labelLevelOptions.forEach((element) => {
        this.resourceTags.forEach((ele) => {
          if (element.id == ele.labelLevel) {
            element.labelTag = ele
          }
        })
      })
      this.labelLevelOptions.forEach((element) => {
        this.getLabelSelectByClassId(
          element.labelTag.classId,
          element.labelTag.labelLevel
        )
      })
    },
    handleClose(tag) {
      this.$confirm('确定要删除此条资源标签吗？', '删除', {
        confirmButtonText: '确 定',
        cancelButtonText: '取 消',
        type: 'error',
      })
        .then(() => {
          this.resourceTags.splice(this.resourceTags.indexOf(tag), 1)
        })
        .catch((action) => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    goToTableNameExposition() {
      this.$router.push({
        name: 'tableNameExposition',
      })
    },
    giveList(data) {
      this.objectFieldList = data
    },
    giveResourceShipDataList(data) {
      console.log('调用giveResourceShipDataList==' + data)
      this.sourceRelationShipList = data
    },

    /**
     * 获取 数据来源分类中最新的那条主要根据sourceId 来获取6位行政区划
     *
     * GA_RESOURCE_5位数据来源代码_6位行政区划_5位流水号。
     */
    getNewTableRelationCode() {
      if (!this.checkIsNull(this.$route.query.moduleName)) {
        console.log(
          'sourceRelationObj.SOURCEID===>' + this.sourceRelationObj.SOURCEID
        )
        let sourceId = this.sourceRelationObj.SOURCEID

        if (sourceId.split('_').length === 5) {
          return sourceId.split('_')[3]
        } else {
          return null
        }
      }
      console.log('sourceRelationShipList----->', this.sourceRelationShipList)
      if (
        this.sourceRelationShipList !== null &&
        this.sourceRelationShipList.length > 0
      ) {
        let relationList = []
        for (var i = 0; i < this.sourceRelationShipList.length; i++) {
          if (this.sourceRelationShipList[i].addType === 'database') {
            relationList.push(this.sourceRelationShipList[i])
          }
        }
        relationList.sort(function (a, b) {
          return b.insertDate - a.insertDate
        })
        if (relationList.length === 0) {
          this.$message.error(
            '数据组织分类选择的是【原始库】，来源关系的的获取方式请选择【数据仓库】'
          )
          return
          // throw new DOMException("数据组织分类选择的是【原始库】，来源关系的的获取方式请选择【数据仓库】");
        }
        let sourceId = relationList[0].sourceProtocol
        if (sourceId.split('_').length === 5) {
          return sourceId.split('_')[3]
        } else {
          return null
        }
      } else {
        console.log(this.defaultXZQH)
        return this.defaultXZQH
      }
    },

    // 获取默认行政区划代码
    getDefaultXZQH() {
      return new Promise((resolve, reject) => {
        getDefaultXZQH()
          .then((response) => {
            resolve(response)
            if (response.data != null) {
              this.defaultXZQH = response.data
            } else {
              this.$message.error(response.message)
              this.defaultXZQH = null
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    editRequiredAttributes(labelData) {
      console.log('labelData====' + labelData)
      if (labelData.length > 1 && labelData[1].indexOf('原始数据') !== -1) {
        this.sourceIdSpanFlag = true
        this.tableIdPlaceholder = '保存后自动生成'
      } else {
        this.sourceIdSpanFlag = false
        this.tableIdPlaceholder = ''
      }
    },

    checkRealTableNameisOldOrNew(realTableName) {
      let mainClassArray = [
        'ysk',
        'zyk',
        'ztk',
        'zsk',
        'ywk',
        'yssy',
        'ywys',
        'other',
      ]
      let realNameArray = realTableName.split('_')
      console.log('realNameArray=======' + realNameArray)
      if (this.realTablenameDisabled == true) {
        return true
      }
      if (
        mainClassArray.indexOf(
          realNameArray[0] ? realNameArray[0].toLowerCase() : realNameArray[0]
        ) != -1
      ) {
        return false
      } else {
        return true
      }
    },

    /** 标准协议编码自动生成(原始数据时) */
    originalTableIdChange() {
      console.log('协议编码自动生成')
      let objectId = this.dataInfoForm.objectId
      if (!this.checkIsNull(objectId)) {
        return
      }
      let dataSourceClassifyStr = this.dataInfoForm.sourceClassify
      if (dataSourceClassifyStr !== '') {
        let code = this.getNewTableRelationCode()
        let params = {
          dataSourceClassify: this.dataInfoForm.sourceClassify,
          code: code,
        }
        return new Promise((resolve, reject) => {
          getOrganizationTableId(params)
            .then((response) => {
              resolve(response)
              this.dataInfoForm.tableId = response.data
            })
            .catch((error) => {
              reject(error)
            })
        })
      } else {
        this.tableIdDisabled = false
      }
    },
    realTableFocus() {
      this.$refs.dataInfoForm.validateField('realTablename')
      let returnFlag = this.checkRealTableNameisOldOrNew(
        this.dataInfoForm.realTablename
      )
      if (this.dataInfoForm.objectId == '' || returnFlag) {
        let oldTableNameList = this.dataInfoForm.realTablename.split('_')
        if (
          this.checkIsNull(this.dataInfoForm.organizationClassify) &&
          this.checkIsNull(
            this.dataInfoForm.sourceClassify
              .trim()
              .replace(/_|\(|\)|\（|\）|-|,|，|—/g, '')
          )
        ) {
          if (this.checkIsNull(this.dataInfoForm.organizationClassify)) {
            this.$message.error('请先选择数据组织分类的相关信息')
            this.$nextTick(() => {
              this.dataInfoForm.realTablename = ''
            })
            return
          }
          if (
            this.checkIsNull(
              this.dataInfoForm.sourceClassify
                .trim()
                .replace(/_|\(|\)|\（|\）|-|,|，|—/g, '')
            )
          ) {
            this.$message.error('请先填写数据名的相关信息')
            this.$nextTick(() => {
              this.dataInfoForm.realTablename = ''
            })
            return
          }
        }

        if (!this.checkIsNull(this.dataInfoForm.organizationClassifyLabel)) {
          this.fillBackRealName(
            this.dataInfoForm.organizationClassify,
            this.dataInfoForm.sourceClassify,
            this.dataInfoForm.dataSourceName.replace(
              /_|\(|\)|\（|\）|-|,|，|—/g,
              ''
            )
          ).then((result) => {
            this.backFilePojo.tableName = result.data
              ? result.data.toLowerCase()
              : result.data

            if (
              !this.checkIsNull(oldTableNameList) &&
              oldTableNameList[oldTableNameList.length - 1].trim() &&
              oldTableNameList[oldTableNameList.length - 1]
                .trim()
                .toLowerCase() !== 'xxx'
            ) {
              if (
                this.dataInfoForm.organizationClassify.split('/') ===
                '业务要素索引库分类'
              ) {
                if (oldTableNameList.length === 3) {
                  this.dataInfoForm.realTablename =
                    this.backFilePojo.tableName +
                    oldTableNameList[oldTableNameList.length - 1].trim()
                } else {
                  this.dataInfoForm.realTablename =
                    this.backFilePojo.tableName + '001'
                }
              } else {
                if (oldTableNameList.length === 4) {
                  this.dataInfoForm.realTablename =
                    this.backFilePojo.tableName +
                    oldTableNameList[oldTableNameList.length - 1].trim()
                } else {
                  this.dataInfoForm.realTablename =
                    this.backFilePojo.tableName + '001'
                }
              }
            } else {
              this.dataInfoForm.realTablename =
                this.backFilePojo.tableName + '001'
            }
          })
        } else {
          this.dataInfoForm.realTablename = this.backFilePojo.tableName + '001'
        }
      }
    },
    //物理表名(真实表名、表英文名)
    realTableNameChange() {
      if (this.realTablenameDisabled == true) {
        return
      }
      let tableName = this.dataInfoForm.realTablename
      let returnFlag = false
      returnFlag = this.checkRealTableNameisOldOrNew(tableName)
      if (this.dataInfoForm.objectId == '' || !returnFlag) {
        //根据数据组织 和数据名来回填真实表名
        let oldTableNameList = tableName.split('_')
        if (!this.checkIsNull(this.dataInfoForm.organizationClassifyLabel)) {
          this.fillBackRealName(
            this.dataInfoForm.organizationClassify,
            this.dataInfoForm.sourceClassify,
            this.dataInfoForm.dataSourceName.replace(
              /_|\(|\)|\（|\）|-|,|，|—/g,
              ''
            )
          ).then((result) => {
            if (result.status == 1) {
              this.backFilePojo.tableName = result.data
                ? result.data.toLowerCase()
                : result.data
              console.log(
                'backFilePojo.tablename====' + this.backFilePojo.tableName
              )
              if (
                !this.checkIsNull(oldTableNameList) &&
                oldTableNameList[oldTableNameList.length - 1].trim() &&
                oldTableNameList[oldTableNameList.length - 1]
                  .trim()
                  .toLowerCase() !== 'xxx'
              ) {
                if (
                  this.dataInfoForm.organizationClassify.split('/') ===
                  '业务要素索引库分类'
                ) {
                  if (oldTableNameList.length === 3) {
                    this.dataInfoForm.realTablename =
                      this.backFilePojo.tableName +
                      oldTableNameList[oldTableNameList.length - 1].trim()
                  } else {
                    this.dataInfoForm.realTablename =
                      this.backFilePojo.tableName + '001'
                  }
                } else {
                  if (oldTableNameList.length === 4) {
                    this.dataInfoForm.realTablename =
                      this.backFilePojo.tableName +
                      oldTableNameList[oldTableNameList.length - 1].trim()
                  } else {
                    this.dataInfoForm.realTablename =
                      this.backFilePojo.tableName + '001'
                  }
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
      }
    },
    handleSourceClassifyIdChange(val, label, node) {
      this.dataInfoForm.sourceClassIds = val

      let valData = val
      this.forCancelSourceClassify = this.$deepcopy(
        this.dataInfoForm.sourceClassify
      )

      let labelData = node ? node.bakLabel : ''

      this.dataInfoForm.sourceClassifyLabel = node.bakLabel || ''

      this.dataInfoForm.sourceClassify = node.bakLabel || ''
      if (valData != null && valData.length >= 1) {
        this.getNewSourceId()
        this.realTableNameChange()
        this.originalTableIdChange()
      } else {
        this.$message.error('数据来源回填的classid有问题，回填值为' + valData)
      }
    },
    //获取新的标准协议编码
    async getNewSourceId() {
      let moduleName = this.$route.query.moduleName
      let sourceIdInput = this.sourceRelationObj.SOURCEID
      console.log('moduleName===' + moduleName)
      console.log('sourceIdInput====' + sourceIdInput)
      if (this.checkIsNull(moduleName) || sourceIdInput === undefined) {
        return
      }
      let params = {
        sourceId: this.sourceRelationObj.SOURCEID,
        dataSourceClassify: this.dataInfoForm.sourceClassify,
        code: this.$route.query.localAdministrativeCode,
      }
      console.log('getNewSourceId=====' + params)
      return await new Promise((resolve, reject) => {
        getNewSourceIdById(params)
          .then((response) => {
            resolve(response)
            if (response === null) {
              this.$message.error(
                '获取数据来源信息页面中最新的来源协议编码报错'
              )
            } else {
              this.sourceRelationObj.SOURCEID = response
              // this.$message.info("最新的来源协议编码为:"+response)
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    handleOrganizationClassifyChange(val, label, node) {
      this.dataInfoForm.classIds = val

      let valData = val
      this.forCancelOrganizationClassify = this.$deepcopy(
        this.dataInfoForm.organizationClassify
      )
      let labelData = node ? node.label : ''
      this.dataInfoForm.organizationClassifyLabel = node.bakLabel || ''

      this.dataInfoForm.organizationClassify = node.bakLabel || ''
      if (valData != null && valData.length >= 1) {
        this.editRequiredAttributes(labelData)
        this.realTableNameChange()
        this.originalTableIdChange()
      } else {
        this.$message.error('数据组织回填的classid有问题，回填值为' + valData)
      }
    },
    fillBackRealName(organizationClassifys, sourceClassifys, dataSourceName) {
      if (!this.checkIsNull(organizationClassifys)) {
        let flag = false
        let organizationArray = organizationClassifys
          ? organizationClassifys.split('/')
          : []
        if ('原始库' === organizationArray[0]) {
          flag = true
        }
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

    checkNullAndFalse(value) {
      return !this.checkIsNull(value) || value == 'false'
    },
    /**  来源系统 */
    getSysChiNum() {
      return new Promise((resolve, reject) => {
        getSysToSelect()
          .then((response) => {
            resolve(response)
            this.objectNameOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 级联下拉菜单 */
    getAllClassifyLayui(mainClassifyCh) {
      let params = {
        mainClassifyCh: mainClassifyCh,
      }
      return new Promise((resolve, reject) => {
        getAllClassifyLayui(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    checkAndGetParams() {
      //获取url中的参数
      this.GLOBAL.dwParams.sourceProtocol = this.$route.query.sourceProtocol //来源协议
      this.GLOBAL.dwParams.tableName = decodeURIComponent(
        this.$route.query.tableName
      ) //数据名称
      this.GLOBAL.dwParams.sourceFirm = decodeURIComponent(
        this.$route.query.sourceFirm
      ) //来源单位
      this.GLOBAL.dwParams.sourceSystem = decodeURIComponent(
        this.$route.query.sourceSystem
      ) //来源系统
      this.GLOBAL.dwParams.standardId = this.$route.query.standardId //tableID
      this.GLOBAL.dwParams.belongSystemCode = decodeURIComponent(
        this.$route.query.belongSystemCode
      ) //来源系统中文名
      this.GLOBAL.dwParams.centerId = decodeURIComponent(
        this.$route.query.centerID
      ) //数据中心名
      let tableStructJsonStr = this.$route.query.tableStructJsonStr //表结构

      if (
        (this.checkNullAndFalse(tableStructJsonStr) &&
          this.checkNullAndFalse(this.GLOBAL.dwParams.sourceProtocol) &&
          this.checkNullAndFalse(this.GLOBAL.dwParams.tableName) &&
          this.checkNullAndFalse(this.GLOBAL.dwParams.sourceFirm) &&
          this.checkNullAndFalse(this.GLOBAL.dwParams.sourceSystem)) ||
        this.checkNullAndFalse(this.GLOBAL.dwParams.standardId)
      ) {
        //回填以上信息
      } else {
        //不是流程
        this.GLOBAL.isFlow = false
        return
      }
      this.GLOBAL.dwTableInfo = decodeURIComponent(tableStructJsonStr)
      console.log('sourceProtocol:' + this.GLOBAL.dwParams.sourceProtocol)
      console.log('tableName:' + this.GLOBAL.dwParams.tableName)
      console.log('sourceFirm:' + this.GLOBAL.dwParams.sourceFirm)
      console.log('sourceSystem:' + this.GLOBAL.dwParams.sourceSystem)
      console.log('tableStructJsonStr:' + this.GLOBAL.dwTableInfo)
    },
    handel(item, attr) {
      item[attr] && item[attr].length
        ? item[attr].forEach((row) => this.handel(row, attr))
        : delete item[attr]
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
    editPageHandle() {
      this.editPage = true
      this.sourceRelationObj.SOURCEID =
        'GA_SOURCE_XXXX_' + this.$route.query.localAdministrativeCode + '_80001'
    },

    jumpPage() {
      this.getSysChiNum()

      this.getAllClassifyLayui('数据组织分类').then((result) => {
        if (result.status == 1) {
          let arr = result.data || []
          arr.forEach((item) => this.handel(item, 'children'))
          this.organizationClassifyArray = arr
        }
      })

      this.getAllClassifyLayui('数据来源分类').then((result) => {
        if (result.status == 1) {
          let arr = result.data || []
          arr.forEach((item) => this.handel(item, 'children'))
          this.sourceClassifyArray = arr
        }
      })

      let moduleName = this.$route.query.moduleName
      if (!this.checkIsNull(moduleName)) {
        // 本地行政编码的6位号代码
        let local_administrative_code =
          this.$route.query.localAdministrativeCode
        if (
          this.checkIsNull(local_administrative_code) ||
          !this.checkIsNumber(local_administrative_code) ||
          local_administrative_code.length !== 6
        ) {
          this.$message.error(
            '参数[localAdministrativeCode]必须都是数字且数字长度为6'
          )
          return
        }
        // 编辑按钮的点击事件
        this.editContent()

        this.editPageHandle()
        // 隐藏 来源关系 这个tab页面
        this.resourceShipTabShow = false
        return
      }

      let userName = this.getUserName()
      if (this.checkIsNull(this.dataInfoForm.objectId)) {
        this.dataInfoForm.creator = userName
      }
      if (this.checkIsNull(this.dataInfoForm.createTime)) {
        this.dataInfoForm.createTime = parseTime(
          new Date(),
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      }
      this.dataInfoForm.updater = userName

      this.dataInfoForm.updateTime = parseTime(
        new Date(),
        '{y}-{m}-{d} {h}:{i}:{s}'
      )

      let executeMethod = this.$route.query.executeMethod
      if (this.checkIsNull(executeMethod)) {
        return
      }
      if (executeMethod && executeMethod.toLowerCase() === 'edit') {
        this.editContent()
        // 从数据仓库跳转过来
      } else if (
        executeMethod &&
        executeMethod.toLowerCase() === 'dataresource'
      ) {
        let dataId = this.$route.query.dataId //数据仓库传过来的id数据
        let tableId = this.$route.query.tableId //数据仓库传过来的id数据
        let centerIdPage = this.$route.query.centerID // 数据仓库的id
        let jumpType = this.$route.query.jumpType // 数据仓库过来的类型 新建标准：add   查看已建标准:query
        // 添加输出项目的相关信息
        let dataStandardTableId = this.$route.query.dataStandardTableId
        if (this.checkIsNull(dataId)) {
          this.$message.error('参数dataId不能为空')
          return
        }
        if (this.checkIsNull(tableId)) {
          this.$message.error('参数tableName不能为空')
          return
        }
        if (this.checkIsNull(jumpType)) {
          this.$message.error('参数jumpType不能为空')
          return
        }
        if (this.checkIsNull(centerIdPage)) {
          this.$message.error('参数centerId不能为空')
          return
        }
        if (jumpType && jumpType.toLowerCase() === 'query') {
          this.getAllListData(dataStandardTableId)
          return
        }
        this.isEdit = true
        this.isGoTo = true
        this.getDataResourceInformation(dataId, tableId, centerIdPage)
        this.centerId = centerIdPage
        this.queryTableIsExist(this.dataInfoForm.realTablename)

        let project = tableId.split('.')[0]
        let tableName = tableId.split('.')[1]
        this.getResourceTableDataUrlHandle(dataId, project, tableName)
      } else if (
        executeMethod &&
        executeMethod.toLowerCase() === 'approvalinfo'
      ) {
        // 审批跳转过来的
        let dataId = this.$route.query.dataId //审批流程中的id数据
        let moduleId = this.$route.query.moduleId // createTable:表示在数据仓库中建表  standardTable：标准表
        if (this.checkIsNull(dataId)) {
          this.$message.error('参数dataId不能为空')
          return
        }
        if (this.checkIsNull(moduleId)) {
          this.$message.error('参数moduleId不能为空')
          return
        }
        this.GLOBAL.turnIndex = this.$route.query.turnIndex
        this.getResourceManageByApprovalId(dataId, moduleId)
        /** 所有的按钮都不能点 */
        this.editButtonDisabled = true
      } else if (executeMethod && executeMethod.toLowerCase() === 'query') {
        let tableID = this.$route.query.tableId
        this.getAllListData(tableID)
      }
    },
    /** 审批跳转过来 */
    getResourceManageByApprovalId(approvalId, moduleId) {
      let params = {
        approvalId: approvalId,
      }
      return new Promise((resolve, reject) => {
        getResourceManageByApprovalId(params)
          .then((response) => {
            resolve(response)
            let tableData = response.data
            if (moduleId && moduleId.toLowerCase() === 'standardtable') {
              // 审批流程id
              this.createApprovalId = tableData.approvalId
              // 字段定义列表
              this.objectFieldList = tableData.objectFieldList
              // 来源关系列表
              this.sourceRelationShipList = tableData.sourceRelationShipList
              // 回填数据
              let objectPojoTable = tableData.objectPojoTable

              this.dataInfoForm = { ...objectPojoTable }

              this.dataInfoForm.classIds = objectPojoTable.classIds
                ? objectPojoTable.classIds.split(',')
                : []

              //  数据来源分类的id
              this.dataInfoForm.sourceClassIds = objectPojoTable.sourceClassIds
                ? objectPojoTable.sourceClassIds.split(',')
                : []

              if (tableData.publicDataInfo) {
                this.sourceRelationObj = tableData.publicDataInfo
                this.resourceTags =
                  tableData.publicDataInfo && tableData.publicDataInfo.labels
              } else {
                this.resourceTags = []
              }
            } else if (moduleId && moduleId.toLowerCase() === 'createtable') {
              // 审批流程id
              this.createApprovalId = tableData.approvalId
              this.getAllListData(this.dataInfoForm.tableId)
              this.isGoTo = true
            } else {
              this.$message.error('moduleId值为：' + moduleId + '值填写错误')
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**  */
    queryTableIsExist(tableName) {
      if (this.checkIsNull(tableName)) {
        this.realTablenameDisabled = false
        return
      }
      let params = {
        tableName: tableName,
      }
      return new Promise((resolve, reject) => {
        queryTableIsExist(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              this.$message.info(
                '表名' + tableName + '已经在数据平台中建表，表名禁止修改'
              )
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
    /** 数据仓库新建跳转过来 */
    getDataResourceInformation(dataId, tableId, centerIdPage) {
      let project = tableId.split('.')[0]
      let tableName = tableId.split('.')[1]
      console.log('project======' + project)
      this.initFormList()
      let params = {
        dataId: dataId,
        project: project,
        tableName: tableName,
      }
      let dataObject = {}
      return new Promise((resolve, reject) => {
        getDataResourceInformation(params)
          .then((response) => {
            resolve(response)
            dataObject = response.data
            if (dataObject !== null) {
              //回填数据
              this.dataInfoForm.tableId = dataObject.sourceId
              this.dataInfoForm.dataSourceName = dataObject.tableNameCh
              // this.dataInfoForm.ownerFactory = "全部";
              this.dataInfoForm.codeTextTd = dataObject.sourceProtocolCode
              this.dataInfoForm.codeTextCh = dataObject.sourceProtocolCh
              this.dataInfoForm.objectMemo = ''
              this.dataInfoForm.objectId = dataObject.objectId
              this.dataInfoForm.dataLevel = dataObject.dataLevel
              console.log('realTbaleName====' + dataObject.tableNameObject)
              this.dataInfoForm.realTablename = dataObject.tableNameObject
              if (!this.checkIsNull(dataObject.dataOrganizationStr)) {
                this.dataInfoForm.organizationClassify =
                  dataObject.dataOrganizationStr
              }
              if (!this.checkIsNull(dataObject.dataResourceOrigin)) {
                this.dataInfoForm.sourceClassify = dataObject.dataResourceOrigin
              }
              this.dataInfoForm.organizationClassifyLabel =
                dataObject.dataOrganizationStr.split('/')
              this.dataInfoForm.sourceClassifyLabel =
                dataObject.dataResourceOrigin.split('/')
              this.dataInfoForm.classIds =
                dataObject.dataOrganizationIds.split('/')
              //  数据来源分类的id
              this.dataInfoForm.sourceClassIds =
                dataObject.dataResourceOriginIds.split('/')
              this.$refs.ObjectFieldTab.resourceManageObjectField(
                this.dataInfoForm.tableId
              )
              // 来源关系中增加一条
              let dataCenterId = centerIdPage + '@@' + dataId
              this.$refs.ResourceShipTab.fromParentsAdd(
                dataObject,
                dataCenterId
              )
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    async getAllListData(tableId) {
      if (this.checkIsNull(tableId)) {
        this.$message.error('参数tableId为空，请加上该值')
        return
      }
      this.getSysChiNum()
      await this.creatObjectDetail(tableId)
      this.$refs.ObjectFieldTab.resourceManageObjectField(tableId)
      this.$refs.ResourceShipTab.sourceRelationShipDataGet(tableId)
      this.$refs.CreatedInfoTab.getAllStandardTableCreatedList(tableId)
      // this.sourceRelationShipDataGet(tableId);
    },
    // 回填
    async backFill() {
      let tableID = this.$route.query.standardId
      if (this.checkIsNull(tableID)) return
      if (tableID == 'false') return
      this.isEdit = false

      await this.creatObjectDetail(tableID)
      this.$refs.ObjectFieldTab.resourceManageObjectField(tableID)
      this.$refs.ResourceShipTab.sourceRelationShipDataGet(tableID)
      let taskInfo = {}
      taskInfo.standardId = this.dataInfoForm.tableId
      let data = await this.getAllStandardFieldJsonFun()
      let outSourceFirmStr = this.dataInfoForm.ownerFactory
      let lastUpdatedProp = {
        standardPropStr: JSON.stringify(taskInfo),
        outSourceSystem: this.dataInfoForm.codeTextTd, //所属系统代码 (数值)
        sysChiName: this.dataInfoForm.codeTextCh, //所属系统中文名
        outSourceProtocol: this.dataInfoForm.tableId, //数据协议
        outTableName: this.dataInfoForm.dataSourceName, //协议中文名
        outSourceFirm: outSourceFirmStr, //输出-目标产商中文名
        outSourceSystemName: this.dataInfoForm.codeTextTd, //输出-来源系统中文名(数值)
        sourceFirmCode: this.getSourceFirmCode(outSourceFirmStr), //输出-产商代码
        objectId: this.dataInfoForm.objectId, //序号
        standardFieldJsonStr: data,
      }
      let message = {
        lastUpdatedProp: lastUpdatedProp,
        pageTag: 'standard',
      }
      window.parent.postMessage(message, '*')
    },
    getSourceFirmCode(key) {
      if (this.checkIsNull(key)) return ''
      switch (key) {
        case '全部':
          return '0'
        case '普天':
          return '1'
        case '汇智':
          return '2'
        case '三所':
          return '3'
        case '烽火':
          return '4'
        case '三汇':
          return '5'
        case '锐安':
          return '6'
        case '部中心':
          return '7'
        case '部中心mq':
          return '8'
        case '海康':
          return '9'
      }
    },
    async getAllStandardFieldJsonFun(params) {
      let resultAll = ''
      let tableId = this.dataInfoForm.tableId
      if (tableId == null || tableId.trim() === '') {
        resultAll = ''
        this.$message.error('tableId不能为空，数据定义失败')
        return resultAll
      }
      let tableName = this.dataInfoForm.realTablename

      if (tableName == null || tableName.trim() === '') {
        resultAll = ''
        this.$message.error('目标表名不能为空，数据定义失败')
        return resultAll
      }
      await this.getAllStandardFieldJsonHandle(params).then((result) => {
        if (result.status === 1) {
          resultAll = JSON.stringify(result.data)
        } else {
          this.$message.error('数据定义失败' + result.message)
          resultAll = ''
        }
      })
      return resultAll
    },

    async getAllStandardFieldJsonHandle(params) {
      return await new Promise((resolve, reject) => {
        getAllStandardFieldJson(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取上部所以表单信息 */
    async creatObjectDetail(tableId) {
      let params = {
        tableId: tableId,
      }
      await new Promise((resolve, reject) => {
        resourceManageObjectDetail(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              console.log('response.data', response.data)
              this.dataInfoForm = { ...response.data }

              const { updateTime } = response.data || { updateTime: '' }

              this.dataInfoForm.updateTime = updateTime || ''
              this.dataInfoForm.organizationClassifyId =
                response.data.classIds.split(',')
              ;(this.dataInfoForm.codeTextTd =
                !!response.data.parentCodeTextId && !!response.data.codeTextTd
                  ? [response.data.parentCodeTextId, response.data.codeTextTd]
                  : []),
                (this.dataInfoForm.classIds = response.data.classIds
                  ? response.data.classIds.split(',')
                  : [])
              this.dataInfoForm.sourceClassIds = response.data.sourceClassIds
                ? response.data.sourceClassIds.split(',')
                : []
              this.oldStorageTableStatus = this.dataInfoForm.storageTableStatus
              this.dataInfoForm.isActiveTable = '' + response.data.isActiveTable
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
      await this.initFormList()
      this.formInitData = this.$deepcopy(this.dataInfoForm)
    },
    /** 数据来源信息 */
    getResourceTableDataUrlHandle(dataId, project, tableName) {
      // if(project.indexOf('.')!=-1){
      //   project = project.split('.')[0];
      //   tableName = project.split('.')[1];
      // }
      console.log('调用getResourceTableDataUrlHandle接口===>')
      let params = {
        dataId: dataId,
        project: project,
        tableName: tableName,
      }
      return new Promise((resolve, reject) => {
        getResourceTableDataUrl(params)
          .then((response) => {
            resolve(response)
            if (response) {
              this.sourceRelationObj = response.data
              if (response.data) {
                if (response.data.labels) {
                  this.resourceTags = response.data.labels
                } else {
                  this.resourceTags = []
                }
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // /** 数据来源信息 */
    // getSourceRelationData(tableId) {
    //   let params = {
    //     tableId: tableId,
    //   };
    //   return new Promise((resolve, reject) => {
    //     getSourceRelationData(params)
    //       .then((response) => {
    //         resolve(response);
    //         if (response) {
    //           this.sourceRelationObj = response.data;
    //           if (response.data.labels) {
    //             this.resourceTags = response.data.labels;
    //             console.log("数据来源信息===resourceTags", this.resourceTags);
    //           } else {
    //             this.resourceTags = [];
    //           }
    //         }
    //       })
    //       .catch((error) => {
    //         reject(error);
    //       });
    //   });
    // },

    /** 子组件改变isEdit后传到父组件 */
    isChildEdit(isChildEdit) {
      this.isEdit = isChildEdit
    },
    //编辑事件
    editContent() {
      console.log(!this.isEdit)
      console.log(this.realTablenameDisabled)
      this.realTablenameDisabled = true
      this.queryTableIsExist(this.dataInfoForm.realTablename)
      this.isEdit = true
      this.orginObjectFieldList = this.$deepcopy(this.objectFieldList)
      this.orginSourceRelationShipList = this.$deepcopy(
        this.sourceRelationShipList
      )
      this.initFormList()
    },
    checkIsNumber(temp) {
      var re = new RegExp('^[0-9]*$')
      if (re.test(temp)) return true
      return false
    },
    /** 获取信息 */
    async getAllStandardObjectManage() {
      let object = new Object()
      object.objectId = this.dataInfoForm.objectId
      object.tableId = this.dataInfoForm.tableId
      let obj = new Object()
      ;(obj.codeTextTd =
        (this.dataInfoForm.codeTextTd.length > 1 &&
          this.dataInfoForm.codeTextTd[1]) ||
        ''),
        console.log('obj.codeTextTd===>', obj.codeTextTd)
      obj.codeTextCh = this.dataInfoForm.codeTextCh
      let realTableName = this.dataInfoForm.realTablename.toUpperCase()
      let information = await this.checkTableRealName(
        realTableName,
        this.dataInfoForm.organizationClassify,
        this.dataInfoForm.sourceClassify
      )
      if (information != '') {
        this.$message.error(information)
        return null
      }
      if (!this.checkIsNumber(obj.codeTextTd)) {
        this.$message.error('系统代码输入的值必须为数字')
        return null
      }
      obj.objectId = this.dataInfoForm.objectId
      obj.dataSourceName = this.dataInfoForm.dataSourceName
      obj.realTablename = this.dataInfoForm.realTablename.toUpperCase()
      obj.ownerFactory = this.dataInfoForm.ownerFactory
      obj.tableId = this.dataInfoForm.tableId.toUpperCase()
      obj.storageTableStatus = this.dataInfoForm.storageTableStatus.trim()
      obj.storageDataMode = 'ads'
      obj.organizationClassify = this.dataInfoForm.organizationClassify
      console.log('sourceClassify======' + this.dataInfoForm.sourceClassify)
      obj.sourceClassify = this.dataInfoForm.sourceClassify
      obj.sourceId = this.dataInfoForm.sourceId
      obj.objectMemo = this.dataInfoForm.objectMemo || ''
      obj.isActiveTable = this.dataInfoForm.isActiveTable
      if (!this.checkIsNull(obj.sourceId)) {
        obj.sourceId = this.dataInfoForm.sourceId.toUpperCase()
      }
      let arry = []
      if (!this.checkIsNull(this.dataInfoForm.classIds)) {
        arry.push(this.dataInfoForm.classIds)
      }
      let sourceClassifyArry = []
      if (!this.checkIsNull(this.dataInfoForm.sourceClassIds)) {
        sourceClassifyArry.push(this.dataInfoForm.sourceClassIds)
      }
      obj.classIds = arry.join(',')
      // 数据来源分类信息
      obj.sourceClassIds = sourceClassifyArry.join(',')
      obj.flow = this.GLOBAL.isFlow
      obj.createTime = this.dataInfoForm.createTime
      obj.updateTime = this.dataInfoForm.updateTime
      obj.dataLevel = this.dataInfoForm.dataLevel
      obj.creator = this.dataInfoForm.creator
      obj.updater = this.checkIsNull(this.dataInfoForm.updater)
        ? ' '
        : this.dataInfoForm.updater
      obj.sjzybq1 = this.dataInfoForm.sjzybq1
      obj.sjzybq2 = this.dataInfoForm.sjzybq2
      obj.sjzybq3 = this.dataInfoForm.sjzybq3
      obj.sjzybq4 = this.dataInfoForm.sjzybq4
      obj.sjzybq5 = this.dataInfoForm.sjzybq5
      obj.sjzybq6 = this.dataInfoForm.sjzybq6
      object.objectPojoTable = obj

      if (this.checkIsNull(obj.sjzybq1) || this.checkIsNull(obj.sjzybq2)) {
        this.$message.error('资源标签1、资源标签2为必填')
        return null
      }

      // 字段分类默认值
      this.objectFieldList.forEach((item) => {
        if (this.checkIsNull(item.fieldClassId)) item.fieldClassId = '90'
      })
      object.objectFieldList = this.objectFieldList
      this.sourceRelationShipList.forEach((item) => {
        item.tableId = this.dataInfoForm.tableId
      })
      object.sourceRelationShipList = this.sourceRelationShipList
      if (this.sourceRelationShipList.length > 0) {
        object.objectPojoTable.sourceId =
          this.sourceRelationShipList[0].sourceId
      }
      object.flow = this.GLOBAL.isFlow
      object.approvalId = this.createApprovalId
      object.moduleName = this.$route.query.moduleName || ''

      if (
        this.checkIsNull(obj.objectId) &&
        object.objectFieldList.length === 0
      ) {
        await this.$message.error('字段信息为空，请配置对应的字段信息')
        return null
      }
      // 如果 数据名为空
      if (this.checkIsNull(obj.dataSourceName)) {
        await this.$message.error('数据名为空，请填写数据名')
        return null
      }
      // 判断 表协议
      if (this.checkIsNull(obj.tableId)) {
        this.$message.error('表协议为空，请填写表协议数据')
        return null
      }
      // 数据组织分类不能为空
      if (
        this.checkIsNull(this.dataInfoForm.classIds) ||
        this.checkIsNull(this.dataInfoForm.classIds[0])
      ) {
        this.$message.error('数据组织分类为空，请选择数据组织分类')
        return null
      }
      if (
        this.checkIsNull(this.dataInfoForm.sourceClassIds) ||
        this.checkIsNull(this.dataInfoForm.sourceClassIds[0])
      ) {
        this.$message.error('数据来源分类为空，请选择数据来源分类')
        return null
      }
      if (this.checkIsNull(this.dataInfoForm.dataLevel)) {
        this.$message.error('数据分级为空，请选择数据分级')
        return null
      }
      let reg1 = new RegExp(/^\w*\W+\w*/)
      if (reg1.test(obj.tableId)) {
        this.$message.error(
          '表协议只能由英文字母/数字/下划线组成，存在非法字符'
        )
        return null
      }
      //  描述的长度
      if (!this.checkIsNull(obj.objectMemo) && obj.objectMemo.length > 256) {
        this.$message.error('【描述】的字段长度不能超过256')
        return null
      }
      return object
    },
    async checkTableRealName(
      realTableName,
      organizationClassify,
      sourceClassify
    ) {
      let errorInformation = ''
      let errorInformation1 = ''
      if (organizationClassify == null || realTableName == '') {
        return (errorInformation1 = '表名不能为空')
      }
      let objectId = this.dataInfoForm.objectId
      if (
        this.checkRealTableNameisOldOrNew(realTableName) &&
        !this.checkIsNull(objectId)
      ) {
        return errorInformation
      }
      let tableNameArray = realTableName.split('_')
      let organizationArray = organizationClassify.split('/')
      // if (tableNameArray.length < 4) {
      //   return (errorInformation = "真实表名填写至少需要四个元素");
      // }
      let reg = new RegExp(/_[x]*$/)
      let flag = reg.test(
        '_' +
          (tableNameArray[3]
            ? tableNameArray[3].toLowerCase()
            : tableNameArray[3])
      )
      if (flag) {
        return '表名不能以_xx结尾'
      }
      let reg1 = new RegExp(/^\w*\W+\w*/)
      if (reg1.test(realTableName)) {
        return '表名只能由英文字母/数字/下划线组成，存在非法字符'
      }
      let dataName = this.dataInfoForm.dataSourceName.replace(
        /_|\(|\)|\（|\）|-|,|，|—/g,
        ''
      )
      if (this.checkIsNull(dataName.trim())) {
        return '数据中文名不能为空'
      }
      if ('原始库' == organizationArray[0]) {
        if (tableNameArray[0] && 'ysk' != tableNameArray[0].toLowerCase()) {
          errorInformation1 =
            '表命名不符合规则,原始库的数据层次为ysk \n' + errorInformation
          return errorInformation1
        }
      }
      if ('资源库' == organizationArray[0]) {
        if (tableNameArray[0] && 'zyk' != tableNameArray[0].toLowerCase()) {
          errorInformation1 =
            '表命名不符合规则,资源库的数据层次为zyk \n' + errorInformation
          return errorInformation1
        }
      }
      if ('主题库' == organizationArray[0]) {
        if (tableNameArray[0] && 'ztk' != tableNameArray[0].toLowerCase()) {
          errorInformation1 =
            '表命名不符合规则,主题库的数据层次为ztk \n' + errorInformation
          return errorInformation1
        }
      }
      if ('知识库' == organizationArray[0]) {
        if (tableNameArray[0] && 'zsk' != tableNameArray[0].toLowerCase()) {
          errorInformation1 =
            '表命名不符合规则,知识库的数据层次为zsk \n' + errorInformation
          return errorInformation1
        }
      }
      if ('业务库' == organizationArray[0]) {
        if (tableNameArray[0] && 'ywk' != tableNameArray[0].toLowerCase()) {
          errorInformation1 =
            '表命名不符合规则,业务库的数据层次为ywk \n' + errorInformation
          return errorInformation1
        }
      }
      if ('业务要素索引库' == organizationArray[0]) {
        if (tableNameArray[0] && 'ywys' != tableNameArray[0].toLowerCase()) {
          errorInformation1 =
            '表命名不符合规则,业务要素索引库数据层次为ywys \n' +
            errorInformation
          return errorInformation1
        } else {
          return ''
        }
      }

      if (errorInformation1 != '') {
        return errorInformation1
      }
      if (
        dataName == null ||
        dataName.replace(/_|\(|\)|\（|\）|-|,|，|—/g, '') == ''
      ) {
        return (errorInformation1 = '数据名不可为空')
      }
      let params = {
        realTableName: realTableName,
        objectId: this.dataInfoForm.objectId,
      }
      await this.checTableNamekIsExitHandle(params).then((response) => {
        if (response) {
          if (response.data == '1') {
            errorInformation1 = '该表名已经存在，请修改真实表名'
          } else {
            errorInformation1 = errorInformation1
          }
        }
      })

      console.log(errorInformation1)
      return errorInformation1
    },
    async checTableNamekIsExitHandle(params) {
      return await new Promise((resolve, reject) => {
        checTableNamekIsExit(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 保存 */
    async saveResourceManageTableHandle() {
      try {
        await this.getNewSourceId()

        let obj = await this.getAllStandardObjectManage()
        if (obj === null) {
          return false
        }
        console.log(this.sourceRelationObj.SOURCEID)
        /** 数据来源 */
        if (
          !this.checkIsNull(this.$route.moduleName) &&
          this.sourceRelationObj.SOURCEID !== undefined
        ) {
          const {
            GSMS,
            JRFWF,
            JRFWLXDH,
            JRFWR,
            SJHQFS,
            SJJRSM,
            SJZYCCFZX,
            SJZYGLDW_GAJGJGDM,
            SJZYGLMC,
            SJZYGXZQ,
            SJZYSQDWMC,
            SJZYSQDW_SQDWDM,
            SJZYWZ,
            SOURCEID,
            SQDWLXDH,
            SQDWLXR,
            TGJRFS,
            YYYXTGLDW,
            avgRecord,
            avgStore,
            dataNumberScale,
            dataStoreScale,
            updateType,
          } = this.sourceRelationObj

          obj.publicDataInfo = {
            GSMS,
            JRFWF,
            JRFWLXDH,
            JRFWR,
            SJHQFS,
            SJJRSM,
            SJZYCCFZX,
            SJZYGLDW_GAJGJGDM,
            SJZYGLMC,
            SJZYGXZQ,
            SJZYSQDWMC,
            SJZYSQDW_SQDWDM,
            SJZYWZ,
            SOURCEID,
            SQDWLXDH,
            SQDWLXR,
            TGJRFS,
            YYYXTGLDW,
            avgRecord,
            avgStore,
            dataNumberScale,
            dataStoreScale,
            updateType,
          }
          let classIds = this.dataInfoForm.sourceClassify.split('/')
          if (classIds.length > 1) {
            obj.publicDataInfo.SJZYLYLX = classIds[1]
          } else if (classIds.length === 1) {
            obj.publicDataInfo.SJZYLYLX = this.dataInfoForm.sourceClassify
          } else {
            obj.publicDataInfo.SJZYLYLX = ''
          }
          obj.publicDataInfo.YYYXTMC = this.dataInfoForm.codeTextCh
          obj.publicDataInfo.YYYXTMM = this.dataInfoForm.codeTextTd
          obj.publicDataInfo.YYYXTJSGS = this.dataInfoForm.ownerFactory

          if (this.checkIsChinese(sjzysqdwSqdwdm)) {
            this.$message.error('事权单位机构代码不能存在中文')
            throw DOMException('事权单位机构代码不能存在中文')
          }
        } else {
          const {
            GSMS,
            JRFWF,
            JRFWLXDH,
            JRFWR,
            SJHQFS,
            SJJRSM,
            SJZYCCFZX,
            SJZYGLDW_GAJGJGDM,
            SJZYGLMC,
            SJZYGXZQ,
            SJZYLYLX,
            SJZYSQDWMC,
            SJZYSQDW_SQDWDM,
            SJZYWZ,
            SOURCEID,
            SQDWLXDH,
            SQDWLXR,
            TGJRFS,
            YYYXTGLDW,
            YYYXTJSGS,
            YYYXTMC,
            YYYXTMM,
            avgRecord,
            avgStore,
            dataNumberScale,
            dataStoreScale,
            updateType,
          } = this.sourceRelationObj

          obj.publicDataInfo = {
            GSMS,
            JRFWF,
            JRFWLXDH,
            JRFWR,
            SJHQFS,
            SJJRSM,
            SJZYCCFZX,
            SJZYGLDW_GAJGJGDM,
            SJZYGLMC,
            SJZYGXZQ,
            SJZYLYLX,
            SJZYSQDWMC,
            SJZYSQDW_SQDWDM,
            SJZYWZ,
            SOURCEID,
            SQDWLXDH,
            SQDWLXR,
            TGJRFS,
            YYYXTGLDW,
            YYYXTJSGS,
            YYYXTMC,
            YYYXTMM,
            avgRecord,
            avgStore,
            dataNumberScale,
            dataStoreScale,
            updateType,
          }
        }
        this.allLoading = true
        this.saveResourceManageTableFun(JSON.stringify(obj))
          .then((response) => {
            //  如果是新增的标准，则需要跳出弹出框，显示审批流程的一个页面
            if (
              this.checkIsNull(obj.objectId) &&
              !this.GLOBAL.isFlow &&
              response.data.approvalInfo === 'true'
            ) {
              let iframeUrl = response.data.message
              this.importApprovalInfoDialogVisible = true
              this.approvalInfoHtml = iframeUrl
              return false
            }
            this.isEdit = false
            this.$message.success(response.data.message)
            let tableId = this.checkIsNull(response.data.tableId)
              ? this.dataInfoForm.tableId
              : response.data.tableId
            if (this.checkIsNull(tableId)) {
              location.reload()
            } else {
              this.creatObjectDetail(tableId)
            }
            this.$refs.ResourceShipTab.sourceRelationShipDataGet(tableId)
            this.$refs.ObjectFieldTab.resourceManageObjectField(tableId)
            // this.getSourceRelationData(tableId);

            this.allLoading = false
          })
          .catch(() => {
            this.allLoading = false
          })
      } catch (e) {
        this.$message.error('保存数据信息报错' + e)
        this.allLoading = false
      }
    },
    saveResourceManageTableFun(params) {
      return new Promise((resolve, reject) => {
        saveResourceManageTable(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    openIframe(data) {
      let iframeUrl = data
      this.importApprovalInfoDialogVisible = true
      this.approvalInfoHtml = iframeUrl
    },
    cancelEdit() {
      this.$confirm('取消后数据将丢失，是否取消？', '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning',
      })
        .then(() => {
          this.$nextTick(() => {
            // this.$refs["dataInfoForm"].resetFields();
            console.log('this.formInitData', this.formInitData)
            this.dataInfoForm = { ...this.formInitData }
            // this.$refs.ObjectFieldTab.securityLevelOptions = [];
            // if (this.forCancelOrganizationClassify) {
            //   this.dataInfoForm.organizationClassify = this.forCancelOrganizationClassify;
            // }
            // if (this.forCancelSourceClassify) {
            //   this.dataInfoForm.sourceClassify = this.forCancelSourceClassify;
            // }

            // this.dataInfoForm.updater = this.deepUpdater;
            // this.resourceTags = this.orginResourceTags;
            // this.sourceRelationShipList = this.orginSourceRelationShipList;
            // this.objectFieldList = this.orginObjectFieldList;
            this.isEdit = false
            // if (Object.keys(this.$route.query).length == 0) {
            //   this.dataInfoForm = {};
            // }
          })
        })
        .catch(() => {})
    },
    initFormList() {
      if (this.isEdit) {
        this.dataInfoForm.ownerFactory = this.dataInfoForm.ownerFactory
        this.dataInfoForm.isActiveTable = this.dataInfoForm.isActiveTable || '1'
        this.dataInfoForm.storageTableStatus =
          this.dataInfoForm.storageTableStatus || '已发布'
        this.deepUpdater = this.$deepcopy(this.dataInfoForm.updater)
        let userName = this.getUserName()
        if (this.checkIsNull(this.dataInfoForm.objectId)) {
          this.dataInfoForm.creator = userName
        } else {
          this.dataInfoForm.creator = this.dataInfoForm.creator || ''
        }

        if (this.checkIsNull(this.dataInfoForm.createTime)) {
          this.dataInfoForm.createTime = parseTime(
            new Date(),
            '{y}-{m}-{d} {h}:{i}:{s}'
          )
        }
        this.dataInfoForm.updater = userName

        if (!this.dataInfoForm.updateTime) {
          this.dataInfoForm.updateTime = parseTime(
            new Date(),
            '{y}-{m}-{d} {h}:{i}:{s}'
          )
        }

        if (this.dataInfoForm.objectId === '') {
          this.tableIdDisabled = false
          this.ownerFactoryDisabled = false
          this.codeTextTdDisabled = false
        } else {
          this.tableIdDisabled = true
          this.ownerFactoryDisabled = true
          this.codeTextTdDisabled = true
        }
      }
    },
    checkIsChinese(temp) {
      var re = /.*[\u4e00-\u9fa5]+.*/
      if (re.test(temp)) return true
      return false
    },
    approvalCallbackFunc(e) {
      let _this = this
      if (e.data) {
        if (e.data.pageTag == 'approval') {
          this.importApprovalInfoDialogVisible = false
          if (e.data.action == 'submit') {
            this.$message.success('操作成功')

            setTimeout(function () {
              _this.closeApproval()
            }, 1000)
          } else if (e.data.action == 'turn') {
            setTimeout(function () {
              _this.$message.success('操作成功')
              window.location.href = _this.GLOBAL.turnIndex
            }, 1000)
          }
        }
      }
    },

    closeApproval() {
      let objectId = this.dataInfoForm.objectId
      if (this.checkIsNull(objectId)) {
        if (!this.checkIsNull(this.$route.query.moduleName)) {
          location.reload()
        } else {
          window.parent.location = this.pageUrl
        }
      }
    },
    refreshPage() {
      let refreshPage = sessionStorage.getItem('refreshPageCook')
      if (refreshPage) {
        sessionStorage.removeItem('refreshPageCook')
        this.editContent()
      }
    },
    initTableParams() {
      //  传递过来的协议编码也要回填给 sourceId
      this.dataInfoForm.sourceId = this.GLOBAL.dwParams.sourceProtocol
      this.dataInfoForm.tableId = this.GLOBAL.dwParams.sourceProtocol
      this.dataInfoForm.dataSourceName = this.GLOBAL.dwParams.tableName
      this.dataInfoForm.ownerFactory = this.GLOBAL.dwParams.sourceFirm
      this.dataInfoForm.codeTextTd = this.GLOBAL.dwParams.sourceSystem
      this.dataInfoForm.codeTextCh = this.GLOBAL.dwParams.belongSystemCode

      this.editContent()
      this.$refs.ResourceShipTab.sourceRelationShipDataGet(
        this.GLOBAL.dwParams.sourceProtocol
      )
    },
  },
  mounted() {
    this.getSysChi()
    this.searchValtextInfo()
    this.getClassidTypeList()
    this.getLabelTypeList()
    this.checkAndGetParams()
    this.getDataLevel()
    this.jumpPage()

    this.backFill()
    let _this = this
    window.addEventListener('message', function (e) {
      _this.approvalCallbackFunc(e)
    })
    this.refreshPage()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
    this.cascaderIndex = 0
    this.getDefaultXZQH()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据 避免影响新增功能
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
        cascaderIndex: this.cascaderIndex,
      })

      this.cascaderIndex++ // 解决el-cascader报错问题
      this.$nextTick(() => {
        this.$refs.dataInfoForm.resetFields() // 清除数据信息表单校验提示
      })
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.isEdit = false
      this.getSysChi()
      this.searchValtextInfo()
      this.getClassidTypeList()
      this.getLabelTypeList()
      this.checkAndGetParams()
      this.getDataLevel()
      this.jumpPage()
      this.backFill()
      this.refreshPage()
      this.$refs.CreatedInfoTab.clearData()
      this.$refs.resourceShipTab.clearData()
      this.$refs.objectFieldTab.clearData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  // 资源标签交互方式修改 ==》 引起的处理数据
  watch: {
    // 资源标签信息有回显值时
    resourceTags: {
      handler(val) {
        console.log('watch====', val)
        // 先清空之前的标签显示
        // this.labelLevelOptions.forEach(item => {
        //   this.$set(item.labelTag, 'labelCode', '')
        //   this.$set(item.labelTag, 'labelName', '')
        // })
        val.forEach((item) => {
          this.labelLevelOptions.forEach((labelItem) => {
            if (labelItem.labelTag.labelLevel == item.labelLevel) {
              Object.assign(labelItem.labelTag, item)
            }
          })
        })
      },
      deep: true,
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.resource-table-container {
  height: 100%;
  overflow: auto;
  padding: 15px;
  background-color: #ebeef7;
  .wrap {
    padding: 10px;
    // box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    // border-radius: 4px;
    // border: 1px solid #ebeef5;
    // margin-bottom: 8px;
    &:nth-of-type(1) {
      border-radius: 4px 4px 0 0;
    }
    &:nth-of-type(3) {
      border-radius: 0 0 4px 4px;
    }
    .model-title {
      display: inline-block;
      font-size: 14px;
      padding-left: 10px;
      border-left: 4px solid $mainColor;
      color: #606266;
      margin-bottom: 8px;
    }
    .model-btn {
      float: right;
      .handlerButton {
        height: 30px;
        padding: 5px 5px;
        width: 70px;
        border: 1px solid $mainColor;
        color: $mainColor;
        border-radius: 4px 4px 4px 4px;
        &:hover {
          @include transitionBg;
        }
      }
    }
    .data-info-list {
      padding: 0 8px;
      :deep(.el-form-item__label){
        color: #818590;
      }
      :deep(.el-input__inner),
      :deep(.el-textarea__inner){
        border-radius: 4px;
        color: #595959;
      }
    }
    .data-tag-list {
      padding: 8px;
      border: 1px solid #f5f5f5;
      max-height: 230px;
      overflow: auto;
      min-height: 50px;
    }
    .data-list {
      padding: 8px;
      border: 1px solid #f5f5f5;
      text-align: right;
      vertical-align: middle;
      color: #818590;
      font-size: 12px;
      height: 35px;
      line-height: 1.52857143;
      margin-left: -1px;
      margin-top: -1px;
      &.right {
        text-align: center;
        color: #595959;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
    .edit-page {
      .data-list {
        height: 50px;
        line-height: 35px;
      }
    }
  }
  .kv-main {
    p {
      margin: 0;
      line-height: 27px;
    }
  }
}
.resource-table-container div {
  background-color: #fff;
}

:deep(.el-tabs__nav-wrap::after){
  background-color: #e0e0e9;
}
.data-table-wrap {
  :deep(.el-tabs__header){
    padding: 0;
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.popover-text {
  font-size: 12px;
}
.el-icon-question {
  color: #999999;
  font-size: 16px;
}
.el-tag {
  margin: 5px 0 5px 10px;
}
</style>
