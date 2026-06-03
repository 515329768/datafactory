<template>
  <el-card
    class="box-card cardClass setting-box"
    :style="{ minHeight: scrollerHeight }"
    body-style="padding:0px;"
    shadow="never"
  >
    <div class="content-wrap">
      <div class="main-content">
        <el-tree
          :data="treeList"
          :props="defaultProps"
          @node-click="handleNodeClick"
          ref="tree"
          highlight-current
          node-key="id"
          :expand-on-click-node="false"
          :default-expanded-keys="expandedNodes"
        >
          <div class="custom-tree-node" slot-scope="{ node, data }">
            <span class="fl">{{ node.label }}</span>
            <span class="fr">
              <el-icon><el-icon-plus /></el-icon>
              <el-icon style="color: #f47171"><el-icon-delete /></el-icon>
              <el-icon style="color: #ff9b00"><el-icon-edit /></el-icon>
            </span>
          </div>
        </el-tree>
        <div class="my-editor-box">
          <div class="btn-group">
            <el-button
              size="small"
              plain
              @click="saveEditerContent"
              :disabled="isDisabled"
              >保存</el-button
            >
            <el-button
              size="small"
              plain
              @click="exportEditerContent"
              :disabled="isDisabled"
              >导出</el-button
            >
            <simple-button
              buttonValue="导入"
              buttonType="importDocBut"
              :uploadDocUrl="importAction"
              :disabled="isUpload"
              @fileDocUploadSuccess="fileDocUploadSuccess"
              style="margin: 0 10px"
            ></simple-button>
            <el-popover placement="right" width="320" trigger="hover">
              <div>
                导入文件的类型只支持Doc、Docx、Txt文件
                <br />导入文件的大小不能大于1MB
                <br />导入、导出、保存之前必须先新建或者选择左侧对应要导入的栏目
                <br />导出的为html文件
              </div>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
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

    <el-dialog title="新增栏目" :visible.sync="addDialogVisible" width="30%">
      <el-form
        :model="addForm"
        :rules="addRules"
        ref="addRuleForm"
        size="small"
      >
        <el-form-item
          label="栏目名称"
          :label-width="formLabelWidth"
          prop="name"
        >
          <el-input v-model="addForm.name" auto-complete="off"></el-input>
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

    <el-dialog title="修改栏目" :visible.sync="updateDialogVisible" width="30%">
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
  Edit as ElIconEdit,
  QuestionFilled as ElIconQuestion,
  Warning as ElIconWarning,
} from '@element-plus/icons'
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'
import { quillEditor } from 'vue-quill-editor'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import { ElMessage as Message } from 'element-plus'
import {
  createInstructionsTreeNodes,
  getEditerContentFromNode,
  updateInstructionsContent,
  addInstructionsName,
  deleteInstructions,
  updateInstructionsName,
  exportEditerContent,
} from '../../../api/introduction'
export default {
  components: {
    quillEditor,
    'simple-button': SimpleButton,
    ElIconPlus,
    ElIconDelete,
    ElIconEdit,
    ElIconQuestion,
    ElIconWarning,
  },
  name: 'Setting',
  data() {
    return {
      content: '',
      editorOption: {
        // some quill options
      },
      treeList: [],
      defaultProps: {
        children: 'nodes',
        label: 'text',
      },
      importAction: BaseUrl.importEditorUrl,
      treeName: '',
      treeId: '',
      // 新增节点相关
      addDialogVisible: false,
      formLabelWidth: '80px',
      addForm: {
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
      return window.innerHeight - 280 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 220 + 'px'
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
      if (this.currentKey == '') {
        this.isDisabled = true
        event.enable(false)
        this.$message({
          type: 'warning',
          message: '请选择左侧对应要编辑内容的栏目!',
        })
      } else {
        event.enable(true)
        this.isDisabled = false
      }
    },
    onEditorReady(quill) {
      //console.log("editor ready!", quill);
    },
    onEditorChange({ quill, html, text }) {
      // console.log("editor change!", quill, html, text);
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
                .then((response) => {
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
      //  this.deleteDialogVisible = true;
    },
    submitDeleteDialog() {
      let param = {
        id: this.deleteTreeId,
      }
      return new Promise((resolve, reject) => {
        deleteInstructions(param)
          .then((response) => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.createInstructionsTreeNodes()
            this.currentKey = ''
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
    },
    cancelAddDialog(formName) {
      this.addDialogVisible = false
      this.$refs[formName].resetFields()
    },
    submitAddDialog(formName) {
      if (this.addFlag == false) {
        this.addFlag = true
        this.$refs[formName].validate((valid) => {
          if (valid) {
            let param = {
              newTreeNode: this.$refs[formName].model.name,
              parentId: this.parentId,
            }
            return new Promise((resolve, reject) => {
              addInstructionsName(param)
                .then((response) => {
                  this.$message({
                    type: 'success',
                    message: '新增成功!',
                  })
                  this.currentAddId = response.data
                  this.addDialogVisible = false
                  this.addFlag = false
                  this.$refs['addRuleForm'].resetFields()
                  this.createInstructionsTreeNodes()
                })
                .catch((error) => {
                  this.addFlag = false
                  reject(error)
                })
            })
          } else {
            return false
          }
        })
      }
    },
    handleNodeClick(data, node) {
      this.currentKey = this.$refs.tree.getCurrentKey()
      console.log('getCurrentKey=' + this.currentKey)
      this.isDisabled = false
      this.isUpload = false
      this.treeId = data.id
      this.treeName = data.text
      this.getEditerContentFromNode()
    },
    // 保存
    saveEditerContent() {
      console.log(this.content)
      if (this.currentKey == '') {
        this.isDisabled = true
      } else {
        this.updateInstructionsContent()
        this.isDisabled = false
      }
    },
    // 导出
    exportEditerContent() {
      if (this.currentKey == '') {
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
        this.isDisabled = false
        _this.exportParams = {
          content: _this.content, //内容
          treeName: _this.treeName,
        }
        if (_this.treeName == '') {
          _this.exportParams.treeName = '帮助'
        }
        _this.exportParams.fileType = '.html'
        return new Promise((resolve, reject) => {
          exportEditerContent(_this.exportParams)
            .then((response) => {
              resolve(response)
              const blob = new Blob([response], {
                type: 'application/binary;charset=utf-8',
              })
              let fileName
              fileName = this.treeName + '.html'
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
        createInstructionsTreeNodes()
          .then((response) => {
            resolve(response)
            this.treeList = [response]
            if (this.currentAddId !== '') {
              this.$nextTick(function () {
                this.$refs.tree.setCurrentKey(this.currentAddId)
                this.treeId = this.currentAddId
                this.getEditerContentFromNode()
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
    getEditerContentFromNode() {
      let param = {
        id: this.treeId,
      }
      getEditerContentFromNode(param)
        .then((response) => {
          this.content = response.html
        })
        .catch((error) => {})
    },
    // 保存接口
    updateInstructionsContent() {
      let param = {
        id: this.treeId,
        content: this.content,
      }
      return new Promise((resolve, reject) => {
        updateInstructionsContent(param)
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
  },
  mounted() {
    this.createInstructionsTreeNodes()
    this.initButton()
    console.log('this is current quill instance object', this.editor)
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.box-card {
  border: 0;
  .main-content {
    display: flex;
    flex: 1;
  }
}
.btn-group {
  margin: 0 0px 10px 10px;
}
.quill-editor {
  margin: 0 0px 0px 10px;
  overflow: hidden;
  border: 1px solid #ccc;
}
.el-icon-plus {
  color: $mainColor;
}
</style>

<style>
.cardClass.setting-box {
  margin: 0;
  border: 0;
  padding: 15px;
}

.setting-box .el-tree {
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
