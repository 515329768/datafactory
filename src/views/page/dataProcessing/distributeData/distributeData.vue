<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>协议{{ this.$route.query.resourceChiName }}数据分发</div>
    </div>
    <div class="page-content">
      <div class="tab-content">
        <el-table
          :data="tableData"
          ref="singleTable"
          style="width: 100%; border-bottom: 1px solid #DCDFE"
          class="table-lined"
          tooltip-effect="light"
          v-loading="this.$store.state.golbalLoading"
          border
        >
          <el-table-column
            min-width="120"
            prop="resourceNo"
            label="资源编号"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="resourceName"
            label="资源名称"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="tableName"
            label="表名"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="primaryClass"
            label="一级分类"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="secondClass"
            label="二级分类"
            show-overflow-tooltip
          ></el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
        <div style="padding-top: 10px; text-align: right; height: 46px">
          <mixin-page
            :total="total"
            :currentPage="currentPage"
            :pageSize="pageSize"
            :pageSizes="[10, 20, 50]"
            eventName="getDistributeData"
            @handleSizeChange="handleSizeChange"
            @handleCurrentChange="handleCurrentChange"
          ></mixin-page>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import { getDistributeDataApi } from '@/api/dataProcessing/distributeData'
import isEqual from 'lodash/isEqual'

export default {
  name: 'markRule',
  components: { mixinPage },
  mixins: [mixin],
  data() {
    return {
      tableData: [],
      pageSize: 10,
      fieldCode: '',
      loadFlag: true, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息
    }
  },
  watch: {},
  created() {
    this.getDistributeData()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getDistributeData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  computed: {},
  methods: {
    getImageUrl,
    // 获取映射关系列表数据
    getDistributeData() {
      let params = {
        oObjGuid: this.$route.query.resourceId,
        pageNum: this.currentPage,
        pageSize: this.pageSize,
      }
      getDistributeDataApi(params)
        .then((res) => {
          this.tableData = res.data.distributeInfo
          this.total = res.data.total
        })
        .catch((err) => {})
    },
    // 输入元素编码input
    fieldCodeChange(val) {
      console.log(val)
    },
  },
}
</script>

<style lang="scss" scoped>
.page-content {
  padding: 20px;
}
</style>
