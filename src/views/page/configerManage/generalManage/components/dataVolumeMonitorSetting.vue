<template>
  <div class="page">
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
        v-loading="loadingTree"
        ref="nodeTree"
        class="custom-tree"
        :data="treeData"
        :highlight-current="true"
        :props="defaultProps"
        node-key="value"
        @node-click="handleNodeClick"
        default-expand-all
        :check-strictly="true"
        :check-on-click-node="true"
        :expand-on-click-node="false"
        :filter-node-method="filterNode"
      >
        <template #default="{ node }">
          <div class="tree-content">
          <img
            v-if="node.level == 1"
            src="@/assets/image/icon-datacenter.png"
            alt
            class="img-icon"
          />
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
    </div>
    <div class="contain">
      <div class="main-content">
        <div>
          <div class="form-title">启用环节</div>
          <el-checkbox-group
            v-model="form.settingTache"
            class="have-checkbox lineheight32"
          >
            <el-checkbox @change="changeDataAccess" label="acceptCheck"
              >数据接入</el-checkbox
            >
            <el-checkbox @change="changeProcessCheck" label="processCheck"
              >数据处理</el-checkbox
            >
            <el-checkbox @change="changeStorageCheck" label="storageCheck"
              >数据入库</el-checkbox
            >
          </el-checkbox-group>
        </div>
        <div>
          <div class="form-title">告警阈值</div>
          <div class="have-checkbox lineheight32">
            <el-checkbox v-model="form.abnormalDataAlarmCheck"></el-checkbox
            >&nbsp;异常数据告警阈值
          </div>
          <div class="no-checkbox lineheight32">
            数据异常量达到
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              v-model="form.abnormalDataAlarmNum"
              :disabled="!form.abnormalDataAlarmCheck"
              style="width: 100px"
              size="mini"
            ></el-input
            >&nbsp;条，则告警
          </div>
          <div class="no-checkbox lineheight32">
            警告级别
            <el-select
              v-model="form.abnormalDataAlarmLevel"
              style="width: 100px; margin: 0 10px"
              :disabled="!form.abnormalDataAlarmCheck"
              size="mini"
            >
              <el-option
                v-for="item in alarmLevelList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </div>

          <div class="have-checkbox lineheight32">
            <el-checkbox v-model="form.dataJitterAlarmCheck"></el-checkbox
            >&nbsp;数据抖动告警阈值&nbsp;
            <el-popover placement="right" width="220" trigger="hover">
              <div class="popover-text">对于增量更新相对稳定的数据设置。</div>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </div>
          <div class="no-checkbox lineheight32">
            一般：上下
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.dataJitterAlarmCheck"
              v-model="form.dataJitterAlarmYiban"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;%
          </div>
          <div class="no-checkbox lineheight32">
            警告：上下
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.dataJitterAlarmCheck"
              v-model="form.dataJitterAlarmJinggao"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;%
          </div>
          <div class="no-checkbox lineheight32">
            严重：上下
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.dataJitterAlarmCheck"
              v-model="form.dataJitterAlarmYanzhong"
              style="width: 60px"
              size="mini"
            ></el-input
            >&nbsp;%
          </div>

          <div class="have-checkbox lineheight32">
            <el-checkbox v-model="form.dataVolumeAlarmCheck"></el-checkbox
            >&nbsp;数据流量告警阈值&nbsp;
          </div>
          <div class="no-checkbox lineheight32">
            <!--                        最近-->
            <!--                        <el-input-->
            <!--                            oninput="value=value.replace(/[^\d.]/g, '')"-->
            <!--                            :disabled="!form.dataVolumeAlarmCheck"-->
            <!--                            v-model="form.dataVolumeAlarmHour"-->
            <!--                            style="width: 60px;"-->
            <!--                            size="mini"-->
            <!--                        ></el-input>&nbsp;小时，数据流量未达到-->
            当天数据流量未达到
            <el-input
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="!form.dataVolumeAlarmCheck"
              v-model="form.dataVolumeAlarmSum"
              style="width: 100px"
              size="mini"
            ></el-input
            >&nbsp;条，则告警
          </div>
          <div class="no-checkbox lineheight32">
            警告级别
            <el-select
              v-model="form.dataVolumeAlarmLevel"
              style="width: 100px; margin: 0 10px"
              :disabled="!form.dataVolumeAlarmCheck"
              size="mini"
            >
              <el-option
                v-for="item in alarmLevelList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Search as ElIconSearch,
} from '@element-plus/icons'
import { getDataSumMonitor } from '@/api/dataUpdate/dataUpdate'
import {
  getGeneralSetting,
  saveOrUpdateGeneralSetting,
} from '@/api/resourceManage/generalManage'
import { checkIsNull } from '@/utils/index'
export default {
  data() {
    return {
      loadingTree: false,
      isChange: false,
      filterText: '',
      treeData: [],
      currentNodeValue: '',
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      alarmLevelList: [
        {
          label: '一般',
          value: '0',
        },
        {
          label: '警告',
          value: '1',
        },
        {
          label: '严重',
          value: '2',
        },
      ],
      firstData: {
        settingTache: [],
        acceptCheck: false, // 数据接入选择框
        processCheck: false, // 数据处理选择框
        storageCheck: false, // 数据入库选择框
        abnormalDataAlarmCheck: false, // 异常数据告警阈值选择框
        dataJitterAlarmCheck: false, // 数据抖动告警阈值选择框
        dataVolumeAlarmCheck: false, // 数据流量告警阈值选择框
        abnormalDataAlarmNum: '', // 异常数据告警（条数）
        abnormalDataAlarmLevel: '0', // 异常数据告警（级别）
        dataJitterAlarmYiban: '', // 数据抖动告警（一般阈值）
        dataJitterAlarmJinggao: '', // 数据抖动告警（警告阈值）
        dataJitterAlarmYanzhong: '', // 数据抖动告警（严重阈值）
        dataVolumeAlarmHour: '', // 数据流量告警（小时）
        dataVolumeAlarmSum: '', // 数据流量告警（条数）
        dataVolumeAlarmLevel: '0', // 数据流量告警（级别）
      },
      form: {
        settingTache: [],
        acceptCheck: false, // 数据接入选择框
        processCheck: false, // 数据处理选择框
        storageCheck: false, // 数据入库选择框
        abnormalDataAlarmCheck: false, // 异常数据告警阈值选择框
        dataJitterAlarmCheck: false, // 数据抖动告警阈值选择框
        dataVolumeAlarmCheck: false, // 数据流量告警阈值选择框
        abnormalDataAlarmNum: '', // 异常数据告警（条数）
        abnormalDataAlarmLevel: '0', // 异常数据告警（级别）
        dataJitterAlarmYiban: '', // 数据抖动告警（一般阈值）
        dataJitterAlarmJinggao: '', // 数据抖动告警（警告阈值）
        dataJitterAlarmYanzhong: '', // 数据抖动告警（严重阈值）
        dataVolumeAlarmHour: '', // 数据流量告警（小时）
        dataVolumeAlarmSum: '', // 数据流量告警（条数）
        dataVolumeAlarmLevel: '0', // 数据流量告警（级别）
      },
      ElIconSearch,
    }
  },
  components: {
    ElIconQuestion,
  },
  name: 'dataVolumeMonitorSetting',
  created() {
    this.getDataSumMonitor()
  },
  watch: {
    form: {
      handler(val, oldVal) {
        const isEqal = this.isObjectValueEqal(val, this.firstData)
        this.isChange = !isEqal
        this.$emit('showModel', !isEqal)
      },
      deep: true,
    },
  },
  methods: {
    // 获取左侧树、页面顶部卡片数据值
    getDataSumMonitor(val) {
      this.loadingTree = true
      let params = {
        searchName: val || '',
      }
      return new Promise((resolve, reject) => {
        getDataSumMonitor(params)
          .then((response) => {
            this.treeData = (response.data && response.data.leftTree) || []
            // 默认选中tree中第一条数据
            if (
              this.treeData.length > 0 &&
              this.treeData[0].children &&
              this.treeData[0].children.length > 0
            ) {
              this.$nextTick(() => {
                this.$refs.nodeTree.setCurrentKey(
                  this.treeData[0].children[0].value
                )
                this.getSetting(this.treeData[0].children[0].value)
              })
            }

            this.loadingTree = false
          })
          .catch(() => {
            this.loadingTree = false
          })
      })
    },
    getSetting(currentNodeValue) {
      // 保存选择的当前表名
      this.currentNodeValue = currentNodeValue
      this.loading = true
      let params = {
        parentId: 'dataVolumeMonitor',
        name: currentNodeValue,
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            this.loading = false
            this.form = response.data
            this.firstData = JSON.parse(JSON.stringify(response.data))
          })
          .catch((error) => {
            if (error.response.status === 0 || error.response.status === 2) {
              this.initForm()
            }
            this.loading = false
            reject(error)
          })
      })
    },
    saveSetting() {
      if (checkIsNull(this.currentNodeValue)) {
        this.$message({
          type: 'warning',
          message: '表名不能为空，请选择一条数据后保存配置!',
        })
        return
      }
      let dataVolumeMonitorSetting = this.form

      let params = {
        parentId: 'dataVolumeMonitor',
        name: this.currentNodeValue,
        treeType: 3,
        isActive: 1,
        dataVolumeMonitorSetting: dataVolumeMonitorSetting,
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateGeneralSetting(params)
          .then(() => {
            this.$message({
              type: 'success',
              message: '保存成功',
            })
            this.isChange = false
            this.firstData = {
              ...dataVolumeMonitorSetting,
            }
            this.$emit('showModel', false)
            resolve()
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
    initForm() {
      this.$refs.form && this.$refs.form.clearValidate()
      this.form = {
        settingTache: [],
        acceptCheck: false, // 数据接入选择框
        processCheck: false, // 数据处理选择框
        storageCheck: false, // 数据入库选择框
        abnormalDataAlarmCheck: false, // 异常数据告警阈值选择框
        dataJitterAlarmCheck: false, // 数据抖动告警阈值选择框
        dataVolumeAlarmCheck: false, // 数据流量告警阈值选择框
        abnormalDataAlarmNum: '', // 异常数据告警（条数）
        abnormalDataAlarmLevel: '0', // 异常数据告警（级别）
        dataJitterAlarmYiban: '', // 数据抖动告警（一般阈值）
        dataJitterAlarmJinggao: '', // 数据抖动告警（警告阈值）
        dataJitterAlarmYanzhong: '', // 数据抖动告警（严重阈值）
        dataVolumeAlarmHour: '', // 数据流量告警（小时）
        dataVolumeAlarmSum: '', // 数据流量告警（条数）
        dataVolumeAlarmLevel: '0', // 数据流量告警（级别）
      }
    },
    initSetting() {
      this.form = { ...this.firstData }
    },
    // 左侧树搜索
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    searchVal() {
      // this.$refs.nodeTree.filter(this.filterText);
      this.getDataSumMonitor(this.filterText)
    },
    handleNodeClick(data) {
      // 如果点击不是具体表名，则不往下走
      if (!data.children || data.children.length != 0) return
      if (this.currentNodeValue != data.value) {
        this.beforeLeaveIsSave(data.value)
      } else {
        this.getSetting(data.value)
      }
    },
    beforeLeaveIsSave(currentNodeValue) {
      this.$confirm('是否保存当前表的配置？', '提示', {
        confirmButtonText: '保存',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then((res) => {
          this.saveSetting()
          this.getSetting(currentNodeValue)
        })
        .catch((err) => {
          this.$message({
            type: 'info',
            message: '已取消保存',
          })
          this.getSetting(currentNodeValue)
        })
        .then((res) => {
          this.isChange = false
        })
    },
    changeDataAccess(val) {
      this.form.acceptCheck = val
    },
    changeProcessCheck(val) {
      this.form.processCheck = val
    },
    changeStorageCheck(val) {
      this.form.storageCheck = val
    },
    isObjectValueEqal(formData, firData) {
      if (checkIsNull(firData)) return false
      let aProps = Object.getOwnPropertyNames(formData)
      let bProps = Object.getOwnPropertyNames(firData)

      if (!aProps) {
        return false
      }
      if (!bProps) {
        return false
      }
      if (aProps.length !== bProps.length) {
        return false
      }

      for (let i = 0; i < aProps.length; i++) {
        let propName = aProps[i]
        let propA = formData[propName]
        let propB = firData[propName]
        if (propName == '__ob__') {
          //排除__ob__的属性
          continue
        }
        // propA 为string  propB为number  不能使用 !==
        if (propA != propB) {
          return false
        }
      }
      return true
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.page {
  height: 100%;
  display: flex;
  font-size: 12px;
  background-color: #ebeef7;
  .contain {
    width: calc(100% - 230px);
    padding: 15px 0 0 15px;
    border-radius: 3px;
    border: 1px solid #eee;
    height: 100%;
  }
  .main-content {
    background-color: #fafafa;
    overflow: hidden;
    height: 100%;
    .form-title {
      height: 32px;
      line-height: 32px;
      color: #141736;
      font-size: 16px;
      font-weight: bold;
      vertical-align: middle;
      margin-left: 24px;
      margin-top: 15px;
      &::before {
        content: '';
        width: 3px;
        height: 16px;
        background-color: #00c2de;
        display: inline-block;
        vertical-align: middle;
        margin-right: 8px;
      }
    }
    .form-label {
      font-size: 14px;
      height: 32px;
      line-height: 32px;
      color: #141736;
      font-weight: bold;
      vertical-align: middle;
    }
    .have-checkbox {
      margin-left: 30px;
    }
    .no-checkbox {
      margin-left: 50px;
    }
    .form-value {
      font-size: 14px;
      margin-left: 64px;
      height: 48px;
      line-height: 48px;
    }
    .lineheight32 {
      font-size: 14px;
      height: 36px;
      line-height: 36px;
    }
    .el-input__inner {
      height: 24px;
      padding: 10px;
    }

    :deep(.el-form-item__error){
      top: 90%;
      padding-top: 0px;
      white-space: nowrap;
    }
  }
  .tree-bar {
    width: 230px;
    height: 100%;
    padding-top: 26px;
    background-color: #fafafa;
    font-size: 14px;
    .top-search {
      margin: 0 10px 10px 10px;
    }
    .custom-tree {
      height: calc(100% - 42px);
    }
  }
}

.saveSetting {
  height: 32px;
  line-height: 22px;
  padding: 5px 20px;
  position: absolute;
  right: 20px;
}
</style>
