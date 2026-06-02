<template>
  <div class="detail-box">
    <div class="tree">
      <div class="card">
        <div
          class="card-item right"
          v-if="categoryList.knowledge"
          :class="{ active: current == listIndex.knowledge }"
          @click="
            setOrganizationSecond(
              categoryList.knowledge.dataId,
              listIndex.knowledge
            )
          "
        >
          <h5 class="title">知识库</h5>
          <div class="content">
            <h6>
              总量:
              <span>{{ categoryList.knowledge.dataCount }}亿条</span>
            </h6>
            <h6>
              种类:
              <span>{{ categoryList.knowledge.typeCount }}</span>
            </h6>
          </div>
        </div>
        <div
          class="card-item left"
          style="top: 0.5rem"
          v-if="categoryList.business"
          :class="{ active: current == listIndex.business }"
          @click="
            setOrganizationSecond(
              categoryList.business.dataId,
              listIndex.business
            )
          "
        >
          <h5 class="title">业务库</h5>
          <div class="content">
            <h6>
              总量:
              <span>{{ categoryList.business.dataCount }}亿条</span>
            </h6>
            <h6>
              种类:
              <span>{{ categoryList.business.typeCount }}</span>
            </h6>
          </div>
        </div>
        <div
          class="card-item right"
          style="top: 0.9rem"
          v-if="categoryList.theme"
          :class="{ active: current == listIndex.theme }"
          @click="
            setOrganizationSecond(categoryList.theme.dataId, listIndex.theme)
          "
        >
          <h5 class="title">主题库</h5>
          <div class="content">
            <h6>
              总量:
              <span>{{ categoryList.theme.dataCount }}亿条</span>
            </h6>
            <h6>
              种类:
              <span>{{ categoryList.theme.typeCount }}</span>
            </h6>
          </div>
        </div>
        <div
          class="card-item left"
          style="top: 1.3rem"
          v-if="categoryList.resource"
          :class="{ active: current == listIndex.resource }"
          @click="
            setOrganizationSecond(
              categoryList.resource.dataId,
              listIndex.resource
            )
          "
        >
          <h5 class="title">资源库</h5>
          <div class="content">
            <h6>
              总量:
              <span>{{ categoryList.resource.dataCount }}亿条</span>
            </h6>
            <h6>
              种类:
              <span>{{ categoryList.resource.typeCount }}</span>
            </h6>
          </div>
        </div>
        <div
          class="card-item right"
          style="top: 1.7rem"
          v-if="categoryList.origin"
          :class="{ active: current == listIndex.origin }"
        >
          <h5 class="title">原始库</h5>
          <div class="content">
            <h6>
              总量:
              <span>{{ categoryList.origin.dataCount }}亿条</span>
            </h6>
            <h6>
              种类:
              <span>{{ categoryList.origin.typeCount }}</span>
            </h6>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getPrimaryClassifyStatistics } from '@/api/dataBigscreen'
export default {
  name: 'OrganizationCategoryCustom',
  props: {
    intervalTimeSec: Number,
    bigScreenData: Object,
  },
  data() {
    return {
      categoryList: {
        theme: {
          dataCount: 0,
          typeCount: 0,
        },
        knowledge: {
          dataCount: 0,
          typeCount: 0,
        },
        business: {
          dataCount: 0,
          typeCount: 0,
        },
        resource: {
          dataCount: 0,
          typeCount: 0,
        },
        origin: {
          dataCount: 0,
          typeCount: 0,
        },
      },
      listIndex: {
        knowledge: 0,
        business: 1,
        theme: 2,
        resource: 3,
        origin: 4,
      },
      defaultDataId: '',
      current: null,
      myInterval: null,
      myIntervalTime: null,
      mockFlag: window.assetsLargeSreenMock,
    }
  },
  methods: {
    getPrimaryClassifyStatistics() {
      if (this.mockFlag) {
        return
      } else {
        return new Promise((resolve, reject) => {
          getPrimaryClassifyStatistics()
            .then((response) => {
              this.categoryList = response.data
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    myIntervalFun() {
      if (this.mockFlag) {
        return
      }
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getPrimaryClassifyStatistics()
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
    this.getPrimaryClassifyStatistics()
  },
  mounted() {},
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  watch: {
    intervalTimeSec(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000
        this.myIntervalFun()
      }
    },
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        if (null != newVal.categoryList) {
          this.categoryList = newVal.categoryList
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  width: 6.886667rem;
  height: 2.5rem;
  position: relative;
  .tree {
    background-image: url(~@/assets/assetsbigscreen_images/tree-bg-new.png);
    width: 6.5rem;
    height: 2.7rem;
    background-size: 100% 100%;
    position: absolute;
    top: 0;
    .card {
      width: 100%;
      height: 100%;
      position: absolute;
      z-index: 99;
      .card-item {
        width: 2.9rem;
        height: 0.6rem;
        padding-top: 0.083333rem;
        &.left {
          position: absolute;
          left: 0.25rem;
          background: url(~@/assets/bigscreen_images/left.png) no-repeat;
          background-size: 100%;
          padding-right: 0.383333rem;
          &:hover {
            background: url(~@/assets/bigscreen_images/left-hover.png) no-repeat;
            background-size: 100%;
            .title {
              color: #1fd0d7;
            }
            .content {
              h6 {
                span {
                  color: #1fd0d7;
                }
              }
            }
          }
          &.active {
            background: url(~@/assets/bigscreen_images/left-hover.png) no-repeat;
            background-size: 100%;
            .title {
              color: #1fd0d7;
            }
            .content {
              h6 {
                span {
                  color: #1fd0d7;
                }
              }
            }
          }
        }
        &.right {
          position: absolute;
          right: 0.57rem;
          background: url(~@/assets/bigscreen_images/right.png) no-repeat;
          background-size: 100%;
          padding-left: 0.683333rem;
          &:hover {
            background: url(~@/assets/bigscreen_images/right-hover.png)
              no-repeat;
            background-size: 100%;
            .title {
              color: #1fd0d7;
            }
            .content {
              h6 {
                span {
                  color: #1fd0d7;
                }
              }
            }
          }
          &.active {
            background: url(~@/assets/bigscreen_images/right-hover.png)
              no-repeat;
            background-size: 100%;
            .title {
              color: #1fd0d7;
            }
            .content {
              h6 {
                span {
                  color: #1fd0d7;
                }
              }
            }
          }
        }
        .title {
          color: #1788f1;
          font-size: 0.2rem;
          width: 33%;
          float: left;
          font-weight: normal;
          text-align: center;
          margin: 0.166667rem 0;
          border-right: 1px solid rgba($color: #1788f1, $alpha: 0.23);
        }
        .content {
          width: 67%;
          color: #1268b8;
          float: left;
          text-overflow: ellipsis;
          white-space: nowrap;
          h6 {
            margin: 0.083333rem 0 0 0.083333rem;
            font-size: 0.2rem;
            font-weight: normal;
            span {
              color: #c7cedf;
              font-size: 0.2rem;
            }
          }
        }
      }
    }
  }
}
</style>
