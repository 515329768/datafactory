<template>
  <div class="distribute-detail">
    <div class="distribute-cont">
      <div class="bill-cont provider-cont">
        <div class="bill-title">数据分发盘点账单</div>
        <div class="bill-detail provider-detail">
          <div class="bill-item mb-m">
            <label>数据名称：</label><span>{{ provider.sjzyzwmc }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>分发对账单编号：</label
            ><span>{{ provider.sjtgfDzdbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据资源编号：</label><span>{{ provider.bzsjxjbm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据条数：</label>
            <span>{{ provider.sjts }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据起始编号：</label>
            <span> {{ provider.sjqsbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据结束编号：</label>
            <span>{{ provider.sjjwbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据来源存储位置：</label>
            <span>{{ provider.sjjswzJyqk }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>对账要求时间范围开始时间：</label>
            <span>{{ provider.dzyqsjfwKssj }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>对账要求时间范围结束时间：</label>
            <span>{{ provider.dzyqsjfwJssj }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据电子文件大小：</label>
            <span>{{ provider.sjDzwjdx }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据校验值：</label>
            <span>{{ provider.sjjyz }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据校验算法名称：</label>
            <span>{{ provider.sjjysfmc }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>上次失败账单号：</label><span>{{ provider.scsbDzdbh }}</span>
          </div>
          <div v-if="provider.dzffdm === 3" class="bill-item mb-m">
            <label>对账条件：</label><span>{{ provider.checkCondition }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>生成时间：</label><span>{{ provider.scsjRqsj }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据管理员：</label><span>{{ provider.sjtgfglyXm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>管理员联系电话：</label
            ><span>{{ provider.sjtgfglyLxdh }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'distributeBill',
  props: {
    modelTitle: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      fingerprintShow: true,
      provider: {},
    }
  },
  methods: {
    setDataMessage(provider) {
      this.provider = provider
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/sass-variables.scss';
$bill-red: #f47171;
$bill-blue: #3aa6f9;
.distribute-detail {
  .handle-btns {
    margin-top: -10px;
    padding: 0px 0px 5px 0;
    .handle-btn {
      width: 40px;
      height: 32px;
      padding: 6px 6px;
      @include transitionBorder;
      border-radius: 2px;
      &.active {
        @include transitionBg;
        border-radius: 2px;
      }
      &:hover {
        @include transitionBg;
        border-radius: 2px;
      }
    }
  }
  .distribute-cont {
    display: flex;
    flex: 1;
    .bill-cont {
      border: 1px solid;
      border-top: 5px solid;
      width: 100%;
      padding: 0 10px;
      .bill-title {
        font-size: 20px;
        font-weight: bold;
        text-align: center;
        padding: 16px 0;
      }
      .bill-detail {
        padding: 15px 0;
        .bill-item {
          font-size: 12px;
          label {
            display: inline-block;
            font-weight: normal;
            width: 35%;
            text-align: right;
          }
          span {
            width: 65%;
            display: inline-block;
            word-break: break-all;
            word-wrap: break-word;
            white-space: pre-wrap !important;
          }
        }
      }
      &.provider-cont {
        border-color: $bill-red;
        background: rgba(253, 236, 236, 0.2);
        .bill-title {
          color: $bill-red;
          background: url(../../../../assets/image/red-dashed.png) no-repeat
            center bottom;
        }
      }
    }
  }
}
</style>
