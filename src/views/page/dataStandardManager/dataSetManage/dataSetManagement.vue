<template>
  <div class="dataDefinition-management">
    <div class="filter-container mb-m">
      <!-- <div class="header-title">筛选条件</div> -->
      <div class="checkbox-bar">
        <transition name="fade" appear>
          <div
            id="dataOrganizationclassify"
            v-show="dataOrganizationPrimaryClassifyList.length !== 0"
          >
            <el-row type="flex" align="center">
              <el-col :span="3" class="el-tabs">
                <div class="tab-label">
                  <span>数据组织分类：</span>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="organizationClassify"
                ref="organizationClassify"
                style="font-size: 28px; width: 87.5%"
              >
                <el-tabs
                  type="border-card"
                  v-model="activeDataOrganizationPrimaryClassify"
                  @tab-click="tabOrganizationClick"
                  :before-leave="organizationArrowResume"
                >
                  <el-tab-pane
                    v-for="(item, index) in dataOrganizationPrimaryClassifyList"
                    :key="item.value"
                    :name="item.value"
                    :lazy="true"
                  >
                    <span slot="label">
                      <el-checkbox
                        :indeterminate="organizationIndeterminate[index]"
                        style="margin-right: 5px"
                        v-model="organizationAllChecked[index]"
                        @change="
                          organizationAllChange($event, index, item.label, item)
                        "
                      ></el-checkbox>
                      {{ item.label }}
                      <i
                        v-show="allOrganizationClassify[index].length !== 0"
                        :class="[
                          item.classShow
                            ? 'el-icon-arrow-down'
                            : 'el-icon-arrow-up',
                        ]"
                        @click="
                          tabOrganizationShow(
                            $event,
                            index,
                            dataOrganizationPrimaryClassifyList
                          )
                        "
                      ></i>
                    </span>

                    <!-- 含三级 -->
                    <el-tabs
                      v-model="activeSecondTab"
                      v-if="
                        organizationPrimaryClassifyShow &&
                        (activeDataOrganizationPrimaryClassify ==
                          'JZCODEGASJZZFL01' ||
                          activeDataOrganizationPrimaryClassify ==
                            'JZCODEGASJZZFL03' ||
                          activeDataOrganizationPrimaryClassify ==
                            'JZCODEJZSJZZFL01' ||
                          activeDataOrganizationPrimaryClassify ==
                            'JZCODEJZSJZZFL03')
                      "
                      type="border-card"
                    >
                      <!-- @tab-click="tabOraganizationSecondClick"
                        :before-leave="twoOrganizationArrowResume" -->
                      <el-tab-pane
                        v-for="(
                          secondItem, secondIndex
                        ) in dataOrganizationSecondaryClassifyList"
                        :key="secondItem.value"
                        :name="secondItem.value"
                        :lazy="true"
                        style
                      >
                        <span slot="label">
                          <el-checkbox
                            :indeterminate="secondItem.indeterminate"
                            v-model="secondItem.selected"
                            @change="
                              twoOrganizationAllChange(
                                $event,
                                secondItem,
                                item,
                                index
                              )
                            "
                            style="margin-right: 5px"
                          ></el-checkbox>
                          {{ secondItem.label }}
                          <i
                            v-show="secondItem.children.length !== 0"
                            :class="[
                              activeSecondTab != secondItem.value ||
                              (activeSecondTab == secondItem.value &&
                                !threeLevelShow)
                                ? 'el-icon-arrow-down'
                                : 'el-icon-arrow-up',
                            ]"
                            @click="
                              tabSecondOrganizationShow(
                                $event,
                                secondItem,
                                dataOrganizationSecondaryClassifyList
                              )
                            "
                          ></i>
                        </span>
                        <transition name="fade" appear>
                          <el-checkbox-group
                            v-model="secondItem.checkList"
                            v-if="
                              secondItem.children &&
                              secondItem.children.length > 0 &&
                              activeSecondTab == secondItem.value &&
                              threeLevelShow
                            "
                            @change="addTagThree($event, secondItem, item)"
                          >
                            <el-checkbox
                              v-for="threeItem in secondItem.children"
                              :key="threeItem.value"
                              :label="threeItem"
                              style
                              >{{ threeItem.label }}</el-checkbox
                            >
                          </el-checkbox-group>
                        </transition>
                      </el-tab-pane>
                    </el-tabs>

                    <!-- 只有二级 -->
                    <transition name="fade" appear>
                      <el-checkbox-group
                        v-model="organizationClassify[index]"
                        v-if="
                          dataOrganizationSecondaryClassifyList &&
                          dataOrganizationSecondaryClassifyList.length > 0 &&
                          organizationPrimaryClassifyShow &&
                          activeDataOrganizationPrimaryClassify !=
                            'JZCODEGASJZZFL01' &&
                          activeDataOrganizationPrimaryClassify !=
                            'JZCODEGASJZZFL03' &&
                          activeDataOrganizationPrimaryClassify !=
                            'JZCODEJZSJZZFL01' &&
                          activeDataOrganizationPrimaryClassify !=
                            'JZCODEJZSJZZFL03'
                        "
                        @change="
                          addTag(
                            $event,
                            'organizationClassify',
                            'dataOrganizationClassify',
                            item.label,
                            index
                          )
                        "
                      >
                        <el-checkbox
                          v-for="item in dataOrganizationSecondaryClassifyList"
                          :label="item.label"
                          :key="item.value"
                          style
                        ></el-checkbox>
                      </el-checkbox-group>
                    </transition>
                  </el-tab-pane>
                </el-tabs>
              </el-col>
            </el-row>
          </div>
        </transition>

        <transition name="fade" appear>
          <div id="dataSourceclassify">
            <el-row type="flex" align="center">
              <el-col :span="3" class="el-tabs">
                <div class="tab-label">
                  <span>数据来源分类：</span>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="sourceClassify"
                ref="sourceClassify"
                style="font-size: 28px; width: 87.5%"
              >
                <el-tabs
                  type="border-card"
                  v-model="activeDataSourcePrimaryClassify"
                  @tab-click="tabSourceClick"
                  v-bind:before-leave="sourceArrowResume"
                >
                  <el-tab-pane
                    v-for="(item, index) in dataSourcePrimaryClassifyList"
                    :key="item.value"
                    :name="item.value"
                  >
                    <span slot="label">
                      <el-checkbox
                        :indeterminate="sourceIndeterminate[index]"
                        style="margin-right: 5px"
                        v-model="sourceAllChecked[index]"
                        @change="sourceAllChange($event, index, item.label)"
                      ></el-checkbox>
                      {{ item.label }}
                      <i
                        v-show="allSourceClassify[index].length !== 0"
                        :class="[
                          item.classShow
                            ? 'el-icon-arrow-down'
                            : 'el-icon-arrow-up',
                        ]"
                        @click="
                          tabSourceShow(
                            $event,
                            index,
                            dataSourcePrimaryClassifyList
                          )
                        "
                      ></i>
                    </span>
                    <transition name="fade" appear>
                      <el-checkbox-group
                        v-model="sourceClassify[index]"
                        v-if="
                          dataSourceSecondaryClassifyList &&
                          dataSourceSecondaryClassifyList.length > 0 &&
                          sourcePrimaryClassifyShow
                        "
                        @change="
                          addTag(
                            $event,
                            'sourceClassify',
                            'dataSourceClassify',
                            item.label,
                            index
                          )
                        "
                      >
                        <el-checkbox
                          v-for="item in dataSourceSecondaryClassifyList"
                          :label="item.label"
                          :key="item.value"
                          style
                        ></el-checkbox>
                      </el-checkbox-group>
                    </transition>
                  </el-tab-pane>
                </el-tabs>
              </el-col>
            </el-row>
          </div>
        </transition>
        <transition name="fade" appear>
          <div
            id="labelOrganizationclassify"
            v-show="labelsOrganizationPrimaryClassifyList.length !== 0"
          >
            <el-row type="flex" align="center">
              <el-col :span="3" class="el-tabs">
                <div class="tab-label">
                  <span>数据资源标签：</span>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="datalabelorganizationClassify"
                ref="organizationClassify"
                style="font-size: 28px; width: 87.5%"
              >
                <el-tabs
                  type="border-card"
                  v-model="activeDataLabelPrimaryClassify"
                  @tab-click="tabLabelClick"
                  :before-leave="labelArrowResume"
                >
                  <el-tab-pane
                    v-for="(
                      item, index
                    ) in labelsOrganizationPrimaryClassifyList"
                    :key="item.value"
                    :name="item.value"
                    :lazy="true"
                  >
                    <span slot="label">
                      <el-checkbox
                        :indeterminate="labelIndeterminate[index]"
                        style="margin-right: 5px"
                        v-model="labelAllChecked[index]"
                        @change="labelAllChange($event, index, item.label)"
                      ></el-checkbox>
                      {{ item.label }}
                      <i
                        v-show="item.children.length !== 0"
                        :class="[
                          item.classShow
                            ? 'el-icon-arrow-down'
                            : 'el-icon-arrow-up',
                        ]"
                        @click="
                          tabLabelShow(
                            $event,
                            index,
                            labelsOrganizationPrimaryClassifyList
                          )
                        "
                      ></i>
                    </span>
                    <transition name="fade" appear>
                      <el-checkbox-group
                        v-model="labelClassify[index]"
                        v-if="
                          item.children &&
                          item.children.length > 0 &&
                          labelPrimaryClassifyShow
                        "
                        @change="
                          addTag(
                            $event,
                            'labelClassify',
                            'dataLabelClassify',
                            item.label,
                            index,
                            item.children
                          )
                        "
                      >
                        <el-checkbox
                          v-for="secondItem in item.children"
                          :label="secondItem.label"
                          :key="secondItem.value"
                          style
                        ></el-checkbox>
                      </el-checkbox-group>
                    </transition>
                  </el-tab-pane>
                </el-tabs>
              </el-col>
            </el-row>
          </div>
        </transition>

        <transition name="fade" appear>
          <div
            id="dataElementclassify"
            v-show="labelsOrganizationPrimaryClassifyList.length !== 0"
          >
            <el-row type="flex" align="center">
              <el-col :span="3" class="el-tabs">
                <div class="tab-label">
                  <span>数据要素：</span>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="elementClassify"
                ref="elementClassify"
                style="font-size: 28px; width: 87.5%"
              >
                <el-tabs
                  type="border-card"
                  v-model="activeDataElementPrimaryClassify"
                  @tab-click="tabElementClick"
                  :before-leave="elementArrowResume"
                >
                  <el-tab-pane
                    v-for="(item, index) in dataElementPrimaryClassifyList"
                    :key="item.value"
                    :name="item.value"
                    :lazy="true"
                  >
                    <span slot="label">
                      <el-checkbox
                        :indeterminate="elementIndeterminate[index]"
                        style="margin-right: 5px"
                        v-model="elementAllChecked[index]"
                        @change="
                          elementAllChange(
                            $event,
                            index,
                            item.label,
                            item.value
                          )
                        "
                      ></el-checkbox>
                      {{ item.label }}
                      <i
                        v-show="item.children.length !== 0"
                        :class="[
                          item.classShow
                            ? 'el-icon-arrow-down'
                            : 'el-icon-arrow-up',
                        ]"
                        @click="
                          tabElementShow(
                            $event,
                            index,
                            labelsOrganizationPrimaryClassifyList
                          )
                        "
                      ></i>
                    </span>
                    <transition name="fade" appear>
                      <el-checkbox-group
                        v-model="elementClassify[index]"
                        v-if="
                          item.children &&
                          item.children.length > 0 &&
                          elementPrimaryClassifyShow
                        "
                        @change="
                          addTag(
                            $event,
                            'elementClassify',
                            'dataElementClassify',
                            item.label,
                            index
                          )
                        "
                      >
                        <el-checkbox
                          v-for="(secondItem, index) in item.children"
                          :label="secondItem.value"
                          :key="secondItem.value"
                          style
                          :class="
                            checkedSecondElement.indexOf(secondItem.value) != -1
                              ? 'is-checked'
                              : ''
                          "
                          >{{ secondItem.label }}</el-checkbox
                        >
                      </el-checkbox-group>
                    </transition>
                  </el-tab-pane>
                </el-tabs>
              </el-col>
            </el-row>
          </div>
        </transition>

        <transition name="fade">
          <div v-show="extendShow">
            <div id="sourceState" v-show="sourceStateNum !== []">
              <el-row type="flex" align="center">
                <el-col :span="3" class="el-tabs">
                  <div class="tab-label">
                    <span>使用状态：</span>
                  </div>
                </el-col>
                <el-col
                  :span="21"
                  id="sourceStateClassify"
                  ref="sourceStateClassify"
                  style="width: 87.5%"
                >
                  <div class="el-tabs--border-card el-tabs__content">
                    <el-checkbox-group
                      v-model="a"
                      @change="addTag($event, 'using')"
                      class="button-group"
                    >
                      <el-checkbox-button
                        :label="sourceStateNum['停用']"
                      ></el-checkbox-button>
                      <el-checkbox-button
                        :label="sourceStateNum['已发布']"
                      ></el-checkbox-button>
                      <el-checkbox-button
                        :label="sourceStateNum['未发布']"
                      ></el-checkbox-button>
                    </el-checkbox-group>
                  </div>
                </el-col>
              </el-row>
            </div>

            <div id="tableInfo">
              <el-row type="flex" align="center">
                <el-col :span="3" class="el-tabs">
                  <div class="tab-label">
                    <span>已建物理表：</span>
                  </div>
                </el-col>
                <el-col
                  :span="21"
                  id="tableInfoFill"
                  ref="tableInfoFill"
                  style="width: 86.5%"
                >
                  <div class="el-tabs--border-card el-tabs__content">
                    <el-row style="margin-top: 5px">
                      <el-col :span="2" style="margin: 0 0 5px 5px">
                        <el-row>
                          <el-select
                            v-model="createTableValue"
                            size="mini"
                            placeholder="请选择"
                          >
                            <el-option
                              v-for="item in createTableOptions"
                              :key="item.value"
                              :label="item.label"
                              :value="item.value"
                            ></el-option>
                          </el-select>
                        </el-row>
                      </el-col>
                      <el-col :span="3">
                        <el-input
                          v-model="createTableInput"
                          size="mini"
                          placeholder="请输入"
                          oninput="value = value.replace(/[^\d]/g,'')"
                        ></el-input>
                      </el-col>
                    </el-row>
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </transition>
      </div>

      <div
        v-show="
          dataOrganizationPrimaryClassifyList.length !== 0 ||
          dataSourcePrimaryClassifyList.length !== 0 ||
          labelsOrganizationPrimaryClassifyList.length !== 0 ||
          dataElementPrimaryClassifyList.length !== 0
        "
        style="text-align: center"
      >
        <span @click="extendClickShow($event.target)">
          <el-button v-if="extendShow" size="medium" type="text"
            >收起
            <el-icon style="transform: rotate(90deg)"
              ><el-icon-d-arrow-left /></el-icon
          ></el-button>
          <el-button v-else size="medium" type="text"
            >更多
            <el-icon style="transform: rotate(90deg)"
              ><el-icon-d-arrow-right /></el-icon
          ></el-button>
        </span>
      </div>
    </div>

    <div class="content-wrap">
      <div class="handle-area">
        <div class="search-area">
          <el-select
            v-model="timeValue"
            placeholder="请选择"
            @change="timeTypeChange"
            size="small"
            style="width: 130px; vertical-align: middle"
          >
            <el-option
              v-for="item in timeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
          <el-date-picker
            :shortcuts="pickerOptions && pickerOptions.shortcuts"
            :disabled-date="pickerOptions && pickerOptions.disabledDate"
            :cell-class-name="pickerOptions && pickerOptions.cellClassName"
            size="small"
            style="width: 250px"
            v-model="timeRangeValue"
            type="daterange"
            align="right"
            unlink-panels
            range-separator="~"
            start-placeholder="起始时间"
            end-placeholder="截止时间"
            @change="timeRangeValueChange"
          ></el-date-picker>
          <div class="define-search">
            <simple-search
              ref="simpleSearch"
              isSingleBtn
              @suggestions="dataNameSuggestions"
              placehodlerContent="请输入数据中文名或表名关键字"
              @search="searchHandle"
              @handleEnterKey="searchHandle"
              :disabled="disabledQuery"
            ></simple-search>
          </div>
          <el-button
            plain
            :icon="ElIconRefresh"
            size="small"
            @click="resetDefinition"
            style="margin-left: 10px; vertical-align: middle"
            >重置</el-button
          >
        </div>
        <div style="float: right">
          <el-button
            plain
            size="small"
            @click="addDefinition()"
            :disabled="disabledAdd"
            >新增</el-button
          >

          <el-button
            plain
            size="small"
            @click="showImportVisible"
            :disabled="disabledAdd"
            >导入</el-button
          >
          <el-button
            plain
            size="small"
            @click="handelExport"
            :disabled="disabledQuery"
            >导出</el-button
          >
          <el-dropdown trigger="click">
            <el-button type="primary" size="small" style="margin: 0 10px">
              批量操作
              <el-icon class="el-icon--right"><el-icon-arrow-down /></el-icon>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>
                <el-button
                  size="small"
                  type="text"
                  @click="changeStatus(1)"
                  :disabled="disabledAdd"
                  >使用发布</el-button
                >
              </el-dropdown-item>
              <el-dropdown-item>
                <el-button
                  size="small"
                  type="text"
                  @click="openDataKind()"
                  :disabled="disabledEdit"
                  >数据分类</el-button
                >
              </el-dropdown-item>
              <el-dropdown-item>
                <el-button size="small" type="text" @click="updateDefinition()"
                  >更新已建表</el-button
                >
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
      </div>
      <baseTable
        ref="myTable"
        :allSelectionHand="true"
        :showSelection="true"
        :frontPagination="true"
        style="width: 100%"
        :height="extendShow ? scrollerHeight - 520 : scrollerHeight - 440"
        :columns="columns"
        :data="definitionListData"
        :pager="pager"
        :loading="loading"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @filterChange="filterChange"
        @handleCheckAllChange="handleCheckAllChange"
        @sortChangeTable="sortChangeTable"
        @textClickHandle="textClickHandle"
        @handleSelectionChange="handleSelectionChange"
      >
        <el-table-column
          slot="special_oper"
          fixed="right"
          align="center"
          label="操作"
          min-width="120"
        >
          <template slot-scope="scope">
            <div class="blue-box">
              <i
                :class="[
                  'el-icon el-icon-edit',
                  {
                    'pointer-box': !disabledEdit,
                    'cursor-not-allow': disabledEdit,
                  },
                ]"
                title="编辑"
                @click="goToStandard(scope.row)"
              />
            </div>
          </template>
        </el-table-column>
      </baseTable>
    </div>
    <div class="my-dialog">
      <el-dialog
        title="分类定义"
        @close="closeDataKindForm"
        :visible.sync="newAddDialogVisible"
        :close-on-click-modal="false"
        width="50%"
      >
        <el-form
          :model="dataKindForm"
          size="small"
          ref="dataKindForm"
          label-width="120px"
        >
          <div class="dialog-title">数据获取方式</div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="数据组织分类：" prop="classIds">
                <el-cascader
                  clearable
                  style="width: 220px"
                  placeholder="请选择数据组织分类"
                  v-model="dataKindForm.classIds"
                  :options="organizationClassifyArray"
                ></el-cascader>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="数据来源分类：" prop="sourceClassIds">
                <el-cascader
                  style="width: 220px"
                  clearable
                  placeholder="请选择数据来源分类"
                  v-model="dataKindForm.sourceClassIds"
                  :options="sourceClassifyArray"
                ></el-cascader>
              </el-form-item>
            </el-col>
          </el-row>
          <div class="dialog-title">数据资源分类</div>
          <el-row></el-row>
          <el-row v-for="(item, index) in labelLevelOptions" :key="index">
            <el-col :span="12">
              <el-form-item
                :label="'请选择' + item.name + '：'"
                prop="classIds"
              >
                <el-select
                  v-model="dataKindForm['sjzybq' + (index + 1)]"
                  clearable
                  style="width: 220px"
                  placeholder="请选择标签名称"
                  size="small"
                >
                  <el-option
                    v-for="(subItem, index) in item.labelOptions"
                    :key="index"
                    :label="subItem.label"
                    :value="subItem.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button type="primary" @click="saveObjectClassifyEdit"
            >确 定</el-button
          >
          <el-button @click="closeDataKindForm">取 消</el-button>
        </span>
      </el-dialog>

      <!-- 导出 -->
      <el-dialog
        title="数据标准导出"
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
            <el-radio label="SQL">生成SQL脚本</el-radio>
          </el-radio-group>
        </div>
        <div slot="footer" class="dialog-footer">
          <el-button class="footer-btn" @click="cancelExportDialog"
            >取 消</el-button
          >
          <el-button
            class="footer-btn-submit"
            type="primary"
            @click="exportConfirm"
            >确 定</el-button
          >
        </div>
      </el-dialog>
      <!-- 导入 -->
      <el-dialog
        title="导入设置"
        :visible.sync="importDialogVisible"
        :close-on-click-modal="false"
        :before-close="cancelImportDialog"
        width="580px"
      >
        <el-form
          :model="importForm"
          ref="importForm"
          size="small"
          label-width="110px"
        >
          <el-form-item label="导入模式：">
            <el-radio-group
              v-model="importForm.importRadio"
              @change="radioChange"
            >
              <el-radio :label="0">导入单个文件</el-radio>
              <el-radio :label="1">导入批量文件</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item
            label="文件路径："
            prop="fileName"
            :rules="[{ required: true, message: '请选择文件' }]"
          >
            <el-input
              v-model="importForm.fileName"
              size="small"
              clearble
              :readonly="true"
              placeholder="支持固定格式Excel文件导入"
              style="width: 280px; margin-right: 5px"
            ></el-input>
            <el-upload
              ref="upload"
              accept=".xls, .xlsx"
              :multiple="importForm.importRadio == 1"
              :action="''"
              :http-request="httpUpload"
              :before-upload="beforeUpload"
              :on-change="filesChange"
              :show-file-list="importForm.importRadio == 1"
              style="display: inline-block"
            >
              <!-- :on-remove="fileRemove" -->
              <el-button plain size="small">浏览</el-button>
            </el-upload>
            <!-- 自定义上传文件列表 -->
            <ul
              class="el-upload-list el-upload-list--text"
              v-for="item in importForm.formDataFile"
              :key="item.uid"
              style="width: 380px"
            >
              <li class="el-upload-list__item is-success">
                <a class="el-upload-list__item-name">
                  <el-icon><el-icon-document /></el-icon>{{ item.name }}
                </a>
                <el-icon><el-icon-close /></el-icon>
              </li>
            </ul>
          </el-form-item>
          <el-form-item
            label="数据集信息："
            prop="dataSet"
            :rules="[{ required: true, message: '请选择' }]"
          >
            <el-select
              v-model="importForm.dataSet"
              placeholder="请选择"
              style="width: 280px"
            >
              <el-option
                v-for="item in sheetOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="数据项信息："
            prop="dataItem"
            :rules="[{ required: true, message: '请选择' }]"
          >
            <el-select
              v-model="importForm.dataItem"
              placeholder="请选择"
              style="width: 280px"
            >
              <el-option
                v-for="item in sheetOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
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
    </div>
  </div>
