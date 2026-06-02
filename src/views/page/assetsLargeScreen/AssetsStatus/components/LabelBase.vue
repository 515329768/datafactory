<template>
  <div class="label-base">
    <div class="content">
      <div class="item">
        <div v-bind:title="labelProperty.labelTypes + '种'" class="type">
          {{ labelProperty.labelTypes }}种
        </div>
        <h5>标签种类</h5>
      </div>
      <div class="item">
        <div v-bind:title="labelProperty.labelTableNumbersStr" class="count">
          {{ labelProperty.labelTableNumbersStr }}
        </div>
        <h5>标签数据量</h5>
      </div>
    </div>
    <div class="hot">
      <div class="title-row">
        <h6 class="title">使用热度</h6>
      </div>
      <table border="0" cellpadding="0" cellspacing="0" class="table-body">
        <tbody>
          <tr v-for="(item, index) in labelUseHeatList" :key="index">
            <td style="width: 0.688rem; margin-right: 0.213rem">
              <span v-bind:title="item.labelName">{{ item.labelName }}</span>
            </td>
            <td class="bar">
              <div class="barDiv">
                <img
                  v-for="i of 13"
                  v-if="i <= item.left"
                  :class="leftClass(index)"
                  src=""
                  alt=""
                />
                <img
                  v-for="i of 13"
                  v-if="i <= item.right"
                  class="rightPic"
                  src=""
                  alt=""
                />
              </div>
            </td>
            <td>
              <span v-bind:title="item.labelTableNumbers">{{
                item.labelTableNumbers
              }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="clearfix"></div>
  </div>
</template>

<script>
export default {
  name: 'LabelBase',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      options: [],
      hotEchart: null,
      labelProperty: {
        labelTableNumbers: 0,
        labelTypes: 0,
        labelTableNumbersStr: '0条',
      },
      labelUseHeatList: [],
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        this.labelProperty = newVal.labelProperty
        if (null != newVal.labelProperty) {
          this.labelUseHeatList = newVal.labelProperty.labelUseHeatList
          if (this.labelUseHeatList.length > 0) {
            let max = this.labelUseHeatList[0].labelTableNumbers
            if (max != 0) {
              let avg = max / 13
              for (let i = 0; i < this.labelUseHeatList.length; i++) {
                let num = Math.round(
                  this.labelUseHeatList[i].labelTableNumbers / avg
                )
                this.labelUseHeatList[i].left = num
                this.labelUseHeatList[i].right = 13 - num
              }
            }
          }
        }
      }
    },
  },
  mounted() {},
  methods: {
    // 图表颜色
    leftClass(index) {
      index = index % 5
      return 'leftPic' + index
    },
  },
}
</script>

<style lang="scss" scoped>
.label-base {
  width: 100%;
  height: 100%;
  padding-left: 0.3rem;
  .content {
    float: left;
    margin-right: 0.5rem;
    .item > div {
      width: 1rem;
      height: 1rem;
      text-align: center;
      font-family: MicrosoftYaHei-Bold;
      font-size: 0.175rem;
      font-weight: normal;
      line-height: 0.375rem;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    div.type {
      color: #00f0ff;
      background: url(~@/assets/assetsbigscreen_images/label-type.png) no-repeat
        center;
      background-size: 100% 100%;
    }
    div.count {
      color: #ffd200;
      background: url(~@/assets/assetsbigscreen_images/label-count.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    h5 {
      font-family: MicrosoftYaHei;
      font-size: 0.175rem;
      font-weight: normal;
      line-height: 0.375rem;
      color: #ffffff;
      margin: 0;
      text-align: center;
    }
  }
  .hot {
    float: left;
    width: 3.825rem;
    height: 2.5rem;
    font-size: 0.175rem;
    .title-row {
      padding-left: 0.125rem;
      margin-bottom: 0.175rem;
      background: url(~@/assets/assetsbigscreen_images/split.png) no-repeat
        center left;
    }
    h6 {
      font-family: MicrosoftYaHei;
      font-weight: normal;
      line-height: 0.475rem;
      color: #ffffff;
      margin: 0;
    }
    .table-body {
      height: 2.2rem;
      tr {
        height: 0.4rem;
        line-height: 0.251rem;
        vertical-align: middle;
      }
      td {
        padding: 0 0.05rem;
        text-overflow: ellipsis;
        display: inline-block;
        vertical-align: middle;
        font-family: MicrosoftYaHei;
        color: #ffffff;
        overflow: hidden;
        white-space: nowrap;
      }
      .barDiv {
        border: 0.013rem solid rgba(255, 255, 255, 0.1);
        padding-left: 0.075rem;
        margin-right: 0.113rem;
        border-radius: 0.075rem;
        vertical-align: middle;
        text-align: center;
      }
      .leftPic0 {
        vertical-align: middle;
        margin-right: 0.075rem;
        content: url('~@/assets/assetsbigscreen_images/bar1.png');
      }
      .leftPic1 {
        vertical-align: middle;
        margin-right: 0.075rem;
        content: url('~@/assets/assetsbigscreen_images/bar2.png');
      }
      .leftPic2 {
        vertical-align: middle;
        margin-right: 0.075rem;
        content: url('~@/assets/assetsbigscreen_images/bar3.png');
      }
      .leftPic3 {
        vertical-align: middle;
        margin-right: 0.075rem;
        content: url('~@/assets/assetsbigscreen_images/bar4.png');
      }
      .leftPic4 {
        vertical-align: middle;
        margin-right: 0.075rem;
        content: url('~@/assets/assetsbigscreen_images/bar5.png');
      }
      .rightPic {
        vertical-align: middle;
        margin-right: 0.075rem;
        content: url('~@/assets/assetsbigscreen_images/bar0.png');
      }
    }
  }
}
</style>
