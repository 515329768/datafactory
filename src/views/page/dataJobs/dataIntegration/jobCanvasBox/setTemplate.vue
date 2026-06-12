<template>
  <div>
    <!-- :title="formInfo.jobId === '' ? '保存模板' : '编辑模板' " -->
    <el-dialog
      :title="
        formInfo.jobId !== '' && $route.name === 'jobCanvas'
          ? '编辑模板'
          : '保存模板'
      "
      v-model="isShow"
      width="700px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div class="content">
        <el-form
          :model="formInfo"
          :rules="rules"
          ref="ruleForm"
          label-width="100px"
          size="small"
        >
          <el-form-item label="模板名称：" prop="jobName">
            <el-input v-model="formInfo.jobName"></el-input>
          </el-form-item>
          <p>基本类型</p>
          <el-form-item label="模板类型：" prop="rootPathName">
            <el-select
              v-model="formInfo.rootPathName"
              filterable
              allow-create
              default-first-option
              @change="changeRootpath"
              placeholder="请选择模板类"
            >
              <el-option
                v-for="item in treeData"
                :key="item.id"
                :label="item.name"
                :value="item.name"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="模板描述：">
            <el-input type="textarea" v-model="formInfo.desc"></el-input>
          </el-form-item>
          <el-row>
            <el-col :span="12">
              <el-form-item label="创建人员：">{{ userName }}</el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="创建时间：">{{
                formInfo.createDate
              }}</el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button class="footer-btn" @click="closeDialog">取 消</el-button>
        <el-button class="footer-btn-submit" type="primary" @click="confirm"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  templateSaveAsData,
  templateSaveFromJobData,
  getTemplateTreeData,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
import { getAllInfo } from '@/utils/auth'
import { formatDate } from '@/utils/index'
import { Decrypt } from '@/plugins/crypopjs'
export default {
  props: {
    dialogVisible: {
      type: null
    },
    templateDetail: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,

      userName: Decrypt(decodeURIComponent(getAllInfo('userName'))),
      formInfo: {
        jobId: '',
        jobName: '',
        rootPathId: undefined,
        rootPathName: '',
        desc: '',
        creator: getAllInfo('userName'),
        createDate: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      },
      treeData: [],
      treeFirstpathMap: {},
      rules: {
        jobName: [
          { required: true, message: '请输入模板名称', trigger: 'blur' },
        ],
        rootPathName: [
          { required: true, message: '请输入模板类型', trigger: 'blur' },
        ],
      },
    }
  },
  watch: {
    dialogVisible(newval, oldval) {
      this.isShow = newval
    },
    templateDetail: {
      handler(val) {
        if (!this.dialogVisible) return
        console.log('templateDetail', val)
        if (
          val.jobId &&
          val.jobId !== '' &&
          this.$route.name === 'jobCanvas' &&
          !val.subPathId
        ) {
          // val.subPathId可判断该弹窗不是画布-模板-编辑
          this.formInfo = Object.assign(this.formInfo, val, {
            jobName: val.jobName,
          })
        } else {
          this.formInfo = Object.assign(this.formInfo, val, {
            jobName: val.jobName + '模板',
            createDate: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
          })
        }
        this.getTreeData()
      },
      deep: true,
    },
  },
  methods: {
    getTreeData() {
      return new Promise((resolve, reject) => {
        getTemplateTreeData({})
          .then((response) => {
            resolve(response)
            this.treeData = response.data || []
            this.$bus.emit('templateTree', this.treeData)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    changeRootpath(val) {
      this.treeData &&
        this.treeData.forEach((node) => {
          if (val === node.name) {
            this.formInfo.rootPathId = node.id
          }
        })
    },
    closeDialog() {
      let obj = {
        jobId: '',
        jobName: '',
        rootPathId: undefined,
        rootPathName: '',
        desc: '',
        creator: getAllInfo('userName'),
      }
      Object.assign(this.formInfo, obj)
      this.isShow = false
      this.$emit('hideDialog')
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
    confirm() {
      console.log('confirm==templateDetail', this.templateDetail)
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          // 处理rootPathId值
          let rootPath =
            (this.treeData &&
              this.treeData.filter(
                (item) => item.name === this.formInfo.rootPathName
              )) ||
            []
          if (rootPath.length > 0) {
            this.formInfo.rootPathId = rootPath[0].id
          } else {
            this.formInfo.rootPathId = ''
          }

          let params = Object.assign(this.formInfo, {
            graphInfoVO: this.templateDetail.graphInfoVO,
          })
          let _params = {
            creator: params.creator,
            createDate: params.createDate,
            desc: params.desc,
            graphInfoVO: params.graphInfoVO,
            jobId: params.jobId,
            jobName: params.jobName,
            rootPathId: params.rootPathId,
            rootPathName: params.rootPathName,
          }
          let API = null
          if (this.formInfo.saveFromJob) {
            delete params.saveFromJob
            API = templateSaveFromJobData(_params)
          } else {
            API = templateSaveAsData(
              Object.assign(_params, {
                userName: this.getUserName(),
              })
            )
          }
          return new Promise((resolve, reject) => {
            API.then((response) => {
              resolve(response)
              this.$message.success('保存成功')
              this.$emit(
                'getTemplateInfo',
                Object.assign(this.formInfo, {
                  jobId: response.data,
                }),
                1
              )
              this.isShow = false
            }).catch((error) => {
              reject('模板保存接口报错' + error)
            })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.content {
  p {
    margin: 0 0 10px 10px;
    padding: 0 10px;
    height: 28px;
    line-height: 28px;
    background-color: #e0f1f5;
    color: #141736;
    font-weight: bold;
    border-radius: 5px;
  }
}
</style>
