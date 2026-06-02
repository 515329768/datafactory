<template>
  <div class="reconciliation-detail">
    <div class="reconciliation-cont">
      <div class="bill-cont provider-cont">
        <div class="bill-title">数据提供方对账单</div>
        <div class="bill-detail provider-detail">
          <div class="bill-item mb-m">
            <label>数据名称：</label><span>{{ provider.sjzymc }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据提供方对账单编号：</label
            ><span>{{ provider.sjtgfDzdbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据资源编号：</label><span>{{ provider.bzsjxjbm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据条数：</label>
            <span v-if="provider.sjts === acceptor.sjts">{{
              provider.sjts
            }}</span>
            <span v-else style="color: red">{{ provider.sjts }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据大小：</label>
            <span>{{ provider.sjDzwjdx }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据校验值：</label>
            <span v-if="provider.sjjyz === acceptor.sjjyz">{{
              provider.sjjyz
            }}</span>
            <span v-else style="color: red">{{ provider.sjjyz }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据校验算法名称：</label>
            <span v-if="provider.sjjysfmc === acceptor.sjjysfmc">{{
              provider.sjjysfmc
            }}</span>
            <span v-else style="color: red">{{ provider.sjjysfmc }}</span>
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
            <label>上次失败账单号：</label><span>{{ provider.scsbDzdbh }}</span>
          </div>

          <div v-if="provider.dzffdm === 3" class="bill-item mb-m">
            <label>对账条件：</label><span>{{ provider.checkCondition }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>发送时间：</label><span>{{ provider.scsjRqsj }}</span>
          </div>
          <!-- <div class="bill-item mb-m"><label>对账单类型：</label><span>数据提供方对账</span></div> -->
          <div class="bill-item mb-m">
            <label>数据管理员：</label><span>{{ provider.sjtgfglyXm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>管理员联系电话：</label
            ><span>{{ provider.sjtgfglyLxdh }}</span>
          </div>
        </div>
      </div>
      <div class="bill-cont accessor-cont" v-bind:class="detailsClass()">
        <div class="bill-title">数据接入方对账单</div>
        <div class="bill-detail accessor-detail">
          <div class="bill-item mb-m">
            <label>数据名称：</label><span>{{ acceptor.sjzymc }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据接入方对账单编号：</label
            ><span>{{ acceptor.sjjrfDzdbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据资源编号：</label><span>{{ acceptor.bzsjxjbm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据条数：</label>
            <span v-if="provider.sjts === acceptor.sjts">{{
              acceptor.sjts
            }}</span>
            <span v-else style="color: red">{{ acceptor.sjts }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据大小：</label>
            <span>{{ acceptor.sjDzwjdx }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据校验值：</label>
            <span v-if="provider.sjjyz === acceptor.sjjyz">{{
              acceptor.sjjyz
            }}</span>
            <span v-else style="color: red">{{ acceptor.sjjyz }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据校验算法名称：</label>
            <span v-if="provider.sjjysfmc === acceptor.sjjysfmc">{{
              acceptor.sjjysfmc
            }}</span>
            <span v-else style="color: red">{{ acceptor.sjjysfmc }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据起始编号：</label>
            <span>{{ acceptor.sjqsbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据结束编号：</label>
            <span>{{ acceptor.sjjwbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>数据来源存储位置：</label>
            <span>{{ acceptor.sjjswzJyqk }}</span>
          </div>

          <div class="bill-item mb-m">
            <label>上次失败账单号：</label><span>{{ acceptor.scsbDzdbh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>发送时间：</label><span>{{ acceptor.scsjRqsj }}</span>
          </div>
          <!-- <div class="bill-item mb-m"><label>对账单类型：</label><span>数据接入方对账</span></div> -->
          <div class="bill-item mb-m">
            <label>数据管理员：</label><span>{{ acceptor.sjjrfglyXm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>管理员联系电话：</label
            ><span>{{ acceptor.sjjrfglyLxdh }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>对账结果描述：</label><span>{{ acceptor.dzjgJyqk }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>账单状态：</label>
            <span v-if="acceptor.dzdztdm == 0">未对账</span>
            <span v-else-if="acceptor.dzdztdm == 1" style="color: green"
              >对账成功</span
            >
            <span v-else-if="acceptor.dzdztdm == 2" style="color: red"
              >对账失败</span
            >
            <span v-else-if="acceptor.dzdztdm == 3">已销账</span>
            <span v-else>{{ acceptor.dzdztdm }}</span>
          </div>
          <div class="bill-item mb-m">
            <label>对账方法：</label>
            <span v-if="acceptor.dzffdm == 1">即时对账</span>
            <span v-else-if="acceptor.dzffdm == 2">定时对账</span>
            <span v-else-if="acceptor.dzffdm == 3">盘点对账</span>
            <span v-else>{{ acceptor.dzffdm }}</span>
          </div>
          <!-- <div v-if="acceptor.dzffdm === 3" class="bill-item mb-m"><label>对账条件：</label><span>{{acceptor.checkCondition}}</span></div> -->
          <div class="bill-item mb-m">
            <label>对账时间：</label><span>{{ acceptor.dzsjRqsj }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'billModel',
  props: {
    modelTitle: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      fingerprintShow: true,
      // billTache: 0,
      // billType: 0,
      buttonName: '上一页',
      acceptor: {},
      provider: {},
    }
  },
  methods: {
    previousPage() {
      this.buttonName = '上一页'
      this.$emit('billModelPreviousPage')
    },
    nextPage() {
      this.buttonName = '下一页'
      this.$emit('billModelNextPage')
    },
    setDataMessage(acceptorMap, provider) {
      // this.billTache = billTache;
      // this.billType = billType;
      this.acceptor = acceptorMap
      this.provider = provider
    },
    // 根据对账的结果返回不同的图片样式详情
    detailsClass() {
      if (this.acceptor.dzdztdm === 0) {
        return 'unreconciled'
      } else if (this.acceptor.dzdztdm === 1) {
        return 'reconciliationSuccess'
      } else if (this.acceptor.dzdztdm === 2) {
        return 'reconciliationError'
      } else if (this.acceptor.dzdztdm === 3) {
        return 'reconciliationEnd'
      } else {
        return ''
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/sass-variables.scss';
$bill-red: #f47171;
$bill-blue: #3aa6f9;
.reconciliation-detail {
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
  .reconciliation-cont {
    display: flex;
    flex: 1;
    .bill-cont {
      border: 1px solid;
      border-top: 5px solid;
      width: 50%;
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
        border-right: 0;
        background: rgba(253, 236, 236, 0.2);
        .bill-title {
          color: $bill-red;
          background: url(../../../../assets/image/red-dashed.png) no-repeat
            center bottom;
        }
      }
      &.accessor-cont {
        border-color: $bill-blue;
        position: relative;
        background: rgba(236, 247, 253, 0.2);
        &.unreconciled {
          &:before {
            content: url(../../../../assets/image/unreconciled.png);
            position: absolute;
            left: -55px;
            top: 10px;
          }
        }
        &.reconciliationSuccess {
          &:before {
            content: url(../../../../assets/image/reconciliationSuccess.png);
            position: absolute;
            left: -55px;
            top: 10px;
          }
        }
        &.reconciliationError {
          &:before {
            content: url(../../../../assets/image/reconciliationError.png);
            position: absolute;
            left: -55px;
            top: 10px;
          }
        }
        &.reconciliationEnd {
          &:before {
            content: url(../../../../assets/image/reconciliationEnd.png);
            position: absolute;
            left: -55px;
            top: 10px;
          }
        }
        &:before {
          content: url(../../../../assets/image/VS.png);
          position: absolute;
          left: -20px;
          top: 10px;
        }
        .bill-title {
          color: $bill-blue;
          background: url(../../../../assets/image/blue-dashed.png) no-repeat
            center bottom;
        }
      }
    }
  }
}
</style>
