<template>
  <div class="data-organization">
    <div class="tree-bar">
      <div class="top-search">
        <el-input
          placeholder="请输入关键字搜索"
          size="small"
          clearable
          v-model.trim="filterText"
          @keyup.enter.native="searchVal"
          :prefix-icon="ElIconSearch"
          style="width: 210px"
        ></el-input>
      </div>
      <el-tree
        v-if="treeLeftData.length > 0"
        ref="nodeTree"
        class="custom-tree"
        :data="treeLeftData"
        :props="treeProps"
        :highlight-current="true"
        :expand-on-click-node="true"
        :filter-node-method="filterNode"
        @node-click="handleNodeClick"
      >
        <template #default="{ node }">
          <div class="tree-content">
          <img
            v-if="node.level == 1"
            src="@/assets/image/icon-datacenter.png"
            alt=""
            class="img-icon"
          />
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
      <div v-else class="no-tree">
        <el-empty
          :image-size="200"
          :image="getImageUrl('@/assets/image/notree.png')"
        ></el-empty>
      </div>
    </div>
    <div class="main-content">
      <el-row class="search-header mb-m">
        <!--                <el-col :span="5" style="margin-top: 8px">-->
        <!--                    <span class="num-title">{{dataOrganizationType}}分类数：</span>-->
        <!--&lt;!&ndash;                    <span style="color: #1FABFE">{{classifyList.length}}</span>&ndash;&gt;-->
        <!--                    <span class="num-text">{{sourceClassSum}}</span>-->
        <!--                </el-col>-->
        <!--                <el-col :span="2.5" style="margin-top: 8px">-->
        <!--                    <span class="num-title">表数量：</span>-->
        <!--                    <span class="num-text">{{tableNums}}</span>-->
        <!--                </el-col>-->

        <el-col
          :span="4.5"
          style="display: inline-block; margin-top: 1px; float: right"
        >
          <el-button
            plain
            :icon="ElIconSearch"
            size="small"
            :disabled="disabledQuery"
            @click="showContent('')"
            >搜索</el-button
          >
          <el-button plain :icon="ElIconRefresh" size="small" @click="reSet()"
            >重置</el-button
          >
        </el-col>
        <el-col
          :span="3"
          style="margin-top: 1px; float: right; margin-right: 5px"
        >
          <el-input
            ref="searchContent"
            size="small"
            v-model="search"
            placeholder="请输入数据名或表名或协议名"
            clearable
          ></el-input>
        </el-col>
        <!--                <el-col :span="3" style="margin-top: 1px;margin-right: 5px;float: right;">-->
        <!--                    <el-select size="small" ref="manufacturerSelect"-->
        <!--                                 v-model="dataSet"-->
        <!--                                 filterable placeholder="选择数据集"-->
        <!--                                 clearable>-->
        <!--                        <el-option-->
        <!--                                v-for="item in dataSetList"-->
        <!--                                :key="item"-->
        <!--                                :label="item"-->
        <!--                                :value="item">-->
        <!--                        </el-option>-->
        <!--                    </el-select>-->
        <!--                </el-col>-->
        <!--                <el-col :span="3" style="margin:1px 5px;float: right;">-->
        <!--                    <el-select size="small" ref="authoritySelect"-->
        <!--                               v-if="dataOrganizationType==='原始库'&&authorities.length!==0"-->
        <!--                               v-model="authority" filterable-->
        <!--                               placeholder="事权单位"-->
        <!--                               clearable>-->
        <!--                        <el-option-->
        <!--                                v-for="item in authorities"-->
        <!--                                :key="item"-->
        <!--                                :label="item"-->
        <!--                                :value="item">-->
        <!--                        </el-option>-->
        <!--                    </el-select>-->
        <!--                </el-col>-->
        <!--                <el-col :span="3" style="margin-top: 1px;float: right;">-->
        <!--                    <el-select size="small" ref="manufacturerSelect"-->
        <!--                               v-if="dataOrganizationType==='原始库'&&manufacturers.length!==0"-->
        <!--                               v-model="manufacturer"-->
        <!--                               filterable placeholder="来源厂商"-->
        <!--                               clearable>-->
        <!--                        <el-option-->
        <!--                                v-for="item in manufacturers"-->
        <!--                                :key="item"-->
        <!--                                :label="item"-->
        <!--                                :value="item">-->
        <!--                        </el-option>-->
        <!--                    </el-select>-->
        <!--                </el-col>-->
      </el-row>

      <el-row class="organ-box" v-loading="loading">
        <el-col
          :span="8"
          v-for="(item, index) in organizationDataList"
          :key="index"
        >
          <el-card class="box-card">
            <template #header><div class="icon-title clearfix">
              <span class="table-linedName-box" :title="item.tableNameCh">{{
                item.tableNameCh
              }}</span>
              <i
                :class="{
                  bloodPicture: item.storageLocation,
                  bloodUnsetPicture: !item.storageLocation,
                }"
                title="数据血缘"
                @click="jumpTo(item, '数据血缘')"
              ></i>
              <i
                :class="{
                  assetsPicture: item.storageLocation,
                  assetsUnsetPicture: !item.storageLocation,
                }"
                title="资产详情"
                @click="jumpTo(item, '资产详情')"
              ></i>

              <i
                :class="[
                  'standardPicture',
                  { 'disabled-cursor': disabledEdit },
                ]"
                title="标准定义"
                @click="jumpTo(item, '数据定义')"
              ></i>
            </div></template>
            <div class="text item">
              <el-row class="mb-m">
                <el-col :span="2">
                  <i class="resourceIdentifyPicture"></i>
                </el-col>
                <el-col :span="22" class="cardSpan">
                  数据集编码：<span>{{ item.resourceIdentify }}</span>
                </el-col>
              </el-row>
              <el-row class="mb-m">
                <el-col :span="2">
                  <i class="tableNameEnPicture"></i>
                </el-col>
                <el-col :span="22" class="cardSpan">
                  物理表名：<span>{{ item.tableNameEn }}</span>
                </el-col>
              </el-row>
              <el-row class="mb-m">
                <el-col :span="2">
                  <i class="storageLocationPicture"></i>
                </el-col>
                <el-col :span="22" class="cardSpan">
                  存储位置：<span>{{ item.storageLocation }}</span>
                </el-col>
              </el-row>
              <el-row class="mb-m">
                <el-col :span="2">
                  <i class="dataCenterPicture"></i>
                </el-col>
                <el-col :span="22" class="cardSpan">
                  资源所属数据源：<span>{{ item.dataCenter }}</span>
                </el-col>
              </el-row>
              <!--                            <el-row class="mb-m" v-if="dataOrganizationType==='原始库'">-->
              <!--                                <el-col :span="2">-->
              <!--                                    <i class="manufacturerPicture"></i>-->
              <!--                                </el-col>-->
              <!--                                <el-col :span="22" class="cardSpan">-->
              <!--                                    来源厂商：<span>{{item.manufacturer}}</span>-->
              <!--                                </el-col>-->
              <!--                            </el-row>-->
              <!--                            <el-row class="mb-m" v-if="dataOrganizationType==='原始库'">-->
              <!--                                <el-col :span="2">-->
              <!--                                    <i class="authorityPicture"></i>-->
              <!--                                </el-col>-->
              <!--                                <el-col :span="22" :title="item.authority" class="cardSpan">-->
              <!--                                    事权单位：<span>{{item.authority}}</span>-->
              <!--                                </el-col>-->
              <!--                            </el-row>-->
              <el-row>
                <el-col :span="2">
                  <i class="dataNumPicture"></i>
                </el-col>
                <el-col :span="22" class="cardSpan">
                  数据量：<span>{{ item.dataNum }}</span>
                </el-col>
              </el-row>
            </div>
          </el-card>
        </el-col>
        <el-empty
          v-if="organizationDataList.length == 0"
          :image-size="500"
          :image="getImageUrl('@/assets/image/nocard.png')"
        ></el-empty>
      </el-row>
      <el-row class="footer">
        <el-pagination
          v-if="organizationDataList.length != 0"
          @size-change="pageSizeChange"
          @current-change="pageChange"
          style="text-align: right"
          :current-page="pageIndex"
          :page-size="pageSize"
          layout="total, prev, pager, next, jumper"
          :total="total"
        >
        </el-pagination>
      </el-row>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import {
  getSecondaryClassifyList,
  getSecondaryClassifyListTree,
  getManufacturers,
  getAuthorities,
  getDataOrganization,
} from '@/api/tableOrganization/dataOrganization'
import SimpleButton from '@/components/commons/simplebutton'

