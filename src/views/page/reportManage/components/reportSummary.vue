<template>
  <el-card
    class="box-card cardClass summary-box"
    :style="{ minHeight: scrollerHeight }"
    body-style="padding:0px;"
    shadow="never"
  >
    <div class="content-wrap">
      <div class="main-content">
        <el-tree
          :data="treeList"
          @node-click="handleNodeClick"
          ref="tree"
          highlight-current
          node-key="id"
          :default-expanded-keys="expandedNodes"
          :expand-on-click-node="false"
        >
          <div class="custom-tree-node" slot-scope="{ node, data }">
            <span class="fl">{{ node.label }}</span>
            <span class="fr">
              <el-icon><el-icon-plus /></el-icon>
              <el-icon style="color: #f47171"><el-icon-delete /></el-icon>
              <!-- <i
                  v-if="data.level === 1 && data.id !== ''"
                  class="el-icon-edit"
                  style="color:#ff9b00"
                  @click="updateNode(node,data)"
                ></i> -->
            </span>
          </div>
        </el-tree>

        <div class="my-editor-box">
          <div class="btn-group" style="height: 30px">
            <simple-button
              buttonValue="保存"
              buttonType="defaultBut"
              @handleClick="saveEditerContent"
              :class="{ isDisabled: isDisabled }"
            ></simple-button>
            <simple-button
              buttonValue="导出"
              buttonType="defaultBut"
              @handleClick="exportReportSummaryContent"
              :class="{ isDisabled: isDisabled }"
            ></simple-button>
          </div>

          <quill-editor
            v-model="content"
            ref="myQuillEditor"
            :options="editorOption"
            @blur="onEditorBlur($event)"
            @focus="onEditorFocus($event)"
            @ready="onEditorReady($event)"
            :style="{ height: tableHeight }"
          ></quill-editor>
        </div>
      </div>
    </div>

    <el-dialog
      :title="addDialogTitle"
      :visible.sync="addDialogVisible"
      width="30%"
    >
      <el-form
        :model="addForm"
        :rules="addRules"
        ref="addRuleForm"
        size="small"
      >
        <el-form-item :label-width="formLabelWidth" prop="type">
          <el-radio v-model="addForm.type" label="single"
            >单个报告汇总:
            <el-select
              v-model="addForm.reportVersion"
              size="small"
              placeholder="请选择报告版本"
              style="width: 140px; margin-left: 10px"
            >
              <el-option
                v-for="(item, index) in timeList"
                :key="index"
                :label="item"
                :value="item"
              />
            </el-select>
          </el-radio>
          <el-radio
            v-model="addForm.type"
            label="batch"
            style="margin: 10px 0 0"
            >批量报告汇总:
            <el-date-picker
              style="margin-left: 10px"
              v-model="addForm.reportDateRange"
              type="daterange"
              align="right"
              range-separator="——"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              size="small"
            ></el-date-picker>
          </el-radio>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="cancelAddDialog('addRuleForm')"
          >取 消</el-button
        >
        <el-button
          type="primary"
          size="small"
          @click="submitAddDialog('addRuleForm')"
          >确 定</el-button
        >
      </span>
    </el-dialog>

    <el-dialog title="删除栏目" :visible.sync="deleteDialogVisible" width="30%">
      <span>
        <el-icon style="color: #e6a23c"><el-icon-warning /></el-icon>
        此操作将永久删除栏目及栏目下所有文件, 是否继续?
      </span>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="deleteDialogVisible = false"
          >取 消</el-button
        >
        <el-button size="small" type="primary" @click="submitDeleteDialog"
          >确 定</el-button
        >
      </span>
    </el-dialog>

    <el-dialog
      title="修改栏目"
      :visible.sync="updateDialogVisible"
      width="30%"
      center
    >
      <el-form
        :model="updateForm"
        :rules="addRules"
        ref="updateRuleForm"
        size="small"
      >
        <el-form-item
          label="栏目名称"
          :label-width="formLabelWidth"
          prop="name"
        >
          <el-input v-model="updateForm.name" auto-complete="off"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="cancelUpdateDialog('updateRuleForm')"
          >取 消</el-button
        >
        <el-button
          type="primary"
          size="small"
          @click="submitUpdateDialog('updateRuleForm')"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </el-card>
</template>

