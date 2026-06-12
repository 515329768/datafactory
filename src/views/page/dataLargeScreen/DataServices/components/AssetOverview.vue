<template>
  <div class="detail-box">
    <div class="table">
      <table border="0" cellpadding="0" cellspacing="0" class="table-header">
        <tbody>
          <tr>
            <td>
              <span>资产类型</span>
            </td>
            <td>
              <span>数量</span>
            </td>
            <td>
              <span>今日增量</span>
            </td>
          </tr>
        </tbody>
      </table>
      <table border="0" cellpadding="0" cellspacing="0" class="table-body">
        <tbody>
          <tr v-for="(item, index) in listData" :key="index">
            <td class="title" style="color: #1788f1">
              <span>{{ item.TYPENAME }}</span>
            </td>
            <td>
              <span>{{ item.COUNT }}</span>
            </td>
            <td>
              <span v-if="Number(item.NEWCOUNT) > 0" style="color: #1dd3d5"
                >+{{ item.NEWCOUNT }}</span
              >
              <span
                v-else-if="Number(item.NEWCOUNT) < 0"
                style="color: #d88d22"
                >{{ item.NEWCOUNT }}</span
              >
              <span v-else-if="Number(item.NEWCOUNT) == 0">{{
                item.NEWCOUNT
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
import { getAssetOverView } from '@/api/dataBigscreen'
export default {
  name: 'AssetOverview',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      listData: [
        {
          TYPENAME: '数据资产',
          COUNT: 0,
          NEWCOUNT: 0,
        },
        {
          TYPENAME: '算法资产',
          COUNT: 0,
          NEWCOUNT: 0,
        },
        {
          TYPENAME: '模型资产',
          COUNT: 0,
          NEWCOUNT: 0,
        },
        {
          TYPENAME: '应用资产',
          COUNT: 0,
          NEWCOUNT: 0,
        },
      ],
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getAssetOverView() {
      return new Promise((resolve, reject) => {
        getAssetOverView()
          .then((response) => {
            this.listData = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getAssetOverView()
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
      this.getAssetOverView()
    }
  },
  mounted() {},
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
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  width: 92%;
  color: #c7cedf;
  font-size: 0.21rem;
  margin: 0 4%;
  table {
    width: 100%;
    td {
      width: 33.33%;
      line-height: 0.433333rem;
      padding-left: 0.133333rem;
      text-overflow: ellipsis;
      display: inline-block;
      white-space: nowrap;
    }
    &.table-header {
      color: #3978b8; /*  */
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