export default {
  data() {
    return {
      loading: false,
      dataOrganizationType: '',
      classifyList: [],
      classify: '',
      classifyid: '',
      manufacturer: '',
      manufacturers: [],
      authority: '',
      authorities: [],
      dataSet: '',
      dataSetList: ['全部数据集', '已建物理表数据集'],
      search: '',
      organizationDataList: [],
      pageIndex: 1,
      pageSize: 9,
      total: 0,
      tableNums: 0,
      // 左侧树数据
      filterText: '',
      treeLeftData: [],
      // 资源分类数
      sourceClassSum: 0,
      treeProps: {
        children: 'children',
        label: 'label',
      },
      ElIconSearch,
      ElIconRefresh,
    }
  },
  name: 'dataOrganization',
  components: {
    'simple-button': SimpleButton,
  },
  created() {
    const type = this.$route.query.type
    if (type) {
      this.dataOrganizationType = type
    } else {
      this.dataOrganizationType = '原始库'
    }
  },
  watch: {
    dataOrganizationType: function (newval, oldval) {
      this.initData()
      // if (newval === "原始库") {
      //   //原始库加载
      //   this.initManufacturers();
      //   this.initAuthorities();
      // }
      this.showContent()
    },
  },
  methods: {
    getImageUrl,
    initData() {
      // this.initClassifyList();
      this.initClassfyListTree()
    },
    initClassifyList() {
      //获取type
      return new Promise((resolve, reject) => {
        getSecondaryClassifyList(this.dataOrganizationType)
          .then((response) => {
            this.classifyList = response.data
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    initClassfyListTree() {
      return new Promise((resolve, reject) => {
        getSecondaryClassifyListTree(this.dataOrganizationType)
          .then((response) => {
            this.treeLeftData = response.data
            // 分类数
            let sourceClassSum = this.treeLeftData.length
            for (let i = 0; i < this.treeLeftData.length; i++) {
              if (this.treeLeftData[i].children.length > 0) {
                sourceClassSum =
                  sourceClassSum + this.treeLeftData[i].children.length
              }
            }
            this.sourceClassSum = sourceClassSum
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    initManufacturers() {
      //获取来源厂商
      return new Promise((resolve, reject) => {
        getManufacturers()
          .then((response) => {
            this.manufacturers = response.data
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    initAuthorities() {
      //获取事权单位
      return new Promise((resolve, reject) => {
        getAuthorities()
          .then((response) => {
            this.authorities = response.data
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    showContent(val, classifyid) {
      this.loading = true
      if (val) {
        this.classify = val
      }
      if (classifyid) {
        this.classifyid = classifyid
      }
      return new Promise((resolve, reject) => {
        getDataOrganization(
          this.dataOrganizationType,
          this.classify,
          this.classifyid,
          this.manufacturer,
          this.authority,
          this.search,
          this.dataSet
        )
          .then((response) => {
            this.allOrganizationData = response.data.dataOrganizations
            this.tableNums = response.data.tableNums
            this.pageIndex = 1
            this.organizationDataList = response.data.dataOrganizations.slice(
              (this.pageIndex - 1) * this.pageSize,
              this.pageIndex * this.pageSize
            )
            this.total = this.allOrganizationData.length
            this.loading = false

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    searchVal() {
      this.$refs.nodeTree.filter(this.filterText)
    },
    handleNodeClick(data, Node, treeNode) {
      let clssfy = data.label.split('(')[0]
      let clssfyid = data.value
      this.showContent(clssfy, clssfyid)
    },
    reSet() {
      this.manufacturer = ''
      this.authority = ''
      this.search = ''
      this.classify = ''
      this.classifyid = ''
      this.dataSet = ''
      this.showContent()
    },
    jumpTo(obj, title) {
      let link = ''
      let query = {}
      if (title === '数据定义') {
        if (this.disabledEdit) {
          return
        }
        ;(link = 'resourceManage'),
          (query = {
            executeMethod: 'query',
            tableId: obj.resourceIdentify,
          })
      } else if (title === '资产详情') {
        if (!obj.storageLocation) return
        ;(link = 'organizationDetail'),
          (query = {
            objectId: obj.objectId,
            tableId: obj.resourceIdentify,
            tableNameEn: obj.tableNameEn,
            tableNameCh: obj.tableNameCh,
            tableProject: obj.storageLocation.split('.')[1],
            tableType: obj.storageLocation.split('.')[0],
            resourceId: obj.resourceId,
            registerState: obj.registerState,
            tab: 'appTab',
          })
      } else if (title === '数据血缘') {
        if (!obj.storageLocation) return
        link = 'dataBloodline'
        let tempObj = {}
        tempObj.type = 'query'
        tempObj.tablename =
          obj.storageLocation.split('.')[1] || '' + '.' + obj.tableNameEn
        tempObj.bloodtype = 'dataprocess'
        sessionStorage.setItem('queryBloodParameter', JSON.stringify(tempObj))
      } else {
        return false
      }
      this.$router.push({
        name: link,
        query: query,
      })
    },
    pageSizeChange(pageSize) {
      this.pageIndex = 1
      this.pageSize = pageSize
      this.organizationDataList = this.allOrganizationData.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
    },
    pageChange(pageIndex) {
      this.pageIndex = pageIndex
      this.organizationDataList = this.allOrganizationData.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 30
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据资产'] || []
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
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.no-tree {
  height: calc(100% - 60px);
  display: flex;
  justify-content: center;
  align-items: center;
}
.data-organization {
  height: 100%;
  display: flex;
  font-size: 12px;
  background-color: #ebeef7;
}
.data-organization .main-content {
  width: calc(100% - 230px);
  height: 100%;
  padding: 15px;
  border-radius: 3px;
  border: 1px solid #eee;
  .search-header {
    height: 60px;
    padding: 14px 20px;
    background-color: #ffffff;
    border-radius: 2px;
    overflow: hidden;
    .num-title {
      color: #818590;
      font-size: 14px;
    }
    .num-text {
      color: #00c2de;
      font-size: 14px;
      font-family: 'MicrosoftYaHei-Bold';
      font-weight: bold;
    }
  }
  .card-box {
    background-color: #ffffff;
    border-radius: 2px;
  }
  .organ-box {
    height: calc(100% - 130px);
    overflow: auto;
    background-color: #ffffff;
    border-radius: 2px;
    padding-right: 20px;
    padding-top: 20px;
    :deep(.el-card__header){
      background-color: $mainColor;
      color: white;
      font-size: 16px;
      padding: 10px 10px 10px 15px;
      height: 40px;
    }
    :deep(.el-card__body){
      padding: 15px;
    }
    .icon-title {
      i {
        width: 18px;
        height: 18px;
        float: right;
        display: inline-block;
        margin-left: 10px;
      }
    }
  }
  .footer {
    height: 62px;
    padding: 15px 20px 15px 0;
    background-color: #ffffff;
    border-radius: 2px;
  }
}
.tree-bar {
  width: 230px;
  height: 100%;
  padding-top: 26px;
  flex-shrink: 0;
  background-color: #fafafa;
  font-size: 14px;
  .top-search {
    margin: 0 10px 10px 10px;
  }
  .custom-tree {
    height: calc(100% - 42px);
  }
}

.standardPicture {
  margin-left: 0;
  background: url(../../../assets/image/dataorganization/biaozhun.png) no-repeat
    center;
  background-size: 100% 100%;
  &:hover {
    cursor: pointer;
  }
}

.assetsPicture {
  background: url(../../../assets/image/dataorganization/detail.svg) no-repeat
    center;
  background-size: 100% 100%;
  color: grey;
  &:hover {
    cursor: pointer;
  }
}
.assetsUnsetPicture {
  background: url(../../../assets/image/dataorganization/zichan.png) no-repeat
    center;
  background-size: 100% 100%;
  color: grey;
  &:hover {
    cursor: not-allowed;
  }
}
.bloodPicture {
  background: url(../../../assets/image/dataorganization/blood.png) no-repeat
    center;
  background-size: 100% 100%;
  &:hover {
    cursor: pointer;
  }
}
.bloodUnsetPicture {
  background: url(../../../assets/image/dataorganization/blood.png) no-repeat
    center;
  background-size: 100% 100%;
  &:hover {
    cursor: not-allowed;
  }
}
.disabled-cursor {
  cursor: not-allowed !important;
  color: grey;
  &:hover {
    cursor: not-allowed;
  }
}
.box-card {
  margin-left: 20px;
  margin-bottom: 20px;
  background-color: #fff;
  background: url(../../../assets/image/dataorganization/cardBg.png) no-repeat;
  background-position: right -80px bottom -30px;
  background-size: 260px 120px;
  .text i {
    width: 14px;
    height: 14px;
    display: inline-block;
    margin-bottom: -2px;
  }
  .cardSpan {
    color: #9a9a9a;
    span {
      font-family: 'MicrosoftYaHei-Bold';
      color: #666666;
      font-weight: bold;
    }
  }
  .resourceIdentifyPicture {
    background: url(../../../assets/image/dataorganization/biaoshi2.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  .tableNameEnPicture {
    background: url(../../../assets/image/dataorganization/biaoming2.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  .storageLocationPicture {
    background: url(../../../assets/image/dataorganization/weizhi.png) no-repeat
      center;
    background-size: 100% 100%;
  }
  .dataCenterPicture {
    background: url(../../../assets/image/dataorganization/ziyuanCenter.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  .dataNumPicture {
    background: url(../../../assets/image/dataorganization/shujuliang2.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  .authorityPicture {
    background: url(../../../assets/image/dataorganization/danwei2.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  .manufacturerPicture {
    background: url(../../../assets/image/dataorganization/changshang2.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  &:hover {
    background-color: $mainColor;
    color: #fff;
    .cardSpan {
      color: #ffffff;
      span {
        color: #ffffff;
      }
    }
    .resourceIdentifyPicture {
      background: url(../../../assets/image/dataorganization/biaoshi.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .tableNameEnPicture {
      background: url(../../../assets/image/dataorganization/table.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .manufacturerPicture {
      background: url(../../../assets/image/dataorganization/changshang.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .authorityPicture {
      background: url(../../../assets/image/dataorganization/danwei.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .dataNumPicture {
      background: url(../../../assets/image/dataorganization/shujuliang.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .storageLocationPicture {
      background: url(../../../assets/image/dataorganization/weizhi1.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .dataCenterPicture {
      background: url(../../../assets/image/dataorganization/ziyuanCenter1.png)
        no-repeat center;
      background-size: 100% 100%;
    }
  }
}

.cardSpan {
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}
.my-tableName-box {
  font-size: 14px;
  font-weight: bold;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  width: 65%;
  display: inline-block;
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.data-organization .el-button--text {
  color: #606266;
  font-size: 12px;
}
</style>
