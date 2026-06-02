<template>
  <div class="tabs-content">
    <el-button
      @click="saveSetting"
      class="saveSetting"
      size="small"
      type="primary"
      >保存</el-button
    >
    <el-tabs class="tabs" :before-leave="beforeLeave" v-model="activeName">
      <el-tab-pane
        v-for="item in tabsItems"
        :key="item.parentId"
        :lazy="true"
        :label="item.label"
        :name="item.parentId"
      >
        <component
          :ref="item.parentId"
          :is="item.parentId"
          :key="item.parentId"
          @showModel="stopChangeFlag"
          :parentName="item.label"
          :parentId="item.parentId"
          treeType="3"
          isActive="1"
        >
        </component>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import dataProperty from './components/dataAssets'
import dataQuality from './components/dataQuality'
import dataReconciliation from './components/dataReconciliation'
import dataRelation from './components/dataRelation'
import alarmPush from './components/warningPush'

export default {
  name: 'generalManage',
  components: {
    dataProperty,
    dataQuality,
    dataReconciliation,
    dataRelation,
    alarmPush,
  },
  data() {
    return {
      activeName: 'dataProperty',
      flag: false,
      routes: global.antRouter,

      tabsArr: [
        {
          label: '数据资产',
          parentId: 'dataProperty',
          id: 'dataAssets',
        },
        {
          label: '数据质量',
          parentId: 'dataQuality',
          id: 'dataQuality',
        },
        {
          label: '数据血缘',
          parentId: 'dataRelation',
          id: 'dataMap',
        },
        {
          label: '数据对账',
          parentId: 'dataReconciliation',
          id: 'billingAlarm',
        },
        {
          label: '告警推送',
          parentId: 'alarmPush',
          id: 'alarmCenter',
        },
      ], // id是跟路由对应，用于显示隐藏的  parentId跟后端模块存储和引入的模块名一致
    }
  },
  computed: {
    showObj() {
      return this.deepLeafFn(this.routes)
    },
    tabsItems() {
      const arr = this.tabsArr.filter((item) => {
        return this.showObj.get(item.id)
      })
      return arr
    },
  },
  methods: {
    deepLeafFn(organs) {
      const deepFn = (organs, obj) => {
        organs.forEach((item) => {
          if (item.hidden && obj.has(item.name)) {
            obj.set(item.name, false)
          }
          if (item.children && item.children.length > 0) {
            item.notLeaf = true
            deepFn(item.children, obj)
          }
        })
      }

      // alarmCenter:告警中心 dataMap:血缘管理 dataQuality：数据质量
      let obj = new Map()

      obj.set('alarmCenter', true)
      obj.set('dataMap', true)
      obj.set('dataQuality', true)
      obj.set('billingAlarm', true)
      obj.set('dataAssets', true)

      deepFn(organs, obj)

      const sItem = this.tabsArr.find((item) => {
        return obj.get(item.id)
      })

      this.activeName = sItem.parentId
      // activeName

      return obj
    },

    stopChangeFlag(flag) {
      this.flag = flag
    },
    saveSetting() {
      this.$refs[this.activeName][0].saveSetting()
    },
    beforeLeave(newName, oldName) {
      if (this.flag) {
        this.$confirm('离开后系统将不会保留您所做的更改！是否保存？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning',
        })
          .then(() => {
            this.$refs[oldName][0].saveSetting()
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消保存',
            })

            this.$refs[oldName] &&
              this.$refs[oldName].initSetting &&
              this.$refs[oldName].initSetting()
          })
          .then(() => {
            this.activeName = newName
            this.flag = false
          })
        return false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.tabs-content {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  overflow: hidden;
  .saveSetting {
    height: 32px;
    line-height: 22px;
    padding: 5px 15px;
    position: absolute;
    right: 30px;
    z-index: 2;
    top: 19px;
  }
}
.tabs {
  background-color: #fff;
  width: 100%;
  height: 100%;
}

.form-title {
  height: 32px;
  line-height: 32px;
  color: #141736;
  font-size: 16px;
  font-weight: bold;
  vertical-align: middle;
  margin-left: 24px;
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
/deep/ .el-tabs__nav-scroll {
  height: 40px;
  line-height: 40px;
  .el-tabs__item {
    height: 40px;
    line-height: 40px;
  }

  .el-tabs__active-bar {
    bottom: -8px;
  }

  .el-tabs--top .is-top :last-child {
    padding: 0 20px;
  }
  .el-tabs--top .is-top :nth-child(2) {
    padding: 0 20px;
  }
}
/deep/ .el-tabs__content {
  height: calc(100% - 35px);
  overflow-y: auto;
  .el-tab-pane {
    height: 100%;
  }
}

/deep/ .el-tabs__header {
  padding: 0 15px;
}
</style>
