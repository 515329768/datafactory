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
    opts: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      // 编辑器主要配置
      defaultOpts: {
        foldingStrategy: 'indentation', // 代码可分小段折叠
        fontSize: 14, // 字体大小
        wordWrap: true, // 换行
        // theme: 'myTheme', // 编辑主题：vs, hc-black, vs-dark....
        theme: 'Visual Studio', // 编辑主题：vs, hc-black, vs-dark....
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
     * 初始化编辑器
     */
    this.init()
  },
  methods: {
    init: function () {
      // this.$refs.container.innerHTML = '';
      this.monacoEditor && this.dispose()

      // 初始化container的内容
      let editorOptions = Object.assign(this.defaultOpts, this.opts)

      // 生成编辑器对象
      this.monacoEditor = monaco.editor.create(
        this.$refs.container,
        editorOptions
      )

      //  添加右键菜单
      this.addContextMenu()

      // 监听编辑器content变化事件
      this.monacoEditor.onDidChangeModelContent(() => {
        this.$emit('contentChange', this.monacoEditor.getValue())
      })

      // 监听粘贴事件（触发提示）
      this.monacoEditor.onDidPaste(() => {
        this.monacoEditor.trigger(
          'triggerSuggest',
          'editor.action.triggerSuggest'
        )

        let textUntilPosition = this.monacoEditor.getModel().getValueInRange({
          startLineNumber: this.monacoEditor.getPosition().lineNumber,
          startColumn: 1,
          endLineNumber: this.monacoEditor.getPosition().lineNumber,
          endColumn: this.monacoEditor.getPosition().column,
        })
        let spaceLastIndexOf = textUntilPosition.lastIndexOf(' ')
        if (spaceLastIndexOf >= 0) {
          textUntilPosition = textUntilPosition.substring(
            spaceLastIndexOf + 1,
            textUntilPosition.length
          )
        }
        //获取输入的内容最后一个字符
        let lastChart = textUntilPosition.substring(
          textUntilPosition.length - 1,
          textUntilPosition.length
        )

        if (textUntilPosition == '') {
          this.insertContent(`\n`)
        } else if (!/^\w+$/.test(lastChart)) {
          this.insertContent(`\n`)
        }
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
          _this.opts.value = content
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
     * 自定义提示
     */
    initProvider() {
      // console.log('提示内容的图标', monaco.languages.CompletionItemKind)
      let vm = this
      this.provider = monaco.languages.registerCompletionItemProvider('sql', {
        provideCompletionItems: function (model, position) {
          let textUntilPosition = model.getValueInRange({
            startLineNumber: position.lineNumber,
            startColumn: 1,
            endLineNumber: position.lineNumber,
            endColumn: position.column,
          })
          if (
            textUntilPosition.length == 0 ||
            textUntilPosition.endsWith(' ')
          ) {
            vm.suggestionsValue = null
            vm.suggestionsValue2 = null
            vm.insertContent(' ')
            vm.monacoEditor.setSelection({
              startLineNumber: position.lineNumber,
              startColumn: position.column,
              endLineNumber: position.lineNumber,
              endColumn: position.column + 1,
            })
            vm.insertContent('')
            return false
          }

          let spaceLastIndexOf = textUntilPosition.lastIndexOf(' ')
          if (spaceLastIndexOf >= 0) {
            textUntilPosition = textUntilPosition.substring(
              spaceLastIndexOf + 1,
              textUntilPosition.length
            )
          }
          let commaLastIndexOf = textUntilPosition.lastIndexOf(',')
          if (commaLastIndexOf >= 0) {
            textUntilPosition = textUntilPosition.substring(
              commaLastIndexOf + 1,
              textUntilPosition.length
            )
          }
          let textUntilPositionSplit = textUntilPosition.split('.')

          if (
            textUntilPosition.endsWith('.') &&
            textUntilPositionSplit.length == 2 &&
            (vm.suggestionsValue2 == null || vm.suggestionsValue2.length == 0)
          ) {
            let params = {
              sql: vm.monacoEditor.getValue(),
              key: textUntilPosition,
            }
            vm.$api
              .post('/monacoeidtor/getEidtorKeywordsTipByTableAlias', params)
              .then((res) => {
                vm.suggestionsValue2 = JSON.parse(JSON.stringify(res.data))
                if (
                  vm.suggestionsValue2 != null &&
                  vm.suggestionsValue2.length > 0
                ) {
                  vm.monacoEditor.trigger(
                    'triggerSuggest',
                    'editor.action.triggerSuggest'
                  )
                }
              })
              .catch(() => {
                vm.suggestionsValue2 = null
              })
          }
          if (vm.suggestionsValue2 != null && vm.suggestionsValue2.length > 0) {
            let value = JSON.parse(JSON.stringify(vm.suggestionsValue2))
            vm.suggestionsValue2 = null
            return {
              suggestions: value,
            }
          } else {
            if (
              vm.suggestionsValue == null ||
              vm.suggestionsValue.length == 0
            ) {
              vm.getEidtorKeywordsTip(textUntilPosition)
            }

            if (
              textUntilPosition.length > 0 &&
              vm.suggestionsValue != null &&
              vm.suggestionsValue.length > 0
            ) {
              let value = JSON.parse(JSON.stringify(vm.suggestionsValue))
              vm.suggestionsValue = null
              return {
                suggestions: value,
              }
            }
          }
        },
        triggerCharacters: ['.'], //触发提示的字符，可以多个
      })
    },

    /**
     * 鼠标悬浮提示表的结构信息
     */
    initProviderHover() {
      let vm = this
      this.providerHover = monaco.languages.registerHoverProvider('sql', {
        provideHover: function (model, position, token) {
          let lineText = model.getLineContent(position.lineNumber)
          let positionWord = model.getWordAtPosition(position)

          if (positionWord != null) {
            let positionWordText = positionWord.word
            let positionWordStartColumn = positionWord.startColumn
            let positionWordEndColumn = positionWord.endColumn
            let positionWordPointPrefix = model.getWordAtPosition({
              lineNumber: position.lineNumber,
              column: positionWordStartColumn - 1,
            })
            let positionWordPointSuffix = model.getWordAtPosition({
              lineNumber: position.lineNumber,
              column: positionWordEndColumn + 1,
            })
            let range_startColumn = positionWordStartColumn
            let range_endColumn = positionWordEndColumn
            if (positionWordPointPrefix != null) {
              let positionWordPointPrefixValue = model.getValueInRange({
                startLineNumber: position.lineNumber,
                startColumn: positionWordStartColumn - 1,
                endLineNumber: position.lineNumber,
                endColumn: positionWordStartColumn,
              })

              if (positionWordPointPrefixValue == '.') {
                let positionWordPointPrefixText = positionWordPointPrefix.word
                positionWordText =
                  positionWordPointPrefixText + '.' + positionWordText
                range_startColumn = positionWordPointPrefix.startColumn
              }
            }
            if (positionWordPointSuffix != null) {
              let positionWordPointSuffixValue = model.getValueInRange({
                startLineNumber: position.lineNumber,
                startColumn: positionWordEndColumn + 1,
                endLineNumber: position.lineNumber,
                endColumn: positionWordEndColumn,
              })
              if (positionWordPointSuffixValue == '.') {
                let positionWordPointSuffixText = positionWordPointSuffix.word
                positionWordText =
                  positionWordText + '.' + positionWordPointSuffixText
                range_endColumn = positionWordPointSuffix.endColumn
              }
            }
            //console.log(positionWordText);
            if (lineText.indexOf(positionWordText) >= 0) {
              let positionWordTextSplit = positionWordText.split('.')
              if (positionWordTextSplit.length > 1) {
                let dbsource = ''
                let project = ''
                let tablename = ''
                if (positionWordTextSplit.length == 2) {
                  project = positionWordTextSplit[0]
                  tablename = positionWordTextSplit[1]
                } else if (positionWordTextSplit.length == 3) {
                  dbsource = positionWordTextSplit[0]
                  project = positionWordTextSplit[1]
                  tablename = positionWordTextSplit[2]
                }

                //console.log(vm.providerHoverValue,dbsource,project+"==="+tablename);

                if (
                  vm.providerHoverValue != null &&
                  vm.providerHoverValue.length > 0
                ) {
                  let contents = []

                  //获取表结构提示信息
                  for (let suggestion of vm.providerHoverValue) {
                    let value = suggestion.documentation
                      .replace('字段名称：', '\t')
                      .replace('字段类型：', '\t')
                      .replace('字段描述：', '\t')
                    contents.push({ value: value })
                  }
                  vm.providerHoverValue = null
                  return {
                    contents: contents,
                    range: vm.providerHoverRange,
                  }
                }

                if (
                  vm.providerHoverValue == null ||
                  vm.providerHoverValue.length == 0
                ) {
                  let params = {
                    dbsource: dbsource,
                    project: project,
                    tablename: tablename,
                  }
                  vm.$api
                    .get(
                      '/monacoeidtor/getEidtorKeywordsTipByTableColumns',
                      params
                    )
                    .then((res) => {
                      vm.providerHoverValue = JSON.parse(
                        JSON.stringify(res.data)
                      )
                      vm.providerHoverRange = {
                        startLineNumber: position.lineNumber,
                        startColumn: range_startColumn,
                        endLineNumber: position.lineNumber,
                        endColumn: range_endColumn,
                      }
                      if (
                        vm.providerHoverValue != null &&
                        vm.providerHoverValue.length > 0
                      ) {
                        vm.monacoEditor.trigger(
                          'triggerProvideHover',
                          'editor.action.showHover'
                        )
                        vm.monacoEditor.trigger(
                          'triggerProvideHover',
                          'editor.action.showHover'
                        )
                      }
                    })
                    .catch(() => {
                      vm.providerHoverValue = null
                    })
                }
              }
            }
          }
        },
      })
    },
    /**
     * 添加键盘监听事件
     */
    addCommand() {
      this.monacoEditor.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_P,
        function (ctx, args) {
          console.log('添加键盘监听事件：' + ctx, args)
        }
      )
    },

    /**
     * 添加右键菜单
     */
    addContextMenu() {
      let vm = this
      //右键菜单（字符切换大小写）
      this.monacoEditor.addAction({
        id: 'my-custom-textToLowerUpper',
        label: '切换大小写',
        keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_U],
        contextMenuGroupId: 'my-custom',
        contextMenuOrder: 2.5,
        run: function (ed) {
          let selection = ed.getSelection()
          let textUntilSelection = ed.getModel().getValueInRange({
            startLineNumber: selection.startLineNumber,
            startColumn: selection.startColumn,
            endLineNumber: selection.endLineNumber,
            endColumn: selection.endColumn,
          })
          if (
            textUntilSelection.length > 0 &&
            textUntilSelection.substring(0, 1)
          ) {
            if (/[A-Z]/.test(textUntilSelection)) {
              vm.insertContent(textUntilSelection.toLowerCase())
            } else {
              vm.insertContent(textUntilSelection.toUpperCase())
            }
          }
          ed.setSelection(selection)
        },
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
  created() {},
  computed: {
    option() {
      return this.opts
    },
  },
  watch: {
    option: {
      handler() {
        this.init()
      },
      deep: true,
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
