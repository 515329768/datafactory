<template>
  <el-button
    v-if="deleteBut"
    plain
    size="small"
    @click="handleDelete"
    :disabled="disabled"
    >{{ buttonValue }}</el-button
  >

  <el-button
    v-else-if="defaultBut"
    plain
    size="small"
    :disabled="disabled"
    @click="handleClick"
  >
    <el-icon v-if="iconClass" style="font-size: 16px"><component :is="iconClass" /></el-icon>
    {{ buttonValue }}
  </el-button>

  <span v-else-if="blueBut" class="search-btn" @click="handleClick">{{
    buttonValue
  }}</span>
  <el-button plain size="small" :disabled="disabled" v-else-if="disabled">{{
    buttonValue
  }}</el-button>

  <el-upload
    :action="uploadUrl"
    :before-upload="beforeAvatarUpload"
    :on-success="fileUploadSuccess"
    :on-error="fileUploadFailed"
    :show-file-list="false"
    accept=".xlsx, .xls, .txt, .json"
    style="display: inline-block"
    v-else-if="importBut"
  >
    <el-button plain size="small">{{ buttonValue }}</el-button>
  </el-upload>

  <el-upload
    v-else-if="importDocBut"
    :action="uploadDocUrl"
    :before-upload="beforeDocUpload"
    :on-success="fileDocUploadSuccess"
    :on-error="fileDocUploadFailed"
    :show-file-list="false"
    accept=".doc, .docx, .txt"
    :class="{ uploadDocDisabled: uploadDocDisabled }"
    style="display: inline-block"
  >
    <el-button plain size="small">{{ buttonValue }}</el-button>
  </el-upload>

  <el-upload
    v-else-if="httpImportBut"
    :action="uploadUrlFun()"
    :on-success="fileUploadSuccess"
    :on-error="fileUploadFailed"
    :http-request="httpUpload"
    :show-file-list="false"
    accept=".xls, .xlsx"
    style="display: inline-block"
  >
    <el-button plain size="small">{{ buttonValue }}</el-button>
  </el-upload>
</template>

<script>
export default {
  props: {
    disabled: {
      type: Boolean,
      default: false,
      required: false,
    },
    buttonValue: {
      type: String,
      default: '空的字符串',
      required: true,
    },
    iconClass: {
      type: String,
      default: '',
      required: false,
    },
    buttonType: {
      //定义类型，如果是删除按钮，则需要提示是否删除
      type: String,
      default: 'default',
      required: true,
    },
    //------------上传按钮------------
    uploadUrl: {
      //上传文件的url,如果是上传按钮，则此项必填
      type: String,
      default: '',
    },
    //------------上传word按钮------------
    uploadDocUrl: {
      //上传文件的url,如果是上传按钮，则此项必填
      type: String,
      default: '',
    },

    //------------删除按钮------------
    noticeTitle: {
      type: String,
      default: '是否删除当前选中的记录?',
    },
    refreshPage: Function,
    exportErrorMessage: Function,
  },
  data() {
    return {
      //类型
      add: false,
      modify: false,
      deleteBut: false,
      exportBut: false,
      importBut: false,
      importDocBut: false,
      defaultBut: false,
      blueBut: false,
      httpImportBut: false,
    }
  },
  mounted() {
    switch (this.buttonType) {
      case 'deleteBut':
        this.deleteBut = true
        break
      case 'exportBut':
        this.exportBut = true
        break
      case 'importBut':
        this.importBut = true
        break
      case 'importDocBut':
        this.importDocBut = true
        break
      case 'httpImportBut':
        this.httpImportBut = true
        break
      case 'defaultBut':
        this.defaultBut = true
        break
      case 'modify':
        this.modify = true
        break
      case 'add':
        this.add = true
        break
      case 'blueBut':
        this.blueBut = true
        break
    }
  },
  methods: {
    uploadUrlFun() {
      return ''
    },
    /**
     * 删除记录之前做的事情
     * 比如判断是否选中为空
     */
    beforeDelete() {
      let outerResult = false
      this.$emit('beforeDelete', function (result) {
        outerResult = result
      })
      return outerResult
    },
    handleDelete() {
      //删除button需要有确认框
      console.log('handleDelete...')
      if (!this.beforeDelete() == true) return
      this.$confirm(this.noticeTitle, '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.$emit('handleDelete', '')
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
            showClose: true,
          })
        })
    },
    fileUploadFailed() {
      this.$message.error('文件上传失败')
      this.$emit('fileUploadFailed', '') //
    },
    fileDocUploadFailed() {
      this.$message.error('文件上传失败')
      this.$emit('fileDocUploadFailed', '') //
    },
    fileUploadSuccess(response) {
      this.$message.success('文件上传成功')
      this.$emit('fileUploadSuccess', response) //
    },
    fileDocUploadSuccess(response) {
      this.$message.success('文件上传成功')

      this.$emit('fileDocUploadSuccess', response) //
    },
    handleClick() {
      //点击处理
      this.$emit('handleClick', '')
    },
    httpUpload(file) {
      this.$emit('httpUpload', file) //
    },
    beforeUpload(file) {
      let fileName = file.name
      let isExcel =
        file.name.toLocaleLowerCase().endsWith('.xlsx') ||
        file.name.toLocaleLowerCase().endsWith('.xls')
      if (!isExcel) {
        this.$message.error('上传文件目前仅支持 Excel 格式!')
      }
      return isExcel
    },
    beforeAvatarUpload(file) {
      //目前仅支持excel
      let fileName = file.name
      console.log('要上传的文件是:' + fileName)
      let isExcel =
        file.name.toLocaleLowerCase().endsWith('.xlsx') ||
        file.name.toLocaleLowerCase().endsWith('.xls') ||
        file.name.toLocaleLowerCase().endsWith('.txt') ||
        file.name.toLocaleLowerCase().endsWith('.json') ||
        file.name.toLocaleLowerCase().endsWith('.csv')

      if (!isExcel) {
        this.$message.error('上传文件目前仅支持 Excel 格式!')
      } else {
        this.$emit('getFileName', fileName)
      }
      return isExcel
    },
    beforeDocUpload(file) {
      //目前仅支持doc
      let fileSize = file.size
      if (fileSize > 1048576) {
        console.log(fileSize)
        this.$message.error('上传文件不能超过1MB!')
        return false
      }
      let fileName = file.name
      console.log('要上传的文件是:' + fileName)
      let isDoc =
        file.name.toLocaleLowerCase().endsWith('.doc') ||
        file.name.toLocaleLowerCase().endsWith('.docx') ||
        file.name.toLocaleLowerCase().endsWith('.txt')

      if (!isDoc) {
        this.$message.error('上传文件目前仅支持Word格式!')
      }
      return isDoc
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.handle-btn {
  display: inline-block;
  width: 70px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  font-size: 14px;
  cursor: pointer;
  color: $mainColor;
  &.active {
    border-left: none;
  }

  &:hover {
    @include transitionBg;
  }
  &:focus {
    @include transitionBg;
  }
}

.search-btn {
  @include transitionBg;
  border-radius: 2px;
  border-left: 0;
  padding-top: 3px;
  padding-left: 18px;
  margin-top: 3px;
  width: 70px;
  height: 25px;
  &:hover {
    @include hoverTransitionBg;
  }
}
.uploadDocDisabled {
  cursor: not-allowed;
}
</style>

<style>
.uploadDocDisabled .el-upload {
  cursor: not-allowed;
}
</style>
