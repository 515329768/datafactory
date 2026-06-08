<template>
  <div class="platform-info">
    <div class="platform-info-content" v-loading="loading">
      <div class="header-bar">
        <div>
          <el-select
            v-model="platName"
            size="small"
            clearable
            placeholder="请选择仓库类型"
            style="width: 180px"
          >
            <el-option
              v-for="item in platformType"
              :key="item"
              :label="item"
              :value="item"
            ></el-option>
          </el-select>
          <el-input
            v-model="searchText"
            size="small"
            clearable
            placeholder="请输入关键字"
            style="width: 200px; margin: 0 10px"
          ></el-input>
          <el-button
            plain
            :icon="ElIconSearch"
            size="small"
            @click="handleSearch"
            >搜索</el-button
          >
        </div>
        <div>
          <span>编辑模式：</span>
          <el-switch v-model="isEdit" style="margin-right: 25px"></el-switch>
          <el-button plain size="small" @click="handleAdd" :disabled="!isEdit"
            >新增</el-button
          >
          <el-button plain size="small" @click="handleSave" :disabled="!isEdit"
            >保存</el-button
          >
          <el-button
            plain
            size="small"
            @click="changeStatus(true)"
            :disabled="!isEdit"
            >全部启用</el-button
          >
          <el-button
            plain
            size="small"
            @click="changeStatus(false)"
            :disabled="!isEdit"
            >全部禁用</el-button
          >
          <el-button plain size="small" @click="handleFold(true)"
            >全部展开</el-button
          >
          <el-button plain size="small" @click="handleFold(false)"
            >全部收缩</el-button
          >
        </div>
      </div>
      <div class="title-bar">
        <el-row>
          <el-col :span="5">仓库位置标识</el-col>
          <el-col :span="4">仓库类型</el-col>
          <el-col :span="10">仓库连接信息</el-col>
          <el-col :span="5">仓库启用状态</el-col>
        </el-row>
      </div>
      <el-collapse
        v-if="collapseListFilter.length > 0"
        v-model="collapseActive"
      >
        <el-collapse-item
          v-for="(item, index) in collapseListFilter"
          :key="index"
          :name="item.id"
        >
          <template #title>
            <div class="collapse-title">
              <el-row>
                <el-col :span="5">{{
                  item.content.storageId == ''
                    ? '默认（Default）'
                    : item.content.storageId
                }}</el-col>
                <el-col :span="4">{{ item.platName }}</el-col>
                <el-col :span="10">{{ item.content.connectInfo }}</el-col>
                <el-col :span="5">{{
                  item.content.isSelect ? '启用' : '禁用'
                }}</el-col>
              </el-row>
            </div>
            <div class="collapse-icon">
              <el-icon><component :is="
                  collapseActive.some((active) => active == item.id)
                    ? 'el-icon-caret-bottom'
                    : 'el-icon-caret-right'
                " /></el-icon>
              <span v-show="isEdit" @click.stop="deleteCollapse(item)"></span>
            </div>
          </template>
          <div>
            <el-form
              :model="item"
              :rules="rules"
              label-width="130px"
              size="mini"
              :ref="`collapseForm_${item.id}`"
            >
              <el-row style="padding-right: 15px">
                <el-col :span="8">
                  <el-form-item label="仓库位置标识：" prop="storageId">
                    <el-input
                      v-model="item.content.storageId"
                      :disabled="!isEdit"
                      placeholder="请输入仓库位置标识"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="仓库类型：" prop="platName">
                    <el-select
                      v-model="item.platName"
                      @change="platNameChange($event, item)"
                      :disabled="!isEdit"
                      size="mini"
                      clearable
                      placeholder="请选择仓库类型"
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in platformType"
                        :key="item"
                        :label="item"
                        :value="item"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="仓库连接信息："
                    prop="content.connectInfo"
                  >
                    <el-input
                      v-model="item.content.connectInfo"
                      :disabled="!isEdit"
                      placeholder="请输入仓库连接信息"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="启用状态：" prop="isSelect">
                    <el-switch
                      v-model="item.content.isSelect"
                      :disabled="!isEdit"
                    ></el-switch>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item
                    label="是否输出附件信息："
                    prop="apendSepcialSwitch"
                  >
                    <el-switch
                      v-model="item.content.apendSepcialSwitch"
                      :disabled="!isEdit"
                    ></el-switch>
                  </el-form-item>
                  <span
                    class="tips"
                    v-show="item.content.apendSepcialSwitch"
                    title="输出比对时间、区县标识和分区信息"
                    >输出比对时间、区县标识和分区信息</span
                  >
                </el-col>
              </el-row>
              <!-- datahub -->
              <el-row class="formcreate-box" v-if="item.platName == 'datahub'">
                <el-col :span="8">
                  <el-form-item label="通道数：" prop="content.partitionNum">
                    <el-input-number
                      v-model="item.content.partitionNum"
                      controls-position="right"
                      :min="1"
                      :disabled="!isEdit"
                    ></el-input-number>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="工程名：" prop="content.projectName">
                    <el-input
                      v-model="item.content.projectName"
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="类型：" prop="content.type">
                    <el-input
                      v-model="item.content.type"
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="用户：" prop="content.user">
                    <el-input
                      v-model="item.content.user"
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="密码：" prop="content.password">
                    <el-input
                      v-model="item.content.password"
                      show-password
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <!-- ftp -->
              <el-row class="formcreate-box" v-if="item.platName == 'ftp'">
                <el-col :span="8">
                  <el-form-item label="用户：" prop="content.user">
                    <el-input
                      v-model="item.content.user"
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="密码：" prop="content.password">
                    <el-input
                      v-model="item.content.password"
                      show-password
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="端口：" prop="content.port">
                    <el-input
                      v-model="item.content.port"
                      :disabled="!isEdit"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <!-- kafka -->
              <div class="formcreate-box" v-if="item.platName == 'kafka'">
                <el-form-item label="分区数：" prop="content.partitionNum">
                  <el-input-number
                    v-model="item.content.partitionNum"
                    controls-position="right"
                    :min="1"
                    :disabled="!isEdit"
                  ></el-input-number>
                </el-form-item>
              </div>
            </el-form>
          </div>
        </el-collapse-item>
      </el-collapse>
      <div class="nodata" v-else>
        <el-empty
          :image-size="500"
          :image="getImageUrl('@/assets/image/nodata.png')"
        >
        </el-empty>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import uuidv1 from 'uuid/v1'
