<template xmlns:el-col="http://www.w3.org/1999/html">
  <div
    class="formOrganization-index"
    :style="{ height: scrollerHeight, width: '100%' }"
  >
    <div class="filter-container mb-m">
      <div class="checkbox-bar">
        <transition name="fade" appear>
          <div
            id="storageLocation"
            v-if="storageLocationPrimaryClassifyList.length !== 0"
          >
            <el-row type="flex" align="center">
              <el-col :span="3">
                <div class="tab-label">
                  <span>存储位置：</span>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="storageLocationClassify"
                style="font-size: 28px; width: 87.5%"
              >
                <el-tabs
                  type="border-card"
                  v-model="activeStorageLocationPrimaryClassify"
                  @tab-click="tabStorageLocationClick"
                  :before-leave="storageArrowResume"
                >
                  <el-tab-pane
                    v-for="(item, index) in storageLocationPrimaryClassifyList"
                    :key="item.value"
                    :name="item.value"
                    :lazy="true"
                  >
                    <span slot="label">
                      <el-checkbox
                        :indeterminate="storageIndeterminate[index]"
                        style="margin-right: 5px"
                        v-model="storageAllChecked[index]"
                        @change="storageAllChange($event, index, item.value)"
                        :readonly="loading"
                      >
                      </el-checkbox>
                      {{ item.label }}
                      <i
                        :class="[
                          item.classShow
                            ? 'el-icon-arrow-down'
                            : 'el-icon-arrow-up',
                        ]"
                        @click="
                          tabStorageShow(
                            $event,
                            index,
                            storageLocationPrimaryClassifyList
                          )
                        "
                      ></i>
                    </span>

                    <transition name="fade" appear>
                      <el-checkbox-group
                        :readonly="loading"
                        v-model="storageClassify[index]"
                        v-if="
                          storageLocationSecondaryClassifyList &&
                          storageLocationSecondaryClassifyList.length > 0 &&
                          storageClassifyShow
                        "
                        @change="
                          addTag(
                            $event,
                            'storage',
                            'storage',
                            item.value,
                            index
                          )
                        "
                      >
                        <el-checkbox
                          v-for="item in storageLocationSecondaryClassifyList"
                          :label="item.label"
                          :key="item.value"
                          :model-value="item.value"
                          style=""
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
            id="dataOrganizationclassify"
            v-if="dataOrganizationPrimaryClassifyList.length !== 0"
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
                        :readonly="loading"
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
                        ('JZCODEGASJZZFL01' ==
                          activeDataOrganizationPrimaryClassify ||
                          'JZCODEGASJZZFL03' ==
                            activeDataOrganizationPrimaryClassify ||
                          'JZCODEJZSJZZFL01' ==
                            activeDataOrganizationPrimaryClassify ||
                          'JZCODEJZSJZZFL03' ==
                            activeDataOrganizationPrimaryClassify)
                      "
                      type="border-card"
                    >
                      <el-tab-pane
                        v-for="(
                          secondItem, secondIndex
                        ) in dataOrganizationSecondaryClassifyList"
                        :key="secondItem.value"
                        :name="secondItem.value"
                        :lazy="true"
                        style=""
                      >
                        <span slot="label">
                          <el-checkbox
                            :readonly="loading"
                            :indeterminate="secondItem.indeterminate"
                            v-model="secondItem.selected"
                            @change="
                              organizationAllChangeSecond(
                                $event,
                                secondItem,
                                item,
                                index
                              )
                            "
                            style="margin-right: 5px; margin-left: 20px"
                          >
                          </el-checkbox>
                          {{ secondItem.label }}
                          <i
                            v-show="
                              dataOrganizationSecondaryClassifyList[secondIndex]
                                .children !== undefined
                            "
                            :class="[
                              secondItem.classShow
                                ? 'el-icon-arrow-down'
                                : 'el-icon-arrow-up',
                            ]"
                            @click="
                              tabOrganizationShowSecond(
                                $event,
                                index,
                                dataOrganizationSecondaryClassifyList
                              )
                            "
                          ></i>
                        </span>
                        <transition name="fade" appear>
                          <el-checkbox-group
                            :readonly="loading"
                            v-model="secondItem.checkList"
                            v-if="
                              secondItem.children &&
                              secondItem.children.length > 0 &&
                              activeSecondTab == secondItem.value &&
                              organizationSecondClassifyShow
                            "
                            @change="addTagThree($event, secondItem, item)"
                          >
                            <el-checkbox
                              v-for="threeItem in secondItem.children"
                              :key="threeItem.value"
                              :label="threeItem"
                              style=""
                            >
                              {{ threeItem.label }}
                            </el-checkbox>
                          </el-checkbox-group>
                        </transition>
                      </el-tab-pane>
                    </el-tabs>

                    <!-- 只有二级 -->
                    <transition name="fade" appear>
                      <el-checkbox-group
                        :readonly="loading"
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
                          style=""
                        ></el-checkbox>
                      </el-checkbox-group>
                    </transition>
                  </el-tab-pane>
                </el-tabs>

                <!--原始-->
              </el-col>
            </el-row>
          </div>
        </transition>

        <transition name="fade">
          <div v-show="extendShow">
            <div
              id="dataSourceclassify"
              v-if="dataSourcePrimaryClassifyList.length !== 0"
            >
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
                      :lazy="true"
                    >
                      <span slot="label">
                        <el-checkbox
                          :readonly="loading"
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
                          :readonly="loading"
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
                            style=""
                          ></el-checkbox>
                        </el-checkbox-group>
                      </transition>
                    </el-tab-pane>
                  </el-tabs>
                </el-col>
              </el-row>
            </div>
            <div id="tableInfo">
              <el-row type="flex" align="center">
                <el-col :span="3" class="el-tabs">
                  <div class="tab-label">
                    <span>存储信息：</span>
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
                      <el-col :span="4">
                        <el-row
                          style="
                            font-size: 14px;
                            margin-left: 20px;
                            margin-top: 6px;
                            color: #606266;
                          "
                        >
                          数据最后变更时间
                        </el-row>
                      </el-col>
                      <el-col :span="20">
                        <el-date-picker
                          :shortcuts="
                            lastModifiedTimePickerOptions &&
                            lastModifiedTimePickerOptions.shortcuts
                          "
                          :disabled-date="
                            lastModifiedTimePickerOptions &&
                            lastModifiedTimePickerOptions.disabledDate
                          "
                          :cell-class-name="
                            lastModifiedTimePickerOptions &&
                            lastModifiedTimePickerOptions.cellClassName
                          "
                          size="mini"
                          v-model="lastModifiedTime"
                          type="daterange"
                          align="right"
                          :readonly="loading"
                          unlink-panels
                          range-separator="-"
                          start-placeholder="起始日期"
                          end-placeholder="截止日期"
                          style="width: 365px"
                        >
                        </el-date-picker>
                      </el-col>
                    </el-row>
                    <el-row style="margin: 5px 0">
                      <el-col :span="4">
                        <el-row
                          style="
                            font-size: 14px;
                            margin-left: 20px;
                            margin-top: 6px;
                            color: #606266;
                          "
                        >
                          表记录数范围
                        </el-row>
                      </el-col>
                      <el-col :span="20">
                        <el-input-number
                          :readonly="loading"
                          v-model="startRecordNum"
                          size="mini"
                          :min="0"
                          :max="endRecordNum == null ? Infinity : endRecordNum"
                          :controls="false"
                        ></el-input-number>
                        -
                        <el-input-number
                          :readonly="loading"
                          v-model="endRecordNum"
                          size="mini"
                          :min="startRecordNum"
                          :controls="false"
                        >
                        </el-input-number>
                        <el-select
                          style="width: 80px; margin-left: 10px"
                          size="mini"
                          v-model="recordNumUnit"
                        >
                          <el-option :value="1" label="条"></el-option>
                          <el-option :value="10000" label="万条"></el-option>
                          <el-option
                            :value="1000000000"
                            label="亿条"
                          ></el-option>
                        </el-select>
                      </el-col>
                    </el-row>
                    <el-row style="margin-bottom: 5px">
                      <el-col :span="4">
                        <el-row
                          style="
                            font-size: 14px;
                            margin-left: 20px;
                            margin-top: 6px;
                            color: #606266;
                          "
                        >
                          表存储大小
                        </el-row>
                      </el-col>
                      <el-col :span="20">
                        <el-input-number
                          :readonly="loading"
                          v-model="startStorageSize"
                          :min="0"
                          :max="
                            endStorageSize == null ? Infinity : endStorageSize
                          "
                          :controls="false"
                          size="mini"
                        >
                        </el-input-number>
                        -
                        <el-input-number
                          :readonly="loading"
                          v-model="endStorageSize"
                          :min="startStorageSize"
                          :controls="false"
                          size="mini"
                        >
                        </el-input-number>
                        <el-select
                          style="width: 80px; margin-left: 10px"
                          v-model="storageSizeUnit"
                          :readonly="loading"
                          size="mini"
                        >
                          <el-option :value="1073741824" label="GB"></el-option>
                          <el-option :value="1048576" label="MB"></el-option>
                        </el-select>
                      </el-col>
                    </el-row>
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </transition>
      </div>
      <!--数据资源标签-->
      <transition name="fade">
        <div v-show="extendShow">
          <div id="dataLabelclassify" v-show="false">
            <el-row type="flex" align="center">
              <el-col :span="3" class="el-tabs">
                <div style="height: 100%">
                  <div
                    class="el-tab-pane"
                    id="labelHead"
                    ref="labelHead"
                    style="
                      text-align: center;
                      border-right: 1px solid #dcdfe6;
                      height: 100%;
                      border-bottom: 1px dashed #dcdfe6;
                      height: 100%;
                      position: relative;
                    "
                  >
                    <div
                      style="
                        color: #303133;
                        position: absolute;
                        left: 50%;
                        top: 60%;
                        -webkit-transform: translate(-50%, -50%);
                        font-size: 13px;
                      "
                    >
                      数据资源标签
                    </div>
                  </div>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="labelClassify"
                ref="labelClassify"
                style="font-size: 28px; width: 87.5%"
              >
                <el-tabs
                  type="border-card"
                  v-model="activeDataLabelPrimaryClassify"
                  @tab-click="tabLabelClick"
                  v-bind:before-leave="labelArrowResume"
                >
                  <el-tab-pane
                    v-for="(item, index) in dataLabelPrimaryClassifyList"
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
                      >
                      </el-checkbox>
                      {{ item.label
                      }}<i
                        :class="[
                          item.classShow
                            ? 'el-icon-arrow-down'
                            : 'el-icon-arrow-up',
                        ]"
                        @click="
                          tabLabelShow(
                            $event,
                            index,
                            dataLabelPrimaryClassifyList
                          )
                        "
                      ></i>
                    </span>
                    <transition name="fade" appear>
                      <el-checkbox-group
                        v-model="labelClassify[index]"
                        :readonly="loading"
                        v-if="labelPrimaryClassifyShow"
                        @change="
                          addTag(
                            $event,
                            'label',
                            'dataLabelClassify',
                            item.label,
                            index
                          )
                        "
                      >
                        <el-checkbox
                          v-for="item in dataLabelSecondaryClassifyList"
                          :label="item.label"
                          :key="item.value"
                          style=""
                        ></el-checkbox>
                      </el-checkbox-group>
                    </transition>
                  </el-tab-pane>
                </el-tabs>
              </el-col>
            </el-row>
          </div>
        </div>
      </transition>

      <!--    收缩栏-->
      <div
        v-show="
          storageLocationPrimaryClassifyList.length !== 0 ||
          dataOrganizationPrimaryClassifyList.length !== 0 ||
          dataSourcePrimaryClassifyList.length !== 0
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

    <div class="formOrganization-content">
      <!-- 新建导航 -->
      <div id="selectedTag">
        <el-row
          type="flex"
          style="
            height: 100%;
            display: flex;
            align-items: center;
            margin-top: 5px;
          "
        >
          <el-col :span="24">
            <div style="top: 0">
              <el-col>
                <el-input
                  ref="searchContent"
                  v-model="input"
                  placeholder="请输入中/英文表名"
                  style="width: 300px"
                  :prefix-icon="ElIconSearch"
                  @keyup.enter.native="queryDataContent"
                  size="small"
                  clearable
                  @change="searchContentChange"
                ></el-input>
                <div
                  style="
                    vertical-align: bottom;
                    display: inline-block;
                    margin-left: 5px;
                  "
                >
                  <el-button
                    plain
                    :icon="ElIconSearch"
                    size="small"
                    @click="queryDataContent"
                    :disabled="disabledQuery"
                    >查询</el-button
                  >
                  <el-badge
                    :model-value="termSetting.length"
                    style="height: 29px"
                    :max="99"
                    :hidden="termSetting.length === 0"
                  >
                    <el-button
                      plain
                      :icon="ElIconSearch"
                      size="small"
                      @click="termSettingVisible = true"
                      style="width: 73x; margin: -2px 10px 0 10px"
                      :disabled="disabledQuery"
                      >高级</el-button
                    >
                  </el-badge>
                  <el-button
                    plain
                    :icon="ElIconRefresh"
                    size="small"
                    @click="closeAllTag"
                    >重置</el-button
                  >
                </div>
              </el-col>
            </div>
          </el-col>
          <el-col>
            <div id="dataDirectoryClassifySelect">
              <div>
                <!-- <el-button plain size="small" @click="editing()" :disabled="disabledQuery">详情</el-button> -->
                <el-button
                  plain
                  size="small"
                  @click="openExportSetting()"
                  :disabled="disabledQuery"
                  >导出</el-button
                >
              </div>
            </div>
          </el-col>
          <el-col :span="3">
            <el-popover
              placement="bottom"
              width="150"
              trigger="click"
              popper-class="control-height"
              visible-arrow="true"
            >
              <el-checkbox
                :indeterminate="isIndeterminate"
                v-model="colnumCheckAll"
                @change="getAllSelect"
              >
                全选
              </el-checkbox>
              <el-checkbox-group
                v-model="columnList"
                @change="columnShowFilter"
              >
                <el-checkbox
                  v-for="(item, key) in allColumnList"
                  :label="item.value"
                  :model-value="item.value"
                  :key="key"
                >
                  {{ item.label }}
                </el-checkbox>
              </el-checkbox-group>
              <el-button
                plain
                size="small"
                slot="reference"
                :icon="ElIconSetting"
                style="width: 70px"
              ></el-button>
            </el-popover>
          </el-col>
        </el-row>
      </div>

      <el-dialog
        title="资产高级查询条件设置"
        :visible.sync="termSettingVisible"
        :close-on-click-modal="false"
        width="900px"
        class="high-dialog"
      >
        <TableAdvancedTermSetting
          ref="termSetting"
          @termSetting="getTermSetting"
          @closeDialog="termSettingVisible = false"
        ></TableAdvancedTermSetting>
        <div slot="footer" class="dialog-footer">
          <el-button class="footer-btn" @click="cancelSettingDialog"
            >取 消</el-button
          >
          <el-button
            class="footer-btn-submit"
            type="primary"
            @click="confirmTerms"
            >确定</el-button
          >
        </div>
      </el-dialog>

      <div class="my-dialog">
        <el-dialog
          :title="title"
          :visible.sync="dialogFormVisible"
          :close-on-click-modal="false"
          style="width: 700px; margin: 0px auto"
        >
          <el-form :model="form" ref="exportSettingForm" size="small">
            <el-form-item
              label="文件格式:"
              :label-width="formLabelWidth"
              prop="fileType"
            >
              <el-radio-group v-model="form.fileType">
                <el-row>
                  <el-radio :label="1"
                    >xlsx(EXCEL2007及以上版本可正常显示)</el-radio
                  >
                  <el-radio :label="2">csv</el-radio>
                  <el-radio :label="3">doc</el-radio>
                </el-row>
              </el-radio-group>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button
              class="footer-btn-submit"
              type="primary"
              @click="exportTableOrganizationList"
              >导 出
            </el-button>
            <el-button class="footer-btn" @click="cancelDialog"
              >取 消</el-button
            >
          </div>
        </el-dialog>
      </div>
      <div class="my-dialog">
        <el-dialog
          title="审批页面"
          :visible.sync="approveVisible"
          style="width: 800px; margin: 0px auto"
          :close-on-click-modal="false"
        >
          <div id="approveIframe" v-if="approveUrl">
            <iframe
              :src="approveUrl"
              frameborder="0"
              style="min-width: 700px; margin: 0px auto; height: 400px"
            ></iframe>
          </div>
        </el-dialog>
      </div>

      <div id="summaryTableByClassify">
        <el-table
          class="my-table"
          border
          tooltip-effect="light"
          style="width: 100%"
          :height="
            extendShow ? scrollerHeight - 485 - 16 : scrollerHeight - 347 - 16
          "
          v-loading="loading"
          element-loading-text="拼命加载中"
          element-loading-spinner="el-icon-loading"
          element-loading-background="rgba(0, 0, 0, 0.1)"
          :data="tableData"
          @filter-change="filterMethod"
          @sort-change="sortChange"
          @selection-change="selectGroupChange"
          @row-click="rowClick"
          ref="dataTable"
          @header-dragend="headerDragend"
        >
          <el-table-column
            type="selection"
            min-width="40"
            fixed="left"
          ></el-table-column>
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="70"
            fixed="left"
            key="index"
          >
            <template scope="scope">
              <span>{{ (pageIndex - 1) * pageSize + scope.$index + 1 }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="name"
            label="数据名称"
            min-width="200"
            show-overflow-tooltip
            key="name"
          >
            <template slot-scope="scope" fixed="left">
              <span
                :class="{ 'my-pointer': !disabledQuery }"
                @click="viewDetail(scope.row)"
                >{{ scope.row.name }}</span
              >
            </template>
          </el-table-column>
          <el-table-column
            prop="tableNameEn"
            align="left"
            label="数据表名"
            min-width="150"
            key="tableNameEn"
            show-overflow-tooltip
            fixed="left"
          >
          </el-table-column>
          <el-table-column
            ref="tableid"
            prop="tableid"
            align="left"
            label="协议名称"
            min-width="160"
            key="tableid"
            v-if="columnList.indexOf('tableid') > -1"
            :filters="[
              { text: '无', value: 'false' },
              { text: '有', value: 'true' },
            ]"
            :filtered-value="['true']"
            column-key="tableid"
            show-overflow-tooltip
          >
          </el-table-column>

          <el-table-column
            prop="organizationClassifyCh"
            align="left"
            label="数据组织分类"
            min-width="140"
            key="organizationClassifyCh"
            v-if="columnList.indexOf('organizationClassifyCh') > -1"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            prop="dataSourceClassifyCh"
            align="left"
            label="数据来源分类"
            min-width="180"
            key="dataSourceClassifyCh"
            v-if="columnList.indexOf('dataSourceClassifyCh') > -1"
            show-overflow-tooltip
          >
          </el-table-column>

          <el-table-column
            ref="tableProject"
            prop="tableProject"
            align="left"
            label="存储位置"
            min-width="230"
            key="tableProject"
            v-if="columnList.indexOf('tableProject') > -1"
            :filters="projectFilter"
            column-key="tableProject"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            ref="tableSize"
            prop="tableSize"
            align="right"
            label="占用存储(GB)"
            min-width="135"
            key="tableSize"
            v-if="columnList.indexOf('tableSize') > -1"
            show-overflow-tooltip
            sortable="custom"
          >
          </el-table-column>
          <el-table-column
            ref="tableAllCount"
            prop="tableAllCount"
            align="right"
            label="总量(万条)"
            min-width="115"
            key="tableAllCount"
            show-overflow-tooltip
            sortable="custom"
            v-if="columnList.indexOf('tableAllCount') > -1"
          >
          </el-table-column>
          <el-table-column
            ref="yesterdayCount"
            prop="yesterdayCount"
            align="right"
            label="日增量(万条)"
            key="yesterdayCount"
            min-width="135"
            v-if="columnList.indexOf('yesterdayCount') > -1"
            show-overflow-tooltip
            sortable="custom"
          >
          </el-table-column>

          <el-table-column
            ref="updateDate"
            prop="updateDate"
            align="left"
            label="更新周期"
            min-width="120"
            key="updateDate"
            sortable="custom"
            v-if="columnList.indexOf('updateDate') > -1"
          ></el-table-column>

          <el-table-column
            ref="tableState"
            prop="tableState"
            align="center"
            label="运行状态"
            min-width="90"
            key="tableState"
            :filters="[
              { text: '正常', value: '正常' },
              { text: '异常', value: '异常' },
            ]"
            column-key="tableState"
            v-if="columnList.indexOf('tableState') > -1"
          >
            <template scope="scope">
              <span v-if="scope.row.tableState === '正常'">正常</span>
              <span
                v-if="scope.row.tableState !== '正常'"
                style="color: lightcoral"
                >异常</span
              >
            </template>
          </el-table-column>
          <el-table-column
            prop="exceptionMessage"
            align="center"
            label="异常信息"
            min-width="105"
            key="exceptionMessage"
            v-if="columnList.indexOf('exceptionMessage') > -1"
            show-overflow-tooltip
          >
          </el-table-column>

          <el-table-column
            ref="isStandard"
            prop="isStandard"
            align="left"
            label="是否对标"
            key="isStandard"
            width="90"
            column-key="isStandard"
            :filters="[
              { text: '未对标', value: '未对标' },
              { text: '已对标', value: '已对标' },
            ]"
            v-if="columnList.indexOf('isStandard') > -1"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            ref="registerState"
            prop="registerState"
            align="left"
            label="注册状态"
            min-width="100"
            key="registerState"
            :filters="[
              { text: '已注册', value: '2' },
              { text: '未注册', value: '1' },
              /*{text: '审批中',value: '2'},{text: '非标准',value: null}*/
            ]"
            column-key="registerState"
            v-if="columnList.indexOf('registerState') > -1"
          >
            <template scope="scope">
              <span v-if="scope.row.registerState === '2'">已注册</span>
              <span
                v-if="scope.row.registerState === '1'"
                style="color: lightcoral"
                >未注册</span
              >
            </template>
          </el-table-column>
          <el-table-column
            ref="statisticsTimeStr"
            prop="statisticsTimeStr"
            align="center"
            label="统计日期"
            key="statisticsTimeStr"
            width="170"
            column-key="statisticsTimeStr"
            sortable="custom"
            v-if="columnList.indexOf('statisticsTimeStr') > -1"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            ref="productStage"
            prop="productStage"
            align="center"
            label="生产阶段"
            min-width="105"
            key="productStage"
            v-if="columnList.indexOf('productStage') > -1"
            :filters="productStageFilter"
            column-key="productStage"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            ref="updatePeriod"
            prop="updatePeriod"
            align="center"
            label="下发批次"
            min-width="105"
            key="updatePeriod"
            v-if="columnList.indexOf('updatePeriod') > -1"
            :filters="updatePeriodFilter"
            column-key="updatePeriod"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            fixed="right"
            align="center"
            label="操作"
            min-width="140"
          >
            <template slot-scope="scope">
              <div class="blue-box">
                <i
                  title="注册"
                  :class="[
                    'el-icon-edit my-icon',
                    { 'cursor-not-allow': disabledEdit },
                  ]"
                  @click="registerNew(scope.row)"
                ></i>
                <i
                  :class="[
                    'el-icon-tickets my-icon',
                    { 'cursor-not-allow': disabledQuery },
                  ]"
                  title="资产详情"
                  @click="viewDetail(scope.row)"
                />
                <i
                  :class="[
                    'el-icon-share my-icon',
                    { 'cursor-not-allow': disabledQuery },
                  ]"
                  title="数据血缘"
                  @click="goToDataBloodLine(scope.row)"
                />
                <i
                  :class="[
                    'el-icon-s-check my-icon',
                    { 'cursor-not-allow': disabledQuery },
                  ]"
                  title="质量检测"
                  @click="gotoQualityTest(scope.row)"
                />
              </div>
            </template>
          </el-table-column>
          <template slot="empty">
            <el-empty
              :image-size="300"
              :image="require(`@/assets/image/nodata.png`)"
            ></el-empty>
          </template>
        </el-table>
        <div class="summaryTablePagination">
          <el-pagination
            @size-change="pageSizeChange"
            @current-change="pageChange"
            :current-page="pageIndex"
            :page-sizes="[15, 20, 35]"
            :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total"
          >
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  DArrowLeft as ElIconDArrowLeft,
  DArrowRight as ElIconDArrowRight,
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
  Setting as ElIconSetting,
} from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import TableAdvancedTermSetting from './TableAdvancedTermSetting'
import { parseTime } from '@/utils/index'
import {
  getPrimaryClassifyDataList,
  getStorageLocationSecondaryClassifyDataList,
  // getDataLabelSecondaryClassifyDataList,
  getStorageNum,
  getLabelNum,
  getSourceStateNum,
  getSecondaryClassifyDataList,
  register,
  refreshSourceData,
  getDataContent,
  updateObjectState,
  exportDataContent,
  updateApprovalStatus,
  updateLifeCycle,
  getApprovalStatus,
  saveTableOrganizationShowField,
  getTableOrganizationShowField,
  getDetectId,
} from '@/api/tableOrganization/tableOrganizationIndex'
import { setLocalStorageData } from '@/utils'

