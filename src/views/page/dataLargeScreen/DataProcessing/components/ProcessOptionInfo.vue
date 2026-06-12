<template>
  <div class="detail-box">
    <div class="table">
      <table border="0" cellpadding="0" cellspacing="0" class="table-header">
        <tbody>
          <tr>
            <td>
              <span>数据类型</span>
            </td>
            <td>
              <span>个数</span>
            </td>
          </tr>
        </tbody>
      </table>
      <table border="0" cellpadding="0" cellspacing="0" class="table-body">
        <tbody>
          <tr v-for="(item, index) in listData" :key="index">
            <td class="title">
              <span>{{ item.dataName }}</span>
            </td>
            <td>
              <span>{{ item.typeCount }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getConfigInfoStatistics } from '@/api/dataBigscreen'
export default {
  name: 'ProcessOptionInfo',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      myInterval: null,
      myIntervalTime: null,
      listData: [
        {
          dataName: '源数据协议',
          typeCount: 0,
        },
      ],
    }
  },
  methods: {
    getConfigInfoStatistics() {
      getConfigInfoStatistics()
        .then((response) => {
          this.listData = response.data
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getConfigInfoStatistics()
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
  },
  created() {
    if (window.largeSreenSwitch) {
      this.getConfigInfoStatistics()
    }
  },
  mounted() {},
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  height: 1.6rem;
  color: #c7cedf;
  font-size: 0.21rem;
  table {
    width: 100%;
    td {
      width: 50%;
      line-height: 0.4rem;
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
      }
    }
  }
}
</style>
