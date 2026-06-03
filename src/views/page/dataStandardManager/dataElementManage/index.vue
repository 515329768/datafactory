<template>
  <div class="dataelement-manage">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <simple-search
          ref="simpleSearch"
          isSingleBtn
          @suggestions="dataElementSuggestions"
          placehodlerContent="请输入要搜索关键字"
          @search="search"
          @handleEnterKey="search"
          :disabled="disabledQuery"
        ></simple-search>
      </div>
      <div>
        <el-button
          plain
          size="small"
          @click="addDataElement"
          :disabled="disabledAdd"
          >新增</el-button
        >
        <el-button
          plain
          size="small"
          @click="handleStatus('05')"
          :disabled="disabledAdd"
          >发布</el-button
        >
        <el-button
          plain
          size="small"
          @click="importDialogVisible = true"
          :disabled="disabledAdd"
          >导入</el-button
        >
        <el-button
          plain
          size="small"
          @click="exportVisible = true"
          style="margin-right: 10px"
          :disabled="disabledQuery"
          >导出</el-button
        >
      </div>
    </div>
    <div class="table-list">
      <baseTable
        ref="baseTable"
        :showSelection="true"
        :isIndex="true"
        :columns="columns"
        :data="dataElementTableList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        @filterChange="filterChange"
        @handleSelectionChange="handleSelectionChange"
        @sortChangeTable="sortChangeTable"
        @textClickHandle="textClickHandle"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      >
        <el-table-column
          slot="table_oper"
          width="90"
          align="center"
          fixed="right"
          label="操作"
        >
          <template slot-scope="scope">
            <div class="blue-box">
              <span
                :class="[
                  'el-icon-edit',
                  {
                    'pointer-box': !disabledEdit,
                    'cursor-not-allow': disabledEdit,
                  },
                ]"
                title="编辑"
                @click="editDataElement(scope.row)"
              ></span>
            </div>
          </template>
        </el-table-column>
      </baseTable>
    </div>
    <div class="my-dialog">
      <el-dialog
        :title="dataElementTitle"
        :visible.sync="dataElementDialogVisible"
        :close-on-click-modal="false"
        width="800px"
        @close="closeElementDialog"
      >
        <div
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
          }"
          ref="dialogDiv"
        >
          <el-form
            :model="dataElementForm"
            :rules="dataElementRules"
            ref="dataElementForm"
            size="small"
            class="dialog-form"
            label-width="140px"
          >
            <div class="dialog-title">标识类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="唯一编码：" prop="fieldId">
                    <div style="position: relative">
                      <el-input
                        :disabled="fieldIdDisabled"
                        style="width: 220px"
                        placeholder="请输入唯一编码"
                        v-model="dataElementForm.fieldId"
                        @input="fieldIdChange"
                        clearable
                      ></el-input>

                      <el-popover placement="right" width="200" trigger="hover">
                        <div class="popover-text">
                          <div>1、公安部标唯一编码(DE+5位数字组成)</div>
                          <div>
                            2、技侦部标唯一编码(2位数字+1位英文字母+4位数字组成)
                          </div>
                          <div>3、公司标准唯一编码(SHKX+4位数字组成)</div>
                          <div>4、网安部：一位大写字母+6位阿拉伯数</div>
                          <div>
                            5、伪标准唯一编码(W+1位英文字母+6位数字组成)
                          </div>
                        </div>
                        <el-icon
                          style="
                            color: #999;
                            position: absolute;
                            right: -4px;
                            top: 8px;
                          "
                          ><el-icon-question
                        /></el-icon>
                      </el-popover>
                    </div>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="内部标识符：" prop="gadsjFieldId">
                    <el-input
                      v-if="dataElementForm.fieldStandard"
                      :disabled="fieldIdDisabled"
                      style="width: 220px"
                      placeholder="请输入内部标识符"
                      v-model="dataElementForm.gadsjFieldId"
                      clearable
                    ></el-input>
                    <el-select
                      v-else
                      :disabled="fieldIdDisabled"
                      style="width: 220px"
                      placeholder="请输入内部标识符"
                      v-model="dataElementForm.gadsjFieldId"
                      filterable
                      remote
                      :remote-method="getGadsjFieldOptions"
                      @focus.stop="getGadsjFieldOptions()"
                      :title="
                        gadsjFieldOptions &&
                        gadsjFieldOptions.find(
                          (item) => item.value === dataElementForm.fieldRelates
                        ) &&
                        gadsjFieldOptions.find(
                          (item) => item.value === dataElementForm.fieldRelates
                        ).label +
                          '(' +
                          gadsjFieldOptions.find(
                            (item) =>
                              item.value === dataElementForm.fieldRelates
                          ).value +
                          ')'
                      "
                      allow-create
                      default-first-option
                    >
                      <el-option
                        v-for="(item, index) in gadsjFieldOptions"
                        :key="index"
                        :label="item.memo"
                        :value="item.memo"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="中文名称：" prop="fieldChineseName">
                    <el-input
                      style="width: 220px"
                      @input="getSimChinese"
                      @clear="clearSimChinese"
                      placeholder="请输入中文名称"
                      v-model="dataElementForm.fieldChineseName"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="中文全拼：" prop="fullChinese">
                    <el-input
                      style="width: 220px"
                      placeholder="自动生成"
                      v-model="dataElementForm.fullChinese"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="英文名称：" prop="fieldName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入英文名称"
                      v-model="dataElementForm.fieldName"
                      clearable
                      @input="fieldNameInput"
                      @clear="clearFieldName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="建表字段名称：" prop="columnName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入建表字段名称"
                      v-model="dataElementForm.columnName"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="同义词名称：" prop="synonyName">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入同义词名称"
                      v-model="dataElementForm.synonyName"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="语境：" prop="context">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入语境"
                      v-model="dataElementForm.context"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="标识符：" prop="simChinese">
                    <el-input
                      style="width: 220px"
                      placeholder="自动生成"
                      v-model="dataElementForm.simChinese"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="版本号：" prop="versions">
                    <el-input
                      style="width: 220px"
                      disabled
                      placeholder="请输入版本号"
                      v-model="dataElementForm.versions"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="部标标准：" prop="fieldStandard">
                    <el-select
                      style="width: 220px"
                      placeholder="请选择内部标识符"
                      v-model="dataElementForm.fieldStandard"
                      filterable
                      allow-create
                      default-first-option
                    >
                      <el-option
                        v-for="item in standardOptions"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="备注说明：" prop="memo">
                    <el-input
                      type="textarea"
                      v-model="dataElementForm.memo"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">定义类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="对象类词：" prop="objectType">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入对象类词"
                      v-model="dataElementForm.objectType"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="特性词：" prop="objectType">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入特性词"
                      v-model="dataElementForm.attributeWord"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="应用约束：" prop="constraint">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入应用约束"
                      v-model="dataElementForm.constraint"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="语义类型：" prop="facturer">
                    <el-select
                      v-model="dataElementForm.sameId"
                      @change="sameIdChange"
                      filterable
                      clearable
                      remote
                      value-key="sameId"
                      style="width: 220px"
                      placeholder="请选择语义类型"
                      :remote-method="
                        (query) => {
                          remoteMethods(query)
                        }
                      "
                      @focus.stop="remoteMethods(dataElementForm.sameId)"
                      :loading="sameIdLoading"
                    >
                      <el-option
                        v-for="(item, index) in sameIdOptions"
                        :key="index"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="字段分类：" prop="fieldClass">
                    <el-cascader
                      :ref="'fieldClass'"
                      :key="dataElementForm.fieldClass"
                      :props="{ expandTrigger: 'hover' }"
                      clearable
                      size="small"
                      style="width: 220px"
                      :options="fieldClassChOptions"
                      v-model="dataElementForm.fieldClassArr"
                      @change="zdflChange"
                    >
                    </el-cascader>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="安全级别：" prop="secretClass">
                    <el-select
                      v-model="dataElementForm.secretClass"
                      clearable
                      style="width: 220px"
                      value-key="secretClass"
                      placeholder="请字段安全分级"
                    >
                      <el-option
                        v-for="(item, index) in sensitivityLevelOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="字典代码集：" prop="codeId">
                    <el-select
                      style="width: 220px"
                      v-model="dataElementForm.codeId"
                      @change="codeChange"
                      filterable
                      clearable
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="(item, index) in dictionaryList"
                        :key="index"
                        :label="`${item.label}(${item.value})`"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="说明描述：" prop="fieldDescribe">
                    <el-input
                      type="textarea"
                      v-model="dataElementForm.fieldDescribe"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">关系类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="24">
                  <el-form-item label="关系：" prop="relate">
                    <el-radio-group v-model="dataElementForm.relate">
                      <el-radio label="无">无</el-radio>
                      <el-radio label="派生关系">派生关系</el-radio>
                      <el-radio label="组成关系">组成关系</el-radio>
                      <el-radio label="替代关系">替代关系</el-radio>
                      <el-radio label="连用关系">连用关系</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item
                    v-if="
                      dataElementForm.relate && dataElementForm.relate !== '无'
                    "
                    label="关系数据元："
                  >
                    <el-select
                      v-model="dataElementForm.fieldRelates"
                      clearable
                      style="width: 320px"
                      value-key="fieldRelates"
                      placeholder="请选择关系数据元"
                      filterable
                      remote
                      :remote-method="getGadsjFieldOptions"
                      @focus.stop="getGadsjFieldOptions()"
                      :title="
                        gadsjFieldOptions &&
                        gadsjFieldOptions.find(
                          (item) => item.value === dataElementForm.fieldRelates
                        ) &&
                        gadsjFieldOptions.find(
                          (item) => item.value === dataElementForm.fieldRelates
                        ).label +
                          '(' +
                          gadsjFieldOptions.find(
                            (item) =>
                              item.value === dataElementForm.fieldRelates
                          ).value +
                          ')'
                      "
                    >
                      <el-option
                        v-for="(item, index) in gadsjFieldOptions"
                        :key="index"
                        :label="item.label + '(' + item.value + ')'"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">表示类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="表示词：" prop="expressionWord">
                    <el-select
                      style="width: 220px"
                      v-model="dataElementForm.expressionWord"
                      clearable
                      value-key="expressionWord"
                      placeholder="请选择表示词"
                    >
                      <el-option
                        v-for="(item, index) in expressionWordOptions"
                        :key="index"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="数据类型：" prop="fieldType">
                    <el-select
                      style="width: 220px"
                      v-model="dataElementForm.fieldType"
                      clearable
                      value-key="fieldType"
                      placeholder="请选择数据类型"
                    >
                      <el-option
                        v-for="(item, index) in fieldTypeOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="表示格式：" prop="fieldLen">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入字段长度"
                      v-model="dataElementForm.fieldLen"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="默认值：" prop="defaultValue">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入默认值"
                      v-model="dataElementForm.defaultValue"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="归一化标识：" prop="isNorMal">
                    <el-radio-group v-model="dataElementForm.isNorMal">
                      <el-radio :label="1">是</el-radio>
                      <el-radio :label="0">否</el-radio>
                    </el-radio-group>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="计量单位：" prop="unit">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入计量单位"
                      v-model="dataElementForm.unit"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="值域描述：" prop="codeIdDetail">
                    <el-input
                      type="textarea"
                      placeholder="请输入值域描述"
                      v-model="dataElementForm.codeIdDetail"
                      style="width: 602px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">管理类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="注册机构：" prop="regOrg">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入注册机构"
                      v-model="dataElementForm.regOrg"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="提交机构：" prop="subOrg">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入提交机构"
                      v-model="dataElementForm.subOrg"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="批准日期：" prop="onDate">
                    <el-input
                      disabled
                      style="width: 220px"
                      placeholder="请输入批准日期"
                      v-model="dataElementForm.onDate"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="主要起草人：" prop="subAuthor">
                    <el-input
                      style="width: 220px"
                      placeholder="请输入主要起草人"
                      v-model="dataElementForm.subAuthor"
                      clearable
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="状态：" prop="statusNum">
                    <el-select
                      v-model="dataElementForm.statusNum"
                      clearable
                      style="width: 220px"
                      value-key="statusNum"
                      placeholder="请选择状态"
                    >
                      <el-option
                        v-for="(item, index) in statusOptions"
                        :key="index"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="管理厂商：" prop="facturer">
                    <el-select
                      v-model="dataElementForm.facturer"
                      clearable
                      style="width: 220px"
                      value-key="facturer"
                      placeholder="请选择管理厂商"
                    >
                      <el-option
                        v-for="(item, index) in facturerOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>

            <div class="dialog-title">融合类属性</div>
            <div class="form-content">
              <el-row>
                <el-col :span="24">
                  <el-form-item label="融合单位类型：" prop="fuseType">
                    <el-checkbox-group
                      v-model="dataElementForm.fuseType"
                      @change="fuseTypeChanged"
                    >
                      <el-checkbox label="03">网安</el-checkbox>
                      <el-checkbox label="02">技侦</el-checkbox>
                    </el-checkbox-group>
                  </el-form-item>
                </el-col>
                <el-col :span="24">
                  <el-form-item label="融合单位数据元：" prop="fuseFieldId">
                    <el-select
                      v-model="dataElementForm.fuseFieldId"
                      clearable
                      style="width: 320px"
                      placeholder="请选择数据元"
                      multiple
                      filterable
                      @change="fuseFieldIdChange"
                    >
                      <el-option
                        v-for="(item, index) in fuseFieldIdOptions"
                        :key="index"
                        :label="item.label + '(' + item.value + ')'"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </el-form>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeElementDialog">取 消</el-button>
          <el-button type="primary" @click="submitFieldForm('dataElementForm')"
            >保 存</el-button
          >
        </span>
      </el-dialog>
    </div>
    <!-- 关联表弹框 -->
    <div class="relation-dialog">
      <el-dialog
        :title="relationTableDialogTitle"
        :visible.sync="relationTableDialogVisible"
        :close-on-click-modal="false"
        width="60%"
      >
        <div class="dialog-top mb-m">
          <div class="search-groups">
            <el-input
              v-model="relationSearchText"
              placeholder="请输入要搜索关键字"
              width="220px"
              size="small"
              style="margin: 0 10px"
            ></el-input>
            <el-button
              size="small"
              plain
              :icon="ElIconSearch"
              @click="relationSearch"
              style="flex-shrink: 0"
              >搜索</el-button
            >
          </div>
          <div class="btn-groups">
            <el-button plain @click="onRelationTableExport" size="small"
              >导出</el-button
            >
          </div>
        </div>
        <baseTable
          :columns="relationTableColumns"
          :data="relationTableList"
          :pager="relationTablePager"
          :height="relationTableHeight"
          @handleSizeChange="relationHandleSizeChange"
          @handleCurrentChange="relationHandleCurrentChange"
        ></baseTable>
      </el-dialog>
    </div>
    <!-- 代码表名称弹框 -->
    <div class="codeTable-dialog">
      <el-dialog
        :title="codeTableDialogTitle"
        :visible.sync="codeTableDialogVisible"
        @close="cancelCodeTableDialog"
        :close-on-click-modal="false"
        width="60%"
      >
        <div class="hand-box mb-m">
          <div class="search-groups">
            <el-input
              v-model="codeForm.valText"
              placeholder="请输入代码集名"
              size="small"
            ></el-input>
            <el-input
              v-model="codeForm.valValue"
              placeholder="请输入代码集值"
              size="small"
              style="margin: 0 10px"
            ></el-input>
            <el-button
              size="small"
              plain
              :icon="ElIconSearch"
              @click="searchCodeValTableOld()"
              style="flex-shrink: 0"
              >搜索</el-button
            >
          </div>
          <el-button size="small" @click="onCodeTableExport">导出</el-button>
        </div>
        <baseTable
          :columns="codeTableColumns"
          :data="codeTableList"
          :pager="codeTablePager"
          :height="relationTableHeight"
          @handleSizeChange="codeHandleSizeChange"
          @handleCurrentChange="codeHandleCurrentChange"
        ></baseTable>
      </el-dialog>
    </div>
    <el-dialog
      title="数据元导入"
      :visible.sync="importDialogVisible"
      :close-on-click-modal="false"
      width="560px"
    >
      <div class="dialogContainer">
        <div>
          导入模式：
          <el-radio-group v-model="importRadio">
            <el-radio :label="0">
              追加、修订导入
              <el-popover placement="right" width="200" trigger="hover">
                <div class="popover-text">
                  被导入数据元不存在时，将新数据元保存入库；
                  被导入数据元已存在时，根据发布日期判定数据元是否需要升级修订
                </div>
                <el-icon style="color: #999999"><el-icon-question /></el-icon>
              </el-popover>
            </el-radio>
            <el-radio :label="1" disabled>
              先清空，再导入
              <el-popover placement="right" width="200" trigger="hover">
                <div class="popover-text">
                  先将当前已有的数据元全部移入历史版本库，再进行导入处理
                </div>
                <el-icon style="color: #999999"><el-icon-question /></el-icon>
              </el-popover>
            </el-radio>
          </el-radio-group>
        </div>
        <div style="margin-top: 20px">
          文件路径：
          <el-input
            v-model="fileName"
            size="small"
            :readonly="true"
            placeholder="支持固定格式Excel文件导入"
            style="width: 280px; margin-right: 5px"
          ></el-input>
          <simple-button
            buttonValue="浏览"
            buttonType="httpImportBut"
            @httpUpload="httpUpload"
          ></simple-button>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button class="footer-btn" @click="cancelImportDialog"
          >取 消</el-button
        >
        <el-button
          class="footer-btn-submit"
          type="primary"
          @click="handleImport"
          >确 定</el-button
        >
      </div>
    </el-dialog>
    <el-dialog
      title="数据元导出"
      :visible.sync="exportVisible"
      :close-on-click-modal="false"
      width="500px"
    >
      <div class="dialogContainer">
        <span>导出结果文件：</span>
        <el-radio-group v-model="exportRadio">
          <div style="margin-bottom: 20px">
            <el-radio label="Excel">生成数据文件(Excel)</el-radio>
          </div>
          <el-radio label="SQL">生成插入表记录SQL脚本文件</el-radio>
        </el-radio-group>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button class="footer-btn" @click="cancelExportDialog"
          >取 消</el-button
        >
        <el-button
          class="footer-btn-submit"
          type="primary"
          :loading="exportLoading"
          @click="handelExport"
          >确 定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Search as ElIconSearch,
} from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import { transformArrayToStr } from '@/utils/dqcUtil'
import BaseUrl from '@/utils/baseUrl'
import { checkInt } from '../../../../utils/validate'
import {
  searchAllTable,
  getFilterFieldObject,
  getSearchNameSuggest,
  delObjectByFieldId,
  searchValtextInfo,
  addObject,
  updateObject,
  publishObjectByFieldId,
  getSameWordList,
  getSimChinese,
  getSelectObjectByName,
  getFullChineseByName,
  getSecurityLevelList,
  getCodeValTableOld,
  updateSynlteFieldStatus,
  downloadSynlteFieldSql,
  downloadSynlteFieldExcel,
  importSynlteFieldExcel,
  clearImportSynlteFieldExcel,
} from '@/api/dataElementManage'
import { searchDictionaryList } from '@/api/dataDefinition/dataDefinition'
import {
  getAllFieldClassList,
  getGadsjFieldByText,
} from '@/api/dataStandardManager/resourceManage'
import { getAllTableName } from '@/api/dataStandardManager/metadataDefineTableHtml'
export default {
  data() {
    let _this = this
    var checkResourceTags = (rule, value, callback) => {
      const arr = this.standardOptions.map((item) => item.value)
      if (!!arr.includes(value)) {
        callback()
      } else {
        return callback(new Error('请选择部标标准'))
      }
    }
    var checkFieldId = (rule, value, callback) => {
      if (this.dataElementForm.fieldStandard == 0) {
        // SHKX+4位数字组成s
        if (value !== '' && value.length === 8) {
          let str1_4 = value.slice(0, 4)
          let str4_8 = value.slice(4)
          if (str1_4 === 'SHKX' && checkInt(str4_8)) {
            callback()
          } else {
            callback(new Error('公司标准唯一编码(SHKX+4位数字组成)'))
          }
        } else {
          callback(new Error('公司标准唯一编码(SHKX+4位数字组成)'))
        }
      }

      if (this.dataElementForm.fieldStandard == 1) {
        if (value !== '' && value.length === 7) {
          let str1_2 = value.slice(0, 2)
          let str3_7 = value.slice(2)
          if (str1_2 === 'DE' && checkInt(str3_7)) {
            callback()
          } else {
            callback(new Error('公安部标唯一编码(DE+5位数字组成)'))
          }
        } else {
          callback(new Error('公安部标唯一编码(DE+5位数字组成)'))
        }
      }

      // 2、技侦部标唯一编码(2位数字+1位英文字母+4位数字组成)

      if (this.dataElementForm.fieldStandard == 2) {
        if (value !== '' && value.length === 7) {
          if (this.validateJzInt(value)) {
            callback()
          } else {
            callback(
              new Error('技侦部标唯一编码(2位数字+1位英文字母+4位数字组成)')
            )
          }
        } else {
          callback(
            new Error('技侦部标唯一编码(2位数字+1位英文字母+4位数字组成)')
          )
        }
      } else {
        callback()
      }

      if (this.dataElementForm.fieldStandard == 3) {
        if (value !== '' && value.length === 7) {
          if (this.validateWaInt(value)) {
            callback()
          } else {
            callback(new Error('网安部标唯一编码(一位大写字母+6位阿拉伯数)'))
          }
        } else {
          callback(new Error('网安部标唯一编码(一位大写字母+6位阿拉伯数)'))
        }
      } else {
        callback()
      }

      if (this.dataElementForm.fieldStandard == 99) {
        if (value !== '' && value.length === 8) {
          let str1 = value.slice(0, 1)
          let str1_8 = value.slice(1)

          if (str1 === 'W' && this.validateAlphabetsInt(str1_8)) {
            callback()
          } else {
            callback(new Error('伪标准唯一编码(W+1位英文字母+6位数字组成)'))
          }
        } else {
          callback(new Error('伪标准唯一编码(W+1位英文字母+6位数字组成)'))
        }

        // 5、伪标准唯一编码(W+1位英文字母+6位数字组成)
      } else {
        callback()
      }
    }
    return {
      relationSearchText: '',
      uploadAction: '',
      fieldClassChOptions: [],
      gadsjFieldOptions: [],
      fuseFieldIdOptions: [],
      fieldClassId: [],
      sensitivityLevelOptions: [],
      sensitivityLevel: [],
      fieldTypeOptions: [
        {
          label: 'integer',
          value: 0,
        },
        {
          label: 'float',
          value: 1,
        },
        {
          label: 'string',
          value: 2,
        },
        {
          label: 'date',
          value: 3,
        },
        {
          label: 'datetime',
          value: 4,
        },
      ],
      fieldRelatesOptions: [
        { label: 'SYN0001', value: '姓名(SYN0001)' },
        { label: 'OA0001', value: '手机号码(OA0001)' },
        { label: 'SYN0002', value: '姓名(SYN0002)' },
      ],
      dictionaryList: [],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      dataElementTableList: [],
      columns: [
        {
          show: true,
          prop: 'fieldChineseName',
          label: '中文名称',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldName',
          label: '英文名称',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldId',
          label: '唯一编码',
          minWidth: 110,
          sortable: 'custom',
          align: 'left',
        },
        {
          show: true,
          prop: 'gadsjFieldId',
          label: '内部标识符',
          sortable: 'custom',
          width: '115px',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldTypeCh',
          label: '数据类型',
          width: '115px',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldLen',
          label: '数据长度',
          width: '115px',
          align: 'right',
        },
        {
          show: true,
          prop: 'codeIdStr',
          label: '数据字典编码',
          minWidth: 110,
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldClass',
          label: '字段分类',
          minWidth: 115,
          filters: [],
          columnKey: 'fieldClass',
          sortable: 'custom',
          formatter: _this.formatterFieldClass,
          align: 'left',
        },
        {
          show: true,
          prop: 'secretClass',
          label: '安全级别',
          minWidth: 115,
          filters: [],
          columnKey: 'secretClass',
          sortable: 'custom',
          formatter: function (row) {
            if (row.secretClass == '01') {
              return '第一级'
            } else if (row.secretClass == '02') {
              return '第二级'
            } else if (row.secretClass == '03') {
              return '第三级'
            } else if (row.secretClass == '04') {
              return '第四级'
            } else if (row.secretClass == '05') {
              return '第五级'
            } else if (row.secretClass == '06') {
              return '第六级'
            } else if (row.secretClass == '07') {
              return '第七级'
            } else if (row.secretClass == '08') {
              return '第八级'
            } else {
              return ' '
            }
          },
        },
        {
          show: true,
          prop: 'status',
          label: '状态',
          filters: [],
          columnKey: 'status',
          width: '90px',
          align: 'left',
        },
        {
          show: true,
          prop: 'releaseDate',
          label: '最新版本',
          minWidth: 110,
          sortable: 'custom',
          align: 'left',
        },
        {
          show: true,
          prop: 'relatedTablesCount',
          label: '关联数据集',
          minWidth: 120,
          sortable: 'custom',
          type: 'click',
          disabled: !(
            this.$store.state.permission.operateAuth['数据标准'] || []
          ).includes('查询'),
        },
      ],
      dataElementTitle: '新增数据元',
      dataElementDialogVisible: false,
      //状态下拉菜单list
      statusOptions: [],
      dataElementForm: {
        fieldId: '', // 唯一编码
        gadsjFieldId: '', //内部标识符
        codeId: '', // 数据字典编码id
        codeIdStr: '', // 数据字典编码中文
        fieldChineseName: '', // 中文名称
        fullChinese: '', //中文全拼
        fieldName: '', //英文名称
        simChinese: '', //标识符
        columnName: '', //建表字段名
        context: '', // 语境
        synonyName: '', //同义名称
        versions: '1.0', //版本号
        fieldStandard: 1, //部标标准
        objectType: '', //对象类词
        sameId: '', //语义类型
        constraint: '', //应用约束
        fieldDescribe: '', //说明描述
        memo: '', //备注说明
        fieldClass: '', // 字段分类
        fieldClassArr: '', // 字段分类（回显用）
        secretClass: '', //敏感度
        relate: '无', //关系
        facturer: '', // 管理厂商
        expressionWord: '', //表示词
        fieldType: '', //数据类型
        fieldLen: '', //表示格式
        defaultValue: '', //默认值
        codeIdDetail: '', //值域描述
        isNorMal: 0, //归一化标识
        unit: '', // 计量单位
        regOrg: '', // 注册机构
        subOrg: '', //提交机构
        onDate: '', //批准日期
        subAuthor: '', //主要起草人
        statusNum: '', // 状态
        fuseType: [], // 单位类型
        fuseFieldId: [], //单位编码
        attributeWord: '', //特性词
        updater: '',
        creator: '',
      },
      dataElementRules: {
        fieldId: [
          {
            required: true,
            validator: checkFieldId,
            trigger: ['blur', 'change'],
          },
        ],
        gadsjFieldId: [
          {
            required: true,
            validator: checkFieldId,
            trigger: ['blur', 'change'],
          },
        ],
        fieldChineseName: [
          { required: true, message: '请输入中文名称', trigger: 'blur' },
        ],
        fieldName: [
          { required: true, message: '请输入英文名称', trigger: 'blur' },
        ],
        objectType: [
          { required: false, message: '请输入对象类词', trigger: 'blur' },
        ],
        fieldLen: [
          { required: true, message: '请输入字段长度', trigger: 'blur' },
        ],
        relate: [{ required: false, message: '请选择关系', trigger: 'change' }],
        columnName: [
          { required: true, message: '请输入建表字段名称', trigger: 'blur' },
        ],
        simChinese: [
          {
            required: true,
            message: '请输入中文名称,回填标识符',
            trigger: 'blur',
          },
        ],
        sameId: [
          { required: false, message: '请选择特性词', trigger: 'change' },
        ],
        expressionWord: [
          { required: false, message: '请选择表示词', trigger: 'change' },
        ],
        codeIdDetail: [
          { required: false, message: '请输入值域描述', trigger: 'blur' },
        ],
        unit: [{ required: false, message: '请输入计量单位', trigger: 'blur' }],
        versions: [
          { required: true, message: '请输入版本信息', trigger: 'blur' },
        ],
        subOrg: [
          { required: true, message: '请输入提交机构', trigger: 'blur' },
        ],
        statusNum: [
          { required: true, message: '请选择状态', trigger: 'change' },
        ],
        fieldStandard: [
          { required: false, message: '请选择是否部标', trigger: 'change' },
          { validator: checkResourceTags, trigger: 'change' },
        ],
        fieldType: [
          { required: true, message: '请选择数据类型', trigger: 'change' },
        ],
      },
      multipleSelection: [],
      sortOrder: 'asc',
      sort: '',
      statusFilterList: [],
      versionsFilterList: [],
      searchStr: '',
      relationTableDialogTitle: '',
      relationTableDialogVisible: false,
      relationTableColumns: [
        {
          show: true,
          prop: 'tableNameCh',
          label: '数据集中文名',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableName',
          label: '数据集英文名',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableId',
          label: '数据集编码',
          align: 'left',
        },
      ],
      relationTableList: [],
      relationTablePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      fieldId: '',
      text: '',
      sameIdLoading: false,
      sameIdOptions: [],
      expressionWordOptions: [],
      fieldIdDisabled: false,
      facturerOptions: [],
      codeTableDialogTitle: '',
      codeTableDialogVisible: false,
      codeForm: {
        valText: '',
        valValue: '',
      },
      codeTableColumns: [
        {
          show: true,
          prop: 'valText',
          label: '代码集名',
          align: 'left',
        },
        {
          show: true,
          prop: 'valValue',
          label: '代码集值',
          align: 'left',
        },
        {
          show: true,
          prop: 'sortIndex',
          label: '代码值顺序',
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '备注',
          align: 'left',
        },
        {
          show: true,
          prop: 'valTextTitle',
          label: '英文简介',
          align: 'left',
        },
        {
          show: true,
          prop: 'codeId',
          label: '外键',
          align: 'left',
        },
      ],
      codeTableList: [],
      codeTablePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      codeId: '',
      importDialogVisible: false,
      importRadio: 0,
      fileName: '',
      fileList: [],
      formDataValue: null,
      exportVisible: false,
      exportRadio: 'Excel',
      exportLoading: false,
      standardOptions: [
        {
          label: '公司标准',
          value: 0,
        },
        {
          label: '公安部标',
          value: 1,
        },
        {
          label: '技侦部标',
          value: 2,
        },
        {
          label: '网安部标',
          value: 3,
        },
        {
          label: '伪标准',
          value: 99,
        },
      ],
      ElIconSearch,
    }
  },
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    SimpleSearch,
    ElIconQuestion,
  },
  name: 'dataElementManage',
  methods: {
    // 伪标准唯一编码
    validateAlphabetsInt(str) {
      if (!str) {
        return false
      }
      let reg = /^[a-zA-Z]{1}[0-9]{6}$/
      if (new RegExp(reg).test(str) == false) {
        return false
      } else {
        return true
      }
    },
    validateWaInt(str) {
      if (!str) {
        return false
      }
      let reg = /^[A-Z]{1}[0-9]{6}$/
      if (new RegExp(reg).test(str) == false) {
        return false
      } else {
        return true
      }
    },
    validateJzInt(str) {
      if (!str) {
        return false
      }
      let reg = /^[0-9]{2}[a-zA-Z]{1}[0-9]{4}$/
      if (new RegExp(reg).test(str) == false) {
        return false
      } else {
        return true
      }
    },
    // 部标时同步唯一编码、内部标识符
    fieldIdChange(val) {
      if (this.dataElementForm.fieldStandard == 1) {
        this.dataElementForm.gadsjFieldId = val
      }
    },
    getSimChinese() {
      if (!this.dataElementForm.fieldChineseName) {
        this.clearSimChinese()
        return
      }
      let params = {
        name: this.dataElementForm.fieldChineseName,
      }
      return new Promise((resolve, reject) => {
        getSimChinese(params)
          .then((response) => {
            resolve(response)
            this.dataElementForm.simChinese = response.data
          })
          .catch((error) => {
            reject(error)
          })
        getFullChineseByName(params)
          .then((response) => {
            resolve(response)
            this.dataElementForm.fullChinese = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getSelectObjectByName(name) {
      let params = {
        name: name,
      }
      return new Promise((resolve, reject) => {
        getSelectObjectByName(params)
          .then((response) => {
            resolve(response)
            if (name == 'SYNLTEFIELD_STATUS') {
              this.statusOptions = response.data
            } else {
              this.expressionWordOptions = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    searchValtextInfo() {
      return new Promise((resolve, reject) => {
        searchValtextInfo()
          .then((response) => {
            resolve(response)
            this.facturerOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    fieldNameInput() {
      this.dataElementForm.columnName = this.dataElementForm.fieldName
    },
    clearFieldName() {
      this.dataElementForm.columnName = ''
    },
    clearSimChinese() {
      this.dataElementForm.simChinese = ''
      this.dataElementForm.fullChinese = ''
    },
    remoteMethods(query) {
      let params = {
        searchName: query,
      }
      this.sameIdLoading = true
      return new Promise((resolve, reject) => {
        getSameWordList(params)
          .then((response) => {
            resolve(response)
            this.sameIdLoading = false
            this.sameIdOptions = response.data
          })
          .catch((error) => {
            this.sameIdLoading = false
            reject(error)
          })
      })
    },
    onRelationTableExport() {
      window.location.href =
        BaseUrl.metadataExportTableNamesUrl +
        '?fieldId=' +
        this.fieldId +
        '&text=' +
        this.text
    },
    onCodeTableExport() {
      window.location.href =
        BaseUrl.metadataExportFieldCodeValUrl +
        '?codeId=' +
        this.codeId +
        '&text=' +
        this.text +
        '&valValue=' +
        this.codeForm.valValue +
        '&valText=' +
        this.codeForm.valText
    },
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.searchAllTable()
    },
    handleSizeChange(size) {
      this.pager.limit = size
      this.searchAllTable()
    },
    relationHandleCurrentChange(val) {
      this.pager.pageNo = val
      this.getAllTableName(this.fieldId)
    },
    relationHandleSizeChange(size) {
      console.log('33333333')
      this.relationTablePager.limit = size
      this.getAllTableName(this.fieldId)
    },
    getAllTableName(fieldId) {
      let params = {
        fieldId: fieldId,
        searchName: this.relationSearchText,
        pageSize: this.relationTablePager.limit,
        pageIndex: this.relationTablePager.pageNo,
      }
      return new Promise((resolve, reject) => {
        getAllTableName(params)
          .then((response) => {
            resolve(response)
            this.relationTableList = response.data.rows
            this.relationTablePager.total = response.data.total
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    textClickHandle(column, row, prop) {
      if (prop === 'relatedTablesCount') {
        this.relationTableList = []
        this.relationTableDialogVisible = true
        this.relationTableDialogTitle =
          '【' + row.fieldChineseName + '】关联表信息'
        this.fieldId = row.fieldId
        this.text = row.fieldChineseName
        this.relationTablePager.pageNo = 1
        this.relationTablePager.limit = 20
        this.relationSearchText = ''
        this.getAllTableName(row.fieldId)
      }
      if (prop === 'codeIdStr') {
        this.codeTableDialogVisible = true
        this.codeTableList = []
        this.codeTableDialogTitle = '【' + row.fieldChineseName + '】码表值信息'
        this.codeId = row.codeId
        this.text = row.fieldChineseName
        this.codeTablePager.pageNo = 1
        this.codeTablePager.limit = 20
        this.getCodeValTableOld(row.codeId)
      }
    },
    searchCodeValTableOld() {
      this.codeTablePager.pageNo = 1
      this.codeTablePager.limit = 20
      this.getCodeValTableOld(this.codeId)
    },
    codeHandleCurrentChange(val) {
      this.codeTablePager.pageNo = val
      this.getCodeValTableOld(this.codeId)
    },
    codeHandleSizeChange(size) {
      this.codeTablePager.limit = size
      this.getCodeValTableOld(this.codeId)
    },
    getCodeValTableOld(codeId) {
      let params = {
        codeId: codeId,
        pageSize: this.codeTablePager.limit,
        pageIndex: this.codeTablePager.pageNo,
        valValue: this.codeForm.valValue,
        valText: this.codeForm.valText,
      }
      return new Promise((resolve, reject) => {
        getCodeValTableOld(params)
          .then((response) => {
            resolve(response)
            this.codeTableList = response.data.rows
            this.codeTablePager.total = response.data.total
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    cancelCodeTableDialog() {
      this.codeForm.valText = ''
      this.codeForm.valValue = ''
    },
    /** 获取字段分类 */
    getAllFieldClassListHandle() {
      return new Promise((resolve, reject) => {
        getAllFieldClassList()
          .then((response) => {
            resolve(response)
            this.fieldClassChOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 字段分类 formatter
    formatterFieldClass(row) {
      // let name = "";
      // this.fieldClassChOptions.forEach(item => {
      //   if (row.fieldClass == item.value) {
      //     name = item.label;
      //   }
      // });
      // return name;
      return row.fieldClassCh
    },
    /** 关系数据元和融合单位数据元下拉框 */
    getGadsjFieldOptions(value) {
      let params = {
        searchText: value,
      }
      return new Promise((resolve, reject) => {
        getGadsjFieldByText(params)
          .then((response) => {
            resolve(response)
            let filtersGadsjFieldOptions = response.data.filter(
              (item) => item.memo
            )
            this.gadsjFieldOptions = filtersGadsjFieldOptions
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取数据安全分级下拉菜单 */
    getSecurityLevelSelect() {
      return new Promise((resolve, reject) => {
        getSecurityLevelList()
          .then((response) => {
            resolve(response)
            this.sensitivityLevelOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取一些筛选条件 */
    getFilterFieldObject() {
      return new Promise((resolve, reject) => {
        getFilterFieldObject()
          .then((response) => {
            resolve(response)
            this.columns.forEach((element) => {
              if (element.columnKey == 'status') {
                element.filters = response.data && response.data.statusFilter
              } else if (element.columnKey == 'fieldClass') {
                element.filters =
                  response.data && response.data.fieldClassFilter
              } else if (element.columnKey == 'secretClass') {
                element.filters =
                  response.data && response.data.securityLevelFilter
              }
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    selectChanged() {
      this.pager.pageNo = 1
      this.searchAllTable()
    },
    /** 获取表格内容 */
    searchAllTable() {
      let params = {
        pageIndex: this.pager.pageNo,
        pageSize: this.pager.limit,
        fieldClassList: this.fieldClassId,
        secretClassList: this.sensitivityLevel,
        statusFilterList: this.statusFilterList,
        versionsFilterList: this.versionsFilterList,
        searchName: this.searchStr,
        sort: this.sort,
        sortOrder: this.sortOrder,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        searchAllTable(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.dataElementTableList = response.data.rows
            this.dataElementTableList.forEach((item) => {
              // 字段分类el-Cascader回显
              let fieldClassArr =
                this.getParentsById(
                  this.fieldClassChOptions,
                  item.fieldClass
                ) || []
              this.$set(item, 'fieldClassArr', fieldClassArr)
            })
            this.pager.total = response.data.total
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 根据二级节点value查找对应的一级节点
    getParentsById(list, id) {
      for (let i in list) {
        if (list[i].value == id) {
          return [list[i].value]
        }
        if (list[i].children) {
          let node = this.getParentsById(list[i].children, id)
          if (node !== undefined) {
            node.unshift(list[i].value)
            return node
          }
        }
      }
    },
    /**融合单位类型改变 */
    fuseTypeChanged(val) {
      console.log('融合单位类型改变', val, val.length)
      if (!val.length) {
        this.fuseFieldIdOptions = []
      } else {
        let params = {
          fieldType: transformArrayToStr(val),
        }
        return new Promise((resolve, reject) => {
          getGadsjFieldByText(params)
            .then((response) => {
              resolve(response)
              this.fuseFieldIdOptions = response.data
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    fuseFieldIdChange(val) {
      console.log('融合单位数据元fuseFieldIdChange', val)
    },
    submitFieldForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 字段分类默认值
          this.dataElementForm.fieldClass = this.checkIsNull(
            this.dataElementForm.fieldClass
          )
            ? '90'
            : this.dataElementForm.fieldClass
          if (this.handleType == 'add') {
            this.addOneDataHandle()
          } else {
            this.upOneDataHandle()
          }
        } else {
          this.$message.warning('请填写数据元必填信息')
          console.log('error submit!!')
          return false
        }
      })
    },
    /**新增 */
    addDataElement() {
      this.dataElementDialogVisible = true
      this.dataElementTitle = '新增数据元'
      this.handleType = 'add'
      this.fieldIdDisabled = false
      this.dataElementForm.statusNum = '01'
      this.dataElementForm.fieldClassArr = []
    },
    addOneDataHandle() {
      let params = { ...this.dataElementForm }
      params.fuseType = transformArrayToStr(this.dataElementForm.fuseType)
      params.fuseFieldId = transformArrayToStr(this.dataElementForm.fuseFieldId)
      params.creator = sessionStorage.getItem('userName') || ''
      params.updater = sessionStorage.getItem('userName') || ''
      console.log('params', params)
      return new Promise((resolve, reject) => {
        addObject(params)
          .then((response) => {
            resolve(response)
            this.$message.success(response.data)
            this.closeElementDialog()
            this.searchAllTable()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    upOneDataHandle() {
      let params = {
        ...this.dataElementForm,
      }
      params.fuseType = transformArrayToStr(this.dataElementForm.fuseType)
      params.fuseFieldId = transformArrayToStr(this.dataElementForm.fuseFieldId)
      params.creator = sessionStorage.getItem('userName') || ''
      params.updater = sessionStorage.getItem('userName') || ''
      return new Promise((resolve, reject) => {
        updateObject(params)
          .then((response) => {
            resolve(response)
            if (response.data == '数据元并未改动') {
              this.$message.info(response.message)
            } else {
              this.$refs.baseTable.clearAllCondition()
              this.statusFilterList = []
              this.versionsFilterList = []
              this.$message.success(response.message)
              this.searchAllTable()
              this.getFilterFieldObject()
            }
            this.closeElementDialog()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**编辑 */
    async editDataElement(row) {
      if (this.disabledEdit) {
        return
      }
      this.dataElementDialogVisible = true
      this.dataElementTitle = '编辑数据元'
      this.handleType = 'edit'
      this.fieldIdDisabled = true
      if (row.sameId) {
        await this.remoteMethods(row.sameId)
      }
      this.$nextTick(() => {
        this.dataElementForm = { ...row }
        if (!row.fuseType) {
          this.dataElementForm.fuseType = []
        } else {
          this.dataElementForm.fuseType = row.fuseType.split(',')
        }
        if (!row.versions) {
          this.dataElementForm.versions = '1.0'
        }
        if (!row.fuseFieldId) {
          this.dataElementForm.fuseFieldId = []
        } else {
          this.dataElementForm.fuseFieldId = row.fuseFieldId.split(',')
        }

        // 中文全拼、标识符为空时，根据中文名生成
        if (
          !this.dataElementForm.fullChinese &&
          this.dataElementForm.fieldChineseName
        ) {
          let params = {
            name: this.dataElementForm.fieldChineseName,
          }
          return new Promise((resolve, reject) => {
            getFullChineseByName(params)
              .then((response) => {
                resolve(response)
                this.dataElementForm.fullChinese = response.data
              })
              .catch((error) => {
                reject(error)
              })
          })
        }
        if (
          !this.dataElementForm.simChinese &&
          this.dataElementForm.fieldChineseName
        ) {
          let params = {
            name: this.dataElementForm.fieldChineseName,
          }
          return new Promise((resolve, reject) => {
            getSimChinese(params)
              .then((response) => {
                resolve(response)
                this.dataElementForm.simChinese = response.data
              })
              .catch((error) => {
                reject(error)
              })
          })
        }
      })
    },
    /** 删除 */
    deteleElement(row) {
      this.$confirm('确定删除此条记录吗?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = {
            fieldId: row.fieldId,
          }
          return new Promise((resolve, reject) => {
            delObjectByFieldId(params)
              .then((response) => {
                resolve(response)
                this.$message.success(response.data)
                this.searchAllTable()
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 发布/停用
    handleStatus(val) {
      if (this.multipleSelection.length < 1) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      // 停用(07)，先验证数据元是否被引用
      if (val == '07') {
        let arr = this.multipleSelection
          .filter((item) => {
            if (item.relatedTablesCount > 0) {
              return item
            }
          })
          .map((item) => item.fieldChineseName)
        if (arr.length > 0) {
          this.$confirm(
            `数据元【${arr.join(',')}】被N个数据集标准使用，不能进行停用操作?`,
            '提示',
            {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning',
            }
          )
            .then(() => {})
            .catch(() => {})
        } else {
          this.$confirm('数据元停用后无法再使用，确定要继续操作吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              this.updateSynlteFieldStatus(val)
            })
            .catch(() => {})
        }
      }
      // 05(发布)
      else {
        this.updateSynlteFieldStatus(val)
      }
    },
    updateSynlteFieldStatus(val) {
      let params = {
        fieldIdList: this.multipleSelection.map((item) => item.fieldId),
        status: val,
      }
      return new Promise((resolve, reject) => {
        updateSynlteFieldStatus(params)
          .then((response) => {
            resolve(response)
            this.$message.success(response.data)
            this.searchAllTable()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    changeStatus() {
      if (this.multipleSelection.length < 1) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      let list = []
      this.multipleSelection.forEach((element) => {
        list.push(element.fieldId)
      })
      return new Promise((resolve, reject) => {
        publishObjectByFieldId(list)
          .then((response) => {
            this.$message.success(response.data)
            this.searchAllTable()
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    closeElementDialog() {
      this.dataElementDialogVisible = false
      this.$refs.dialogDiv.scrollTop = 0
      this.$refs['dataElementForm'].resetFields()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'status') {
        this.statusFilterList = filters.status
      } else if (row === 'versions') {
        this.versionsFilterList = filters.versions
      } else if (row == 'fieldClass') {
        this.fieldClassId = filters.fieldClass
      } else if (row == 'secretClass') {
        this.sensitivityLevel = filters.secretClass
      }
      this.pager.pageNo = 1
      this.searchAllTable()
    },
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.searchAllTable()
    },
    search(val) {
      this.pager.pageNo = 1
      this.searchStr = val
      this.searchAllTable()
    },
    relationSearch() {
      console.log('relationSearch')
      this.getAllTableName(this.fieldId)
    },
    dataElementSuggestions(queryString, cb) {
      console.log(queryString, cb)
      let params = {
        searchName: queryString,
      }
      getSearchNameSuggest(params)
        .then((response) => {
          let resultArray = []
          response.data.forEach((element) => {
            var resultObj = {}
            resultObj.value = element
            resultArray.push(resultObj)
          })
          cb(resultArray)
        })
        .catch(() => {
          cb([])
        })
    },
    // 文件导入
    httpUpload(file) {
      let formData = new FormData()
      formData.append('file', file.file)
      this.formDataValue = formData
      this.fileName = file.file.name
    },
    // 数据元导入
    handleImport() {
      if (this.fileName == '') {
        this.$message.success('请选择要上传的文件', 'warning')
        return
      }
      let APIUrl = importSynlteFieldExcel
      if (this.importRadio == 1) {
        APIUrl = clearImportSynlteFieldExcel
      }
      APIUrl(this.formDataValue).then((response) => {
        this.$message.success(response.message || '文件上传成功!')
        this.cancelImportDialog()
        this.pager.pageNo = 1
        this.searchAllTable()
      })
    },
    cancelImportDialog() {
      this.importDialogVisible = false
      this.fileName = ''
      this.fileList = []
      this.formDataValue = null
      this.importRadio = 0
    },
    // 数据元导出
    handelExport() {
      let params = {
        searchName: this.searchStr,
        fieldClassList: this.fieldClassId,
        secretClassList: this.sensitivityLevel,
        statusFilterList: this.statusFilterList,
        sort: this.sort,
        sortOrder: this.sortOrder,
        synlteFieldObjectList: this.multipleSelection,
      }
      let APIUrl = downloadSynlteFieldExcel,
        fileName = '数据元信息.xlsx'
      if (this.exportRadio == 'SQL') {
        APIUrl = downloadSynlteFieldSql
        fileName = '数据元信息.sql'
      }
      this.exportLoading = true

      APIUrl(params)
        .then((response) => {
          this.cancelExportDialog()
          const blob = new Blob([response], {
            type: 'application/binary;charset=utf-8',
          })
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        })
        .catch(() => {})
        .finally(() => {
          this.exportLoading = false
        })
    },
    cancelExportDialog() {
      this.exportVisible = false
      this.exportRadio = 'Excel'
    },
    // 语义类型 change
    sameIdChange(val) {
      if (!val) {
        return
      }
      let obj = this.sameIdOptions.filter((item) => (item.value = val))[0]
      if (!this.dataElementForm.synonyName) {
        this.dataElementForm.synonyName = obj.text
      }
    },
    // 数据字段集 change
    codeChange(val) {
      if (!val) {
        this.dataElementForm.codeIdStr = ''
        return
      }
      let obj = this.dictionaryList.filter((item) => item.value == val)[0]
      this.dataElementForm.codeIdStr = obj.label
      if (!this.dataElementForm.codeIdDetail) {
        this.dataElementForm.codeIdDetail = obj.label
      }
    },
    // 字段分类选择
    zdflChange(val) {
      console.log(val)
      if (!this.checkIsNull(val) && val.length >= 2) {
        this.dataElementForm.fieldClass = val[1]
      } else {
        this.dataElementForm.fieldClass = '90'
      }
    },
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == undefined ||
        value == null ||
        value == 'NaN' ||
        value == ''
      ) {
        return true
      }
      return false
    },
    // 数据字段集下拉
    searchDictionaryList() {
      let params = {
        searchText: '',
      }
      return new Promise((resolve, reject) => {
        searchDictionaryList(params)
          .then((response) => {
            this.dictionaryList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
  mounted() {
    this.getAllFieldClassListHandle()
    this.getSecurityLevelSelect()
    this.getFilterFieldObject()
    this.getSelectObjectByName('EXPRESSION_WORD')
    this.getSelectObjectByName('SYNLTEFIELD_STATUS')
    this.searchValtextInfo()
    this.searchDictionaryList()
    this.searchAllTable()
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
    scrollerHeight: function () {
      return window.innerHeight - 301 + 'px'
    },
    relationTableHeight: function () {
      return window.innerHeight - 340
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据标准'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dataelement-manage {
  padding: 15px;
  .hand-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .search-groups {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }

  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
    margin-left: 10px;
  }
  .dialogContainer {
    padding: 10px;
    & > span {
      display: inline-block;
      height: 54px;
      vertical-align: top;
      margin-right: 15px;
    }
  }
  .form-content {
    width: 100%;
    margin: 0 auto;
  }
  .blue-box {
    .pointer-box {
      cursor: pointer;
      margin: 0 5px;
      font-size: 14px;
      &:hover {
        color: $mainColor;
      }
    }
  }
}
</style>

<style lang="scss">
.dataelement-manage {
  .dialog-top {
    display: flex;
    justify-content: space-between;
    .search-groups {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
    .btn-groups {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }
  .relation-dialog,
  .codeTable-dialog {
    .el-dialog__body {
      padding: 15px;
    }
  }
}
</style>