export default {
  data() {
    return {
      termSettingVisible: false,
      termSetting: [],
      startRecordNum: null,
      endRecordNum: null,
      recordNumUnit: 10000,
      storageSizeUnit: 1073741824,
      startStorageSize: null,
      endStorageSize: null,
      lifeCycleVal: [],
      lastModifiedTime: [],
      lastModifiedTimePickerOptions: {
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
      operatingRow: {},
      lifeCyclePopverVisible: [],
      promiseList: [],
      approvalType: '',
      approvalStatus: false,
      // 初始默认不显示 异常信息、下发批次、运行状态、生产阶段
      columnList: [
        'tableid',
        'organizationClassifyCh',
        'dataSourceClassifyCh',
        'tableProject',
        'tableSize',
        'tableAllCount',
        'yesterdayCount',
        'updateDate',
        'statisticsTimeStr',
        'isStandard',
        'registerState',
      ],
      // 字段全选数据
      columnListValueAll: [
        'tableid',
        'organizationClassifyCh',
        'dataSourceClassifyCh',
        'tableProject',
        'tableSize',
        'tableAllCount',
        'yesterdayCount',
        'updateDate',
        'statisticsTimeStr',
        'isStandard',
        'registerState',
        'updatePeriod',
        'exceptionMessage',
        'tableState',
        'productStage',
      ],
      allColumnList: [
        { value: 'tableid', label: '协议名称' },
        { value: 'organizationClassifyCh', label: '数据组织分类' },
        { value: 'dataSourceClassifyCh', label: '数据来源分类' },
        { value: 'updatePeriod', label: '下发批次' },
        { value: 'tableProject', label: '存储位置' },
        { value: 'tableSize', label: '占用存储(GB)' },
        { value: 'tableAllCount', label: '总量(万条)' },
        { value: 'yesterdayCount', label: '日增量(万条)' },
        { value: 'updateDate', label: '更新周期' },
        { value: 'tableState', label: '运行状态' },
        { value: 'productStage', label: '生产阶段' },
        { value: 'statisticsTimeStr', label: '统计日期' },
        { value: 'exceptionMessage', label: '异常信息' },
        { value: 'isStandard', label: '是否对标' },
        { value: 'registerState', label: '注册状态' },
      ],
      isIndeterminate: false,
      colnumCheckAll: true,
      titleMap: new Map(),
      sourceStateNum: [],
      userName: '',
      userId: '',
      organId: '',
      allFilters: {},
      //dialog
      dialogFormVisible: false,
      //dialog
      approveVisible: false,
      approveUrl: '',
      approvaldata: '',
      dataApprovals: '',
      title: '',
      formLabelWidth: '100px',
      form: {
        fileType: 1,
      },
      //隐藏的标识
      organizationPrimaryClassifyShow: true,
      organizationSecondClassifyShow: true,
      sourcePrimaryClassifyShow: true,
      labelPrimaryClassifyShow: true,
      storageClassifyShow: true,
      isOrganizationIndex: false,
      isSourceIndex: false,
      // isLabelIndex: false,
      isStorageIndex: false,
      extendShow: false,
      //标签
      dynamicTags: [],
      classifyTags: [],
      // labelTags: [],
      storageTags: [],
      registerTags: [],
      usingTags: [],
      exportclassifyTags: '',
      // exportlabelTags: '',
      exportstorageTags: '',
      exportregisterTags: '',
      exportusingTags: '',
      exportTermSetting: '',
      exportLastModifiedTime: '',
      exportStartRecordNum: '',
      exportEndRecordNum: '',
      exportStartStorageSize: '',
      exportEndStorageSize: '',
      exportinput: '',
      inputVisible: false,
      inputValue: '',
      a: [],
      tempA: [],
      allStorageClassify: [],
      storageClassify: [],
      tempStorageClassify: [],
      storageAllChecked: [false],
      storageIndeterminate: [false],
      storageIndex: 0,
      allOrganizationClassify: [],
      organizationClassify: [],
      tempOrganizationClassify: [],
      organizationAllChecked: [false],
      organizationIndeterminate: [false],
      organizationIndex: 0,
      allSourceClassify: [],
      sourceClassify: [],
      tempSourceClassify: [],
      sourceAllChecked: [false],
      sourceIndeterminate: [false],
      sourceIndex: 0,
      allLabelClassify: [],
      labelClassify: [],
      tempLabelClassify: [],
      labelAllChecked: [false],
      labelIndeterminate: [false],
      // labelIndex: 0,
      // 接受参数
      typeSelectedValue: 'ALL',
      liveSelectedValue: 'ALL',
      clickMainClassify: 'dataOrganizationClassify',
      clickPrimaryClassifyCh: '',
      clickSecondaryClassifyCh: '',
      input: '',
      // select框的相关代码
      dataDirectoryClassifyList: [],
      primaryClassifyList: [],
      storageLocationPrimaryClassifyList: [],
      dataOrganizationPrimaryClassifyList: [],
      dataSourcePrimaryClassifyList: [],
      dataLabelPrimaryClassifyList: [],
      secondaryClassifyList: [],
      storageLocationSecondaryClassifyList: [],
      dataAllStorageSecondaryClassifyList: [],
      dataOrganizationSecondaryClassifyList: [],
      dataAllOrganizationSecondaryClassifyList: [],
      dataSourceSecondaryClassifyList: [],
      dataAllSourceSecondaryClassifyList: [],
      dataLabelSecondaryClassifyList: [],
      dataAllLabelSecondaryClassifyList: [],
      projectFilter: [],
      productStageFilter: [],
      updatePeriodFilter: [],
      activeStorageLocationPrimaryClassify: '',
      activeDataOrganizationPrimaryClassify: '',
      activeSecondTab: '',
      activeDataSourcePrimaryClassify: '',
      activeDataLabelPrimaryClassify: '',
      // 表格的相关代码
      pageIndex: 1,
      pageSize: 20,
      total: 0,
      allDataList: [{}],
      showDataList: [],
      selectedRow: [],
      loading: false,
      //注册状态
      refreshState: 0,
      refreshRegisterState: new Map(),
      typeValue: [
        {
          label: '全部类型库',
          value: 'ALL',
        },
        {
          label: 'ODPS',
          value: 'ODPS',
        },
        {
          label: 'ADS',
          value: 'ADS',
        },
      ],
      liveValue: [
        {
          label: '全部表',
          value: 'ALL',
        },
        {
          label: '活表',
          value: 'LIVING',
        },
        {
          label: '非活表',
          value: 'NONLIVING',
        },
      ],
      tableData: [],
      queryTable: undefined,
      sortName: 'tableSize',
      sortOrder: 'desc',
      objectStateStatus: '',
      productStageStatus: '',
      registerStateStatus: '',
      tableProjectStatus: '',
      tableStateStatus: '',
      tableidStatus: '',
      updatePeriodStatus: '',
      isStandardStatus: '',
      // 探查id
      detectId: '',
      ElIconSearch,
      ElIconRefresh,
      ElIconSetting,
    }
  },
  components: {
    'simple-button': SimpleButton,
    TableAdvancedTermSetting: TableAdvancedTermSetting,
    ElIconDArrowLeft,
    ElIconDArrowRight,
  },
  mounted() {
    this.initPage()
    this.getApprovalStatusFn()
    window.addEventListener('message', this.postMessgeListener)
  },
  activated() {
    let jumpFlag = this.$route.query.jumpFlag || ''
    if (jumpFlag == 'tableOrganizationIndex') {
      this.closeAllTag()
      this.initPage()
      this.getApprovalStatusFn()
      window.addEventListener('message', this.postMessgeListener)
    }
  },
  methods: {
    headerDragend() {
      if (this.$refs.dataTable && this.$refs.dataTable.doLayout) {
        this.$refs.dataTable.doLayout()
      }
    },

    searchContentChange(val) {
      if (this.$route.query.jumpFlag == 'register') {
        this.queryTable = undefined
      }
    },
    async initPage() {
      await this.initData()
      await this.getParams()
      // 初始页面默认只显示标准协议的表
      this.tableidStatus = 'true'
      try {
        await this.queryDataContent(true)
      } catch (e) {
        console.log(e)
      }

      this.getTableOrganizationShowField()
      if (this.tableData.length > 0) {
        this.sendMessage('获取表组织资产详细信息结束', 'info')
      }
    },
    getApprovalStatusFn() {
      getApprovalStatus()
        .then((response) => {
          this.approvalStatus = response.data
        })
        .catch(() => {
          this.approvalStatus = false
        })
    },
    async initData() {
      let mainClassify = ''
      let primaryClassifyCh = ''
      let jumpFlag = this.$route.query.jumpFlag || ''
      if (jumpFlag == 'register') {
        let fromRegisterParams = JSON.parse(
          sessionStorage.getItem('fromRegisterParams')
        )
        if (fromRegisterParams) {
          mainClassify = fromRegisterParams.clickMainClassify
          primaryClassifyCh = fromRegisterParams.clickPrimaryClassifyCh
        }
      } else {
        mainClassify = this.$route.query.clickMainClassify
        primaryClassifyCh = this.$route.query.clickPrimaryClassifyCh
      }
      if (mainClassify === 'dataOrganizationClassify') {
        this.promiseList.push(
          this.getAllOrganizationClassify(primaryClassifyCh)
        )
        await Promise.all(this.promiseList)
        this.getAllSourceClassify()
        this.getDataLabelClassify()
      } else if (mainClassify === 'dataSourceClassify') {
        this.promiseList.push(this.getAllSourceClassify(primaryClassifyCh))
        await Promise.all(this.promiseList)
        this.getAllOrganizationClassify()
        this.getDataLabelClassify()
      } else if (mainClassify === 'storage') {
        this.promiseList.push(this.getStorageLocationClassify())
        await Promise.all(this.promiseList)
        this.getAllOrganizationClassify()
        this.getAllSourceClassify()
      } else if (mainClassify === 'dataLabelClassify') {
        this.promiseList.push(this.getDataLabelClassify(primaryClassifyCh))
        await Promise.all(this.promiseList)
        this.getAllOrganizationClassify()
        this.getAllSourceClassify()
      } else {
        this.promiseList.push(
          this.getAllOrganizationClassify(primaryClassifyCh)
        )
        await Promise.all(this.promiseList)
        this.getAllSourceClassify()
        this.getDataLabelClassify()
      }
      this.getStorageLocationClassify()

      // 此模块去掉
      // this.getSourceStateNum();
    },
    getTermSetting(data) {
      this.termSetting = data
    },
    confirmTerms() {
      this.$refs.termSetting.onSubmit()
      this.queryDataContent()
    },
    notShowOthers(num) {
      let flag = false
      for (let i = 0; i < this.lifeCyclePopverVisible.length; i++) {
        if (this.lifeCyclePopverVisible[i]) {
          this.lifeCyclePopverVisible[i] = false
        }
      }
    },
    closeLifeCyclePopver(num) {
      this.$set(this.lifeCyclePopverVisible, num, false)
    },
    updateLifeCycle(num, row) {
      const numberRegex = /^\d+$/
      let tempLifeCycle = this.lifeCycleVal[num].replace(/\s+/g, '')
      if (numberRegex.test(tempLifeCycle)) {
        if (tempLifeCycle === '0') {
          this.sendMessage('存储周期不可设置为0', 'warning')
          return
        } else if (
          tempLifeCycle.length > 1 &&
          tempLifeCycle.substr(0, 1) === '0'
        ) {
          tempLifeCycle = this.removeHeadZero(tempLifeCycle)
          this.$set(this.lifeCycleVal, num, tempLifeCycle)
          this.$set(this.lifeCyclePopverVisible, num, false)
          if (tempLifeCycle === '0') {
            this.sendMessage('存储周期不可设置为0', 'warning')
            return
          }
          if (
            row.tableType.toUpperCase() === 'ODPS' &&
            parseInt(tempLifeCycle) >= 60000
          ) {
            this.sendMessage('ODPS存储周期需小于60000', 'warning')
            return
          }
        }
      } else {
        this.sendMessage('存储周期修改值为数字', 'warning')
        return
      }
      this.$confirm(
        '该操作会影响数据存储周期，减小生命周期值可能会导致已有数据丢失。请谨慎操作，确定要继续吗？',
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          center: true,
        }
      )
        .then(() => {
          this.lifeCycleApproval(tempLifeCycle, row, num)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消修改',
          })
        })
    },
    lifeCycleApproval(val, row, num) {
      let _this = this
      _this.userName = sessionStorage.getItem('userName')
      _this.userId = sessionStorage.getItem('userId')
      _this.organId = sessionStorage.getItem('organId')
      _this.operatingRow = row
      return new Promise((resolve, reject) => {
        updateLifeCycle(
          val,
          row.lifeCycle,
          row.tableType,
          row.tableProject,
          row.tableNameEn,
          _this.userName,
          _this.userId,
          _this.organId
        )
          .then((response) => {
            resolve(response)
            this.dataApprovals = response.data.dataApprovals
            if (this.dataApprovals) {
              _this.approvalType = 'updateLifeCycle'
              _this.approveUrl =
                window.dataQualitySummaryDict.approvalPage +
                response.data.approvalId
              _this.approveVisible = true
            } else {
              _this.operatingRow.lifeCycle = val
              _this.closeLifeCyclePopver(num)
            }
          })
          .catch((error) => {
            const result =
              error && error.response && error.response.data
                ? error.response.data
                : { lifeCycleStatus: '' }
            _this.operatingRow.lifeCycleStatus = result.lifeCycleStatus
            reject(error)
          })
      })
    },
    removeHeadZero(data) {
      if (data.length > 1 && data.substr(0, 1) === '0') {
        return this.removeHeadZero(data.substr(1, data.length))
      } else {
        return data
      }
    },
    postMessgeListener(e) {
      var data = e.data
      let selected = this.selectedRow
      if (data.pageTag === 'approval' && data.action === 'cancel') {
        this.approveVisible = false
        this.approveUrl = ''
        this.sendMessage('已取消审批', 'info')
      } else if (data.pageTag === 'approval' && data.action === 'submit') {
        this.approveVisible = false
        this.approveUrl = ''
        return new Promise((resolve, reject) => {
          updateApprovalStatus(this.dataApprovals)
            .then((response) => {
              resolve(response)
              if (this.approvalType === 'register') {
                for (let i = 0; i < selected.length; i++) {
                  selected[i].registerState = '2'
                }
                for (let i = 0; i < this.allDataList.length; i++) {
                  for (let j = 0; j < this.approvaldata.length; j++) {
                    if (
                      this.allDataList[i].tableid === this.approvaldata.data[j]
                    ) {
                      this.allDataList[i].registerState = '2'
                      break
                    }
                  }
                }
              } else if (this.approvalType === 'updateLifeCycle') {
                this.operatingRow.lifeCycleStatus = '2'
                this.lifeCyclePopverVisible = []
              }
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    handleScroll() {
      const filters = document.getElementsByClassName('el-table-filter')
      if (filters) {
        for (let i = 0; i < filters.length; i++) {
          filters[i].style.display = 'none'
        }
      }
      const arrows = document.getElementsByClassName(
        'el-table__column-filter-trigger'
      )
      if (arrows) {
        for (let i = 0; i < arrows.length; i++) {
          if (arrows[i].children[0].classList.contains('el-icon-arrow-up')) {
            arrows[i].children[0].classList.remove('el-icon-arrow-up')
          }
        }
      }
    },
    // 取消导出设置弹框
    cancelDialog() {
      this.dialogFormVisible = false
    },
    cancelSettingDialog() {
      this.termSettingVisible = false
      if (this.$refs.termSetting) {
        this.$refs.termSetting.resetTerms()
      }
      this.termSetting = []
    },
    // 导出doc/xls/csv
    exportTableOrganizationList() {
      return new Promise((resolve, reject) => {
        exportDataContent(
          this.exportclassifyTags,
          this.exportstorageTags,
          // this.exportlabelTags,
          this.exportregisterTags,
          this.exportusingTags,
          this.exportinput,
          this.exportTermSetting,
          this.exportLastModifiedTime,
          this.exportStartRecordNum,
          this.exportEndRecordNum,
          this.exportStartStorageSize,
          this.exportEndStorageSize,
          this.form.fileType
        )
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            console.log(blob)
            let fileName
            if (this.form.fileType === 1) {
              fileName = '表资产统计信息.xlsx'
            }
            if (this.form.fileType === 2) {
              fileName = '表资产统计信息.csv'
            }
            if (this.form.fileType === 3) {
              fileName = '表资产统计信息.doc'
            }
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.cancelDialog()
          })
          .catch((error) => {
            reject(error)
            this.cancelDialog()
          })
      })
    },
    queryDataContent(flag) {
      const lastModifiedTime = []
      if (this.lastModifiedTime && this.lastModifiedTime.length > 0) {
        lastModifiedTime[0] = parseTime(this.lastModifiedTime[0], '{y}-{m}-{d}')
        lastModifiedTime[1] = parseTime(this.lastModifiedTime[1], '{y}-{m}-{d}')
      }

      const startRecordNum = this.startRecordNum * this.recordNumUnit
      const endRecordNum = this.endRecordNum * this.recordNumUnit

      const startStorageSize = this.startStorageSize * this.storageSizeUnit
      const endStorageSize = this.endStorageSize * this.storageSizeUnit

      let usingTags = []
      for (let i = 0; i < this.usingTags.length; i++) {
        let obj = {}
        obj.type = this.usingTags[i].type
        obj.label = this.usingTags[i].label.split('(')[0]
        usingTags.push(obj)
      }
      let registerTags = []
      for (let i = 0; i < this.registerTags.length; i++) {
        let obj = {}
        obj.type = this.registerTags[i].type
        obj.label = this.registerTags[i].label.split('(')[0]
        registerTags.push(obj)
      }
      let params = {
        classifyTags: this.classifyTags,
        storageTags: this.storageTags,
        // this.labelTags,
        registerTags: registerTags,
        usingTags: usingTags,
        input: this.input,
        termSetting: this.termSetting,
        lastModifiedTime: lastModifiedTime,
        startRecordNum: startRecordNum,
        endRecordNum: endRecordNum,
        startStorageSize: startStorageSize,
        endStorageSize: endStorageSize,
        queryTable: this.queryTable,
        // 过滤列表
        objectStateStatus: this.objectStateStatus,
        productStageStatus: this.productStageStatus,
        registerStateStatus: this.registerStateStatus,
        tableProjectStatus: this.tableProjectStatus,
        tableStateStatus: this.tableStateStatus,
        tableidStatus: this.tableidStatus,
        updatePeriodStatus: this.updatePeriodStatus,
        isStandardStatus: this.isStandardStatus,
        // 分页
        pageIndex: this.pageIndex,
        pageSize: this.pageSize,
        sortName: this.sortName,
        sortOrder: this.sortOrder,
      }

      this.loading = true

      return new Promise((resolve, reject) => {
        getDataContent(params)
          .then((response) => {
            this.loading = false
            const res = response.data
            this.allDataList = res.data
            this.projectFilter = res.projectList
            this.productStageFilter = res.productStageList
            this.updatePeriodFilter = res.updatePeriodList
            this.tableData = res.data
            this.total = res.total
            this.exportclassifyTags = JSON.parse(
              JSON.stringify(this.classifyTags)
            )
            this.exportstorageTags = JSON.parse(
              JSON.stringify(this.storageTags)
            )
            this.exportregisterTags = JSON.parse(
              JSON.stringify(this.registerTags)
            )
            this.exportusingTags = JSON.parse(JSON.stringify(usingTags))
            this.exportTermSetting = JSON.parse(
              JSON.stringify(this.termSetting)
            )
            this.exportLastModifiedTime = JSON.parse(
              JSON.stringify(lastModifiedTime)
            )
            this.exportStartRecordNum = startRecordNum
            this.exportEndRecordNum = endRecordNum
            this.exportStartStorageSize = startStorageSize
            this.exportEndStorageSize = endStorageSize
            this.exportinput = this.input
            this.allFilters = []

            if (flag) {
              this.termSetting = []
            }
            resolve(response)
          })
          .catch((error) => {
            this.tableData = []
            this.total = 0
            this.pageIndex = 1
            this.allDataList = []
            reject(error)
          })
          .finally(() => {
            this.loading = false
          })
      })
    },
    extendClickShow() {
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
        this.activeDataLabelPrimaryClassify = ''
        if (this.labelPrimaryClassifyShow) {
          this.labelPrimaryClassifyShow = false
        }
        this.activeStorageLocationPrimaryClassify = ''
        if (this.storageClassifyShow) {
          this.storageClassifyShow = false
        }
        this.closeClassify(this.storageLocationPrimaryClassifyList)
        this.closeClassify(this.dataOrganizationPrimaryClassifyList)
        this.closeClassify(this.dataOrganizationSecondaryClassifyList)
        this.closeClassify(this.dataSourcePrimaryClassifyList)
        this.closeClassify(this.dataLabelPrimaryClassifyList)
      } else {
        this.extendShow = true
      }
      this.pageChange(this.pageIndex)
    },
    closeClassify(list) {
      list.forEach((v) => {
        v.classShow = true
      })
    },
    closeAllTag() {
      this.classifyTags.forEach(function (item, index, arr) {
        arr[index] = null
      })
      for (
        let i = 0;
        i < this.dataOrganizationPrimaryClassifyList.length;
        i++
      ) {
        this.organizationAllChange(
          false,
          i,
          this.dataOrganizationPrimaryClassifyList[i].label,
          this.dataOrganizationPrimaryClassifyList[i],
          'yes'
        )
      }
      this.organizationAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.organizationIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })

      for (let i = 0; i < this.dataSourcePrimaryClassifyList.length; i++) {
        this.sourceAllChange(
          false,
          i,
          this.dataSourcePrimaryClassifyList[i].label,
          'yes'
        )
      }
      this.sourceAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.sourceIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })

      this.storageTags.forEach(function (item, index, arr) {
        arr[index] = null
      })

      for (let i = 0; i < this.storageLocationPrimaryClassifyList.length; i++) {
        this.storageAllChange(
          false,
          i,
          this.storageLocationPrimaryClassifyList[i].label,
          'yes'
        )
      }
      this.storageAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.storageIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })

      if (this.labelTags) {
        this.labelTags.forEach(function (item, index, arr) {
          arr[index] = null
        })
      }

      for (let i = 0; i < this.dataLabelPrimaryClassifyList.length; i++) {
        this.labelAllChange(
          false,
          i,
          this.dataLabelPrimaryClassifyList[i].label
        )
      }
      this.labelAllChecked.forEach(function (item, index, arr) {
        arr[index] = false
      })
      this.labelIndeterminate.forEach(function (item, index, arr) {
        arr[index] = false
      })

      this.registerTags.splice(0, this.registerTags.length)
      this.usingTags.splice(0, this.usingTags.length)

      this.a = []

      this.tempA = []

      this.cancelSettingDialog()

      this.lastModifiedTime = []

      this.startRecordNum = 0
      this.endRecordNum = undefined
      this.recordNumUnit = 10000
      this.endStorageSize = undefined
      this.startStorageSize = 0

      this.storageSizeUnit = 1073741824
      this.queryTable = undefined

      this.$refs.searchContent.clear()
      this.$refs.dataTable.clearFilter()
      this.$refs.dataTable.clearSort()
      this.$refs.dataTable.clearSelection()
      this.pageIndex = 1
      this.pageSize = 20
      this.sortName = ''
      this.sortOrder = ''
      this.objectStateStatus = ''
      this.productStageStatus = ''
      this.registerStateStatus = ''
      this.tableProjectStatus = ''
      this.tableStateStatus = ''
      this.tableidStatus = ''
      this.updatePeriodStatus = ''
      this.isStandardStatus = ''
      this.input = ''
      this.usingTags = []
      this.storageTags = []
      this.classifyTags = []
      this.registerTags = []
      this.termSetting = []

      this.$nextTick(() => {
        this.queryDataContent()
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
        tag.type === 'sourceClassify'
      ) {
        this.classifyTags.splice(this.myIndexOf(this.classifyTags, tag), 1)
        // } else if (tag.type === 'label') {
        //     this.labelTags.splice(this.myIndexOf(this.labelTags, tag), 1);
      } else if (tag.type === 'storage') {
        this.storageTags.splice(this.myIndexOf(this.storageTags, tag), 1)
      } else if (tag.type === 'using') {
        this.usingTags.splice(this.myIndexOf(this.usingTags, tag), 1)
        // this.a.splice(this.a.indexOf(tag.label),1);
      } else if (tag.type === 'registerState') {
        this.registerTags.splice(this.myIndexOf(this.registerTags, tag), 1)
        // this.a.splice(this.a.indexOf(tag.label),1);
      }
      // this.pageChange(this.pageIndex);
    },
    tabOrganizationShow(tab, index, list) {
      if (!this.sourcePrimaryClassifyShow) {
        this.activeDataSourcePrimaryClassify = ''
      }
      if (!this.labelPrimaryClassifyShow) {
        this.activeDataLabelPrimaryClassify = ''
      }
      if (!this.storageClassifyShow) {
        this.activeStorageLocationPrimaryClassify = ''
      }
      if (!this.organizationPrimaryClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false
        this.organizationPrimaryClassifyShow = true
        this.isOrganizationIndex = true
        this.organizationSecondClassifyShow = false
        this.dataOrganizationSecondaryClassifyList.forEach((v) => {
          v.classShow = true
        })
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
    tabOrganizationShowSecond(tab, index, list) {
      if (!this.organizationSecondClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false
        this.organizationSecondClassifyShow = true
        this.isOrganizationIndex = true
      } else {
        if (this.isOrganizationIndex) {
          list[index].classShow = true
          this.organizationSecondClassifyShow = false
        } else {
          list.forEach((v) => {
            v.classShow = true
          })
          list[index].classShow = false
          this.organizationSecondClassifyShow = true
          this.isOrganizationIndex = true
        }
      }
    },
    tabSourceShow(tab, index, list) {
      if (!this.organizationPrimaryClassifyShow) {
        this.activeDataOrganizationPrimaryClassify = ''
      }
      if (!this.labelPrimaryClassifyShow) {
        this.activeDataLabelPrimaryClassify = ''
      }
      if (!this.storageClassifyShow) {
        this.activeStorageLocationPrimaryClassify = ''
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
    tabStorageShow(tab, index, list) {
      if (!this.organizationPrimaryClassifyShow) {
        this.activeDataOrganizationPrimaryClassify = ''
      }
      if (!this.sourcePrimaryClassifyShow) {
        this.activeDataSourcePrimaryClassify = ''
      }
      if (!this.labelPrimaryClassifyShow) {
        this.activeDataLabelPrimaryClassify = ''
      }
      if (!this.storageClassifyShow) {
        list.forEach((v) => {
          v.classShow = true
        })
        list[index].classShow = false

        this.storageClassifyShow = true
        this.isStorageIndex = true
      } else {
        if (this.isStorageIndex) {
          list[index].classShow = true

          this.storageClassifyShow = false
        } else {
          list.forEach((v) => {
            v.classShow = true
          })
          list[index].classShow = false

          this.storageClassifyShow = true
          this.isStorageIndex = true
        }
      }
    },
    storageAllChange(val, index, primaryClassifyCh, isCloseAllTag) {
      if (this.allStorageClassify[index].length === 0) {
        this.storageAllChecked[index] = false
        return
      }
      this.storageClassify[index] = val ? this.allStorageClassify[index] : []
      this.storageIndeterminate[index] = false
      this.addTag(
        this.storageClassify[index],
        'storage',
        'storage',
        primaryClassifyCh,
        index,
        isCloseAllTag
      )
    },
    tabLabelShow(tab, index, list) {
      if (!this.organizationPrimaryClassifyShow) {
        this.activeDataOrganizationPrimaryClassify = ''
      }
      if (!this.sourcePrimaryClassifyShow) {
        this.activeDataSourcePrimaryClassify = ''
      }
      if (!this.storageClassifyShow) {
        this.activeStorageLocationPrimaryClassify = ''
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
    labelAllChange(val, index, primaryClassifyCh) {
      if (this.allLabelClassify[index].length === 0) {
        this.labelAllChecked[index] = false
        return
      }
      this.labelClassify[index] = val ? this.allLabelClassify[index] : []
      this.labelIndeterminate[index] = false
      this.addTag(
        this.labelClassify[index],
        'label',
        'dataLabelClassify',
        primaryClassifyCh,
        index
      )
    },
    organizationAllChange(
      val,
      index,
      primaryClassifyCh,
      firstItem,
      isCloseAllTag
    ) {
      // if (this.allOrganizationClassify[index].length === 0) {
      //     let obj = new Object();
      //     obj.mainClassify = "dataOrganizationClassify";
      //     obj.primaryClassifyCh = primaryClassifyCh.split('(')[0];
      //     obj.type = "organizationClassify";
      //     if (val) {
      //         this.organizationAllChecked[index] = true;
      //         this.classifyTags.push(obj);
      //     } else {
      //         this.handleClose(obj);
      //     }
      //     return;
      // }
      // this.organizationClassify[index] = val ? this.allOrganizationClassify[index] : [];
      // this.organizationIndeterminate[index] = false;
      // this.addTag(this.organizationClassify[index], 'organizationClassify', 'dataOrganizationClassify', primaryClassifyCh, index)

      console.log('organizationAllChange=======', val)
      console.log('index=======================', index)
      console.log('primaryClassifyCh===========', primaryClassifyCh)
      console.log('firstItem===================', firstItem)
      // 原始库、主题库
      if (
        (firstItem.value == 'JZCODEGASJZZFL01' ||
          firstItem.value == 'JZCODEGASJZZFL03' ||
          firstItem.value == 'JZCODEJZSJZZFL01' ||
          firstItem.value == 'JZCODEJZSJZZFL03') &&
        this.dataOrganizationSecondaryClassifyList != null
      ) {
        this.dataOrganizationSecondaryClassifyList.forEach((secondItem) => {
          this.$set(secondItem, 'selected', val)
          this.organizationAllChangeSecond(
            val,
            secondItem,
            firstItem,
            index,
            isCloseAllTag
          )
        })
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
        index,
        isCloseAllTag
      )
    },
    organizationAllChangeSecond(
      val,
      secondItem,
      firstItem,
      index,
      isCloseAllTag
    ) {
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
      console.log('twoOrganizationAllChange=== val', val)
      console.log('twoOrganizationAllChange=== secondItem', secondItem)
      console.log('twoOrganizationAllChange=== firstItem', firstItem)
      console.log('classifyTags', this.classifyTags)
      if (val) {
        if (secondItem.children == undefined) {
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
                threeLevelClassfyCh: childrenItem.label.split('(')[0],
              })
              secondItem.checkList.push(childrenItem)
            }
          })
        }
        this.$set(secondItem, 'indeterminate', false)
        this.$set(secondItem, 'selected', true)
      } else {
        this.classifyTags = this.classifyTags.filter((tagItem) => {
          if (tagItem == null) {
            return false
          }
          // 针对主题库 二级三级都有的情况
          if (secondItem.children === undefined) {
            return !(
              secondItem.label == tagItem.label &&
              tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
            )
          }
          return !secondItem.children.some((childrenItem) => {
            if (childrenItem == null) {
              return false
            }
            return (
              childrenItem.label == tagItem.label &&
              tagItem.secondaryClassifyCh == secondItem.label.split('(')[0]
            )
          })
        })
        secondItem.indeterminate = false
        secondItem.selected = false
        secondItem.checkList = []
      }
      if (isCloseAllTag != 'yes') {
        this.pageChange(this.pageIndex)
      }
    },
    // 三级多选
    addTagThree(val, secondItem, firstItem) {
      console.log('addTagThree===val', val)
      console.log('addTagThree===secondItem', secondItem)
      console.log('addTagThree===firstItem', firstItem)
      console.log('classifyTags', this.classifyTags)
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
            threeLevelClassfyCh: item.label.split('(')[0],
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
      this.pageChange(this.pageIndex)
    },
    sourceAllChange(val, index, primaryClassifyCh, isCloseAllTag) {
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
        index,
        isCloseAllTag
      )
    },
    addTag(val, type, mainClassify, primaryClassifyCh, index, isCloseAllTag) {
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
      if (type === 'storage') {
        tag = val
          .concat(this.tempStorageClassify[index])
          .filter(function (v, i, arr) {
            return arr.indexOf(v) === arr.lastIndexOf(v)
          })
        this.tempStorageClassify[index] = val
        this.storageAllChecked[index] =
          checkedCount === this.allStorageClassify[index].length
        this.storageIndeterminate[index] =
          checkedCount > 0 &&
          checkedCount < this.allStorageClassify[index].length
      }
      if (type === 'label') {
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
      if (type === 'using' || type === 'registerState') {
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
          type === 'storage'
          // || type === 'label'
        ) {
          obj.mainClassify = mainClassify
          obj.primaryClassifyCh = primaryClassifyCh.split('(')[0]
          if (tag[i].split(')(').length > 1) {
            obj.secondaryClassifyCh = tag[i].split(')(')[0] + ')'
          } else {
            obj.secondaryClassifyCh = tag[i].split('(')[0]
          }
          if (type === 'organizationClassify' || type === 'sourceClassify') {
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
          } else if (type === 'storage') {
            if (this.storageTags.length === 0) {
              flag = true
            }
            for (let j = 0; j < this.storageTags.length; j++) {
              let current = this.storageTags[j]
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
              this.storageTags.push(obj)
            } else {
              this.handleClose(obj)
            }
          }
          // else if (type === 'label') {
          //     if (this.labelTags.length === 0) {
          //         flag = true;
          //     }
          //     for (let j = 0; j < this.labelTags.length; j++) {
          //         let current = this.labelTags[j];
          //         flag = false;
          //         for (let key in current) {
          //             if (obj[key] !== current[key]) {
          //                 flag = true;
          //                 break;
          //             }
          //         }
          //         if (!flag) {
          //             break;
          //         }
          //     }
          //     if (flag) {
          //         this.labelTags.push(obj);
          //     } else {
          //         this.handleClose(obj);
          //     }
          // }
        } else if (type === 'using') {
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
        } else if (type === 'registerState') {
          if (this.registerTags.length === 0) {
            flag = true
          }
          for (let j = 0; j < this.registerTags.length; j++) {
            let current = this.registerTags[j]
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
            this.registerTags.push(obj)
          } else {
            this.handleClose(obj)
          }
        }
      }
      if (isCloseAllTag != 'yes') {
        this.pageChange(this.pageIndex)
      }
    },
    async getStorageLocationClassify() {
      await this.getStorageNum()
      for (let i = 0; i < this.storageLocationPrimaryClassifyList.length; i++) {
        this.allStorageClassify[i] = []
        this.storageClassify[i] = []
        this.tempStorageClassify[i] = []
        await this.getSecondaryList(
          'storage',
          this.storageLocationPrimaryClassifyList[i].value,
          i,
          this.storageLocationSecondaryClassifyList,
          this.allStorageClassify,
          this.dataAllStorageSecondaryClassifyList
        )
      }
    },
    getStorageNum() {
      return new Promise((resolve, reject) => {
        getStorageNum()
          .then((response) => {
            resolve(response)
            this.storageLocationPrimaryClassifyList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataLabelClassify(primaryClassifyCh) {
      let _this = this
      return new Promise((resolve, reject) => {
        getLabelNum()
          .then((response) => {
            resolve(response)
            let status = response.status
            if (status === 1) {
              this.dataLabelPrimaryClassifyList = response.data
              // this.activeDataLabelPrimaryClassify = this.dataLabelPrimaryClassifyList[0].value;
              for (
                let i = 0;
                i < _this.dataLabelPrimaryClassifyList.length;
                i++
              ) {
                _this.allLabelClassify[i] = []
                _this.labelClassify[i] = []
                _this.tempLabelClassify[i] = []
                if (
                  _this.dataLabelPrimaryClassifyList[i].label.split('(')[0] ===
                  primaryClassifyCh
                ) {
                  _this.promiseList.push(
                    _this.getSecondaryList(
                      'label',
                      _this.dataLabelPrimaryClassifyList[i].value,
                      i,
                      _this.dataLabelSecondaryClassifyList,
                      _this.allLabelClassify,
                      _this.dataAllLabelSecondaryClassifyList
                    )
                  )
                } else {
                  _this.getSecondaryList(
                    'label',
                    _this.dataLabelPrimaryClassifyList[i].value,
                    i,
                    _this.dataLabelSecondaryClassifyList,
                    _this.allLabelClassify,
                    _this.dataAllLabelSecondaryClassifyList
                  )
                }
              }
            } else {
              this.sendMessage('获取标签数量报错' + response.message, 'error')
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getSourceStateNum() {
      return new Promise((resolve, reject) => {
        getSourceStateNum()
          .then((response) => {
            resolve(response)
            const result = response.data
            for (let i = 0; i < result.length; i++) {
              this.sourceStateNum[result[i].VALUE] = result[i].LABEL
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    tabStorageLocationClick(tab) {
      this.storageIndex = tab.index
      if (!this.isStorageIndex) {
        this.tabStorageShow(
          null,
          tab.index,
          this.storageLocationPrimaryClassifyList
        )
      }

      this.storageLocationSecondaryClassifyList =
        this.dataAllStorageSecondaryClassifyList[tab.index]
    },
    tabLabelClick(tab, event) {
      this.labelIndex = tab.index
      if (!this.isLabelIndex) {
        this.tabLabelShow(null, tab.index, this.dataLabelPrimaryClassifyList)
      }
      this.dataLabelSecondaryClassifyList =
        this.dataAllLabelSecondaryClassifyList[tab.index]
    },
    organizationArrowResume() {
      this.isOrganizationIndex = false
    },
    storageArrowResume() {
      this.isStorageIndex = false
    },
    labelArrowResume(activeName, oldActivename) {
      this.isLabelIndex = false
    },
    sourceArrowResume() {
      this.isSourceIndex = false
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
    getSecondaryList(type, value, i, list, classify, allSecList) {
      if (
        type === 'dataOrganizationClassify' ||
        type === 'dataSourceClassify'
      ) {
        return new Promise((resolve, reject) => {
          getSecondaryClassifyDataList(type, value, 'no')
            .then((response) => {
              resolve(response)
              if (i === 0 || i === 2) {
                list = response.data
                response.data.forEach((v) => {
                  v.classShow = true
                })
              }
              allSecList[i] = response.data
              response.data.forEach((v) => {
                classify[i].push(v.label)
                if (
                  value == 'JZCODEGASJZZFL01' ||
                  value == 'JZCODEGASJZZFL03' ||
                  value == 'JZCODEJZSJZZFL01' ||
                  value == 'JZCODEJZSJZZFL03'
                ) {
                  let isIndeterminate = v.label.includes(
                    this.$route.query.clickSecondaryClassifyCh
                  )
                    ? true
                    : false
                  this.$set(v, 'indeterminate', isIndeterminate)
                  this.$set(v, 'selected', false)
                  this.$set(v, 'checkList', []) // 所选的三级数据
                }
              })

              // 原始库（JZCODEGASJZZFL01）有三级
              if (
                type === 'dataOrganizationClassify' &&
                (value == 'JZCODEGASJZZFL01' ||
                  value == 'JZCODEGASJZZFL03' ||
                  value == 'JZCODEJZSJZZFL01' ||
                  value == 'JZCODEJZSJZZFL03')
              ) {
                for (let j = 0; j < allSecList[i].length; j++) {
                  this.getThreeLevelList(
                    'dataOrganizationClassify',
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
      } else if (type === 'storage') {
        return new Promise((resolve, reject) => {
          getStorageLocationSecondaryClassifyDataList(value)
            .then((response) => {
              resolve(response)
              if (i === 0) {
                list = response.data
              }
              allSecList[i] = response.data
              response.data.forEach((v) => {
                classify[i].push(v.label)
              })
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    //获取原始库的三级分类信息(目前只有原始库有三级信息)
    getThreeLevelList(type, value, arr) {
      return new Promise((resolve, reject) => {
        getSecondaryClassifyDataList(type, value, 'yes')
          .then((response) => {
            resolve(response)
            response.data.forEach((v, i) => {
              v.classShow = true
              v.indeterminate = false
            })
            this.$set(arr, 'children', response.data || [])
            console.log('三级数据===', response.data)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getAllOrganizationClassify(primaryClassifyCh) {
      return new Promise((resolve, reject) => {
        getPrimaryClassifyDataList('dataOrganizationClassify')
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

            for (
              let i = 0;
              i < this.dataOrganizationPrimaryClassifyList.length;
              i++
            ) {
              if (
                this.dataOrganizationPrimaryClassifyList[i].label.split(
                  '('
                )[0] === primaryClassifyCh
              ) {
                this.promiseList.push(
                  this.getSecondaryList(
                    'dataOrganizationClassify',
                    this.dataOrganizationPrimaryClassifyList[i].value,
                    i,
                    this.dataOrganizationSecondaryClassifyList,
                    this.allOrganizationClassify,
                    this.dataAllOrganizationSecondaryClassifyList
                  )
                )
              } else {
                this.getSecondaryList(
                  'dataOrganizationClassify',
                  this.dataOrganizationPrimaryClassifyList[i].value,
                  i,
                  this.dataOrganizationSecondaryClassifyList,
                  this.allOrganizationClassify,
                  this.dataAllOrganizationSecondaryClassifyList
                )
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    tabSourceClick(tab, event) {
      this.sourceIndex = tab.index
      if (!this.isSourceIndex) {
        this.tabSourceShow(null, tab.index, this.dataSourcePrimaryClassifyList)
      }

      this.dataSourceSecondaryClassifyList =
        this.dataAllSourceSecondaryClassifyList[tab.index]
    },
    getAllSourceClassify(primaryClassifyCh) {
      return new Promise((resolve, reject) => {
        getPrimaryClassifyDataList('dataSourceClassify')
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
              if (
                this.dataSourcePrimaryClassifyList[i].label.split('(')[0] ===
                primaryClassifyCh
              ) {
                this.promiseList.push(
                  this.getSecondaryList(
                    'dataSourceClassify',
                    this.dataSourcePrimaryClassifyList[i].value,
                    i,
                    this.dataSourceSecondaryClassifyList,
                    this.allSourceClassify,
                    this.dataAllSourceSecondaryClassifyList
                  )
                )
              } else {
                this.getSecondaryList(
                  'dataSourceClassify',
                  this.dataSourcePrimaryClassifyList[i].value,
                  i,
                  this.dataSourceSecondaryClassifyList,
                  this.allSourceClassify,
                  this.dataAllSourceSecondaryClassifyList
                )
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    async getParams() {
      let mainClassify = ''
      let primaryClassifyCh = ''
      let secondaryValue = ''
      let threeLevelClassfyCh = ''
      let label = ''
      let tableNameEn = ''
      let jumpFlag = this.$route.query.jumpFlag || ''
      if (jumpFlag == 'register') {
        let fromRegisterParams = JSON.parse(
          sessionStorage.getItem('fromRegisterParams')
        )
        if (fromRegisterParams) {
          mainClassify = fromRegisterParams.clickMainClassify
          primaryClassifyCh = fromRegisterParams.clickPrimaryClassifyCh
          secondaryValue = fromRegisterParams.clickSecondaryClassifyCh
          tableNameEn = fromRegisterParams.tableNameEn
        }
      } else {
        mainClassify = this.$route.query.clickMainClassify
        primaryClassifyCh = this.$route.query.clickPrimaryClassifyCh
        secondaryValue = this.$route.query.clickSecondaryClassifyCh
        threeLevelClassfyCh = this.$route.query.clickThreeClassifyCh
        label = this.$route.query.label
        tableNameEn = this.$route.query.tableNameEn
      }

      let result = await Promise.all(this.promiseList)
      // const liveValue = this.$route.query.liveType
      if (mainClassify != null) {
        let obj = {}
        obj.mainClassify = mainClassify
        obj.primaryClassifyCh = primaryClassifyCh
        obj.secondaryClassifyCh = secondaryValue
        if (label != null && label != '') {
          obj.label = label
        } else {
          if (secondaryValue) {
            obj.label = secondaryValue
          }
        }
        let a = []
        a[0] = obj.label
        if (mainClassify === 'dataOrganizationClassify') {
          obj.type = 'organizationClassify'
          for (
            let i = 0;
            i < this.dataOrganizationPrimaryClassifyList.length;
            i++
          ) {
            if (
              primaryClassifyCh ===
              this.dataOrganizationPrimaryClassifyList[i].label.split('(')[0]
            ) {
              if (!secondaryValue) {
                this.organizationAllChange(
                  true,
                  i,
                  primaryClassifyCh,
                  this.dataOrganizationPrimaryClassifyList[i]
                )
                break
              }
              for (let j = 0; j < this.allOrganizationClassify[i].length; j++) {
                if (
                  secondaryValue ===
                  this.allOrganizationClassify[i][j].split('(')[0]
                ) {
                  this.organizationClassify[i].push(
                    this.allOrganizationClassify[i][j]
                  )
                  this.addTag(
                    a,
                    'organizationClassify',
                    mainClassify,
                    primaryClassifyCh,
                    i
                  )
                  break
                }
              }
              break
            }
          }
          if (threeLevelClassfyCh != null && threeLevelClassfyCh != '') {
            obj.threeLevelClassfyCh = threeLevelClassfyCh
            this.classifyTags.push(obj)
          }
        } else if (mainClassify === 'dataSourceClassify') {
          this.extendClickShow()
          obj.type = 'sourceClassify'
          for (let i = 0; i < this.dataSourcePrimaryClassifyList.length; i++) {
            if (
              primaryClassifyCh ===
              this.dataSourcePrimaryClassifyList[i].label.split('(')[0]
            ) {
              if (!secondaryValue) {
                this.sourceAllChange(true, i, primaryClassifyCh)
                break
              }
              for (let j = 0; j < this.allSourceClassify[i].length; j++) {
                if (
                  secondaryValue === this.allSourceClassify[i][j].split('(')[0]
                ) {
                  this.sourceClassify[i].push(this.allSourceClassify[i][j])
                  this.addTag(
                    a,
                    'sourceClassify',
                    mainClassify,
                    primaryClassifyCh,
                    i
                  )
                  break
                }
              }
              break
            }
          }
        } else if (mainClassify === 'storage') {
          let obj = new Object()
          obj.tableType = primaryClassifyCh
          obj.projectName = secondaryValue
          obj.tableName = tableNameEn
          this.queryTable = obj
        } else if (mainClassify === 'dataLabelClassify') {
          this.extendClickShow()
          obj.type = 'label'
          for (let i = 0; i < this.dataLabelPrimaryClassifyList.length; i++) {
            if (
              primaryClassifyCh ===
              this.dataLabelPrimaryClassifyList[i].label.split('(')[0]
            ) {
              if (!secondaryValue) {
                this.labelAllChange(true, i, primaryClassifyCh)
                break
              }
              for (let j = 0; j < this.allLabelClassify[i].length; j++) {
                if (
                  secondaryValue === this.allLabelClassify[i][j].split('(')[0]
                ) {
                  this.labelClassify[i].push(this.allLabelClassify[i][j])
                  this.addTag(a, 'label', mainClassify, primaryClassifyCh, i)
                  break
                }
              }
              break
            }
          }
        }
        this.clickMainClassify = mainClassify
        this.dataDirectoryChange(primaryClassifyCh, secondaryValue)
        this.clickPrimaryClassifyCh = primaryClassifyCh
        if (secondaryValue != null && secondaryValue !== '') {
          this.clickSecondaryClassifyCh = secondaryValue
        }
      }
      let paramsFromStandard = []
      if (tableNameEn != null && tableNameEn != '') {
        paramsFromStandard.push(tableNameEn)
      }
      this.termSetting = paramsFromStandard
      this.input = tableNameEn
      // if (liveValue != null && liveValue !== '') {
      //   this.liveSelectedValue = liveValue
      // }
      sessionStorage.removeItem('fromRegisterParams')
    },
    pageChange(pageIndex) {
      this.pageIndex = pageIndex
      this.queryDataContent()
      // this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
    },
    pageSizeChange(pageSize) {
      this.pageIndex = 1
      this.pageSize = pageSize
      this.queryDataContent()
      // this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
    },
    sortChange(column) {
      console.log(column)
      this.sortName = column.prop
      if (column.order === 'descending') {
        this.sortOrder = 'desc'
      } else if (column.order === 'ascending') {
        this.sortOrder = 'asc'
      } else {
        this.sortOrder = 'desc'
      }
      this.queryDataContent()

      // if (column.prop === "tableAllCount") {
      //     this.showDataList.sort(function (a, b) {
      //         if (column.order === 'ascending') {
      //             return a.tableAllCount - b.tableAllCount
      //         } else if (column.order === 'descending') {
      //             return b.tableAllCount - a.tableAllCount
      //         } else {
      //             return 0
      //         }
      //     })
      //     this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // }
      //
      // if (column.prop === "tableSize") {
      //     this.showDataList.sort(function (a, b) {
      //         if (column.order === 'ascending') {
      //             return a.tableSize - b.tableSize
      //         } else if (column.order === 'descending') {
      //             return b.tableSize - a.tableSize
      //         } else {
      //             return 0
      //         }
      //     })
      //     this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // }
      //
      // if (column.prop === "statisticsTimeStr") {
      //     this.showDataList.sort(function (a, b) {
      //         if (column.order === 'ascending') {
      //             return new Date(a.statisticsTimeStr) - new Date(b.statisticsTimeStr)
      //         } else if (column.order === 'descending') {
      //             return new Date(b.statisticsTimeStr) - new Date(a.statisticsTimeStr)
      //         } else {
      //             return 0
      //         }
      //     })
      //     this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // }
      //
      // if (column.prop === "yesterdayCount") {
      //     this.showDataList.sort(function (a, b) {
      //         if (column.order === 'ascending') {
      //             return a.yesterdayCount - b.yesterdayCount
      //         } else if (column.order === 'descending') {
      //             return b.yesterdayCount - a.yesterdayCount
      //         } else {
      //             return 0
      //         }
      //     })
      //     this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // }
      //
      // if (column.prop === "updateDate") {
      //     this.showDataList.sort(function (a, b) {
      //         if (column.order === 'ascending') {
      //             return a.updateDate - b.updateDate
      //         } else if (column.order === 'descending') {
      //             return b.updateDate - a.updateDate
      //         } else {
      //             return 0
      //         }
      //     })
      //     this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // }
      //
      // if (column.prop === "lifeCycle") {
      //     this.showDataList.sort(function (a, b) {
      //         if (column.order === 'ascending') {
      //             if (a.lifeCycle === b.lifeCycle) {
      //                 return 0;
      //             } else if (!a.lifeCycle) {
      //                 return 1;
      //             } else if (!b.lifeCycle) {
      //                 return -1;
      //             } else if (a.lifeCycle !== '永久' && b.lifeCycle !== '永久') {
      //                 return a.lifeCycle - b.lifeCycle
      //             } else if (a.lifeCycle === '永久' && b.lifeCycle === '永久') {
      //                 return 0
      //             } else if (a.lifeCycle === '永久') {
      //                 return 1
      //             } else {
      //                 return -1
      //             }
      //         } else if (column.order === 'descending') {
      //             if (a.lifeCycle === b.lifeCycle) {
      //                 return 0;
      //             } else if (!b.lifeCycle) {
      //                 return -1
      //             } else if (!a.lifeCycle) {
      //                 return 1;
      //             } else if (a.lifeCycle !== '永久' && b.lifeCycle !== '永久') {
      //                 return b.lifeCycle - a.lifeCycle
      //             } else if (a.lifeCycle === '永久' && b.lifeCycle === '永久') {
      //                 return 0
      //             } else if (b.lifeCycle === '永久') {
      //                 return 1
      //             } else {
      //                 return -1
      //             }
      //         } else {
      //             return 0
      //         }
      //     })
      //     this.tableData = this.showDataList.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // }
    },
    initPagination() {
      //  当报错后将表格初始化
      this.pageIndex = 1
      this.pageSize = 5
      this.total = 0
      this.tableData = []
      this.allDataList = []
    },
    filterMethod(filter) {
      // let tableData = this.allDataList
      // let filters = this.allFilters;
      //
      // for (let key in filter) {
      //     filters[key] = filter[key];
      // }
      //
      // if (Array.isArray(filters.objectState)) {
      //     if (filters.objectState.length !== 0) {
      //         if (filters.objectState.length === 1) {
      //             if (filters.objectState[0] === "1") {
      //                 tableData = tableData.filter(item => item.objectState === "1" || item.objectState === "0")
      //             } else {
      //                 tableData = tableData.filter(item => item.objectState === filters.objectState[0])
      //             }
      //         } else if (filters.objectState.length === 2) {
      //             if (filters.objectState.indexOf("1") < 0) {
      //                 tableData = tableData.filter(item => item.objectState === filters.objectState[0]
      //                     || item.objectState === filters.objectState[1])
      //             } else if (filters.objectState[0] === "1") {
      //                 tableData = tableData.filter(item => item.objectState === "1" || item.objectState === "0"
      //                     || item.objectState === filters.objectState[1])
      //             } else if (filters.objectState[1] === "1") {
      //                 tableData = tableData.filter(item => item.objectState === "1" || item.objectState === "0"
      //                     || item.objectState === filters.objectState[0])
      //             }
      //         }
      //     }
      // }
      //
      // if (Array.isArray(filters.updateType)) {
      //     if (filters.updateType.length !== 0) {
      //         tableData = tableData.filter(item => filters.updateType.indexOf(item.updateType) > -1)
      //     }
      // }
      //
      // if (Array.isArray(filters.tableState)) {
      //     if (filters.tableState.length !== 0) {
      //         tableData = tableData.filter(item => filters.tableState.indexOf(item.tableState) > -1)
      //     }
      // }
      //
      // if (Array.isArray(filters.tableProject)) {
      //     if (filters.tableProject.length !== 0) {
      //         tableData = tableData.filter(item => filters.tableProject.indexOf(item.tableProject) > -1)
      //     }
      // }
      //
      // if (Array.isArray(filters.productStage)) {
      //     if (filters.productStage.length !== 0) {
      //         tableData = tableData.filter(item => filters.productStage.indexOf(item.productStage) > -1)
      //     }
      // }
      //
      // if (Array.isArray(filters.updatePeriod)) {
      //     if (filters.updatePeriod.length !== 0) {
      //         tableData = tableData.filter(item => filters.updatePeriod.indexOf(item.updatePeriod) > -1)
      //     }
      // }
      //
      // if (Array.isArray(filters.registerState)) {
      //     if (filters.registerState.length !== 0) {
      //         tableData = tableData.filter(item => filters.registerState.indexOf(item.registerState) > -1)
      //     }
      // }
      //
      // if (Array.isArray(filters.tableid)) {
      //     if (filters.tableid.length !== 0) {
      //         if (filters.tableid.length !== 2) {
      //             tableData = tableData.filter(item => (item.tableid === null ? 'false' : 'true') === filters.tableid[0])
      //         }
      //     }
      // }
      //
      // this.showDataList = tableData
      // this.tableData = tableData.slice((this.pageIndex - 1) * this.pageSize, (this.pageIndex) * this.pageSize)
      // this.total = tableData.length
      // this.pageIndex = 1

      //  字段的,column-index
      let row = null
      //  选择的值,如果值为 undefined 表示查询所有
      let val = null
      for (const i in filter) {
        row = i
        val = this.transformArrayToStr(filter[i])
      }
      if (val === undefined) {
        val = ''
      }
      // 存储位置过滤项
      if (row == 'tableProject') {
        this.tableProjectStatus = val
      }
      // 协议id过滤项
      if (row == 'tableid') {
        this.tableidStatus = val
      }
      // 生产阶段过滤项
      if (row == 'productStage') {
        this.productStageStatus = val
      }
      // 下发批次过滤项
      if (row == 'updatePeriod') {
        this.updatePeriodStatus = val
      }
      // 运行状态过滤项
      if (row == 'tableState') {
        this.tableStateStatus = val
      }
      // 使用状态过滤项
      if (row == 'objectState') {
        this.objectStateStatus = val
      }
      // 注册状态过滤项
      if (row == 'registerState') {
        this.registerStateStatus = val
      }
      // 是否对标过滤项
      if (row == 'isStandard') {
        this.isStandardStatus = val
      }
      this.queryDataContent()
    },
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
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    registering(rowData) {
      let _this = this
      _this.userName = sessionStorage.getItem('userName')
      _this.userId = sessionStorage.getItem('userId')
      _this.organId = sessionStorage.getItem('organId')
      let selected = []
      if (rowData != null) {
        selected[0] = rowData
      } else {
        selected = _this.selectedRow
      }
      if (selected.length === 0) {
        _this.$message({
          message: '请选择记录',
          type: 'error',
        })
        return
      }
      let TABLE = []
      let TABLEID = []
      let str = ''
      for (let i = 0; i < selected.length; i++) {
        let obj = new Object()
        if (selected[i].tableid == null) {
          if (i !== 0) {
            str += ','
          }
          str += selected[i].tableNameEn
        } else if (
          selected[i].registerState === '1' ||
          selected[i].registerState === '2'
        ) {
          _this.$message({
            message: '勾选项中含有已注册或在审批中',
            type: 'warning',
          })
          return
        } else if (
          selected[i].registerState !== '1' &&
          selected[i].registerState !== '2'
        ) {
          if (_this.refreshRegisterState.get(selected[i].tableid) === 1) {
            _this.$message({
              message: '正在请求中，请不要频繁操作',
              type: 'error',
            })
            return
          }
          obj.tableid = selected[i].tableid
          TABLEID[i] = selected[i].tableid
          obj.tableNameEn = selected[i].tableNameEn
          obj.name = selected[i].name
          obj.objectId = selected[i].objectId
          TABLE[i] = obj
        }
      }
      if (str !== '') {
        _this.$message({
          message: str + '为临时表，不可注册',
          type: 'error',
        })
        return
      }
      if (TABLE.length === 0) {
        _this.$message({
          message: '勾选项中含有已注册或在审批中',
          type: 'warning',
        })
        return
      }
      _this.$message({
        message: '正在请求中',
        type: 'info',
      })
      for (let i = 0; i < selected.length; i++) {
        _this.refreshRegisterState.set(selected[i].tableid, 1)
      }
      let tableIdList = TABLEID
      let obj = {}
      obj.tableIdList = tableIdList
      return new Promise((resolve, reject) => {
        register(TABLE, TABLEID, _this.userName, _this.userId, _this.organId)
          .then((response) => {
            resolve(response)
            this.dataApprovals = response.data.dataApprovals
            if (this.dataApprovals) {
              _this.approvalType = 'register'
              _this.approvaldata = response.data.data
              _this.approveUrl =
                window.dataQualitySummaryDict.approvalPage +
                response.data.approvalId
              _this.approveVisible = true
            } else {
              _this.refreshData('注册成功')
            }
            for (let i = 0; i < selected.length; i++) {
              _this.refreshRegisterState.set(selected[i].tableid, 0)
            }
          })
          .catch((error) => {
            reject(error)
            for (let i = 0; i < selected.length; i++) {
              _this.refreshRegisterState.set(selected[i].tableid, 0)
            }
            const result = response.data
            for (let j = 0; j < _this.allDataList.length; j++) {
              for (let i = 0; i < result.length; i++) {
                if (result[i].tableId === _this.allDataList[j].tableid) {
                  _this.allDataList[j].registerState = result[i].approvalStatus
                  break
                }
              }
            }
          })
      })
    },
    // 注册
    async registerNew(row) {
      if (this.disabledEdit) {
        return
      }
      if (row.isStandard != '已对标') {
        this.sendMessage('请先进行数据定义操作', 'warning')
        return
      }
      let project =
        row.tableProject.split('->').length > 2
          ? row.tableProject.split('->')[2]
          : row.tableProject.split('->')[1]
      await this.getDetectId(row)
      console.log('row====', row)
      console.log('detectId====', this.detectId)
      let registerTableList = {
        tableNameEn: row.tableNameEn,
        tableNameCh: row.name,
        tableId: row.tableid,
        projectName: project,
        tableType: row.tableType,
        detectId: this.detectId,
        resourceId: row.resourceId,
        isRegistered: row.registerState,
        registerSource: 'sjzc',
      }
      let paramList = []
      paramList.push(registerTableList)
      this.$router.push({
        name: 'resourceRegister',
        query: {
          registerTableList: JSON.stringify(paramList),
        },
      })
      this.goResourceRegisterPage(paramList)
    },
    /**
     * @description: 跳转编辑页面
     * @param {Array} list 选中的数据
     * @param {Boolean} isBlank 是否新标签页
     */
    goResourceRegisterPage(list, isBlank) {
      const resourceRegisterKey = `resourceRegister_${new Date().getTime()}`
      setLocalStorageData(resourceRegisterKey, list, true)
      const path = '/dataWareHouse/ResourceRegister'
      const query = { resourceRegisterKey }
      if (isBlank) {
        const routeData = this.$router.resolve({ path, query })
        window.open(routeData.href, '_blank')
      } else {
        this.$router.push({
          name: 'resourceRegister',
          query,
        })
      }
    },
    getDetectId(row) {
      return new Promise((resolve, reject) => {
        let project = row.tableProject.split('->')[2]
        let params = {
          resourceId: row.resourceId,
          tableProject: project,
          tableNameEn: row.tableNameEn,
        }
        getDetectId(params)
          .then((response) => {
            resolve(response)
            this.detectId = response.message
          })
          .catch((error) => {
            reject(error)
            this.detectId = ''
          })
      })
    },
    editing() {
      const selected = this.selectedRow

      if (selected.length !== 1) {
        this.$message({
          message: '请选择一条记录',
          type: 'error',
        })
        return
      }
      let obj = {}
      obj.field = 'name'
      // this.rowClick(null, selected[0], obj);
      this.viewDetail(selected[0])
    },
    selectGroupChange(selection) {
      this.selectedRow = selection
      console.log('select-group-change', selection)
    },
    selectAll(selection) {
      this.selectedRow = selection
    },
    refreshData(message) {
      if (this.refreshState !== 0) {
        this.$message({
          message: '正在请求中，请不要频繁操作',
          type: 'error',
        })
        return
      }
      const selected = this.selectedRow
      if (selected.length < 1) {
        this.$message({
          message: '请选择记录更新',
          type: 'error',
        })
        return
      }
      let TABLEID = []
      for (let i = 0; i < selected.length; i++) {
        TABLEID[i] = selected[i].tableid
      }
      this.refreshState = 1
      if (!message) {
        this.sendMessage('正在刷新中', 'info')
      }
      return new Promise((resolve, reject) => {
        refreshSourceData(TABLEID)
          .then((response) => {
            resolve(response)
            let obj = response.data
            this.$message({
              message: message ? message : '刷新成功',
              type: 'success',
            })
            for (let i = 0; i < selected.length; i++) {
              for (let j = 0; j < obj.length; j++) {
                if (selected[i].tableid === obj[j].tableid) {
                  selected[i].registerState = obj[j].type.toString()
                  break
                }
              }
            }
            this.refreshState = 0
            for (let i = 0; i < this.allDataList.length; i++) {
              for (let j = 0; j < obj.length; j++) {
                if (this.allDataList[i].tableid === obj[j].tableid) {
                  this.allDataList[i].registerState = obj[j].type.toString()
                  break
                }
              }
            }
          })
          .catch((error) => {
            this.refreshState = 0
            reject(error)
          })
      })
    },
    rowClick(rowIndex, rowData, column) {
      if (rowIndex) {
        this.$refs.dataTable.toggleRowSelection(rowIndex)
        return
      }

      if (column.field === 'name') {
        // 跳转到数据资产管理页面
        let queryTableId = rowData.tableid
        let queryObjectId = rowData.objectId
        let queryTableName = rowData.tableNameEn
        let name = rowData.name
        let queryProjectName = rowData.tableProject
        if (queryProjectName != null) {
          queryProjectName = queryProjectName.split('>')[1]
        }
        let queryType = rowData.tableType
        let queryResourceId = rowData.resourceId
        let registerState = rowData.registerState

        this.$router.push({
          name: 'organizationDetail',
          query: {
            tableId: queryTableId,
            objectId: queryObjectId,
            tableNameEn: queryTableName,
            tableNameCh: name,
            tableProject: queryProjectName,
            tableType: queryType,
            resourceId: queryResourceId,
            registerState: registerState,
          },
        })
      }
    },
    viewDetail(rowData) {
      if (this.disabledQuery) {
        return
      }
      // 跳转到数据资产管理页面
      let queryTableId = rowData.tableid
      let queryObjectId = rowData.objectId
      let queryTableName = rowData.tableNameEn
      let name = rowData.name
      let queryProjectName = rowData.tableProject
      if (queryProjectName != null) {
        queryProjectName = queryProjectName.split('>')[2]
      }
      let queryType = rowData.tableType
      let queryResourceId = rowData.resourceId
      let registerState = rowData.registerState

      this.$router.push({
        name: 'organizationDetail',
        query: {
          tableId: queryTableId,
          objectId: queryObjectId,
          tableNameEn: queryTableName,
          tableNameCh: name,
          tableProject: queryProjectName,
          tableType: queryType,
          resourceId: queryResourceId,
          registerState: registerState,
        },
      })
    },
    stateChange(state) {
      if (this.refreshState !== 0) {
        this.$message({
          message: '正在请求中，请不要频繁操作',
          type: 'error',
        })
        return
      }
      const selected = this.selectedRow
      if (selected.length < 1) {
        this.$message({
          message: '请选择记录',
          type: 'error',
        })
        return
      }
      for (let i = 0; i < selected.length; i++) {
        if (!selected[i].objectId) {
          this.$message({
            message: selected[i].tableNameEn + '不在OBJECT表中，无法停用或启用',
            type: 'error',
          })
          return
        }
        if (selected[i].objectState === state) {
          if (state === '1') {
            this.$message({
              message: selected[i].name + '已启用',
              type: 'warning',
            })
            return
          } else if (state === '-1') {
            this.$message({
              message: selected[i].name + '已停用',
              type: 'warning',
            })
            return
          }
        }
      }
      let TABLEID = []
      for (let i = 0; i < selected.length; i++) {
        TABLEID[i] = selected[i].tableid
      }
      this.refreshState = 1
      this.sendMessage('正在操作中', 'info')
      return new Promise((resolve, reject) => {
        updateObjectState(TABLEID, state)
          .then((response) => {
            resolve(response)
            this.$message({
              message: '操作成功',
              type: 'success',
            })
            for (let i = 0; i < selected.length; i++) {
              selected[i].objectState = state
            }
            this.refreshState = 0
            for (let i = 0; i < this.allDataList.length; i++) {
              for (let j = 0; j < response.data.length; j++) {
                if (this.allDataList[i].tableid === response.data[j]) {
                  this.allDataList[i].objectState = state
                  break
                }
              }
            }
          })
          .catch((error) => {
            this.refreshState = 0
            reject(error)
          })
      })
    },
    // 导出设置弹框
    openExportSetting() {
      let _this = this
      _this.dialogFormVisible = true
      _this.form.fileType = 1
      _this.title = '导出设置'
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
    // 表格中字段全选
    getAllSelect(val) {
      this.columnList = val ? this.columnListValueAll : []
      this.isIndeterminate = false
      this.$nextTick(() => {
        this.$refs.dataTable && this.$refs.dataTable.doLayout()
      })
    },
    // 过滤表格中需要显示的字段
    columnShowFilter(value) {
      let checkedCount = value.length
      this.colnumCheckAll = checkedCount === this.allColumnList.length
      this.isIndeterminate =
        checkedCount > 0 && checkedCount < this.allColumnList.length
      this.$nextTick(() => {
        this.$refs.dataTable && this.$refs.dataTable.doLayout()
      })
    },
    // 跳转数据血缘
    goToDataBloodLine(row) {
      if (this.disabledQuery) {
        return
      }
      let tempObj = {}
      tempObj.type = 'query'
      tempObj.tablename = row.tableNameEn
      tempObj.bloodtype = 'dataprocess'
      sessionStorage.setItem('queryBloodParameter', JSON.stringify(tempObj))
      this.$router.push({
        name: 'dataBloodline',
        query: {
          tab: 'oprateTab',
          tableNameEn: row.tableNameEn,
        },
      })
    },
    // 跳转质量检测
    gotoQualityTest(row) {
      if (this.disabledQuery) {
        return
      }
      let tableId = row.tableid
      let tableNameEn = row.tableNameEn
      let tableNameCh = row.name
      this.$router.push({
        name: 'task',
        query: {
          jumpType: 'tableResource',
          tableId: tableId,
          tableNameEn: tableNameEn,
          tableNameCh: tableNameCh,
        },
      })
    },
    //更新数据显示列
    saveTableOrganizationShowField() {
      let params = {
        showFieldList: this.columnList,
      }
      return new Promise((resolve, reject) => {
        saveTableOrganizationShowField(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.sendMessage('保存显示字段配置失败', 'error')
            reject(error)
          })
      })
    },
    //获取数据显示列
    getTableOrganizationShowField() {
      return new Promise((resolve, reject) => {
        getTableOrganizationShowField()
          .then((response) => {
            this.$nextTick(() => {
              if (response.data != null && response.data.length != 0) {
                this.columnList = response.data
                this.isIndeterminate =
                  this.columnList.length > 0 &&
                  this.columnList.length < this.columnListValueAll.length
                this.colnumCheckAll = this.columnList.length == 0 ? false : true
              }
            })
          })
          .catch((error) => {
            this.loading = false
            this.sendMessage('获取显示字段配置失败', 'error')
            reject(error)
          })
      })
    },
  },
  watch: {
    columnList() {
      this.saveTableOrganizationShowField()
      this.$nextTick(() => {
        this.$refs.dataTable && this.$refs.dataTable.doLayout()
      })
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    tabHeight: function () {
      return window.innerHeight
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据资产'] || []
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
.formOrganization-index {
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  overflow: auto;
}
// 筛选条件
.filter-container {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px 0 14px;
}
.formOrganization-content {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px;
}

#dataDirectoryClassifySelect {
  position: relative;
  margin-right: 3%;
  float: right;
}

#dataDirectoryClassifySelect .el-select {
  width: 160px;
  height: 30px;
}

/* 表格 */
#summaryTableByClassify {
  position: relative;
  margin-top: 10px;
  margin-bottom: 50px;
}

.summaryTablePagination {
  float: right;
  margin-top: 10px;
  margin-right: -5px;
  padding-bottom: 15px;
}

.checkbox-bar {
  border: 1px solid #c3c8d3;
  .el-col-3 {
    border-right: 1px solid #c3c8d3;
    background-color: #efeff3;
  }
  .tab-label {
    position: relative;
    height: 100%;
    padding-right: 25px;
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
</style>

<style lang="scss">
.formOrganization-index {
  .approvalPicture {
    width: 12px;
    height: 12px;
    display: inline-block;
    margin-bottom: -2px;
    background: url(../../../assets/image/tableOrganizationIndex/审批.png)
      no-repeat center;
    background-size: 100% 100%;
  }
  .control-height {
    height: 331px;
    overflow-y: scroll;
  }

  .el-message-box__status.el-icon-warning {
    color: red;
  }

  .high-dialog .el-dialog__body {
    padding: 10px 0;
  }

  .el-checkbox-group {
    margin: 5px;
    background-color: #e5f9fc;
    border: 1px solid #00c2de;
    & > .el-checkbox {
      padding: 6px 10px;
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
  .el-tabs--border-card {
    box-shadow: none;
    -webkit-box-shadow: none;
    border: none;
    .el-tabs__header {
      padding: 0;
      background-color: #ffffff;
      border-bottom: 1px solid #ffffff;
    }
    .el-tabs__content {
      padding: 0;
    }
  }
  .checkbox-bar > div:nth-of-type(1) .el-col-21 {
    border-top: none !important;
  }
  .checkbox-bar .el-col-21 {
    border-top: 1px solid rgb(220, 223, 230);
    .el-checkbox-button {
      &.is-checked {
        .el-checkbox-button__inner {
          color: #00c2de;
          border: none;
          box-shadow: none;
        }
      }
      .el-checkbox-button__inner {
        border: none;
        font-size: 14px;
        color: #595959;
        // background-color: #e5f9fc;
      }
    }
    .el-tabs__item {
      font-size: 14px;
      border: none;
      top: -4px;
    }
  }
}
</style>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.my-pointer {
  color: $mainColor;
  cursor: pointer;
}
</style>
