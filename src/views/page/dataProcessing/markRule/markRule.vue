<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>协议{{ this.$route.query.resourceChiName }}的语种标注</div>
    </div>
    <div class="page-content">
      <div class="tab-content">
        <div class="filter-by mb-m">
          <div>语种标注</div>
          <div>
            <el-input
              placeholder="请输入字段数据元内部标识符"
              v-model="fieldCode"
              @input.native="fieldCodeChange"
              debounce="1000"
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
            width="100"
            label="字段序号"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="internCode"
            min-width="180"
            label="字段数据元内部标识符"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="engName"
            min-width="180"
            label="字段英文名"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="chiName"
            min-width="180"
            label="字段中文名"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            prop="contentField"
            min-width="100"
            label="内容字段"
            align="center"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.contentField"
                @change="
                  handleRadio(
                    $event,
                    scope.$index,
                    'contentField',
                    scope.row.guid
                  )
                "
                :disabled="!scope.row.contentField && contentField.contentField"
                @click.native="
                  checkboxClick(
                    scope.row.contentField,
                    contentField.contentField
                  )
                "
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column prop="protocolCode" label="协议代码" align="center">
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.protocolCode"
                @change="
                  handleRadio(
                    $event,
                    scope.$index,
                    'protocolCode',
                    scope.row.guid
                  )
                "
                :disabled="!scope.row.protocolCode && protocolCode.protocolCode"
                @click.native="
                  checkboxClick(
                    scope.row.protocolCode,
                    protocolCode.protocolCode
                  )
                "
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column prop="language" label="语种" align="center">
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.language"
                @change="
                  handleRadio($event, scope.$index, 'language', scope.row.guid)
                "
                :disabled="!scope.row.language && language.language"
                @click.native="
                  checkboxClick(scope.row.language, language.language)
                "
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            prop="chineseLanguage"
            label="中国语种"
            align="center"
          >
            <template #default="scope">
              <el-checkbox
                v-model="scope.row.chineseLanguage"
                @change="
                  handleRadio(
                    $event,
                    scope.$index,
                    'chineseLanguage',
                    scope.row.guid
                  )
                "
                :disabled="
                  !scope.row.chineseLanguage && chineseLanguage.chineseLanguage
                "
                @click.native="
                  checkboxClick(
                    scope.row.chineseLanguage,
                    chineseLanguage.chineseLanguage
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
        <mixin-page
          :total="total"
          :currentPage="currentPage"
          :pageSize="pageSize"
          :pageSizes="[10, 20, 50]"
          eventName="getMatchRuleList"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
        ></mixin-page>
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
  getLanguageMarkListApi,
  saveOrUpdateLanguageMarkRuleApi,
} from '@/api/dataProcessing/markRule'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    return {
      tableData: [],
      pageSize: 10,
      fieldCode: '',
      //模糊查存储数据
      querySourceList: [],
      contentField: {
        contentField: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      protocolCode: {
        protocolCode: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      language: {
        language: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      chineseLanguage: {
        chineseLanguage: false,
        id: '',
        currentPage: 1,
        guid: '',
      },
      nameList: ['contentField', 'protocolCode', 'language', 'chineseLanguage'],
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
        console.log('清空tableData')
        this.fieldCodeChange()
      }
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
      this.getMatchRuleList()
    }),
    // 首次进入需要处理 已选中字段
    async setCheckedField() {
      let selectFields = await this.getMatchRuleList()
      // 标注类型 0：内容字段,1:协议代码 2:语种字段 3:中文语种
      selectFields.forEach((item) => {
        if (item.guid !== '') {
          switch (item.type) {
            case 0:
              this.contentField.contentField = true
              this.contentField.guid = item.guid
              this.contentField.currentPage = this.currentPage
              localStorage.setItem(
                'contentField',
                JSON.stringify(this.contentField)
              )
              break
            case 1:
              this.protocolCode.protocolCode = true
              this.protocolCode.guid = item.guid
              this.protocolCode.currentPage = this.currentPage
              localStorage.setItem(
                'protocolCode',
                JSON.stringify(this.protocolCode)
              )
              break
            case 2:
              this.language.language = true
              this.language.guid = item.guid
              this.language.currentPage = this.currentPage
              localStorage.setItem('language', JSON.stringify(this.language))
              break
            case 3:
              this.chineseLanguage.chineseLanguage = true
              this.chineseLanguage.guid = item.guid
              this.chineseLanguage.currentPage = this.currentPage
              localStorage.setItem(
                'chineseLanguage',
                JSON.stringify(this.chineseLanguage)
              )
              break
          }
        }
      })
    },
    // 输入元素编码input
    getMatchRuleList() {
      console.log(this.fieldCode)
      let params = {
        oObjGuid: this.$route.query.resourceId,
        pageNo: this.currentPage,
        pageSize: this.pageSize,
        code: this.fieldCode,
      }
      console.log(params)
      return new Promise((resovled, reject) => {
        getLanguageMarkListApi(params)
          .then((res) => {
            this.tableData = res.data.languageMarkList
            this.total = res.data.total
            resovled(res.data.selectFields)
            this.tableData.forEach((item, index) => {
              if (this.contentField.contentField) {
                // 已选择clueId
                // this.clueId.id和this.pageSize为同一页时，不同一页时
                // 所有item.clueId置为false，同行的item.controlSource
                // item.controlTarget置为false
                // this.clueId.id等于index的当前行置为true
                item.contentField = false
                // 同一页时
                if (item.guid === this.contentField.guid) {
                  item.contentField = true
                }
              } else {
                // 未选择clueId
                // 判断item.clueId同一行的this.controlSource.controlSource、this.controlTarget.controlTarget
                // 是否为true，是置为false，否置为true
                // 设置this.clueId
                if (item.contentField) {
                  // 同行controlSource和controlTarget为true时，设置false
                  if (
                    this.protocolCode.guid === item.guid &&
                    this.protocolCode.protocolCode
                  ) {
                    item.contentField = false
                  } else if (
                    this.language.guid === item.guid &&
                    this.language.language
                  ) {
                    item.contentField = false
                  } else if (
                    this.chineseLanguage.guid === item.guid &&
                    this.chineseLanguage.chineseLanguage
                  ) {
                    item.contentField = false
                  } else {
                    this.contentField.contentField = true
                    this.contentField.id = index
                    this.contentField.currentPage = this.currentPage
                    this.contentField.guid = item.guid
                    localStorage.setItem(
                      'contentField',
                      JSON.stringify(this.contentField)
                    )
                  }
                }
              }

              if (this.protocolCode.protocolCode) {
                item.protocolCode = false
                if (item.guid === this.protocolCode.guid) {
                  item.protocolCode = true
                }
              } else {
                if (item.protocolCode) {
                  if (
                    this.contentField.guid === item.guid &&
                    this.contentField.contentField
                  ) {
                    item.protocolCode = false
                  } else if (
                    this.language.guid === item.guid &&
                    this.language.language
                  ) {
                    item.protocolCode = false
                  } else if (
                    this.chineseLanguage.guid === item.guid &&
                    this.chineseLanguage.chineseLanguage
                  ) {
                    item.protocolCode = false
                  } else {
                    this.protocolCode.protocolCode = true
                    this.protocolCode.id = index
                    this.protocolCode.currentPage = this.currentPage
                    this.protocolCode.guid = item.guid
                    localStorage.setItem(
                      'protocolCode',
                      JSON.stringify(this.protocolCode)
                    )
                  }
                }
              }

              if (this.language.language) {
                item.language = false
                if (item.guid === this.language.guid) {
                  item.language = true
                }
              } else {
                if (item.language) {
                  if (
                    this.contentField.guid === item.guid &&
                    this.contentField.contentField
                  ) {
                    item.language = false
                  } else if (
                    this.protocolCode.guid === item.guid &&
                    this.protocolCode.protocolCode
                  ) {
                    item.language = false
                  } else if (
                    this.chineseLanguage.guid === item.guid &&
                    this.chineseLanguage.chineseLanguage
                  ) {
                    item.language = false
                  } else {
                    this.language.language = true
                    this.language.id = index
                    this.language.currentPage = this.currentPage
                    this.language.guid = item.guid
                    localStorage.setItem(
                      'language',
                      JSON.stringify(this.language)
                    )
                  }
                }
              }

              if (this.chineseLanguage.chineseLanguage) {
                item.chineseLanguage = false
                if (item.guid === this.chineseLanguage.guid) {
                  item.chineseLanguage = true
                }
              } else {
                if (item.chineseLanguage) {
                  if (
                    this.contentField.guid === item.guid &&
                    this.contentField.contentField
                  ) {
                    item.chineseLanguage = false
                  } else if (
                    this.protocolCode.guid === item.guid &&
                    this.protocolCode.protocolCode
                  ) {
                    item.chineseLanguage = false
                  } else if (
                    this.language.guid === item.guid &&
                    this.language.language
                  ) {
                    item.chineseLanguage = false
                  } else {
                    this.chineseLanguage.chineseLanguage = true
                    this.chineseLanguage.id = index
                    this.chineseLanguage.currentPage = this.currentPage
                    this.chineseLanguage.guid = item.guid
                    localStorage.setItem(
                      'chineseLanguage',
                      JSON.stringify(this.chineseLanguage)
                    )
                  }
                }
              }
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    handleRadio(val, index, name, guid) {
      console.log(val)
      console.log(index)
      console.log(name)
      console.log(guid)
      this[name][name] = val
      this[name]['id'] = index
      this[name]['currentPage'] = this.currentPage
      this[name]['guid'] = guid
      if (val === true) {
        this.tableData.map((item) => {
          item[name] = false
        })
        this.tableData[index].contentField = false
        this.tableData[index].protocolCode = false
        this.tableData[index].language = false
        this.tableData[index].chineseLanguage = false
        this.tableData[index][name] = true
      }

      // 缓存数据不可同行同列
      if (name === 'contentField' && val === true) {
        if (guid === this['protocolCode']['guid']) {
          this['protocolCode']['protocolCode'] = false
        }
        if (guid === this['language']['guid']) {
          this['language']['language'] = false
        }
        if (guid === this['chineseLanguage']['guid']) {
          this['chineseLanguage']['chineseLanguage'] = false
        }
      }
      if (name === 'protocolCode' && val === true) {
        if (guid === this['contentField']['guid']) {
          this['contentField']['contentField'] = false
        }
        if (guid === this['language']['guid']) {
          this['language']['language'] = false
        }
        if (guid === this['chineseLanguage']['guid']) {
          this['chineseLanguage']['chineseLanguage'] = false
        }
      }
      if (name === 'language' && val === true) {
        if (guid === this['contentField']['guid']) {
          this['contentField']['contentField'] = false
        }
        if (guid === this['protocolCode']['guid']) {
          this['protocolCode']['protocolCode'] = false
        }
        if (guid === this['chineseLanguage']['guid']) {
          this['chineseLanguage']['chineseLanguage'] = false
        }
      }
      if (name === 'chineseLanguage' && val === true) {
        if (guid === this['contentField']['guid']) {
          this['contentField']['contentField'] = false
        }
        if (guid === this['protocolCode']['guid']) {
          this['protocolCode']['protocolCode'] = false
        }
        if (guid === this['language']['guid']) {
          this['language']['language'] = false
        }
      }
      localStorage.setItem(name, JSON.stringify(this[name]))
    },
    checkboxClick(val, value) {
      if (val === false && value === true) {
        this.$message.error('已经选中，如果想要改动需要把原来的选中状态取消')
      }
    },
    // 点击保存按钮  contentFieldGuid
    saveMatch() {
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          this.saveOrUpdateLanguageMarkRule()
        })
        .catch(() => {})
    },
    saveOrUpdateLanguageMarkRule() {
      console.log(this.tableData)
      let contentField = JSON.parse(localStorage.getItem('contentField'))
      let protocolCode = JSON.parse(localStorage.getItem('protocolCode'))
      let language = JSON.parse(localStorage.getItem('language'))
      let chineseLanguage = JSON.parse(localStorage.getItem('chineseLanguage'))
      let params = {
        oObjGuid: this.$route.query.resourceId,
        contentFieldGuid: contentField.contentField ? contentField.guid : '',
        protocolCodeGuid: protocolCode.protocolCode ? protocolCode.guid : '',
        languageGuid: language.language ? language.guid : '',
        chineseLanguageGuid: chineseLanguage.chineseLanguage
          ? chineseLanguage.guid
          : '',
      }
      console.log('------------------------')
      console.log(params)
      if (params.contentFieldGuid === '') {
        return this.$message.error('未选择内容字段')
      }
      if (params.languageGuid === '' && params.chineseLanguageGuid === '') {
        return this.$message.error('语种和中国语种字段二选一')
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateLanguageMarkRuleApi(params)
          .then((res) => {
            console.log(res)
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
    display: flex;
    justify-content: space-between;
    div {
      width: 200px;
    }
    div:first-child {
      line-height: 32px;
      font-size: 14px;
    }
  }
}
</style>
