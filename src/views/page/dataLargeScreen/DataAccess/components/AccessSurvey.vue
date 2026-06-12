<template>
  <div class="detail-box">
    <div class="table">
      <table border="0" cellpadding="0" cellspacing="0" class="table-header">
        <tbody>
          <tr>
            <td>
              <span>数据状态</span>
            </td>
            <td>
              <span>种类个数</span>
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
            <td class="title">
              <span>{{ item.dataName }}</span>
            </td>
            <td>
              <span>{{ item.typeCount }}</span>
            </td>
            <td>
              <span v-if="item.todayUpdateCount > 0" style="color: #1dd3d5"
                >+{{ item.todayUpdateCount }}</span
              >
              <span
                v-else-if="item.todayUpdateCount < 0"
                style="color: #d88d22"
                >{{ item.todayUpdateCount }}</span
              >
              <span v-else-if="item.todayUpdateCount == 0">{{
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
import { getDataAccessSurvey } from '@/api/dataBigscreen'
export default {
  name: 'AccessSurvey',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      listData: [
        // {
        //   dataName: "接入数据",
        //   typeCount: 10,
        //   todayUpdateCount: 20,
        //   recentUpdateCount: 100
        // },
        // {
        //   dataName: "总队下发",
        //   typeCount: 5,
        //   todayUpdateCount: 0,
        //   recentUpdateCount: 73
        // },
        // {
        //   dataName: "在更数据",
        //   typeCount: 23,
        //   todayUpdateCount: -33,
        //   recentUpdateCount: -273
        // },
        // {
        //   dataName: "停更数据",
        //   typeCount: 0,
        //   todayUpdateCount: 20,
        //   recentUpdateCount: 23
        // }
      ],
      areaFormType: window.areaFormType,
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getDataAccessSurvey() {
      getDataAccessSurvey()
        .then((response) => {
          if (this.areaFormType == '省厅') {
            var dataResult = response.data
            dataResult.forEach((element, index) => {
              if (element.dataName == '总队下发') {
                dataResult.splice(index, 1)
              }
            })
            this.listData = dataResult
          } else {
            this.listData = response.data
          }
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getDataAccessSurvey()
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
      this.getDataAccessSurvey()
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
  height: 2rem;
  color: #c7cedf;
  font-size: 0.21rem;
  table {
    width: 100%;
    td {
      width: 33.3%;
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

<style lang="scss">
.my-message-class {
  font-size: 0.233333rem;
  i {
    font-size: 0.266667rem;
  }
}
</style>
