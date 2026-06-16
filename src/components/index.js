import DfBaseDialog from './df-base-dialog'
import DfBaseTable from './df-base-table'
import DfBreadcrumb from './df-breadcrumb'
import DfCasderTreeSelect from './df-casder-tree-select'
import DfCommonChart from './df-common-chart'
import DfCommonHeader from './df-common-header/header.vue'
import DfButton from './df-commons/df-button.vue'
import DfSearch from './df-commons/df-search.vue'
import DfTooltip from './df-commons/df-tooltip.vue'
import DfUpdateTime from './df-commons/df-update-time.vue'
import DfCommonTable from './df-common-table'
import DfDetailList from './df-detail-list'
import DfDateformatRule from './df-field-rule/df-dateformat-rule.vue'
import DfDefaultRule from './df-field-rule/df-default-rule.vue'
import DfFilterRule from './df-field-rule/df-filter-rule.vue'
import DfTranslateRule from './df-field-rule/df-translate-rule.vue'
import DfHamburger from './df-hamburger'
import DfSearchInput from './df-search-input'
import DfSearchDqc from './df-search-dqc'
import DfSearchLog from './df-search-log/df-search-log.vue'
import DfSplitPane from './df-split-pane'
import DfSubTitle from './df-sub-title'
import DfSvgIcon from './df-svg-icon'
import DfTableDialog from './df-table-dialog'
import DfTableMain from './df-table-main'
import DfToolTip from './df-tool-tip'
import DfTreeSelect from './df-tree-select'
import DfWaterMark from './df-water-mark'

const components = {
  'df-base-dialog': DfBaseDialog,
  'df-base-table': DfBaseTable,
  'df-breadcrumb': DfBreadcrumb,
  'df-casder-tree-select': DfCasderTreeSelect,
  'df-common-chart': DfCommonChart,
  'df-common-header': DfCommonHeader,
  'df-button': DfButton,
  'df-search': DfSearch,
  'df-tooltip': DfTooltip,
  'df-update-time': DfUpdateTime,
  'df-common-table': DfCommonTable,
  'df-detail-list': DfDetailList,
  'df-dateformat-rule': DfDateformatRule,
  'df-default-rule': DfDefaultRule,
  'df-filter-rule': DfFilterRule,
  'df-translate-rule': DfTranslateRule,
  'df-hamburger': DfHamburger,
  'df-search-input': DfSearchInput,
  'df-search-dqc': DfSearchDqc,
  'df-search-log': DfSearchLog,
  'df-split-pane': DfSplitPane,
  'df-sub-title': DfSubTitle,
  'df-svg-icon': DfSvgIcon,
  'df-table-dialog': DfTableDialog,
  'df-table-main': DfTableMain,
  'df-tool-tip': DfToolTip,
  'df-tree-select': DfTreeSelect,
  'df-water-mark': DfWaterMark,
}

export default {
  install(app) {
    Object.entries(components).forEach(([name, component]) => {
      app.component(name, component)
    })
  },
}
