<template>
  <div class="rank-div">
    <div class="title">大存储量数据排行榜</div>
    <div class="rank-table rank-table-header">
      <table border="0" cellpadding="0" cellspacing="0">
        <tbody>
          <tr>
            <td>
              <span v-if="version == 'tgj'">数据中文名</span>
              <span>数据名称</span>
            </td>
            <td>
              <span v-if="version == 'gxzd'">物理表名</span>
              <span v-else>数据量(亿条)</span>
            </td>
            <td>
              <span v-if="version == 'gxzd'">数据量(亿条)</span>
              <span v-else>存储大小(TB)</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="rank-table rank-table-body">
      <table border="0" cellpadding="0" cellspacing="0">
        <tbody>
          <tr v-for="(item, index) in detailData" :key="index">
            <td>
              <span v-bind:title="item.tableNameCh">{{
                item.tableNameCh
              }}</span>
            </td>
            <td :class="version == 'gxzd' ? '' : 'fc'">
              <span v-if="version == 'gxzd'" v-bind:title="item.tableNameEn">{{
                item.tableNameEn
              }}</span>
              <span v-else v-bind:title="item.tableCountStr">{{
                item.tableCount
              }}</span>
            </td>
            <td class="fc">
              <span
                v-if="version == 'gxzd'"
                v-bind:title="item.tableCountStr"
                >{{ item.tableCount }}</span
              >
              <span else v-bind:title="item.tableSizeStr">{{
                item.tableSize
              }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StorageRank',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      detailData: [],
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      // 接口数据
      if (null != newVal && null != newVal.largeStorageDataList) {
        this.detailData = newVal.largeStorageDataList
        let len = this.detailData.length
        if (len > 8) {
          this.detailData = this.detailData.slice(0, 8)
        } else if (len < 8) {
          for (let i = 0; i < 8 - len; i++) {
            let emptyObj = {}
            this.detailData.push(emptyObj)
          }
        }
      }
    },
  },
  created() {},
  methods: {
    // 字体大小
    fontSize(res) {
      let clientWidth =
        window.innerWidth ||
        document.documentElement.clientWidth ||
        document.body.clientWidth
      if (!clientWidth) return
      let fontSize = 100 * (clientWidth / 1920)
      return res * fontSize
    },
  },
}
</script>

<style lang="scss" scoped>
.rank-div {
  width: 100%;
  height: 4rem;
  font-size: 0.175rem;
  position: relative;
  padding: 0rem 0.3rem;
  .title {
    height: 0.6rem;
    padding-left: 0.338rem;
    font-family: MicrosoftYaHei;
    font-size: 0.225rem;
    font-weight: normal;
    font-stretch: normal;
    line-height: 0.6rem;
    letter-spacing: 0rem;
    color: #ffffff;
    background: url(~@/assets/assetsbigscreen_images/title-rank.png) no-repeat
      center left;
  }
  .rank-table {
    table {
      width: 100%;
      border: solid 0.013rem rgba(26, 165, 245, 0.52);
      td {
        width: 33.3333%;
        padding-left: 0.133333rem;
        font-family: MicrosoftYaHei;
        font-size: 0.2rem;
        line-height: 0.3rem;
        color: #e0e6fb;
        text-align: center;
        text-overflow: ellipsis;
        display: inline-block;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }
  .rank-table-header {
    table {
      /*background-color: #082a65;*/
      /*opacity: 0.28;*/
      background-color: rgba(8, 42, 101, 0.28);
      border-bottom: none;
      margin-top: 0.138rem;
      tr {
        height: 0.4rem;
        line-height: 0.4rem;
        vertical-align: middle;
      }
      td {
        color: #4da5ff;
      }
    }
  }
  .rank-table-body {
    height: 2.9rem;
    overflow-y: auto;
    table {
      border-top: 1px solid rgba(10, 53, 128, 0.96);
      td {
        height: 0.35rem;
        line-height: 0.35rem;
      }
      td.fc {
        font-family: MicrosoftYaHei-Bold;
        font-size: 0.2rem;
        color: #ff9e02;
      }
      tr:nth-child(odd) {
        /*background-color: rgba(35, 41, 203, 0.18)*/
      }
      tr:nth-child(even) {
        background-color: rgba(38, 71, 158, 0.28);
      }
    }
  }
}
</style>