</template>

<script>
import {
  DArrowLeft as ElIconDArrowLeft,
  DArrowRight as ElIconDArrowRight,
  ArrowDown as ElIconArrowDown,
  Document as ElIconDocument,
  Close as ElIconClose,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import { parseTime } from '@/utils/index'
import {
  getStandardPrimaryClassifyData,
  getResourceStatus,
  getStandardSecondaryClassifyData,
  getStandardPrimarySummaryTable,
  downloadSummaryTableExcel,
  queryConditionSuggestion,
  checkDataCommonConfigByTableId,
  refreshCreateTable,
  getAnotherOrganizationClassifyData,
  objectStatusEdit,
  objectClassifyEdit,
  getDataElementClassifyData,
  getStandardThreeClassifyData,
  downloadObjectInfo,
  downloadObjectInfoSql,
  importStandardExcel,
} from '@/api/dataStandardManager/dataSetManagement'
import { getAllClassifyLayui } from '@/api/dataStandardManager/resourceManage'
import {
  getLabelTypeList,
  getLabelSelectByClassId,
} from '@/api/resourceTagManage'
import { formatDate } from '@/utils/index'
import { setTimeout } from 'timers'
var XLSX = require('xlsx')
export default {
  data() {
    return {
      checkedSecondElement: [],
      labelLevelOptions: [],
      organizationClassifyArray: [],
      sourceClassifyArray: [],
      hqfsOptions: [
        {
          label: '侦控',
          value: '01',
        },
        {
          label: '管控',
          value: '02',
        },
        {
          label: '管理',
          value: '03',
        },
        {
          label: '公开',
          value: '04',
        },
      ],
      dataKindForm: {
        hqfs: '01',
        sourceClassIds: [],
        classIds: [],
      },
      newAddDialogVisible: false,
      multipleSelection: [],
      promiseList: [],
      sourceStateNum: [],
      //隐藏的标识
      organizationPrimaryClassifyShow: true,
      sourcePrimaryClassifyShow: true,
      labelPrimaryClassifyShow: true,
      elementPrimaryClassifyShow: true,
      threeLevelShow: true,
      isOrganizationIndex: false,
      isSourceIndex: false,
      isLabelIndex: false,
      isElementIndex: false,
      extendShow: false,
      //标签
      classifyTags: [],
      usingTags: [],
      a: [],
      tempA: [],
      allOrganizationClassify: [],
      organizationClassify: [],
      tempOrganizationClassify: [],
      organizationAllChecked: [false],
      organizationIndeterminate: [false],
      labelIndeterminate: [false],
      labelIndex: 0,
      organizationIndex: 0,
      elementIndex: 0,
      allSourceClassify: [],
      sourceClassify: [],
      allElementClassify: [],
      elementClassify: [],
      tempElementClassify: [],
      allLabelClassify: [],
      labelClassify: [],
      labelAllChecked: [false],
      tempLabelClassify: [],
      tempSourceClassify: [],
      sourceAllChecked: [false],
      sourceIndeterminate: [false],
      sourceIndex: 0,
      dataOrganizationPrimaryClassifyList: [],
      labelsOrganizationPrimaryClassifyList: [],
      dataSourcePrimaryClassifyList: [],
      dataOrganizationSecondaryClassifyList: [],
      dataAllOrganizationSecondaryClassifyList: [],
      dataLabelSecondaryClassifyList: [],
      dataSourceSecondaryClassifyList: [],
      dataAllSourceSecondaryClassifyList: [],
      elementAllChecked: [false],
      elementIndeterminate: [false],
      dataElementPrimaryClassifyList: [],
      dataElementSecondaryClassifyList: [],
      dataAllElementSecondaryClassifyList: [],
      activeDataOrganizationPrimaryClassify: '',
      activeSecondTab: '',
      activeDataLabelPrimaryClassify: '',
      activeDataSourcePrimaryClassify: '',
      activeDataElementPrimaryClassify: '',
      /** 搜索时间类型字段下拉菜单 */
      timeOptions: [
        {
          value: 'updateTimeType',
          label: '最后更新时间',
        },
        {
          value: 'createTimeType',
          label: '创建时间',
        },
      ],
      timeValue: 'updateTimeType',
      searchCode: '',
      sort: '',
      sortOrder: '',
      dataSourceFilter: [],
      creatorFilter: [],
      updaterFilter: [],
      objectStatesFilter: [],
      startTimeText: '',
      endTimeText: '',
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
      timeRangeValue: '',
      columns: [
        {
          show: true,
          prop: 'objectName',
          label: '中文名称',
          minWidth: '150',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableName',
          label: '英文名称',
          sortable: 'custom',
          minWidth: '150',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableId',
          label: '数据集编码',
          sortable: 'custom',
          minWidth: '150',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'dataOrganizationClassify',
          label: '数据组织分类',
          sortable: 'custom',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'dataSourceClassify',
          label: '数据来源分类',
          sortable: 'custom',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'objectStateStr',
          label: '使用状态',
          sortable: 'custom',
          filters: [],
          columnKey: 'objectStateStr',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'createdTables',
          label: '已建物理表',
          sortable: 'custom',
          type: 'click',
          templet: function (d) {
            if (d.createdTables > 0) {
              return true
            } else {
              return false
            }
          },
          minWidth: '120',
        },
        {
          show: true,
          prop: 'dataSourceCh',
          label: '应用系统',
          sortable: 'custom',
          filters: [],
          columnKey: 'dataSourceCh',
          width: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'creator',
          label: '创建人',
          sortable: 'custom',
          filters: [],
          columnKey: 'creator',
          minWidth: '130',
          align: 'left',
        },
        {
          show: true,
          prop: 'createTime',
          label: '创建时间',
          sortable: 'custom',
          minWidth: '130',
          align: 'left',
        },
        {
          show: true,
          prop: 'updater',
          label: '最后修改人',
          sortable: 'custom',
          filters: [],
          columnKey: 'updater',
          minWidth: '160',
          align: 'left',
        },
        {
          show: true,
          prop: 'updateTime',
          label: '最后更新时间',
          sortable: 'custom',
          minWidth: '160',
          align: 'left',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 15,
        sizes: [15, 20, 35],
        total: 0,
      },
      loading: false,
      definitionListData: [],
      createTableOptions: [
        {
          value: '等于',
          label: '等于',
        },
        {
          value: '大于',
          label: '大于',
        },
        {
          value: '小于',
          label: '小于',
        },
      ],
      createTableValue: '等于',
      createTableInput: '',
      userId: '',
      userName: '',
      tableId: '',
      tableName: '',
      exportVisible: false,
      exportRadio: 'Excel',
      importDialogVisible: false,
      importForm: {
        importRadio: 0,
        dataSet: '',
        dataItem: '',
        fileName: '',
        formDataFile: null,
      },
      maxFileLength: 0,
      sheetOptions: [
        // {
        //   label: "第1个sheet页",
        //   value: "0"
        // },
        // {
        //   label: "第2个sheet页",
        //   value: "1"
        // },
        // {
        //   label: "第3个sheet页",
        //   value: "2"
        // },
        // {
        //   label: "第4个sheet页",
        //   value: "3"
        // },
        // {
        //   label: "第5个sheet页",
        //   value: "4"
        // },
        // {
        //   label: "第6个sheet页",
        //   value: "5"
        // },
        // {
        //   label: "第7个sheet页",
        //   value: "6"
        // }
      ],
      sheetNames: [],
      ElIconRefresh,
    }
  },
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    baseTable: baseTable,
    ElIconDArrowLeft,
    ElIconDArrowRight,
    ElIconArrowDown,
    ElIconDocument,
    ElIconClose,
  },
  name: 'dataSetManagement',
  created() {},
  mounted() {
    this.userId = sessionStorage.getItem('userId')
    this.userName = sessionStorage.getItem('userName')
    this.initPage()
    this.getDataKindInfo()
    this.getAnotherOrganizationClassifyData()
    this.getElementClassifyData()
  },
  methods: {
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    handel(item, attr) {
      item[attr] && item[attr].length
        ? item[attr].forEach((row) => this.handel(row, attr))
        : delete item[attr]
    },
    saveObjectClassifyEdit() {
      let tableIdList = []
      this.multipleSelection.forEach((element) => {
        tableIdList.push(element.tableId)
      })
      let params = {}
      params = { ...this.dataKindForm }
      params.classIds = this.transformArrayToStr(this.dataKindForm.classIds)
      params.sourceClassIds = this.transformArrayToStr(
        this.dataKindForm.sourceClassIds
      )
      params.tableIdList = tableIdList
      params.updater = sessionStorage.getItem('userName') || ''
      objectClassifyEdit(params).then((response) => {
        this.$message.success(response.data)
        this.closeDataKindForm()
        this.initPage()
      })
    },
    /** 获取标签类型下拉菜单 */
    getLabelTypeList() {
      getLabelTypeList().then((response) => {
        this.labelLevelOptions = response.data
        this.labelLevelOptions.forEach((element) => {
          this.getLabelSelectByClassId('', element.id)
        })
      })
    },
    getLabelSelectByClassId(classId, labelLevel) {
      let params = {
        classId: classId,
        labelLevel: labelLevel,
      }
      getLabelSelectByClassId(params).then((response) => {
        this.labelLevelOptions.forEach((element) => {
          if (labelLevel == element.id) {
            element.labelOptions = response.data && response.data.list
          }
        })
      })
    },
    getDataKindInfo() {
      this.getAllClassifyLayui('数据组织分类').then((result) => {
        if (result.status == 1) {
          let arr = result.data
          arr.forEach((item) => this.handel(item, 'children'))
          this.organizationClassifyArray = arr
        }
      })

      this.getAllClassifyLayui('数据来源分类').then((result) => {
        if (result.status == 1) {
          let arr = result.data
          arr.forEach((item) => this.handel(item, 'children'))
          this.sourceClassifyArray = arr
          console.log(this.sourceClassifyArray)
        }
      })
      this.getLabelTypeList()
    },
    /** 级联下拉菜单 */
    getAllClassifyLayui(mainClassifyCh) {
      let params = {
        mainClassifyCh: mainClassifyCh,
      }
      return new Promise((resolve, reject) => {
        getAllClassifyLayui(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    closeDataKindForm() {
      this.newAddDialogVisible = false
      this.$refs['dataKindForm'].resetFields()
    },
    openDataKind() {
      if (this.disabledEdit) {
        return
      }
      if (this.multipleSelection.length < 1) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.newAddDialogVisible = true
    },
    changeStatus(type) {
      if (this.disabledAdd) {
        return
      }
      if (this.multipleSelection.length < 1) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }

      let tableIdList = []
      this.multipleSelection.forEach((element) => {
        tableIdList.push(element.tableId)
      })
      let params = {
        tableIdList: tableIdList,
        status: type,
      }
      if (type == 1) {
        this.$confirm('确定启用所选中记录吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.objectStatusEdit(params)
          })
          .catch(() => {
            this.$message.info('已取消启用')
          })
      } else {
        this.$confirm('确定停用所选中记录吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.objectStatusEdit(params)
          })
          .catch(() => {
            this.$message.info('已取消停用')
          })
      }
    },
    objectStatusEdit(params) {
      objectStatusEdit(params).then((response) => {
        this.sendMessage(response.data, 'success')
        this.getResourceStatus()
      })
    },
    handleCheckAllChange(val) {
      if (val) {
        this.multipleSelection = this.definitionListData
      } else {
        this.multipleSelection = []
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    //重置
    resetDefinition() {
      // this.classifyTags.forEach(function (item, index, arr) {
      //     arr[index] = null;
      // })
      // for (let i = 0; i < this.dataOrganizationPrimaryClassifyList.length; i++) {
      //     this.organizationAllChange(false, i, this.dataOrganizationPrimaryClassifyList[i].label);
      // }
      // this.classifyTags.forEach(function (item, index, arr) {
      //     arr[index] = null;
      // })
      console.log(
        'dataOrganizationPrimaryClassifyList',
        this.dataOrganizationPrimaryClassifyList
      )
      for (
        let i = 0;
        i < this.dataOrganizationPrimaryClassifyList.length;
        i++
      ) {
        this.organizationAllChange(
          false,
          i,
          this.dataOrganizationPrimaryClassifyList[i].label,
          this.dataOrganizationPrimaryClassifyList[i]
        )
      }
      this.organizationAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.organizationIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })

      for (
        let i = 0;
        i < this.labelsOrganizationPrimaryClassifyList.length;
        i++
      ) {
        this.labelAllChange(
          false,
          i,
          this.labelsOrganizationPrimaryClassifyList[i].label
        )
      }
      this.labelIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.labelAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })

      for (let i = 0; i < this.dataElementPrimaryClassifyList.length; i++) {
        this.elementAllChange(
          false,
          i,
          this.dataElementPrimaryClassifyList[i].label,
          this.dataElementPrimaryClassifyList[i].value
        )
      }
      this.elementAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.elementIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })

      for (let i = 0; i < this.dataSourcePrimaryClassifyList.length; i++) {
        this.sourceAllChange(
          false,
          i,
          this.dataSourcePrimaryClassifyList[i].label
        )
      }
      this.sourceAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.sourceIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.usingTags.splice(0, this.usingTags.length)
      this.a = []
      this.tempA = []
      this.startTimeText = ''
      this.endTimeText = ''
      this.timeValue = 'updateTimeType'
      this.timeRangeValue = ''
      this.searchCode = ''
      this.sort = ''
      this.sortOrder = ''
      this.dataSourceFilter = []
      this.creatorFilter = []
      this.updaterFilter = []
      this.objectStatesFilter = []
      this.activeDataOrganizationPrimaryClassify = ''
      this.activeDataLabelPrimaryClassify = ''
      this.activeDataSourcePrimaryClassify = ''
      this.activeDataElementPrimaryClassify = ''
      this.createTableInput = ''
      this.createTableValue = '等于'
      this.$refs.myTable.clearAllCondition()
      this.$refs.simpleSearch.clearInputVal()
      // this.queryDataContent();
      this.getResourceStatus()
    },
    updateDefinition() {
      let params = {
        tableId: this.tableId,
        userName: this.userName,
        userId: this.userId,
        tableName: this.tableName,
      }
      refreshCreateTable(params).then((response) => {
        this.sendMessage(response.data, 'success')
      })
    },
    timeTypeChange() {
      console.log(this.createTableValue)
    },
    goToStandard(row) {
      if (this.disabledEdit) {
        return
      }
      this.$router.push({
        name: 'resourceManage',
        query: {
          executeMethod: 'query',
          tableId: row.tableId,
        },
      })
    },
    goToQuality(query) {
      this.$router.push({
        name: 'knowledgeBaseConfig',
        query: query,
      })
    },
    goToProcess(row) {
      let objChiName = row.objectName
      let objName = row.tableId
      let hostVisit = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB
      let link =
        '/standardize/index?resourceId=' +
        row.objectId +
        '&goToType=governance' +
        '&fromObjChiName=' +
        objChiName +
        '&fromObjName=' +
        objName
      window.open(
        hostVisit +
          '?src=' +
          encodeURIComponent(
            window.protocol + window.ipConfig.governaceIp + link
          )
      )
    },
    goToDataBloodLine(row) {
      let tempObj = {}
      tempObj.type = 'query'
      tempObj.tablename = row.tableName
      tempObj.bloodtype = 'dataprocess'
      sessionStorage.setItem('queryBloodParameter', JSON.stringify(tempObj))
      this.$router.push({
        name: 'dataBloodline',
        query: {
          tab: 'appTab',
          tableNameEn: row.tableName,
        },
      })
    },
    checkDataCommonConfigByTableId(row) {
      var params = {
        tableId: row.tableId,
      }
      return new Promise((resolve, reject) => {
        checkDataCommonConfigByTableId(params)
          .then((response) => {
            let result = response.data
            if (result) {
              let query = {
                tableId: row.tableId,
                operateType: 'view',
              }
              this.goToQuality(query)
            } else {
              this.$confirm('此数据定义无质量配置，是否新建?', '提示', {
                confirmButtonText: '新建',
                cancelButtonText: '取消',
                type: 'warning',
              })
                .then(() => {
                  let uuid = this.uuid()
                  let query = {
                    id: uuid,
                    tableId: row.tableId,
                    operateType: 'new',
                  }
                  this.goToQuality(query)
                })
                .catch(() => {
                  this.$message({
                    type: 'info',
                    message: '取消新建',
                  })
                })
            }
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    uuid() {
      var s = []
      var hexDigits = '0123456789abcdef'
      for (var i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
      }
      s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = ''
      var uuid = s.join('')
      return uuid
    },
    timeRangeValueChange() {
      if (
        this.timeRangeValue !== null &&
        this.timeRangeValue !== '' &&
        this.timeRangeValue.length > 0
      ) {
        this.startTimeText = parseTime(this.timeRangeValue[0], '{y}-{m}-{d}')
        this.endTimeText = parseTime(this.timeRangeValue[1], '{y}-{m}-{d}')
      } else {
        this.startTimeText = ''
        this.endTimeText = ''
      }
    },
    dataNameSuggestions(queryString, cb) {
      let params = {
        searchValue: queryString,
      }
      queryConditionSuggestion(params)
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
    searchHandle(value) {
      this.searchCode = value
      this.queryDataContent()
    },
    addDefinition() {
      if (this.disabledAdd) {
        return
      }
      this.$router.push({
        name: 'resourceManage',
        query: {
          executeMethod: 'edit',
        },
      })
    },
    exportDefinitionList() {
      let exportList = []
      exportList = this.definitionListData
      return new Promise((resolve, reject) => {
        downloadSummaryTableExcel(exportList)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName

            fileName = '数据定义管理信息.xlsx'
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
    },
    openImportDialog() {},
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 应用系统
      if (row === 'dataSourceCh') {
        this.dataSourceFilter = filters.dataSourceCh
      } else if (row === 'objectStateStr') {
        // 数据状态
        this.objectStatesFilter = filters.objectStateStr
      } else if (row === 'creator') {
        // 创建人
        this.creatorFilter = filters.creator
      } else if (row === 'updater') {
        // 最后修改人
        this.updaterFilter = filters.updater
      }
      this.queryDataContent()
    },

    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.queryDataContent()
    },

    //点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      console.log('点击的页数:' + val)
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      console.log('...handleSizeChange...size:' + size)
    },
    textClickHandle(column, row, prop) {
      this.$router.push({
        name: 'formOrganizationIndex',
        query: {
          tableNameEn: row.tableName,
        },
      })
    },
    initPage() {
      this.initData()
    },
    initData() {
      this.promiseList.push(this.getAllOrganizationClassify())
      Promise.all(this.promiseList)
      this.getAllSourceClassify()
      this.getResourceStatus()
    },
    queryDataContent() {
      let usingTags = []
      for (let i = 0; i < this.usingTags.length; i++) {
        let obj = {}
        obj.type = this.usingTags[i].type
        obj.label = this.usingTags[i].label.split('(')[0]
        usingTags.push(obj)
      }
      let params = {
        tableId: '',
        searchCode: this.searchCode, // 搜索栏里的输入
        timeTypeSummary: this.timeValue, // 更新时间类型
        sort: this.sort, // 排序字段
        sortOrder: this.sortOrder, // 排序标识
        creatorFilter: this.creatorFilter, // 创建人
        updaterFilter: this.updaterFilter, // 最后修改人
        objectStatesFilter: this.objectStatesFilter, // 数据状态
        dataSourceFilter: this.dataSourceFilter, // 应用系统
        startTimeText: this.startTimeText, // 起始时间
        endTimeText: this.endTimeText, // 结束时间
        classifyTags: this.classifyTags,
        usingTags: usingTags,
        createTableCondition: this.createTableValue,
        createTableTotal: this.createTableInput,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getStandardPrimarySummaryTable(params)
          .then((response) => {
            resolve(response)
            this.definitionListData = response.data.summaryObjectTable
            if (
              this.definitionListData == null ||
              this.definitionListData == ''
            ) {
              this.definitionListData = []
            }
            this.pager.total = response.data.tableCount
            this.columns.forEach((element) => {
              if (element.columnKey) {
                if (element.columnKey == 'dataSourceCh') {
                  element.filters = response.data.dataSourceFilter
                } else if (element.columnKey == 'objectStateStr') {
                  element.filters = response.data.objectStatesFilter
                } else if (element.columnKey == 'objectStateStr') {
                  element.filters = response.data.updaterFilter
                } else if (element.columnKey == 'creator') {
                  element.filters = response.data.creatorFilter
                } else if (element.columnKey == 'updater') {
                  element.filters = response.data.updaterFilter
                }
              }
            })

            this.loading = false
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    extendClickShow(arrow) {
      if (this.extendShow) {
        this.extendShow = false
        this.activeDataOrganizationPrimaryClassify = ''
        if (this.organizationPrimaryClassifyShow) {
          this.organizationPrimaryClassifyShow = false
        }
        this.activeDataSourcePrimaryClassify = ''
        if (this.sourcePrimaryClassifyShow) {
          this.sourcePrimaryClassifyShow = false
        }
        this.closeClassify(this.dataOrganizationPrimaryClassifyList)
        this.closeClassify(this.dataSourcePrimaryClassifyList)
        this.closeClassify(this.labelsOrganizationPrimaryClassifyList)
        this.closeClassify(this.dataElementPrimaryClassifyList)
      } else {
        this.extendShow = true
      }
    },
    closeClassify(list) {
      list.forEach((v) => {
        v.classShow = true
      })
    },

    myIndexOf(arr, el) {
      let result = false
      if (arr instanceof Array && el instanceof Object) {
        for (let i in arr) {
          if (this.checkLen(arr[i], el)) {
            result = this.recursiveFunc(arr[i], el)
          }
          if (result) {
            return i
          }
        }
        return -1
      }
      return -1
    },
    handleClose(tag) {
      if (
        tag.type === 'organizationClassify' ||
        tag.type === 'sourceClassify' ||
        tag.type === 'labelClassify'
      ) {
        this.classifyTags.splice(this.myIndexOf(this.classifyTags, tag), 1)
      } else if (tag.type === 'using') {
        this.usingTags.splice(this.myIndexOf(this.usingTags, tag), 1)
      }
    },
    tabOrganizationShow(tab, index, list) {
      if (!this.sourcePrimaryClassifyShow) {
        this.activeDataSourcePrimaryClassify = ''
      }
      if (!this.organizationPrimaryClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false
        this.organizationPrimaryClassifyShow = true
        this.isOrganizationIndex = true
      } else {
        if (this.isOrganizationIndex) {
          list[index].classShow = true
          this.organizationPrimaryClassifyShow = false
        } else {
          list.forEach((v) => {
            v.classShow = true
          })
          list[index].classShow = false
          this.organizationPrimaryClassifyShow = true
          this.isOrganizationIndex = true
        }
      }
    },
    tabSourceShow(tab, index, list) {
      if (!this.organizationPrimaryClassifyShow) {
        this.activeDataOrganizationPrimaryClassify = ''
      }
      if (!this.sourcePrimaryClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false

        this.sourcePrimaryClassifyShow = true
        this.isSourceIndex = true
      } else {
        if (this.isSourceIndex) {
          list[index].classShow = true
          this.sourcePrimaryClassifyShow = false
        } else {
          list.forEach((v) => {
            v.classShow = true
          })
          list[index].classShow = false
          this.sourcePrimaryClassifyShow = true
          this.isSourceIndex = true
        }
      }
    },
    tabLabelShow(tab, index, list) {
      if (!this.organizationPrimaryClassifyShow) {
        this.activeDataOrganizationPrimaryClassify = ''
      }
      if (!this.sourcePrimaryClassifyShow) {
        this.activeDataSourcePrimaryClassify = ''
      }
      if (!this.labelPrimaryClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false

        this.labelPrimaryClassifyShow = true
        this.isLabelIndex = true
      } else {
        if (this.isLabelIndex) {
          list[index].classShow = true
          this.labelPrimaryClassifyShow = false
        } else {
          list.forEach((v) => {
            v.classShow = true
          })
          list[index].classShow = false
          this.labelPrimaryClassifyShow = true
          this.isLabelIndex = true
        }
      }
    },
    tabElementShow(tab, index, list) {
      if (!this.elementPrimaryClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false

        this.elementPrimaryClassifyShow = true
        this.isElementIndex = true
      } else {
        if (this.isElementIndex) {
          list[index].classShow = true
          this.elementPrimaryClassifyShow = false
        } else {
          list.forEach((v) => {
            v.classShow = true
          })
          list[index].classShow = false
          this.elementPrimaryClassifyShow = true
          this.isElementIndex = true
        }
      }
    },
    organizationAllChange(val, index, primaryClassifyCh, firstItem) {
      console.log('organizationAllChange', val)
      console.log('二级', this.dataOrganizationSecondaryClassifyList)
      console.log(
        'dataAllOrganizationSecondaryClassifyList[index]',
        this.dataAllOrganizationSecondaryClassifyList[index]
      )
      // 原始库、主题库
      if (
        firstItem.value == 'JZCODEGASJZZFL01' ||
        firstItem.value == 'JZCODEGASJZZFL03' ||
        firstItem.value == 'JZCODEJZSJZZFL01' ||
        firstItem.value == 'JZCODEJZSJZZFL03'
      ) {
        this.dataAllOrganizationSecondaryClassifyList[index].forEach(
          (secondItem) => {
            this.$set(secondItem, 'selected', val)
            this.twoOrganizationAllChange(val, secondItem, firstItem, index)
          }
        )
        return
      }
      if (this.allOrganizationClassify[index].length === 0) {
        let obj = new Object()
        obj.mainClassify = 'dataOrganizationClassify'
        obj.primaryClassifyCh = primaryClassifyCh.split('(')[0]
        obj.type = 'organizationClassify'

        if (val) {
          this.organizationAllChecked[index] = true
          this.classifyTags.push(obj)
        } else {
          this.handleClose(obj)
        }
        return
      }
      this.organizationClassify[index] = val
        ? this.allOrganizationClassify[index]
        : []
      this.organizationIndeterminate[index] = false
      this.addTag(
        this.organizationClassify[index],
        'organizationClassify',
        'dataOrganizationClassify',
        primaryClassifyCh,
        index
      )
    },
    sourceAllChange(val, index, primaryClassifyCh) {
      if (this.allSourceClassify[index].length === 0) {
        let obj = new Object()
        obj.mainClassify = 'dataSourceClassify'
        obj.primaryClassifyCh = primaryClassifyCh.split('(')[0]
        obj.type = 'sourceClassify'
        if (val) {
          this.sourceAllChecked[index] = true
          this.classifyTags.push(obj)
        } else {
          this.handleClose(obj)
        }
        return
      }
      this.sourceClassify[index] = val ? this.allSourceClassify[index] : []
      this.sourceIndeterminate[index] = false
      this.addTag(
        this.sourceClassify[index],
        'sourceClassify',
        'dataSourceClassify',
        primaryClassifyCh,
        index
      )
    },
    labelAllChange(val, index, primaryClassifyCh) {
      if (this.allLabelClassify[index].length === 0) {
        let obj = new Object()
        obj.mainClassify = 'dataLabelClassify'
        obj.primaryClassifyCh = primaryClassifyCh.split('(')[0]
        obj.type = 'labelClassify'
        if (val) {
          this.labelAllChecked[index] = true
          this.classifyTags.push(obj)
        } else {
          this.handleClose(obj)
        }
        return
      }
      this.labelClassify[index] = val ? this.allLabelClassify[index] : []
      this.labelIndeterminate[index] = false
      let labelChildren =
        this.labelsOrganizationPrimaryClassifyList[index].children
      this.addTag(
        this.labelClassify[index],
        'labelClassify',
        'dataLabelClassIfy',
        primaryClassifyCh,
        index,
        labelChildren
      )
    },
    elementAllChange(val, index, primaryClassifyCh, primaryClassifyValue) {
      if (this.allElementClassify[index].length === 0) {
        let obj = new Object()
        obj.mainClassify = 'dataelementClassify'
        obj.primaryClassifyCh = primaryClassifyCh.split('(')[0]
        obj.type = 'elementClssify'
        if (val) {
          this.elementAllChecked[index] = true
          this.classifyTags.push(obj)
        } else {
          this.handleClose(obj)
        }
        return
      }
      console.log('11' + val)
      this.elementClassify[index] = val ? this.allElementClassify[index] : []
      this.elementIndeterminate[index] = false
      this.addTag(
        this.elementClassify[index],
        'elementClassify',
        'dataElementClassify',
        primaryClassifyCh,
        index
      )
    },
    addTag(val, type, mainClassify, primaryClassifyCh, index, labelChildren) {
      console.log(val)
      let tag = []
      let checkedCount = val.length
      if (type === 'organizationClassify') {
        tag = val
          .concat(this.tempOrganizationClassify[index])
          .filter(function (v, i, arr) {
            return arr.indexOf(v) === arr.lastIndexOf(v)
          })
        this.tempOrganizationClassify[index] = val
        this.organizationAllChecked[index] =
          checkedCount === this.allOrganizationClassify[index].length
        this.organizationIndeterminate[index] =
          checkedCount > 0 &&
          checkedCount < this.allOrganizationClassify[index].length
      }
      if (type === 'sourceClassify') {
        tag = val
          .concat(this.tempSourceClassify[index])
          .filter(function (v, i, arr) {
            return arr.indexOf(v) === arr.lastIndexOf(v)
          })
        this.tempSourceClassify[index] = val
        this.sourceAllChecked[index] =
          checkedCount === this.allSourceClassify[index].length
        this.sourceIndeterminate[index] =
          checkedCount > 0 &&
          checkedCount < this.allSourceClassify[index].length
      }
      if (type === 'labelClassify') {
        tag = val
          .concat(this.tempLabelClassify[index])
          .filter(function (v, i, arr) {
            return arr.indexOf(v) === arr.lastIndexOf(v)
          })
        this.tempLabelClassify[index] = val
        this.labelAllChecked[index] =
          checkedCount === this.allLabelClassify[index].length
        this.labelIndeterminate[index] =
          checkedCount > 0 && checkedCount < this.allLabelClassify[index].length
      }
      if (type === 'elementClassify') {
        this.checkedSecondElement[index] = val
        tag = val
          .concat(this.tempElementClassify[index])
          .filter(function (v, i, arr) {
            return arr.indexOf(v) === arr.lastIndexOf(v)
          })
        this.tempElementClassify[index] = val
        this.elementAllChecked[index] =
          checkedCount === this.allElementClassify[index].length
        this.elementIndeterminate[index] =
          checkedCount > 0 &&
          checkedCount < this.allElementClassify[index].length
      }
      if (type === 'using') {
        tag = val.concat(this.tempA).filter(function (v, i, arr) {
          return arr.indexOf(v) === arr.lastIndexOf(v)
        })
        this.tempA = val
      }

      for (let i = 0; i < tag.length; i++) {
        let obj = {}
        let flag = false
        obj.type = type
        obj.label = tag[i]
        if (
          type === 'organizationClassify' ||
          type === 'sourceClassify' ||
          type === 'labelClassify' ||
          type === 'elementClassify'
        ) {
          obj.mainClassify = mainClassify
          obj.primaryClassifyCh = primaryClassifyCh.split('(')[0]
          // obj.secondaryClassifyCh = tag[i].split('(')[0];
          if (tag[i].split(')(').length > 1) {
            obj.secondaryClassifyCh = tag[i].split(')(')[0] + ')'
          } else {
            obj.secondaryClassifyCh = tag[i].split('(')[0]
          }
          if (type === 'labelClassify' && !this.checkIsNull(labelChildren)) {
            let labelObject = labelChildren.filter((item) => {
              if (item.label.includes(tag[i])) return item
            })
            let labelCode = labelObject[0].value
            obj.secondaryClassifyCh = labelCode
          }
          if (this.classifyTags.length === 0) {
            flag = true
          }
          for (let j = 0; j < this.classifyTags.length; j++) {
            let current = this.classifyTags[j]
            flag = false
            for (let key in current) {
              if (obj[key] !== current[key]) {
                flag = true
                break
              }
            }
            if (!flag) {
              break
            }
          }
          if (flag) {
            this.classifyTags.push(obj)
          } else {
            this.handleClose(obj)
          }
        } else if (type === 'using') {
          console.log(this.usingTags)
          if (this.usingTags.length === 0) {
            flag = true
          }
          for (let j = 0; j < this.usingTags.length; j++) {
            let current = this.usingTags[j]
            flag = false
            for (let key in current) {
              if (obj[key] !== current[key]) {
                flag = true
                break
              }
            }
            if (!flag) {
              break
            }
          }
          if (flag) {
            this.usingTags.push(obj)
          } else {
            this.handleClose(obj)
          }
        }
      }
    },
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == null ||
        value == 'NaN' ||
        value == '' ||
        value == []
      ) {
        return true
      }
      return false
    },
    // 二级选择
    twoOrganizationAllChange(val, secondItem, firstItem, index) {
      let checkCount = this.dataAllOrganizationSecondaryClassifyList[
        index
      ].filter((item) => item.selected)
      this.organizationIndeterminate[index] =
        checkCount.length > 0 &&
        checkCount.length <
          this.dataAllOrganizationSecondaryClassifyList[index].length
      this.organizationAllChecked[index] =
        checkCount.length ==
        this.dataAllOrganizationSecondaryClassifyList[index].length
      console.log(
        '二级平级数据==',
        this.dataAllOrganizationSecondaryClassifyList[index]
      )
      console.log('twoOrganizationAllChange===val', val, secondItem, firstItem)
      console.log('classifyTags', this.classifyTags)
      if (val) {
        if (
          secondItem.children === undefined ||
          secondItem.children.length === 0
        ) {
          let tag = this.classifyTags.some((tagItem) => {
            return (
              tagItem.label == secondItem.label &&
              tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
            )
          })
          if (!tag) {
            this.classifyTags.push({
              label: secondItem.label,
              mainClassify: 'dataOrganizationClassify',
              type: 'organizationClassify',
              primaryClassifyCh: firstItem.label.split('(')[0],
              secondaryClassifyCh: secondItem.label.split('(')[0],
            })
          }
        } else {
          secondItem.children.forEach((childrenItem) => {
            let tag = this.classifyTags.some((tagItem) => {
              return (
                tagItem.label == childrenItem.label &&
                tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
              )
            })
            if (!tag) {
              this.classifyTags.push({
                label: childrenItem.label,
                mainClassify: 'dataOrganizationClassify',
                type: 'organizationClassify',
                primaryClassifyCh: firstItem.label.split('(')[0],
                secondaryClassifyCh: secondItem.label.split('(')[0],
                threeClassifyCh: childrenItem.label.split('(')[0],
              })
              secondItem.checkList.push(childrenItem)
            }
          })
        }
        this.$set(secondItem, 'indeterminate', false)
        this.$set(secondItem, 'selected', true)
      } else {
        this.classifyTags = this.classifyTags.filter((tagItem) => {
          console.log('secondItem.children', secondItem.children)
          // 针对主题库 二级三级都有的情况
          if (
            secondItem.children === undefined ||
            secondItem.children.length === 0
          ) {
            return !(
              secondItem.label == tagItem.label &&
              tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
            )
          }
          return (
            secondItem.children &&
            !secondItem.children.some((childrenItem) => {
              return (
                childrenItem.label == tagItem.label &&
                tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
              )
            })
          )
        })
        secondItem.indeterminate = false
        secondItem.selected = false
        secondItem.checkList = []
      }
      console.log('classifyTags===', this.classifyTags)
    },

    // 三级多选
    addTagThree(val, secondItem, firstItem) {
      console.log('addTagThree===val', val, secondItem, firstItem)
      val.forEach((item) => {
        let tag = this.classifyTags.some((tagItem) => {
          return (
            tagItem.label == item.label &&
            tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
          )
        })
        if (!tag) {
          this.classifyTags.push({
            label: item.label,
            mainClassify: 'dataOrganizationClassify',
            type: 'organizationClassify',
            primaryClassifyCh: firstItem.label.split('(')[0],
            secondaryClassifyCh: secondItem.label.split('(')[0],
            threeClassifyCh: item.label.split('(')[0],
          })
        }
      })
      // 取消选择效果
      let labelArrChildren = []
      let labelArrCheckList = []
      let labelArrDiff = []
      secondItem.children.forEach((item) => {
        labelArrChildren.push(item.label)
      })
      secondItem.checkList.forEach((item) => {
        labelArrCheckList.push(item.label)
      })
      labelArrChildren.findIndex((i) => {
        if (!labelArrCheckList.includes(i)) {
          labelArrDiff.push(i)
        }
      })
      if (labelArrDiff.length > 0) {
        labelArrDiff.forEach((item) => {
          if (this.classifyTags.length > 0) {
            for (let i = 0; i < this.classifyTags.length; i++) {
              if (item === this.classifyTags[i].label) {
                this.classifyTags.splice(i, 1)
                break
              }
            }
          }
        })
      }
      secondItem.indeterminate =
        val.length > 0 && val.length < secondItem.children.length
      secondItem.selected = val.length == secondItem.children.length
    },
    getResourceStatus() {
      return new Promise((resolve, reject) => {
        getResourceStatus()
          .then((response) => {
            resolve(response)
            const result = response.data
            this.sourceStateNum = []
            this.a = []
            for (let i = 0; i < result.length; i++) {
              this.sourceStateNum[result[i].value] = result[i].label
              if (
                result[i].label.indexOf('已发布') !== -1 ||
                result[i].label.indexOf('未发布') !== -1
              ) {
                this.a.push(result[i].label)
              }
              this.$forceUpdate()
            }
            this.addTag(this.a, 'using', '', '', '')
            this.queryDataContent()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    organizationArrowResume() {
      this.isOrganizationIndex = false
    },

    sourceArrowResume() {
      this.isSourceIndex = false
    },
    labelArrowResume() {
      this.isLabelIndex = false
    },
    elementArrowResume() {
      this.isElementIndex = false
    },
    tabOrganizationClick(tab) {
      this.organizationIndex = tab.index
      if (!this.isOrganizationIndex) {
        this.tabOrganizationShow(
          null,
          tab.index,
          this.dataOrganizationPrimaryClassifyList
        )
      }
      this.dataOrganizationSecondaryClassifyList =
        this.dataAllOrganizationSecondaryClassifyList[tab.index]
    },
    tabOraganizationSecondClick() {},
    tabSecondOrganizationShow(event, item, list) {
      if (item.value != this.activeSecondTab) {
        console.log('!')
        this.activeSecondTab = item.value
        this.threeLevelShow = true
      } else {
        this.threeLevelShow = !this.threeLevelShow
      }
    },
    //获取原始库的三级分类信息(目前只有原始库有三级信息)
    getStandardThreeClassifyData(primaryClassifyCode, value, arr) {
      if (primaryClassifyCode && value) {
        return new Promise((resolve, reject) => {
          getStandardThreeClassifyData(primaryClassifyCode, value)
            .then((response) => {
              resolve(response)
              response.data.forEach((v, i) => {
                v.classShow = true
                v.indeterminate = false
              })
              this.dataOrganizationThreeClassifyList = response.data
              this.$set(arr, 'children', response.data || [])
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    getSecondaryList(type, value, i, list, classify, allSecList) {
      if (
        type === 'dataOrganizationClassify' ||
        type === 'dataSourceClassify'
      ) {
        return new Promise((resolve, reject) => {
          getStandardSecondaryClassifyData(type, value)
            .then((response) => {
              resolve(response)
              if (i === 0) {
                list = response.data
              }
              allSecList[i] = response.data
              response.data.forEach((v) => {
                classify[i].push(v.label)
                //this.$set(classify,i,v.label );
                if (
                  value == 'JZCODEGASJZZFL01' ||
                  value == 'JZCODEGASJZZFL03' ||
                  value == 'JZCODEJZSJZZFL01' ||
                  value == 'JZCODEJZSJZZFL03'
                ) {
                  this.$set(v, 'indeterminate', false)
                  this.$set(v, 'selected', false)
                  this.$set(v, 'checkList', []) // 所选的三级数据
                }
              })
              allSecList[i] = response.data

              // 原始库（JZCODEGASJZZFL01）有三级
              if (
                type === 'dataOrganizationClassify' &&
                (value == 'JZCODEGASJZZFL01' ||
                  value == 'JZCODEGASJZZFL03' ||
                  value == 'JZCODEJZSJZZFL01' ||
                  value == 'JZCODEJZSJZZFL03')
              ) {
                for (let j = 0; j < allSecList[i].length; j++) {
                  this.getStandardThreeClassifyData(
                    value,
                    allSecList[i][j].value,
                    allSecList[i][j]
                  )
                }
              }
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    getAllOrganizationClassify() {
      return new Promise((resolve, reject) => {
        getStandardPrimaryClassifyData('dataOrganizationClassify')
          .then((response) => {
            resolve(response)
            this.dataOrganizationPrimaryClassifyList = response.data

            this.dataOrganizationPrimaryClassifyList.forEach((v, i) => {
              v.classShow = true
              v.indeterminate = false
              this.organizationClassify[i] = []
              this.allOrganizationClassify[i] = []
              this.tempOrganizationClassify[i] = []
            })

            console.log(
              '一级dataOrganizationPrimaryClassifyList',
              this.dataOrganizationPrimaryClassifyList
            )
            for (
              let i = 0;
              i < this.dataOrganizationPrimaryClassifyList.length;
              i++
            ) {
              this.getSecondaryList(
                'dataOrganizationClassify',
                this.dataOrganizationPrimaryClassifyList[i].value,
                i,
                this.dataOrganizationSecondaryClassifyList,
                this.allOrganizationClassify,
                this.dataAllOrganizationSecondaryClassifyList
              )
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getAnotherOrganizationClassifyData() {
      getAnotherOrganizationClassifyData().then((response) => {
        this.labelsOrganizationPrimaryClassifyList = response.data
        this.labelsOrganizationPrimaryClassifyList.forEach((v, i) => {
          v.classShow = true
          v.indeterminate = false
          this.labelClassify[i] = []
          this.allLabelClassify[i] = []
          if (v.children && v.children.length > 0) {
            v.children.forEach((x) => {
              this.allLabelClassify[i].push(x.label)
            })
          }
          this.tempLabelClassify[i] = []
        })
      })
    },
    getElementClassifyData() {
      getDataElementClassifyData().then((response) => {
        this.dataElementPrimaryClassifyList = response.data
        this.dataElementPrimaryClassifyList.forEach((v, i) => {
          v.classShow = true
          v.indeterminate = false
          this.elementClassify[i] = []
          this.allElementClassify[i] = []
          if (v.children && v.children.length > 0) {
            v.children.forEach((x) => {
              this.allElementClassify[i].push(x.value)
            })
          }
          this.tempElementClassify[i] = []
        })
      })
    },
    tabLabelClick(tab, event) {
      this.labelIndex = tab.index
      if (!this.isLabelIndex) {
        this.tabLabelShow(
          null,
          tab.index,
          this.labelsOrganizationPrimaryClassifyList
        )
      }
    },
    tabElementClick(tab, event) {
      this.elementIndex = tab.index
      if (!this.isElementIndex) {
        this.tabElementShow(
          null,
          tab.index,
          this.dataElementPrimaryClassifyList
        )
      }
    },
    tabSourceClick(tab, event) {
      this.sourceIndex = tab.index
      if (!this.isSourceIndex) {
        this.tabSourceShow(null, tab.index, this.dataSourcePrimaryClassifyList)
      }
      this.dataSourceSecondaryClassifyList =
        this.dataAllSourceSecondaryClassifyList[tab.index]
    },
    getAllSourceClassify() {
      return new Promise((resolve, reject) => {
        getStandardPrimaryClassifyData('dataSourceClassify')
          .then((response) => {
            resolve(response)
            this.dataSourcePrimaryClassifyList = response.data
            this.dataSourcePrimaryClassifyList.forEach((v, i) => {
              v.classShow = true
              v.indeterminate = false
              this.sourceClassify[i] = []
              this.allSourceClassify[i] = []
              this.tempSourceClassify[i] = []
            })

            for (
              let i = 0;
              i < this.dataSourcePrimaryClassifyList.length;
              i++
            ) {
              this.getSecondaryList(
                'dataSourceClassify',
                this.dataSourcePrimaryClassifyList[i].value,
                i,
                this.dataSourceSecondaryClassifyList,
                this.allSourceClassify,
                this.dataAllSourceSecondaryClassifyList
              )
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },

    // 标准数据导出
    handelExport() {
      if (this.disabledQuery) {
        return
      }
      if (this.multipleSelection.length == 0) {
        this.$message.warning('请选择要导出的数据!')
        return
      }
      this.exportVisible = true
    },
    exportConfirm() {
      let tableIdList = this.multipleSelection.map((item) => item.tableId)
      let APIUrl = downloadObjectInfo,
        fileName = '数据标准导出.xls'
      if (this.exportRadio == 'SQL') {
        APIUrl = downloadObjectInfoSql
        fileName = '数据标准导出.sql'
      }
      // 批量导出时zip格式
      if (tableIdList.length > 1) {
        fileName = `数据标准导出${formatDate(new Date(), 'yyyyMMdd')}.zip`
      }
      return new Promise((resolve, reject) => {
        APIUrl(tableIdList)
          .then((response) => {
            resolve(response)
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
          .catch((error) => {
            reject(error)
          })
      })
    },
    cancelExportDialog() {
      this.exportVisible = false
      this.exportRadio = 'Excel'
    },

    // 导入
    handleImport() {
      this.$refs.importForm.validate((valid) => {
        if (valid) {
          let formData = new FormData()
          this.importForm.formDataFile.forEach((item) => {
            formData.append('file', item.raw)
          })
          formData.append('objectSheetPage', this.importForm.dataSet)
          formData.append('objectFieldSheetPage', this.importForm.dataItem)
          importStandardExcel(formData).then((response) => {
            this.$message.success(response.message)
            this.cancelImportDialog()
            // 重新获取列表
            this.queryDataContent()
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 导入模式change (文件、文件夹)
    radioChange(val) {
      this.importForm.fileName = ''
      this.importForm.formDataFile = null
      this.sheetOptions = []
      this.importForm.dataSet = ''
      this.importForm.dataItem = ''
      this.$nextTick(() => {
        this.$refs.upload.clearFiles()
        this.$refs.importForm.clearValidate()
      })
      if (val == 1) {
        document.getElementsByClassName(
          'el-upload__input'
        )[0].webkitdirectory = true
      } else {
        document.getElementsByClassName(
          'el-upload__input'
        )[0].webkitdirectory = false
      }
    },
    // 上传文件类型限制
    beforeUpload(file) {
      let isExcel =
        file.name.toLocaleLowerCase().endsWith('.xlsx') ||
        file.name.toLocaleLowerCase().endsWith('.xls')
      if (!isExcel) {
        return false
      }
      return true
    },
    httpUpload(file) {
      // console.log('httpUpload====',file)
      if (this.importForm.importRadio == 0) {
        this.importForm.fileName = file.file.name
      } else {
        this.importForm.fileName = file.file.webkitRelativePath.substring(
          0,
          file.file.webkitRelativePath.indexOf('/')
        )
      }
    },
    // 上传文件change
    filesChange(file, fileList) {
      // console.log('filesChange==file', file)
      // console.log('filesChange==fileList', fileList)
      if (fileList.length == 0) {
        this.importForm.fileName = ''
        this.sheetOptions = []
        this.importForm.dataSet = ''
        this.importForm.dataItem = ''
      }
      let length = fileList.length
      this.maxFileLength = Math.max(length, this.maxFileLength)
      setTimeout(() => {
        // 单文件上传方法：当上传到当前文件夹里的最后一个文件时，清空已上传的文件列表
        if (this.maxFileLength === length) {
          this.importForm.formDataFile = fileList
          this.maxFileLength = 0
          this.$nextTick(() => {
            this.$refs.upload.clearFiles()
          })
        }
        // console.log('this.importForm.formDataFile', this.importForm.formDataFile)
      }, 0)

      this.importForm.formDataFile = fileList
      // 获取sheet列表名称
      this.readSheet(file)
    },
    readSheet(file) {
      this.myReadFile(file.raw).then((res) => {
        console.log(this.sheetOptions)
      })
    },
    myReadFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (ev) => {
          let data = new Uint8Array(ev.target.result)
          let workbook = XLSX.read(data, {
            type: 'array',
          })
          let worksheet = workbook.SheetNames[workbook.SheetNames[0]]
          let json = XLSX.utils.sheet_to_json(worksheet)
          resolve(json)
          let sheetLength = workbook.SheetNames.length
          this.sheetOptions = []
          if (sheetLength > 0) {
            for (let i = 0; i < sheetLength; i++) {
              let opt = {}
              opt.label = workbook.SheetNames[i]
              opt.value = i.toString()
              this.sheetOptions.push(opt)
            }
          }
        }
        reader.readAsArrayBuffer(file)
      })
    },
    fileRemove(file, fileList) {
      console.log('删除的--file', file)
      console.log('删除后剩下的--fileList', fileList)
      // if (fileList.length == 0) {
      //   this.importForm.fileName = "";
      // }
      // this.importForm.formDataFile = fileList;

      this.importForm.formDataFile = this.importForm.formDataFile.filter(
        (item) => item.uid != file.uid
      )
      if (
        this.importForm.formDataFile == null ||
        this.importForm.formDataFile.length == 0
      ) {
        this.importForm.fileName = ''
      }
    },
    handleClearFiles() {
      this.$refs.upload.clearFiles()
    },
    showImportVisible() {
      if (this.disabledAdd) {
        return
      }
      this.importDialogVisible = true
    },
    cancelImportDialog() {
      this.importForm.importRadio = 0
      this.importForm.fileName = ''
      this.importForm.dataSet = ''
      this.importForm.dataItem = ''
      this.importForm.formDataFile = null
      this.$refs.importForm && this.$refs.importForm.resetFields()
      this.handleClearFiles()
      this.sheetOptions = []
      this.importForm.dataSet = ''
      this.importForm.dataItem = ''
      this.importDialogVisible = false
    },

    //递归调用比较对象每个字段
    recursiveFunc(arr, o) {
      var result = false
      if (o instanceof Object) {
        if (!(arr instanceof Object)) {
          return false
        }
        for (var p in arr) {
          if (this.checkLen(arr[p], o[p])) {
            result = this.recursiveFunc(arr[p], o[p])
            if (!result) {
              return false
            }
          }
        }
        return true
      } else {
        if (arr == o) {
          return true
        }
        return false
      }
    },
    //判断两个对象长度是否相同。
    checkLen(o1, o2) {
      var count1 = 0,
        count2 = 0
      if (o1 instanceof Object && o2 instanceof Object) {
        for (var i in o1) {
          count1++
        }
        for (var p in o2) {
          count2++
        }
      }
      return count1 == count2
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据定义'] || []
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
  watch: {
    definitionListData(newVal, oldVal) {
      this.pager.pageNo = 1
      this.pager.limit = 15
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dataDefinition-management {
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  overflow: auto;

  .blue-box {
    .pointer-box {
      cursor: pointer;
      color: $mainColor;
      img {
        width: 16px;
        vertical-align: middle;
      }
    }

    .pointer-item {
      position: absolute;
      top: -6px;
      right: -20px;
      font-size: 11px;
      -webkit-transform: scale(0.95);
      transform: scale(0.95);
      color: #eca702;
      width: 20px;
      text-align: left;
    }
  }
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
  }
  .content-wrap {
    padding: 10px 14px 5px;
    background-color: #ffffff;
    .el-icon {
      cursor: pointer;
      font-size: 14px;
      &:hover {
        color: #00c2de;
      }
    }
  }
}

// 筛选条件
.filter-container {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px 0 14px;
  .checkbox-bar {
    border: 1px solid #c3c8d3;
  }
  .el-col-3 {
    border-right: 1px solid #c3c8d3;
    background-color: #efeff3;
  }
  .tab-label {
    position: relative;
    height: 100%;
    color: #303133;
    font-size: 14px;
    span {
      position: absolute;
      top: 18px;
      right: 25px;
      transform: translateY(-50%);
    }
  }
}

/deep/ .el-dropdown-menu__item {
  text-align: center;
  .el-button--small {
    font-size: 14px;
  }
}
/deep/ .el-upload.el-upload--text {
  position: absolute;
  top: 0;
  right: 60px;
}
/deep/ .el-upload-list.el-upload-list--text {
  max-height: 160px;
  overflow: auto;
}
/deep/ .el-upload-list__item-name {
  width: 340px;
}
</style>

<style lang="scss">
.dataDefinition-management {
  .el-checkbox-group:not(.button-group) {
    margin: 5px;
    background-color: #e5f9fc;
    border: 1px solid #00c2de;
    & > .el-checkbox {
      padding: 6px;
    }
    .el-checkbox.is-checked .el-checkbox__label {
      color: #00c2de;
    }
    .el-checkbox__label {
      font-size: 14px;
      color: #595959;
      &:hover {
        color: #00c2de;
      }
    }
  }
  .el-checkbox-button {
    &.is-checked {
      .el-checkbox-button__inner {
        color: #00c2de;
        border: none;
        box-shadow: none;
        background-color: #fff;
      }
    }
    .el-checkbox-button__inner {
      border: none;
      font-size: 14px;
      color: #595959;
    }
  }
  .el-tabs--border-card {
    box-shadow: none;
    -webkit-box-shadow: none;
    border: none;
    .el-tabs__header {
      padding: 0;
      background-color: #ffffff;
      border-bottom: 1px solid #ffffff;
      // border-bottom: 1px solid #e8e8e8;
      // border-bottom: 1px solid #00c2de;
    }
    // .el-tabs__header .el-tabs__item.is-active {
    //   border-right: 1px solid #00c2de;
    //   border-left: 1px solid #00c2de;
    //   border-top: 1px solid #00c2de;
    //   background-color: #e5f9fc;
    //   margin-left: 0;
    //   margin-top: 0;
    //   .el-checkbox.is-checked + span {
    //     color: #00c2de;
    //   }
    // }

    .el-tabs__content {
      padding: 0;
      // background-color: #e5f9fc;
    }
    // .el-tab-pane {
    //   border-right: 1px solid #00c2de;
    //   border-left: 1px solid #00c2de;
    //   border-bottom: 1px solid #00c2de;
    //   .el-checkbox-group {
    //     background-color: #e5f9fc;
    //   }
    // }
  }
  .checkbox-bar > div:nth-of-type(1) .el-col-21 {
    border-top: none !important;
  }
  .el-col-21 {
    border-top: 1px solid rgb(220, 223, 230);
    .el-tabs__item {
      font-size: 14px;
      border: none;
      color: #595959;
      top: -4px;
    }
  }
  .handle-area {
    padding: 10px 0;
    height: 52px;
    .search-area {
      float: left;
      .el-range-editor--small.el-input__inner {
        vertical-align: middle;
        margin: 0 5px;
        .el-range-separator {
          width: 9%;
        }
      }
      .define-search {
        display: inline-block;
        vertical-align: middle;
        .search-input {
          width: 230px;
        }
      }
    }
  }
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
</style>

<style lang="scss">
.el-popper[x-placement^='bottom'] {
  border-radius: 4px 4px 4px 4px;
}
</style>
