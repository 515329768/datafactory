<template>
  <div>
    <el-drawer
      ref="drawer"
      :size="760"
      :modal="false"
      :show-close="false"
      :visible.sync="drawerVisible"
      :before-close="toClose"
      @close="closeDrawer"
    >
      <div slot="title">
        <div>
          <span>清洗算子</span>
          <span>{{ this.operatorID.displayName }}</span>
        </div>
        <el-icon style="cursor: pointer"><el-icon-close /></el-icon>
      </div>
      <div class="drawer_content">
        <el-form
          :model="ruleForm"
          size="mini"
          :inline-message="true"
          label-width="110px"
          ref="nodeRuleForm"
          class="nodeForm"
        >
          <el-form-item
            label="节点名称："
            prop="nodeName"
            :rules="[{ required: true, message: '请输入' }]"
          >
            <el-input
              type="text"
              v-model="ruleForm.nodeName"
              :placeholder="`必填项，默认节点类型 “${operatorID.operatorConfigName}”`"
              style="width: 380px"
            ></el-input>
          </el-form-item>
        </el-form>
        <div class="container">
          <el-tabs v-model="activeName">
            <!-- 数据过滤算子tab -->
            <el-tab-pane
              label="过滤规则"
              name="0"
              v-if="operatorID.operatorTemplateName == 'filterProcessor'"
            >
              <el-form
                :model="filterRuleData"
                ref="filterRuleForm"
                size="mini"
                style="height: 100%"
              >
                <el-table
                  key="0"
                  ref="multipleTable"
                  :data="filterRuleData.data"
                  size="mini"
                  border
                  class="elTable"
                  header-cell-class-name="header-cell"
                  cell-class-name="cellClassName"
                  height="100%"
                  style="width: 100%"
                >
                  <el-table-column
                    label="条件逻辑"
                    prop="conditionLogicalId"
                    width="80px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.conditionLogicalId`"
                        :rules="[
                          {
                            required: scope.$index != 0,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.conditionLogicalId"
                          :disabled="scope.$index == 0"
                          size="mini"
                          placeholder=""
                        >
                          <el-option label="或" value="或"></el-option>
                          <el-option label="且" value="且"></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="(" prop="openParen" width="75px">
                    <template slot-scope="scope">
                      <el-select
                        v-model="scope.row.openParen"
                        size="mini"
                        placeholder=""
                        clearable
                      >
                        <el-option label="(" value="("></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="过滤字段"
                    prop="filterField"
                    width="120px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.filterField`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.filterField"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            v-for="item in preOperatorField"
                            :key="item.label"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="过滤规则"
                    prop="filterRuleId"
                    width="120px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.filterRuleId`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.filterRuleId"
                          size="mini"
                          placeholder=""
                          @change="scope.row.filterContent = ''"
                        >
                          <el-option
                            v-for="item in ruleOptions"
                            :key="item.value"
                            :label="item.label"
                            :value="item.label"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="过滤内容" prop="filterContent">
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.filterContent`"
                        :rules="[
                          {
                            required:
                              scope.row.filterRuleId != '' &&
                              scope.row.filterRuleId != '等于(=)' &&
                              scope.row.filterRuleId != '不等于(!=)',
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-if="
                            scope.row.filterRuleId != '' &&
                            ruleOptions.filter(
                              (item) => item.label == scope.row.filterRuleId
                            )[0].value > 9
                          "
                          v-model="scope.row.filterContent"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            v-for="item in preOperatorField"
                            :key="item.label"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                        <el-input
                          v-else
                          v-model="scope.row.filterContent"
                          autofocus
                          clearable
                          size="mini"
                          placeholder=""
                        ></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label=")" prop="closeParen" width="75px">
                    <template slot-scope="scope">
                      <el-select
                        v-model="scope.row.closeParen"
                        size="mini"
                        placeholder=""
                        clearable
                      >
                        <el-option label=")" value=")"></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center" width="80px">
                    <template slot-scope="scope">
                      <img
                        v-if="filterRuleData.data.length != 1"
                        @click="removefilter(scope.$index)"
                        src="@/assets/image/jobCanvas/-.png"
                        alt=""
                        title="删除"
                      />
                      <img
                        v-if="scope.$index == filterRuleData.data.length - 1"
                        @click="addfilter(scope.$index)"
                        src="@/assets/image/jobCanvas/+.png"
                        alt=""
                        title="添加"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-tab-pane>

            <!-- 数据去重算子tab -->
            <el-tab-pane
              label="去重规则"
              name="0"
              v-if="operatorID.operatorTemplateName == 'deduplicationProcessor'"
            >
              <el-form
                :model="ruleForm2"
                ref="MD5RuleForm"
                size="mini"
                :inline-message="true"
                label-width="150px"
              >
                <el-form-item
                  label="MD5值输出字段："
                  prop="md5OutField"
                  :rules="[{ required: true, message: '请输入' }]"
                >
                  <el-select
                    v-model="ruleForm2.md5OutField"
                    size="mini"
                    placeholder=""
                  >
                    <el-option
                      v-for="item in outputTableData"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="MD5值依赖字段：">
                  <el-table
                    key="2"
                    ref="multipleTable"
                    :data="md5DependentFieldData"
                    align="center"
                    size="mini"
                    border
                    class="elTable"
                    header-cell-class-name="header-cell"
                    cell-class-name="cellClassName"
                    @select="handleSelectMD5"
                    @select-all="handleSelectAllMD5"
                  >
                    <el-table-column
                      label="序号"
                      type="index"
                      align="center"
                      width="50"
                    >
                    </el-table-column>
                    <el-table-column
                      type="selection"
                      label-class-name="selectText2"
                      align="center"
                      width="80px"
                    ></el-table-column>
                    <el-table-column
                      prop="fieldName"
                      label="字段名称"
                      show-overflow-tooltip
                    >
                    </el-table-column>
                    <el-table-column prop="fieldDescription" label="字段描述">
                    </el-table-column>
                  </el-table>
                </el-form-item>
              </el-form>
            </el-tab-pane>

            <!-- 格式转换算子tab -->
            <el-tab-pane
              label="格转规则"
              name="0"
              v-if="operatorID.operatorTemplateName == 'unifyProcessor'"
            >
              <el-form
                :model="unifyRuleData"
                ref="unifyRuleForm"
                size="mini"
                style="height: 100%"
              >
                <el-table
                  key="1"
                  ref="multipleTable"
                  :data="unifyRuleData.data"
                  size="mini"
                  border
                  class="elTable"
                  header-cell-class-name="header-cell"
                  cell-class-name="cellClassName"
                  height="100%"
                  style="width: 100%"
                >
                  <el-table-column
                    label="格转字段"
                    prop="unifyField"
                    min-width="130px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.unifyField`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.unifyField"
                          @change="unifyFieldChange($event, scope.row)"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            v-for="item in preOperatorField"
                            :key="item.label"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 归一算子 -->
                  <el-table-column
                    v-if="smallOpeType == '归一'"
                    label="依赖字段"
                    prop="dependentField"
                    min-width="130px"
                  >
                    <template slot-scope="scope">
                      <el-select
                        v-model="scope.row.dependentField"
                        size="mini"
                        placeholder=""
                      >
                        <el-option
                          v-for="item in preOperatorField"
                          :key="item.label"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-if="smallOpeType == '归一'"
                    label="格转无效数据"
                    prop="invalidHandleType"
                    width="110px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.invalidHandleType`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.invalidHandleType"
                          size="mini"
                          placeholder=""
                        >
                          <el-option label="置空" value="置空"></el-option>
                          <el-option label="输出" value="输出"></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 浮点精度算子 -->
                  <el-table-column
                    v-if="smallOpeType == '浮点'"
                    label="保留小数精度"
                    prop="precision"
                    min-width="130px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.precision`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input-number
                          v-model="scope.row.precision"
                          controls-position="right"
                          :min="0"
                        ></el-input-number>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 指定值置空算子 -->
                  <el-table-column
                    v-if="smallOpeType == '置空'"
                    label="指定值"
                    prop="assignedValue"
                    min-width="130px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.assignedValue`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.assignedValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 删除指定内容算子 -->
                  <el-table-column
                    v-if="smallOpeType == '删除'"
                    label="指定内容"
                    prop="assignedValue"
                    min-width="130px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.assignedValue`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.assignedValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 替换指定内容算子 -->
                  <el-table-column
                    v-if="smallOpeType == '替换'"
                    label="指定内容"
                    prop="assignedValue"
                    min-width="110px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.assignedValue`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.assignedValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-if="smallOpeType == '替换'"
                    label="替换内容"
                    prop="replaceValue"
                    min-width="110px"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.replaceValue`"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.replaceValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 添加前缀/后缀算子 -->
                  <el-table-column
                    v-if="smallOpeType == '前后缀'"
                    label="添加内容"
                    prop="assignedValue"
                    min-width="130px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.assignedValue`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.assignedValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 长度截取 -->
                  <el-table-column
                    v-if="smallOpeType == '长度'"
                    label="截取位置"
                    prop="startPos"
                    min-width="110px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.startPos`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input-number
                          v-model="scope.row.startPos"
                          style="width: 100px"
                          controls-position="right"
                          :min="0"
                        ></el-input-number>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-if="smallOpeType == '长度'"
                    label="截取长度"
                    prop="cutLen"
                    min-width="110px"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.cutLen`"
                        :inline-message="true"
                      >
                        <el-input-number
                          v-model="scope.row.cutLen"
                          style="width: 100px"
                          controls-position="right"
                          :min="-1"
                        ></el-input-number>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <!-- 数据内容正则替换 -->
                  <el-table-column
                    v-if="smallOpeType == '正则'"
                    label="正则匹配"
                    prop="assignedValue"
                    min-width="120px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.assignedValue`"
                        :rules="[
                          {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.assignedValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-if="smallOpeType == '正则'"
                    label="替换内容"
                    prop="replaceValue"
                    min-width="110px"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.replaceValue`"
                        :inline-message="true"
                      >
                        <el-input v-model="scope.row.replaceValue"></el-input>
                      </el-form-item>
                    </template>
                  </el-table-column>

                  <el-table-column
                    label="输出方式"
                    prop="outPattern"
                    min-width="100px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        :prop="`data.${scope.$index}.outPattern`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.outPattern"
                          size="mini"
                          placeholder=""
                          @change="outPatternChange($event, scope.row)"
                        >
                          <el-option label="覆盖" value="覆盖"></el-option>
                          <el-option label="选择" value="选择"></el-option>
                          <el-option label="新增" value="新增"></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="输出字段"
                    prop="outField"
                    min-width="140px"
                    :render-header="addRedStar"
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        ref="outFieldItem"
                        :prop="`data.${scope.$index}.outField`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-input
                          v-if="scope.row.outPattern == '新增'"
                          v-model="scope.row.outField"
                          autofocus
                          clearable
                          size="mini"
                          placeholder=""
                        ></el-input>
                        <el-select
                          v-else
                          v-model="scope.row.outField"
                          :disabled="scope.row.outPattern == '覆盖'"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            v-for="item in outputTableData"
                            :key="item.label"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center" width="80px">
                    <template slot-scope="scope">
                      <img
                        v-if="unifyRuleData.data.length != 1"
                        @click="removeUnify(scope.$index)"
                        src="@/assets/image/jobCanvas/-.png"
                        alt=""
                        title="删除"
                      />
                      <img
                        v-if="scope.$index == unifyRuleData.data.length - 1"
                        @click="addUnify(scope.$index)"
                        src="@/assets/image/jobCanvas/+.png"
                        alt=""
                        title="添加"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-tab-pane>

            <el-tab-pane label="输出参数" name="1">
              <outputParameters-table
                ref="outputParameters"
                :data="outputTableData"
              ></outputParameters-table>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button
          v-show="activeName == '1'"
          type="primary"
          size="small"
          @click="activeName = '0'"
          >上一步</el-button
        >
        <el-button
          v-show="activeName == '0'"
          type="primary"
          size="small"
          @click="activeName = '1'"
          >下一步</el-button
        >
        <el-button
          v-show="activeName == '1'"
          type="primary"
          size="small"
          @click="confirm"
          >保 存</el-button
        >
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { Close as ElIconClose } from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
  getPreOperatorFields,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
  },
  props: ['dialogVisible', 'nodeID'],
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      activeName: '0',
      tabList: [],
      operatorID: {},
      configDatas: '',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },

      //  过滤规则表格数据
      filterRuleData: {
        data: [
          {
            conditionLogicalId: '',
            openParen: '',
            filterField: '',
            filterRuleId: '',
            filterContent: '',
            closeParen: '',
          },
        ],
      },
      //  格转规则表格数据
      unifyRuleData: {
        data: [
          {
            unifyField: '', // 格转字段
            dependentField: '', // 依赖字段，某些格转没有
            invalidHandleType: '', // 格转无效数据处理方式
            outPattern: '', // 输出方式
            outField: '', // 输出字段信息
            assignedValue: '', // 指定值 或 指定内容 或 正则匹配 或 添加内容
            replaceValue: '', // 替换值 或 替换内容
            startPos: 1, // 长度截取的起始位置
            cutLen: -1, // 长度截取格转
            precision: '', // 保留小数精度
          },
        ],
      },
      // MD5依赖字段表格数据
      md5DependentFieldData: [],
      // MD5输出字段
      ruleForm2: {
        md5OutField: '',
      },
      // 输出参数表格数据
      outputTableData: [],
      // 本算子字段信息
      operatorField: [],
      // 上游字段信息
      preOperatorField: [],

      ruleOptions: [
        {
          label: '等于(=)',
          value: 0,
        },
        {
          label: '不等于(!=)',
          value: 1,
        },
        {
          label: '小于(<)',
          value: 2,
        },
        {
          label: '小于等于(≤)',
          value: 3,
        },
        {
          label: '大于(>)',
          value: 4,
        },
        {
          label: '大于等于(≥)',
          value: 5,
        },
        {
          label: '模糊匹配(like)',
          value: 6,
        },
        {
          label: '非模糊匹配(notlike)',
          value: 7,
        },
        {
          label: '正则匹配(rlike)',
          value: 8,
        },
        {
          label: '非正则匹配(notrlike)',
          value: 9,
        },
        {
          label: '等于字段',
          value: 10,
        },
        {
          label: '不等于字段',
          value: 11,
        },
        {
          label: '小于字段',
          value: 12,
        },
        {
          label: '小于等于字段',
          value: 13,
        },
        {
          label: '大于字段',
          value: 14,
        },
        {
          label: '大于等于字段',
          value: 15,
        },
      ],
    }
  },
  computed: {
    /**
     *  格转小类对应说明
     */
    smallOpeType() {
      let id = this.operatorID.operatorsamllType
      if (id == 44) {
        return '正则'
      } else if (id == 43) {
        return '长度'
      } else if (id == 41 || id == 42) {
        return '前后缀'
      } else if (id == 40 || id == 39 || id == 38) {
        return '替换'
      } else if (id == 37 || id == 36) {
        return '删除'
      } else if (id == 35) {
        return '置空'
      } else if (id == 19) {
        return '浮点'
      } else {
        return '归一'
      }
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.activeName = '0'
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.getOperatorBackFillFun()
            .then((val) => {
              // 保存初始化时的配置数据
              this.$nextTick(() => {
                this.configDatas = this.getConfigDatas()
              })
            })
            .catch(() => {
              // 保存初始化时的配置数据
              this.$nextTick(() => {
                this.configDatas = this.getConfigDatas()
              })
            })
        }
      },
      immediate: true,
    },

    // tab切换时对表格重新布局
    activeName(val) {
      if (val == '0') {
        this.$nextTick(() => {
          this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
        })
      } else if (val == '1') {
        this.$nextTick(() => {
          this.$refs.outputParameters &&
            this.$refs.outputParameters.$refs.multipleTableOutput &&
            this.$refs.outputParameters.$refs.multipleTableOutput.doLayout()
        })
      }
    },
  },
  methods: {
    // 回显算子信息
    getOperatorBackFillFun() {
      let params = {
        preOperatorConfigId: this.operatorID.sourceId,
        operatorConfigId: this.operatorID.operatorConfigId,
        operatorType: this.operatorID.operatorType,
        isChange: this.operatorID.isChange,
        jobVersion: this.operatorID.jobVersion,
      }
      return new Promise((resolve, reject) => {
        getOperatorBackFill(this.operatorID.taskType, params)
          .then((res) => {
            let contentDisplay = (res && res.data) || []
            if (contentDisplay.length == 0) {
              resolve(res)
              return
            }

            // 回显输出参数、来源协议
            let outputData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData = outputData[0].value || []
            // 获取上游字段信息
            this.preOperatorField =
              this.outputTableData.filter(
                (item) => item.fieldOrigin == '上游'
              ) || []
            Object.assign(this.src_table, {
              tableId: outputData[0].tableId || '',
              tableNameChn: outputData[0].tableNameChn || '',
              tableName: outputData[0].tableName || '',
            })

            // 回显过滤规则tab数据
            if (this.operatorID.operatorTemplateName == 'filterProcessor') {
              let data = contentDisplay.filter(
                (item) => item.id == 'filterRuleConfig'
              )
              if (data.length > 0) {
                this.$set(
                  this.filterRuleData,
                  'data',
                  data[0].value.filterRules || []
                )
              }
            }
            // 回显格转规则tab数据
            else if (this.operatorID.operatorTemplateName == 'unifyProcessor') {
              let data = contentDisplay.filter(
                (item) => item.id == 'unifyRuleConfig'
              )
              if (data.length > 0) {
                this.$set(
                  this.unifyRuleData,
                  'data',
                  data[0].value.unifyRules || []
                )
              }
            }
            // 回显去重规则tab数据
            else {
              let data = contentDisplay.filter(
                (item) => item.id == 'deduplicationRuleConfig'
              )
              if (data.length > 0) {
                this.ruleForm2.md5OutField = data[0].value.md5OutField || ''
                this.md5DependentFieldData =
                  data[0].value.md5DependentField || []
              } else {
                this.md5DependentFieldData = this.$deepcopy(
                  this.preOperatorField
                )
              }
              this.$nextTick(() => {
                this.md5DependentFieldData.forEach((item) => {
                  if (item.isSelect) {
                    this.$refs.multipleTable.toggleRowSelection(item, true)
                  } else {
                    this.$refs.multipleTable.toggleRowSelection(item, false)
                  }
                })
              })
            }
            resolve((res && res.data) || [])
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 过滤表格增删
    addfilter() {
      let obj = {
        conditionLogicalId: '',
        openParen: '',
        filterField: '',
        filterRuleId: '',
        filterContent: '',
        closeParen: '',
      }
      this.filterRuleData.data.push(obj)
    },
    removefilter(index) {
      this.filterRuleData.data.splice(index, 1)
    },
    // 格转表格增删
    addUnify() {
      let obj = {
        unifyField: '',
        dependentField: '',
        invalidHandleType: '',
        outPattern: '',
        outField: '',
        assignedValue: '',
        replaceValue: '',
        startPos: 1,
        cutLen: -1,
        precision: '',
      }
      this.unifyRuleData.data.push(obj)
    },
    removeUnify(index) {
      this.unifyRuleData.data.splice(index, 1)
    },
    // 去重规则 多选
    handleSelectMD5(selection, row) {
      this.md5DependentFieldData.forEach((item) => {
        if (item.fieldName == row.fieldName) {
          if (row.isSelect) {
            this.$set(item, 'isSelect', false)
          } else {
            this.$set(item, 'isSelect', true)
          }
        }
      })
    },
    handleSelectAllMD5(selection) {
      this.md5DependentFieldData.forEach((item) => {
        if (selection.length == 0) {
          this.$set(item, 'isSelect', false)
        } else {
          this.$set(item, 'isSelect', true)
        }
      })
    },

    // 格转字段change时 若输出方式为 “覆盖” 直接回填格转字段的值
    unifyFieldChange(val, item) {
      if (item.outPattern == '覆盖') {
        this.$set(item, 'outField', item.unifyField)
      }
    },
    // 格转输出方式change
    outPatternChange(val, item) {
      this.$nextTick(() => {
        // 输出方式修改后置空输出字段并移除校验
        this.$refs['outFieldItem'].resetField()
        // 覆盖时要回填格转字段值
        if (val == '覆盖') {
          this.$set(item, 'outField', item.unifyField)
        }
      })
    },

    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
    },

    confirm() {
      // 节点名称必填校验
      let flag = true
      this.$refs.nodeRuleForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return

      /********************* S 去重校验 **********************/
      let MD5Flag = true
      if (this.operatorID.operatorTemplateName == 'deduplicationProcessor') {
        // 必填
        this.$refs.MD5RuleForm.validate((valid) => {
          if (valid) {
            MD5Flag = true
          } else {
            MD5Flag = false
            this.activeName = '0'
            console.log('error submit!!')
            return false
          }
        })
        // MD5值输出字段所选的值在输出参数内没有勾选，进行提示
        if (
          MD5Flag &&
          !this.outputTableData.some((item) => {
            return item.isSelect && item.value == this.ruleForm2.md5OutField
          })
        ) {
          MD5Flag = false
          this.$confirm(
            '部分字段做过数据处理之后没有输出，是否继续保存？',
            '提示',
            {
              distinguishCancelAndClose: true,
              confirmButtonText: '保存',
              cancelButtonText: '取消',
              type: 'warning',
            }
          )
            .then(() => {
              this.saveOperatorConfigFun()
            })
            .catch((action) => {})
        }
      }
      if (!MD5Flag) return
      /********************* E 去重校验 **********************/

      /********************* S 归一化校验 **********************/
      let flag2 = true
      if (this.operatorID.operatorTemplateName == 'unifyProcessor') {
        // 必填校验
        this.$refs.unifyRuleForm.validate((valid) => {
          if (valid) {
            flag2 = true
          } else {
            flag2 = false
            this.activeName = '0'
            console.log('error submit!!')
            return false
          }
        })
        // 输出字段所选的值在输出参数内没有勾选，进行提示
        let unifyFlag = this.unifyRuleData.data.some((unifyItem) => {
          return this.outputTableData.some((item) => {
            return !item.isSelect && item.value == unifyItem.outField
          })
        })
        if (flag2 && unifyFlag) {
          flag2 = false
          this.$confirm(
            '部分字段做过数据处理之后没有输出，是否继续保存？',
            '提示',
            {
              distinguishCancelAndClose: true,
              confirmButtonText: '保存',
              cancelButtonText: '取消',
              type: 'warning',
            }
          )
            .then(() => {
              this.saveOperatorConfigFun()
            })
            .catch((action) => {})
        }
      }
      if (!flag2) return
      /********************* E 归一化校验 **********************/

      /********************* S 过滤校验 **********************/
      let filterFlag = true
      if (this.operatorID.operatorTemplateName == 'filterProcessor') {
        // 必填校验
        this.$refs.filterRuleForm.validate((valid) => {
          if (valid) {
            filterFlag = true
          } else {
            filterFlag = false
            this.activeName = '0'
            console.log('error submit!!')
            return false
          }
        })
        // 括号数量校验 (数量一致)
        if (
          filterFlag &&
          this.filterRuleData.data.filter((item) => item.openParen != '')
            .length !=
            this.filterRuleData.data.filter((item) => item.closeParen != '')
              .length
        ) {
          filterFlag = false
          this.activeName = '0'
          this.$message.warning('左括号和右括号数量不一致!')
        }
        // 括号规则校验 (左括号在前右括号在后)
        let bracketArr = []
        this.filterRuleData.data.forEach((item) => {
          if (item.openParen != '') {
            bracketArr.push(item.openParen)
          }
          if (item.closeParen != '') {
            bracketArr.push(item.closeParen)
          }
        })
        if (
          filterFlag &&
          bracketArr.length > 0 &&
          (bracketArr[0] != '(' || bracketArr[bracketArr.length - 1] != ')')
        ) {
          filterFlag = false
          this.activeName = '0'
          this.$message.warning('括号的填写不符合规则!')
        }
      }
      if (!filterFlag) return
      /********************* E 过滤校验 **********************/

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = '1'
        return
      }

      // 校验结束，去保存算子
      this.saveOperatorConfigFun()
    },
    saveOperatorConfigFun() {
      let contentDisplay = []
      // 数据过滤
      if (this.operatorID.operatorTemplateName == 'filterProcessor') {
        contentDisplay.push({
          id: 'filterRuleConfig',
          label: '过滤规则',
          value: {
            filterRules: this.filterRuleData.data,
          },
        })
      }
      // 格式转换
      else if (this.operatorID.operatorTemplateName == 'unifyProcessor') {
        contentDisplay.push({
          id: 'unifyRuleConfig',
          label: '格转规则',
          value: {
            unifyRules: this.unifyRuleData.data,
          },
        })
      }
      // 数据去重
      else {
        contentDisplay.push({
          id: 'deduplicationRuleConfig',
          label: '去重规则',
          value: {
            md5DependentField: this.md5DependentFieldData,
            md5OutField: this.ruleForm2.md5OutField,
          },
        })
      }
      // 输出参数
      contentDisplay.push({
        id: 'outputtable',
        label: '输出参数',
        value: this.outputTableData || [],
        tableId: this.src_table.tableId,
        tableNameChn: this.src_table.tableNameChn,
        tableName: this.src_table.tableName,
      })
      console.log('contentDisplay', contentDisplay)
      let params = {
        userName: this.getUserName(),
        tableId: this.src_table.tableId,
        tableNameChn: this.src_table.tableNameChn,
        tableName: this.src_table.tableName,
        taskId: this.operatorID.taskId, // 任务id
        operatorConfigId: this.operatorID.operatorConfigId, // 节点id
        operatorTemplateId: this.operatorID.operatorTemplateId, // 算子id
        contentDisplay: JSON.stringify(contentDisplay), // 配置内容
      }
      return new Promise((resolve, reject) => {
        saveOperatorConfig(this.operatorID.taskType, params)
          .then((res) => {
            let node = Object.assign(
              { label: this.ruleForm.nodeName },
              this.operatorID
            )
            this.$emit('configOk', node)
            this.closeDrawer()

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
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

    // 获取弹框中的配置数据
    getConfigDatas() {
      let datas = []
      // 数据过滤
      if (this.operatorID.operatorTemplateName == 'filterProcessor') {
        datas.push({
          id: 'filterRuleConfig',
          value: {
            filterRules: this.filterRuleData.data,
          },
        })
      }
      // 格式转换
      else if (this.operatorID.operatorTemplateName == 'unifyProcessor') {
        datas.push({
          id: 'unifyRuleConfig',
          value: {
            unifyRules: this.unifyRuleData.data,
          },
        })
      }
      // 数据去重
      else {
        datas.push({
          id: 'deduplicationRuleConfig',
          value: {
            md5DependentField: this.md5DependentFieldData,
            md5OutField: this.ruleForm2.md5OutField,
          },
        })
      }
      datas.push({
        id: 'outputtable',
        value: this.outputTableData || [],
      })
      return JSON.stringify(datas)
    },

    // 关闭弹框前校验是否有未保存的内容
    toClose() {
      let datasNow = this.getConfigDatas()
      if (this.configDatas != datasNow) {
        this.$confirm(
          '检测到未保存的内容，是否在关闭弹窗前保存修改？',
          '提示',
          {
            distinguishCancelAndClose: true,
            confirmButtonText: '保存',
            cancelButtonText: '放弃修改',
            type: 'warning',
          }
        )
          .then(() => {
            this.confirm()
          })
          .catch((action) => {
            if (action === 'cancel') {
              this.closeDrawer()
            }
          })
      } else {
        this.closeDrawer()
      }
    },

    closeDrawer() {
      Object.assign(this.$data, this.$options.data.call(this), {
        activeName: this.activeName,
      })
      this.$nextTick(() => {
        this.$refs.nodeRuleForm && this.$refs.nodeRuleForm.clearValidate()
        this.$refs.MD5RuleForm && this.$refs.MD5RuleForm.clearValidate()
        this.$refs.unifyRuleForm && this.$refs.unifyRuleForm.clearValidate()
        this.$refs.filterRuleForm && this.$refs.filterRuleForm.clearValidate()
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.el-table /deep/ .selectText .cell .el-checkbox__inner {
  margin-left: -30px;
  position: relative;
}
.el-table /deep/ .selectText .cell:before {
  content: '输出';
  position: absolute;
  right: 10px;
}
.el-table /deep/ .selectText2 .cell .el-checkbox__inner {
  margin-left: -55px;
  position: relative;
}
.el-table /deep/ .selectText2 .cell:before {
  content: '是否选择';
  position: absolute;
  right: 8px;
}
.el-table.elTable.el-table--mini .cell {
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
  }
}
.el-table {
  .cell {
    img {
      vertical-align: middle;
      cursor: pointer;
      & + img {
        margin-left: 10px;
      }
    }
  }
}
</style>