import {
  getNotifyPlatInfo,
  saveNotifyPlatInfo,
} from '@/api/resourceManage/notificationSettings'
const validatorPort = (rule, value, callback) => {
  let reg = /^(([0-9]|[1-9]\d{1,3}|[1-5]\d{4}|6[0-5]{2}[0-3][0-5]))$/
  if (value != '' && reg.test(value) === false) {
    callback(new Error('请输入正确格式的端口'))
  } else {
    callback()
  }
}
export default {
  data() {
    return {
      loading: false,
      platformType: ['kafka', 'ftp', 'datahub'],
      platName: '',
      searchText: '',
      isEdit: false,
      collapseActive: [],
      collapseList: [],
      // 搜索后的数据(后端搜索后直接保存会丢失数据)
      collapseListFilter: [],
      rules: {
        platName: [{ required: true, message: '请选择', trigger: 'change' }],
        'content.connectInfo': [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        'content.partitionNum': [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        'content.projectName': [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        'content.type': [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        'content.user': [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        'content.password': [
          { required: true, message: '请输入', trigger: 'blur' },
        ],
        'content.port': [
          { required: true, message: '请输入' },
          { validator: validatorPort, trigger: ['blur', 'change'] },
        ],
      },
      ElIconSearch,
    }
  },
  name: 'platformInfo',
  created() {
    this.getNotifyPlatInfo()
  },
  methods: {
    getImageUrl,
    // 前端搜索
    handleSearch() {
      if (this.platName) {
        this.collapseListFilter = this.collapseList.filter(
          (item) => item.platName == this.platName
        )
      } else {
        this.collapseListFilter = this.collapseList
      }
      if (this.searchText && this.collapseListFilter.length > 0) {
        if (
          JSON.stringify(this.collapseListFilter).indexOf(this.searchText) != -1
        ) {
          this.collapseListFilter = this.collapseListFilter.filter((item) => {
            return JSON.stringify(item.content).indexOf(this.searchText) != -1
          })
        }
      }
    },
    getNotifyPlatInfo() {
      this.loading = true
      let params = {
        key: '',
        platName: '',
      }
      return new Promise((resolve, reject) => {
        getNotifyPlatInfo(params)
          .then((response) => {
            this.loading = false
            let data = response.data || []
            let dataArr = []
            data.forEach((item) => {
              let contentObj = JSON.parse(item.content) || []
              contentObj.forEach((item2) => {
                let id = uuidv1()
                dataArr.push({
                  id: id,
                  platName: item.platName,
                  content: item2,
                })
              })
            })
            this.collapseList = dataArr
            this.collapseListFilter = this.collapseList

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    // 展开/收缩
    handleFold(val) {
      this.collapseActive = []
      if (val) {
        this.collapseList.forEach((item, index) => {
          this.collapseActive.push(item.id)
        })
      }
    },
    // 启用/禁用
    changeStatus(val) {
      let tips = '本操作将启用所有平台的通知配置，是否确认全部启用？'
      if (!val) {
        tips = '本操作将禁用所有平台的通知配置，是否确认全部禁用？'
      }
      this.$confirm(tips, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.collapseList.forEach((item) => {
            item.content.isSelect = val
          })
        })
        .catch(() => {})
    },
    // 新增
    handleAdd() {
      let id = uuidv1()
      this.collapseList.unshift({
        id: id,
        platName: '', // 仓库类型
        content: {
          storageId: '', // 仓库位置标识
          connectInfo: '', // 仓库连接信息
          isSelect: true, // 是否启用
          apendSepcialSwitch: false, // 是否输出附件信息
        },
      })
      this.collapseActive.push(id)
    },
    // 平台类型change
    platNameChange(val, item) {
      let type = val.toLowerCase()
      let content = {
        // 公共属性
        storageId: item.storageId,
        connectInfo: item.connectInfo,
        isSelect: item.isSelect,
        apendSepcialSwitch: item.apendSepcialSwitch,
      }
      let typeContent = {
        datahub: {
          partitionNum: '',
          projectName: '',
          type: '',
          user: '',
          password: '',
        },
        ftp: {
          user: '',
          password: '',
          port: '',
        },
        kafka: {
          partitionNum: '',
        },
      }
      item.content = { ...item.content, ...typeContent[type] }
    },

    // 删除
    deleteCollapse(row) {
      this.$confirm('是否删除当前记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.collapseActive = this.collapseActive.filter(
            (active) => active != row.id
          )
          this.collapseList = this.collapseList.filter(
            (item) => item.id != row.id
          )
          this.handleSearch()
        })
        .catch(() => {})
    },
    // 保存
    handleSave() {
      // 校验所有表单之前先把筛选的数据放开
      this.platName = ''
      this.searchText = ''
      this.collapseListFilter = this.collapseList

      this.$nextTick(() => {
        this.saveFun()
      })
    },
    saveFun() {
      // 表单验证
      let validArr = []
      this.collapseList.forEach((item) => {
        this.$refs[`collapseForm_${item.id}`] &&
          this.$refs[`collapseForm_${item.id}`][0] &&
          this.$refs[`collapseForm_${item.id}`][0].validate((valid, fail) => {
            if (valid) {
            } else {
              validArr.push(item.id)
            }
          })
      })
      if (validArr.length > 0) {
        let arr = this.collapseActive.concat(validArr)
        this.collapseActive = [...new Set(arr)]
        return
      }
      this.loading = true
      let contentArr = []
      this.platformType.forEach((item) => {
        contentArr.push({
          platName: item,
          content: [],
        })
      })
      this.collapseList.forEach((item) => {
        contentArr.forEach((item2) => {
          if (item.platName == item2.platName) {
            item2.content.push(item.content)
          }
        })
      })
      let contentArrStr = contentArr.map((item) => {
        item.content = JSON.stringify(item.content)
        return item
      })
      return new Promise((resolve, reject) => {
        saveNotifyPlatInfo(contentArrStr)
          .then((response) => {
            this.loading = false
            this.$message.success('保存成功')

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.platform-info {
  width: 100%;
  height: 100%;
  color: #606266;
  padding: 15px 20px;
  background-color: #ebeef7;
  .platform-info-content {
    width: 100%;
    height: 100%;
    background-color: #ffffff;
    border-radius: 4px;
    padding: 15px 20px;
  }
  .nodata {
    height: calc(100% - 80px);
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
.header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 7px;
  margin-bottom: 8px;
  span {
    font-size: 12px;
  }
}
.title-bar {
  width: 100%;
  height: 40px;
  background-color: #e3e6ee;
  padding: 5px 90px 5px 50px;
  font-size: 12px;
  .el-row {
    border: 1px solid #8c97b2;
    border-right: none;
    background-color: #c6ccdd;
  }
  .el-col {
    height: 28px;
    line-height: 28px;
    text-align: center;
    color: #333333;
    border-right: 1px solid #8c97b2;
  }
}

.collapse-title {
  width: 100%;
  height: 36px;
  padding: 5px 90px 5px 50px;
  .el-row {
    border: 1px solid #b3bbd0;
    border-right: none;
    background-color: #e7e9ea;
  }
  .el-col {
    height: 24px;
    line-height: 24px;
    text-align: center;
    color: #818590;
    border-right: 1px solid #b3bbd0;
  }
}
.tips {
  display: inline-block;
  height: 28px;
  line-height: 28px;
  font-size: 12px;
  color: #aaaaaa;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.collapse-icon {
  position: absolute;
  right: 40px;
  i {
    color: #97a3c6;
  }
  span {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    background-color: #ffffff;
    border-top: 4px solid #97a3c6;
    border-bottom: 4px solid #97a3c6;
    border-left: 2px solid #97a3c6;
    border-right: 2px solid #97a3c6;
    margin-left: 8px;
  }
}
.formcreate-box {
  padding: 15px 15px 10px 0;
  // background-color: #9fa6b8;
  background-color: #c6ccdd;
}
:deep(.el-collapse){
  height: calc(100% - 87px);
  border-top: none;
  border-bottom: none;
  overflow: auto;
}
:deep(.el-collapse-item__header){
  position: relative;
  border-bottom: none;
  background-color: #f1f2f6 !important;
  height: 40px !important;
  line-height: 40px !important;
  & > i {
    display: none;
  }
}
:deep(.el-collapse-item__wrap){
  border-bottom: none;
  .el-collapse-item__content {
    margin: 0 90px 0 50px;
    padding: 20px 40px;
    background-color: #e9ecf2;
  }
}
:deep(.el-tabs__nav-wrap::after){
  background-color: #e0e0e9;
}
</style>
