<template>
  <el-dialog
    title="数据治理进程"
    :visible.sync="trackingVisible"
    width="60vw"
    @close="closeTrack"
    :close-on-click-modal="false"
    append-to-body
  >
    <div :style="{ height: '60vh', overflowY: 'auto' }">
      <el-form
        :model="configData"
        ref="trackingForm"
        size="small"
        label-width="100px"
        style="padding-right: 15px"
      >
        <el-row>
          <el-col :span="3" style="text-align: right">
            <img src="@/assets/image/dataquality/photo.png" alt="" />
          </el-col>
          <el-col :span="21">
            <el-col :span="12">
              <el-form-item
                label="治理模块："
                prop="link"
                :rules="[
                  {
                    required: !configData.id,
                    message: '请选择',
                    trigger: 'change',
                  },
                ]"
              >
                <span v-if="configData.id != ''">{{ configData.link }}</span>
                <el-select v-else v-model="configData.link" placeholder="">
                  <el-option
                    v-for="item in linkSelect"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="数据名称："
                prop="dataName"
                :rules="[
                  {
                    required: !configData.id,
                    message: '请输入',
                    trigger: 'change',
                  },
                ]"
              >
                <span v-if="configData.id != ''">{{
                  configData.dataName
                }}</span>
                <el-input v-else v-model="configData.dataName"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数据表名：">
                <span v-if="configData.id != ''">{{
                  configData.tableName
                }}</span>
                <el-input
                  v-else
                  v-model="configData.tableName"
                  style="width: 215px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数据协议：">
                <span v-if="configData.id != ''">{{ configData.tableId }}</span>
                <el-input v-else v-model="configData.tableId"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="治理人员："
                prop="manager"
                :rules="[
                  {
                    required: !configData.id,
                    message: '请输入',
                    trigger: 'change',
                  },
                ]"
              >
                <span v-if="configData.id != ''">{{ configData.manager }}</span>
                <el-input v-else v-model="configData.manager"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="治理状态：">{{
                configData.status
              }}</el-form-item>
            </el-col>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item
            label="内容："
            label-width="80px"
            prop="message"
            :rules="[
              {
                required: !configData.id,
                message: '请输入',
                trigger: 'change',
              },
            ]"
          >
            <el-input
              type="textarea"
              v-model="configData.message"
              :autosize="{ minRows: 4 }"
            ></el-input>
          </el-form-item>
        </el-row>
      </el-form>
      <div class="step-content">
        <p>治理进度</p>
        <el-steps :active="activeStep" align-center>
          <el-step title="创建任务">
            <template slot="description">
              <div>{{ configData.sponsor }}</div>
              <div>{{ configData.sponsorTime }}</div>
            </template>
          </el-step>
          <el-step title="数据治理">
            <template slot="description" v-if="activeStep >= 2">
              <div>{{ configData.manager }}</div>
              <div v-if="activeStep > 2">{{ configData.managerTime }}</div>
              <el-button v-else type="text" @click="handleReview"
                >操作</el-button
              >
            </template>
          </el-step>
          <el-step title="治理审核">
            <template slot="description" v-if="activeStep >= 3">
              <div>{{ configData.sponsor }}</div>
              <div v-if="activeStep > 3">{{ configData.reviewerTime }}</div>
              <el-button v-else type="text" @click="handleReview"
                >操作</el-button
              >
            </template>
          </el-step>
          <el-step title="治理完成"></el-step>
        </el-steps>
      </div>
      <el-form
        v-for="(item, index) in conclusionList"
        :key="index"
        label-width="100px"
      >
        <el-form-item label="时间：" style="margin-bottom: 0 !important">{{
          item.operationTime
        }}</el-form-item>
        <el-form-item
          :label="`${
            item.operationType && item.operationType.substr(0, 2)
          }结论：`"
        >
          <el-input
            type="textarea"
            v-model="item.conclusion"
            readonly
            autosize
            style="width: 630px"
          ></el-input>
        </el-form-item>
      </el-form>
    </div>

    <el-dialog
      title="审核"
      width="500px"
      :visible.sync="reviewVisible"
      @close="reviewClose"
      :close-on-click-modal="false"
      append-to-body
    >
      <el-form
        :model="reviewObj"
        ref="reviewForm"
        size="small"
        label-width="80px"
        style="padding-right: 15px"
      >
        <el-form-item label="人员：">{{ getUserName() }}</el-form-item>
        <el-form-item
          label="结论："
          prop="conclusion"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-input
            type="textarea"
            v-model="reviewObj.conclusion"
            :autosize="{ minRows: 9 }"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="reviewClose">取 消</el-button>
        <el-button type="primary" @click="updateConclusion('不通过')"
          >不 通 过</el-button
        >
        <el-button type="primary" @click="updateConclusion('通过')"
          >通 过</el-button
        >
      </span>
    </el-dialog>

    <span slot="footer" class="dialog-footer">
      <el-button @click="closeTrack">取 消</el-button>
      <el-button type="primary" @click="trackConfirm">保 存</el-button>
    </span>
  </el-dialog>
</template>

<script>
import { timeStampToTime } from '@/utils/index'
import {
  saveDGFData,
  updateConclusion,
  alarmcenterGetSelectList,
} from '@/api/dataUpdate/dataUpdate'

export default {
  name: 'trackDialog',
  components: {},
  data() {
    return {
      loading: false,
      trackingVisible: false,
      configData: {
        id: '',
        link: '',
        dataName: '',
        tableName: '',
        tableId: '',
        message: '',
        status: '',
        manager: '', // 治理人员
        managerTime: '', // 治理时间
        sponsor: '', // 发起人员
        sponsorTime: '', // 发起时间
        reviewerTime: '', // 审核时间
      },
      linkSelect: [],
      activeStep: 1,
      reviewVisible: false,
      reviewObj: {
        conclusion: '',
      },
      conclusionList: [],
    }
  },

  created() {
    this.alarmcenterGetSelectList()
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 400
    },
  },
  methods: {
    // 治理模块下拉数据
    alarmcenterGetSelectList() {
      return new Promise((resolve, reject) => {
        alarmcenterGetSelectList()
          .then((response) => {
            if (response.status === 1) {
              this.linkSelect = [...response.data.linkSelect]
              this.managerSelect = [...response.data.managerSelect]
            } else {
              this.$message.error(response.message)
            }
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 新增
    handleAdd() {
      Object.assign(this.configData, {
        status: '跟踪中',
        sponsor: this.getUserName(),
        sponsorTime: timeStampToTime(new Date()),
      })
      this.activeStep = 1
      this.trackingVisible = true
    },
    // 编辑
    handleView(row) {
      if (this.disabledEdit) {
        return
      }
      Object.assign(this.configData, row)
      let conclusion = row.conclusion
        ? JSON.parse(row.conclusion)
        : { data: [] }
      this.conclusionList = (conclusion && conclusion.data) || []
      if (row.id == '') {
        this.activeStep = 1
      } else {
        const num =
          row.status === '跟踪中' ? 2 : row.status === '审核中' ? 3 : 4
        console.log(num, 'num===num')

        this.activeStep =
          row.status === '跟踪中' ? 2 : row.status === '审核中' ? 3 : 4
      }
      this.trackingVisible = true
    },

    trackConfirm() {
      if (!this.configData.id) {
        this.$refs.trackingForm.validate((valid) => {
          if (valid) {
            this.saveDGFData()
          } else {
            console.log('error submit!!')
            return false
          }
        })
      } else {
        this.saveDGFData()
      }
    },
    saveDGFData() {
      this.loading = true
      let params = this.configData
      return new Promise((resolve, reject) => {
        saveDGFData(params)
          .then((response) => {
            this.loading = false
            this.closeTrack()
            this.$message.success(response.message)
            this.$emit('confirm')
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    closeTrack() {
      this.conclusionList = []
      this.configData = {
        id: '',
        link: '',
        dataName: '',
        tableName: '',
        tableId: '',
        message: '',
        status: '',
        manager: '',
        managerTime: '',
        sponsor: '',
        sponsorTime: '',
        reviewerTime: '',
      }
      this.$refs.trackingForm.resetFields()
      this.trackingVisible = false
    },

    // 治理、审核
    handleReview() {
      this.reviewVisible = true
    },
    updateConclusion(pass) {
      this.$refs.reviewForm.validate((valid) => {
        if (valid) {
          let status = ''
          if (this.activeStep == 2) {
            status = pass == '通过' ? '审核中' : '跟踪中'
          } else if (this.activeStep == 3) {
            status = pass == '通过' ? '治理完成' : '跟踪中'
          } else {
            status = pass == '通过' ? '治理完成' : '审核中'
          }
          let params = {
            id: this.configData.id,
            title: this.activeStep == 2 ? '治理操作' : '审核操作',
            pass: pass,
            conclusion: this.reviewObj.conclusion,
            status: status,
          }
          this.loading = true
          return new Promise((resolve, reject) => {
            updateConclusion(params)
              .then((response) => {
                if (response.status === 1 && response.data) {
                  this.conclusionList = response.data.data
                  this.reviewClose()
                  this.getDGFData()
                  if (pass == '通过') {
                    this.activeStep++
                  }
                  if (pass == '不通过' && status == '跟踪中') {
                    this.activeStep = 2
                  }
                } else {
                  this.$message.error(response.message)
                }
                this.loading = false
                resolve(response)
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    reviewClose() {
      this.reviewObj.conclusion = ''
      this.$refs.reviewForm.resetFields()
      this.reviewVisible = false
    },

    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },
  },
}
</script>

<style lang="scss" scoped>
// .governance-tracking {
//   width: 100%;
//   height: 100%;
//   padding: 15px;
//   background-color: #ebeef7;
//   .governance-tracking-content {
//     width: 100%;
//     height: 100%;
//     padding: 15px;
//     background-color: #ffffff;
//     border-radius: 4px;
//   }
//   .search-bar {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     margin-bottom: 10px;
//   }
//   .my-icon {
//     cursor: pointer;
//     &:hover {
//       color: #00c2de;
//     }
//     & + .my-icon {
//       margin-left: 10px;
//     }
//   }
//   .step-content {
//     p {
//       height: 46px;
//       line-height: 26px;
//       margin: 0;
//       padding: 10px 10px 10px 20px;
//       color: #141736;
//       font-weight: bold;
//     }
//     /deep/ .el-step__description.is-finish {
//       padding-top: 10px;
//       color: #818590;
//       div + div {
//         margin-top: 5px;
//       }
//     }
//   }
// }
</style>
