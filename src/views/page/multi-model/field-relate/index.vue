<template>
  <div class="field-relate">
    <div class="field-relate-top">
      <el-form
        :inline="true"
        ref="tabPaneForm"
        :model="relateParams"
        label-width="80px"
        size="small"
      >
        <el-form-item label="源字段：">
          <el-input
            v-model="relateParams.querySrcFieldKey"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入源字段"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-form-item label="目标字段：">
          <el-input
            v-model="relateParams.queryDstFieldKey"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入目标字段："
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-button size="small" @click="getQueryData" type="primary"
          >搜索</el-button
        >
      </el-form>

      <div class="creat-map-btn">
        <el-button size="small" @click="getQueryData">刷新</el-button>
        <el-button size="small" @click="goEdit">编辑</el-button>
      </div>
    </div>

    <div class="tables-wrap">
      <el-table
        class="table-lined"
        border
        :data="tableData"
        tooltip-effect="light"
        ref="singleTable"
        style="width: 100%"
        highlight-current-row
        height="calc(100vh - 300px)"
        v-loading="loading"
        @sort-change="sortChange"
        row-key="id"
      >
        <el-table-column
          type="selection"
          width="50"
          fixed="left"
        ></el-table-column>

        <el-table-column
          prop="srcFieldNum"
          label="源字段序号"
          column-key="srcFieldNum"
          min-width="150px"
          show-overflow-tooltip
          sortable="custom"
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="srcFieldId"
          label="源字段数据元"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="srcFieldEngName"
          label="源字段英文名"
        >
        </el-table-column>
        <el-table-column
          prop="srcFieldChnName"
          label="源字段中文名"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstFieldNum"
          column-key="dstFieldNum"
          label="目标字段序号"
          sortable="custom"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstFieldEngName"
          label="目标字段英文名"
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstFieldChnName"
          label="目标字段中文名"
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="constValue"
          label="固定值"
        ></el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
      <mixin-page
        :total="total"
        :currentPage="currentPage"
        :pageSize="pageSize"
        :pageSizes="[10, 20, 50]"
        eventName="getMapLists"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      >
      </mixin-page>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import SimpleButton from '@/components/df-commons/df-button'
import { getListFieldRelate } from '@/api/multiModal'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    mixinPage,
    'simple-button': SimpleButton,
    ElIconSearch,
  },
  name: 'extractRules',
  mixins: [mixin],
  data() {
    return {
      loading: false,
      value: '',
      tableData: [],
      pageSize: 10,
      relateParams: {
        sortField: '', // 排序列名称
        sortOrder: -1, // 排序类型: -1:不排序，0：升序，1：降序
        queryDstFieldKey: '',
        querySrcFieldKey: '',
      },
      queryValue: {
        drGuid: '',
        srcSysId: '',
        srcTableId: '',
        dstTableId: '',
        dstTableName: '',
        srcTableName: '',
      }, // 数据关系数据库唯一标识GUID
      loadFlag: false,
      isActivated: true, // 用于重绘dom
    }
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据处理'] || [] // 多模态数据处理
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
  created() {
    this.queryValue = Object.assign({}, this.$route.query)
    this.getMapLists()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从不同任务进入配置，配置dom重绘
      this.isActivated = false
      this.$nextTick(() => {
        this.isActivated = true
        this.getQueryData()
      })
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    getImageUrl,
    goEdit() {
      this.$router.push({
        name: 'createFieldMap',
        query: {
          ...this.queryValue,
        },
      })
    },
    /**
     * @description 输入框回车查询，搜索按钮点击查询
     * @param {Object} data 过滤对象
     */
    getQueryData() {
      if (this.disabledQuery) {
        return
      }
      this.currentPage = 1
      this.getMapLists()
    },
    /**
     * @description 表格单选过滤
     * @param {Object} data 过滤对象
     */
    sortChange(data) {
      const { order, prop } = data
      const orderObj = {
        ascending: 0,
        descending: 1,
      }
      // 排序类型: -1:不排序，0：升序，1：降序
      this.relateParams.sortOrder = order ? orderObj[order] : -1
      this.relateParams.sortField = order ? prop : ''
      this.currentPage = 1
      this.getMapLists()
    },
    /**
     * @description 获取映射关系列表数据
     */
    getMapLists() {
      const { currentPage, pageSize } = this
      const { querySrcFieldKey, queryDstFieldKey, sortField, sortOrder } =
        this.relateParams
      const params = {
        querySrcFieldKey,
        queryDstFieldKey,
        sortField:
          sortField === 'srcFieldNum'
            ? 0
            : sortField === 'dstFieldNum'
            ? 1
            : null, // dstFieldNum   srcFieldNum  <!-- 0-源字段序号，1-目标字段 -->
        sortOrder: !sortField ? -1 : sortOrder,
        pageNum: currentPage || 1,
        pageSize: pageSize || 10,
        drGuid: this.$route.query.drGuid,
      }
      this.loading = true
      getListFieldRelate(params)
        .then((res) => {
          const { list, total } = res.data || {}
          this.tableData = list || []
          this.total = total
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.clearfix {
  position: relative;
}

.field-relate {
  height: 100%;
  padding: 15px;
  box-sizing: border-box;
  .page-btn {
    padding: 10px 20px;
    border-bottom: 1px solid #e4e7ed;
  }
  &-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .mr-10px {
    margin-right: 10px;
  }
}
</style>
