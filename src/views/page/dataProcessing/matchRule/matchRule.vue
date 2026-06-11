<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>协议{{ this.$route.query.resourceChiName }}的比对规则</div>
    </div>
    <div class="page-content">
      <div class="tab-content">
        <div class="filter-by mb-m">
          <div>比对规则</div>
          <div>
            <el-input
              placeholder="请输入字段数据元内部标识符"
              v-model="fieldCode"
              @input.native="fieldCodeChange"
              debounce="300"
              clearable
              size="small"
              :prefix-icon="ElIconSearch"
            ></el-input>
          </div>
        </div>
        <el-table
          :data="tableData"
          ref="singleTable"
          style="width: 100%"
          class="table-lined"
          tooltip-effect="light"
          v-loading="this.$store.state.golbalLoading"
          border
        >
          <el-table-column
            prop="num"
            label="字段序号"
            align="center"
            width="80px"
          ></el-table-column>
          <el-table-column
            min-width="180"
            prop="internCode"
            label="字段数据元内部标识符"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="180"
            prop="engName"
            label="字段英文名"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="180"
            prop="chiName"
            label="字段中文名"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="clueId"
            label="线索ID"
            align="center"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.clueId"
                @change="
                  handleRadio($event, scope.$index, 'clueId', scope.row.guid)
                "
                :disabled="!scope.row.clueId && clueId.clueId"
                @click.native="checkboxClick(scope.row.clueId, clueId.clueId)"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            min-width="120"
            prop="controlSource"
            label="布控源"
            align="center"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.controlSource"
                @change="
                  handleRadio(
                    $event,
                    scope.$index,
                    'controlSource',
                    scope.row.guid
                  )
                "
                :disabled="
                  !scope.row.controlSource && controlSource.controlSource
                "
                @click.native="
                  checkboxClick(
                    scope.row.controlSource,
                    controlSource.controlSource
                  )
                "
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            min-width="120"
            prop="controlTarget"
            label="布控目的地"
            align="center"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.controlTarget"
                @change="
                  handleRadio(
                    $event,
                    scope.$index,
                    'controlTarget',
                    scope.row.guid
                  )
                "
                :disabled="
                  !scope.row.controlTarget && controlTarget.controlTarget
                "
                @click.native="
                  checkboxClick(
                    scope.row.controlTarget,
                    controlTarget.controlTarget
                  )
                "
              ></el-checkbox>
            </template>
          </el-table-column>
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
            eventName="getMatchRuleList"
            @handleSizeChange="handleSizeChange"
            @handleCurrentChange="handleCurrentChange"
          ></mixin-page>
        </div>
        <div style="text-align: right; padding-top: 30px">
          <el-button size="small" type="primary" @click="saveMatch"
            >保存</el-button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { debounce } from '../common/debounce'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import {
  getMatchRuleListApi,
  saveOrUpdateMatchRuleApi,
} from '@/api/dataProcessing/matchRule'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      tableData: [],
      pageSize: 10,
      fieldCode: '',
      //模糊查存储数据
      querySourceList: [],
      clueId: {
        clueId: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      controlSource: {
        controlSource: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      selectFields: {
        clueId: '12313131312',
        controlSource: '12313131312',
        controlTarget: '12313131312',
      },
      controlTarget: {
        controlTarget: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      nameList: ['clueId', 'controlSource', 'controlTarget'],
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconSearch,
    }
  },
  name: 'matchRule',
  components: { mixinPage },
  mixins: [mixin],
  watch: {
    fieldCode(val) {
      if (val === '') {
        this.fieldCodeChange()
      }
    },
    pageSize() {
      // pageSize时，localstorage同步更新
      // this.resetLocalstorage();
    },
  },
  created() {
    this.getInitPage()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getInitPage()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  computed: {},
  methods: {
    getImageUrl,
    getInitPage() {
      // this.getMatchRuleList();
      this.setCheckedField()
      this.nameList.forEach((item) => {
        if (!localStorage.getItem(item)) {
          localStorage.setItem(item, JSON.stringify(this[item]))
        }
      })
    },
    resetLocalstorage() {
      this.nameList.forEach((item) => {
        if (localStorage.getItem(item)) {
          this[item][item] = false
          this[item]['currentPage'] = 1
          localStorage.setItem(item, JSON.stringify(this[item]))
        }
      })
    },
    // 输入元素编码input
    fieldCodeChange: debounce(function () {
      this.currentPage = 1
      // this.resetLocalstorage();
      this.getMatchRuleList()
      // this.setCheckedField();
    }),
    // 首次进入需要处理 已选中字段
    async setCheckedField() {
      let selectFields = await this.getMatchRuleList()
      selectFields.forEach((item, index) => {
        if (item.guid !== '') {
          switch (item.type) {
            case 0:
              this.clueId.clueId = true
              this.clueId.guid = item.guid
              this.clueId.currentPage = this.currentPage
              localStorage.setItem('clueId', JSON.stringify(this.clueId))
              break
            case 1:
              this.controlSource.controlSource = true
              this.controlSource.guid = item.guid
              this.controlSource.currentPage = this.currentPage
              localStorage.setItem(
                'controlSource',
                JSON.stringify(this.controlSource)
              )
              break
            case 2:
              this.controlTarget.controlTarget = true
              this.controlTarget.guid = item.guid
              this.controlTarget.currentPage = this.currentPage
              localStorage.setItem(
                'controlTarget',
                JSON.stringify(this.controlTarget)
              )
              break
          }
        }
      })
    },
    // 获取映射关系列表数据
    getMatchRuleList() {
      let params = {
        oObjGuid: this.$route.query.resourceId,
        pageNo: this.currentPage,
        pageSize: this.pageSize,
        code: this.fieldCode,
      }
      console.log(params)
      return new Promise((resovled, reject) => {
        getMatchRuleListApi(params)
          .then((res) => {
            this.tableData = res.data ? res.data.matchInfoList : []
            this.total = res.data ? res.data.total : 0
            this.tableData.forEach((item, index) => {
              if (this.clueId.clueId) {
                // 已选择clueId
                // this.clueId.id和this.pageSize为同一页时，不同一页时
                // 所有item.clueId置为false，同行的item.controlSource
                // item.controlTarget置为false
                // this.clueId.id等于index的当前行置为true
                item.clueId = false
                // 同一页时
                if (item.guid === this.clueId.guid) {
                  item.clueId = true
                }
                // if (this.clueId.currentPage === this.currentPage) {
                //   // 判断是否是同行
                //   if (item.guid === this.clueId.guid) {
                //     item.clueId = true;
                //   }
                // } else {
                //   // 不同一页时
                // }
              } else {
                // 未选择clueId
                // 判断item.clueId同一行的this.controlSource.controlSource、this.controlTarget.controlTarget
                // 是否为true，是置为false，否置为true
                // 设置this.clueId
                if (item.clueId) {
                  // 同行controlSource和controlTarget为true时，设置false
                  if (
                    this.controlSource.guid === item.guid &&
                    this.controlSource.controlSource
                  ) {
                    item.clueId = false
                  } else if (
                    this.controlTarget.guid === item.guid &&
                    this.controlTarget.controlTarget
                  ) {
                    item.clueId = false
                  } else {
                    this.clueId.clueId = true
                    this.clueId.id = index
                    this.clueId.currentPage = this.currentPage
                    this.clueId.guid = item.guid
                    localStorage.setItem('clueId', JSON.stringify(this.clueId))
                  }
                }
              }

              if (this.controlSource.controlSource) {
                item.controlSource = false
                if (item.guid === this.controlSource.guid) {
                  item.controlSource = true
                }
                // if (this.controlSource.currentPage === this.currentPage) {
                //   if (item.guid === this.controlSource.guid) {
                //     item.controlSource = true;
                //   }
                // } else {
                // }
              } else {
                if (item.controlSource) {
                  if (this.clueId.guid === item.guid && this.clueId.clueId) {
                    item.controlSource = false
                  } else if (
                    this.controlTarget.guid === item.guid &&
                    this.controlTarget.controlTarget
                  ) {
                    item.controlSource = false
                  } else {
                    this.controlSource.controlSource = true
                    this.controlSource.id = index
                    this.controlSource.currentPage = this.currentPage
                    this.controlSource.guid = item.guid
                    localStorage.setItem(
                      'controlSource',
                      JSON.stringify(this.controlSource)
                    )
                  }
                }
              }

              if (this.controlTarget.controlTarget) {
                item.controlTarget = false
                if (item.guid === this.controlTarget.guid) {
                  item.controlTarget = true
                }
                // if (this.controlTarget.currentPage === this.currentPage) {
                //   if (item.guid === this.controlTarget.guid) {
                //     item.controlTarget = true;
                //   }
                // } else {
                // }
              } else {
                if (item.controlTarget) {
                  if (this.clueId.guid === item.guid && this.clueId.clueId) {
                    item.controlTarget = false
                  } else if (
                    this.controlSource.guid === item.guid &&
                    this.controlSource.controlSource
                  ) {
                    item.controlTarget = false
                  } else {
                    this.controlTarget.controlTarget = true
                    this.controlTarget.id = index
                    this.controlTarget.currentPage = this.currentPage
                    this.controlTarget.guid = item.guid
                    localStorage.setItem(
                      'controlTarget',
                      JSON.stringify(this.controlTarget)
                    )
                  }
                }
              }
            })
            resovled(res.data.selectFields)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    handleRadio(val, index, name, guid) {
      this[name][name] = val
      this[name]['id'] = index
      this[name]['currentPage'] = this.currentPage
      this[name]['guid'] = guid

      if (val === true) {
        this.tableData.map((item) => {
          item[name] = false
        })
        this.tableData[index].clueId = false
        this.tableData[index].controlSource = false
        this.tableData[index].controlTarget = false
        this.tableData[index][name] = true
      } else {
        this.tableData[index][name] = false
      }

      // 缓存数据不可同行同列
      if (name === 'clueId' && val === true) {
        if (guid === this['controlSource']['guid']) {
          this['controlSource']['controlSource'] = false
        }
        if (guid === this['controlTarget']['guid']) {
          this['controlTarget']['controlTarget'] = false
        }
      }
      if (name === 'controlSource' && val === true) {
        if (guid === this['clueId']['guid']) {
          this['clueId']['clueId'] = false
        }
        if (guid === this['controlTarget']['guid']) {
          this['controlTarget']['controlTarget'] = false
        }
      }
      if (name === 'controlTarget' && val === true) {
        if (guid === this['clueId']['guid']) {
          this['clueId']['clueId'] = false
        }
        if (guid === this['controlSource']['guid']) {
          this['controlSource']['controlSource'] = false
        }
      }
      localStorage.setItem(name, JSON.stringify(this[name]))
    },
    checkboxClick(val, value) {
      if (val === false && value === true) {
        this.$message.error('已经选中，如果想要改动需要把原来的选中状态取消')
      }
    },
    // 点击保存按钮
    saveMatch() {
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          this.saveOrUpdateMatchRule()
        })
        .catch(() => {})
    },
    saveOrUpdateMatchRule() {
      let clueId = JSON.parse(localStorage.getItem('clueId'))
      let controlSource = JSON.parse(localStorage.getItem('controlSource'))
      let controlTarget = JSON.parse(localStorage.getItem('controlTarget'))
      let params = {
        oObjGuid: this.$route.query.resourceId,
        clueIdGuid: clueId.clueId ? clueId.guid : '',
        controlSourceGuid: controlSource.controlSource
          ? controlSource.guid
          : '',
        controlTargetGuid: controlTarget.controlTarget
          ? controlTarget.guid
          : '',
      }

      return new Promise((resolve, reject) => {
        saveOrUpdateMatchRuleApi(params)
          .then(() => {
            this.$message.success('保存成功')
            this.currentPage = 1
            this.setCheckedField()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
  },
  destroyed() {
    localStorage.clear()
  },
}
</script>

<style lang="scss" scoped>
.page-content {
  padding: 20px;
  .filter-by {
    //   border: 1px solid red;
    display: flex;
    justify-content: space-between;
    div {
      //   border: 1px solid blue;
      width: 200px;
    }
    div:first-child {
      line-height: 32px;
      font-size: 14px;
    }
  }
}
</style>
