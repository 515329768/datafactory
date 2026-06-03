<template>
  <div class="data-exploration" v-loading="explorationLoading">
    <div class="exploration-header">
      <div class="main-title" v-if="tableNameCN">
        <div class="leftImg"></div>
        <p>{{ tableNameCN }}</p>
        <div class="rightImg"></div>
      </div>
      <div
        class="sub-title"
        v-if="tableNameCN && tableNameEN && resourceType != 'ftp'"
      >
        （{{ tableNameEN }}）
      </div>
      <div
        class="main-title"
        v-if="!tableNameCN && tableNameEN && resourceType != 'ftp'"
      >
        <div class="leftImg"></div>
        <p>{{ tableNameEN }}</p>
        <div class="rightImg"></div>
      </div>
      <div class="exploration-operation">
        <el-button @click="handleCancel" class="customBtn" size="small"
          >取 消</el-button
        >
        <el-button
          @click="handleSave"
          class="customBtn"
          size="small"
          style="margin-right: 10px"
          >保 存</el-button
        >
        <el-button
          @click="jumpStandardPage"
          type="primary"
          size="small"
          :disabled="disabledAdd || !detectId"
          >数据定义</el-button
        >
      </div>
    </div>
    <div class="my-dialog">
      <el-dialog
        title="数据集标准定义"
        @close="closeStandardDialog"
        :visible.sync="standardDialogVisible"
        :close-on-click-modal="false"
        width="30%"
      >
        <el-radio v-model="standardType" label="add">新建数据集标准</el-radio>
        <br />
        <br />
        <el-radio
          v-model="standardType"
          label="query"
          style="top: -7px; vertical-align: bottom"
          >已建数据集标准</el-radio
        >
        <el-select v-model="standardNameCode" size="small">
          <el-option
            v-for="item in standardNameList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeStandardDialog">取 消</el-button>
          <el-button type="primary" @click="jumpToStandardPage"
            >确 定</el-button
          >
        </span>
      </el-dialog>
    </div>
    <div class="exploration-tab">
      <el-button
        class="tab-btn"
        :class="showType == 'inceptExploration' ? 'tab-btn-active' : ''"
        size="small"
        @click="showTypeChange('inceptExploration')"
        >接入方式探查</el-button
      >
      <el-button
        class="tab-btn"
        :class="showType == 'bussinessExploration' ? 'tab-btn-active' : ''"
        size="small"
        @click="showTypeChange('bussinessExploration')"
        >业务探查</el-button
      >
      <el-button
        class="tab-btn"
        :class="showType == 'fieldExploration' ? 'tab-btn-active' : ''"
        size="small"
        @click="showTypeChange('fieldExploration')"
        >字段探查</el-button
      >
      <el-button
        class="tab-btn"
        :class="showType == 'datasetExploration' ? 'tab-btn-active' : ''"
        size="small"
        @click="showTypeChange('datasetExploration')"
        >数据集探查</el-button
      >
      <el-button
        class="tab-btn"
        :class="showType == 'problemExploration' ? 'tab-btn-active' : ''"
        size="small"
        @click="showTypeChange('problemExploration')"
        >问题数据探查</el-button
      >
    </div>
    <div class="exploration-wrapper">
      <div class="exploration-content">
        <div
          class="incept-exploration"
          v-show="showType == 'inceptExploration'"
        >
          <div class="incept-form">
            <div class="title-box title-box-first">
              <span>接入方式信息</span>
            </div>
            <el-form
              :model="form"
              ref="inceptForm"
              size="mini"
              :rules="formRules"
            >
              <el-row>
                <el-col :span="6">
                  <el-form-item style="display: none" prop="detectId">
                    <el-input
                      v-model="form.detectId"
                      style="display: none"
                    ></el-input>
                  </el-form-item>
                  <el-form-item style="display: none" prop="resId">
                    <el-input
                      v-model="form.resId"
                      style="display: none"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="中文表名："
                    :label-width="formLabelWidth"
                    prop="tableNameCN"
                  >
                    <el-input v-model="form.tableNameCN"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6" v-if="resourceType != 'ftp'">
                  <el-form-item
                    label="数据表名："
                    :label-width="formLabelWidth"
                    prop="tableNameEN"
                  >
                    <el-input
                      v-model="form.tableNameEN"
                      :disabled="true"
                      :title="form.tableNameEN"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="数据格式："
                    :label-width="formLabelWidth"
                    prop="dataFormat"
                  >
                    <el-select v-model="form.dataFormat" style="width: 100%">
                      <el-option
                        v-for="item in dataFormatList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="提供方式："
                    :label-width="formLabelWidth"
                    prop="provideType"
                  >
                    <el-select v-model="form.provideType" style="width: 100%">
                      <el-option
                        v-for="item in provideTypeList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="6">
                  <el-form-item
                    label="数据中心："
                    :label-width="formLabelWidth"
                    prop="centerName"
                  >
                    <el-input
                      v-model="form.centerName"
                      :disabled="true"
                      :title="form.centerName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="数据仓库："
                    :label-width="formLabelWidth"
                    prop="resName"
                  >
                    <el-input
                      v-model="form.resName"
                      :disabled="true"
                      :title="form.resName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="仓库类型："
                    :label-width="formLabelWidth"
                    prop="resType"
                  >
                    <el-input
                      v-model="form.resType"
                      :disabled="true"
                      :title="form.resType"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    :label="resourceType == 'ftp' ? '父目录：' : '项目空间：'"
                    :label-width="formLabelWidth"
                    prop="projectName"
                  >
                    <el-input
                      v-model="form.projectName"
                      :disabled="true"
                      :title="form.projectName"
                    ></el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="6" v-if="resourceType == 'ftp'">
                  <el-form-item
                    label="文件名通配符："
                    :label-width="formLabelWidth"
                    prop="wildcard"
                  >
                    <el-input v-model="form.wildcard"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6" v-if="resourceType == 'ftp'">
                  <el-form-item
                    label="递归子目录："
                    :label-width="formLabelWidth"
                    prop="isRecursion"
                  >
                    <el-radio v-model="form.isRecursion" :label="2"
                      >是</el-radio
                    >
                    <el-radio v-model="form.isRecursion" :label="1"
                      >否</el-radio
                    >
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="仓库用户："
                    :label-width="formLabelWidth"
                    prop="userName"
                  >
                    <el-input
                      v-model="form.userName"
                      :disabled="true"
                      :title="form.userName"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="密码密文："
                    :label-width="formLabelWidth"
                    prop="password"
                  >
                    <el-input
                      type="password"
                      v-model="form.password"
                      :disabled="true"
                      :title="form.password"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="resourceType == 'ftp' ? 6 : 12">
                  <el-form-item
                    label="连接参数："
                    :label-width="formLabelWidth"
                    prop="jdbc"
                  >
                    <el-input
                      v-model="form.jdbcUrl"
                      :disabled="true"
                      :title="form.jdbcUrl"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
            <div class="connect-status">
              <label
                class="el-form-item__label"
                :style="{ width: formLabelWidth }"
                >连接状态：</label
              >
              <el-icon style="color: #00c2de"
                ><el-icon-status-normal
              /></el-icon>
              <el-icon><el-icon-status-abnormal /></el-icon>
            </div>
          </div>
          <div class="clearfix"></div>
          <div class="service-form">
            <div class="title-box">
              <span>接入服务信息</span>
            </div>
            <el-form
              :model="form"
              ref="serviceForm"
              size="mini"
              :rules="formRules"
            >
              <el-col :span="6">
                <el-form-item
                  label="提供时间："
                  :label-width="formLabelWidth"
                  prop="provideTime"
                >
                  <el-date-picker
                    v-model="form.provideTime"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="提供厂商："
                  :label-width="formLabelWidth"
                  prop="provideUnit"
                >
                  <el-input v-model="form.provideUnit"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="提供人员："
                  :label-width="formLabelWidth"
                  prop="provider"
                >
                  <el-input v-model="form.provider"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="提供人电话："
                  :label-width="formLabelWidth"
                  prop="provideTel"
                >
                  <el-input v-model="form.provideTel"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="接收时间："
                  :label-width="formLabelWidth"
                  prop="inceptTime"
                >
                  <el-date-picker
                    v-model="form.inceptTime"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder
                  ></el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="接收厂商："
                  :label-width="formLabelWidth"
                  prop="inceptUnit"
                >
                  <el-input v-model="form.inceptUnit"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="接收人员："
                  :label-width="formLabelWidth"
                  prop="inceptor"
                >
                  <el-input v-model="form.inceptor"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  label="接收人电话："
                  :label-width="formLabelWidth"
                  prop="inceptTel"
                >
                  <el-input v-model="form.inceptTel"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item
                  label="接入说明："
                  :label-width="formLabelWidth"
                  prop="inceptDesc"
                >
                  <el-input
                    v-model="form.inceptDesc"
                    type="textarea"
                    rows="3"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-form>
          </div>
          <div class="clearfix"></div>
        </div>
        <div
          class="bussiness-exploration"
          v-show="showType == 'bussinessExploration'"
        >
          <div class="service-form">
            <div class="title-box title-box-first">
              <span>数据业务信息</span>
            </div>
            <el-form
              :model="form"
              ref="businessForm"
              size="mini"
              :rules="formRules"
            >
              <el-row>
                <el-col :span="6">
                  <el-form-item
                    label="获取方式："
                    :label-width="formLabelWidth"
                    prop="inceptType"
                  >
                    <el-select v-model="form.inceptType" style="width: 100%">
                      <el-option
                        v-for="item in inceptTypeList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="数据分级："
                    :label-width="formLabelWidth"
                    prop="dataLevel"
                  >
                    <el-select v-model="form.dataLevel" style="width: 100%">
                      <el-option
                        v-for="item in dataLevelList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl20">
                  <el-form-item
                    label="行业类别："
                    :label-width="formLabelWidth140"
                    prop="tradeClassify"
                  >
                    <el-select
                      v-model="form.tradeClassify"
                      style="width: 100%"
                      filterable
                    >
                      <el-option
                        v-for="item in tradeClassifyList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl14">
                  <el-form-item
                    label="业务号段："
                    :label-width="formLabelWidth145"
                    prop="businessMark"
                  >
                    <el-select v-model="form.businessMark" style="width: 100%">
                      <el-option
                        v-for="item in businessMarkList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item
                    label="事权单位名称："
                    :label-width="formLabelWidth"
                    prop="routineUnit"
                  >
                    <CasderTreeSelect
                      ref="routineUnit"
                      placeholder="请选择事权单位名称"
                      show-all-levels
                      clearable
                      size="small"
                      :checkStrictly="true"
                      filterable
                      :data="routineUnitList"
                      :value="form.routineUnit"
                      @change="routineUnitChange"
                    ></CasderTreeSelect>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="事权单位代码："
                    :label-width="formLabelWidth"
                    prop="routineCode"
                  >
                    <el-input
                      v-model="form.routineCode"
                      :disabled="true"
                      :title="form.routineCode"
                    ></el-input>
                    <el-popover
                      placement="right"
                      width="200"
                      trigger="hover"
                      style="position: absolute; right: -18px"
                    >
                      <div class="popover-text">根据事权单位名称自动回填</div>
                      <el-icon style="color: #999999"
                        ><el-icon-question
                      /></el-icon>
                    </el-popover>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl20">
                  <el-form-item
                    label="事权单位联系人员："
                    :label-width="formLabelWidth140"
                    prop="routineLinkMan"
                  >
                    <el-input v-model="form.routineLinkMan"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl14">
                  <el-form-item
                    label="事权单位联系方式："
                    :label-width="formLabelWidth145"
                    prop="routineTel"
                  >
                    <el-input v-model="form.routineTel"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item
                    label="管理单位名称："
                    :label-width="formLabelWidth"
                    prop="manageUnit"
                  >
                    <CasderTreeSelect
                      ref="manageUnit"
                      placeholder="请选择管理单位名称"
                      show-all-levels
                      clearable
                      filterable
                      size="small"
                      :checkStrictly="true"
                      :data="routineUnitList"
                      :value="form.manageUnit"
                      @change="manageUnitChange"
                    ></CasderTreeSelect>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="管理单位代码："
                    :label-width="formLabelWidth"
                    prop="manageUnitCode"
                  >
                    <el-input
                      v-model="form.manageUnitCode"
                      :disabled="true"
                      :title="form.manageUnitCode"
                    ></el-input>
                    <el-popover
                      placement="right"
                      width="200"
                      trigger="hover"
                      style="position: absolute; right: -18px"
                    >
                      <div class="popover-text">根据管理单位名称自动回填</div>
                      <el-icon style="color: #999999"
                        ><el-icon-question
                      /></el-icon>
                    </el-popover>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl20">
                  <el-form-item
                    label="数据资源位置："
                    :label-width="formLabelWidth140"
                    prop="resPostion"
                  >
                    <el-select v-model="form.resPostion" style="width: 100%">
                      <el-option
                        v-for="item in resPostionList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl14">
                  <el-form-item
                    label="存储位置描述："
                    :label-width="formLabelWidth145"
                    prop="postionDesc"
                  >
                    <el-input v-model="form.postionDesc"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item
                    label="系统名称："
                    :label-width="formLabelWidth"
                    prop="appName"
                  >
                    <CasderTreeSelect
                      ref="appName"
                      placeholder="请选择系统名称"
                      show-all-levels
                      clearable
                      filterable
                      size="small"
                      :data="appNameList"
                      :value="form.appName"
                      @change="appNameChange"
                    ></CasderTreeSelect>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="应用系统编号："
                    :label-width="formLabelWidth"
                    prop="appCode"
                  >
                    <el-input
                      v-model="form.appCode"
                      :disabled="true"
                      :title="form.appCode"
                    ></el-input>
                    <el-popover
                      placement="right"
                      width="180"
                      trigger="hover"
                      style="position: absolute; right: -18px"
                    >
                      <div class="popover-text">根据系统名称自动回填</div>
                      <el-icon style="color: #999999"
                        ><el-icon-question
                      /></el-icon>
                    </el-popover>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl20">
                  <el-form-item
                    label="应用系统管理单位："
                    :label-width="formLabelWidth140"
                    prop="appManageUnitName"
                  >
                    <CasderTreeSelect
                      ref="appManageUnitName"
                      placeholder="请选择应用系统管理单位"
                      show-all-levels
                      clearable
                      filterable
                      size="small"
                      :checkStrictly="true"
                      :data="routineUnitList"
                      :value="form.appManageUnitName"
                      @change="appManageUnitChange"
                    ></CasderTreeSelect>
                  </el-form-item>
                </el-col>
                <el-col :span="6" class="pdl14">
                  <el-form-item
                    label="应用系统建设厂商："
                    :label-width="formLabelWidth145"
                    prop="appBuildUnit"
                  >
                    <el-select v-model="form.appBuildUnit" style="width: 100%">
                      <el-option
                        v-for="item in appBuildUnitList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="6">
                  <el-form-item
                    label="数据来源分类："
                    :label-width="formLabelWidth"
                    prop="sourceClassify"
                  >
                    <CasderTreeSelect
                      ref="sourceClassify"
                      placeholder="请选择数据来源分类"
                      show-all-levels
                      clearable
                      filterable
                      size="small"
                      :data="sourceClassifyList"
                      :value="form.sourceClassify"
                      @change="sourceClassifyChange"
                    ></CasderTreeSelect>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item
                    label="来源数据协议："
                    :label-width="formLabelWidth"
                    prop="sourceCode"
                  >
                    <el-input
                      v-model="form.sourceCode"
                      :disabled="true"
                      :title="form.sourceCode"
                    ></el-input>
                    <el-popover
                      placement="right"
                      width="350"
                      trigger="hover"
                      style="position: absolute; right: -18px"
                    >
                      <div class="popover-text">
                        数据探查信息保存时，自动对前台来源数据进行编码，编码编制格式为“GA_SOURCE_5位数据来源代码_6位数据事权单位行政区域代码_5位流水号”
                      </div>
                      <el-icon style="color: #999999"
                        ><el-icon-question
                      /></el-icon>
                    </el-popover>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-col :span="24">
                <el-form-item
                  label="数据资源描述："
                  :label-width="formLabelWidth"
                  prop="resDesc"
                >
                  <el-input
                    v-model="form.resDesc"
                    type="textarea"
                    rows="4"
                    placeholder="填写数据的业务信息：1、数据产生的业务场景 2、数据涵盖的业务范围"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-form>
          </div>
          <div class="clearfix"></div>
        </div>
        <div class="field-exploration" v-if="showType == 'fieldExploration'">
          <div class="service-form">
            <div class="title-box title-box-first">
              <span>数据字段探查</span>
            </div>
            <div class="field-search">
              <div class="input-div">
                <el-input
                  class="el-input"
                  v-model="searchName"
                  placeholder="模糊检索(中文、英文、拼音)"
                  size="small"
                  clearable
                ></el-input>
                <el-button
                  type="primary"
                  size="small"
                  class="el-icon-search"
                  @click="queryTableStructure"
                ></el-button>
              </div>
              <div class="operate-div">
                <el-dropdown
                  style="margin-right: 10px"
                  trigger="click"
                  @command="detectTypeChange"
                >
                  <el-button type="primary" size="small">
                    探查
                    <el-icon class="el-icon--right"
                      ><el-icon-arrow-down
                    /></el-icon>
                  </el-button>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item command="空值率探查">
                      <el-button size="small" type="text">空值率探查</el-button>
                    </el-dropdown-item>
                    <el-dropdown-item command="取值范围探查">
                      <el-button size="small" type="text"
                        >取值范围探查</el-button
                      >
                    </el-dropdown-item>
                    <el-dropdown-item command="数据元探查">
                      <el-button size="small" type="text">数据元探查</el-button>
                    </el-dropdown-item>
                    <el-dropdown-item command="全部探查">
                      <el-button size="small" type="text">全部探查</el-button>
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
                <el-button
                  type="primary"
                  :icon="ElIconUpload"
                  size="small"
                  @click="importData"
                  >导入对标信息</el-button
                >
                <el-button
                  type="primary"
                  :icon="ElIconRefresh"
                  size="small"
                  @click="refresh"
                  style="margin-right: 10px"
                  >同步</el-button
                >
              </div>
            </div>
            <div class="my-dialog">
              <el-dialog
                :title="importTitle"
                @click="closeImportDialog"
                :visible.sync="importDialogVisible"
                :close-on-click-modal="false"
                style="width: 700px; margin: 0px auto"
              >
                <span class="import-title mb-m"
                  >选择整理好的数据结构文件（xls/xlsx）</span
                >
                <el-row>
                  <el-col :span="12">
                    <el-input
                      v-model="fileName"
                      size="small"
                      :readonly="true"
                    ></el-input>
                  </el-col>
                  <el-col :span="12">
                    <el-upload
                      ref="fileUpload"
                      :action="uploadUrl"
                      :multiple="false"
                      :limit="1"
                      accept=".xls, .xlsx"
                      :file-list="fileList"
                      :show-file-list="false"
                      :on-change="uploadChange"
                      :on-exceed="uploadExceed"
                      :auto-upload="false"
                    >
                      <el-button
                        slot="trigger"
                        type="primary"
                        size="small"
                        style="width: 80px"
                        >打开</el-button
                      >
                      <el-button
                        type="default"
                        style="margin-left: 10px"
                        @click="downloadTemplate()"
                        size="small"
                        >下载模板</el-button
                      >
                    </el-upload>
                  </el-col>
                </el-row>
                <div slot="footer" class="dialog-footer">
                  <el-button class="footer-btn" @click="cancelImportDialog"
                    >取 消</el-button
                  >
                  <el-button
                    class="footer-btn-submit"
                    type="primary"
                    @click="uploadFile"
                    >确 定</el-button
                  >
                </div>
              </el-dialog>
            </div>
            <div class="field-table">
              <el-table
                border
                ref="fieldTable"
                :data="fieldTableData"
                tooltip-effect="light"
                size="small"
                v-loading="fieldTableLoading"
                style="width: 100%; overflow-y: auto"
                height="100%"
                :header-cell-style="{ height: '38px', padding: '0px 0' }"
                :cell-style="{ height: '30px', padding: '3px 0' }"
                highlight-current-row
              >
                <el-table-column
                  align="center"
                  width="620"
                  fixed
                  label="原始数据结构"
                >
                  <el-table-column
                    prop="no"
                    align="center"
                    label="序号"
                    width="60"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="fieldName"
                    align="center"
                    label="字段名称"
                    min-width="100"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="comments"
                    align="center"
                    label="字段描述"
                    min-width="100"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="type"
                    align="center"
                    label="类型"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="length"
                    align="center"
                    label="长度"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span v-if="scope.row.length == 0">-</span>
                      <span v-else>{{ scope.row.length }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="nullAble"
                    align="center"
                    label="必填"
                    width="50px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span v-if="scope.row.nullAble == 1">是</span>
                      <span v-else></span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="isPrimaryKey"
                    align="center"
                    label="主键"
                    width="50px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span v-if="scope.row.isPrimaryKey == 2">是</span>
                      <span v-else></span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="isForeignKey"
                    align="center"
                    label="外键"
                    width="50px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span v-if="scope.row.isForeignKey == 2">是</span>
                      <span v-else></span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="isIndex"
                    align="center"
                    label="索引"
                    width="50px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span v-if="scope.row.isIndex == 2">是</span>
                      <span v-else></span>
                    </template>
                  </el-table-column>
                </el-table-column>
                <el-table-column align="center" label="数据字段探查">
                  <el-table-column
                    prop="numPercent"
                    align="center"
                    label="空值率(%)"
                    :formatter="numberPercentFormat"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="valueRange"
                    align="center"
                    label="取值范围"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="originalDxnry"
                    align="center"
                    label="原始字典"
                    width="128"
                  >
                    <template slot-scope="scope">
                      <el-select
                        class="pr-select"
                        size="mini"
                        filterable
                        clearable
                        placeholder="请选择"
                        v-model="scope.row['originalDxnry']"
                      >
                        <el-option
                          v-for="item in originalDxnryList"
                          :key="item.value"
                          :label="item.label + '(' + item.memo + ')'"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="determinerId"
                    align="center"
                    label="限定词映射"
                    width="128"
                  >
                    <template slot-scope="scope">
                      <el-select
                        class="pr-select"
                        size="mini"
                        filterable
                        clearable
                        v-model="scope.row['determinerId']"
                        @change="determinerChange($event, scope.row)"
                        placeholder="请选择"
                        :filter-method="determinerFilterMethod"
                        v-scroll-select="determinerLoadMore(xdcysRangeNumber)"
                        @visible-change="determinerVisibleChange"
                      >
                        <el-option
                          v-for="(item, index) in xdcysOptions.slice(
                            0,
                            xdcysRangeNumber
                          )"
                          :key="item.determinerId"
                          :label="
                            item.dChinseName + '(' + item.determinerId + ')'
                          "
                          :value="item.determinerId"
                        ></el-option>
                      </el-select>
                      <el-icon
                        style="
                          position: absolute;
                          top: 14px;
                          right: 6px;
                          cursor: pointer;
                        "
                        ><el-icon-view
                      /></el-icon>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="synFieldId"
                    align="center"
                    label="数据元映射"
                    width="128"
                  >
                    <template slot-scope="scope">
                      <el-select
                        class="pr-select"
                        filterable
                        remote
                        clearable
                        v-scroll-select="loadMore"
                        :remote-method="filterMethod"
                        @visible-change="
                          synlteFieldsFocus($event, scope.row['fieldName'])
                        "
                        @change="synlteFieldsChange(scope.row)"
                        size="mini"
                        :loading="sjyysLoading"
                        v-model="scope.row['synFieldId']"
                      >
                        <el-option
                          v-for="(item, index) in sjyysMap[
                            scope.row['fieldName']
                          ]"
                          :key="scope.row['fieldName'] + item.synFieldId"
                          :label="item.synFieldName"
                          :value="item.synFieldId"
                        >
                          <span style="float: left">{{
                            item.synFieldName
                          }}</span>
                          <span
                            style="
                              float: right;
                              color: #8492a6;
                              font-size: 13px;
                            "
                            >{{ item.score == 0 ? '' : item.score }}</span
                          >
                        </el-option>
                      </el-select>
                      <el-icon
                        style="
                          position: absolute;
                          top: 14px;
                          right: 6px;
                          cursor: pointer;
                        "
                        ><el-icon-view
                      /></el-icon>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="synFieldType"
                    align="center"
                    label="数据类型"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span
                        v-if="
                          scope.row.synFieldType &&
                          scope.row.type &&
                          scope.row.synFieldType.toUpperCase() ==
                            scope.row.type.toUpperCase()
                        "
                        >{{ scope.row.synFieldType }}</span
                      >
                      <span v-else :style="{ color: '#ff5959' }">{{
                        scope.row.synFieldType
                      }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="synFieldLength"
                    align="center"
                    label="数据长度"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span
                        v-if="scope.row.synFieldLength < scope.row.length"
                        :style="{ color: '#ff5959' }"
                        >{{ scope.row.synFieldLength }}</span
                      >
                      <span v-else>{{ scope.row.synFieldLength }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="elementId"
                    align="center"
                    label="数据要素"
                    width="128"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <el-select
                        class="pr-select"
                        v-model="scope.row['elementId']"
                        size="mini"
                        filterable
                        clearable
                        :filter-method="elementFilterMethod"
                        v-scroll-select="elementLoadMore(elementRangeNumber)"
                        @visible-change="elementVisibleChange"
                      >
                        <el-option
                          v-for="(item, index) in elementOptions.slice(
                            0,
                            elementRangeNumber
                          )"
                          :key="item.codeValId"
                          :label="item.valText"
                          :value="item.codeValId"
                        ></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="entityId"
                    align="center"
                    label="命名实体（语义）"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="dataDxnry"
                    align="center"
                    label="数据字典"
                    show-overflow-tooltip
                  ></el-table-column>
                </el-table-column>
              </el-table>
              <el-pagination
                @size-change="handleSizeChangeField"
                @current-change="handleCurrentChangeField"
                style="text-align: right; margin: 10px 0"
                :current-page="fieldPager.pageNo"
                :page-size="fieldPager.limit"
                :page-sizes="fieldPager.sizes"
                :total="fieldPager.total"
                layout="total, sizes,prev, pager, next, jumper"
              ></el-pagination>
            </div>
            <div class="title-box">
              <span>数据样例预览</span>
            </div>
            <div class="sample-table">
              <baseTable
                :frontPagination="true"
                :columns="sampleColumns"
                :data="sampleData"
                :loading="sampleTableLoading"
                :pager="samplePager"
                :height="scrollerHeight - 480"
                :headerStyle="{ height: '20px', padding: '6px 0 !important' }"
              ></baseTable>
            </div>
            <div class="my-dialog">
              <el-dialog
                title="限定词详情"
                @close="closeDeterminerDialog"
                :visible.sync="determinerDialogVisible"
                :close-on-click-modal="false"
                width="30%"
              >
                <el-form
                  :model="fieldDeterminerDetail"
                  size="small"
                  ref="determinerForm"
                  label-width="120px"
                >
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="中文名称：" prop="dChinseName">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.dChinseName"
                          v-model="fieldDeterminerDetail.dChinseName"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="标识符：" prop="dName">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.dName"
                          v-model="fieldDeterminerDetail.dName"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="内部标识符：" prop="determinerId">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.determinerId"
                          v-model="fieldDeterminerDetail.determinerId"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="制作厂商：" prop="facturer">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.facturer"
                          v-model="fieldDeterminerDetail.facturer"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="提交机构：" prop="regOrg">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.regOrg"
                          v-model="fieldDeterminerDetail.regOrg"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="提交日期：" prop="modDate">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.modDate"
                          v-model="fieldDeterminerDetail.modDate"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="修订人：" prop="author">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.author"
                          v-model="fieldDeterminerDetail.author"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="发布日期：" prop="releaseDate">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.releaseDate"
                          v-model="fieldDeterminerDetail.releaseDate"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="部标标准：" prop="determinerType">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.determinerType"
                          v-model="fieldDeterminerDetail.determinerType"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="限定词状态：" prop="determinerState">
                        <el-input
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.determinerState"
                          v-model="fieldDeterminerDetail.determinerState"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="24">
                      <el-form-item label="限定词描述：" prop="memo">
                        <el-input
                          type="textarea"
                          rows="3"
                          :readonly="detailReadonly"
                          :title="fieldDeterminerDetail.memo"
                          v-model="fieldDeterminerDetail.memo"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form>
              </el-dialog>
              <el-dialog
                title="数据元详情"
                @close="closeSynlteFieldDialog"
                :visible.sync="synlteFieldDialogVisible"
                :close-on-click-modal="false"
                width="30%"
              >
                <el-form
                  :model="synlteFieldDetail"
                  size="small"
                  ref="synlteFieldForm"
                  label-width="120px"
                >
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="数据元编码：" prop="fieldId">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.fieldId"
                          v-model="synlteFieldDetail.fieldId"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="中文名称 ：" prop="fieldNameCN">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.fieldNameCN"
                          v-model="synlteFieldDetail.fieldNameCN"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="中文全拼：" prop="fullChinese">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.fullChinese"
                          v-model="synlteFieldDetail.fullChinese"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="英文名称：" prop="columnNameEN">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.columnNameEN"
                          v-model="synlteFieldDetail.columnNameEN"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="标识符：" prop="simChinese">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.simChinese"
                          v-model="synlteFieldDetail.simChinese"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="建表字段名称：" prop="tableColumn">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.tableColumn"
                          v-model="synlteFieldDetail.tableColumn"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="同义词名称：" prop="synonyName">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.synonyName"
                          v-model="synlteFieldDetail.synonyName"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="语境：" prop="context">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.context"
                          v-model="synlteFieldDetail.context"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="版本号：" prop="versionNo">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.versionNo"
                          v-model="synlteFieldDetail.versionNo"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="部标标准：" prop="standard">
                        <el-input
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.standard"
                          v-model="synlteFieldDetail.standard"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="24">
                      <el-form-item label="备注说明：" prop="comments">
                        <el-input
                          type="textarea"
                          rows="3"
                          :readonly="detailReadonly"
                          :title="synlteFieldDetail.comments"
                          v-model="synlteFieldDetail.comments"
                        ></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form>
              </el-dialog>
            </div>
          </div>
        </div>
        <div
          class="dataset-exploration"
          v-if="showType == 'datasetExploration'"
        >
          <div class="title-box title-box-first">
            <span>数据集规模探查</span>
          </div>
          <div class="swiper-div">
            <swiper style="height: 120px; width: 100%" :options="swiperOption">
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 1 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 1"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-1"></div>
                    <div class="data-slide-right">
                      <p>存量数据记录规模</p>
                      <div class="right-text">
                        <span v-if="datasetFlag1 == 'el-icon-edit-outline'"
                          >{{ form.recordCounts }}{{ form.recordUnit }}</span
                        >
                        <div v-else>
                          <el-input
                            v-model="form.recordCounts"
                            style="width: 80px"
                            size="mini"
                            oninput="value=value.replace(/[^\d.]/g, '')"
                          ></el-input>
                          <el-select
                            v-model="form.recordUnit"
                            style="width: 70px; margin-left: 10px"
                            size="mini"
                          >
                            <el-option value="条" label="条"></el-option>
                            <el-option value="万条" label="万条"></el-option>
                            <el-option value="亿条" label="亿条"></el-option>
                          </el-select>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag1 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag1"
                          @click="datasetClick('datasetFlag1')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 2 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 2"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-2"></div>
                    <div class="data-slide-right">
                      <p>存量数据存储规模</p>
                      <div class="right-text">
                        <span v-if="datasetFlag2 == 'el-icon-edit-outline'"
                          >{{ form.physicalSize }}{{ form.physicalUnit }}</span
                        >
                        <div v-else>
                          <el-input
                            v-model="form.physicalSize"
                            style="width: 80px"
                            size="mini"
                            oninput="value=value.replace(/[^\d.]/g, '')"
                          ></el-input>
                          <el-select
                            v-model="form.physicalUnit"
                            style="width: 70px; margin-left: 10px"
                            size="mini"
                          >
                            <el-option value="KB" label="KB"></el-option>
                            <el-option value="MB" label="MB"></el-option>
                            <el-option value="GB" label="GB"></el-option>
                            <el-option value="TB" label="TB"></el-option>
                            <el-option value="PB" label="PB"></el-option>
                          </el-select>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag2 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag2"
                          @click="datasetClick('datasetFlag2')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 3 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 3"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-3"></div>
                    <div class="data-slide-right">
                      <p>增量数据记录规模</p>
                      <div class="right-text">
                        <span v-if="datasetFlag3 == 'el-icon-edit-outline'"
                          >{{ form.incRecordCounts
                          }}{{ form.incRecordUnit }}</span
                        >
                        <div v-else>
                          <el-input
                            v-model="form.incRecordCounts"
                            style="width: 80px"
                            size="mini"
                            oninput="value=value.replace(/[^\d.]/g, '')"
                          ></el-input>
                          <el-select
                            v-model="form.incRecordUnit"
                            style="width: 70px; margin-left: 10px"
                            size="mini"
                          >
                            <el-option value="条" label="条"></el-option>
                            <el-option value="万条" label="万条"></el-option>
                            <el-option value="亿条" label="亿条"></el-option>
                          </el-select>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag3 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag3"
                          @click="datasetClick('datasetFlag3')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 4 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 4"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-4"></div>
                    <div class="data-slide-right">
                      <p>增量数据存储规模</p>
                      <div class="right-text">
                        <span v-if="datasetFlag4 == 'el-icon-edit-outline'"
                          >{{ form.incPhysicalSize
                          }}{{ form.incPhysicalUnit }}</span
                        >
                        <div v-else>
                          <el-input
                            v-model="form.incPhysicalSize"
                            style="width: 80px"
                            size="mini"
                            oninput="value=value.replace(/[^\d.]/g, '')"
                          ></el-input>
                          <el-select
                            v-model="form.incPhysicalUnit"
                            style="width: 70px; margin-left: 10px"
                            size="mini"
                          >
                            <el-option value="KB" label="KB"></el-option>
                            <el-option value="MB" label="MB"></el-option>
                            <el-option value="GB" label="GB"></el-option>
                            <el-option value="TB" label="TB"></el-option>
                            <el-option value="PB" label="PB"></el-option>
                          </el-select>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag4 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag4"
                          @click="datasetClick('datasetFlag4')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 5 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 5"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-5"></div>
                    <div class="data-slide-right">
                      <p>数据资源存储周期</p>
                      <div class="right-text">
                        <span v-if="datasetFlag5 == 'el-icon-edit-outline'"
                          >{{ form.storeCycle }}{{ form.storeCycleUnit }}</span
                        >
                        <div v-else>
                          <el-input
                            v-model="form.storeCycle"
                            style="width: 80px"
                            size="mini"
                            :disabled="storeCycleDisabled"
                            oninput="value=value.replace(/[^\d]/g, '')"
                          ></el-input>
                          <el-select
                            v-model="form.storeCycleUnit"
                            style="width: 70px; margin-left: 10px"
                            size="mini"
                            @change="storeCycleUnitChange"
                          >
                            <el-option value="天" label="天"></el-option>
                            <el-option value="周" label="周"></el-option>
                            <el-option value="月" label="月"></el-option>
                            <el-option value="年" label="年"></el-option>
                            <el-option value="永久" label="永久"></el-option>
                          </el-select>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag5 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag5"
                          @click="datasetClick('datasetFlag5')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 6 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 6"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-6"></div>
                    <div class="data-slide-right">
                      <p>数据资源更新周期</p>
                      <div class="right-text">
                        <span v-if="datasetFlag6 == 'el-icon-edit-outline'">{{
                          form.updateCycle
                        }}</span>
                        <div v-else>
                          <el-select
                            v-model="form.updateCycle"
                            style="width: 90px; margin-left: 10px"
                            size="mini"
                          >
                            <el-option
                              value="不定时更新"
                              label="不定时更新"
                            ></el-option>
                            <el-option
                              value="一次性"
                              label="一次性"
                            ></el-option>
                            <el-option value="停更" label="停更"></el-option>
                            <el-option value="实时" label="实时"></el-option>
                            <el-option value="分" label="分"></el-option>
                            <el-option value="小时" label="小时"></el-option>
                            <el-option value="天" label="天"></el-option>
                            <el-option value="周" label="周"></el-option>
                            <el-option value="月" label="月"></el-option>
                            <el-option value="季" label="季"></el-option>
                            <el-option value="半年" label="半年"></el-option>
                            <el-option value="年" label="年"></el-option>
                          </el-select>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag6 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag6"
                          @click="datasetClick('datasetFlag6')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
              <swiper-slide class="swiper-slide-box">
                <div
                  class="data-swiper"
                  :class="swiperFlag == 7 ? 'data-swiper-active' : ''"
                  @click="swiperFlag = 7"
                >
                  <div class="data-slide">
                    <div class="data-slide-left data-slide-7"></div>
                    <div class="data-slide-right">
                      <p style="margin-bottom: 5px">数据资源更新模式</p>
                      <div class="right-text">
                        <span v-if="datasetFlag7 == 'el-icon-edit-outline'">
                          {{ form.updateType }}
                          <br />
                          <span class="right-desc">{{ form.updateDesc }}</span>
                        </span>
                        <div v-else>
                          <div style="margin-bottom: 2px">
                            <el-select
                              v-model="form.updateType"
                              style="width: 80px"
                              size="mini"
                            >
                              <el-option value="增量" label="增量"></el-option>
                              <el-option value="全量" label="全量"></el-option>
                              <el-option
                                value="一次性"
                                label="一次性"
                              ></el-option>
                              <el-option value="停更" label="停更"></el-option>
                            </el-select>
                          </div>
                          <div>
                            <el-input
                              v-model="form.updateDesc"
                              style="width: 140px"
                              size="mini"
                            ></el-input>
                          </div>
                        </div>
                      </div>
                      <div
                        :class="
                          datasetFlag7 == 'el-icon-edit-outline'
                            ? 'right-btn'
                            : 'right-btn-line-height'
                        "
                      >
                        <i
                          :class="datasetFlag7"
                          @click="datasetClick('datasetFlag7')"
                        ></i>
                      </div>
                    </div>
                    <div class="clearfix"></div>
                  </div>
                </div>
              </swiper-slide>
            </swiper>
            <div class="swiper-button-prev" slot="button-prev"></div>
            <div class="swiper-button-next" slot="button-next"></div>
          </div>
          <div class="title-box title-box-first">
            <span>数据集标准探查</span>
          </div>
          <div class="dataset-detect-operate">
            <el-button
              type="primary"
              size="small"
              @click="handleDetect"
              style="margin-right: 5px"
              :disabled="datasetTableLoading"
              >开始探查</el-button
            >
            <el-button
              v-if="datasetTableLoading"
              type="default"
              size="small"
              @click="stopDetect"
              style="margin-right: 5px"
              >结束探查</el-button
            >
          </div>
          <div class="dataset-table">
            <baseTable
              :frontPagination="true"
              :isIndex="true"
              :columns="datasetColumns"
              :data="datasetTable"
              :pager="datasetPager"
              :loading="datasetTableLoading"
              height="100%"
            >
              <el-table-column slot="special_oper" align="center" label="操作">
                <template slot-scope="scope">
                  <el-icon class="my-icon"><el-icon-view /></el-icon>
                  <el-icon class="my-icon"><el-icon-download /></el-icon>
                  <el-icon class="my-icon"><el-icon-document /></el-icon>
                </template>
              </el-table-column>
            </baseTable>
          </div>
        </div>
        <div
          class="problem-exploration"
          v-if="showType == 'problemExploration'"
        >
          <div class="title-box title-box-first">
            <span>现场调研问题</span>
          </div>
          <div class="problem-form">
            <el-form :model="form" ref="problemForm" size="small">
              <el-col :span="24">
                <el-form-item label label-width="0px" prop="detectQuestion">
                  <el-input
                    v-model="form.detectQuestion"
                    type="textarea"
                    rows="6"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-form>
          </div>
        </div>
        <div class="value-analysis" v-if="showType == 'valueAnalysis'"></div>
      </div>
      <div class="clearfix"></div>
    </div>
    <fieldBenchmarking
      :dialogVisible.sync="benchmarkingDetail"
      :datasetDetectInfo="datasetDetectInfo"
    ></fieldBenchmarking>
  </div>
</template>

<script>
import {
  CircleCheckFilled as ElIconStatusNormal,
  WarningFilled as ElIconStatusAbnormal,
  QuestionFilled as ElIconQuestion,
  ArrowDown as ElIconArrowDown,
  View as ElIconView,
  Download as ElIconDownload,
  Document as ElIconDocument,
  Upload as ElIconUpload,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import { _debounce } from '@/utils/index'
import PinyinMatch from 'pinyin-match'
import BaseUrl from '@/utils/baseUrl'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import fieldBenchmarking from './fieldBenchmarking'
import {
  getResourceById,
  getConnectInfoByResId,
} from '@/api/dataWarehouse/dataWarehouse'
import { getOriginalDictionaryNameList } from '@/api/dataStandardManager/elementCodeSetManage'
import {
  getTableDetectInfo,
  saveOrUpdateTableDetectInfo,
  getDetectCodeTable,
  getFieldCodeVal,
  getTableStructure,
  getExampleData,
  uploadFile,
  downloadTemplate,
  getFieldDeterminers,
  getSynlteFields,
  getFieldDeterminerDetails,
  getSynlteFieldDetails,
  saveOrUpdateFieldDetectInfo,
  saveTableExampleData,
  detectFieldNulls,
  detectFieldRange,
  detectFieldMetaInfo,
  detectFieldAll,
  getStandardOutTableIdBySourceId,
  getFieldDetectInfo,
  refreshTableStructure,
  getElementList,
  getDatasetDetectList,
  handleDatasetDetect,
  getDatasetDetectMapping,
  saveDatasetDetectMapping,
  exportDatasetDetectMapping,
} from '@/api/dataWarehouse/dataExploration'
import CasderTreeSelect from '@/components/CasderTreeSelect/index.vue'

export default {
  data() {
    let validateUnit = (rule, value, callback) => {
      if (value === '' || value === undefined || value === null) {
        callback()
      }
      if (!this.validateUnitOne(value)) {
        callback(new Error('不能选择第一级'))
      } else {
        callback()
      }
    }
    return {
      centerId: '',
      resourceId: '',
      resourceType: '',
      detectId: '',
      project: '',
      tableNameEN: '',
      tableNameCN: '',
      tableType: '',
      detectInfo: {},
      form: {
        detectId: '',
        resId: '',
        projectName: '',
        tableType: 0,
        tableNameEN: '',
        tableNameCN: '',
        userName: '',
        password: '',
        jdbcUrl: '',
        connectStatus: 0,
        dataFormat: '',
        provideType: '',
        provider: '',
        provideUnit: '',
        provideTel: '',
        provideTime: '',
        inceptor: '',
        inceptUnit: '',
        inceptTel: '',
        inceptTime: '',
        inceptDesc: '',
        inceptType: '',
        dataLevel: '',
        tradeClassify: '',
        businessMark: '',
        routineUnit: '',
        routineCode: '',
        routineLinkMan: '',
        routineTel: '',
        manageUnit: '',
        manageUnitCode: '',
        resPostion: '',
        postionDesc: '',
        appName: '',
        appCode: '',
        appManageUnit: '',
        appManageUnitName: '',
        appBuildUnit: '',
        sourceClassify: '',
        sourceCode: '',
        resDesc: '',
        recordCounts: '',
        recordUnit: '',
        physicalSize: '',
        physicalUnit: '',
        incRecordCounts: '',
        incRecordUnit: '',
        incPhysicalSize: '',
        incPhysicalUnit: '',
        storeCycle: '',
        storeCycleUnit: '',
        updateCycle: '',
        updateType: '',
        updateDesc: '',
        updateTime: '',
        createTime: '',
        isPartitioned: '',
        lastDDLTime: '',
        lastDMLTime: '',
        isRegistered: '',
        isApproved: '',
        wildcard: '*',
        isRecursion: 1,
        separator: '',
        detectQuestion: '',
        detectedType: '',
      },
      connectInfo: {},
      formRules: {
        tableNameCN: [
          { required: true, message: '请输入中文表名', trigger: 'blur' },
        ],
        dataFormat: [
          { required: true, message: '请选择数据格式', trigger: 'change' },
        ],
        provideType: [
          { required: true, message: '请选择提供方式', trigger: 'change' },
        ],
        centerName: [
          { required: true, message: '请输入数据中心', trigger: 'blur' },
        ],
        resName: [
          { required: true, message: '请输入数据仓库', trigger: 'blur' },
        ],
        resType: [
          { required: true, message: '请输入仓库类型', trigger: 'blur' },
        ],
        projectName: [
          {
            required: true,
            message:
              this.resourceType == 'ftp' ? '请输入项目空间' : '请输入父目录',
            trigger: 'blur',
          },
        ],
        inceptType: [
          { required: true, message: '请选择获取方式', trigger: 'change' },
        ],
        dataLevel: [
          { required: true, message: '请选择数据分级', trigger: 'change' },
        ],
        tradeClassify: [
          { required: true, message: '请选择行业类别', trigger: 'change' },
        ],
        businessMark: [
          { required: true, message: '请选择业务号段', trigger: 'change' },
        ],
        routineUnit: [
          { required: true, message: '请选择事权单位名称', trigger: 'change' },
          { required: true, validator: validateUnit, trigger: 'change' },
        ],
        routineCode: [
          { required: true, message: '请输入事权单位代码', trigger: 'blur' },
        ],
        manageUnit: [
          { required: true, message: '请选择管理单位名称', trigger: 'change' },
          { required: true, validator: validateUnit, trigger: 'change' },
        ],
        appManageUnitName: [
          {
            required: false,
            message: '请选择应用系统管理单位',
            trigger: 'change',
          },
          { required: false, validator: validateUnit, trigger: 'change' },
        ],
        manageUnitCode: [
          { required: true, message: '请输入管理单位代码', trigger: 'blur' },
        ],
        resPostion: [
          { required: true, message: '请选择数据资源位置', trigger: 'change' },
        ],
        appName: [
          { required: true, message: '请选择系统名称', trigger: 'change' },
        ],
        // appCode: [{required: true, message: '请输入应用系统编号', trigger: 'blur'}],
        appBuildUnit: [
          {
            required: true,
            message: '请选择应用系统建设厂商',
            trigger: 'change',
          },
        ],
        sourceClassify: [
          { required: true, message: '请选择数据来源分类', trigger: 'change' },
        ],
        // sourceCode: [{required: true, message: '请输入来源数据协议', trigger: 'blur'}],
        wildcard: [
          { required: true, message: '请输入文件名通配符', trigger: 'blur' },
        ],
        isRecursion: [
          {
            required: true,
            message: '请选择是否递归子目录',
            trigger: 'change',
          },
        ],
      },
      formCreate: {},
      options: {
        form: {
          size: 'small',
        },
        submitBtn: false,
        resetBtn: false,
      },
      formCreateRule: [
        {
          type: 'input',
          field: 'jdbcUrl',
          title: 'url：',
          value: '',
          validate: { required: true, message: '请输入url' },
          col: { md: { span: 6 } },
        },
        {
          type: 'input',
          field: 'username',
          title: '用户名：',
          value: '',
          validate: { required: true, message: '请输入用户名' },
          col: { md: { span: 6 } },
        },
        {
          type: 'input',
          field: 'password',
          title: '密码：',
          value: '',
          validate: { required: true, message: '请输入密码' },
          col: { md: { span: 6 } },
        },
        {
          type: 'input',
          field: 'connectStatus',
          title: '连接状态：',
          value: '',
          col: { md: { span: 6 } },
        },
      ],
      formLabelWidth: '130px',
      formLabelWidth140: '140px',
      formLabelWidth145: '145px',
      provideTypeList: [],
      dataFormatList: [],
      sourceClassifyList: [],
      appBuildUnitList: [],
      appNameList: [],
      resPostionList: [],
      routineUnitList: [],
      businessMarkList: [],
      tradeClassifyList: [],
      dataLevelList: [],
      inceptTypeList: [],
      showType: 'inceptExploration',
      searchName: '',
      detectType: '',
      fieldTableData: [],
      fieldTableDataAll: [],
      fieldTableLoading: false,
      fieldPager: {
        pageNo: 1,
        limit: 10,
        total: 0,
        sizes: [10, 20, 30, 50, 100],
      },
      detailReadonly: true,
      fieldDeterminerDetail: {},
      determinerDialogVisible: false,
      synlteFieldDetail: {},
      synlteFieldDialogVisible: false,
      pageNum: 1,
      queryInfo: '',
      fieldName: '',
      //原始字典列表
      originalDxnryList: [],
      xdcysList: [],
      xdcysOptions: [],
      xdcysRangeNumber: 50,
      xdcysLoading: false,
      sjyysVisible: false,
      sjyysList: [],
      sjyysMap: {},
      sjyysLoading: false,
      gadsjFieldId: '',
      elementList: [],
      elementOptions: [],
      elementRangeNumber: 50,
      sampleTableLoading: false,
      sampleData: [],
      sampleColumns: [],
      samplePager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      importTitle: '提示',
      importDialogVisible: false,
      uploadUrl: BaseUrl.uploadFileUrl,
      fileList: [],
      fileName: '',
      uploadSetting: [1],
      isGoToVisible: false,
      swiperOption: {
        slidesPerView: 4,
        spaceBetween: 10,
        slidesPerGroup: 4,
        loop: false,
        freeMode: true,
        loopFillGroupWithBlank: true,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      },
      swiperFlag: 0,
      datasetFlag1: 'el-icon-edit-outline',
      datasetFlag2: 'el-icon-edit-outline',
      datasetFlag3: 'el-icon-edit-outline',
      datasetFlag4: 'el-icon-edit-outline',
      datasetFlag5: 'el-icon-edit-outline',
      datasetFlag6: 'el-icon-edit-outline',
      datasetFlag7: 'el-icon-edit-outline',
      storeCycleDisabled: false,
      isSeparatorSettingVisible: true,
      separatorOther: '',
      standardDialogVisible: false,
      standardType: 'add',
      standardNameCode: '',
      standardName: '',
      standardNameList: [],
      datasetTableLoading: false,
      datasetPager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      datasetTable: [],
      datasetColumns: [
        {
          show: true,
          prop: 'objectName',
          label: '数据项集名称',
          minWidth: '160',
        },
        {
          show: true,
          prop: 'protocolCode',
          label: '数据项集编码',
          minWidth: '160',
        },
        {
          show: true,
          prop: 'score',
          label: '契合度',
          minWidth: '160',
        },
        {
          show: true,
          prop: 'sourceMatchRate',
          label: '原始数据项覆盖情况',
          minWidth: '160',
        },
        {
          show: true,
          prop: 'standardMatchRate',
          label: '标准数据元覆盖情况',
          minWidth: '160',
        },
      ],
      benchmarkingDetail: false,
      datasetDetectInfo: {},
      explorationLoading: false,
      ElIconUpload,
      ElIconRefresh,
    }
  },
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    fieldBenchmarking,
    CasderTreeSelect,
    ElIconStatusNormal,
    ElIconStatusAbnormal,
    ElIconQuestion,
    ElIconArrowDown,
    ElIconView,
    ElIconDownload,
    ElIconDocument,
  },
  name: 'dataExploration',
  mounted() {
    // 路由传递参数
    this.resourceId = this.$route.query.resourceId
    this.resourceType = this.$route.query.resourceType
    this.detectId = this.$route.query.detectId
    this.project = this.$route.query.project
    this.tableNameEN = this.$route.query.tableNameEN
    this.tableNameCN = this.$route.query.tableNameCN
    this.tableType = this.$route.query.tableType
    // 获取探查信息
    this.getTableDetectInfo()
    // 下拉项
    this.getDetectCodeTable('provideType')
    this.getDetectCodeTable('dataFormat')
    this.getDetectCodeTable('inceptType')
    this.getDetectCodeTable('resPostion')
    // 标准下拉项
    this.getFieldCodeVal('appBuildUnit')
    this.getFieldCodeVal('businessMark')
    this.getFieldCodeVal('tradeClassify')
    this.getFieldCodeVal('dataLevel')
    this.getFieldCodeVal('appName')
    // 获取数据结构
    this.getTableStructure()
    // 获取限定词
    this.getFieldDeterminers()
    // 获取数据要素
    this.getElementList()
    // 获取数据集标准探查列表
    this.getDatasetDetectList()
    //获取原始字典
    this.getOriginalDictionaryNameList()
  },
  methods: {
    // 校验管理单位、事权单位、应用系统管理单位不能只选一级
    validateUnitOne(value) {
      if (value && value.length == 1) {
        return false
      } else {
        return true
      }
    },
    // 映射查看
    benchmarkingDetailShow(row) {
      this.benchmarkingDetail = true
      this.datasetDetectInfo = row
      this.datasetDetectInfo.sourceName = this.tableNameCN
      this.datasetDetectInfo.fieldInfoList = this.fieldTableDataAll
    },
    // 数据集标准探查获取
    getDatasetDetectList() {
      let _this = this,
        params = {
          resId: _this.resourceId,
          projectName: _this.project,
          tableNameEn: _this.tableNameEN,
          fieldInfoList: _this.fieldTableDataAll,
        }
      _this.datasetTableLoading = true
      return new Promise((resolve, reject) => {
        getDatasetDetectList(params)
          .then((response) => {
            resolve(response)
            let data = response.data
            if (null == data && response.message == 'DETECT_ING') {
              _this.getDatasetDetectList()
            } else {
              _this.datasetTableLoading = false
              _this.datasetTable = data ? data : []
              _this.datasetPager.total = _this.datasetTable.length
            }
          })
          .catch((error) => {
            _this.datasetTableLoading = false
            if (error && error.message == 'Detect Canceled') {
              console.log('Detect Canceled.')
            } else {
              reject(error)
            }
          })
      })
    },
    // 数据集标准探查操作
    handleDetect() {
      if (this.datasetTable.length > 0) {
        this.$confirm('是否重新探查?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.startDetect()
          })
          .catch(() => {})
      } else {
        this.startDetect()
      }
    },
    // 数据集标准探查开始
    startDetect() {
      let _this = this,
        params = {
          resId: _this.resourceId,
          projectName: _this.project,
          tableNameEn: _this.tableNameEN,
          tableNameCn: _this.tableNameCN,
          exampleDataStr: JSON.stringify(_this.sampleData),
          fieldInfoList: _this.fieldTableDataAll,
        }
      _this.datasetTableLoading = true
      return new Promise((resolve, reject) => {
        handleDatasetDetect(params)
          .then((response) => {
            resolve(response)
            _this.datasetTableLoading = false
            this.getDatasetDetectList()
          })
          .catch((error) => {
            _this.datasetTableLoading = false
            reject(error)
          })
      })
    },
    // 结束探查
    stopDetect() {
      if (typeof window.cancelWay == 'function') {
        window.cancelWay('Detect Canceled')
      }
    },
    // 保存映射
    saveMapping(row) {
      let param = {
        resId: row.resId,
        projectName: row.projectName,
        tableNameEn: row.tableNameEn,
        protocolCode: row.protocolCode,
        sourceName: row.sourceName,
        objectName: row.objectName,
        matchInfo: row.matchInfo,
        fieldInfoList: this.fieldTableDataAll,
      }
      return new Promise((resolve, reject) => {
        saveDatasetDetectMapping(param)
          .then((response) => {
            resolve(response)
            this.detailData = response.data
            this.sendMessage('保存成功', 'success')
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 导出映射
    exportMapping(row) {
      let param = {
        resId: row.resId,
        projectName: row.projectName,
        tableNameEn: row.tableNameEn,
        protocolCode: row.protocolCode,
        sourceName: row.sourceName,
        objectName: row.objectName,
        matchInfo: row.matchInfo,
        fieldInfoList: this.fieldTableDataAll,
      }
      return new Promise((resolve, reject) => {
        exportDatasetDetectMapping(param)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据集标准探查映射关系.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.sendMessage('导出成功', 'success')
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    numberPercentFormat(row) {
      return (row.numPercent * 100).toFixed(2)
    },
    // 数据集规模探查校验
    datasetClick(flag) {
      if (flag == 'datasetFlag1') {
        if (this.datasetFlag1 == 'el-icon-check') {
          if (!this.form.recordCounts) {
            this.sendMessage('请输入存量数据记录规模数量', 'warning')
            return false
          }
          if (!this.form.recordUnit) {
            this.sendMessage('请选择存量数据记录规模单位', 'warning')
            return false
          }
        }
        this.datasetFlag1 =
          this.datasetFlag1 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      } else if (flag == 'datasetFlag2') {
        if (this.datasetFlag2 == 'el-icon-check') {
          if (!this.form.physicalSize) {
            this.sendMessage('请输入存量数据存储规模数量', 'warning')
            return false
          }
          if (!this.form.physicalUnit) {
            this.sendMessage('请选择存量数据存储规模单位', 'warning')
            return false
          }
        }
        this.datasetFlag2 =
          this.datasetFlag2 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      } else if (flag == 'datasetFlag3') {
        if (this.datasetFlag3 == 'el-icon-check') {
          if (!this.form.incRecordCounts) {
            this.sendMessage('请输入增量数据记录规模数量', 'warning')
            return false
          }
          if (!this.form.incRecordUnit) {
            this.sendMessage('请选择增量数据记录规模单位', 'warning')
            return false
          }
        }
        this.datasetFlag3 =
          this.datasetFlag3 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      } else if (flag == 'datasetFlag4') {
        if (this.datasetFlag4 == 'el-icon-check') {
          if (!this.form.incPhysicalSize) {
            this.sendMessage('请输入增量数据存储规模数量', 'warning')
            return false
          }
          if (!this.form.incPhysicalUnit) {
            this.sendMessage('请选择增量数据存储规模单位', 'warning')
            return false
          }
        }
        this.datasetFlag4 =
          this.datasetFlag4 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      } else if (flag == 'datasetFlag5') {
        if (this.datasetFlag5 == 'el-icon-check') {
          if (!this.form.storeCycle && !this.storeCycleDisabled) {
            this.sendMessage('请输入数据资源存储周期数量', 'warning')
            return false
          }
          if (!this.form.storeCycleUnit) {
            this.sendMessage('请选择数据资源存储周期单位', 'warning')
            return false
          }
        }
        this.datasetFlag5 =
          this.datasetFlag5 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      } else if (flag == 'datasetFlag6') {
        if (this.datasetFlag6 == 'el-icon-check') {
          if (!this.form.updateCycle) {
            this.sendMessage('请选择数据资源更新周期', 'warning')
            return false
          }
        }
        this.datasetFlag6 =
          this.datasetFlag6 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      } else if (flag == 'datasetFlag7') {
        if (this.datasetFlag7 == 'el-icon-check') {
          if (!this.form.updateType) {
            this.sendMessage('请选择数据资源更新模式', 'warning')
            return false
          }
          if (!this.form.updateDesc && this.form.updateType != '停更') {
            this.sendMessage('请输入数据资源更新时间点', 'warning')
            return false
          }
        }
        this.datasetFlag7 =
          this.datasetFlag7 == 'el-icon-edit-outline'
            ? 'el-icon-check'
            : 'el-icon-edit-outline'
      }
      return true
    },
    // TAB切换
    showTypeChange(type) {
      this.showType = type
      this.cancelDetect()
    },
    // 探查取消
    cancelDetect() {
      if (this.fieldTableLoading) {
        if (typeof window.cancelWay == 'function') {
          window.cancelWay('Request Canceled')
          this.getTableStructure()
        }
      }
    },
    // 系统名称选择
    appNameChange(val, label, node) {
      this.form.appName = val

      this.form.appCode = node ? node.value : ''
    },
    // 事权单位名称选择
    routineUnitChange(val, label, node) {
      this.form.routineUnit = val
      this.form.routineCode = node ? node.value : ''
    },
    // 管理单位名称选择
    manageUnitChange(val, label, node) {
      this.form.manageUnitCode = node ? node.value : ''
      this.form.manageUnit = val
    },
    appManageUnitChange(val, label, node) {
      this.form.appManageUnitName = val
      this.form.appManageUnit = node ? node.value : ''
      this.$forceUpdate()

      this.$refs.businessForm.validateField('appManageUnitName')
    },
    // 数据来源分类选择
    sourceClassifyChange(val) {
      this.form.sourceClassify = val
    },
    // 存储周期选择
    storeCycleUnitChange(val) {
      if (val == '永久') {
        this.form.storeCycle = ''
        this.storeCycleDisabled = true
      } else {
        this.storeCycleDisabled = false
      }
    },
    // 字段分隔符选择
    separatorChange(val) {
      this.separatorOther = ''
    },
    // 字段分隔符设置
    handleSeparatorSetting() {
      if (this.form.separatorOther) {
        this.isSeparatorSettingVisible = true
        this.getExampleData()
      } else {
        this.sendMessage('请设置字段分隔符', 'warning')
      }
    },
    // 取消
    handleCancel() {
      window.opener = null
      window.open('about:blank', '_top').close()
    },
    // 转到数据定义
    jumpStandardPage() {
      if (this.disabledAdd) {
        return
      }
      this.standardDialogVisible = true
      let params = {
        sourceId: this.form.sourceCode,
        sourceCode: this.form.appCode,
        sourceFirmCode: this.form.appBuildUnit,
      }
      return new Promise((resolve, reject) => {
        getStandardOutTableIdBySourceId(params)
          .then((response) => {
            resolve(response)
            if (response.data && response.data.length > 0) {
              this.standardNameList = response.data
              this.standardNameCode = response.data[0].value
              this.standardName = response.data[0].label
              this.standardType = 'query'
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 带参数跳转数据集标准定义
    jumpToStandardPage() {
      let param = {
        jumpType: this.standardType == 'query' ? 'edit' : 'add',
        jumpUrl: 'explorationAnalysis',
        dataId: this.resourceId,
        project: this.project,
        tableName: this.tableNameEN,
        tableId: this.standardNameCode,
        centerID: this.centerId,
        dataStandardTableId: this.standardNameCode,
        dataStandardTableName: this.standardName,
        dataSourceName: this.form.tableNameCN,
        realTablename: this.form.tableNameEN,
        sourceId: this.form.sourceCode,
        codeTextTd: this.form.appName,
        sourceClassIds: this.form.sourceClassify,
        dataLevel: this.form.dataLevel,
      }
      console.log('param===', param)
      let routeData = this.$router.resolve({
        name: 'dataStandardDefinition',
        query: param,
      })
      window.open(routeData.href, '_blank')
      this.standardDialogVisible = false
    },
    // 转到数据集成
    jumpIntegrationPage() {},
    // 保存
    handleSave() {
      this.$refs.inceptForm.validate((valid) => {
        if (valid) {
          this.$refs.serviceForm.validate((valid) => {
            if (valid) {
              this.$refs.businessForm.validate((valid) => {
                if (valid) {
                  // 数据集探查校验
                  if (this.datasetFlag1 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag1')) {
                      return false
                    }
                  }
                  if (this.datasetFlag2 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag2')) {
                      return false
                    }
                  }
                  if (this.datasetFlag3 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag3')) {
                      return false
                    }
                  }
                  if (this.datasetFlag4 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag4')) {
                      return false
                    }
                  }
                  if (this.datasetFlag5 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag5')) {
                      return false
                    }
                  }
                  if (this.datasetFlag6 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag6')) {
                      return false
                    }
                  }
                  if (this.datasetFlag7 == 'el-icon-check') {
                    if (!this.datasetClick('datasetFlag7')) {
                      return false
                    }
                  }

                  this.form.sourceClassify =
                    this.$refs['sourceClassify'].getNodeLabel().value
                  this.form.manageUnitCode =
                    this.$refs['manageUnit'].getNodeLabel().value

                  this.form.routineCode =
                    this.$refs['routineUnit'].getNodeLabel().value
                  this.form.appCode = this.$refs['appName'].getNodeLabel().value

                  this.saveData() // 改成同步调用
                } else {
                  this.sendMessage('请填写必填项', 'warning')
                  return false
                }
              })
            } else {
              this.sendMessage('请填写必填项', 'warning')
              return false
            }
          })
        } else {
          this.sendMessage('请填写必填项', 'warning')
          return false
        }
      })
    },
    /**
     * @description 判断status是否为1，不为1返回true,并设置explorationLoading为false
     * @return true,false
     */
    checkStatus(status) {
      if (status !== 1) {
        this.explorationLoading = false
        return true
      }
      return false
    },
    /**
     * @Description 保存数据，改成同步依次调用接口，报错提示走原来的逻辑
     */
    async saveData() {
      this.explorationLoading = true
      const { checkStatus } = this
      try {
        const { status: infoStatus } = await this.handleInfoSave()
        if (checkStatus(infoStatus)) return false
        const { status: fieldStatus } = await this.handleFieldSave()
        if (checkStatus(fieldStatus)) return false
        const { status: sampleStatus } = await this.handleSampleSave()
        if (checkStatus(sampleStatus)) return false
        this.explorationLoading = false
        this.sendMessage('保存成功', 'success')
      } catch (error) {
        this.explorationLoading = false
        this.sendMessage(error.message || '出错了', 'error')
      }
    },
    // 探查信息保存
    handleInfoSave() {
      let params = {
        ...this.form,
      }
      params.manageUnit = this.$refs['manageUnit']
        ? this.$refs['manageUnit'].getNodeLabel().bakLabel
        : ''
      params.routineUnit = this.$refs['routineUnit']
        ? this.$refs['routineUnit'].getNodeLabel().bakLabel
        : ''
      params.appName = this.$refs['appName']
        ? this.$refs['appName'].getNodeLabel().bakLabel
        : ''

      return new Promise((resolve, reject) => {
        saveOrUpdateTableDetectInfo(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              // 保存值回填
              this.tableNameCN = response.data.tableNameCN
              this.tableNameEN = response.data.tableNameEN
              this.form.detectId = response.data.detectId
              this.form.detectedType = response.data.detectedType
              this.detectId = response.data.detectId
              this.form.sourceCode = response.data.sourceCode
              this.form.tableType = response.data.tableType
              // this.sendMessage('保存成功', 'success');
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 探查字段保存
    handleFieldSave() {
      let fieldInfos = this.fieldTableDataAll
      fieldInfos.forEach((v) => {
        v.resId = this.resourceId
        v.projectName = this.project
        v.tableName = this.tableNameEN
      })
      return new Promise((resolve, reject) => {
        saveOrUpdateFieldDetectInfo(fieldInfos)
          .then((response) => {
            resolve(response)
            if (response.data) {
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 样例数据保存
    handleSampleSave() {
      let params = {
        resId: this.resourceId,
        projectName: this.project,
        tableNameEN: this.tableNameEN,
        dataList: this.sampleData,
      }
      return new Promise((resolve, reject) => {
        saveTableExampleData(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据源信息
    getResourceById(resourceId) {
      let params = { resourceId: resourceId },
        _this = this
      return new Promise((resolve, reject) => {
        getResourceById(params)
          .then((response) => {
            resolve(response)
            _this.centerId = response.data.centerId
            _this.form.resName = response.data.resName
            _this.form.resType = response.data.resType
            _this.form.centerName = response.data.centerName
            _this.form.connectStatus = response.data.status
            // 生成数据资源描述
            if (!_this.form.detectId || _this.form.detectedType == 1) {
              _this.form.resDesc =
                '数据源名称：' +
                _this.form.resName +
                '\n数据源类型：' +
                _this.form.resType +
                '\n' +
                _this.form.resDesc
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据源连接信息
    getConnectInfoByResId(resourceId) {
      let params = { resourceId: resourceId },
        _this = this
      return new Promise((resolve, reject) => {
        getConnectInfoByResId(params)
          .then((response) => {
            resolve(response)
            _this.form.userName = response.data.userName
            _this.form.password = response.data.password
            _this.form.jdbcUrl = response.data.jdbcUrl
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取探查信息
    getTableDetectInfo() {
      let _this = this,
        params = {
          resourceId: _this.resourceId,
          project: _this.project,
          tableNameEN: _this.tableNameEN,
        }
      return new Promise((resolve, reject) => {
        getTableDetectInfo(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.form = response.data
            }
            this.$nextTick(() => {
              this.$refs.inceptForm.clearValidate()
              this.$refs.serviceForm.clearValidate()
              this.$refs.businessForm.clearValidate()
            })
            _this.form.resId = this.resourceId
            _this.form.projectName = this.project
            _this.form.tableNameEN = this.tableNameEN
            if (this.tableType) {
              _this.form.tableType = this.tableType
            }
            if (_this.form.detectId) {
              this.detectId = _this.form.detectId
              this.tableNameCN = _this.form.tableNameCN
            } else {
              _this.form.detectId = this.detectId
              _this.form.tableNameCN = this.tableNameCN
            }
            // 默认值
            if (_this.form.isRecursion == 0) {
              _this.form.isRecursion = 1
            }
            if (!_this.form.wildcard) {
              _this.form.wildcard = '*'
            }
            _this.storeCycleUnitChange(_this.form.storeCycleUnit)
            _this.$set(_this.form, JSON.parse(JSON.stringify(_this.form)))

            // 生成数据资源描述
            if (!_this.form.detectId || _this.form.detectedType == 1) {
              _this.form.resDesc =
                '连接信息：' +
                (_this.form.jdbcUrl ? _this.form.jdbcUrl : '') +
                '\n项目名：' +
                _this.project
            }
            // 获取仓库概况信息
            this.getResourceById(this.resourceId)
            // 级联下拉
            this.getFieldCodeVal('routineUnit')
            this.getFieldCodeVal('sourceClassify')
            this.getFieldCodeVal('appName')
          })
          .catch((error) => {
            // 级联下拉
            this.getFieldCodeVal('routineUnit')
            this.getFieldCodeVal('sourceClassify')
            this.getFieldCodeVal('appName')
            reject(error)
          })
      })
    },
    // 下拉框数据
    getDetectCodeTable(type) {
      let _this = this,
        params = {
          queryKey: type,
        }
      return new Promise((resolve, reject) => {
        getDetectCodeTable(params)
          .then((response) => {
            resolve(response)
            if (type == 'provideType') {
              _this.provideTypeList = response.data
            } else if (type == 'dataFormat') {
              _this.dataFormatList = response.data
            } else if (type == 'inceptType') {
              _this.inceptTypeList = response.data
            } else if (type == 'resPostion') {
              _this.resPostionList = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getFieldCodeVal(type) {
      let _this = this,
        params = {
          queryKey: type,
        }
      return new Promise((resolve, reject) => {
        getFieldCodeVal(params)
          .then((response) => {
            resolve(response)
            if (type == 'dataLevel') {
              _this.dataLevelList = response.data
            } else if (type == 'tradeClassify') {
              _this.tradeClassifyList = response.data
            } else if (type == 'businessMark') {
              _this.businessMarkList = response.data
            } else if (type == 'appBuildUnit') {
              _this.appBuildUnitList = response.data
            } else if (type == 'appName') {
              _this.appNameList = response.data
              _this.handleCascader(_this.appNameList)
              if (this.form.appCode) {
                let appNameArray = _this.fillBackTheCascader(
                  this.form.appCode,
                  _this.appNameList
                )
                appNameArray.push(this.form.appCode)
                this.form.appName = appNameArray
              }
            } else if (type == 'routineUnit') {
              const arr = response.data || []

              _this.routineUnitList = arr.map((item) => {
                return { ...item, disabled: true }
              })

              _this.handleCascader(_this.routineUnitList)
              if (this.form.routineCode) {
                let routineUnitArray = _this.fillBackTheCascader(
                  this.form.routineCode,
                  _this.routineUnitList
                )
                routineUnitArray.push(this.form.routineCode)
                this.form.routineUnit = routineUnitArray
              }
              if (this.form.manageUnitCode) {
                let manageUnitArray = _this.fillBackTheCascader(
                  this.form.manageUnitCode,
                  _this.routineUnitList
                )
                manageUnitArray.push(this.form.manageUnitCode)
                this.form.manageUnit = manageUnitArray
              }
              if (this.form.appManageUnit) {
                let appManageUnitArray = _this.fillBackTheCascader(
                  this.form.appManageUnit,
                  _this.routineUnitList
                )
                appManageUnitArray.push(this.form.appManageUnit)
                this.form.appManageUnitName = appManageUnitArray
              }
            } else if (type == 'sourceClassify') {
              _this.sourceClassifyList = response.data
              _this.handleCascader(_this.sourceClassifyList)
              if (this.form.sourceClassify) {
                let sourceClassifyArray = _this.fillBackTheCascader(
                  this.form.sourceClassify,
                  _this.sourceClassifyList
                )
                sourceClassifyArray.push(this.form.sourceClassify)
                this.form.sourceClassify = sourceClassifyArray
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 级联回显
    fillBackTheCascader(code, data) {
      function dfs(data, code, parents) {
        for (let i = 0; i < data.length; i++) {
          let item = data[i]
          if (code == item.value) {
            return parents
          }
          if (!item.children || !item.children.length) {
            continue
          }
          parents.push(item.value)
          if (item.children && dfs(item.children, code, parents).length) {
            return parents
          }
          parents.pop()
        }
        return []
      }
      return dfs(data, code, [])
    },
    // 级联空节点处理
    handleCascader(data) {
      for (let i = 0; i < data.length; i++) {
        if (data[i].children) {
          if (data[i].children.length == 0) {
            data[i].children = undefined
          } else {
            this.handleCascader(data[i].children)
          }
        }
      }
    },
    // 探查选择
    detectTypeChange(val) {
      if (val == '空值率探查') {
        this.detectNulls()
      } else if (val == '取值范围探查') {
        this.detectRange()
      } else if (val == '数据元探查') {
        this.detectMeta()
      } else if (val == '全部探查') {
        this.detectAll()
      }
    },
    // 空值率探查
    detectNulls() {
      let _this = this,
        params = {
          resId: _this.resourceId,
          project: _this.project,
          tableNameEN: _this.tableNameEN,
        }
      _this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        detectFieldNulls(params)
          .then((response) => {
            resolve(response)
            _this.fieldTableLoading = false
            let data = response.data
            data.forEach((v) => {
              let item = this.fieldTableDataAll.find(
                (e) => e.fieldName === v.fieldName
              )
              if (item) {
                v.valueRange = item.valueRange
                v.originalDxnry = item.originalDxnry
                v.determinerId = item.determinerId
                v.determiner = item.determiner
                v.synFieldName = item.synFieldName
                v.synFieldType = item.synFieldType
                v.synFieldLength = item.synFieldLength
                v.elementId = item.elementId
                v.elementName = item.elementName
                v.entityId = item.entityId
                v.entityName = item.entityName
                v.dataDxnry = item.dataDxnry
                v.dataDxnryId = item.dataDxnryId
                v.gadsjFieldId = item.gadsjFieldId
              }
            })
            this.fieldTableDataAll = data
            _this.handleFieldInfos(response.data)
          })
          .catch((error) => {
            _this.fieldTableLoading = false
            if (error && error.message == 'Request Canceled') {
              console.log('Request canceled.')
            } else {
              reject(error)
            }
          })
      })
    },
    // 取值范围探查
    detectRange() {
      let _this = this,
        params = {
          resId: _this.resourceId,
          project: _this.project,
          tableNameEN: _this.tableNameEN,
        }
      this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        detectFieldRange(params)
          .then((response) => {
            resolve(response)
            this.fieldTableLoading = false
            let data = response.data
            data.forEach((v) => {
              let item = this.fieldTableDataAll.find(
                (e) => e.fieldName === v.fieldName
              )
              if (item) {
                v.numPercent = item.numPercent
                v.originalDxnry = item.originalDxnry
                v.determinerId = item.determinerId
                v.determiner = item.determiner
                v.synFieldName = item.synFieldName
                v.synFieldType = item.synFieldType
                v.synFieldLength = item.synFieldLength
                v.elementId = item.elementId
                v.elementName = item.elementName
                v.entityId = item.entityId
                v.entityName = item.entityName
                v.dataDxnry = item.dataDxnry
                v.dataDxnryId = item.dataDxnryId
                v.gadsjFieldId = item.gadsjFieldId
              }
            })
            this.fieldTableDataAll = data
            this.handleFieldInfos(response.data)
          })
          .catch((error) => {
            this.fieldTableLoading = false
            if (error && error.message == 'Request Canceled') {
              console.log('Request canceled.')
            } else {
              reject(error)
            }
          })
      })
    },
    // 数据元探查
    detectMeta(param) {
      let _this = this,
        params = {
          resId: _this.resourceId,
          projectName: _this.project,
          tableNameEn: _this.tableNameEN,
          tableNameCn: _this.tableNameCN,
          exampleDataStr: JSON.stringify(_this.sampleData),
          fieldInfoList: _this.fieldTableDataAll,
        }
      this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        detectFieldMetaInfo(param ? param : params)
          .then((response) => {
            resolve(response)
            this.fieldTableLoading = false
            let data = response.data
            if (null == data && response.message == 'DETECTED') {
              this.confirmDetectMeta(params)
            } else {
              console.log('数据元探查结束')
            }
          })
          .catch((error) => {
            this.fieldTableLoading = false
            if (error && error.message == 'Request Canceled') {
              console.log('Request canceled.')
            } else {
              reject(error)
            }
          })
      })
    },
    // 是否重新进行数据元探查
    confirmDetectMeta(params) {
      this.$confirm('是否重新进行数据元探查?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          params.key = 'Y'
          this.detectMeta(params)
        })
        .catch(() => {})
    },
    // 全部探查
    detectAll() {
      let _this = this,
        params = {
          resId: _this.resourceId,
          projectName: _this.project,
          tableNameEn: _this.tableNameEN,
          tableNameCn: _this.tableNameCN,
          exampleDataStr: JSON.stringify(_this.sampleData),
          fieldInfoList: _this.fieldTableDataAll,
          key: 'Y',
        }
      this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        detectFieldAll(params)
          .then((response) => {
            resolve(response)
            this.fieldTableLoading = false
            let data = response.data
            data.forEach((v) => {
              let item = this.fieldTableDataAll.find(
                (e) => e.fieldName === v.fieldName
              )
              if (item) {
                v.originalDxnry = item.originalDxnry
                v.determinerId = item.determinerId
                v.determiner = item.determiner
                v.synFieldName = item.synFieldName
                v.synFieldType = item.synFieldType
                v.synFieldLength = item.synFieldLength
                v.elementId = item.elementId
                v.elementName = item.elementName
                v.entityId = item.entityId
                v.entityName = item.entityName
                v.dataDxnry = item.dataDxnry
                v.dataDxnryId = item.dataDxnryId
                v.gadsjFieldId = item.gadsjFieldId
              }
            })
            this.fieldTableDataAll = data
            this.handleFieldInfos(response.data)
          })
          .catch((error) => {
            this.fieldTableLoading = false
            if (error && error.message == 'Request Canceled') {
              console.log('Request canceled.')
            } else {
              reject(error)
            }
          })
      })
    },
    // 导入弹框关闭
    closeImportDialog() {
      this.importDialogVisible = false
      this.uploadSetting = [1]
      this.fileList = []
      this.fileName = ''
    },
    // 导入
    importData() {
      this.cancelDetect()
      this.importDialogVisible = true
    },
    // 上传
    uploadFile() {
      if (this.fileList.length == 0) {
        this.sendMessage('请选择要上传的文件', 'warning')
        return
      }
      let formData = new FormData()
      formData.append('multipartFile', this.fileList[0])
      // 默认字段对标信息
      formData.append('type', 2)
      formData.append('fieldsInfo', JSON.stringify(this.fieldTableDataAll))
      return new Promise((resolve, reject) => {
        uploadFile(formData)
          .then((response) => {
            resolve(response)
            this.sendMessage('导入成功', 'success')
            this.closeImportDialog()
            this.fieldTableDataAll = response.data
            this.handleFieldInfos(response.data)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 选择文件
    uploadChange(file, fileList) {
      let fileName = file.name
      if (!fileName.endsWith('xls') && !fileName.endsWith('xlsx')) {
        this.sendMessage('只支持"xls、xlsx"类型文件上传', 'warning')
        fileList = []
        this.fileList = []
        return false
      } else {
        this.fileName = fileName
        this.fileList = fileList.length > 0 ? [file.raw] : []
      }
    },
    // 重选文件
    uploadExceed(files, fileList) {
      this.$set(fileList[0], 'raw', files[0])
      this.$set(fileList[0], 'name', files[0].name)
      this.$refs['fileUpload'].clearFiles()
      this.$refs['fileUpload'].handleStart(files[0])
    },
    // 取消
    cancelImportDialog() {
      this.importDialogVisible = false
      this.fileName = ''
      this.fileList = []
      this.uploadSetting = [1]
    },
    // 下载模板
    downloadTemplate() {
      return new Promise((resolve, reject) => {
        downloadTemplate()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '源数据物理结构模板.xlsx'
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
    // 同步
    refresh() {
      if (this.fieldTableLoading) {
        if (typeof window.cancelWay == 'function') {
          window.cancelWay('Request Canceled')
        }
      }
      this.searchName = ''
      this.fieldPager.pageNo = 1
      let params = {
        detectId: this.detectId,
        resourceId: this.resourceId,
        project: this.project,
        tableNameEN: this.tableNameEN,
      }
      this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        refreshTableStructure(params)
          .then((response) => {
            resolve(response)
            this.fieldTableLoading = false
            if (response.data) {
              let data = response.data.fieldInfos
              data.forEach((v) => {
                let item = this.fieldTableDataAll.find(
                  (e) => e.fieldName === v.fieldName
                )
                if (item) {
                  v.originalDxnry = item.originalDxnry
                  v.determinerId = item.determinerId
                  v.determiner = item.determiner
                  v.synFieldName = item.synFieldName
                  v.synFieldType = item.synFieldType
                  v.synFieldLength = item.synFieldLength
                  v.elementId = item.elementId
                  v.elementName = item.elementName
                  v.entityId = item.entityId
                  v.entityName = item.entityName
                  v.dataDxnry = item.dataDxnry
                  v.dataDxnryId = item.dataDxnryId
                  v.gadsjFieldId = item.gadsjFieldId
                }
              })
              this.fieldTableDataAll = data
              this.handleFieldInfos(data)
            }
          })
          .catch((error) => {
            this.fieldTableLoading = false
            reject(error)
          })
      })
    },
    // 每页数量调整
    handleSizeChangeField(val) {
      this.fieldPager.limit = val
      this.fieldTableData = this.fieldTableDataAll.slice(
        (this.fieldPager.pageNo - 1) * this.fieldPager.limit,
        this.fieldPager.pageNo * this.fieldPager.limit
      )
    },
    // 翻页
    handleCurrentChangeField(val) {
      this.fieldPager.pageNo = val
      this.fieldTableData = this.fieldTableDataAll.slice(
        (this.fieldPager.pageNo - 1) * this.fieldPager.limit,
        this.fieldPager.pageNo * this.fieldPager.limit
      )
    },
    // 数据结构获取
    getTableStructure() {
      if (this.detectId) {
        this.getFieldDetectInfo()
      } else {
        this.getInitTableStructure()
      }
    },
    // 初始数据结构获取
    getInitTableStructure() {
      let _this = this,
        params = {
          resourceId: _this.resourceId,
          project: _this.project,
          tableNameEn: _this.tableNameEN,
        }
      _this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        getTableStructure(params)
          .then((response) => {
            resolve(response)
            _this.fieldTableLoading = false
            if (response.data) {
              _this.fieldTableDataAll = response.data.fieldInfos
              this.handleFieldInfos(response.data.fieldInfos)
            }
          })
          .catch((error) => {
            _this.fieldTableLoading = false
            reject(error)
          })
      })
    },
    // 处理表结构数据
    handleFieldInfos(data) {
      this.fieldTableData = this.fieldTableDataAll.slice(
        (this.fieldPager.pageNo - 1) * this.fieldPager.limit,
        this.fieldPager.pageNo * this.fieldPager.limit
      )
      this.fieldPager.total = this.fieldTableDataAll.length
      this.fieldPager.pageNo = 1
      this.sampleColumns = []
      if (data.length > 0) {
        let fieldNames = data.map((item) => {
          return item.fieldName
        })
        for (let i = 0; i < fieldNames.length; i++) {
          let column = {
            show: true,
            prop: fieldNames[i],
            label: fieldNames[i],
            minWidth: fieldNames[i].length * 10 + 25,
          }
          this.sampleColumns.push(column)
        }
        // 获取样例数据
        this.getExampleData()
      }
    },
    // 已探查字段
    getFieldDetectInfo() {
      let _this = this,
        params = {
          resourceId: _this.resourceId,
          project: _this.project,
          tableNameEN: _this.tableNameEN,
        }
      _this.fieldTableLoading = true
      return new Promise((resolve, reject) => {
        getFieldDetectInfo(params)
          .then((response) => {
            resolve(response)
            _this.fieldTableLoading = false
            if (response.data) {
              _this.fieldTableDataAll = response.data
              _this.fieldTableDataAll.forEach((f) => {
                if (f.synFieldId) {
                  let tempList = [
                    {
                      synFieldId: f.synFieldId,
                      synFieldName: f.synFieldName,
                      fieldName: f.fieldName,
                    },
                  ]
                  _this.sjyysMap[f.fieldName] = tempList
                }
              })
              this.handleFieldInfos(response.data)
            }
          })
          .catch((error) => {
            _this.fieldTableLoading = false
            reject(error)
          })
      })
    },
    // 搜索
    queryTableStructure() {
      let _this = this,
        tempList = []
      if (_this.searchName) {
        tempList = _this.fieldTableDataAll.filter(
          (item) =>
            (item.comments && item.comments.indexOf(_this.searchName) != -1) ||
            (item.fieldName &&
              item.fieldName.indexOf(_this.searchName) != -1) ||
            (item.comments &&
              PinyinMatch.match(item.comments, _this.searchName))
        )
      } else {
        tempList = _this.fieldTableDataAll
      }
      _this.fieldPager.pageNo = 1
      _this.fieldTableData = tempList.slice(
        (_this.fieldPager.pageNo - 1) * _this.fieldPager.limit,
        this.fieldPager.pageNo * _this.fieldPager.limit
      )
    },
    //原始字典下拉项
    getOriginalDictionaryNameList() {
      let _this = this
      return new Promise((resolve, reject) => {
        getOriginalDictionaryNameList()
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.originalDxnryList = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 限定词下拉项
    getFieldDeterminers() {
      let _this = this
      return new Promise((resolve, reject) => {
        getFieldDeterminers()
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.xdcysList = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 限定词详情获取
    getFieldDeterminerDetails(row) {
      let _this = this,
        params = {
          determinerId: row.determinerId,
        }
      _this.determinerDialogVisible = true
      return new Promise((resolve, reject) => {
        getFieldDeterminerDetails(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.fieldDeterminerDetail = response.data
              // 是否部标标准
              _this.fieldDeterminerDetail.determinerType =
                _this.fieldDeterminerDetail.determinerType == 1 ? '是' : '否'
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据元详情获取
    getSynlteFieldDetails(row) {
      let _this = this,
        params = {
          fieldId: row.synFieldId,
        }
      _this.synlteFieldDialogVisible = true
      return new Promise((resolve, reject) => {
        getSynlteFieldDetails(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.synlteFieldDetail = response.data
              // 是否部标标准
              _this.synlteFieldDetail.standard =
                _this.synlteFieldDetail.standard == 1 ? '是' : '否'
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 搜索数据元
    filterMethod(query) {
      this.sjyysMap[this.fieldName] = []
      this.pageNum = 1
      this.queryInfo = query
      let params = {
        resId: this.resourceId,
        projectName: this.project,
        tableName: this.tableNameEN,
        fieldName: this.fieldName,
        pageNum: this.pageNum,
        queryInfo: query,
        fieldInfos: this.fieldTableDataAll,
      }
      this.getSynlteFields(params)
    },
    // 加载更多
    loadMore() {
      this.pageNum++
      let params = {
        resId: this.resourceId,
        projectName: this.project,
        tableName: this.tableNameEN,
        fieldName: this.fieldName,
        pageNum: this.pageNum,
        queryInfo: this.queryInfo,
        fieldInfos: this.fieldTableDataAll,
      }
      this.getSynlteFields(params)
    },
    // 数据元下拉项
    synlteFieldsFocus(e, fieldName) {
      this.fieldName = fieldName
      this.sjyysVisible = e
      if (!e) {
        return
      }
      this.sjyysMap[fieldName] = []
      let params = {
        resId: this.resourceId,
        projectName: this.project,
        tableName: this.tableNameEN,
        fieldName: fieldName,
        pageNum: 1,
        queryInfo: '',
        fieldInfos: this.fieldTableDataAll,
      }
      this.getSynlteFields(params)
    },
    getSynlteFields(params) {
      let _this = this
      _this.sjyysLoading = true
      return new Promise((resolve, reject) => {
        getSynlteFields(params)
          .then((response) => {
            resolve(response)
            _this.sjyysLoading = false
            if (response.data) {
              let result = response.data
              _this.sjyysMap[params.fieldName] =
                _this.sjyysMap[params.fieldName].concat(result)
            }
          })
          .catch((error) => {
            _this.sjyysLoading = false
            reject(error)
          })
      })
    },
    // 数据元选择
    synlteFieldsChange(row) {
      let arr = this.sjyysMap[row.fieldName].filter(
        (item) => item.synFieldId == row.synFieldId
      )
      if (null != arr && arr.length > 0) {
        row['entityId'] = arr[0].entityId
        row['dataDxnry'] = arr[0].dataDxnry
        row['synFieldName'] = arr[0].synFieldName
        row['synFieldLength'] = arr[0].synFieldLength
        row['synFieldType'] = arr[0].synFieldType
      }
    },
    // 限定词映射加载
    determinerLoadMore(n) {
      // 每次滚动到底部新增条数
      return () => (this.xdcysRangeNumber += 50)
    },
    // 限定词筛选方法
    determinerFilterMethod: _debounce(function (filterVal) {
      if (filterVal) {
        let filterArr = this.xdcysList.filter((item) => {
          return (
            item.dChinseName.toLowerCase().includes(filterVal.toLowerCase()) ||
            item.determinerId.toLowerCase().includes(filterVal.toLowerCase())
          )
        })
        this.xdcysOptions = filterArr
      } else {
        this.xdcysOptions = this.xdcysList
      }
    }, 500),
    // 限定词下拉框出现时，调用过滤方法
    determinerVisibleChange(flag) {
      if (flag) {
        this.determinerFilterMethod()
      }
    },
    // 限定词选择
    determinerChange(val, row) {
      row['determiner'] = val
        ? this.xdcysList.find((item) => item.determinerId == val).dChinseName
        : ''
    },
    // 限定词详情弹框关闭
    closeDeterminerDialog() {
      this.determinerDialogVisible = false
      this.$refs.determinerForm.resetFields()
    },
    // 数据元详情弹框关闭
    closeSynlteFieldDialog() {
      this.synlteFieldDialogVisible = false
      this.$refs.synlteFieldForm.resetFields()
    },
    // 数据要素加载
    elementLoadMore(n) {
      // 每次滚动到底部新增条数
      return () => (this.elementRangeNumber += 50)
    },
    // 数据要素筛选方法
    elementFilterMethod: _debounce(function (filterVal) {
      if (filterVal) {
        let filterArr = this.elementList.filter((item) => {
          return item.valText.toLowerCase().includes(filterVal.toLowerCase())
        })
        this.elementOptions = filterArr
      } else {
        this.elementOptions = this.elementList
      }
    }, 500),
    // 数据要素下拉框出现时，调用过滤方法
    elementVisibleChange(flag) {
      if (flag) {
        this.elementFilterMethod()
      }
    },
    // 数据要素获取
    getElementList() {
      let _this = this
      return new Promise((resolve, reject) => {
        getElementList()
          .then((response) => {
            resolve(response)
            if (response.data) {
              _this.elementList = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 样例数据获取
    getExampleData() {
      let _this = this,
        params = {
          resourceId: _this.resourceId,
          project: _this.project,
          tableNameEn: _this.tableNameEN,
        }
      _this.sampleTableLoading = true
      return new Promise((resolve, reject) => {
        getExampleData(params)
          .then((response) => {
            resolve(response)
            _this.sampleTableLoading = false
            if (response.data) {
              _this.sampleData = response.data
              _this.samplePager.total = response.data.length
            }
          })
          .catch((error) => {
            _this.sampleTableLoading = false
            reject(error)
          })
      })
    },
    // 关闭数据定义弹框
    closeStandardDialog() {
      this.standardDialogVisible = false
      this.standardNameCode = ''
      this.standardName = ''
      this.standardType = 'add'
      this.standardNameList = []
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    tableHeight: function () {
      return window.innerHeight - 125 + 'px'
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
  },
  watch: {
    standardNameCode(newVal, oldVal) {
      this.standardName = newVal
        ? this.standardNameList.find((e) => e.value === newVal).label
        : ''
      console.log(this.standardName)
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.data-exploration {
  width: 100%;
  height: 100%;
  height: 100%;
  position: relative;
  font-size: 14px;
  background-color: #ebeef7;
  overflow-y: hidden;
  .exploration-header {
    position: relative;
    height: 110px;
    padding: 40px 0 25px;
    .main-title {
      display: flex;
      justify-content: center;
      align-items: center;
      p {
        height: 35px;
        margin: 0;
        font-size: 28px;
        color: #333333;
        font-weight: normal;
        font-family: 'MicrosoftYaHei';
        max-width: 600px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .leftImg {
        width: 300px;
        height: 23px;
        margin-right: 25px;
        background: url('~@/assets/image/left-icon.png') no-repeat;
        background-size: cover;
      }
      .rightImg {
        width: 300px;
        height: 23px;
        margin-left: 25px;
        background: url('~@/assets/image/right-icon.png') no-repeat;
        background-size: cover;
      }
    }
    .sub-title {
      height: 22px;
      line-height: 22px;
      text-align: center;
      font-size: 14px;
      color: #333333;
    }
  }
  .exploration-tab {
    border-bottom: 1px solid #ddd;
    margin: 0px 25px 20px 25px;
    .tab-btn {
      width: 110px;
      margin-left: 0px;
      border: none;
      border-radius: 0;
      background-color: #ebeef7;
      font-size: 14px;
    }
    .tab-btn-active {
      color: $mainColor;
      border-bottom: 2px solid $mainColor;
    }
  }
  .exploration-operation {
    position: absolute;
    top: 10px;
    right: 30px;
  }
  .exploration-wrapper {
    position: relative;
    height: calc(100% - 175px);
    overflow-y: auto;
    padding: 0px 25px;
  }
  .exploration-content {
    height: 100%;
    .title-box {
      height: 20px;
      line-height: 20px;
      position: relative;
      margin: 20px 0px;
      & > span {
        font-size: 16px;
        font-weight: 600;
        border-left: 4px solid #00c2de;
        padding-left: 5px;
        display: inline-block;
      }
      &.title-box-first {
        margin: 0px 0px 20px 0px;
      }
    }
    .dataset-detect-operate {
      text-align: right;
      margin-bottom: 5px;
    }

    .connect-status {
      line-height: 40px;
    }
    .field-search {
      height: 50px;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      background-color: #fff;
      .input-div .el-input {
        width: 220px;
        line-height: 30px;
        margin-left: 10px;
        vertical-align: top;
        input {
          height: 30px;
          line-height: 30px;
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
          position: relative;
          vertical-align: middle;
        }
      }
      .operate-div .handle-btn {
        border: 1px solid #00c2de;
        margin-right: 10px;
      }
      .operate-div .handle-btn:active {
        border: 1px solid #00c2de;
      }
    }
    .field-table {
      min-height: 278px;
      height: calc(100vh - 520px);
    }
    .field-table,
    .sample-table {
      padding: 10px;
      background-color: #fff;
    }
    .pr-select {
      padding-right: 12px;
    }
    .swiper-div {
      padding: 0px 50px 25px;
      position: relative;
      .swiper-button-prev {
        left: 0px;
      }
      .swiper-button-next {
        right: 0px;
      }
      .swiper-button-prev,
      .swiper-button-next {
        width: 38px;
        height: 65px;
        background-color: #fff;
        border-radius: 4px;
        top: 50px;
        &.swiper-button-disabled {
          background-color: #ebeef7;
        }
      }
    }
    .swiper-slide-box {
      width: 25%;
      margin-right: 20px;
    }
    .data-swiper {
      height: 120px;
      background-color: #fefefe;
      border-radius: 8px;
      margin: 0px 5px;
    }
    .data-swiper:hover,
    .data-swiper-active {
      color: #fff;
      background: url(~@/assets/image/dataset-bg.png) center no-repeat;
      background-size: 100% 100%;
    }
    .data-slide {
      padding-right: 20px;
    }
    .data-slide-1 {
      background: url(~@/assets/image/icon-dataset-1.png) bottom no-repeat;
    }
    .data-slide-2 {
      background: url(~@/assets/image/icon-dataset-2.png) bottom no-repeat;
    }
    .data-slide-3 {
      background: url(~@/assets/image/icon-dataset-3.png) bottom no-repeat;
    }
    .data-slide-4 {
      background: url(~@/assets/image/icon-dataset-4.png) bottom no-repeat;
    }
    .data-slide-5 {
      background: url(~@/assets/image/icon-dataset-5.png) bottom no-repeat;
    }
    .data-slide-6 {
      background: url(~@/assets/image/icon-dataset-6.png) bottom no-repeat;
    }
    .data-slide-7 {
      background: url(~@/assets/image/icon-dataset-7.png) bottom no-repeat;
    }
    .data-slide-next {
      background: url(~@/assets/image/arrow-next.png) center no-repeat;
    }
    .data-slide-left {
      float: left;
      margin: 10px 0px;
      width: 100px;
      height: 100px;
    }
    .data-slide-right {
      float: right;
      margin: 35px 0px;
      width: calc(100% - 100px);
      p {
        margin-top: 0px;
        margin-bottom: 15px;
        font-size: 16px;
        font-weight: 600;
      }
      .right-text {
        float: left;
        width: calc(100% - 16px);
      }
      .right-btn {
        float: right;
        cursor: pointer;
      }
      .right-btn-line-height {
        float: right;
        line-height: 28px;
        cursor: pointer;
      }
      .right-desc {
        text-overflow: ellipsis;
        display: inline-block;
        white-space: nowrap;
        overflow: hidden;
      }
    }
  }
  .search-btn {
    height: 30px;
    border-radius: 2px;
    border: 1px solid #00c2de;
    color: #00c2de;
    padding: 6px 21px;
    &:hover {
      @include transitionBg;
    }
  }
  .el-icon-search {
    width: 46px;
    height: 32px;
    padding: 0;
    font-size: 20px;
    line-height: 32px;
    border-top-left-radius: 0 !important;
    border-bottom-left-radius: 0 !important;
  }
  .el-icon-status-normal {
    background: url(~@/assets/image/icon-status-normal.png) center center
      no-repeat;
    width: 16px;
    height: 14px;
  }
  .el-icon-status-abnormal {
    background: url(~@/assets/image/icon-status-abnormal.png) center center
      no-repeat;
    width: 14px;
    height: 14px;
  }
  .import-title {
    color: $mainColor;
    display: inline-block;
  }
  .pdl14 {
    padding-left: 14px;
  }
  .pdl20 {
    padding-left: 20px;
  }
}

.go-list {
  list-style: none;
  padding: 0;
  margin: 0;
  li {
    font-size: 12px;
    line-height: 24px;
    text-align: center;
    &:hover {
      cursor: pointer;
      background-color: #f5f7fa;
    }
  }
}
.incept-form,
.service-form {
  /*padding: 20px 15px 0 0;*/
  padding: 15px;
  background-color: #ffffff;
  border-radius: 2px;
  :deep(.el-form-item__label){
    color: #818590;
  }
  :deep(.el-input__inner),
  :deep(.el-textarea__inner){
    border-radius: 4px;
    color: #595959;
  }
}
.incept-form + div {
  background-color: #ffffff;
  border-radius: 2px;
}
.service-form + div {
  background-color: #ffffff;
  border-radius: 2px;
}
.dataset-table {
  min-height: 278px;
  height: calc(100vh - 570px);
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.incept-form .el-input.is-disabled .el-input__inner,
.service-form .el-input.is-disabled .el-input__inner {
  /*border: none;*/
  color: #595959;
  text-overflow: ellipsis;
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
}
.field-exploration .el-input.is-disabled .el-input__inner,
.field-exploration .el-textarea.is-disabled .el-textarea__inner {
  border: none;
  color: rgb(129, 133, 144);
  background-color: #fff;
  cursor: default;
  text-overflow: ellipsis;
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
}
.data-exploration .swiper-button-next,
.swiper-container-rtl .swiper-button-prev {
  background: url(~@/assets/image/arrow-next.png) center no-repeat;
}
.data-exploration .swiper-button-prev,
.swiper-container-rtl .swiper-button-prev {
  background: url(~@/assets/image/arrow-next.png) center no-repeat;
  -webkit-transform: rotate(180deg);
  transform: rotate(180deg);
}
.data-exploration label[for='sourceCode']:before,
.data-exploration label[for='routineCode']:before,
.data-exploration label[for='manageUnitCode']:before,
.data-exploration label[for='appCode']:before {
  content: '*';
  color: #ff5959;
  margin-right: 4px;
}
.detect-select .el-input__inner {
  border-color: #00c2de;
}
.detect-select .el-input__inner,
.detect-select .el-input__inner::placeholder {
  color: $mainColor;
}
.data-exploration .el-table th.gutter {
  display: table-cell !important;
}
.data-exploration .field-search .input-div .el-input--small .el-input__inner {
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}
</style>
