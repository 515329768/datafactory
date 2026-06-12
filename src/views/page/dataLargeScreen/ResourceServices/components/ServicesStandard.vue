<template>
  <div class="detail-box">
    <div class="table">
      <table border="0" cellpadding="0" cellspacing="0" class="table-header">
        <tbody>
          <tr>
            <td>
              <span>配置个数</span>
            </td>
            <td>
              <span>数量</span>
            </td>
            <td>
              <span>今日更新</span>
            </td>
          </tr>
        </tbody>
      </table>
      <table border="0" cellpadding="0" cellspacing="0" class="table-body">
        <tbody>
          <tr v-for="(item, index) in listData" :key="index">
            <td
              class="title"
              style="color: #1788f1"
              @click="goToPage(item.dataName)"
            >
              <span>{{ item.dataName }}</span>
            </td>
            <td>
              <span>{{ item.dataCount }}</span>
            </td>
            <td>
              <span
                v-if="Number(item.todayUpdateCount) > 0"
                style="color: #1dd3d5"
                >+{{ item.todayUpdateCount }}</span
              >
              <span
                v-else-if="Number(item.todayUpdateCount) < 0"
                style="color: #d88d22"
                >{{ item.todayUpdateCount }}</span
              >
              <span v-else-if="Number(item.todayUpdateCount) == 0">{{
                item.todayUpdateCount
              }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getStandardStatistics } from '@/api/dataBigscreen'
export default {
  name: 'ServicesStandard',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      listData: [
        {
          dataName: '数据定义',
          dataCount: 30,
          todayUpdateCount: -32,
        },
        {
          dataName: '元素编码',
          dataCount: 3340,
          todayUpdateCount: 4343,
        },
        {
          dataName: '语义类型',
          dataCount: 3,
          todayUpdateCount: 0,
        },
        {
          dataName: '国标字典',
          dataCount: 3340,
          todayUpdateCount: -332,
        },
      ],
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getStandardStatistics() {
      getStandardStatistics()
        .then((response) => {
          this.listData = response.data
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getStandardStatistics()
        }, 1)
      }, this.myIntervalTime)
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: 'my-message-class',
      })
    },
    goToPage(dataName) {
      var link = ''
      var logTypeName = ''
      if (dataName == '数据定义') {
        // 数据定义
        link = '/governance/resourceManage'
        logTypeName = '数据定义'
      } else if (dataName == '元素编码') {
        // 元素编码
        link = '/governance/metadataDefineTableHtml'
        logTypeName = '元素集管理'
      } else if (dataName == '语义类型') {
        // 语义类型
        link = '/governance/semanticTableManageHtml'
        logTypeName = '语义管理'
      } else if (dataName == '国标字典') {
        // 国标字典
        link = '/governance/nationalCodeTableMonitor'
        logTypeName = '国标码表管理'
      }
      let hostVisit = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB
      window.open(
        hostVisit +
          '?src=' +
          encodeURIComponent(
            window.protocol + window.ipConfig.governaceIp + link
          ) +
          '&title=' +
          logTypeName
      )
    },
  },
  created() {
    if (window.largeSreenSwitch) {
      this.getStandardStatistics()
    }
  },
  mounted() {},
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000 * 60
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  width: 97%;
  color: #c7cedf;
  font-size: 0.21rem;
  table {
    width: 100%;
    td {
      width: 33.33%;
      line-height: 0.567rem;
      padding-left: 0.133333rem;
      text-overflow: ellipsis;
      display: inline-block;
      white-space: nowrap;
    }
    &.table-header {
      color: #3978b8;
      td {
        background: rgba($color: #082a65, $alpha: 0.28);
        border-bottom: 1px solid #0a3580;
      }
    }
    &.table-body {
      td {
        border-bottom: 1px dashed rgba($color: #0a3580, $alpha: 0.43);
        &.title {
          &:hover {
            cursor: pointer;
            color: rgb(31, 208, 215);
          }
        }
      }
    }
  }
}
</style>
