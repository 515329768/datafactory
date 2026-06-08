import commonTable from './commonTable'
import SplitPane from './SplitPane'

export default {
  install(app) {
    app.component('commonTable', commonTable)
    app.component('SplitPane', SplitPane)
  },
}
