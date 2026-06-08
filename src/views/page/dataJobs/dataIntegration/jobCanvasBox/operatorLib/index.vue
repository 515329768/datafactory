<template>
  <div class="wrapCon" v-loading="loading" element-loading-text="加载中">
    <div class="top-search">
      <el-input
        placeholder="请输入算子名称"
        size="small"
        clearable
        v-model.trim="filterText"
        @keyup.enter.native="getOperatorData(filterText)"
        :prefix-icon="ElIconSearch"
        style="margin-right: 5px"
      ></el-input>
      <img
        src="@/assets/image/jobCanvas/refresh.png"
        alt=""
        title="刷新"
        @click="refreshClick"
        style="cursor: pointer"
      />
    </div>
    <div class="operator-box" v-if="operatorList.length > 0">
      <el-collapse>
        <el-collapse-item v-for="item in operatorList" :key="item.name">
          <template #title>
            <img
              src="@/assets/image/jobCanvas/fileIcon.png"
              alt=""
              style="margin-right: 10px"
            />
            <span class="title-text">{{ item.opeName }}</span>
          </template>
          <div v-if="item.children.length > 0" class="content">
            <div
              v-for="el in item.children"
              :key="el.temId"
              :id="el.temId"
              draggable="true"
              @dragstart="dragstartHandler($event, el)"
            >
              <div
                class="component-style"
                v-if="!el.desc || (el.desc && el.desc.length == 0)"
              >
                <div
                  class="img-wrapper"
                  :style="{ 'background-image': `url(${el.img})` }"
                ></div>
                <span>{{ el.displayName }}</span>
              </div>
              <el-popover
                :show-after="500"
                placement="top-start"
                width="200"
                trigger="hover"
                ref="DetailPopover"
              >
                <div
                  v-for="(item, index) in el.desc"
                  :key="index"
                  class="desc-style"
                >
                  <div>{{ item.title }}</div>
                  <div>{{ item.content }}</div>
                </div>

                <template #reference><div
 class="component-style"
 v-if="el.desc && el.desc.length> 0"
>
                  <div
                    class="img-wrapper"
                    :style="{ 'background-image': `url(${el.img})` }"
                  ></div>
                  <span>{{ el.displayName }}</span>
                </div></template>
              </el-popover>
            </div>
          </div>
          <div v-else class="notext">暂无数据</div>
        </el-collapse-item>
      </el-collapse>
    </div>
    <div class="operator-box nodata" v-else>
      <el-empty
        :image-size="200"
        :image="getImageUrl('@/assets/image/notree.png')"
      ></el-empty>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { getOperatorTemplateCategory } from '@/api/dataIntegration/jobCanvas'
export default {
  data() {
    return {
      loading: false,
      filterText: '',
      jobCanvasCurl: '',
      operatorList: [],
      ElIconSearch,
    }
  },
  props: {
    operatorData: Array,
  },
  watch: {
    operatorData(val) {
      let data = val || []
      data &&
        data.forEach((item) => {
          item.children &&
            item.children.forEach((child) => {
              if (child.img) {
                child.img = `${this.jobCanvasCurl}${child.img}`
              }
            })
        })
      this.operatorList = data
    },
  },
  created() {
    // const dev = process.env.NODE_ENV === "development";
    const dev = false
    this.jobCanvasCurl = dev
      ? '/jobCanvasCurl/jobmng'
      : `/factorygateway/jobmng/jobmng`
  },
  methods: {
    getImageUrl,
    refreshClick() {
      this.filterText = ''
      this.getOperatorData(this.filterText, 'refresh')
    },
    getOperatorData(val, type) {
      this.loading = true
      return new Promise((resolve, reject) => {
        getOperatorTemplateCategory({
          opeNames: val,
        })
          .then((response) => {
            resolve(response)
            let data = response.data || []
            // 刷新时更新jobCanvas中的数据，让算子拿到最新的表单
            if (type && type === 'refresh') {
              this.$message.success('刷新成功')
              this.$emit('updateOperator', data)
            } else {
              data &&
                data.forEach((item) => {
                  item.children &&
                    item.children.forEach((child) => {
                      if (child.img) {
                        child.img = `${this.jobCanvasCurl}${child.img}`
                      }
                    })
                })
              this.operatorList = data
            }

            this.loading = false
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    dragstartHandler(event, el) {
      this.$emit('dragstartHandler', event, el)
    },
  },
}
</script>

<style lang="scss" scoped>
.wrapCon {
  height: 100%;
  padding: 0 4px 0 8px;
  box-sizing: border-box;
}
.top-search {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 10px 4px 10px 0;
  .el-button {
    color: #00c2de;
    &:hover {
      opacity: 0.5;
    }
    &:active {
      opacity: 0.5;
    }
  }
}
.operator-box {
  height: calc(100% - 52px);
  padding-right: 4px;
  overflow-y: auto;
  .title-text {
    display: inline-block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .content {
    font-weight: normal;
    display: flex;
    flex-wrap: wrap;
    padding: 8px 0 0;
    .component-style {
      width: 70px;
      font-size: 12px;
      text-align: center;
      cursor: pointer;
      margin: 0 0 10px 6px;
      padding-top: 4px;
      display: flex;
      flex-direction: column;
      align-items: center;
      &:hover {
        box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
      }
      .img-wrapper {
        background-position: center center;
        background-size: 100% 100%;
        background-repeat: no-repeat;
        border-radius: 50%;
        width: 32px;
        height: 32px;
      }
      span {
        color: #333333;
        text-align: center;
        margin-top: 4px;
        overflow-wrap: break-word;
        display: block;
        width: 100%;
      }
    }
  }
  .notext {
    color: #333333;
    line-height: 40px;
    text-align: center;
  }
}
.nodata {
  display: flex;
  align-items: center;
}

.desc-style {
  & > div:nth-of-type(1) {
    margin-bottom: 5px;
    font-weight: bold;
  }
}

:deep(.el-collapse){
  border: none;
  .el-collapse-item {
    margin-bottom: 5px;
    .el-collapse-item__header {
      height: 36px;
      line-height: 1;
      padding: 0 0 0 15px;
      background-color: #00c2de;
      color: #ffffff;
      border: none;
      border-radius: 4px;
    }
    .el-collapse-item__wrap {
      border: none;
      .el-collapse-item__content {
        padding-bottom: 0;
      }
    }
  }
}
</style>
