<template>
  <div>
    <el-container>
      <el-main>
        <el-row>
          <el-input
            ref="searchContent"
            v-model="inputVal"
            placeholder="请输入关键字"
            style="width: 40%; height: 30px"
            :prefix-icon="ElIconSearch"
            @keyup.enter.native="searchText"
            size="small"
            clearable
          ></el-input>
          <div
            class="btn-groups"
            style="display: inline-block; margin-left: 5px; width: 282px"
          >
            <simple-button
              buttonValue="搜索"
              buttonType="defaultBut"
              @handleClick="searchText"
              iconClass="el-icon-search"
            >
            </simple-button>
            <simple-button
              buttonValue="上一个"
              buttonType="defaultBut"
              @handleClick="searchLast"
            >
            </simple-button>
            <simple-button
              buttonValue="下一个"
              buttonType="defaultBut"
              @handleClick="searchNext"
            >
            </simple-button>
            <simple-button
              buttonValue="复制全部"
              @handleClick="copyAction"
              buttonType="defaultBut"
            >
            </simple-button>
          </div>
        </el-row>
        <el-row>
          <search-log
            v-loading="loading"
            style="width: 100%"
            ref="log"
            :content="content"
            :keyword="keyword"
          >
          </search-log>
        </el-row>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import SearchLog from '@/components/searchLog/searchLog'
import SimpleButton from '@/components/commons/simplebutton'
import { ElMessage as Message } from 'element-plus'
import { getTaskLog } from '@/api/datawork/TaskMonitor'

export default {
  data() {
    return {
      loading: false,
      taskId: '',
      inputVal: '',
      keyword: '',
      content: '',
      ElIconSearch,
    }
  },
  name: 'taskLog',
  components: {
    'simple-button': SimpleButton,
    'search-log': SearchLog,
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.taskId = this.$route.query.taskId
      this.queryLog()
    },
    queryLog() {
      this.loading = true
      return new Promise((resolve, reject) => {
        getTaskLog(this.taskId)
          .then((response) => {
            this.content = response.data
              .replace(/(\r\n)/g, '</br>')
              .replace(/\t/g, '&emsp;&emsp;')

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    copyAction() {
      let _this = this
      _this.$copyText(_this.content).then(
        function (e) {
          _this.sendMessage('复制成功', 'success')
        },
        function (e) {
          _this.sendMessage('复制失败', 'error')
        }
      )
    },
    searchText() {
      this.keyword = this.inputVal
    },
    searchNext() {
      this.$refs.log.searchNext()
    },
    searchLast() {
      this.$refs.log.searchLast()
    },
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
  },
}
</script>

<style scoped>
.el-row + .el-row {
  padding-top: 10px;
}
</style>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';

.btn-groups {
  margin-left: 350px;
  margin-top: 5px;
  text-align: center;
  border: 1px solid $mainColor;
  height: 30px;
  width: 472px;

  .handle-btn {
    width: 70px;

    &:hover {
      @include transitionBg;
    }
  }
}

.my-pointer {
  color: $mainColor;
  cursor: pointer;
}
</style>
