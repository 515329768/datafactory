<template>
  <div class="storage-div" :class="version == 'dz' ? 'padding-top-dz' : ''">
    <el-row class="row">
      <el-col :span="8">
        <div class="box online-box">
          <div class="WaterBall" id="getWaterBall-online"></div>
          <div class="count">
            <p v-if="version == 'dz'" class="f1">{{ realTimeLibrary.name }}</p>
            <p v-else class="f1">实时库</p>
            <p class="f2">
              <span class="fc">数据量：</span
              ><span
                class="f3"
                v-bind:title="realTimeLibrary.tableCount + '亿条'"
                >{{ realTimeLibrary.tableCount }}亿条</span
              >
            </p>
            <p class="f2">
              <span class="fc">已存储：</span
              ><span
                class="f3"
                v-bind:title="
                  realTimeLibrary.usedCapacity +
                  realTimeLibrary.usedCapacityUnit
                "
                >{{ realTimeLibrary.usedCapacity
                }}{{ realTimeLibrary.usedCapacityUnit }}</span
              >
            </p>
            <p class="f2">
              <span class="fc">总存储：</span
              ><span
                class="f3"
                v-bind:title="
                  realTimeLibrary.bareCapacity +
                  realTimeLibrary.bareCapacityUnit
                "
                >{{ realTimeLibrary.bareCapacity
                }}{{ realTimeLibrary.bareCapacityUnit }}</span
              >
            </p>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="box offline-box">
          <div class="WaterBall" id="getWaterBall-offline"></div>
          <div class="count">
            <p v-if="version == 'dz'" class="f1">{{ offlineLibrary.name }}</p>
            <p v-else class="f1">离线库</p>
            <p class="f2">
              <span class="fc">数据量：</span
              ><span
                class="f4"
                v-bind:title="offlineLibrary.tableCount + '亿条'"
                >{{ offlineLibrary.tableCount }}亿条</span
              >
            </p>
            <p class="f2">
              <span class="fc">已存储：</span
              ><span
                class="f4"
                v-bind:title="
                  offlineLibrary.usedCapacity + offlineLibrary.usedCapacityUnit
                "
                >{{ offlineLibrary.usedCapacity
                }}{{ offlineLibrary.usedCapacityUnit }}</span
              >
            </p>
            <p class="f2">
              <span class="fc">总存储：</span
              ><span
                class="f4"
                v-bind:title="
                  offlineLibrary.bareCapacity + offlineLibrary.bareCapacityUnit
                "
                >{{ offlineLibrary.bareCapacity
                }}{{ offlineLibrary.bareCapacityUnit }}</span
              >
            </p>
          </div>
        </div>
      </el-col>
      <el-col :span="8" v-if="unstructuredShow">
        <div class="box unstructured-box">
          <div class="WaterBall" id="getWaterBall-unstructured"></div>
          <div class="count">
            <p v-if="version == 'dz'" class="f1">
              {{ unstructuredLibrary.name }}
            </p>
            <p v-else class="f1">非结构化</p>
            <p v-if="version == 'dz'" class="f2">
              <span class="fc">文件数：</span
              ><span
                class="f5"
                v-bind:title="unstructuredLibrary.tableCount + '亿个'"
                >{{ unstructuredLibrary.tableCount }}亿个</span
              >
            </p>
            <p v-else class="f2">
              <span class="fc">数据量：</span
              ><span
                class="f5"
                v-bind:title="unstructuredLibrary.tableCount + '亿条'"
                >{{ unstructuredLibrary.tableCount }}亿条</span
              >
            </p>
            <p class="f2">
              <span class="fc">已存储：</span
              ><span
                class="f5"
                v-bind:title="
                  unstructuredLibrary.usedCapacity +
                  unstructuredLibrary.usedCapacityUnit
                "
                >{{ unstructuredLibrary.usedCapacity
                }}{{ unstructuredLibrary.usedCapacityUnit }}</span
              >
            </p>
            <p class="f2">
              <span class="fc">总存储：</span
              ><span
                class="f5"
                v-bind:title="
                  unstructuredLibrary.bareCapacity +
                  unstructuredLibrary.bareCapacityUnit
                "
                >{{ unstructuredLibrary.bareCapacity
                }}{{ unstructuredLibrary.bareCapacityUnit }}</span
              >
            </p>
          </div>
        </div>
      </el-col>
    </el-row>
    <div v-show="dialogVisible" class="dialog-div">
      <div class="dialog-title">资产详情</div>
      <div class="dialog-table dialog-table-header">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr>
              <td>
                <span>数据名称</span>
              </td>
              <td>
                <span>物理表名</span>
              </td>
              <td>
                <span>存储周期</span>
              </td>
              <td>
                <span>数据量(亿条)</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="dialog-table dialog-table-body">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr v-for="(item, index) in detailData" :key="index">
              <td>
                <span v-bind:title="item.c1">{{ item.c1 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c2">{{ item.c2 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c3">{{ item.c3 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c4">{{ item.c3 }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { formatGB } from '@/utils/index'
export default {
  name: 'StorageStatus',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      unstructuredShow: false,
      realTimeLibrary: {
        bareCapacity: '0',
        bareCapacityUnit: 'GB',
        tableCount: '0',
        usageRate: 0,
        usedCapacity: '0',
        usedCapacityUnit: 'GB',
      },
      offlineLibrary: {
        bareCapacity: '0',
        bareCapacityUnit: 'GB',
        tableCount: '0',
        usageRate: 0,
        usedCapacity: '0',
        usedCapacityUnit: 'GB',
      },
      unstructuredLibrary: {
        bareCapacity: '0',
        bareCapacityUnit: 'GB',
        tableCount: '0',
        usageRate: 0,
        usedCapacity: '0',
        usedCapacityUnit: 'GB',
      },
      dialogVisible: false,
      detailData: [],
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      // 接口数据
      if (null != newVal && null != newVal.totalDataProperty) {
        this.unstructuredShow = newVal.totalDataProperty.unstructuredShow
        this.realTimeLibrary = newVal.totalDataProperty.realTimeLibrary
        if (this.realTimeLibrary) {
          let res1 = formatGB(this.realTimeLibrary.bareCapacity)
          this.realTimeLibrary.bareCapacity = res1.number
          this.realTimeLibrary.bareCapacityUnit = res1.unit
          let res2 = formatGB(this.realTimeLibrary.usedCapacity)
          this.realTimeLibrary.usedCapacity = res2.number
          this.realTimeLibrary.usedCapacityUnit = res2.unit
        }
        this.offlineLibrary = newVal.totalDataProperty.offlineLibrary
        if (this.offlineLibrary) {
          let res1 = formatGB(this.offlineLibrary.bareCapacity)
          this.offlineLibrary.bareCapacity = res1.number
          this.offlineLibrary.bareCapacityUnit = res1.unit
          let res2 = formatGB(this.offlineLibrary.usedCapacity)
          this.offlineLibrary.usedCapacity = res2.number
          this.offlineLibrary.usedCapacityUnit = res2.unit
        }
        this.unstructuredLibrary = newVal.totalDataProperty.unstructuredLibrary
        if (this.unstructuredLibrary) {
          let res1 = formatGB(this.unstructuredLibrary.bareCapacity)
          this.unstructuredLibrary.bareCapacity = res1.number
          this.unstructuredLibrary.bareCapacityUnit = res1.unit
          let res2 = formatGB(this.unstructuredLibrary.usedCapacity)
          this.unstructuredLibrary.usedCapacity = res2.number
          this.unstructuredLibrary.usedCapacityUnit = res2.unit
        }
      }
      //获取数据后调用水波球对数据进行百分比展示
      this.$nextTick(() => {
        this.getWaterBall(
          [
            {
              value: this.realTimeLibrary.usageRate,
              itemStyle: {
                topcolor: '#a6c1ee',
                btmcolor: '#3b60b8',
                insideColor: '#00a4e6',
                outlineColor: '#062f5c',
                borderColor: '#00a8eb',
              },
            },
          ],
          'getWaterBall-online'
        )
        this.getWaterBall(
          [
            {
              value: this.offlineLibrary.usageRate,
              itemStyle: {
                topcolor: '#fffec3',
                btmcolor: '#ffa573',
                insideColor: '#d38349',
                outlineColor: '#38304A',
                borderColor: '#f09450',
              },
            },
          ],
          'getWaterBall-offline'
        )
        this.getWaterBall(
          [
            {
              value: this.unstructuredLibrary.usageRate,
              itemStyle: {
                topcolor: '#ffd4d4',
                btmcolor: '#e06565',
                insideColor: '#ed6c9e',
                outlineColor: '#392E64',
                borderColor: '#ec6c9e',
              },
            },
          ],
          'getWaterBall-unstructured'
        )
      })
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
    // 获取水波球方法
    getWaterBall(data, id) {
      let myChart = this.$echarts.init(document.getElementById(id))
      let option = {
        // x轴
        xAxis: {
          show: false, // 不显示
        },
        // y轴
        yAxis: {
          show: false, // 不显示
        },
        grid: {
          top: '0.5%',
          right: '40',
          bottom: '2.5%',
          left: 0,
        },
        series: [
          {
            name: '',
            type: 'liquidFill',
            radius: '90%', // 半径大小
            center: ['50%', '50%'], // 布局位置
            data: [data[0].value],
            shape: 'circle',
            color: [
              {
                type: 'linear',
                x: 0,
                y: 1,
                x2: 0,
                y2: 0,
                colorStops: [
                  {
                    offset: 1,
                    color: [data[0].itemStyle.topcolor],
                  },
                  {
                    offset: 0,
                    color: [data[0].itemStyle.btmcolor],
                  },
                ],
                global: false,
              },
            ],
            itemStyle: {
              normal: {
                opacity: 1,
              },
              emphasis: {
                opacity: 1,
              },
            },
            label: {
              normal: {
                position: ['50%', '30%'],
                color: data[0].itemStyle.topcolor,
                insideColor: data[0].itemStyle.insideColor,
                textStyle: {
                  fontSize: this.fontSize(0.16),
                  fontWeight: 'bold',
                },
              },
            },
            outline: {
              // 轮廓设置
              show: true,
              borderDistance: 0,
              itemStyle: {
                borderColor: data[0].itemStyle.outlineColor,
                borderWidth: 8,
              },
            },
            backgroundStyle: {
              color: data[0].itemStyle.outlineColor,
              borderColor: data[0].itemStyle.borderColor,
              borderWidth: 2,
            },
          },
        ],
        tooltip: {
          show: false,
        },
      }
      myChart.setOption(option)
      window.addEventListener('resize', function () {
        myChart.resize()
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.padding-top-dz {
  padding-top: 0.25rem;
}
.storage-div {
  width: 100%;
  height: 2.038rem;
  font-size: 0.175rem;
  position: relative;
  .box {
    position: relative;
    .WaterBall {
      width: 1.5rem;
      height: 1.5rem;
      position: absolute;
      top: 0;
      left: 0;
    }
    .count {
      margin-left: 1.788rem;
      p,
      span {
        font-family: MicrosoftYaHei;
        font-weight: normal;
        font-stretch: normal;
        margin: 0.1rem 0rem;
      }
      .f1 {
        font-size: 0.225rem;
        color: #ffffff;
        line-height: 0.375rem;
      }
      .f2 {
        width: 100%;
        font-size: 0.175rem;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }
      .f3 {
        font-size: 0.175rem;
        color: #00b6ff;
      }
      .f4 {
        font-size: 0.175rem;
        color: #ff9e01;
      }
      .f5 {
        font-size: 0.175rem;
        color: #ed6c9e;
      }
      .fc {
        color: #fff;
      }
    }
  }

  .online-box .f2 {
    color: #00b6ff;
  }
  .offline-box .f2 {
    color: #ff9e01;
  }
  .unstructured-box .f2 {
    color: #ed6c9e;
  }

  .dialog-div {
    width: 6.438rem;
    height: 6.275rem;
    position: absolute;
    bottom: 2.038rem;
    left: 2.481rem;
    padding: 0.125rem 0.263rem 0.25rem 0.263rem;
    z-index: 999;
    background: url(~@/assets/assetsbigscreen_images/four-column.png) no-repeat
      center;
    background-size: 108% 104.5%;
    .dialog-title {
      height: 0.513rem;
      margin-bottom: 0.2rem;
      background: url(~@/assets/assetsbigscreen_images/four-column-title.png)
        no-repeat center left;
      background-position-x: -0.1rem;
      padding-left: 0.338rem;
      font-family: MicrosoftYaHei;
      font-size: 0.225rem;
      font-weight: normal;
      font-stretch: normal;
      line-height: 0.513rem;
      letter-spacing: 0rem;
      color: #ffffff;
    }
    .dialog-table {
      table {
        width: 100%;
        td {
          width: 25%;
          padding-left: 0.133333rem;
          font-size: 0.175rem;
          line-height: 0.463rem;
          color: #ffffff;
          text-overflow: ellipsis;
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
        }
      }
    }
    .dialog-table-header {
      table {
        background-color: #145c98;
        tr {
          height: 0.5rem;
          line-height: 0.463rem;
          vertical-align: middle;
        }
        td {
          font-family: MicrosoftYaHei-Bold;
        }
      }
    }
    .dialog-table-body {
      height: 4.575rem;
      overflow-y: auto;
      table {
        td {
          font-family: MicrosoftYaHei;
        }
        tr:nth-child(odd) {
          background-color: rgba(35, 41, 203, 0.18);
        }
        tr:nth-child(even) {
          background-color: rgba(35, 126, 203, 0.2);
        }
      }
    }
  }
}
</style>
