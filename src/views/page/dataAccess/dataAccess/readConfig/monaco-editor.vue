<template>
  <div class="edit">
    <!-- monaco-editor编辑器 -->
    <div
      ref="container"
      :class="`monaco-editor`"
      style="width: 100%; height: 100%"
    ></div>
  </div>
</template>

<script>
import * as monaco from 'monaco-editor'
import sqlFormatter from 'sql-formatter'

export default {
  props: {
    monacoValue: {
      type: String,
      default: () => '',
    },
  },
  data() {
    return {
      // 编辑器主要配置
      defaultOpts: {
        foldingStrategy: 'indentation', // 代码可分小段折叠
        fontSize: 14, // 字体大小
        wordWrap: true, // 换行
        theme: 'myTheme', // 编辑主题：vs, hc-black, vs-dark....
        roundedSelection: true, // 右侧不显示编辑器预览框
        scrollBeyondLastLine: false,
        overviewRulerBorder: false, // 不要滚动条的边框
        automaticLayout: true, // 自动布局
        autoIndent: true, // 自动缩进
        tabSize: 4, //tab缩进长度
        quickSuggestions: true, // 代码提示
        wordBasedSuggestions: true, // 代码提示
        acceptSuggestionOnEnter: 'on', // 按enter键选中提示
        lineNumbers: 'off', // 控制行号的显示
        language: 'sql', // 支持语法
        // readOnly: false // 只读
        minimap: {
          // 关闭小地图
          enabled: false,
        },
      },
      monacoEditor: null, // 编辑器实例
      provider: null, // 自定义提示实例
      diffEditor: null, // 对比实例
      suggestionsValue: [], // 自定义提示值
      suggestionsValue2: [], // 自定义提示值
      providerHoverValue: [], // 鼠标悬浮自定义提示值
      providerHoverRange: {}, // 鼠标悬浮自定义提示值的高亮选中范围
    }
  },
  mounted: function () {
    /**
     * 自定义主题
     */
    monaco.editor.defineTheme('myTheme', {
      base: 'vs',
      inherit: true,
      rules: [
        //   { token: 'comment', foreground: '#888888' },   // 注释
        //   { token: 'keyword', foreground: '#529ED6' },   // 关键字
        //   { token: 'operator', foreground: '#F800F8' },   // 关键字
        //   { token: 'identifier', foreground: '#9185ad' },  // 字符
        //   { token: 'delimiter', foreground: '#b2b3b9' },  // 标识符;,.()
        //   { token: 'string.sql', foreground: '#dedb5a' },  // 字符串
        //   { token: 'number.sql', foreground: '#dedb5a' },  // 数字
        //   { background: "#08304a"}      // 小地图颜色
      ],
      colors: {
        'editor.lineHighlightBorder': '#dadada', // 高亮行边框
        'editor.background': '#fff', // 背景颜色
      },
    })
    monaco.editor.setTheme('myTheme')

    /**
     * 初始化编辑器
     */
    this.init()
  },
  watch: {
    monacoValue: {
      handler() {
        this.init()
      },
      deep: true,
    },
  },
  methods: {
    init: function () {
      // this.$refs.container.innerHTML = '';
      this.monacoEditor && this.dispose()

      // 初始化container的内容
      let editorOptions = Object.assign(this.defaultOpts, {
        value: this.monacoValue,
      })

      // 生成编辑器对象
      this.monacoEditor = monaco.editor.create(
        this.$refs.container,
        editorOptions
      )

      // 监听编辑器content变化事件
      this.monacoEditor.onDidChangeModelContent(() => {
        this.$emit('contentChange', this.monacoEditor.getValue())
      })

      // 光标定位到文本最后一行
      let endLineNumber = this.monacoEditor.getModel().getLineCount()
      let endColumn = this.monacoEditor
        .getModel()
        .getLineMaxColumn(endLineNumber)
      this.monacoEditor.setPosition({
        lineNumber: endLineNumber,
        column: endColumn,
      })

      // 窗口变化编辑器自适应
      let _this = this
      window.onresize = function () {
        if (_this.monacoEditor && !_this.isDiff) {
          const content = _this.monacoEditor.getValue()
          _this.monacoValue = content
          _this.init()
        }
      }

      // format格式化
      this.$nextTick(() => {
        this.monacoEditor &&
          this.monacoEditor.getAction('editor.action.formatDocument').run()
      })
    },

    /**
     * 文本对比高亮显示
     * @param {String} v1 文本1内容
     * @param {String} v2 文本2内容
     */
    showDiffEditor(v1, v2) {
      this.monacoEditor && this.monacoEditor.dispose()
      let originalModel = monaco.editor.createModel(v1)
      let modifiedModel = monaco.editor.createModel(v2)

      this.monacoEditor = monaco.editor.createDiffEditor(this.$refs.container, {
        readOnly: true,
      })
      if (v1 !== null || v2 !== null) {
        this.monacoEditor.setModel({
          original: originalModel,
          modified: modifiedModel,
        })
      }
    },
    // 全局搜索(查找)
    searchEdit() {
      this.monacoEditor.trigger('anyString', 'actions.find')
    },

    // 格式化
    fomatter() {
      let formatteSqlValue = sqlFormatter.format(this.getValue())
      // this.setValue(formatteSqlValue);
      // 选中所有文本
      let endLineNumber = this.monacoEditor.getModel().getLineCount()
      let endColumn = this.monacoEditor
        .getModel()
        .getLineMaxColumn(endLineNumber)
      this.monacoEditor.setSelection({
        startLineNumber: 0,
        startColumn: 0,
        endLineNumber: endLineNumber,
        endColumn: endColumn,
      })
      this.insertContent(formatteSqlValue)
    },
    // 恢复
    reDo() {
      this.monacoEditor.getModel().redo()
    },
    // 撤销
    unDo() {
      this.monacoEditor.getModel().undo()
    },
    /**
     * 供父组件调用手动获取值
     */
    getValue() {
      return this.monacoEditor.getValue()
    },
    /**
     * 供父组件调用手动获取值
     */
    setValue(val) {
      return this.monacoEditor.setValue(val)
    },
    /**
     * 供父组件调用手动销毁
     */
    dispose() {
      if (this.monacoEditor) {
        if (this.monacoEditor.getModel()) {
          this.monacoEditor.getModel().dispose()
        }
        this.monacoEditor.dispose()
        this.monacoEditor = null
      }
      if (this.provider) {
        this.provider.dispose()
        this.provider = null
      }
      if (this.providerHover) {
        this.providerHover.dispose()
        this.providerHover = null
      }
    },

    /**
     * 插入文本
     */
    insertContent(text) {
      if (this.monacoEditor) {
        let selection = this.monacoEditor.getSelection()
        let range = new monaco.Range(
          selection.startLineNumber,
          selection.startColumn,
          selection.endLineNumber,
          selection.endColumn
        )
        let id = { major: 1, minor: 1 }
        let op = {
          identifier: id,
          range: range,
          text: text,
          forceMoveMarkers: true,
        }
        this.monacoEditor.executeEdits(this.root, [op])
        this.monacoEditor.focus()
      }
    },
  },
  beforeDestroy() {
    this.dispose()
  },
}
</script>

<style lang="scss" scoped>
.edit {
  width: 100%;
  height: 100%;
}
</style>
