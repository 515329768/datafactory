<template>
  <div class="life-cycle-manage" :style="{ height: scrollerHeight }">
    <div class="filter-container mb-m">
      <!-- <div class="header-title">筛选条件</div> -->
      <div class="filter-bar">
        <el-row type="flex" align="center">
          <el-col :span="3" class="el-tabs">
            <div class="tab-label">
              <span>时间查询：</span>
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
                    >数据最后更新时间</el-row
                  >
                </el-col>
                <el-col :span="19" class="left-justfying">
                  <el-date-picker
                    :shortcuts="pickerOptions && pickerOptions.shortcuts"
                    :disabled-date="pickerOptions && pickerOptions.disabledDate"
                    :cell-class-name="
                      pickerOptions && pickerOptions.cellClassName
                    "
                    v-model="dataLastUpdateTime"
                    size="small"
                    style="width: 370px; margin-bottom: 5px"
                    type="daterange"
                    align="right"
                    unlink-panels
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    @change="dateChanged"
                  ></el-date-picker>
                </el-col>
              </el-row>
              <!--                            <el-row style="margin-top:5px; margin-bottom: 5px">-->
              <!--                                <el-col :span="3">-->
              <!--                                    <el-row style="font-size: 14px;margin-left: 20px;margin-top: 6px;color: #606266">数据最后访问时间</el-row>-->
              <!--                                </el-col>-->
              <!--                                <el-col :span="20" class="left-justfying">-->
              <!--                                    <el-date-picker-->
              <!--                                            v-model="dataLastAccessTime"-->
              <!--                                            size="small"-->
              <!--                                            style="width: 370px"-->
              <!--                                            type="daterange"-->
              <!--                                            align="right"-->
              <!--                                            unlink-panels-->
              <!--                                            range-separator="至"-->
              <!--                                            start-placeholder="开始日期"-->
              <!--                                            end-placeholder="结束日期"-->
              <!--                                            :picker-options="pickerOptions"-->
              <!--                                            @change="dateChanged">-->
              <!--                                    </el-date-picker>-->
              <!--                                </el-col>-->
              <!--                            </el-row>-->
            </div>
          </el-col>
        </el-row>

        <!--更多查询条件-->
        <div v-show="showOtherParamer">
          <el-row type="flex" align="center">
            <el-col :span="3" class="el-tabs">
              <div class="tab-label">
                <span>其他查询：</span>
              </div>
            </el-col>
            <el-col
              :span="21"
              id="tableInfoFill2"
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
                      >占用存储</el-row
                    >
                  </el-col>
                  <el-col :span="19" class="left-justfying">
                    <div class="my-input-box">
                      <el-input-number
                        @change="limitQueryCondition"
                        :controls="false"
                        size="small"
                        v-model="storgaeSizeBegin"
                        placeholder="请输入起始值"
                        style="width: 100%"
                      ></el-input-number>
                    </div>
                    <span style="margin-left: 5px; margin-right: 5px">~</span>
                    <div class="my-input-box">
                      <el-input-number
                        @change="limitQueryConditionEnd"
                        :controls="false"
                        size="small"
                        v-model="storgaeSizeEnd"
                        placeholder="请输入结束值"
                        style="width: 100%"
                      ></el-input-number>
                    </div>
                    <span style="margin-left: 5px">GB</span>
                  </el-col>
                </el-row>
                <el-row style="margin-top: 5px; margin-bottom: 5px">
                  <el-col :span="4">
                    <el-row
                      style="
                        font-size: 14px;
                        margin-left: 20px;
                        margin-top: 6px;
                        color: #606266;
                      "
                      >价值密度值</el-row
                    >
                  </el-col>
                  <el-col :span="19" class="left-justfying">
                    <div class="my-input-box">
                      <el-input-number
                        @change="limitQueryCondition"
                        :controls="false"
                        size="small"
                        v-model="valDensityBegin"
                        placeholder="请输入起始值"
                        style="width: 100%"
                      ></el-input-number>
                    </div>
                    <span style="margin-left: 5px; margin-right: 5px">~</span>
                    <div class="my-input-box">
                      <el-input-number
                        @change="limitQueryConditionEnd"
                        :controls="false"
                        size="small"
                        v-model="valDensityEnd"
                        placeholder="请输入结束值"
                        style="width: 100%"
                      ></el-input-number>
                    </div>
                    <el-popover
                      placement="right"
                      trigger="hover"
                      style="margin-left: 5px; margin-top: 1px"
                    >
                      <div>价值密度范围在0~1之间，越接近1价值越高</div>
                      <el-icon><el-icon-question /></el-icon>
                    </el-popover>
                  </el-col>
                </el-row>
                <!--                            <el-row style="margin-top:5px; margin-bottom: 5px">-->
                <!--                                <el-col :span="3">-->
                <!--                                    <el-row style="font-size: 14px;margin-left: 20px;margin-top: 6px;color: #606266">月访问次数</el-row>-->
                <!--                                </el-col>-->
                <!--                                <el-col :span="20" class="left-justfying">-->
                <!--                                    <div class="my-input-box">-->
                <!--                                        <el-input-number @change="limitQueryCondition" :controls='false' size="small" v-model="useConutOfMonthBegin" placeholder="请输入内容" style="width: 100%"></el-input-number>-->
                <!--                                    </div>-->
                <!--                                    <span style="margin-left: 5px;margin-right: 5px;">~</span>-->
                <!--                                    <div class="my-input-box">-->
                <!--                                        <el-input-number @change="limitQueryConditionEnd" :controls='false' size="small" v-model="useConutOfMonthEnd" placeholder="请输入内容" style="width: 100%"></el-input-number>-->
                <!--                                    </div>-->
                <!--                                </el-col>-->
                <!--                            </el-row>-->
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <!--收缩栏-->
      <div style="text-align: center">
        <span @click="extendClickShow($event.target)">
          <el-button v-if="extendShow" size="medium" type="text">
            收起
            <el-icon style="transform: rotate(90deg)"
              ><el-icon-d-arrow-left
            /></el-icon>
          </el-button>
          <el-button v-else size="medium" type="text">
            更多
            <el-icon style="transform: rotate(90deg)"
              ><el-icon-d-arrow-right
            /></el-icon>
          </el-button>
        </span>
      </div>
    </div>

    <div class="life-cycle-content">
      <!--搜索框相关-->
      <div class="handle-area">
        <div
          style="width: 300px; display: inline-block; vertical-align: middle"
          class="search-box"
        >
          <el-input
            size="small"
            @keyup.enter.native="searchDefinition"
            :prefix-icon="ElIconSearch"
            v-model="searchValue"
            placeholder="请输入资源名称/表名、协议名关键字"
            clearable
          ></el-input>
        </div>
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
            :disabled="disabledQuery"
            size="small"
            @click="searchDefinition()"
            >查询</el-button
          >

          <el-button
            plain
            :icon="ElIconRefresh"
            size="small"
            @click="resetDefinition()"
            >重置</el-button
          >
          <el-button
            v-show="!updateStatus"
            plain
            size="small"
            @click="updateDefinitionDecide()"
            >一键更新</el-button
          >
          <el-button
            :loading="true"
            v-show="updateStatus"
            plain
            size="small"
            :disabled="true"
            >更新中</el-button
          >
        </div>
        <div
          style="
            display: inline-block;
            margin-left: 5px;
            vertical-align: middle;
          "
        >
          <el-popover placement="right" width="435" trigger="hover">
            <div>
              一键更新说明：根据最新数据血缘关系重新计算表的价值密度值；
              默认更新所有表的价值密度，如果只想更新某几张表，则在其复选框前选中后点击更新。
            </div>
            <el-icon><el-icon-question /></el-icon>
          </el-popover>
        </div>
        <div style="display: inline-block; float: right">
          <el-popover
            placement="bottom"
            width="150"
            trigger="click"
            popper-class="control-height"
            visible-arrow="true"
          >
            <el-checkbox
              class="checkbox-div"
              :indeterminate="isIndeterminate"
              v-model="colnumCheckAll"
              @change="getAllSelect"
              >全选</el-checkbox
            >
            <el-checkbox-group
              v-model="columnListValue"
              @change="columnShowFilter"
            >
              <el-checkbox
                v-for="(item, index) in columnList"
                :label="item.value"
                :model-value="item.value"
                :key="index"
                >{{ item.label }}</el-checkbox
              >
            </el-checkbox-group>
            <el-button
              plain
              size="small"
              slot="reference"
              :icon="ElIconSetting"
              style="width: 70px"
            ></el-button>
          </el-popover>
        </div>
      </div>

      <!--表格-->
      <div class="table-div">
        <baseTable
          :showSelection="true"
          ref="myTable"
          border
          style="width: 100%"
          :height="
            extendShow ? screenTotalHeight - 457 : screenTotalHeight - 377
          "
          :columns="columns"
          :data="tableDataList"
          :pager="pager"
          :loading="loading"
          @rowClick="rowClick"
          @handleSelectionChange="handleSelectionChange"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
          @filterChange="filterChange"
          @sortChangeTable="sortChangeTable"
          @textClickHandle="textClickHandle"
        >
          <el-table-column
            slot="special_oper"
            fixed="right"
            align="center"
            label="操作"
            min-width="140"
          >
            <template slot-scope="scope">
              <div class="blue-box">
                <span
                  title="生命周期编辑"
                  :class="[
                    'el-icon-edit',
                    {
                      'my-icon': !disabledEdit,
                      'cursor-not-allow': disabledEdit,
                    },
                  ]"
                  @click="gotoLifeCycleEditDialog(scope.row)"
                ></span>
                <span
                  title="价值密度编辑"
                  :class="[
                    'el-icon-edit-outline',
                    {
                      'my-icon': !disabledEdit,
                      'cursor-not-allow': disabledEdit,
                    },
                  ]"
                  @click="gotoValueDensityDialog(scope.row)"
                ></span>

                <span
                  title="资产详情"
                  :class="[
                    'el-icon-tickets',
                    {
                      'my-icon': !disabledQuery,
                      'cursor-not-allow': disabledQuery,
                    },
                  ]"
                  @click="goToProcess(scope.row)"
                ></span>
                <span
                  title="数据血缘"
                  :class="[
                    'el-icon-share',
                    {
                      'my-icon': !disabledQuery,
                      'cursor-not-allow': disabledQuery,
                    },
                  ]"
                  @click="goToDataBloodLine(scope.row)"
                ></span>
              </div>
            </template>
          </el-table-column>
        </baseTable>
      </div>
    </div>

    <!--生命周期编辑框-->
    <el-dialog
      class="lifeCycleEdit"
      title="生命周期编辑"
      :visible.sync="lifeCycleEditDialog"
      width="650px"
    >
      <div class="mb-m">
        <div class="lifeCycleEditLeft" style="width: 540px">
          <span class="lifeCycleDialog">物理表名:</span>
          <el-input
            disabled="disabled"
            v-model="tableNameEn"
            size="small"
            style="width: 398px; margin-left: 16px; display: inline-block"
          ></el-input>
          <!--                    <span class="lifeCycleDialog">{{this.tableNameEn}}</span>-->
        </div>
      </div>
      <div class="mb-m">
        <div class="lifeCycleEditLeft">
          <span class="lifeCycleDialog">占用存储:</span>
          <el-input
            disabled="disabled"
            v-model="storageSize"
            size="small"
            style="width: 100px; margin-left: 16px; display: inline-block"
          ></el-input>
          <span class="lifeCycleDialog" style="margin-left: 5px">GB</span>
        </div>
        <div class="lifeCycleEditRight">
          <span class="lifeCycleDialog">平均日存储量:</span>
          <el-input
            disabled="disabled"
            v-model="averageDailySize"
            size="small"
            style="width: 100px; margin-left: 16px; display: inline-block"
          ></el-input>
          <span class="lifeCycleDialog" style="margin-left: 5px">GB</span>
        </div>
      </div>
      <div class="mb-m">
        <div class="lifeCycleEditLeft">
          <span class="lifeCycleDialog">分区数量:</span>
          <el-input
            disabled="disabled"
            v-model="partitionNum"
            size="small"
            style="width: 100px; margin-left: 16px; display: inline-block"
          ></el-input>
          <!--                    <span class="lifeCycleDialog">{{this.partitionNum}}</span>-->
        </div>
        <div class="lifeCycleEditRight">
          <span class="lifeCycleDialog" style="margin-left: 48px"
            >价值密度:</span
          >
          <el-input
            disabled="disabled"
            v-model="valDensity"
            size="small"
            style="width: 100px; margin-left: 16px; display: inline-block"
          ></el-input>
          <!--                    <span class="lifeCycleDialog">{{this.valDensity}}</span>-->
          <span
            style="color: #00c2de; cursor: pointer; margin-left: 5px"
            @click="gotoValueDensityDialogDetails()"
            >详情</span
          >
        </div>
      </div>
      <div class="mb-m">
        <span class="lifeCycleDialog">生命周期:</span>
        <el-select
          :disabled="lifeCycleValueEditStat"
          v-model="lifeCycleSet"
          size="mini"
          placeholder="请选择"
          style="width: 100px; margin-left: 15px"
        >
          <el-option
            v-for="item in lifeCycleValueList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <span
          v-show="lifeCycleValueApprovalStat"
          style="color: #99a9bf; padding-left: 5px"
          >审批中...</span
        >
        <div style="display: inline-block; margin-left: 5px">
          <el-popover placement="right" width="350" trigger="hover">
            <div>
              <!--注：{{platformTypeBase}}平台只支持修改{{projectType}}项目下表的生命周期-->
              注：只支持修改ODPS和HIVE项目下表的生命周期
            </div>
            <el-icon><el-icon-question /></el-icon>
          </el-popover>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button
          @click="lifeCycleEditDialog = false"
          class="organizationButton"
          >取 消</el-button
        >
        <el-button
          type="primary"
          @click="updateLifeCycle(lifeCycleSet, currentRow)"
          class="organizationButton"
          >确 定</el-button
        >
      </span>
    </el-dialog>

    <!--价值密度编辑框-->
    <el-dialog
      class="valueDensityEdit"
      title="价值密度编辑"
      :visible.sync="valueDensityDialog"
      width="650px"
    >
      <div
        :style="{
          maxHeight: scrollerHeightValueDensity,
          overflowY: 'auto',
          padding: '0px 15px 0px 0px',
        }"
      >
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog">数据信息价值</span>
            <div style="display: inline-block; margin-left: 5px">
              <el-popover placement="right" width="320" trigger="hover">
                <div>说明：只对《原始库》和《业务生产库》有效</div>
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </div>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">分子加权</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">分母加权</span>
          </div>
        </div>
        <!--横线？-->
        <div style="border-bottom: 1px solid #dcdfe6; margin-bottom: 5px"></div>

        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <el-checkbox
              :disabled="infoValueIsUseFlag"
              v-model="isExistUnstructuredData"
              style="margin-left: 20px"
              @change="getValueDensityInfoVal()"
              >存在非结构化数据</el-checkbox
            >
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog"
              >+{{ isExistUnstructuredDataNum }}</span
            >
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog"
              >+{{ isExistUnstructuredDataDen }}</span
            >
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <el-checkbox
              :disabled="infoValueIsUseFlag"
              v-model="isNeedSecondResolver"
              style="margin-left: 20px"
              @change="getValueDensityInfoVal()"
              >需要二次解析处理</el-checkbox
            >
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ isNeedSecondResolverNum }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ isNeedSecondResolverDen }}</span>
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <el-checkbox
              :disabled="infoValueIsUseFlag"
              v-model="isTextExtractProc"
              style="margin-left: 20px"
              @change="getValueDensityInfoVal()"
              >可进行文本提取处理(例:聊天记录、邮件内容等文本信息)</el-checkbox
            >
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ isTextExtractProcNum }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ isTextExtractProcDen }}</span>
          </div>
        </div>
        <br />
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog">数据应用价值</span>
            <div style="display: inline-block; margin-left: 5px">
              <el-popover placement="right" width="320" trigger="hover">
                <div>说明：从加工血缘中解析，可手动修正</div>
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </div>
            <el-button
              plain
              style="margin-left: 15px"
              @click="gotoViewDetails()"
              >查看详情</el-button
            >
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">分子加权</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">分母加权</span>
          </div>
        </div>
        <!--横线？-->
        <div style="border-bottom: 1px solid #dcdfe6; margin-bottom: 5px"></div>
        <div class="mb-m" style="margin-top: 10px">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog" style="margin-left: 34px"
              >被调用工作流:</span
            >
            <el-input-number
              :controls="false"
              @change="getValDensityAppVal"
              size="small"
              v-model="callWorkflow"
              placeholder="请输入有效数字"
              style="width: 100px; height: 30px; margin-left: 16px"
            ></el-input-number>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ callWorkflow }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ callWorkflowDen }}</span>
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog">被调用应用系统:</span>
            <el-input-number
              :controls="false"
              @change="getValDensityAppVal"
              size="small"
              v-model="callAppSys"
              placeholder="请输入有效数字"
              style="width: 100px; margin-left: 16px"
            ></el-input-number>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ callAppSys }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ callAppSysDen }}</span>
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog" style="margin-left: 48px"
              >提取主题库:</span
            >
            <el-input-number
              :controls="false"
              @change="getValDensityAppVal"
              size="small"
              v-model="extTheme"
              placeholder="请输入有效数字"
              style="width: 100px; margin-left: 16px"
            ></el-input-number>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extTheme }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extThemeDen }}</span>
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog" style="margin-left: 48px"
              >提取资源库:</span
            >
            <el-input-number
              :controls="false"
              @change="getValDensityAppVal"
              size="small"
              v-model="extResource"
              placeholder="请输入有效数字"
              style="width: 100px; margin-left: 16px"
            ></el-input-number>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extResource }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extResourceDen }}</span>
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog" style="margin-left: 48px"
              >提取要素库:</span
            >
            <el-input-number
              :controls="false"
              @change="getValDensityAppVal"
              size="small"
              v-model="extElement"
              placeholder="请输入有效数字"
              style="width: 100px; margin-left: 16px"
            ></el-input-number>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extElement }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extElementDen }}</span>
          </div>
        </div>
        <div class="mb-m">
          <div class="valueDensityEditLeft">
            <span class="lifeCycleDialog" style="margin-left: 62px"
              >提取标签:</span
            >
            <el-input-number
              :controls="false"
              @change="getValDensityAppVal"
              size="small"
              v-model="extLabel"
              placeholder="请输入有效数字"
              style="width: 100px; margin-left: 16px"
            ></el-input-number>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extLabel }}</span>
          </div>
          <div class="valueDensityEditRight">
            <span class="lifeCycleDialog">+{{ extLabelDen }}</span>
          </div>
        </div>
        <br />
        <div class="mb-m">
          <div class="valueDensityEditLeft" style="width: 500px">
            <span class="lifeCycleDialog" style>价值密度计算</span>
            <div style="display: inline-block; margin-left: 5px">
              <el-popover placement="right" width="320" trigger="hover">
                <div>
                  计算公式说明：分子加权之和/分母加权之和
                  <!--                                计算公式说明：（取值）/非零取值，0取1-->
                </div>
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </div>
          </div>
        </div>
        <!--横线？-->
        <div style="border-bottom: 1px solid #dcdfe6; margin-bottom: 5px"></div>
        <div class="mb-m" style="margin-top: 10px">
          <span class="lifeCycleDialog"
            >({{ isExistUnstructuredDataNum }}+{{ isNeedSecondResolverNum }}+{{
              isTextExtractProcNum
            }}+{{ callWorkflow }}+{{ callAppSys }}+{{ extTheme }}+{{
              extResource
            }}+{{ extElement }}+{{ extLabel }})/({{
              isExistUnstructuredDataDen
            }}+{{ isNeedSecondResolverDen }}+{{ isTextExtractProcDen }}+{{
              callWorkflowDen
            }}+{{ callAppSysDen }}+{{ extThemeDen }}+{{ extResourceDen }}+{{
              extElementDen
            }}+{{ extLabelDen }})={{ valDensity }}</span
          >
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button
          @click="valueDensityDialog = false"
          class="organizationButton"
          >取 消</el-button
        >
        <el-button
          type="primary"
          @click="setValueDensityDialog"
          class="organizationButton"
          >确 定</el-button
        >
      </span>
    </el-dialog>

    <!--审批页面-->
    <div class="my-dialog">
      <el-dialog
        title="审批页面"
        :visible.sync="approveVisible"
        style="width: 1500px; margin: 0px auto"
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
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  DArrowLeft as ElIconDArrowLeft,
  DArrowRight as ElIconDArrowRight,
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
  Setting as ElIconSetting,
} from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import { parseTime } from '@/utils/index'
import {
  getLifeCycleTableData,
  getLifeCycleTableDataFilters,
  updateAllValDensity,
  updateBatchValDensity,
  updateAllValDensityStatus,
  getValDensity,
  saveValDensity,
  updateLifeCycle,
  saveLifeCycleShowField,
  getLifeCycleShowField,
} from '@/api/tableOrganization/lifeCycleManagement'
import { updateApprovalStatus } from '@/api/tableOrganization/tableOrganizationIndex'
export default {
  data() {
    return {
      // 是否显示高级条件标志
      showOtherParamer: false,
      // 一键更新状态
      updateStatus: true,
      // 日期控件
      pickerOptions: {
        shortcuts: [
          {
            text: '一周内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 7)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '一月内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 30)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '仨月内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 90)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '半年内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 180)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
      // 数据最后更新时间
      dataLastUpdateTime: '',
      // 数据最后更新时间起始值
      dataLastUpdateTimeBegin: '',
      // 数据最后更新时间结束值
      dataLastUpdateTimeEnd: '',
      // 数据最后访问时间
      dataLastAccessTime: '',
      // 数据最后访问时间起始值
      dataLastAccessTimeBegin: '',
      // 数据最后访问时间结束值
      dataLastAccessTimeEnd: '',
      // 存储大小起始值
      storgaeSizeBegin: '',
      // 存储大小结束值
      storgaeSizeEnd: '',
      // 价值密度起始值
      valDensityBegin: '',
      // 价值密度结束值
      valDensityEnd: '',
      // 访问次数起始值
      useConutOfMonthBegin: '',
      // 访问次数结束值
      useConutOfMonthEnd: '',
      // 搜索框输入内容
      searchValue: '',
      /*表格相关*/
      // 表格列信息
      columns: [
        {
          show: true,
          prop: 'name',
          label: '数据名称',
          minWidth: '150',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableNameEn',
          label: '数据表名',
          minWidth: '150',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'organizationClassify',
          label: '组织分类',
          sortable: 'custom',
          columnKey: 'organizationClassify',
          minWidth: '115',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'platformType',
          label: '平台类型',
          sortable: 'custom',
          columnKey: 'platformType',
          minWidth: '125',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'resName',
          label: '数据源名称',
          columnKey: 'resName',
          minWidth: '130',
          align: 'left',
        },
        {
          show: true,
          prop: 'projectName',
          label: '项目名称',
          sortable: 'custom',
          columnKey: 'projectName',
          minWidth: '115',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'storageSize',
          label: '占用存储(GB)',
          sortable: 'custom',
          minWidth: '135',
          align: 'right',
        },
        // {
        //     show: true,
        //     prop: "updateType",
        //     label: "更新方式",
        //     sortable: "custom",
        //     columnKey: "updateType",
        //     filters: [],
        //     minWidth: "110"
        // },
        {
          show: true,
          prop: 'partition',
          label: '是否分区',
          sortable: 'custom',
          filters: [],
          columnKey: 'partition',
          minWidth: '115',
          align: 'left',
        },
        // {
        //   show: true,
        //   prop: "partitionNum",
        //   label: "已建分区数量",
        //   sortable: "custom",
        //   minWidth: "130",
        //   align: "right",
        // },
        {
          show: true,
          prop: 'lifeCycle',
          label: '存储周期',
          sortable: 'custom',
          columnKey: 'creator',
          minWidth: '110',
          align: 'left',
        },
        // {
        //   show: true,
        //   prop: "lastDataModifiedTime",
        //   label: "最后更新时间",
        //   sortable: "custom",
        //   minWidth: "130",
        // },
        // {
        //   show: true,
        //   prop: "lastVisitedTime",
        //   label: "最后访问时间",
        //   sortable: "custom",
        //   columnKey: "updater",
        //   minWidth: "130",
        // },
        // {
        //   show: true,
        //   prop: "useCountOfMonth",
        //   label: "月访问次数",
        //   sortable: "custom",
        //   minWidth: "115",
        //   align: "right",
        // },
        {
          show: true,
          prop: 'valDensity',
          label: '数据价值密度',
          sortable: 'custom',
          minWidth: '130',
          align: 'right',
        },
      ],
      columnListValue: [
        'organizationClassify',
        'platformType',
        'resName',
        'projectName',
        'storageSize',
        // "updateType",
        'partition',
        'partitionNum',
        'lifeCycle',
        'lastDataModifiedTime',
        'lastVisitedTime',
        'useCountOfMonth',
        'valDensity',
      ],
      columnList: [
        { value: 'organizationClassify', label: '组织分类' },
        { value: 'platformType', label: '平台类型' },
        { value: 'resName', label: '数据源名称' },
        { value: 'projectName', label: '项目名称' },
        { value: 'storageSize', label: '占用存储(GB)' },
        // {value: "updateType", label: "更新方式"},
        { value: 'partition', label: '是否分区' },
        { value: 'partitionNum', label: '已建分区数量' },
        { value: 'lifeCycle', label: '存储周期' },
        { value: 'lastDataModifiedTime', label: '最后更新时间' },
        { value: 'lastVisitedTime', label: '最后访问时间' },
        { value: 'useCountOfMonth', label: '月访问次数' },
        { value: 'valDensity', label: '数据价值密度' },
      ],
      isIndeterminate: false,
      colnumCheckAll: true,
      // 表格分页信息
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [15, 20, 30],
        total: 0,
      },
      loading: false,
      // 当前列数据
      currentRow: null,
      // 排序字段
      sortName: '',
      sortBy: '',
      // 过滤筛选字段
      // 组织分类
      organizationClassifyFilter: [],
      // 平台类型
      platformTypeFilter: [],
      // 项目名称
      projectNameFilter: [],
      // 更新方式
      updateTypeFilter: [],
      // 是否分区
      partitionFilter: [],
      // 平台类型
      platformType: '',
      platformTypeBase: window.platFormType,
      projectType: '',
      // 表格数据列表
      tableDataList: [],
      selectedRow: [],
      /*生命周期编辑框相关*/
      lifeCycleEditDialog: false,
      lifeCycleValueEditStat: true,
      lifeCycleValueApprovalStat: false,
      lifeCycleValueList: [
        {
          value: '30',
          label: '30天',
        },
        {
          value: '60',
          label: '60天',
        },
        {
          value: '90',
          label: '90天',
        },
        {
          value: '180',
          label: '180天',
        },
        {
          value: '360',
          label: '360天',
        },
        {
          value: '3600',
          label: '3600天',
        },
      ],
      // 生命周期值
      lifeCycleSet: 360,
      // 打开审批页面标志
      approveVisible: false,
      // 审批页面url
      approveUrl: '',
      approvaldata: '',
      dataApprovals: '',
      /*变量声明*/
      tableNameEn: '',
      tableNameCh: '',
      projectName: '',
      partitionNum: '',
      storageSize: '',
      averageDailySize: '',
      valDensity: '',
      /*价值密度编辑框相关*/
      // 是否显示价值密度编辑框
      valueDensityDialog: false,
      // 数据信息价值是否可选标志
      infoValueIsUseFlag: true,
      // 是否存在非结构化数据
      isExistUnstructuredData: false,
      isExistUnstructuredDataNum: 0,
      isExistUnstructuredDataDen: 0,
      // 是否需要二次解析处理
      isNeedSecondResolver: false,
      isNeedSecondResolverNum: 0,
      isNeedSecondResolverDen: 0,
      // 是否可进行文本提取处理
      isTextExtractProc: false,
      isTextExtractProcNum: 0,
      isTextExtractProcDen: 0,
      // 被调用工作流
      callWorkflow: '',
      callWorkflowDen: '',
      // 被调用应用系统
      callAppSys: '',
      callAppSysDen: '',
      // 提取主题库
      extTheme: '',
      extThemeDen: '',
      // 提取资源库
      extResource: '',
      extResourceDen: '',
      // 提取要素库
      extElement: '',
      extElementDen: '',
      // 提取标签
      extLabel: '',
      extLabelDen: '',
      // 收缩栏
      extendShow: false,
      columnListValueAll: [],
      ElIconSearch,
      ElIconRefresh,
      ElIconSetting,
    }
  },
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    baseTable: baseTable,
    ElIconQuestion,
    ElIconDArrowLeft,
    ElIconDArrowRight,
  },
  name: 'lifeCycleManagement',
  created() {},
  mounted() {
    this.initPage()
    this.columnListValueAll = this.$deepcopy(this.columnListValue)
    this.columnChange()
    this.getLifeCycleShowField()
    window.addEventListener('message', this.postMessgeListener)
  },
  methods: {
    initPage() {
      this.initData()
    },
    initData() {
      this.initParm()
      this.getUpdateStatus()
      this.getAllSourceTableDataFilters()
      this.getAllSourceTableData()
    },
    // 初始化参数值、
    initParm() {
      this.storgaeSizeBegin = undefined
      this.storgaeSizeEnd = undefined
      this.valDensityBegin = undefined
      this.valDensityEnd = undefined
      this.useConutOfMonthBegin = undefined
      this.useConutOfMonthEnd = undefined
    },
    // 初始化表格数据
    getAllSourceTableData() {
      this.loading = true
      let param = {
        input: this.searchValue,
        lastModifiedTimeBegin: this.dataLastUpdateTimeBegin,
        lastModifiedTimeEnd: this.dataLastUpdateTimeEnd,
        lastVisitedTimeBegin: this.dataLastAccessTimeBegin,
        lastVisitedTimeEnd: this.dataLastAccessTimeEnd,
        storgaeSizeBegin: this.storgaeSizeBegin,
        storgaeSizeEnd: this.storgaeSizeEnd,
        valDensityBegin: this.valDensityBegin,
        valDensityEnd: this.valDensityEnd,
        useConutOfMonthBegin: this.useConutOfMonthBegin,
        useConutOfMonthEnd: this.useConutOfMonthEnd,
        // 组织分类的 filter列表
        organizationClassifyFilterList: this.organizationClassifyFilter,
        // 平台的 filter列表
        platformTypeFilterList: this.platformTypeFilter,
        // 项目名称的 filter列表
        projectNameFilterList: this.projectNameFilter,
        // 更新方式的 filter列表
        updateTypeFilterList: this.updateTypeFilter,
        // 是否分区的 filter列表
        partitionFilterList: this.partitionFilter,
        pageNum: this.pager.pageNo,
        pageSize: this.pager.limit,
        sortName: this.sortName,
        sortBy: this.sortBy,
      }
      return new Promise((resolve, reject) => {
        getLifeCycleTableData(param)
          .then((response) => {
            resolve(response)
            this.tableDataList = response.data.pageInfoMap.rows
            this.pager.total = response.data.pageInfoMap.total
          })
          .catch((error) => {
            reject(error)
          })
          .finally(() => {
            this.loading = false
          })
      })
    },
    // 过滤表格数据
    getAllSourceTableDataFilters() {
      let param = {
        input: this.searchValue,
        lastModifiedTimeBegin: this.dataLastUpdateTimeBegin,
        lastModifiedTimeEnd: this.dataLastUpdateTimeEnd,
        lastVisitedTimeBegin: this.dataLastAccessTimeBegin,
        lastVisitedTimeEnd: this.dataLastAccessTimeEnd,
        storgaeSizeBegin: this.storgaeSizeBegin,
        storgaeSizeEnd: this.storgaeSizeEnd,
        valDensityBegin: this.valDensityBegin,
        valDensityEnd: this.valDensityEnd,
        useConutOfMonthBegin: this.useConutOfMonthBegin,
        useConutOfMonthEnd: this.useConutOfMonthEnd,
        // 组织分类的 filter列表
        organizationClassifyFilterList: this.organizationClassifyFilter,
        // 平台的 filter列表
        platformTypeFilterList: this.platformTypeFilter,
        // 项目名称的 filter列表
        projectNameFilterList: this.projectNameFilter,
        // 更新方式的 filter列表
        updateTypeFilterList: this.updateTypeFilter,
        // 是否分区的 filter列表
        partitionFilterList: this.partitionFilter,
        pageNum: this.pager.pageNo,
        pageSize: this.pager.limit,
        sortName: this.sortName,
        sortBy: this.sortBy,
      }
      return new Promise((resolve, reject) => {
        getLifeCycleTableDataFilters(param)
          .then((response) => {
            resolve(response)
            this.columns.forEach((element) => {
              if (element.columnKey) {
                if (element.columnKey == 'organizationClassify') {
                  element.filters = response.data.organizationClassifyShowList
                  // .sort(function (a,b) {
                  //     return a.text.localeCompare(b.text, 'zh');
                  // });
                } else if (element.columnKey == 'platformType') {
                  element.filters = response.data.platformTypeShowList
                  // .sort(function (a,b) {
                  //     return a.text.localeCompare(b.text, 'zh');
                  // });
                } else if (element.columnKey == 'projectName') {
                  element.filters = response.data.projectNameShowList
                  // .sort(function (a,b) {
                  //     return a.text.localeCompare(b.text, 'zh');
                  // });
                } else if (element.columnKey == 'updateType') {
                  element.filters = response.data.updateTypeShowList
                  // .sort(function (a,b) {
                  //     return a.text.localeCompare(b.text, 'zh');
                  // });
                } else if (element.columnKey == 'partition') {
                  element.filters = response.data.partitionShowList
                  // .sort(function (a,b) {
                  //     return a.text.localeCompare(b.text, 'zh');
                  // });
                }
              }
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 表格中字段全选
    getAllSelect(val) {
      this.columnListValue = val ? this.columnListValueAll : []
      this.isIndeterminate = false
      this.columnChange()
    },
    // 过滤表格中需要显示的字段
    columnShowFilter(value) {
      let checkedCount = value.length
      this.colnumCheckAll = checkedCount === this.columnList.length
      this.isIndeterminate =
        checkedCount > 0 && checkedCount < this.columnList.length
      console.log(this.columnListValue)
      this.columnChange()
    },
    columnChange() {
      for (let item of this.columns) {
        if (
          this.columnListValue.indexOf('organizationClassify') == -1 &&
          item.prop == 'organizationClassify'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('platformType') == -1 &&
          item.prop == 'platformType'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('resName') == -1 &&
          item.prop == 'resName'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('projectName') == -1 &&
          item.prop == 'projectName'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('storageSize') == -1 &&
          item.prop == 'storageSize'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('updateType') == -1 &&
          item.prop == 'updateType'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('partition') == -1 &&
          item.prop == 'partition'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('partitionNum') == -1 &&
          item.prop == 'partitionNum'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('lifeCycle') == -1 &&
          item.prop == 'lifeCycle'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('lastDataModifiedTime') == -1 &&
          item.prop == 'lastDataModifiedTime'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('lastVisitedTime') == -1 &&
          item.prop == 'lastVisitedTime'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('useCountOfMonth') == -1 &&
          item.prop == 'useCountOfMonth'
        ) {
          item.show = false
        } else if (
          this.columnListValue.indexOf('valDensity') == -1 &&
          item.prop == 'valDensity'
        ) {
          item.show = false
        } else {
          item.show = true
        }
      }
      this.$nextTick(() => {
        this.$refs.myTable.$refs.baseTable &&
          this.$refs.myTable.$refs.baseTable.doLayout()
      })
    },
    // 限制查询条件
    limitQueryCondition() {
      // let regExp = /^[0-9]*\.?[0-9]*$/;
      // let regNum = new RegExp(regExp);
      // if ( !regNum.test(this.storgaeSizeBegin) ){
      //     this.storgaeSizeBegin = undefined;
      //     this.sendMessage("请输入有效数字", 'warning');
      //     // this.$nextTick(() => {
      //     // });
      // }
      if (this.storgaeSizeBegin < 0) {
        this.$nextTick(() => {
          this.storgaeSizeBegin = undefined
        })
      }
      if (this.storgaeSizeEnd < 0) {
        this.$nextTick(() => {
          this.storgaeSizeEnd = undefined
        })
      }
      if (this.valDensityBegin < 0) {
        this.$nextTick(() => {
          this.valDensityBegin = undefined
        })
      }
      if (this.valDensityEnd < 0) {
        this.$nextTick(() => {
          this.valDensityEnd = undefined
        })
      }
      if (this.valDensityBegin > 1) {
        this.$nextTick(() => {
          this.valDensityBegin = undefined
        })
      }
      if (this.valDensityEnd > 1) {
        this.$nextTick(() => {
          this.valDensityEnd = undefined
        })
      }
      if (this.useConutOfMonthBegin < 0) {
        this.$nextTick(() => {
          this.useConutOfMonthBegin = undefined
        })
      }
      if (this.useConutOfMonthEnd < 0) {
        this.$nextTick(() => {
          this.useConutOfMonthEnd = undefined
        })
      }
    },
    limitQueryConditionEnd() {
      this.limitQueryCondition()
      if (
        parseFloat(this.storgaeSizeBegin).valueOf() >
        parseFloat(this.storgaeSizeEnd).valueOf()
      ) {
        this.$nextTick(() => {
          this.storgaeSizeEnd = undefined
          this.sendMessage('范围查询、后值要大于前值，请重新输入', 'warning')
        })
      }
      if (
        parseFloat(this.valDensityBegin).valueOf() >
        parseFloat(this.valDensityEnd).valueOf()
      ) {
        this.$nextTick(() => {
          this.valDensityEnd = undefined
          this.sendMessage('范围查询、后值要大于前值，请重新输入', 'warning')
        })
      }
      if (
        parseFloat(this.useConutOfMonthBegin).valueOf() >
        parseFloat(this.useConutOfMonthEnd).valueOf()
      ) {
        this.$nextTick(() => {
          this.useConutOfMonthEnd = undefined
          this.sendMessage('范围查询、后值要大于前值，请重新输入', 'warning')
        })
      }
    },
    // 获取一键更新状态
    getUpdateStatus() {
      return new Promise((resolve, reject) => {
        updateAllValDensityStatus()
          .then((response) => {
            resolve(response)
            if (response.data === true) {
              this.updateStatus = true
              console.log('更新状态为：' + this.updateStatus)
            } else {
              this.updateStatus = false
              console.log('更新状态为：' + this.updateStatus)
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 收缩栏
    extendClickShow() {
      if (this.extendShow) {
        this.extendShow = false
        this.showOtherParamer
          ? (this.showOtherParamer = false)
          : (this.showOtherParamer = true)
      } else {
        this.extendShow = true
        this.showOtherParamer
          ? (this.showOtherParamer = false)
          : (this.showOtherParamer = true)
      }
    },
    // 搜索方法
    searchDefinition() {
      if (this.storgaeSizeBegin == 0) {
        this.storgaeSizeBegin = ''
      }
      if (this.storgaeSizeEnd == 0) {
        this.storgaeSizeEnd = ''
      }
      if (this.valDensityBegin == 0) {
        this.valDensityBegin = ''
      }
      if (this.valDensityEnd == 0) {
        this.valDensityEnd = ''
      }
      if (this.useConutOfMonthBegin == 0) {
        this.useConutOfMonthBegin = ''
      }
      if (this.useConutOfMonthEnd == 0) {
        this.useConutOfMonthEnd = ''
      }
      this.getAllSourceTableDataFilters()
      this.getAllSourceTableData()
    },
    // 重置方法
    resetDefinition() {
      this.$refs.myTable.clearAllCondition()
      this.$nextTick(() => {
        this.searchValue = null
        this.dataLastUpdateTime = null
        this.dataLastUpdateTimeBegin = null
        this.dataLastUpdateTimeEnd = null
        this.dataLastAccessTime = null
        this.dataLastAccessTimeBegin = null
        this.dataLastAccessTimeEnd = null
        this.storgaeSizeBegin = undefined // 存储大小起始值
        this.storgaeSizeEnd = undefined // 存储大小结束值
        this.valDensityBegin = undefined // 价值密度起始值
        ;(this.valDensityEnd = undefined), // 价值密度结束值
          (this.useConutOfMonthBegin = undefined) // 访问次数起始值
        this.useConutOfMonthEnd = undefined // 访问次数结束值
        this.searchValue = null // 搜索框输入内容
        this.organizationClassifyFilter = null
        this.platformTypeFilter = null
        this.projectNameFilter = null
        this.updateTypeFilter = null
        this.partitionFilter = null
        this.pager.pageNo = 1
        this.pager.limit = 15
        this.sortName = null
        this.sortBy = null
      })
      this.$nextTick(() => {
        this.getAllSourceTableDataFilters()
        this.getAllSourceTableData()
      })
    },
    // 一键更新判断（更新全部还是更新选中）
    updateDefinitionDecide() {
      if (this.selectedRow.length == 0) {
        this.$confirm(
          '更新《所有表》的价值密度并覆盖其价值密度值，是否继续？',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            center: true,
          }
        )
          .then(() => {
            console.log('开始一键更新所有表价值密度值')
            this.updateDefinition()
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消更新',
            })
          })
      } else {
        this.$confirm(
          '更新《选中表》的价值密度并覆盖其价值密度值，是否继续？',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
            center: true,
          }
        )
          .then(() => {
            console.log('开始一键更新选中表的价值密度值')
            this.updateDefinitionBatch()
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消更新',
            })
          })
      }
    },
    // 一键更新方法
    updateDefinition() {
      this.updateStatus = true
      console.log('更新状态为：' + this.updateStatus)
      return new Promise((resolve, reject) => {
        updateAllValDensity()
          .then((response) => {
            resolve(response)
            this.messageBox()
            this.updateStatus = false
          })
          .catch((error) => {
            reject(error)
            this.updateStatus = false
          })
      })
    },
    // 批量更新方法
    updateDefinitionBatch() {
      this.updateStatus = true
      console.log('更新状态为：' + this.updateStatus)
      let param = {
        lifeCycleInfos: this.selectedRow,
      }
      return new Promise((resolve, reject) => {
        updateBatchValDensity(param)
          .then((response) => {
            resolve(response)
            for (let i = 0; i < this.selectedRow.length; i++) {
              this.selectedRow[i].valDensity = response.data[i]
            }
            this.messageBox()

            this.updateStatus = false
          })
          .catch((error) => {
            reject(error)
            this.updateStatus = false
          })
      })
    },
    messageBox() {
      this.$alert('一键更新完成', '提示', {
        confirmButtonText: '确定',
        // callback: action => {
        //     this.$message({
        //         type: 'info',
        //         message: `action: ${ action }`
        //     });
        // }
      })
    },
    // 点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.pager.pageNo = val
      console.log('点击的页数:' + val)
      this.getAllSourceTableData()
    },
    // 每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pager.limit = size
      console.log('每页的条数:' + size)
      this.getAllSourceTableData()
    },

    selectAll(selection) {
      this.selectedRow = selection
    },
    rowClick(rowIndex, rowData, column) {
      // console.log('rowIndex', rowIndex);
      // console.log('rowData', rowData);
      // console.log('column', column);
      if (rowIndex) {
        this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)
        return
      }
    },
    handleSelectionChange(row) {
      this.selectedRow = row
      console.log('select-group-change', row)
      console.log('row.lentth:' + this.selectedRow.length)
    },

    // 表格过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 组织分类
      if (row === 'organizationClassify') {
        this.organizationClassifyFilter = filters.organizationClassify
      }
      // 平台类型
      else if (row === 'platformType') {
        this.platformTypeFilter = filters.platformType
      }
      // 项目名称
      else if (row === 'projectName') {
        this.projectNameFilter = filters.projectName
      }
      // 更新方式
      else if (row === 'updateType') {
        this.updateTypeFilter = filters.updateType
      }
      // 是否分区
      else if (row === 'partition') {
        this.partitionFilter = filters.partition
      }
      this.getAllSourceTableData()
    },
    // 点击的排序的字段
    sortChangeTable(result) {
      let column = result.prop
      let order = result.order
      this.sortName = column
      this.sortBy = order
      this.getAllSourceTableData()
    },
    // 跳转生命周期编辑
    gotoLifeCycleEditDialog(row) {
      if (this.disabledEdit) {
        return
      }
      this.lifeCycleEditDialog = true
      this.currentRow = row
      this.tableNameEn = row.tableNameEn
      this.tableNameCh = row.name
      this.partitionNum = row.partitionNum
      this.storageSize = row.storageSize
      this.averageDailySize = row.averageDailySize
      this.valDensity = row.valDensity
      this.platformType = row.platformType
      this.projectName = row.projectName
      this.lifeCycleSet = row.lifeCycle
      if (this.platformTypeBase === '阿里') {
        this.projectType = 'ODPS'
      }
      if (this.platformTypeBase === '华为') {
        this.projectType = 'HIVE'
      }

      // 如果项目类型不是ODPS或HIVE则选择框禁用
      if (
        (this.platformType.toUpperCase() == 'ODPS' ||
          this.platformType.toUpperCase().includes('HIVE')) &&
        this.lifeCycleSet != '未分区'
      ) {
        this.$nextTick(() => {
          this.lifeCycleValueEditStat = false
          console.log('odps,hive:' + this.lifeCycleValueEditStat)
        })
      } else if (this.lifeCycleSet.toUpperCase() == '未分区') {
        this.$nextTick(() => {
          this.lifeCycleValueEditStat = true
          console.log('未分区:' + this.lifeCycleValueEditStat)
        })
      } else {
        this.$nextTick(() => {
          this.lifeCycleValueEditStat = true
          console.log('other:' + this.lifeCycleValueEditStat)
        })
      }
      // 生命周期审批状态
      if (row.lifeCycleStatus == 2) {
        this.$nextTick(() => {
          this.lifeCycleValueEditStat = true
          this.lifeCycleValueApprovalStat = true
        })
      } else {
        this.lifeCycleValueEditStat = false
        this.lifeCycleValueApprovalStat = false
      }
    },
    // 生命周期编辑框确定按钮
    updateLifeCycle(num, row) {
      console.log('num:' + num + ', row:' + row)
      let tempLifeCycle = this.lifeCycleSet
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
          row.platformType,
          row.platformType + '->' + row.projectName,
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
              _this.sendMessage('生命周期已修改成功', 'success')
              this.$nextTick(() => {
                row.lifeCycle = val
                console.log('lifeCycle:' + row.lifeCycle)
              })
            }
          })
          .catch((error) => {
            const result = error.response.data
            _this.operatingRow.lifeCycleStatus = result.lifeCycleStatus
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
    // 跳转价值密度详情
    gotoValueDensityDialogDetails() {
      this.gotoValueDensityDialog(this.currentRow)
    },
    // 跳转价值密度编辑
    gotoValueDensityDialog(row) {
      if (this.disabledEdit) {
        return
      }
      this.valueDensityDialog = true
      this.currentRow = row
      this.tableNameEn = row.tableNameEn
      this.tableNameCh = row.name
      this.partitionNum = row.partitionNum
      this.storageSize = row.storageSize
      this.valDensity = row.valDensity
      this.platformType = row.platformType
      this.projectName = row.projectName

      let param = {
        tableNameEn: row.tableNameEn,
        platformType: row.platformType,
        tableProject: row.projectName,
      }
      return new Promise((resolve, reject) => {
        getValDensity(param)
          .then((response) => {
            resolve(response)
            let valueDensityStatus = response.data.oldValDensity
            let valueDensityResult = response.data
            this.getValueDensity(valueDensityResult, valueDensityStatus)
          })
          .catch((error) => {
            this.dataAppDensityInit()
            reject(error)
          })
      })
    },
    // 获取价值密度
    getValueDensity(result, valueDensityStatus) {
      // 数据信息价值
      if (
        result.primaryOrganizationCh === '原始库' ||
        result.secondaryOrganizationCh === '业务生产库'
      ) {
        // 分母为1，分子取值
        this.infoValueIsUseFlag = false
        this.isExistUnstructuredDataNum = this.isExistUnstructuredData ? 1 : 0
        this.isNeedSecondResolverNum = this.isNeedSecondResolver ? 1 : 0
        this.isTextExtractProcNum = this.isTextExtractProc ? 1 : 0
        this.isExistUnstructuredDataDen = 1
        this.isNeedSecondResolverDen = 1
        this.isTextExtractProcDen = 1
        if (this.isExistUnstructuredDataNum === 1) {
          this.isExistUnstructuredData = true
        }
        if (this.isNeedSecondResolverNum === 1) {
          this.isNeedSecondResolver = true
        }
        if (this.isTextExtractProcNum === 1) {
          this.isTextExtractProc = true
        }
      } else {
        // 分母分子皆为0，且选项禁用
        this.isExistUnstructuredDataNum = 0
        this.isNeedSecondResolverNum = 0
        this.isTextExtractProcNum = 0
        this.isExistUnstructuredDataDen = 0
        this.isNeedSecondResolverDen = 0
        this.isTextExtractProcDen = 0
        this.infoValueIsUseFlag = true
      }
      // 调用工作流
      if (valueDensityStatus.workflowUsed === 0) {
        this.callWorkflow = valueDensityStatus.workflowUsed
        this.callWorkflowDen = 1
      } else {
        this.callWorkflow = valueDensityStatus.workflowUsed
        this.callWorkflowDen = valueDensityStatus.workflowUsed
      }
      // 应用系统判断
      if (valueDensityStatus.applicationUsed === 0) {
        this.callAppSys = valueDensityStatus.applicationUsed
        this.callAppSysDen = 1
      } else {
        this.callAppSys = valueDensityStatus.applicationUsed
        this.callAppSysDen = valueDensityStatus.applicationUsed
      }
      // 主题库判断
      if (valueDensityStatus.zhutikuUsed === 0) {
        this.extTheme = valueDensityStatus.zhutikuUsed
        this.extThemeDen = 1
      } else {
        this.extTheme = valueDensityStatus.zhutikuUsed
        this.extThemeDen = valueDensityStatus.zhutikuUsed
      }
      // 资源库判断
      if (valueDensityStatus.ziyuankuUsed === 0) {
        this.extResource = valueDensityStatus.ziyuankuUsed
        this.extResourceDen = 1
      } else {
        this.extResource = valueDensityStatus.ziyuankuUsed
        this.extResourceDen = valueDensityStatus.ziyuankuUsed
      }
      // 要素库判断
      if (valueDensityStatus.yaosukuUsed === 0) {
        this.extElement = valueDensityStatus.yaosukuUsed
        this.extElementDen = 1
      } else {
        this.extElement = valueDensityStatus.yaosukuUsed
        this.extElementDen = valueDensityStatus.yaosukuUsed
      }
      // 标签判断
      if (valueDensityStatus.tagUsed === 0) {
        this.extLabel = valueDensityStatus.tagUsed
        this.extLabelDen = 1
      } else {
        this.extLabel = valueDensityStatus.tagUsed
        this.extLabelDen = valueDensityStatus.tagUsed
      }
    },
    // 数据应用价值初始化
    dataAppDensityInit() {
      // 调用工作流
      this.callWorkflow = 0
      this.callWorkflowDen = 1
      // 应用系统判断
      this.callAppSys = 0
      this.callAppSysDen = 1
      // 主题库判断
      this.extTheme = 0
      this.extThemeDen = 1
      // 资源库判断
      this.extResource = 0
      this.extResourceDen = 1
      // 要素库判断
      this.extElement = 0
      this.extElementDen = 1
      // 标签判断
      this.extLabel = 0
      this.extLabelDen = 1
    },
    // 跳转查看详情（血缘影响分析）
    gotoViewDetails() {
      let tableNameEn = this.tableNameEn
      let tableNameCh = this.tableNameCh
      let tableProject = this.projectName
      let tableName = this.projectName + '.' + this.tableNameEn
      let type = this.platformType
      this.$router.push({
        name: 'impactAnalysis',
        query: {
          impactTableName: tableName,
          dataBaseType: type,
          impactTableNameCh: tableNameCh,
          goToPageFlag: '1',
        },
      })
    },
    // 跳转数据资产
    goToProcess(row) {
      if (this.disabledQuery) {
        return
      }
      try {
        let tableName = row.tableNameEn
        let tableProject = row.projectName
        let type = row.platformType
        let resourceId = row.resourceId
        this.$router.push({
          name: 'organizationDetail',
          query: {
            tableNameEn: tableName,
            tableProject: tableProject,
            tableType: type,
            resourceId: resourceId,
          },
        })
      } catch (e) {
        console.log(e)
        this.sendMessage('解析数据报错，跳转失败' + e, 'error')
      }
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
    // 价值密度编辑框确定按钮
    setValueDensityDialog() {
      // 计算价值密度
      this.calValueDensity
      let param = {
        tableNameEn: this.tableNameEn,
        platformType: this.platformType,
        tableProject: this.projectName,
        valDensity: {
          unstructedData: this.isExistUnstructuredDataNum,
          twoHandle: this.isNeedSecondResolverNum,
          textHandle: this.isTextExtractProcNum,
          workflowUsed: this.callWorkflow,
          applicationUsed: this.callAppSys,
          zhutikuUsed: this.extTheme,
          ziyuankuUsed: this.extResource,
          yaosukuUsed: this.extElement,
          tagUsed: this.extLabel,
          valDensity: this.valDensity,
        },
      }
      return new Promise((resolve, reject) => {
        saveValDensity(param)
          .then((response) => {
            resolve(response)
            this.valueDensityDialog = false

            this.$nextTick(() => {
              this.currentRow.valDensity = this.valDensity
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据信息价值
    getValueDensityInfoVal() {
      this.isExistUnstructuredDataNum = this.isExistUnstructuredData ? 1 : 0
      this.isNeedSecondResolverNum = this.isNeedSecondResolver ? 1 : 0
      this.isTextExtractProcNum = this.isTextExtractProc ? 1 : 0
      // 计算一下价值密度
      this.calValueDensity()
      console.log(
        'isExistUnstructuredDataNum:' +
          this.isExistUnstructuredDataNum +
          ', isNeedSecondResolverNum:' +
          this.isNeedSecondResolverNum +
          ', isTextExtractProcNum:' +
          this.isTextExtractProcNum
      )
    },
    // 获取数据应用价值
    getValDensityAppVal() {
      let regExp = /^[0-9]*$/
      let regNum = new RegExp(regExp)

      if (!regNum.test(this.callWorkflow)) {
        this.$nextTick(() => {
          this.callWorkflow = 0
          this.callWorkflowDen = 1
        })
        this.sendMessage('请输入整数', 'warning')
      }
      if (!regNum.test(this.callAppSys)) {
        this.$nextTick(() => {
          this.callAppSys = 0
          this.callAppSysDen = 1
        })
        this.sendMessage('请输入整数', 'warning')
      }
      if (!regNum.test(this.extTheme)) {
        this.$nextTick(() => {
          this.extTheme = 0
          this.extThemeDen = 1
        })
        this.sendMessage('请输入整数', 'warning')
      }
      if (!regNum.test(this.extResource)) {
        this.$nextTick(() => {
          this.extResource = 0
          this.extResourceDen = 1
        })
        this.sendMessage('请输入整数', 'warning')
      }
      if (!regNum.test(this.extElement)) {
        this.$nextTick(() => {
          this.extElement = 0
          this.extElementDen = 1
        })
        this.sendMessage('请输入整数', 'warning')
      }
      if (!regNum.test(this.extLabel)) {
        this.$nextTick(() => {
          this.extLabel = 0
          this.extLabelDen = 1
        })
        this.sendMessage('请输入整数', 'warning')
      }
      // 调用工作流
      if (this.callWorkflow == 0) {
        this.callWorkflowDen = 1
      } else {
        this.callWorkflowDen = this.callWorkflow
      }
      // 应用系统判断
      if (this.callAppSys == 0) {
        this.callAppSysDen = 1
      } else {
        this.callAppSysDen = this.callAppSys
      }
      // 主题库判断
      if (this.extTheme == 0) {
        this.extThemeDen = 1
      } else {
        this.extThemeDen = this.extTheme
      }
      // 资源库判断
      if (this.extResource == 0) {
        this.extResourceDen = 1
      } else {
        this.extResourceDen = this.extResource
      }
      // 要素库判断
      if (this.extElement == 0) {
        this.extElementDen = 1
      } else {
        this.extElementDen = this.extElement
      }
      // 标签判断
      if (this.extLabel == 0) {
        this.extLabelDen = 1
      } else {
        this.extLabelDen = this.extLabel
      }
      // 计算一下价值密度
      this.$nextTick(() => {
        this.calValueDensity()
      })
    },
    // 改变后的日期
    dateChanged() {
      // 数据最后更新时间
      if (
        this.dataLastUpdateTime[0] === '' ||
        this.dataLastUpdateTime[0] == null
      ) {
        this.dataLastUpdateTimeBegin = ''
      } else {
        this.dataLastUpdateTimeBegin = parseTime(
          this.dataLastUpdateTime[0],
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      }
      if (
        this.dataLastUpdateTime[1] === '' ||
        this.dataLastUpdateTime[1] == null
      ) {
        this.dataLastUpdateTimeEnd = ''
      } else {
        this.dataLastUpdateTimeEnd = parseTime(
          this.dataLastUpdateTime[1],
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      }
      // 数据最后访问时间
      if (
        this.dataLastAccessTime[0] === '' ||
        this.dataLastAccessTime[0] == null
      ) {
        this.dataLastAccessTimeBegin = ''
      } else {
        this.dataLastAccessTimeBegin = parseTime(
          this.dataLastAccessTime[0],
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      }
      if (
        this.dataLastAccessTime[1] === '' ||
        this.dataLastAccessTime[1] == null
      ) {
        this.dataLastAccessTimeEnd = ''
      } else {
        this.dataLastAccessTimeEnd = parseTime(
          this.dataLastAccessTime[1],
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      }
      console.log(
        'dataLastUpdateTimeBegin=======' + this.dataLastUpdateTimeBegin
      )
      console.log('dataLastUpdateTimeEnd=========' + this.dataLastUpdateTimeEnd)
      console.log(
        'dataLastAccessTimeBegin=======' + this.dataLastAccessTimeBegin
      )
      console.log('dataLastAccessTimeEnd=========' + this.dataLastAccessTimeEnd)
    },
    textClickHandle() {},
    // 计算价值密度
    calValueDensity() {
      let num =
        this.isExistUnstructuredDataNum -
        0 +
        (this.isNeedSecondResolverNum - 0) +
        (this.isTextExtractProcNum - 0) +
        (this.callWorkflow - 0) +
        (this.callAppSys - 0) +
        (this.extTheme - 0) +
        (this.extResource - 0) +
        (this.extElement - 0) +
        (this.extLabel - 0)
      let den =
        this.isExistUnstructuredDataDen -
        0 +
        (this.isNeedSecondResolverDen - 0) +
        (this.isTextExtractProcDen - 0) +
        (this.callWorkflowDen - 0) +
        (this.callAppSysDen - 0) +
        (this.extThemeDen - 0) +
        (this.extResourceDen - 0) +
        (this.extElementDen - 0) +
        (this.extLabelDen - 0)
      console.log('num:' + num + ', den:' + den)
      this.valDensity = num / den
      this.valDensity = parseFloat(this.valDensity).toFixed(2)
    },
    postMessgeListener(e) {
      var data = e.data
      console.log('shenpiData:')
      console.log(data)
      if (data.pageTag === 'approval' && data.action === 'cancel') {
        this.approveVisible = false
        this.approveUrl = ''
        this.sendMessage('已取消审批', 'info')
      } else if (data.pageTag === 'approval' && data.action === 'submit') {
        this.approveVisible = false
        this.approveUrl = ''
        this.lifeCycleEditDialog = false
        return new Promise((resolve, reject) => {
          updateApprovalStatus(this.dataApprovals)
            .then((response) => {
              resolve(response)
              if (this.approvalType === 'updateLifeCycle') {
                this.operatingRow.lifeCycleStatus = '2'
              }
              this.$nextTick(() => {
                this.currentRow.lifeCycle = this.lifeCycleSet
              })
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    //更新数据显示列
    saveLifeCycleShowField() {
      let params = {
        showFieldList: this.columnListValue,
      }
      return new Promise((resolve, reject) => {
        saveLifeCycleShowField(params)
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
    getLifeCycleShowField() {
      return new Promise((resolve, reject) => {
        getLifeCycleShowField()
          .then((response) => {
            this.$nextTick(() => {
              this.columnListValue = response.data
              this.isIndeterminate =
                this.columnListValue.length > 0 &&
                this.columnListValue.length < this.columnListValueAll.length
              this.colnumCheckAll =
                this.columnListValue.length == 0 ? false : true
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
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 90 + 'px'
    },
    scrollerHeightValueDensity: function () {
      return window.innerHeight - 280 + 'px'
    },
    screenTotalHeight: function () {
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
  watch: {
    columnListValue(newData, oldData) {
      this.columnChange()
      this.saveLifeCycleShowField()
      this.$nextTick(() => {
        this.$refs.myTable.$refs.baseTable &&
          this.$refs.myTable.$refs.baseTable.doLayout()
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.life-cycle-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
}
.filter-container {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px 0 14px;
}
.life-cycle-content {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px;
}

/*输入框*/
.my-input-box {
  width: 175px;
  display: inline-block;
}
/*生命周期编辑*/
.lifeCycleEditLeft {
  width: 270px;
  display: inline-block;
}
.lifeCycleEditRight {
  width: 270px;
  display: inline-block;
}
/*价值密度编辑*/
.valueDensityEditLeft {
  width: 400px;
  display: inline-block;
}
.valueDensityEditRight {
  width: 80px;
  display: inline-block;
}

/*生命周期编辑框*/
.lifeCycleDialog {
  margin-bottom: 15px;
  margin-left: 20px;
  font-size: 14px;
}
.organizationButton {
  width: 45px;
  height: 30px;
  padding: 5px 8px;
}
.search-input {
  width: 250px !important;
}
.blue-box {
  .pointer-box {
    padding: 0 5px;
    cursor: pointer;
    img {
      width: 16px;
      vertical-align: middle;
    }
  }
  .operation-icon {
    padding: 0 3px;
    font-size: 18px;
    cursor: pointer;
    color: #0da4f2;
  }
}
/*搜索条件行间距*/
/*竖线分隔线*/
.line-between {
  height: 100%;
  border-color: #e5a21e;
  border-right: solid;
  border-width: 1px;
}

.left-justfying {
  margin-left: 15px;
}

div >>> .el-tabs--border-card > .el-tabs__header .el-tabs__item.is-active {
  color: #3582ef;
}
.el-tabs--border-card > .el-tabs__header .el-tabs__item {
  border: none;
  color: #606266;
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

.filter-bar {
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
  .el-col-21 {
    border-top: 1px solid rgb(220, 223, 230);
  }
}
.filter-bar > div:nth-of-type(1) .el-col-21 {
  border-top: none !important;
}
</style>

<style lang="scss">
/*搜索框*/
.life-cycle-manage {
  .handle-area {
    padding: 10px 0px;
    .search-area {
      float: right;
      .el-input--small .el-input__inner {
        line-height: 30px;
        height: 30px;
      }
      .el-range-editor--small.el-input__inner {
        line-height: 30px;
        height: 30px;
        vertical-align: middle;
        margin: 0 5px;
        .el-range-separator {
          width: 9%;
        }
      }
      .define-search {
        display: inline-block;
        .search-input {
          width: 230px;
        }
      }
    }
  }
}
/*价值密度编辑框*/
.valueDensityEdit {
  .el-input--small .el-input__inner {
    height: 32px;
    width: 150px;
  }
  .el-dialog__body {
    padding: 20px 0px 15px 20px;
  }
}
/*生命周期编辑框*/
.lifeCycleEdit {
  .el-input--mini .el-input__inner {
    height: 32px;
  }
}
.control-height {
  .el-checkbox + .el-checkbox {
    margin-left: 0px;
    font-size: 12px;
  }
}
.el-checkbox__label {
  font-size: 12px;
}
.checkbox-div {
  padding: 0px !important;
}
.table-div td .el-checkbox {
  padding: 0px !important;
}
</style>