<script>
import {
  Plus as ElIconPlus,
  Delete as ElIconDelete,
  Warning as ElIconWarning,
} from '@element-plus/icons'
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'
import { quillEditor } from 'vue-quill-editor'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import { ElMessage as Message } from 'element-plus'
import { parseTime } from '@/utils/index'
import {
  deleteReportSummaryByID,
  getReportNodeTree,
  getReportSummaryByID,
  exportReportSummaryContent,
  getReportTimeByTaskID,
  saveOrUpdateSummary,
} from '@/api/reporter'

// updateInstructionsName,
import { updateInstructionsName } from '@/api/introduction'

export default {
  components: {
    quillEditor,
    'simple-button': SimpleButton,
    ElIconPlus,
    ElIconDelete,
    ElIconWarning,
  },
  name: 'Setting',
  data() {
    return {
      addDialogTitle: '',
      timeList: [],
      currentNode: {},
      content: '',
      reportId: '',
      editorOption: {
        modules: {
          toolbar: [
            [
              'bold', //粗体
              { color: [] }, //颜色
              { background: [] }, //背景色
              { font: [] }, //字体
              'code', //内联代码
              'italic', //斜体
              'link',
              { size: ['small', false, 'large', 'huge'] }, //字体大小
              { header: [1, 2, 3, 4, 5, false] }, //标题
              { header: 1 }, //标题
              { header: 2 }, //标题
              'strike', //删除线
              { script: 'sub' },
              { script: 'super' },
              'underline', //下划线
              'blockquote', //引用
              { indent: '-1' }, //缩进
              { indent: '+1' }, //缩进
              { list: 'ordered' }, //列表
              { list: 'bullet' }, //列表
              { align: [] },
              { direction: 'rt1' }, //文本方向
              'code-block', //代码
              'formula', //公式
              //'image',
              //'vedio',
              'clean', //清除样式
            ],
          ],
        },
        // some quill options
      },
      treeList: [],
      defaultProps: {
        children: 'nodes',
        label: 'text',
      },
      currentTaskID: '', //任务ID
      currentDataName: '', //任务中文名
      importAction: BaseUrl.importEditorUrl,
      treeName: '',
      treeId: '',
      // 新增节点相关
      addDialogVisible: false,
      formLabelWidth: '80px',
      addForm: {
        reportVersion: '',
        type: 'single',
        name: '',
      },
      addRules: {
        name: [{ required: true, message: '请输入栏目名称', trigger: 'blur' }],
      },
      parentId: '',
      addFlag: false,
      // 删除节点相关
      deleteDialogVisible: false,
      deleteTreeId: '',
      // 修改节点相关
      updateDialogVisible: false,
      updateForm: {
        name: '',
      },
      updateFlag: false,
      updateOldId: '',
      expandedNodes: [],
      currentKey: '',
      currentAddId: '',
      isUpload: false,
      isDisabled: false,
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 80 + 'px'
    },
    editor() {
      return this.$refs.myQuillEditor.quill
    },
  },
  // 如果需要手动控制数据同步，父组件需要显式地处理changed事件
  methods: {
    onEditorBlur(quill) {
      // console.log("editor blur!", quill);
    },
    initButton() {
      if (this.currentKey == '') {
        this.isUpload = true
        this.isDisabled = true
      } else {
        console.log(this.currentKey)
        this.isUpload = false
        this.isDisabled = false
      }
    },
    fileDocUploadSuccess(val) {
      this.content = val.data
      this.saveEditerContent()
      //this.expandedNodes = [this.treeId];
    },
    onEditorFocus(event) {
      console.log('currentNode1:', this.currentNode)

      if (this.treeList[0].children == null) {
        //还没有添加过日期，则需要直接跳出添加框
        this.addDialogVisible = true
        this.addDialogTitle = '请先添加一个汇总'
        return
      }

      if (
        this.currentNode.level === undefined ||
        this.currentNode.level === 'undefined'
      ) {
        this.isDisabled = true
        event.enable(false)

        this.$message({
          type: 'warning',
          message: '请点击左侧报告名，并选择日期.',
        })
      } else if (this.currentNode.level == 0) {
        //点击父节点不允许写内容,并清除输入框中内容
        this.isDisabled = true
        event.enable(false)
        this.$message({
          type: 'warning',
          message: '请点击左侧报告名，并选择日期.',
        })
      } else {
        event.enable(true)
        this.isDisabled = false
      }
    },
    onEditorReady(quill) {},
    onEditorChange({ quill, html, text }) {
      this.content = html
    },
    // 修改节点
    updateNode(node, data) {
      this.expandedNodes = [data.id]
      this.currentAddId = data.id
      this.updateDialogVisible = true
      this.updateForm.name = data.text
      this.updateOldId = data.id
    },
    cancelUpdateDialog(formName) {
      this.updateDialogVisible = false
      this.$refs[formName].resetFields()
    },
    submitUpdateDialog(formName) {
      if (this.updateFlag == false) {
        this.updateFlag = true
        this.$refs[formName].validate((valid) => {
          if (valid) {
            let param = {
              newNodeName: this.$refs[formName].model.name,
              id: this.updateOldId,
            }
            return new Promise((resolve, reject) => {
              updateInstructionsName(param)
                .then(() => {
                  this.$message({
                    type: 'success',
                    message: '修改成功!',
                  })
                  this.updateDialogVisible = false
                  this.updateFlag = false
                  this.$refs['updateRuleForm'].resetFields()
                  this.createInstructionsTreeNodes()
                })
                .catch((error) => {
                  this.updateFlag = false
                  reject(error)
                })
            })
          } else {
            return false
          }
        })
      }
    },
    // 删除节点
    deleteNode(node, data) {
      console.log(node)
      if (node.previousSibling == null) {
        if (node.parent !== null) {
          this.expandedNodes = [node.parent.data.id]
        }
      } else {
        this.expandedNodes = [node.previousSibling.data.id]
      }
      this.deleteTreeId = data.id
      this.$confirm('此操作将永久删除栏目及栏目下所有文件, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.submitDeleteDialog()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
      //this.deleteDialogVisible = true;
    },
    submitDeleteDialog() {
      console.log('currentNode:', this.currentNode)
      let param = {
        id: this.currentNode.id,
      }
      return new Promise((resolve, reject) => {
        deleteReportSummaryByID(param)
          .then((response) => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.createInstructionsTreeNodes()
            this.isDisabled = true
            this.content = ''
            this.isUpload = true
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 增加节点
    append(node, data) {
      this.expandedNodes = [data.id]
      this.parentId = data.id
      this.addDialogVisible = true
      this.addDialogTitle = '新增汇总'
    },
    cancelAddDialog(formName) {
      this.addDialogVisible = false
      this.$refs[formName].resetFields()
    },
    submitAddDialog(formName) {
      console.log('currentNode', this.currentNode)
      let dateStr
      if (this.addForm.type === 'single') {
        dateStr = this.addForm.reportVersion
      } else {
        dateStr =
          parseTime(this.addForm.reportDateRange[0], '{y}-{m}-{d}') +
          '~' +
          parseTime(this.addForm.reportDateRange[1], '{y}-{m}-{d}')
      }

      if (this.addFlag == false) {
        this.addFlag = true
        let param = {
          taskId: this.currentTaskID,
          dateStr: dateStr,
          content: '', //内容，新增肯定为空
          type: 'add', //操作类型
          summaryType: this.addForm.type, //
        }
        console.log('新增时提交的参数：', param)

        saveOrUpdateSummary(param)
          .then((response) => {
            this.$message({
              type: 'success',
              message: '新增成功!',
            })
            this.currentAddId = response.data
            this.addDialogVisible = false
            this.addFlag = false
            this.currentNode.level = 1
            this.currentNode.id = this.currentAddId
            this.createInstructionsTreeNodes() //重新获取右边树形图
          })
          .catch((error) => {
            this.addFlag = false
          })
      }
    },
    handleNodeClick(data, node) {
      this.currentNode = data
      this.isDisabled = false
      this.isUpload = false
      this.treeId = data.id
      this.treeName = data.text
      if (this.currentNode.level == 0) {
        this.content = ''
      }
      this.getReportSummaryByID()
    },
    // 保存
    saveEditerContent() {
      console.log(this.content)
      console.log('currentNode:', this.currentNode)
      if (this.currentNode.id === undefined || this.currentNode.id === '') {
        this.isDisabled = true
      } else {
        this.saveOrUpdateSummary()
        this.isDisabled = false
      }
    },
    // 导出
    exportReportSummaryContent() {
      if (this.currentNode.id === undefined || this.currentNode.id === '') {
        this.isDisabled = true
      } else {
        let _this = this
        if (
          _this.content == '' ||
          _this.content == null ||
          _this.content == undefined
        ) {
          this.$message({
            type: 'error',
            message: '导出内容不能为空！',
          })
          return false
        }
        console.log('_this.currentNode:', _this.currentNode)
        this.isDisabled = false

        let exportParams = {
          content: _this.content, //内容
        }
        console.log('exportParams:', exportParams)
        return new Promise((resolve, reject) => {
          exportReportSummaryContent(exportParams)
            .then((response) => {
              resolve(response)
              const blob = new Blob([response], {
                type: 'application/binary;charset=utf-8',
              })
              let fileName
              fileName =
                _this.currentDataName +
                '(' +
                _this.currentNode.label +
                ')' +
                '.html'
              const elink = document.createElement('a')
              elink.download = fileName
              elink.style.display = 'none'
              elink.href = URL.createObjectURL(blob)
              document.body.appendChild(elink)
              elink.click()
              URL.revokeObjectURL(elink.href)
              document.body.removeChild(elink)
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },

    // 获取左侧目录
    createInstructionsTreeNodes() {
      return new Promise((resolve, reject) => {
        getReportNodeTree({ taskID: this.currentTaskID })
          .then((response) => {
            this.treeList = response.data
            if (this.currentAddId !== '') {
              this.$nextTick(function () {
                this.$refs.tree.setCurrentKey(this.currentAddId)
                this.treeId = this.currentAddId
                this.getReportSummaryByID()
              })
            }
          })
          .catch((error) => {
            reject(error)
            this.treeList = []
          })
      })
    },
    // 点击获取editer内容
    getReportSummaryByID() {
      console.log('getReportSummaryByID,this.currentNode', this.currentNode)
      let param = {
        id: this.currentNode.id,
      }
      return new Promise((resolve, reject) => {
        getReportSummaryByID(param)
          .then((response) => {
            if (response.data) {
              this.content = response.data.content
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 保存接口
    saveOrUpdateSummary() {
      let param = {
        id: this.currentNode.id,
        content: this.content,
        type: 'update',
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateSummary(param)
          .then((response) => {
            if (response) {
              this.sendMessage('内容保存成功', 'success')
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
    initTimeList() {
      return new Promise((resolve, reject) => {
        getReportTimeByTaskID({ taskID: this.currentTaskID })
          .then((response) => {
            if (response) {
              this.timeList = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
  mounted() {
    if (this.$route.query.taskID && this.$route.query.dataName) {
      this.currentTaskID = this.$route.query.taskID
      this.currentDataName = this.$route.query.dataName //用于文件名
      this.reportId = this.$route.query.reportId
    }
    this.initTimeList()
    this.createInstructionsTreeNodes()
    this.initButton()
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.btn-group {
  border-radius: 2px;
  border: 1px solid $mainColor;
  margin: 0 0px 10px 10px;
  display: inline-block;
}
.quill-editor {
  margin: 0 0px 0px 10px;
  overflow: hidden;
  border: 1px solid #ccc;
}
.el-icon-plus {
  color: $mainColor;
}
.cardClass {
  margin: 15px 15px;
  border: 0;
}
</style>

<style>
.summary-box .main-content {
  display: flex;
  flex: 1;
}
.summary-box .el-tree {
  width: 280px;
  height: 100%;
  background: #fff;
  font-size: 14px;
}
.custom-tree-node {
  width: 100%;
}
.custom-tree-node .fl {
  float: left;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.custom-tree-node .fr {
  float: right;
  margin-right: 15px;
}
.custom-tree-node span i {
  padding: 0 2px;
}
.my-editor-box {
  background-color: #fff;
  border-radius: 3px;
  width: calc(100% - 280px);
  position: relative;
  top: 0;
  bottom: 0;
  margin: auto 0;
}
.my-editor-box .ql-toolbar.ql-snow {
  border: 0;
  border-bottom: 1px solid #ccc;
}
.my-editor-box .ql-container.ql-snow {
  border: 0;
}
.ql-container {
  height: calc(100% - 65px);
}
.isDisabled {
  cursor: not-allowed !important;
}
</style>
