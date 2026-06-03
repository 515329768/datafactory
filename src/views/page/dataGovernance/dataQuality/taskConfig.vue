<template>
  <div class="task-config">
    <div v-loading="loading" :element-loading-text="loadingText">
      <div class="config-box">
        <div class="btn-header">
          <el-button plain size="small" @click="handleFocusOn">{{
            configData.focusOn == 0 ? '重点关注' : '非重点关注'
          }}</el-button>
          <el-button plain size="small" @click="closeTab">取 消</el-button>
          <el-button type="primary" size="small" @click="saveConfig"
            >保 存</el-button
          >
        </div>
        <div class="header-title">检测目标</div>
        <el-form
          :model="configData"
          ref="targetForm"
          size="small"
          label-width="130px"
          style="margin-top: 15px"
        >
          <el-row>
            <el-col :span="8">
              <el-form-item
                label="任务名称："
                prop="taskName"
                :rules="[
                  { required: true, message: '请输入', trigger: 'blur' },
                ]"
              >
                <el-input
                  v-model="configData.taskName"
                  style="max-width: 215px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="数据中心："
                prop="dataCenter.centerId"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  v-model="configData.dataCenter"
                  value-key="centerId"
                  filterable
                  @focus.stop="getDataCenter"
                  :loading="loadingSelect"
                  placeholder
                >
                  <el-option
                    v-for="item in dataCenterList"
                    :key="item.centerId"
                    :label="item.centerName"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="数据仓库："
                prop="dataSource.resId"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  v-model="configData.dataSource"
                  value-key="resId"
                  filterable
                  @focus.stop="getDataResource"
                  :loading="loadingSelect"
                  placeholder
                >
                  <el-option
                    v-for="item in dataResourceList"
                    :key="item.resId"
                    :label="item.resName"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="数据位置："
                prop="projectInfo.projectName"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  v-model="configData.projectInfo"
                  value-key="projectName"
                  filterable
                  remote
                  :remote-method="getProject"
                  @focus.stop="getProject()"
                  :loading="loadingSelect"
                  placeholder
                >
                  <el-option
                    v-for="item in projectList"
                    :key="item.projectName"
                    :label="item.projectName"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- 存储数据（存储数据/过程数据取字段值不同） -->
            <el-col :span="8">
              <el-form-item
                v-if="configData.taskType == 'OFFLINE'"
                label="数据表名："
                prop="tableInfo.tableNameEN"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  key="OFFLINE"
                  v-model="configData.tableInfo"
                  value-key="tableNameEN"
                  filterable
                  remote
                  :remote-method="getTableName"
                  @focus.stop="getTableName()"
                  @change="getTableFields"
                  placeholder
                >
                  <el-option
                    v-for="item in tableNameList"
                    :key="item.tableNameEN"
                    :label="item.tableNameEN"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
              <!-- 过程数据 -->
              <el-form-item
                v-else
                label="数据名称："
                prop="tableInfo.tableNameCN"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  key="ONLINE"
                  v-model="configData.tableInfo"
                  value-key="tableNameCN"
                  filterable
                  remote
                  :remote-method="getTableName"
                  @focus.stop="getTableName()"
                  @change="getTableFields"
                  placeholder
                >
                  <el-option
                    v-for="item in tableNameList"
                    :key="item.tableNameCN"
                    :label="item.tableNameCN"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                :label="
                  configData.taskType == 'OFFLINE' ? '数据名称：' : '数据标识：'
                "
                >{{ configData.dataName }}</el-form-item
              >
            </el-col>
            <el-col :span="16">
              <el-form-item label="引用质量知识库：" label-width="130px">
                <el-select
                  v-model="taskCommonConfig.knowledgeId"
                  clearable
                  filterable
                  remote
                  :remote-method="getKnowledgeList"
                  @focus.stop="getKnowledgeList()"
                  @change="knowledgeChange"
                  placeholder
                >
                  <el-option
                    v-for="item in knowledgeList"
                    :key="item.knowledgeId"
                    :label="item.dataSetNameCh"
                    :value="item.knowledgeId"
                  ></el-option>
                </el-select>
                <el-button
                  size="small"
                  @click="saveOrUpdateTemplate"
                  style="margin-left: 10px"
                  >保存为模板</el-button
                >
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="是否保存异常错误数据：" label-width="200px">
                <el-radio-group v-model="configData.ifSaveErrorData">
                  <el-radio :label="true">是</el-radio>
                  <el-radio :label="false">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <div class="config-box">
        <el-tabs v-model="activeName" v-loading="loadingTab">
          <el-tab-pane label="检测指标" name="0">
            <div class="header-title">表级指标信息</div>
            <el-form :model="taskCommonConfig" size="small" label-width="150px">
              <!-- 过程数据 -->
              <div v-if="configData.taskType == 'ONLINE'">
                <div class="sub-title">
                  接入及时性指标
                  <el-popover placement="right" trigger="hover">
                    <span
                      >数据业务时间与实际的接入时间比对获得数据延迟，并与告警设置的时间比对，最后计算出数据延迟合格率。</span
                    >
                    <el-icon style="color: #999999; margin-left: 8px"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </div>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="业务时间字段：">
                      <el-select
                        v-model="taskCommonConfig.businessField"
                        filterable
                        clearable
                        @change="businessFieldChange"
                        placeholder
                      >
                        <el-option
                          v-for="item in fieldConfigList"
                          :key="item.id"
                          :label="`${item.fieldNameCh || ''}(${
                            item.fieldNameEn
                          })`"
                          :value="item.fieldNameEn"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="时间字段格式：">
                      <el-select
                        v-model="taskCommonConfig.businessFieldFormat"
                        :disabled="!taskCommonConfig.businessField"
                        placeholder
                      >
                        <el-option
                          v-for="item in timeFieldList"
                          :key="item"
                          :label="item"
                          :value="item"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="权重（系数）：">
                      <el-select
                        v-model="taskCommonConfig.businessFieldWeight"
                        :disabled="!taskCommonConfig.businessField"
                        placeholder
                      >
                        <el-option
                          v-for="item in weightList"
                          :key="item.key"
                          :label="`${item.value}（${item.key}）`"
                          :value="item.key"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <div class="sub-title">记录完整性指标</div>
                <el-form-item label="接入任务信息：">
                  <el-select
                    v-model="taskCommonConfig.etlName"
                    clearable
                    filterable
                    remote
                    :remote-method="getETLTaskInfo"
                    @focus.stop="getETLTaskInfo()"
                    @change="changeETLTask"
                    :loading="loadingSelect"
                    placeholder
                  >
                    <el-option
                      v-for="item in taskInfoList"
                      :key="item.jobName"
                      :label="item.jobName"
                      :value="item.jobName"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </div>
              <!-- 存储数据 -->
              <div v-if="configData.taskType == 'OFFLINE'">
                <div class="sub-title">
                  主键唯一性指标
                  <el-popover placement="right" trigger="hover">
                    <span
                      >单个字段去重后的数据量和检测的全量数据比对获得主键唯一性的合格率。</span
                    >
                    <el-icon style="color: #999999; margin-left: 8px"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </div>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="数据集字段：">
                      <el-select
                        v-model="taskCommonConfig.primaryKeyUnique"
                        clearable
                        @change="primaryKeyUniqueChange"
                        placeholder
                      >
                        <el-option
                          v-for="item in fieldConfigList"
                          :key="item.fieldNameEn"
                          :label="`${item.fieldNameCh || ''}(${
                            item.fieldNameEn
                          })`"
                          :value="item.fieldNameEn"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="权重：" prop="primaryKeyUniqueWeight">
                      <el-select
                        v-model="taskCommonConfig.primaryKeyUniqueWeight"
                        :disabled="!taskCommonConfig.primaryKeyUnique"
                        placeholder
                      >
                        <el-option
                          v-for="item in weightList"
                          :key="item.key"
                          :label="`${item.value}（${item.key}）`"
                          :value="item.key"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <div class="sub-title">
                  数据唯一性指标
                  <el-popover placement="right" trigger="hover">
                    <span
                      >多个字段去重后的数据量和检测的全量数据比对获得数据唯一性的合格率。</span
                    >
                    <el-icon style="color: #999999; margin-left: 8px"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </div>
                <el-row>
                  <el-col :span="16">
                    <el-form-item label="数据集字段：">
                      <el-select
                        v-model="taskCommonConfig.dataUniqueFields"
                        multiple
                        @change="dataUniqueFieldsChange"
                        placeholder
                        style="width: calc(100% - 100px); margin-right: 10px"
                      >
                        <el-option
                          v-for="item in fieldConfigList"
                          :key="item.fieldNameEn"
                          :label="`${item.fieldNameCh || ''}(${
                            item.fieldNameEn
                          })`"
                          :value="item.fieldNameEn"
                        ></el-option>
                      </el-select>
                      <el-button size="small" @click="dataUniqueFieldsClear"
                        >清空</el-button
                      >
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item
                      label="权重（系数）："
                      prop="dataUniqueWeight"
                    >
                      <el-select
                        v-model="taskCommonConfig.dataUniqueWeight"
                        :disabled="
                          !taskCommonConfig.dataUniqueFields ||
                          taskCommonConfig.dataUniqueFields.length == 0
                        "
                        placeholder
                      >
                        <el-option
                          v-for="item in weightList"
                          :key="item.key"
                          :label="`${item.value}（${item.key}）`"
                          :value="item.key"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <div class="sub-title">更新及时性指标</div>

                <update-sec
                  :update-real-times="taskCommonConfig.updateRealTimes"
                  :field-config-list="fieldConfigList"
                ></update-sec>
              </div>
            </el-form>
          </el-tab-pane>
          <el-tab-pane
            label="调度配置"
            name="1"
            v-if="configData.taskType == 'OFFLINE'"
          >
            <el-form
              :model="taskTrigger"
              ref="triggerForm"
              class="dispatch-form"
              size="small"
              label-width="130px"
            >
              <el-form-item
                label="任务执行周期："
                prop="scheduleType"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-radio-group v-model="taskTrigger.scheduleType">
                  <el-row>
                    <el-radio label="immediate">立即执行，只执行一次</el-radio>
                  </el-row>
                  <el-radio label="cron" class="radioName">
                    <span>定时定期：</span>
                    <el-time-select
                      :start="
                        { start: '00:00', step: '00:15', end: '24:00' } &&
                        { start: '00:00', step: '00:15', end: '24:00' }.start
                      "
                      :end="
                        { start: '00:00', step: '00:15', end: '24:00' } &&
                        { start: '00:00', step: '00:15', end: '24:00' }.end
                      "
                      :step="
                        { start: '00:00', step: '00:15', end: '24:00' } &&
                        { start: '00:00', step: '00:15', end: '24:00' }.step
                      "
                      :min-time="
                        { start: '00:00', step: '00:15', end: '24:00' } &&
                        { start: '00:00', step: '00:15', end: '24:00' }.minTime
                      "
                      :max-time="
                        { start: '00:00', step: '00:15', end: '24:00' } &&
                        { start: '00:00', step: '00:15', end: '24:00' }.maxTime
                      "
                      v-model="taskTrigger.time"
                      :disabled="taskTrigger.scheduleType == 'immediate'"
                      placeholder="选择时间"
                    ></el-time-select>
                    <span>后检测，间隔</span>
                    <el-input-number
                      v-model="taskTrigger.interval"
                      :disabled="taskTrigger.scheduleType == 'immediate'"
                      :controls="false"
                    ></el-input-number>
                    <el-select
                      v-model="taskTrigger.unit"
                      :disabled="taskTrigger.scheduleType == 'immediate'"
                      placeholder="请选择周期单位"
                      style="width: 140px; margin-left: 5px"
                    >
                      <el-option label="月" value="month"></el-option>
                      <el-option label="日" value="day"></el-option>
                    </el-select>
                    <span>执行一次</span>
                  </el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                label="检测范围："
                prop="detectType"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-radio-group v-model="taskTrigger.detectType">
                  <el-row>
                    <el-radio label="all">全表检测</el-radio>
                  </el-row>
                  <el-row>
                    <el-radio
                      label="inc"
                      :disabled="partitionFieldList.length == 0"
                    >
                      <span>增量检测，增量分区字段</span>
                      <el-select
                        v-model="taskTrigger.incPartitionFieldName"
                        :disabled="partitionFieldList.length == 0"
                        placeholder
                      >
                        <el-option
                          v-for="item in partitionFieldList"
                          :key="item.fieldNameEn"
                          :label="item.fieldNameCh"
                          :value="item.fieldNameEn"
                        ></el-option>
                      </el-select>
                      <el-popover placement="right" trigger="hover">
                        <span>默认对当前的前一天分区数据进行检测。</span>
                        <el-icon style="color: #999999; margin-left: 8px"
                          ><el-icon-question
                        /></el-icon>
                      </el-popover>
                    </el-radio>
                  </el-row>
                  <el-radio
                    label="period"
                    :disabled="partitionFieldList.length == 0"
                  >
                    <span>区间数据检测，分区字段</span>
                    <el-select
                      v-model="taskTrigger.periodPartitionFieldName"
                      :disabled="partitionFieldList.length == 0"
                      placeholder
                    >
                      <el-option
                        v-for="item in partitionFieldList"
                        :key="item.fieldNameEn"
                        :label="item.fieldNameCh"
                        :value="item.fieldNameEn"
                      ></el-option>
                    </el-select>
                    <span>日期范围</span>
                    <el-date-picker
                      v-model="taskTrigger.timeRange"
                      value-format="yyyyMMdd"
                      :disabled="partitionFieldList.length == 0"
                      type="daterange"
                      range-separator="-"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                      style="width: 300px"
                    ></el-date-picker>
                  </el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item
                label="检测数据："
                prop="type"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-radio-group v-model="taskTrigger.type">
                  <el-row>
                    <el-radio label="num">
                      <span>数据条数</span>
                      <el-input-number
                        v-model="taskTrigger.recordsNum"
                        :disabled="taskTrigger.type == 'ratio'"
                        :controls="false"
                      ></el-input-number>
                      <span>条/每次</span>
                    </el-radio>
                  </el-row>
                  <el-radio label="ratio">
                    <span>数据比例</span>
                    <el-input-number
                      v-model="taskTrigger.percent"
                      :disabled="taskTrigger.type == 'num'"
                      :controls="false"
                    ></el-input-number>
                    <span>%/每次</span>
                    <el-popover placement="right" trigger="hover">
                      <span>HIVE平台暂不支持按比例抽样。</span>
                      <el-icon style="color: #999999; margin-left: 8px"
                        ><el-icon-question
                      /></el-icon>
                    </el-popover>
                  </el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="抽样条件：">
                <el-input
                  type="textarea"
                  v-model="configData.sqlCondition"
                  :disabled="isOdps"
                  style="width: calc(100% - 50px)"
                ></el-input>
                <el-popover placement="right" trigger="hover">
                  <span>输入格式为查询SQL中Where后的SQL语句</span>
                  <el-icon style="color: #999999; margin-left: 8px"
                    ><el-icon-question
                  /></el-icon>
                </el-popover>
              </el-form-item>
              <!-- <el-form-item>
                            <template slot="label">
                              <el-button size="small" @click="createSql">查看sql</el-button>
                            </template>
                            <el-input type="textarea" v-model="sqlData" readonly style="width: calc(100% - 50px)"></el-input>
                </el-form-item>-->
              <div>
                <div style="width: 130px; display: inline-block">
                  <el-button
                    size="small"
                    @click="createSql"
                    style="margin-left: 40px"
                    >查看sql</el-button
                  >
                </div>
                <el-input
                  type="textarea"
                  v-model="sqlData"
                  readonly
                  style="margin-top: 5px; width: calc(100% - 180px)"
                ></el-input>
              </div>
            </el-form>
          </el-tab-pane>
          <el-tab-pane label="告警设置" name="2">
            <el-form
              :model="alarmConfig"
              class="alarm-form"
              size="small"
              label-width="120px"
            >
              <div class="header-title">告警阈值</div>

              <div class="sub-title">质量评分检测结果</div>

              <el-form-item label="良好：">
                <span>质量评分 >=&nbsp;</span>
                <el-input
                  oninput="value=value.replace(/[^\d.]/g, '')"
                  v-model="alarmConfig.qualityScore.excellentLow"
                  style="width: 60px"
                  size="mini"
                ></el-input
                >&nbsp;分
              </el-form-item>

              <el-form-item label="一般：">
                <span>质量评分 >=&nbsp;</span>
                <el-input
                  oninput="value=value.replace(/[^\d.]/g, '')"
                  v-model="alarmConfig.qualityScore.normalLow"
                  style="width: 60px"
                  size="mini"
                ></el-input
                >&nbsp;分
                <span>&nbsp;&lt;&nbsp;</span>
                <el-input
                  oninput="value=value.replace(/[^\d.]/g, '')"
                  v-model="alarmConfig.qualityScore.normalUp"
                  style="width: 60px"
                  size="mini"
                ></el-input
                >&nbsp;分
              </el-form-item>

              <el-form-item label="合格：">
                <span>质量评分 >=&nbsp;</span>
                <el-input
                  oninput="value=value.replace(/[^\d.]/g, '')"
                  v-model="alarmConfig.qualityScore.passScoreLow"
                  style="width: 60px"
                  size="mini"
                ></el-input
                >&nbsp;分
                <span>&nbsp;&lt;&nbsp;</span>
                <el-input
                  oninput="value=value.replace(/[^\d.]/g, '')"
                  v-model="alarmConfig.qualityScore.passScoreUp"
                  style="width: 60px"
                  size="mini"
                ></el-input
                >&nbsp;分
              </el-form-item>

              <el-form-item label="不合格：">
                <span>质量评分 < &nbsp;</span>
                <el-input
                  oninput="value=value.replace(/[^\d.]/g, '')"
                  v-model="alarmConfig.qualityScore.failScore"
                  style="width: 60px"
                  size="mini"
                ></el-input
                >&nbsp;分
              </el-form-item>

              <div class="sub-title">
                完整性、有效性、正确性、唯一性、业务合理性告警阈值
              </div>
              <el-form-item label="一般：">
                <span>阈值 >=</span>
                <el-input-number
                  v-model="alarmConfig.threshold.normalLow"
                  :controls="false"
                ></el-input-number>
                <span>%，&lt;</span>
                <el-input-number
                  v-model="alarmConfig.threshold.normalUp"
                  :controls="false"
                ></el-input-number>
                <span>%</span>
              </el-form-item>
              <el-form-item label="警告：">
                <span>阈值 >=</span>
                <el-input-number
                  v-model="alarmConfig.threshold.alarmLow"
                  :controls="false"
                ></el-input-number>
                <span>%，&lt;</span>
                <el-input-number
                  v-model="alarmConfig.threshold.alarmUp"
                  :controls="false"
                ></el-input-number>
                <span>%</span>
              </el-form-item>
              <el-form-item label="严重：">
                <span>阈值 < </span>
                <el-input-number
                  v-model="alarmConfig.threshold.seriousLow"
                  :controls="false"
                ></el-input-number>
                <span>%</span>
              </el-form-item>
              <div class="sub-title">及时性告警阈值</div>
              <el-form-item label="一般：">
                <span>阈值 >=</span>
                <el-input-number
                  v-model="alarmConfig.threshold.realTimeNormalLow"
                  :controls="false"
                ></el-input-number>

                <el-select
                  v-model="alarmConfig.threshold.realTimeNormalLowUnit"
                  size="mini"
                  placeholder
                  style="width: 80px"
                >
                  <el-option
                    v-for="item in timeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
                <span>&lt;</span>

                <el-input-number
                  v-model="alarmConfig.threshold.realTimeNormalUp"
                  :controls="false"
                ></el-input-number>

                <el-select
                  v-model="alarmConfig.threshold.realTimeNormalUpUnit"
                  size="mini"
                  placeholder
                  style="width: 80px"
                >
                  <el-option
                    v-for="item in timeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
                <!-- <span>&lt;</span> -->
              </el-form-item>
              <el-form-item label="警告：">
                <span>阈值 >=</span>
                <el-input-number
                  v-model="alarmConfig.threshold.realTimeAlarmLow"
                  :controls="false"
                ></el-input-number>

                <el-select
                  v-model="alarmConfig.threshold.realTimeAlarmLowUnit"
                  size="mini"
                  placeholder
                  style="width: 80px"
                >
                  <el-option
                    v-for="item in timeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>

                <span>&lt;</span>

                <el-input-number
                  v-model="alarmConfig.threshold.realTimeAlarmUp"
                  :controls="false"
                ></el-input-number>

                <el-select
                  v-model="alarmConfig.threshold.realTimeAlarmUpUnit"
                  size="mini"
                  placeholder
                  style="width: 80px"
                >
                  <el-option
                    v-for="item in timeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
                <!-- <span>&lt;</span> -->
              </el-form-item>
              <el-form-item label="严重：">
                <span>阈值 >=</span>
                <el-input-number
                  v-model="alarmConfig.threshold.realTimeSeriousLow"
                  :controls="false"
                ></el-input-number>

                <el-select
                  v-model="alarmConfig.threshold.realTimeSeriousLowUnit"
                  size="mini"
                  placeholder
                  style="width: 80px"
                >
                  <el-option
                    v-for="item in timeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>

      <!--在这个页面添加更新及时性-->

      <div class="config-box" v-show="activeName == 0" v-loading="loadingTab">
        <div class="header-title">字段级指标信息</div>
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入中文名或英文名关键词"
          @search="searchHandle"
          style="margin: 10px 0"
        ></simple-search>
        <el-table
          class="my-table"
          ref="multipleTable"
          border
          :data="fieldTableData"
          tooltip-effect="light"
          style="width: 100%"
        >
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="fieldNameCh"
            show-overflow-tooltip
            label="中文字段名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldNameEn"
            show-overflow-tooltip
            label="英文字段名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="sameName"
            show-overflow-tooltip
            label="字段语义"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="quotas"
            label="指标"
            align="center"
            min-width="120px"
          >
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <el-select
                  v-model="quotasItem.name"
                  clearable
                  filterable
                  remote
                  :remote-method="getListForConfiging"
                  @focus.stop="getListForConfiging()"
                  @change="
                    quotaChange($event, scope.row, quotasItem, quotasIndex)
                  "
                  size="mini"
                  placeholder
                >
                  <el-option
                    v-for="item in quotaList"
                    :key="item.quotaId"
                    :label="item.name"
                    :value="item.name"
                  ></el-option>
                </el-select>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="ruleContent"
            label="规则描述"
            min-width="120px"
          >
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <!-- 对于国标码表指标，规则描述可搜索 -->
                <template
                  v-if="
                    quotasItem.ruleContent &&
                    quotasItem.ruleContent.search('CODE_TABLE') != -1
                  "
                >
                  <el-select
                    v-model="quotasItem.memo"
                    clearable
                    filterable
                    remote
                    :remote-method="getCodeTableList"
                    @focus.stop="getCodeTableList()"
                    @change="
                      codeTableChange(
                        $event,
                        scope.row,
                        quotasItem,
                        quotasIndex
                      )
                    "
                    :loading="loadingSelect"
                    size="mini"
                    placeholder
                    style="width: calc(100% - 30px)"
                  >
                    <el-option
                      v-for="(item, index) in ruleList"
                      :key="index"
                      :label="
                        item.codetext
                          ? `${item.codeId}(${item.codetext})`
                          : item.codeId
                      "
                      :value="
                        item.codetext
                          ? `${item.codeId}(${item.codetext})`
                          : item.codeId
                      "
                    ></el-option>
                  </el-select>
                </template>
                <!-- 非国标码表指标 -->
                <template v-else>
                  <el-input
                    v-model="quotasItem.memo"
                    size="mini"
                    disabled
                    style="width: calc(100% - 30px)"
                  ></el-input>
                </template>
                <el-icon class="my-icon"><el-icon-view /></el-icon>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="weight"
            label="权重(系数)"
            align="center"
            min-width="100px"
          >
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <el-select v-model="quotasItem.weight" size="mini" placeholder>
                  <el-option
                    v-for="item in weightList"
                    :key="item.key"
                    :label="`${item.value}（${item.key}）`"
                    :value="item.key"
                  ></el-option>
                </el-select>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" align="center">
            <template slot-scope="scope">
              <div
                v-for="(quotasItem, quotasIndex) in scope.row.quotas"
                :key="quotasIndex"
              >
                <div class="objectSpan">
                  <el-icon class="my-icon"><el-icon-plus /></el-icon>
                  <el-icon class="my-icon"><el-icon-delete /></el-icon>
                </div>
                <div
                  class="objectLine"
                  v-if="quotasIndex != scope.row.quotas.length - 1"
                ></div>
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
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right; margin-top: 10px"
          :current-page="page.currentpage"
          :page-size="page.pagesize"
          :page-sizes="page.sizes"
          :total="page.total"
          layout="total, sizes, prev, pager, next, jumper"
        ></el-pagination>
      </div>
      <el-dialog
        title="规则内容"
        :visible.sync="dialogVisible"
        width="700px"
        :close-on-click-modal="false"
      >
        <div>
          <el-form
            ref="ruleForm"
            :model="ruleData"
            size="small"
            label-width="100px"
          >
            <el-form-item label="规则名称：">{{
              ruleData.ruleName
            }}</el-form-item>
            <el-form-item label="规则描述：">{{ ruleData.memo }}</el-form-item>
            <el-form-item label="规则详情：">
              <el-popover placement="right" width="265" trigger="hover">
                <span
                  >逻辑条件只支持全部或、全部且的关系，固定算法不支持复合规则</span
                >
                <el-icon style="color: #999999; margin-right: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
              <span>逻辑条件：&nbsp;&nbsp;</span>
              {{ logicalList[ruleData.logicalOperator] }}
              <el-table
                class="my-table dialog-table"
                ref="multipleTable"
                border
                :data="ruleData.ruleItems"
                tooltip-effect="light"
                style="width: 100%"
              >
                <el-table-column
                  prop="typeCh"
                  label="规则分类"
                  min-width="120px"
                ></el-table-column>
                <el-table-column
                  prop="content"
                  label="规则内容"
                  min-width="200px"
                ></el-table-column>
              </el-table>
            </el-form-item>
          </el-form>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  View as ElIconView,
  Plus as ElIconPlus,
  Delete as ElIconDelete,
} from '@element-plus/icons'
import isEqual from 'lodash/isEqual'
import uuidv1 from 'uuid/v1'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import {
  quotaGetWeight,
  quotaGetList,
  getListForConfiging,
  getCodeTable,
  knowledgeGetList,
  knowledgeGetConfig,
  taskGetConfig,
  taskSaveOrUpdate,
  taskGetDataCenter,
  taskGetDataResource,
  taskGetProject,
  taskGetTableName,
  taskGetTableFields,
  taskFocusOn,
  getDefaultAlarmConfig,
  getETLTaskInfoList,
  saveOrUpdateTemplate,
} from '@/api/dataQuality/qualityManage'
import { setTimeout } from 'timers'
import updateSec from '@/components/commons/updateSec'
import cloneDeep from 'lodash/cloneDeep'

const DEFAULT_UPDATE = [
  {
    updateFieldNameEn: '',
    updateFieldNameCh: '',
    updateFieldFormat: '',
    inceptFieldNameEn: '',
    inceptFieldNameCh: '',
    inceptFieldFormat: '',
    weight: null,
  },
]

const TIME_OPTIONS = [
  {
    label: '分钟',
    value: 'MINUTE',
  },
  {
    label: '小时',
    value: 'HOUR',
  },
  {
    label: '天',
    value: 'DAY',
  },
]

export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    'update-sec': updateSec,
    ElIconQuestion,
    ElIconView,
    ElIconPlus,
    ElIconDelete,
  },
  name: 'taskConfig',
  computed: {
    isOdps() {
      const { resType } = this.configData.dataSource || {}
      return resType === 'odps' || resType === 'ODPS'
    },
  },
  data() {
    return {
      loading: false,
      loadingTab: false,
      loadingText: '',
      timeOptions: TIME_OPTIONS,
      configData: {
        taskId: '',
        taskType: 'OFFLINE',
        focusOn: 0,
        taskName: '',
        dataName: '',
        dataCenter: {},
        dataSource: {},
        projectInfo: {},
        tableInfo: {},
        ifSaveErrorData: false,
        sqlCondition: '',
        createTime: '',
        updateTime: '',
      },
      sqlData: '',
      taskCommonConfig: {
        // 检测指标
        knowledgeId: '',
        businessField: '',
        businessFieldFormat: '',
        businessFieldWeight: '',
        etlId: '',
        etlName: '',
        primaryKeyUnique: '',
        primaryKeyUniqueWeight: '',
        dataUniqueFields: [],
        dataUniqueWeight: '',
        updateRealField: '',
        updateRealInsertField: '',
        updateRealWeight: '',
        updateRealFieldFormat: '',
        updateRealInsertFieldFormat: '',
        updateRealTimes: DEFAULT_UPDATE,
      },
      taskTrigger: {
        scheduleType: 'immediate',
        time: '',
        interval: '',
        unit: '',
        detectType: 'all',
        incPartitionFieldName: '',
        periodPartitionFieldName: '',
        timeRange: [],
        type: 'ratio',
        recordsNum: '',
        percent: 10,
      },
      alarmConfig: {
        passScore: '',
        alarmId: '',
        taskId: '',
        threshold: {
          // 告警阈值
          normalLow: '',
          normalUp: '',
          alarmLow: '',
          alarmUp: '',
          seriousUp: '',
          realTimeNormalLow: '',
          realTimeNormalUp: '',
          realTimeAlarmLow: '',
          realTimeAlarmUp: '',
          realTimeSeriousUp: '',
          realTimeSeriousLow: '',
          dataUpdateRealTime: '',
          realTimeNormalLowUnit: 'MINUTE',
          realTimeNormalUpUnit: 'MINUTE',
          realTimeAlarmLowUnit: 'MINUTE',
          realTimeAlarmUpUnit: 'MINUTE',
          realTimeSeriousLowUnit: 'MINUTE',
        },
        alarmPushConfig: {
          // 告警推送配置
          level: [],
          pushType: [],
        },
        qualityScore: {
          excellentLow: '', //良好
          normalLow: '', //一般--">="
          normalUp: '', //一般--"<"
          passScoreLow: '', //合格--">="
          passScoreUp: '', //合格--"<"
          failScore: '', //不合格
        },
      },
      loadingSelect: false,
      dataCenterList: [],
      dataResourceList: [],
      projectList: [],
      tableNameList: [],
      knowledgeList: [],
      timeFieldList: [
        'yyyy/MM/dd HH:mm:ss.SSS',
        'yyyy-MM-dd HH:mm:ss.SSS',
        'yyyy/MM/dd HH:mm:ss',
        'yyyy-MM-dd HH:mm:ss',
        'yyyyMMddHHmmss',
        'yyyyMMddHHmmssSSS',
        'yyyy-MM-dd',
        'yyyyMMdd',
        'HH:mm:ss',
        'HHmmss',
        'TimeStamp(10)',
        'yyyy/MM/dd',
      ],
      taskInfoList: [],
      quotaList: [],
      ruleList: [],
      weightList: [],
      activeName: '0',
      currentInputVal: '',
      fieldConfigList: [], // 从接口取到的原始数据
      fieldConfigListFilter: [], // 搜索之后的数据
      fieldTableData: [], // 前端分页后的数据
      partitionFieldList: [],

      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dialogVisible: false,
      ruleData: {
        ruleName: '',
        memo: '',
        ruleItems: [],
      },
      logicalList: { OR: '或', AND: '且' },

      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  created() {
    this.initPage()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据 避免影响新增功能
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      this.$nextTick(() => {
        this.$refs.targetForm && this.$refs.targetForm.clearValidate()
        this.$refs.triggerForm && this.$refs.triggerForm.clearValidate()
      })

      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.initPage()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    initPage() {
      // 存储数据 OFFLINE，过程数据 ONLINE
      this.configData.taskType = this.$route.query.taskType
      this.configData.taskId = this.$route.query.taskId
      this.quotaGetWeight()
      this.getKnowledgeList()
      if (this.configData.taskId) {
        this.taskGetConfig()
      } else {
        this.getDefaultAlarmConfig()
      }
    },
    taskGetConfig() {
      this.loading = true
      let params = {
        taskId: this.$route.query.taskId,
      }
      return new Promise((resolve, reject) => {
        taskGetConfig(params)
          .then((response) => {
            if (response.data) {
              // 检测目标
              let {
                focusOn,
                taskName,
                dataName,
                dataCenter,
                dataSource,
                projectInfo,
                tableInfo,
                ifSaveErrorData,
                sqlCondition,
                createTime,
                updateTime,
                taskCommonConfig,
              } = response.data

              const { updateRealTimes } = taskCommonConfig

              const updateRealTimesArr =
                updateRealTimes && JSON.parse(updateRealTimes).length > 0
                  ? JSON.parse(updateRealTimes)
                  : cloneDeep(DEFAULT_UPDATE)
              const arr = updateRealTimesArr.map((item) => {
                return { ...item, id: uuidv1() }
              })

              let configObj = {
                focusOn,
                taskName,
                dataName,
                dataCenter,
                dataSource,
                projectInfo,
                tableInfo,
                ifSaveErrorData,
                sqlCondition,
                createTime,
                updateTime,
              }
              Object.assign(this.configData, configObj)
              this.dataCenterList.push(this.configData.dataCenter)
              this.dataResourceList.push(this.configData.dataSource)
              this.projectList.push(this.configData.projectInfo)
              this.tableNameList.push(this.configData.tableInfo)

              // 检测指标
              let {
                knowledgeId,
                businessField,
                businessFieldFormat,
                businessFieldWeight,
                etlId,
                etlName,
                primaryKeyUnique,
                primaryKeyUniqueWeight,
                dataUniqueWeight,
                updateRealField,
                updateRealInsertField,
                updateRealWeight,
                updateRealFieldFormat,
                updateRealInsertFieldFormat,
              } = response.data.taskCommonConfig || {}
              let dataUniqueFields =
                (response.data.taskCommonConfig.dataUniqueFields &&
                  response.data.taskCommonConfig.dataUniqueFields.split(',')) ||
                []
              this.taskCommonConfig = {
                updateRealFieldFormat,
                updateRealInsertFieldFormat,
                knowledgeId,
                businessField,
                businessFieldFormat,
                businessFieldWeight,
                etlId,
                etlName,
                primaryKeyUnique,
                primaryKeyUniqueWeight,
                dataUniqueWeight,
                dataUniqueFields,
                updateRealField,
                updateRealInsertField,
                updateRealWeight,
                updateRealTimes: arr,
              }

              // 调度配置
              let { scheduleType, time, interval, unit } =
                response.data.taskTrigger || {}
              let {
                detectType,
                incPartitionFieldName,
                periodPartitionFieldName,
                timeRange,
              } = response.data.detectScale || {}
              let { type, recordsNum, percent } = response.data.detectNum || {}
              this.taskTrigger = {
                scheduleType,
                time,
                interval,
                unit,
                detectType,
                incPartitionFieldName,
                periodPartitionFieldName,
                timeRange,
                type,
                recordsNum,
                percent,
              }

              // 告警设置
              let {
                passScore,
                threshold,
                alarmPushConfig,
                alarmId,
                taskId,
                qualityScore,
              } = response.data.alarmConfig || {}

              this.alarmConfig = {
                passScore,
                threshold,
                alarmPushConfig,
                alarmId,
                taskId,
                qualityScore: qualityScore || {
                  excellentLow: '', //良好
                  normalLow: '', //一般--">="
                  normalUp: '', //一般--"<"
                  passScoreLow: '', //合格--">="
                  passScoreUp: '', //合格--"<"
                  failScore: '', //不合格
                },
              }
              // el-input-number置空
              let thresholdKey = Object.keys(this.alarmConfig.threshold)
              thresholdKey.forEach((itemKey) => {
                if (this.alarmConfig.threshold[itemKey] == null) {
                  this.alarmConfig.threshold[itemKey] = undefined
                }
              })
              if (this.alarmConfig.passScore == null) {
                this.alarmConfig.passScore = undefined
              }

              // 字段级指标信息表格数据
              this.fieldConfigList =
                response.data.taskCommonConfig.fieldConfigList || []
              this.fieldConfigListFilter = this.fieldConfigList
              this.fieldTableData = this.fieldConfigListFilter.slice(
                (this.page.currentpage - 1) * this.page.pagesize,
                this.page.currentpage * this.page.pagesize
              )
              this.page.total = this.fieldConfigListFilter.length
              this.partitionFieldList = this.fieldConfigList.filter(
                (item) => item.isPartitionField
              )

              this.$nextTick(() => {
                this.$refs.targetForm && this.$refs.targetForm.clearValidate()
                this.$refs.triggerForm && this.$refs.triggerForm.clearValidate()
                this.loading = false
              })
            }
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 告警设置新增时默认回填 公共配置
    getDefaultAlarmConfig() {
      this.loading = true
      return new Promise((resolve, reject) => {
        getDefaultAlarmConfig()
          .then((response) => {
            if (response.data) {
              let {
                passScore,
                threshold,
                alarmPushConfig,
                alarmId,
                taskId,
                qualityScore,
              } = response.data || {}

              this.alarmConfig = {
                passScore,
                threshold,
                alarmPushConfig,
                alarmId,
                taskId,
                qualityScore: qualityScore || {
                  excellentLow: '', //良好
                  normalLow: '', //一般--">="
                  normalUp: '', //一般--"<"
                  passScoreLow: '', //合格--">="
                  passScoreUp: '', //合格--"<"
                  failScore: '', //不合格
                },
              }

              // el-input-number置空
              let thresholdKey = Object.keys(this.alarmConfig.threshold)
              thresholdKey.forEach((itemKey) => {
                if (this.alarmConfig.threshold[itemKey] == null) {
                  this.alarmConfig.threshold[itemKey] = undefined
                }
              })
              if (this.alarmConfig.passScore == null) {
                this.alarmConfig.passScore = undefined
              }
            }
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 前端分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.fieldTableData = this.fieldConfigListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.fieldTableData = this.fieldConfigListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    // 搜索
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.fieldConfigListFilter = this.fieldConfigList
        this.resetTable(this.fieldConfigListFilter)
      } else {
        this.fieldConfigListFilter = this.fieldConfigList.filter((item) => {
          if (
            (item.fieldNameCh && item.fieldNameCh.indexOf(val) > -1) ||
            (item.fieldNameEn && item.fieldNameEn.indexOf(val) > -1) ||
            (item.sameName && item.sameName.indexOf(val) > -1)
          ) {
            return item
          }
        })
        this.resetTable(this.fieldConfigListFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.fieldTableData = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = array.length
    },
    // 指标选择后，回填规则、权重
    quotaChange(val, row, quotaItem, quotaIndex) {
      let quotaObj = {}
      if (!!val) {
        quotaObj = this.quotaList.filter((item) => item.name === val)[0] || {}
        Object.assign(row.quotas[quotaIndex], quotaObj)
      } else {
        Object.assign(row.quotas[quotaIndex], {
          firstClassification: null,
          firstClassificationCh: null,
          memo: null,
          name: null,
          quotaId: null,
          rule: null,
          ruleContent: null,
          ruleId: null,
          ruleName: null,
          weight: null,
          ruleStr: null,
          sameId: null,
          sameName: null,
          secondClassification: null,
          secondClassificationCh: null,
        })
      }
    },
    // 规则描述选择后，回填codeId 、codetext
    codeTableChange(val, row, quotaItem, quotaIndex) {
      let ruleObj = {}
      if (!!val) {
        ruleObj =
          this.ruleList.filter(
            (item) =>
              (item.codetext
                ? `${item.codeId}(${item.codetext})`
                : item.codeId) === val
          )[0] || {}
      }
      this.$set(row.quotas[quotaIndex], 'codeId', ruleObj.codeId || null)
      this.$set(row.quotas[quotaIndex], 'codetext', ruleObj.codetext || null)
    },
    handleView(row) {
      this.dialogVisible = true
      let { ruleName, memo } = row
      let { logicalOperator, ruleItems } = row.rule || {}
      this.ruleData = { ruleName, memo, logicalOperator, ruleItems }
    },
    handleAdd(row) {
      row.quotas.push({
        name: '',
        quotaId: '',
        ruleContent: '',
        weight: '',
      })
    },
    handleDeleteRow(row, index) {
      row.quotas.splice(index, 1)
    },
    // 接入及时性指标 业务时间字段change
    businessFieldChange(val) {
      if (!val) {
        this.taskCommonConfig.businessFieldFormat = ''
        this.taskCommonConfig.businessFieldWeight = ''
        return
      }
      if (!this.taskCommonConfig.businessFieldFormat) {
        this.taskCommonConfig.businessFieldFormat = 'yyyy-MM-dd HH:mm:ss'
      }
      if (!this.taskCommonConfig.businessFieldWeight) {
        this.getDefaultWeightByField('INCEPT_REALTIME').then((res) => {
          this.taskCommonConfig.businessFieldWeight = res
        })
      }
    },
    // 主键唯一性指标 数据集字段change
    primaryKeyUniqueChange(val) {
      if (!val) {
        this.taskCommonConfig.primaryKeyUniqueWeight = ''
        return
      }
      if (!this.taskCommonConfig.primaryKeyUniqueWeight) {
        this.getDefaultWeightByField('PRIMARY_KEY_UNIQUENESS').then((res) => {
          this.taskCommonConfig.primaryKeyUniqueWeight = res
        })
      }
    },
    // 数据唯一性指标 数据集字段change
    dataUniqueFieldsChange(val) {
      if (!val || val.length == 0) {
        this.taskCommonConfig.dataUniqueWeight = ''
        return
      }
      if (!this.taskCommonConfig.dataUniqueWeight) {
        this.getDefaultWeightByField('DATA_UNIQUENESS').then((res) => {
          this.taskCommonConfig.dataUniqueWeight = res
        })
      }
    },
    dataUniqueFieldsClear() {
      this.taskCommonConfig.dataUniqueFields = []
      this.taskCommonConfig.dataUniqueWeight = ''
    },
    // 数据变更时间字段change
    updateRealFieldChange(val) {
      if (!val) {
        this.taskCommonConfig.updateRealInsertField = ''
        this.taskCommonConfig.updateRealWeight = ''
        this.taskCommonConfig.updateRealFieldFormat = ''

        return
      }
      if (!this.taskCommonConfig.updateRealWeight) {
        this.taskCommonConfig.updateRealWeight = 2
      }
    },
    // 数据入库时间字段change
    updateRealInsertFieldChange(val) {
      if (!val) {
        this.taskCommonConfig.updateRealWeight = ''
        this.taskCommonConfig.updateRealInsertFieldFormat = ''
        return
      }
      if (!this.taskCommonConfig.updateRealWeight) {
        this.taskCommonConfig.updateRealWeight = 2
      }
    },

    //保存为模板
    saveOrUpdateTemplate() {
      //判断是否已经引用了质量知识库
      if (this.taskCommonConfig.knowledgeId) {
        this.$confirm('是否覆盖原有知识库?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.saveTemplate()
          })
          .catch(() => {})
      } else {
        //直接保存模板到知识库中
        console.log('没有引用知识库，直接保存')
        this.saveTemplate()
      }
    },

    saveTemplate() {
      let params = {}
      // 检测目标
      Object.assign(params, this.configData, {
        taskName: !this.configData.taskId
          ? this.configData.taskName + '核检'
          : this.configData.taskName,
      })
      // 检测指标
      Object.assign(this.taskCommonConfig, {
        fieldConfigList: this.fieldConfigList,
      })

      Object.assign(params, {
        taskCommonConfig: this.taskCommonConfig,
      })

      let dataUnique = this.taskCommonConfig.dataUniqueFields
      let dataUniqueFields =
        this.taskCommonConfig.dataUniqueFields &&
        this.taskCommonConfig.dataUniqueFields.length > 0
          ? this.taskCommonConfig.dataUniqueFields.join(',')
          : ''
      this.$set(params.taskCommonConfig, 'dataUniqueFields', dataUniqueFields)

      return new Promise((resolve, reject) => {
        saveOrUpdateTemplate(params)
          .then((response) => {
            this.taskCommonConfig.dataUniqueFields = dataUnique
          })
          .catch((error) => {})
      })
    },

    // 获取指标下拉数据
    getListForConfiging(query) {
      let params = {
        currentPage: 1,
        pageSize: 500,
        searchVal: query || '',
        sortName: 'update_time',
        sortOrder: 'desc',
        secondClassificationFilter:
          'ATTRIBUTE_COMPLETENESS,FORMAT_VALIDITY,RANGE_VALIDITY,LOGICAL_VALIDITY,BUSINESS2',
        weightFilter: '',
        status: '',
        ids: '',
      }
      return new Promise((resolve, reject) => {
        getListForConfiging(params)
          .then((response) => {
            this.quotaList = [...response.data.list]

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 规则描述下拉
    getCodeTableList(query) {
      this.loadingSelect = true
      let params = {
        searchVal: query || '',
      }
      return new Promise((resolve, reject) => {
        getCodeTable(params)
          .then((response) => {
            this.ruleList = response.data || []

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 知识库数据
    getKnowledgeList(query) {
      let params = {
        currentPage: 1,
        pageSize: 500,
        searchVal: query || '',
        sortName: 'update_time',
        sortOrder: 'desc',
        ids: '',
      }
      knowledgeGetList(params)
        .then((response) => {
          this.knowledgeList = [...response.data.list]
        })
        .catch((error) => {
          this.knowledgeList = []
        })
    },

    // 获取权重
    quotaGetWeight() {
      return new Promise((resolve, reject) => {
        quotaGetWeight()
          .then((response) => {
            this.weightList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            this.weightList = []
            reject(error)
          })
      })
    },

    // 表级指标信息中，通过选择的指标字段获取权重
    getDefaultWeightByField(secondClassificationFilter) {
      let params = {
        currentPage: 1,
        pageSize: 500,
        searchVal: '',
        sortName: 'update_time',
        sortOrder: 'desc',
        secondClassificationFilter: secondClassificationFilter,
        weightFilter: '',
        status: '',
        ids: '',
      }
      return new Promise((resolve, reject) => {
        quotaGetList(params)
          .then((response) => {
            resolve(
              (response.data &&
                response.data.list &&
                response.data.list[0].weight) ||
                5
            )
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    getDataCenter() {
      this.loadingSelect = true
      var params = {}
      if (this.configData.taskType == 'OFFLINE') {
        params.resTypes = 'oracle,hive-huawei,odps'
      } else {
        params.resTypes = 'ftp,kafka'
      }
      taskGetDataCenter(params)
        .then((response) => {
          this.loadingSelect = false
          this.dataCenterList = response.data || []
        })
        .catch((error) => {
          this.loadingSelect = false
          this.dataCenterList = []
        })
    },
    getDataResource(val) {
      if (!this.configData.dataCenter.centerId) {
        this.$message.warning('请先选择数据中心!')
        return
      }
      this.loadingSelect = true
      let params = {
        resTypes: '',
        dataCenterId:
          (this.configData.dataCenter && this.configData.dataCenter.centerId) ||
          '',
      }
      if (this.configData.taskType == 'OFFLINE') {
        params.resTypes = 'oracle,hive-huawei,odps'
      } else {
        params.resTypes = 'ftp,kafka'
      }

      return new Promise((resolve, reject) => {
        taskGetDataResource(params)
          .then((response) => {
            this.loadingSelect = false
            this.dataResourceList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    getProject(query) {
      if (!this.configData.dataSource.resId) {
        this.$message.warning('请先选择数据仓库!')
        return
      }
      this.loadingSelect = true
      let params = {
        searchVal: query || '',
        resId:
          (this.configData.dataSource && this.configData.dataSource.resId) ||
          '',
      }
      return new Promise((resolve, reject) => {
        taskGetProject(params)
          .then((response) => {
            this.loadingSelect = false
            this.projectList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    getETLTaskInfo(query) {
      this.loadingSelect = true
      let params = {
        jobName: query || '',
      }
      return new Promise((resolve, reject) => {
        getETLTaskInfoList(params)
          .then((response) => {
            this.loadingSelect = false
            this.taskInfoList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    changeETLTask(val) {
      if (val) {
        let data = this.taskInfoList.filter((item) => item.jobName == val)
        this.taskCommonConfig.etlId = (data[0] && data[0].id) || ''
      } else {
        this.taskCommonConfig.etlId = ''
      }
    },
    getTableName(query) {
      if (!this.configData.projectInfo.projectName) {
        this.$message.warning('请先选择数据位置!')
        return
      }
      this.loadingSelect = true
      let params = {
        searchVal: query || '',
        projectName:
          (this.configData.projectInfo &&
            this.configData.projectInfo.projectName) ||
          '',
        resId:
          (this.configData.dataSource && this.configData.dataSource.resId) ||
          '',
      }
      return new Promise((resolve, reject) => {
        taskGetTableName(params)
          .then((response) => {
            this.loadingSelect = false
            this.tableNameList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    getTableFields(val) {
      this.loadingTab = true
      this.configData.dataName =
        this.configData.taskType == 'OFFLINE'
          ? val.tableNameCN
          : val.tableNameEN
      let params = {
        resId:
          (this.configData.dataSource && this.configData.dataSource.resId) ||
          '',
        tableNameEn: val.tableNameEN || '',
        schema:
          (this.configData.projectInfo &&
            this.configData.projectInfo.projectName) ||
          '',
      }
      return new Promise((resolve, reject) => {
        taskGetTableFields(params)
          .then((response) => {
            this.loadingTab = false
            // 字段级指标信息表格数据
            this.fieldConfigList = response.data || []
            this.fieldConfigListFilter = this.fieldConfigList
            this.fieldTableData = this.fieldConfigListFilter.slice(
              (this.page.currentpage - 1) * this.page.pagesize,
              this.page.currentpage * this.page.pagesize
            )
            this.page.total = this.fieldConfigListFilter.length
            this.partitionFieldList = this.fieldConfigList.filter(
              (item) => item.isPartitionField
            )

            resolve(response)
          })
          .catch((error) => {
            this.loadingTab = false
            reject(error)
          })
      })
    },
    createSql() {
      if (!this.configData.sqlCondition) return
      let fieldArr = this.fieldConfigList.map((item) => item.fieldNameEn)
      let sqlCondition =
        this.configData.sqlCondition.toLowerCase().indexOf('where') > -1
          ? this.configData.sqlCondition
          : 'where ' + this.configData.sqlCondition
      this.sqlData = `select ${fieldArr.join(',')} from ${
        this.configData.projectInfo.projectName
      }.${this.configData.tableInfo.tableNameEN} ${sqlCondition}`
    },
    knowledgeChange(val) {
      this.loadingTab = true
      let params = {
        knowledgeId: this.taskCommonConfig.knowledgeId,
      }
      return new Promise((resolve, reject) => {
        knowledgeGetConfig(params)
          .then((response) => {
            this.loadingTab = false
            if (response.data) {
              // 合并检测指标
              let {
                dataSetNameCh,
                dataSetNameEn,
                dataSetCode,
                businessField,
                businessFieldFormat,
                businessFieldWeight,
                primaryKeyUnique,
                primaryKeyUniqueWeight,
                dataUniqueWeight,
                updateRealInsertFieldFormat,
                updateRealFieldFormat,
              } = response.data || {}
              let dataUniqueFields =
                (response.data.dataUniqueFields &&
                  response.data.dataUniqueFields.split(',')) ||
                []

              this.taskCommonConfig.businessField =
                this.taskCommonConfig.businessField || businessField
              this.taskCommonConfig.businessFieldFormat =
                this.taskCommonConfig.businessFieldFormat || businessFieldFormat
              if (this.taskCommonConfig.businessFieldWeight != '') {
                this.taskCommonConfig.businessFieldWeight = businessFieldWeight
              }

              this.taskCommonConfig.primaryKeyUnique =
                this.taskCommonConfig.primaryKeyUnique || primaryKeyUnique
              this.taskCommonConfig.primaryKeyUniqueWeight =
                this.taskCommonConfig.primaryKeyUniqueWeight ||
                primaryKeyUniqueWeight
              if (
                !this.taskCommonConfig.dataUniqueFields ||
                this.taskCommonConfig.dataUniqueFields.length == 0
              ) {
                this.taskCommonConfig.dataUniqueFields = dataUniqueFields
              }
              if (this.taskCommonConfig.dataUniqueWeight != '') {
                this.taskCommonConfig.dataUniqueWeight = dataUniqueWeight
              }
              this.taskCommonConfig.updateRealInsertFieldFormat =
                updateRealInsertFieldFormat
              this.taskCommonConfig.updateRealFieldFormat =
                updateRealFieldFormat

              // 合并字段级指标信息表格数据
              let data = response.data.fieldConfigList || []
              this.fieldConfigList.forEach((item) => {
                let indexItem = data.filter(
                  (newItem) =>
                    newItem.fieldNameEn.toLowerCase() ==
                    item.fieldNameEn.toLowerCase()
                )[0]
                if (!indexItem) return
                // 中文字段名
                if (!item.fieldNameCh) {
                  this.$set(item, 'fieldNameCh', indexItem.fieldNameCh)
                }
                // 字段语义
                if (!item.sameName) {
                  this.$set(item, 'sameName', indexItem.sameName)
                  this.$set(item, 'sameId', indexItem.sameId)
                }
                // fieldCode
                if (!item.fieldCode) {
                  this.$set(item, 'fieldCode', indexItem.fieldCode)
                }
                // 指标、规则描述、权重
                let quotasArr = indexItem.quotas.filter((quotasIndexItem) => {
                  if (
                    !!quotasIndexItem.name &&
                    !item.quotas.some(
                      (quotasItem) => quotasItem.name == quotasIndexItem.name
                    )
                  ) {
                    return item
                  }
                })
                if (quotasArr.length > 0) {
                  item.quotas = quotasArr.concat(item.quotas)
                }
              })
              this.fieldConfigListFilter = this.fieldConfigList
              this.fieldTableData = this.fieldConfigListFilter.slice(
                (this.page.currentpage - 1) * this.page.pagesize,
                this.page.currentpage * this.page.pagesize
              )
              this.page.total = this.fieldConfigListFilter.length
              this.partitionFieldList = this.fieldConfigList.filter(
                (item) => item.isPartitionField
              )
            }
            resolve(response)
          })
          .catch((error) => {
            this.loadingTab = false
            reject(error)
          })
      })
    },

    saveConfig() {
      let flag = true
      this.$refs.targetForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return

      let triggerFlag = true
      if (this.configData.taskType == 'OFFLINE') {
        this.$refs.triggerForm.validate((valid) => {
          if (valid) {
            triggerFlag = true
          } else {
            triggerFlag = false
            this.activeName = '1'
            console.log('error submit!!')
            return false
          }
        })
      }
      if (!triggerFlag) return

      this.loading = true
      let params = {}

      // 检测目标
      Object.assign(params, this.configData, {
        taskName: !this.configData.taskId
          ? this.configData.taskName + '核检'
          : this.configData.taskName,
      })
      // 检测指标
      Object.assign(this.taskCommonConfig, {
        fieldConfigList: cloneDeep(this.fieldConfigList),
      })
      Object.assign(params, {
        taskCommonConfig: cloneDeep(this.taskCommonConfig),
      })
      let dataUniqueFields =
        this.taskCommonConfig.dataUniqueFields &&
        this.taskCommonConfig.dataUniqueFields.length > 0
          ? this.taskCommonConfig.dataUniqueFields.join(',')
          : ''
      this.$set(params.taskCommonConfig, 'dataUniqueFields', dataUniqueFields)

      const { updateRealTimes } = this.taskCommonConfig
      const updateArr = updateRealTimes.map((item) => {
        const { id, ...resetParmas } = item
        return resetParmas
      })

      this.$set(
        params.taskCommonConfig,
        'updateRealTimes',
        JSON.stringify(updateArr)
      )

      // 告警设置
      Object.assign(params, {
        alarmConfig: this.alarmConfig,
      })
      // 调度配置
      let {
        scheduleType,
        time,
        interval,
        unit,
        detectType,
        incPartitionFieldName,
        periodPartitionFieldName,
        timeRange,
        type,
        recordsNum,
        percent,
      } = this.taskTrigger
      let taskTrigger = { scheduleType, time, interval, unit }
      let detectScale = {
        detectType,
        incPartitionFieldName,
        periodPartitionFieldName,
        timeRange,
      }
      let detectNum = { type, recordsNum, percent }
      Object.assign(params, {
        taskTrigger: taskTrigger,
        detectScale: detectScale,
        detectNum: detectNum,
      })

      return new Promise((resolve, reject) => {
        taskSaveOrUpdate(params)
          .then((response) => {
            this.loading = false
            this.$message.success('保存成功')
            // 关闭页面，返回任务列表
            setTimeout(() => {
              this.$bus.$emit('closeSelectedTag', this.$route)
              this.$router.push({
                name: 'task',
                query: {
                  addTask: uuidv1(),
                },
              })
            }, 100)

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    handleFocusOn() {
      this.loading = true
      let ids = this.configData.taskId
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        taskFocusOn(formData)
          .then((response) => {
            this.loading = false
            if (this.configData.focusOn == 0) {
              this.$message.success('重点关注成功')
              this.configData.focusOn = 1
            } else {
              this.$message.success('取消重点关注成功')
              this.configData.focusOn = 0
            }
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    // 取消（关闭此tab页）
    closeTab() {
      this.$confirm('取消会放弃已编辑内容, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          setTimeout(() => {
            this.$bus.$emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';
</style>

<style lang="scss" scoped>
.app-main {
  background-color: #ebeef7 !important;
}
.task-config {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  overflow: scroll;
  & > div {
    height: 100%;
    background-color: #ffffff;
  }
  .btn-header {
    position: absolute;
    right: 16px;
    top: 10px;
  }

  .config-box {
    position: relative;
    padding: 10px 15px;
    background-color: #ffffff;
    &:nth-of-type(1) {
      border-radius: 4px 4px 0 0;
    }
    &:nth-of-type(3) {
      border-radius: 0 0 4px 4px;
    }
  }
  .sub-title {
    height: 30px;
    line-height: 30px;
    padding-left: 15px;
    margin: 5px 0 8px 0;
    font-size: 14px;
    color: #141736;
  }
  .dispatch-form {
    .el-row {
      height: 45px;
      line-height: 45px;
    }
  }
  .alarm-form {
    .sub-title {
      padding-left: 50px;
    }
    span {
      font-size: 12px;
      color: #818590;
    }
  }
  .el-icon-view {
    margin-left: 10px;
  }
  :deep(.el-table .cell){
    padding-top: 4px;
    padding-bottom: 4px;
  }
  .objectSpan {
    height: 28px;
    line-height: 28px;
  }
  .objectLine {
    height: 1px;
    background-color: #dbdce1;
    margin: 5px -15px;
  }
  .el-input-number.el-input-number--small.is-without-controls {
    margin: 0 5px;
  }
  :deep(.el-tabs .el-tabs__content){
    padding-top: 15px;
  }
}
</style>
