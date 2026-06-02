<template>
  <div class="base-resource-register" v-loading="loading">
    <el-tabs v-model="activeName">
      <el-tab-pane label="资源表信息" name="0"></el-tab-pane>
      <el-tab-pane label="数据项信息" name="1"></el-tab-pane>
    </el-tabs>
    <div class="btnBox">
      <el-button plain size="small" @click="quoteTemplateClick"
        >引用模板</el-button
      >
      <el-button plain size="small" @click="savdTemplateClick"
        >保存模板</el-button
      >
      <el-button plain size="small" @click="closeTab">取 消</el-button>

      <el-popover placement="right" width="250" trigger="hover">
        <div class="popover-text">
          对于更新的内容数据资源目录需重新分级分类，数据权限需重新授权，数据推送和比对订阅任务需重新发起，查询字段和返回字段控制需重新设置。
        </div>
        <el-button
          :disabled="isShow"
          type="primary"
          slot="reference"
          @click="submitForm('ruleForm')"
          size="small"
          >{{ queryValue.sjzybsf ? '更 新' : '注 册' }}
        </el-button>
      </el-popover>
    </div>

    <!-- 资源表信息 -->
    <div class="register-content" v-show="activeName == 0">
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="160px"
      >
        <!--数据来源信息-->
        <div class="headerTool">
          <div class="headerColor"></div>
          <p class="headerFont">数据基本信息</p>
        </div>
        <el-row>
          <div v-if="needRegisterList.length == 1">
            <el-col :span="8">
              <el-form-item label="数据资源名称" prop="sjxjzwmc">
                <el-input
                  :disabled="isShow"
                  v-model="ruleForm.sjxjzwmc"
                  size="small"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="数据表名称" prop="tableName">
                <el-input
                  :disabled="true"
                  v-model="ruleForm.tableName"
                  size="small"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="标准数据项集名称" prop="sjxjbm">
                <el-input
                  :disabled="true"
                  v-model="ruleForm.sjxjbm"
                  size="small"
                ></el-input>
              </el-form-item>
            </el-col>
          </div>
          <el-col :span="8">
            <el-form-item label="源应用系统建设公司" prop="yyyxtjsgs">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.yyyxtjsgs"
                size="small"
                placeholder="请选择"
                @change="changeSourceAppSysCCName"
                style="width: 100%"
              >
                <el-option
                  v-for="item in sourceAppSysCCList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="系统名称" prop="yyyxtmm">
              <CasderTreeSelect
                ref="sourceAppSysCascader"
                :disabled="isShow"
                style="width: 100%"
                expand-trigger="hover"
                clearable
                filterable
                size="small"
                :data="sourceAppSysNameList"
                :value="ruleForm.yyyxtmm"
                @change="changeSourceAppSysName"
              ></CasderTreeSelect>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="源应用系统管理单位" prop="yyyxtgldw">
              <CasderTreeSelect
                ref="yyyxtgldwCascader"
                :disabled="isShow"
                style="width: 100%"
                expand-trigger="hover"
                clearable
                filterable
                size="small"
                :checkStrictly="true"
                :data="dataResourceGovernanceUnitList"
                :value="ruleForm.yyyxtgldw"
                @change="changeYyyxtgldw"
              ></CasderTreeSelect>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="数据资源事权单位" prop="sjzysqdwSqdwdm">
              <CasderTreeSelect
                ref="dataResourceGovernanceUnitCascader"
                :disabled="isShow"
                style="width: 100%"
                expand-trigger="hover"
                clearable
                filterable
                size="small"
                :checkStrictly="true"
                :data="dataResourceGovernanceUnitList"
                :value="ruleForm.sjzysqdwSqdwdm"
                @change="changeDataResourceGovernanceUnit"
              ></CasderTreeSelect>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="事权单位联系人" prop="sqdwlxr">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.sqdwlxr"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="事权单位联系电话" prop="sqdwlxdh">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.sqdwlxdh"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据资源来源类型" prop="sjzylylxValue">
              <CasderTreeSelect
                ref="dataResourceClassifyCascader"
                :disabled="isShow"
                style="width: 100%"
                expand-trigger="hover"
                clearable
                filterable
                size="small"
                :data="dataResourceClassifyList"
                :value="ruleForm.sjzylylxValue"
                @change="changeDataResourceClassify"
              ></CasderTreeSelect>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据组织分类" prop="sjzzfl">
              <CasderTreeSelect
                ref="dataOrganizationClassifyCascader"
                :disabled="isShow"
                style="width: 100%"
                expand-trigger="hover"
                clearable
                filterable
                size="small"
                :data="dataOrganizationClassifyList"
                :value="ruleForm.sjzzfl"
                @change="changeOrganizationClassify"
              ></CasderTreeSelect>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据分级" prop="sjfl">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.sjfl"
                size="small"
                placeholder="请选择"
                style="width: 100%"
                @change="dataClassChange"
              >
                <el-option
                  v-for="item in dataClassificationList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="行业类别" prop="hylb">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.hylb"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in industryCategoryList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="业务号段" prop="ywhd">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.ywhd"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in businessTRList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据来源系统种类" prop="sjlyxtzl">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.sjlyxtzl"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="数据资源描述" prop="sjzyms">
              <el-input
                :disabled="isShow"
                type="textarea"
                v-model="ruleForm.sjzyms"
                size="small"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!--数据资源位置-->
        <div class="headerTool">
          <div class="headerColor"></div>
          <p class="headerFont">数据资源位置</p>
        </div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="数据资源管理单位" prop="sjzygldwGajgjgdm">
              <CasderTreeSelect
                ref="dataResouceManangerUnitCascader"
                :disabled="isShow || disabledData"
                style="width: 100%"
                expand-trigger="hover"
                clearable
                filterable
                size="small"
                :checkStrictly="true"
                :data="dataResouceManangerUnitList"
                :value="ruleForm.sjzygldwGajgjgdm"
                @change="changeDataResouceManangerUnit"
              ></CasderTreeSelect>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据资源位置" prop="sjzywz">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.sjzywz"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataResouceLocationList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="所属数据中心" prop="owningDataCenterSet">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.owningDataCenterSet"
                @change="getDataCenterNameById"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in owningDataCenterList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="接入服务方" prop="jrfwf">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.jrfwf"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in accessProviderList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="接入服务人" prop="jrfwr">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.jrfwr"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="接入服务人电话" prop="jrfwlxdh">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.jrfwlxdh"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="接入格式" prop="gsdm">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.gsdm"
                @change="getAccessFormatNameById"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in accessFormatList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="存储位置描述" prop="ccwzms">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.ccwzms"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="接入说明" prop="sjjrsm">
              <el-input
                :disabled="isShow"
                type="textarea"
                v-model="ruleForm.sjjrsm"
                size="small"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!--数据规模信息-->
        <div class="headerTool">
          <div class="headerColor"></div>
          <p class="headerFont">数据规模信息</p>
        </div>
        <el-row>
          <el-col :span="8">
            <el-form-item label="数据存储规模" prop="clsjccgm">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.clsjccgm"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataStorageScaleList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据量规模" prop="clsjjlgm">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.clsjjlgm"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataSumScaleList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据更新方式" prop="sjgxfs">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.sjgxfs"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataUpdateModeList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据资源更新周期" prop="sjzygxzq">
              <el-select
                :disabled="isShow"
                v-model="ruleForm.sjzygxzq"
                size="small"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in dataUpdateCycleList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据更新时间点" prop="sjgxsj">
              <el-input
                :disabled="isShow"
                v-model="ruleForm.sjgxsj"
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <!--数据资源标签-->
        <div class="headerTool">
          <div class="headerColor"></div>
          <p class="headerFont">数据资源标签</p>
        </div>
        <el-row>
          <el-col
            :span="8"
            v-for="(item, index) in labelLevelOptions"
            :key="index"
          >
            <el-form-item
              :label="`关联资源标签${index + 1}`"
              :prop="item.prop"
              :validate-on-rule-change="true"
            >
              <el-select
                :disabled="isShow"
                v-model="ruleForm[item.prop]"
                clearable
                placeholder="请选择标签名称"
                size="small"
                style="width: 100%"
              >
                <el-option
                  v-for="(item, index) in item.labelCodeOption"
                  :key="index"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>

    <!-- 数据项信息 -->
    <div
      class="register-content"
      v-show="activeName == 1 && needRegisterList.length == 1"
    >
      <div class="headerTool">
        <div class="headerColor"></div>
        <p class="headerFont">包含数据项信息</p>
      </div>
      <simple-search
        ref="simpleSearch"
        placehodlerContent="请输入中文名或英文名关键词"
        @search="registerTableSearch"
        style="margin: 10px 0"
      ></simple-search>

      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="registerTableData"
        tooltip-effect="light"
        height="calc(100% - 124px)"
        style="width: 100%"
        @header-dragend="headerDragend"
      >
        <el-table-column
          prop="recno"
          label="序号"
          align="center"
          width="50"
        ></el-table-column>
        <el-table-column
          prop="sjxzwmc"
          show-overflow-tooltip
          label="中文名描述"
        ></el-table-column>
        <el-table-column
          prop="sjxywmc"
          show-overflow-tooltip
          label="英文名"
        ></el-table-column>

        <el-table-column
          prop="yzczdYwmc"
          show-overflow-tooltip
          label="已注册字段名"
        >
          <template slot-scope="scope">
            <span
              class="red-text"
              v-if="scope.row.yzczdYwmc && scope.row.zdzc === 0"
              >{{ scope.row.yzczdYwmc }}</span
            >
            <span v-else>{{ scope.row.yzczdYwmc }}</span>
          </template>
        </el-table-column>

        <el-table-column
          prop="fieldTypeCh"
          show-overflow-tooltip
          label="字段类型"
        ></el-table-column>
        <el-table-column
          prop="fieldLen"
          show-overflow-tooltip
          label="字段长度"
        ></el-table-column>
        <el-table-column
          prop="gadsjFieldId"
          show-overflow-tooltip
          label="数据元"
        ></el-table-column>
        <el-table-column
          prop="determiner"
          show-overflow-tooltip
          label="限定词"
        ></el-table-column>
        <el-table-column
          prop="sjxbsf"
          show-overflow-tooltip
          label="标识符"
        ></el-table-column>
        <el-table-column prop="sfcxtj" show-overflow-tooltip label="可查询">
          <template slot-scope="scope">
            <el-checkbox
              v-model="scope.row.sfcxtj"
              :true-label="1"
              :false-label="0"
              @change="selectCheckbox(scope.row)"
              >是</el-checkbox
            >
          </template>
        </el-table-column>
        <el-table-column prop="sfdytj" show-overflow-tooltip label="可布控">
          <template slot-scope="scope">
            <el-checkbox
              v-model="scope.row.sfdytj"
              :true-label="1"
              :false-label="0"
              @change="selectCheckbox(scope.row)"
              >是</el-checkbox
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="zdfl"
          show-overflow-tooltip
          label="字段分类"
          min-width="150px"
        >
          <template slot-scope="scope">
            <!-- <el-cascader
                :ref="'zdfl'"
                :key="scope.row.zdfl"
                :props="{ expandTrigger: 'hover' }"
                :disabled="scope.row.gadsjFieldId == null || scope.row.gadsjFieldId == ''"
                clearable
                size="mini"
                :options="zdfl"
                v-model="scope.row.fieldClassArr"
                @change="zdflChange($event, scope.row)"
              ></el-cascader>-->
            <!--2024-09-24新改 S-->
            <CasderTreeSelect
              :ref="'zdfl'"
              :key="scope.row.zdfl"
              style="width: 100%"
              expand-trigger="hover"
              clearable
              filterable
              size="small"
              :data="zdfl"
              :value="scope.row.fieldClassArr"
              @change="(value) => zdflChange(value, scope.row)"
            ></CasderTreeSelect>
            <!--2024-09-24新改 E-->
          </template>
        </el-table-column>
        <el-table-column
          prop="zdmgdfldm"
          show-overflow-tooltip
          label="安全级别"
        >
          <template slot-scope="scope">
            <el-select
              v-model="scope.row.zdmgdfldm"
              size="mini"
              filterable
              clearable
              @change="aqjbChange($event, scope.row)"
              placeholder="请选择"
            >
              <el-option
                v-for="item in aqjb"
                :key="item.valValue"
                :label="item.valText"
                :value="item.valValue"
                :disabled="item.disabled"
              >
                <span>{{ `${item.valText}(${item.valValue})` }}</span>
              </el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="sjxlx"
          show-overflow-tooltip
          label="数据项类型"
          style="min-width: 100px !important"
        >
          <template slot-scope="scope">
            <el-select
              v-model="scope.row.sjxlx"
              size="mini"
              filterable
              clearable
              @change="sjxlxChange($event, scope.row)"
              placeholder="请选择"
            >
              <el-option
                v-for="item in sjxlxOpt"
                :key="item.valValue"
                :label="item.valText"
                :value="item.valValue"
              >
                <span>{{ `${item.valText}(${item.valValue})` }}</span>
              </el-option>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column
          prop="zdzc"
          show-overflow-tooltip
          label="字段注册"
          min-width="90"
        >
          <template slot-scope="scope">
            <el-checkbox
              v-model="scope.row.zdzc"
              :true-label="1"
              :false-label="0"
              @change="selectCheckbox(scope.row)"
              >是</el-checkbox
            >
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

    <!--保存模板对话框-->
    <el-dialog
      class="registerTemplateDialog"
      title="保存注册模板"
      :visible.sync="visibleSaveTemplate"
      @close="closeSaveTemplate"
      width="560px"
    >
      <el-form
        :model="saveTemplateForm"
        :rules="saveTemplateRules"
        ref="saveTemplateForm"
        label-width="100px"
      >
        <el-row>
          <el-col :span="16">
            <el-form-item label="模板名称：" prop="templateName">
              <el-input
                v-model="saveTemplateForm.templateName"
                placeholder="请输入模板名称"
                clearable
                size="small"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeSaveTemplate">取 消</el-button>
        <el-button type="primary" @click="saveTemplate('saveTemplateForm')"
          >确 定</el-button
        >
      </span>
    </el-dialog>

    <!--引用模板对话框-->
    <el-dialog
      class="registerTemplateDialog"
      title="选择模板"
      :visible.sync="visibleQuoteTemplate"
      @close="closeQuoteTemplate"
      width="560px"
    >
      <el-form :model="quoteTemplateForm" ref="quoteTemplateForm">
        <el-form-item label="模板名称：" prop="templateName">
          <el-select
            v-model="quoteTemplateForm.templateName"
            clearable
            value-key="name"
            size="small"
            placeholder="请选择模板"
          >
            <el-option
              v-for="item in templateOptions"
              :key="item.name"
              :label="item.name"
              :value="item.name"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="已有配置：" prop="isOverwrite">
          <template>
            <el-radio v-model="quoteTemplateForm.isOverwrite" label="1"
              >跳过</el-radio
            >
            <el-radio v-model="quoteTemplateForm.isOverwrite" label="2"
              >覆盖</el-radio
            >
          </template>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeQuoteTemplate">取 消</el-button>
        <el-button
          type="primary"
          @click="quoteTemplate(quoteTemplateForm.templateName)"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import isEqual from 'lodash/isEqual'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import { parseTime } from '@/utils/index'
import { isNotBlank } from '@/utils/dqcUtil'
import {
  resourceRegister,
  getRegisterBaseInfo,
  getRegisterBaseInfoCommon,
  getTableInfoId,
  getDataItem,
  getRegisteredInfo,
  saveOrUpdateTemplate,
  getTemplates,
} from '@/api/dataWarehouse/resourceRegister'
import {
  getClassidTypeList,
  getLabelTypeList,
  getLabelSelectByClassId,
} from '@/api/resourceTagManage'
import { getLocalStorageData, removeLocalStorageData } from '@/utils'
import CasderTreeSelect from '@/components/CasderTreeSelect/index.vue'

const defaultObj = {
  sjxjzwmc: '', // 数据资源名称
  tableName: '', // 数据表名称
  sjxjbm: '', // 标准数据项集名称
  detectId: '', // 探查id
  projectName: '', // 项目名
  tableType: '', // 表类型
  isRegistered: '', // 是否已注册
  /*数据基本信息*/
  yyyxtjsgsdm: '', // 源应用系统建设公司
  yyyxtjsgs: '', // 源应用系统建设公司名称
  yyyxtgldw: '', // 源应用系统管理单位
  yyyxtmm: [], // 源应用系统编号
  yyyxtmc: [], // 系统名称
  sjzysqdwSqdwdm: [], // 数据资源事权单位
  sjzysqdwmc: '', // 数据资源事权单位名称
  sqdwlxr: '', // 事权单位联系人
  sqdwlxdh: '', // 事权单位联系方式
  sjzylylxValue: null, // 数据资源来源类型
  // sjzylylx: '',             // 数据资源来源类型名称
  sjzzfl: [], // 数据组织分类
  sjzzflCh: '', // 数据组织分类名称
  sjfl: '01', // 数据分级
  hylb: '', // 行业类别
  ywhd: '', // 业务号段
  sjlyxtzl: '', // 数据来源系统种类
  sjzyms: '', // 数据资源描述
  /*数据资源位置*/
  sjzygldwGajgjgdm: '', // 数据资源管理单位，默认当前用户的顶层机构
  sjzyglmc: '', // 数据资源管理单位名称
  sjzywz: '02', // 数据资源位置，默认省
  owningDataCenterSet: '', // 所属数据中心，默认当前表所属数据中心
  sjzyccfzx: '', // 所属数据中心名称
  jrfwf: '杭州三汇', // 接入服务方，厂商码表
  jrfwr: '', // 接入服务人
  jrfwlxdh: '', // 接入服务人电话
  gsdm: '01', // 接入格式代码
  gsms: '结构化数据', // 接入格式名称
  ccwzms: '', // 存储位置描述
  sjjrsm: '', // 接入说明
  /*数据规模信息*/
  clsjccgm: 'GB', // 数据存储规模
  clsjjlgm: '亿条', // 数据量规模
  sjgxfs: '增量', // 数据更新方式
  sjzygxzq: '', // 数据资源更新周期
  sjgxsj: '', // 数据更新时间点
  /*数据资源标签*/
  sjzybq1: '',
  sjzybq2: '',
  sjzybq3: '',
  sjzybq4: '',
  sjzybq5: '',
  sjzybq6: '',
}

export default {
  name: 'businessDetailInfo',
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    baseTable: baseTable,
    CasderTreeSelect,
  },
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
      activeName: '0',
      isShow: false,
      disabledData: false,

      registerTableData: [],
      registerTableDataAll: [],
      zdfl: [], // 字段分类下拉菜单
      aqjb: [], // 安全级别下拉菜单
      // 数据项类型下拉菜单
      sjxlxOpt: [
        {
          valText: '原始数据项',
          valValue: '0',
        },
        {
          valText: '标签数据项',
          valValue: '1',
        },
        {
          valText: '关联数据项',
          valValue: '2',
        },
        {
          valText: '标准化数据项',
          valValue: '3',
        },
        {
          valText: '回溯数据项',
          valValue: '4',
        },
        {
          valText: '公共数据项',
          valValue: '5',
        },
      ],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      ruleForm: JSON.parse(JSON.stringify(defaultObj)),
      sourceAppSysCCList: [], // 源应用系统建设公司列表，从码表获取
      dataResouceManangerUnitList: [], // 数据资源管理单位列表
      dataResourceGovernanceUnitList: [], // 数据资源事权单位列表
      sourceAppSysNameList: [], // 源应用系统列表
      dataResourceClassifyList: [], // 数据资源来源类型列表
      dataOrganizationClassifyList: [], // 数据组织分类列表
      dataClassificationList: [], // 数据分级类别
      industryCategoryList: [], // 行业类别列表
      businessTRList: [], // 业务号段列表
      owningDataCenterList: [], // 所属数据中心列表
      accessProviderList: [], // 接入服务方列表
      accessFormatList: [], // 接入格式列表
      dataUpdateCycleList: [], // 数据资源更新周期列表
      // 数据资源位置列表
      dataResouceLocationList: [
        {
          value: '01',
          label: '部',
        },
        {
          value: '02',
          label: '省',
        },
        {
          value: '03',
          label: '市',
        },
        {
          value: '04',
          label: '网站',
        },
      ],
      // 数据存储规模列表
      dataStorageScaleList: [
        {
          value: 'KB',
          label: 'KB',
        },
        {
          value: 'MB',
          label: 'MB',
        },
        {
          value: 'GB',
          label: 'GB',
        },
        {
          value: 'TB',
          label: 'TB',
        },
      ],
      // 数据量规模列表
      dataSumScaleList: [
        {
          value: '条',
          label: '条',
        },
        {
          value: '万条',
          label: '万条',
        },
        {
          value: '亿条',
          label: '亿条',
        },
      ],
      // 数据更新方式列表
      dataUpdateModeList: [
        {
          value: '增量',
          label: '增量',
        },
        {
          value: '全量',
          label: '全量',
        },
        {
          value: '一次性',
          label: '一次性',
        },
      ],
      rules: {
        sjxjzwmc: [
          { required: true, message: '数据资源名称不能为空', trigger: 'blur' },
        ],
        tableName: [
          { required: true, message: '数据表名称不能为空', trigger: 'blur' },
        ],
        sjxjbm: [
          {
            required: true,
            message: '标准数据项集名称不能为空',
            trigger: 'blur',
          },
        ],
        yyyxtmm: [
          {
            required: true,
            message: '请选择系统名称',
            trigger: 'change',
          },
        ],
        sjzysqdwSqdwdm: [
          {
            required: true,
            message: '请选择数据资源事权单位',
            trigger: 'change',
          },
          { required: true, validator: validateUnit, trigger: 'change' },
        ],
        sjzylylxValue: [
          {
            required: true,
            message: '请选择数据资源来源类型',
            trigger: 'change',
          },
        ],
        sjzzfl: [
          { required: true, message: '请选择数据组织分类', trigger: 'change' },
        ],
        sjfl: [
          { required: true, message: '请选择数据分级', trigger: 'change' },
        ],
        hylb: [
          { required: true, message: '请选择行业类别', trigger: 'change' },
        ],
        ywhd: [
          { required: true, message: '请选择业务号段', trigger: 'change' },
        ],
        sjlyxtzl: [
          {
            required: true,
            message: '请输入数据来源系统种类',
            trigger: 'blur',
          },
        ],

        sjzygldwGajgjgdm: [
          {
            required: true,
            message: '请选择数据资源管理单位',
            trigger: 'change',
          },
          { required: true, validator: validateUnit, trigger: 'change' },
        ],
        sjzywz: [
          { required: true, message: '请选择数据资源位置', trigger: 'change' },
        ],
        owningDataCenterSet: [
          { required: true, message: '请选择所属数据中心', trigger: 'change' },
        ],
        jrfwf: [
          { required: true, message: '请选择接入服务方', trigger: 'change' },
        ],
        jrfwr: [
          { required: true, message: '请填写接入服务人', trigger: 'blur' },
        ],
        jrfwlxdh: [
          { required: true, message: '请填写接入服务人电话', trigger: 'blur' },
        ],
        gsdm: [
          { required: true, message: '请选择接入格式', trigger: 'change' },
        ],
        sjzygxzq: [
          {
            required: true,
            message: '请选择数据资源更新周期',
            trigger: 'change',
          },
        ],
        sjzybq1: [
          { required: true, message: '请选择资源标签1', trigger: 'change' },
        ],
        sjzybq2: [
          { required: true, message: '请选择资源标签2', trigger: 'change' },
        ],
        yyyxtjsgsdm: [
          {
            required: true,
            message: '请选择源应用系统建设公司',
            trigger: 'change',
          },
        ],
        yyyxtgldw: [
          {
            required: true,
            message: '请选择源应用系统管理单位',
            trigger: 'change',
          },
        ],
        yyyxtmc: [
          { required: true, message: '选择系统名称', trigger: 'change' },
        ],
        sqdwlxr: [
          { required: true, message: '请输入事权单位联系人', trigger: 'input' },
        ],
        sqdwlxdh: [
          {
            required: true,
            message: '请输入事权单位联系电话',
            trigger: 'input',
          },
        ],
        ccwzms: [
          { required: true, message: '请输入存储位置描述', trigger: 'blur' },
        ],
      },
      isEdit: false,
      resourceTagDialogVisible: false,
      labelLevelOptions: [
        {
          prop: 'sjzybq1',
          labelCodeOption: [],
          labelLevel: '1',
          labelLevel: '标签一',
        },
        {
          prop: 'sjzybq2',
          labelCodeOption: [],
          labelLevel: '2',
          labelLevel: '标签二',
        },
        {
          prop: 'sjzybq3',
          labelCodeOption: [],
          labelLevel: '3',
          labelLevel: '标签三',
        },
        {
          prop: 'sjzybq4',
          labelCodeOption: [],
          labelLevel: '4',
          labelLevel: '标签四',
        },
        {
          prop: 'sjzybq5',
          labelCodeOption: [],
          labelLevel: '5',
          labelLevel: '标签五',
        },
        {
          prop: 'sjzybq6',
          labelCodeOption: [],
          labelLevel: '6',
          labelLevel: '标签六',
        },
      ],
      classIdOptions: [],
      needRegisterList: [],
      loading: false,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      /*模板相关参数*/
      visibleSaveTemplate: false,
      visibleQuoteTemplate: false,
      // 保存模板
      saveTemplateForm: {
        templateName: '',
      },
      quoteTemplateForm: {
        templateName: '',
        isOverwrite: '1',
      },
      saveTemplateRules: {
        templateName: [
          { required: true, message: '请填写模板名称', trigger: 'blur' },
        ],
      },
      // 模板列表
      templateOptions: [],
      // 资源注册来源（sjck：数据仓库跳转过来的，sjzc：数据资产跳转过来的）
      registerSource: 'sjck',
    }
  },
  created() {},
  mounted() {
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

      this.queryValue = Object.assign({}, this.$route.query)

      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
      // 从其他页面跳转进来时，重新加载数据
      this.initPage()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    headerDragend() {
      if (this.$refs.multipleTable && this.$refs.multipleTable.doLayout) {
        this.$nextTick(() => {
          this.$refs.multipleTable.doLayout()
        })
      }
    },
    removeLocalStorageDataCallback() {
      const { resourceRegisterKey } = this.$route.query
      resourceRegisterKey && removeLocalStorageData(resourceRegisterKey)
    },
    initPage() {
      // 三个字典的接口 S
      this.getClassidTypeList()
      this.getLabelTypeList()
      this.getTemplates()
      // 三个字典的接口 E

      this.initParm()

      this.initData()
    },
    initData() {
      // 初始化数据更新时间点
      this.initDatePicker()
      // 获取注册基本信息(下拉菜单)
      this.getRegisterBaseInfoCommon()
    },
    getRegisteredInfoFn() {
      const { tableId, sjzybsf, tableinfoId } = this.$route.query

      if (!sjzybsf) {
        return
      }
      getRegisteredInfo({
        tableId, //	string	 必须 标准数据项集名称
        sjzybsf,
        tableInfoId: tableinfoId,
        //string	必须 数据资源标识符
      }).then((res) => {
        const {
          aqjb = [],
          dataItems = [],
          resourceRegisteredInfo = null,
          zdfl = [],
        } = res.data

        //  this.owningDataCenterList,
        //       this.ruleForm.sjzyccfzx,
        //       this.ruleForm.owningDataCenterSet

        const {
          yyyxtmm,
          sjzzfl,
          sjzylylxValue,
          yyyxtmc,
          sjzysqdwSqdwdm,
          sjzygldwGajgjgdm,
          yyyxtgldw,
          sjzyccfzx,
          sjzzyjfl,
          gsms,
        } = resourceRegisteredInfo

        this.ruleForm =
          {
            ...resourceRegisteredInfo,
            sjzysqdwSqdwdm: sjzysqdwSqdwdm ? sjzysqdwSqdwdm.split('/') : null,
            yyyxtmm: yyyxtmm ? yyyxtmm.split('/') : null,
            sjzzfl: sjzzfl ? sjzzfl.split('/') : null,
            sjzylylxValue: sjzylylxValue ? sjzylylxValue.split('/') : null,
            yyyxtmc: yyyxtmc ? yyyxtmc.split('/') : null,
            sjzygldwGajgjgdm: sjzygldwGajgjgdm
              ? sjzygldwGajgjgdm.split('/')
              : null,
            yyyxtgldw: yyyxtgldw ? yyyxtgldw.split('/') : null,
          } || JSON.parse(JSON.stringify(defaultObj))

        // 根据名称回填代码
        this.ruleForm.gsdm = this.getIdByName(
          this.accessFormatList,
          gsms,
          this.ruleForm.gsdm
        )

        this.handleDataItem(dataItems, zdfl, aqjb)

        if (!this.ruleForm.owningDataCenterSet && this.ruleForm.sjzyccfzx) {
          this.ruleForm.owningDataCenterSet = this.getIdByName(
            this.owningDataCenterList,
            this.ruleForm.sjzyccfzx,
            this.ruleForm.owningDataCenterSet
          )
        } else if (
          !this.ruleForm.sjzyccfzx &&
          this.ruleForm.owningDataCenterSet
        ) {
          this.getDataCenterNameById(this.ruleForm.owningDataCenterSet)
        }

        // // 某些地方（新疆）数据项页面数据没有加载到，重新加载一下
        // this.registerTableSearch("");
      })
    },
    // 初始化参数值、
    initParm() {
      const { resourceRegisterKey } = this.$route.query
      const registerTableList = getLocalStorageData(resourceRegisterKey) || []

      if (registerTableList != null) {
        this.needRegisterList = registerTableList
        this.ruleForm.tableName =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].tableNameEn
            : ''
        this.ruleForm.sjxjzwmc =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].tableNameCh
            : ''
        this.ruleForm.sjxjbm =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].tableId
            : ''
        this.ruleForm.owningDataCenterSet =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].centerId
            : ''
        this.ruleForm.detectId =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].detectId
            : ''
        this.ruleForm.projectName =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].projectName
            : ''
        this.ruleForm.tableType =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].tableType
            : ''
        this.ruleForm.isRegistered =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].isRegistered
            : ''
        this.registerSource =
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].registerSource
            : ''
        // 先调用标准的接口，看object_store_fieldinfo是否有数据
        this.getTableInfoId()
      }
    },
    // 校验管理单位、事权单位不能只选一级
    validateUnitOne(value) {
      if (value.length == 1) {
        return false
      } else {
        return true
      }
    },
    // 获取tableInfoId
    getTableInfoId() {
      let params = this.needRegisterList
      getTableInfoId(params).then((response) => {
        this.needRegisterList = response.data

        const { sjzybsf } = this.$route.query

        if (sjzybsf) {
          this.disabledData = true
          return
        }

        if (
          this.needRegisterList[0].tableInfoId != null &&
          this.needRegisterList[0].tableInfoId != ''
        ) {
          // 可以多次注册，不在查询已注册信息
          this.getDataItem()
        } else {
          this.isShow = true
          this.$message.error(
            '表tableInfoId为空，不支持注册，请先去《建表信息管理》页面刷新数据源！'
          )
        }
      })
    },
    handleDataItem(dataItems, zdfl, aqjb) {
      const _this = this
      // 数据项数据
      _this.registerTableDataAll = dataItems || []

      console.log(dataItems, 'handleDataItem==handleDataItems')
      // 下拉菜单
      _this.zdfl = zdfl
      _this.aqjb = aqjb

      if (_this.registerTableDataAll != null) {
        // 如果标识符长度大于50，则截取前50个字符
        _this.registerTableDataAll.forEach((item, index) => {
          item.sIndex = index
          if (item.sjxjzwmc && item.sjxjzwmc.length > 25)
            item.sjxjzwmc = item.sjxjzwmc.substr(0, 25)
          if (item.sjxywmc && item.sjxywmc.length > 50)
            item.sjxywmc = item.sjxywmc.substr(0, 50)
          if (item.sjxbsf && item.sjxbsf.length > 50)
            item.sjxbsf = item.sjxbsf.substr(0, 50)

          // // 字段分类el-Cascader回显
          let fieldClassArr = this.getParentsById(this.zdfl, item.zdfl) || []

          console.log(fieldClassArr, 'fieldClassArr===fieldClassArr')
          this.$set(item, 'fieldClassArr', fieldClassArr)
        })
        _this.registerTableData = _this.registerTableDataAll.slice(
          (_this.page.currentpage - 1) * _this.page.pagesize,
          _this.page.currentpage * _this.page.pagesize
        )
      }
      _this.page.total = _this.registerTableDataAll.length
      this.securityLevelListDisabled()
    },

    // 获取数据项
    getDataItem() {
      return new Promise((resolve, reject) => {
        let _this = this
        let params = _this.needRegisterList[0]
        getDataItem(params)
          .then((response) => {
            resolve(response)

            const { zdfl = [], dataItems = [], aqjb = [] } = response.data
            this.handleDataItem(dataItems, zdfl, aqjb)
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
    // 安全级别禁用选项处理
    securityLevelListDisabled() {
      console.log(this.ruleForm.sjfl)
      if (this.ruleForm.sjfl === '01') {
        this.aqjb.forEach((item) => {
          let flag = item.valValue == '01' ? false : true
          this.$set(item, 'disabled', flag)
        })
      }
      if (this.ruleForm.sjfl === '02') {
        this.aqjb.forEach((item) => {
          let flag =
            item.valValue == '01' ||
            item.valValue == '02' ||
            item.valValue == '03'
              ? false
              : true
          this.$set(item, 'disabled', flag)
        })
      }
      if (this.ruleForm.sjfl === '03') {
        this.aqjb.forEach((item) => {
          let flag =
            item.valValue == '07' || item.valValue == '08' ? true : false
          this.$set(item, 'disabled', flag)
        })
      }
      if (this.ruleForm.sjfl === '04') {
        this.aqjb.forEach((item) => {
          this.$set(item, 'disabled', false)
        })
      }
    },

    // 是否可查询/布控/字段注册
    selectCheckbox(row) {
      console.log('row==', row)
    },
    // 字段分类选择
    zdflChange(val, row) {
      this.$set(row, 'fieldClassArr', val)

      if (!this.checkIsNull(val) && val.length >= 2) {
        this.$set(row, 'zdfl', val[1])
      } else {
        this.$set(row, 'zdfl', '90')
      }
    },
    disabledZDFL(row) {
      if (
        this.registerTableData.filter((item) => item.valValue == row.valValue)
          .length > 0
      ) {
        return true
      } else {
        return false
      }
    },
    // 安全级别分类选择
    aqjbChange(val, row) {
      if (val) {
        let arr = this.aqjb.filter((item) => item.valValue == val)[0]
        this.$set(row, 'zdmgdfldm', arr.valValue)
      } else {
        this.$set(row, 'zdmgdfldm', '')
      }
    },
    // 数据项类型选择
    sjxlxChange(val, row) {
      if (val || val === 0) {
        let arr = this.sjxlxOpt.filter((item) => item.valValue == val)[0]
        this.$set(row, 'sjxlx', arr.valValue)
      } else {
        this.$set(row, 'sjxlx', '')
      }
    },
    disabledAQJB(row) {
      if (
        this.registerTableData.filter((item) => item.valValue == row.valValue)
          .length > 0
      ) {
        return true
      } else {
        return false
      }
    },
    // 初始化数据更新时间点
    initDatePicker() {
      let today = new Date()
      let timeToday = parseTime(today, '{y}-{m}-{d}')
      this.ruleForm.sjgxsj = timeToday
    },
    // 分页
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.registerTableData = this.registerTableDataAll.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      // this.getRegisterTableData();
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.registerTableData = this.registerTableDataAll.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      // this.getRegisterTableData();
    },
    registerTableSearch(inputVal) {
      console.log('val==', inputVal)
      let tableData = this.registerTableDataAll
      if (inputVal.trim()) {
        tableData = tableData.filter(
          (item) =>
            item.sjxzwmc == inputVal ||
            item.sjxywmc == inputVal ||
            item.gadsjFieldId == inputVal
        )
      }
      this.page.currentpage = 1
      this.page.total = tableData.length
      this.registerTableData = tableData.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    // 改变后的日期
    dateChanged() {
      // 数据更新时间点
      if (this.ruleForm.sjgxsj === '' || this.ruleForm.sjgxsj == null) {
        this.createTimeBegin = ''
      } else {
        // this.ruleForm.sjgxsj = parseTime(this.ruleForm.sjgxsj,'{y}-{m}-{d} {h}:{i}:{s}');
        this.ruleForm.sjgxsj = parseTime(this.ruleForm.sjgxsj, '{y}-{m}-{d}')
      }
      console.log('this.ruleForm.sjgxsj=========' + this.ruleForm.sjgxsj)
    },
    // 数据资源事权单位选择
    changeDataResourceGovernanceUnit(value, label) {
      this.ruleForm.sjzysqdwSqdwdm = value
      this.ruleForm.sjzysqdwmc = label
    },
    // 源应用系统管理单位选择
    changeYyyxtgldw(value, label, node) {
      this.ruleForm.yyyxtgldw = value
    },
    // 数据资源管理单位
    changeDataResouceManangerUnit(value, label) {
      this.ruleForm.sjzyglmc = label
      this.ruleForm.sjzygldwGajgjgdm = value
    },
    // 数据资源来源类型选择
    changeDataResourceClassify(value) {
      this.ruleForm.sjzylylxValue = value[1]
    },
    // 数据组织分类选择
    changeOrganizationClassify(value, label, node) {
      this.ruleForm.sjzzfl = value
      this.ruleForm.sjzzflCh = node.bakLabel
    },
    dataClassChange(value) {
      this.securityLevelListDisabled()
    },
    // 回填数据中心名称
    getDataCenterNameById(value) {
      console.log(value, 'value')

      const sjzyccfzxStr = this.owningDataCenterList.find(
        (item) => item.value === value
      ).label

      console.log(sjzyccfzxStr, 'sjzyccfzxStr')

      this.$set(this.ruleForm, 'owningDataCenterSet', value)
      this.$set(this.ruleForm, 'sjzyccfzx', sjzyccfzxStr)

      this.$forceUpdate()
      // this.ruleForm.owningDataCenterSet = value;
      // this.ruleForm.sjzyccfzx = sjzyccfzxStr;
    },
    // 回填接入格式名称
    getAccessFormatNameById(value) {
      this.ruleForm.gsms = this.getNameById(
        this.accessFormatList,
        value,
        this.ruleForm.gsms
      )
    },
    // 根据id回填名称
    getNameById(list, id, name) {
      for (let i = 0; i < list.length; i++) {
        if (id === list[i].value) {
          name = list[i].label
          return name
        }
      }
    },
    // 根据名称回填id
    getIdByName(list, name, id) {
      for (let i = 0; i < list.length; i++) {
        if (name === list[i].label) {
          id = list[i].value
          return id
        }
      }
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
    /** 获取常用组织分类下拉菜单 */
    getClassidTypeList() {
      getClassidTypeList().then((response) => {
        this.classIdOptions = response.data
      })
    },
    /** 获取标签类型下拉菜单 */
    getLabelTypeList() {
      getLabelTypeList().then((response) => {
        response.data.forEach((element, index) => {
          this.$set(this.labelLevelOptions[index], 'id', element.id)
          // 获取下拉标签
          this.getLabelSelectByClassId(element.id, index)
        })
      })
    },
    // 获取下拉标签
    getLabelSelectByClassId(labelLevel, index) {
      let params = {
        classId: '',
        labelLevel: labelLevel,
      }
      getLabelSelectByClassId(params).then((response) => {
        this.$set(
          this.labelLevelOptions[index],
          'labelCodeOption',
          response.data.list || []
        )
      })
    },

    // 根据代码获取名称(系统名称)
    changeSourceAppSysName(value, label, node) {
      this.ruleForm.yyyxtmm = value
      this.ruleForm.yyyxtmc = label
      this.ruleForm.yyyxtmm = value

      this.ruleForm.yyyxtgldw = node.yyxtgldwdm
      this.ruleForm.sjzyglmc = node.yyxtgldwmc
      this.ruleForm.sjzygldwGajgjgdm = node.yyxtgldwdm
      this.ruleForm.sjzysqdwSqdwdm = node.yyxtsqdwdm
      this.ruleForm.sjzysqdwmc = node.yyxtsqdwmc
    },
    // 根据代码获取名称(源应用系统建设公司)
    changeSourceAppSysCCName(value) {
      this.sourceAppSysCCList.forEach((element) => {
        if (element.value == value) {
          this.ruleForm.yyyxtjsgs = element.label
        }
      })
    },
    // 获取基本信息(下拉菜单)
    getRegisterBaseInfoCommon() {
      getRegisterBaseInfoCommon().then((response) => {
        this.dataClassificationList = response.data.getDataClassification
        this.sourceAppSysCCList = response.data.getSourceAppSysCC
        this.accessProviderList = response.data.getSourceAppSysCC
        this.businessTRList = response.data.getBusinessTR
        this.industryCategoryList = response.data.getIndustryCategory
        this.dataUpdateCycleList = response.data.getDataUpdateCycle
        this.sourceAppSysNameList = response.data.findOrginalSystemName
        this.owningDataCenterList = response.data.getAllDataCenter
        this.accessFormatList = response.data.getDataFormat
        // 数据资源来源类型
        this.dataResourceClassifyList = response.data.dataResourceOrigin
        // 数据组织分类
        this.dataOrganizationClassifyList =
          response.data.dataOrganizationClassity
        // 数据资源管理（事权）单位
        this.dataResourceGovernanceUnitList =
          response.data.getResourceManagementUnit
        this.dataResouceManangerUnitList =
          response.data.getResourceManagementUnit

        const { sjzybsf } = this.$route.query

        if (sjzybsf) {
          this.getRegisteredInfoFn()
        } else {
          this.getRegisterBaseInfo()
          // 根据名称回填代码
          this.ruleForm.gsdm = this.getIdByName(
            this.accessFormatList,
            this.ruleForm.gsms,
            this.ruleForm.gsdm
          )

          if (!this.ruleForm.owningDataCenterSet && this.ruleForm.sjzyccfzx) {
            this.ruleForm.owningDataCenterSet = this.getIdByName(
              this.owningDataCenterList,
              this.ruleForm.sjzyccfzx,
              this.ruleForm.owningDataCenterSet
            )
          } else if (
            !this.ruleForm.sjzyccfzx &&
            this.ruleForm.owningDataCenterSet
          ) {
            this.getDataCenterNameById(this.ruleForm.owningDataCenterSet)
          }

          // 某些地方（新疆）数据项页面数据没有加载到，重新加载一下
          this.registerTableSearch('')
        }
      })
    },
    // 获取基本信息
    getRegisterBaseInfo() {
      this.loading = true
      let params = {
        centerId:
          this.needRegisterList.length > 0
            ? this.needRegisterList[0].resourceId
            : '', // 数据源id（借用一下）
        projectName: this.ruleForm.projectName, // 项目名
        tableType: this.ruleForm.tableType, // 表类型
        sjxjbm: this.ruleForm.sjxjbm,
        detectId: this.ruleForm.detectId,
        registerSource: this.registerSource,
        tableName: this.ruleForm.tableName,
      }
      getRegisterBaseInfo(params)
        .then((response) => {
          this.loading = false
          if (!response.data) return
          this.ruleForm.gsdm = response.data.gsdm
          this.ruleForm.gsms = response.data.gsms
          this.ruleForm.sjlyxtzl = response.data.sjlyxtzl
          let yyyxtjsgsdm = response.data.yyyxtjsgsdm
          this.ruleForm.yyyxtjsgsdm = yyyxtjsgsdm

          let sItem = this.sourceAppSysCCList.find(
            (item) => item === yyyxtjsgsdm
          )

          this.ruleForm.yyyxtjsgs = sItem ? sItem.label : ''

          this.ruleForm.jrfwr = response.data.jrfwr
          this.ruleForm.jrfwf = response.data.jrfwf
          this.ruleForm.jrfwlxdh = response.data.jrfwlxdh
          this.ruleForm.ccwzms = response.data.ccwzms
          this.ruleForm.sjjrsm = response.data.sjjrsm
          this.ruleForm.sjfl = this.checkIsNull(response.data.sjfl)
            ? this.ruleForm.sjfl
            : response.data.sjfl
          this.ruleForm.hylb = response.data.hylb
          this.ruleForm.ywhd = response.data.ywhd
          this.ruleForm.sqdwlxr = response.data.sqdwlxr
          this.ruleForm.sqdwlxdh = response.data.sqdwlxdh
          this.ruleForm.sjzywz = response.data.sjzywz
          this.ruleForm.yyyxtmc = response.data.yyyxtmc
            ? response.data.yyyxtmc.split('/')
            : null

          this.ruleForm.yyyxtmm = response.data.yyyxtmm
            ? response.data.yyyxtmm.split('/')
            : []

          this.ruleForm.yyyxtgldw = response.data.yyyxtgldw
          this.ruleForm.sjzyms = response.data.sjzyms
          this.ruleForm.clsjjlgm = response.data.clsjjlgm
          this.ruleForm.clsjccgm = response.data.clsjccgm
          this.ruleForm.sjgxfs = response.data.sjgxfs
          this.ruleForm.sjzygxzq = response.data.sjzygxzq

          this.ruleForm.sjzygldwGajgjgdm = response.data.sjzygldwGajgjgdm
          this.ruleForm.sjzysqdwSqdwdm = response.data.sjzysqdwSqdwdm
          this.ruleForm.sjzybq1 = response.data.sjzybq1
          this.ruleForm.sjzybq2 = response.data.sjzybq2
          this.ruleForm.sjzybq3 = response.data.sjzybq3
          this.ruleForm.sjzybq4 = response.data.sjzybq4
          this.ruleForm.sjzybq5 = response.data.sjzybq5
          this.ruleForm.sjzybq6 = response.data.sjzybq6

          this.ruleForm.sjzzfl = response.data.sjzzfl
            ? response.data.sjzzfl.split('/')
            : null
          this.ruleForm.sjzzflCh = response.data.sjzzflCh

          this.ruleForm.sjzylylxValue = response.data.sjzylylxValue
            ? response.data.sjzylylxValue.split('/')
            : null

          // 根据名称回填代码
          this.ruleForm.gsdm = this.getIdByName(
            this.accessFormatList,
            this.ruleForm.gsms,
            this.ruleForm.gsdm
          )
        })
        .catch(() => {
          this.loading = false
        })
    },
    // 注册提交
    submitForm(formName) {
      // this.sendMessage("对于更新的内容数据资源目录需重新分级分类，数据权限需重新授权，数据推送和比对订阅任务需重新发起，查询字段和返回字段控制需重新设置。", "info");

      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.sendMessage('开始注册', 'success')
          this.resourceRegister()
        } else {
          this.activeName = '0'
          console.log('error submit!!')
          return false
        }
      })
    },
    // 开始注册
    resourceRegister() {
      this.loading = true
      let resourceTags = []
      this.labelLevelOptions.forEach((item) => {
        resourceTags.push(this.ruleForm[item.prop])
      })
      let sjzygldwGajgjgdmTemp = ''
      if (
        typeof this.ruleForm.sjzygldwGajgjgdm === 'string' ||
        this.checkIsNull(this.ruleForm.sjzygldwGajgjgdm)
      ) {
        sjzygldwGajgjgdmTemp = this.ruleForm.sjzygldwGajgjgdm
      } else {
        sjzygldwGajgjgdmTemp = this.ruleForm.sjzygldwGajgjgdm.join('/') || ''
      }
      let sjzysqdwSqdwdmTemp = ''
      if (
        typeof this.ruleForm.sjzysqdwSqdwdm === 'string' ||
        this.checkIsNull(this.ruleForm.sjzysqdwSqdwdm)
      ) {
        sjzysqdwSqdwdmTemp = this.ruleForm.sjzysqdwSqdwdm
      } else {
        sjzysqdwSqdwdmTemp = this.ruleForm.sjzysqdwSqdwdm.join('/') || ''
      }
      let yyyxtgldwTemp = ''
      if (
        typeof this.ruleForm.yyyxtgldw === 'string' ||
        this.checkIsNull(this.ruleForm.yyyxtgldw)
      ) {
        yyyxtgldwTemp = this.ruleForm.yyyxtgldw
      } else {
        yyyxtgldwTemp = this.ruleForm.yyyxtgldw.join('/') || ''
      }
      let sjzzflTemp = this.ruleForm.sjzzfl.join('/') || ''

      let yyyxtmmTemp = ''
      if (isNotBlank(this.ruleForm.yyyxtmm)) {
        if (typeof this.ruleForm.yyyxtmm === 'string') {
          yyyxtmmTemp = this.ruleForm.yyyxtmm
        } else {
          let len = this.ruleForm.yyyxtmm.length
          yyyxtmmTemp = this.ruleForm.yyyxtmm[len - 1]
        }
      }
      // 字段分类默认值
      this.registerTableDataAll.forEach((item) => {
        if (this.checkIsNull(item.zdfl)) item.zdfl = '90'
      })

      let sjzylylxValueTemp = ''

      if (isNotBlank(this.ruleForm.sjzylylxValue)) {
        if (typeof this.ruleForm.sjzylylxValue === 'string') {
          sjzylylxValueTemp = this.ruleForm.sjzylylxValue
        } else {
          let len = this.ruleForm.sjzylylxValue.length
          sjzylylxValueTemp = this.ruleForm.sjzylylxValue[len - 1]
        }
      }

      const { sjzybsf } = this.$route.query

      let params = {
        sjzybsf: sjzybsf || '',
        update: sjzybsf ? true : false,
        isUpdate: sjzybsf ? true : false, // 为true表示更新已注册资源，false表示新注册
        needRegisterList: this.needRegisterList, // 表列表
        sjxjzwmc: this.ruleForm.sjxjzwmc, // 数据资源名称
        tableName: this.ruleForm.tableName, // 数据表名称
        sjxjbm: this.ruleForm.sjxjbm, // 标准数据项集名称
        detectId: this.ruleForm.detectId, // 探查id
        sjzylylxValue: sjzylylxValueTemp, // 数据资源来源类型
        sjzzfl: sjzzflTemp, // 数据组织分类
        sjzzflCh: this.ruleForm.sjzzflCh,
        yyyxtjsgsdm: this.ruleForm.yyyxtjsgsdm, // 源应用系统建设公司，从码表获取
        yyyxtjsgs: this.ruleForm.yyyxtjsgs, // 源应用系统建设公司名称，从码表获取
        yyyxtgldw: yyyxtgldwTemp, // 源应用系统管理单位
        yyyxtmm: yyyxtmmTemp, // 源应用系统编号
        yyyxtmc: Array.isArray(this.ruleForm.yyyxtmc)
          ? this.ruleForm.yyyxtmc.join(',')
          : this.ruleForm.yyyxtmc,
        sjzysqdwSqdwdm: sjzysqdwSqdwdmTemp, // 数据资源事权单位，默认当前用户的顶层机构
        sjzysqdwmc: this.ruleForm.sjzysqdwmc, // 数据资源事权单位，默认当前用户的顶层机构
        sqdwlxr: this.ruleForm.sqdwlxr, // 事权单位联系人
        sqdwlxdh: this.ruleForm.sqdwlxdh, // 事权单位联系方式
        sjfl: this.ruleForm.sjfl, // 数据分级
        hylb: this.ruleForm.hylb, // 行业类别
        ywhd: this.ruleForm.ywhd, // 业务号段
        sjlyxtzl: this.ruleForm.sjlyxtzl, // 数据来源系统种类
        sjzyms: this.ruleForm.sjzyms, // 数据资源描述
        sjzygldwGajgjgdm: sjzygldwGajgjgdmTemp, // 数据资源管理单位，默认当前用户的顶层机构
        sjzyglmc: this.ruleForm.sjzyglmc, // 数据资源管理单位，默认当前用户的顶层机构
        sjzywz: this.ruleForm.sjzywz, // 数据资源位置，默认省
        owningDataCenterSet: this.ruleForm.owningDataCenterSet, // 所属数据中心，默认当前表所属数据中心
        sjzyccfzx: this.ruleForm.sjzyccfzx, // 所属数据中心名称，默认当前表所属数据中心
        jrfwf: this.ruleForm.jrfwf, // 接入服务方，厂商码表
        jrfwr: this.ruleForm.jrfwr, // 接入服务人
        jrfwlxdh: this.ruleForm.jrfwlxdh, // 接入服务人电话
        gsdm: this.ruleForm.gsdm, // 接入格式
        gsms: this.ruleForm.gsms, // 接入格式名称
        ccwzms: this.ruleForm.ccwzms, // 存储位置描述
        sjjrsm: this.ruleForm.sjjrsm, // 接入说明
        clsjccgm: this.ruleForm.clsjccgm, // 数据存储规模
        clsjjlgm: this.ruleForm.clsjjlgm, // 数据量规模
        sjgxfs: this.ruleForm.sjgxfs, // 数据更新方式
        sjzygxzq: this.ruleForm.sjzygxzq, // 数据资源更新周期
        sjgxsj: this.ruleForm.sjgxsj, // 数据更新时间点
        resourceTags: resourceTags, // 资源标签
        // 数据项
        dataItems: this.registerTableDataAll,
      }

      resourceRegister(params)
        .then((response) => {
          this.loading = false
          let data = JSON.parse(JSON.stringify(response.data))
          let success = data.success
          let already = data.already
          let fail = data.fail

          let successStr = this.getRegisterList(success)
          let alreadyStr = this.getRegisterList(already)
          let failStr = this.getRegisterList(fail)
          console.log('successStr====', successStr)
          console.log('alreadyStr====', alreadyStr)
          console.log('failStr====', failStr)

          if (successStr == '' && alreadyStr == '' && failStr != '') {
            let message = '注册失败：' + failStr
            this.$message.error(message)
          } else if (successStr != '' && alreadyStr != '' && failStr == '') {
            let message =
              '注册成功：' + successStr + '\n' + '已注册过：' + alreadyStr
            this.$message.warning(message)
          } else if (successStr != '' && alreadyStr == '' && failStr == '') {
            let message = '注册成功：' + successStr
            this.$message.info(message)
            this.isShow = true
          } else if (successStr == '' && alreadyStr != '' && failStr == '') {
            let message = '已注册过：' + alreadyStr
            this.$message.warning(message)
            this.isShow = true
          } else {
            let message =
              '注册成功：' +
              successStr +
              '\n' +
              '注册失败：' +
              failStr +
              '\n' +
              '已注册过：' +
              alreadyStr
            this.$message.error(message)
          }
        })
        .catch(() => {
          this.loading = false
        })
    },
    getRegisterList(data) {
      let tableIds = ''
      if (data.length > 0) {
        for (let i = 0; i < data.length; i++) {
          let tableId = data[i].tableId + ','
          tableIds += tableId
        }
        return tableIds
      } else {
        return ''
      }
    },
    savdTemplateClick() {
      this.visibleSaveTemplate = true
    },
    quoteTemplateClick() {
      this.visibleQuoteTemplate = true
    },
    closeSaveTemplate() {
      this.visibleSaveTemplate = false
      this.saveTemplateForm.templateName = ''
    },
    closeQuoteTemplate() {
      this.visibleQuoteTemplate = false
    },
    saveTemplate(formName) {
      this.$refs[formName].validate((valid) => {
        console.log(valid)
        if (valid) {
          this.saveTemplateSubmit()
          this.closeSaveTemplate()
        } else {
          return false
        }
      })
    },
    saveTemplateSubmit() {
      let ruleFormTemp = Object.assign({}, this.ruleForm)

      this.$delete(ruleFormTemp, 'sjxjzwmc')
      this.$delete(ruleFormTemp, 'tableName')
      this.$delete(ruleFormTemp, 'sjxjbm')
      this.$delete(ruleFormTemp, 'detectId')
      this.$delete(ruleFormTemp, 'projectName')
      this.$delete(ruleFormTemp, 'tableType')
      let params = {
        parentId: 'resourceRegisterTemplate',
        name: this.saveTemplateForm.templateName,
        treeType: 3,
        isActive: 1,
        thresholdValue: JSON.stringify(ruleFormTemp),
      }

      return new Promise((resolve, reject) => {
        saveOrUpdateTemplate(params)
          .then((response) => {
            this.$message({ type: 'success', message: '保存成功' })
            this.getTemplates()
            resolve()
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
    getTemplates() {
      return new Promise((resolve, reject) => {
        getTemplates()
          .then((response) => {
            this.templateOptions = response.data
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    quoteTemplate(templateName) {
      if (templateName == '' || templateName == null) {
        return
      }
      let templateData = {}
      this.templateOptions.forEach((item) => {
        if (item['name'].includes(templateName)) {
          let templateStr = item['thresholdValue']
          templateData = JSON.parse(templateStr)
          return
        }
      })

      this.injectionTemplateData(
        templateData,
        this.quoteTemplateForm.isOverwrite
      )
      this.closeQuoteTemplate()
    },
    // 注入模板数据
    injectionTemplateData(templateData, isOverwrite) {
      Object.keys(this.ruleForm).forEach((key) => {
        Object.keys(templateData).forEach((key1) => {
          if (key == key1) {
            if (isOverwrite == '1') {
              if (
                this.checkIsNull(this.ruleForm[key]) ||
                key.includes('sjzyglmc') ||
                key.includes('sjzysqdwmc')
              ) {
                this.ruleForm[key] = templateData[key1]
                return
              }
            } else {
              this.ruleForm[key] = templateData[key1]
              return
            }
          }
        })
      })
      console.log(this.ruleForm, 'this.ruleForm')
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

  computed: {
    btnTxt() {
      const { sjzybsf } = this.$route.query

      return sjzybsf ? '更 新' : '注 册'
    },
    // 注 册
  },
  watch: {
    activeName(newDate, oldData) {
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
</style>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.base-resource-register {
  width: 100%;
  height: 100%;
  font-family: 'Microsoft YaHei';
  color: #606266;
  padding: 15px 20px;
  background-color: #ebeef7;
  .btnBox {
    position: absolute;
    top: 8px;
    right: 30px;
  }
  .register-content {
    height: calc(100% - 45px);
    padding: 15px;
    margin-top: 15px;
    border-radius: 4px;
    background-color: #ffffff;
    overflow: scroll;
  }
  .data-tag-list {
    padding: 8px;
    border: 1px solid #f5f5f5;
    max-height: 230px;
    overflow: auto;
    min-height: 50px;
  }
  .lineWidthDiv {
    // width: 400px;
    display: inline-block;
    vertical-align: middle;
    .el-form-item__label {
      width: 150px !important;
    }
  }

  .lineWidthInput {
    width: 200px;
    /*margin-left: 10px;*/
    display: inline-block;
  }
  /* 头部的css样式 */
  .headerTool {
    width: 100%;
    height: 30px;
    font-size: 16px;
    position: relative;
  }
  .headerColor {
    position: relative;
    width: 4px;
    height: 16px;
    background-color: $mainColor;
    top: 8px;
  }
  .headerFont {
    margin-top: -9px;
    margin-left: 10px;
    color: #141736;
    font-size: 16px;
    font-weight: bold;
  }
  .required {
    color: #f47171;
    width: 10px;
    margin-left: -10px;
    text-align: center;
    display: inline-block;
    vertical-align: sub;
  }
  /*注册模板编辑框*/
  .registerTemplateDialog {
    margin-top: 15vh;
    .el-input--mini .el-input__inner {
      height: 32px;
    }
    .templateName {
      margin-bottom: 15px;
      margin-left: 20px;
      font-size: 14px;
    }
  }
}

.red-text {
  color: red !important;
}

/deep/ .el-tabs__nav-wrap::after {
  background-color: #e0e0e9;
}
/deep/ .el-tabs__item:not(.is-active) {
  color: #818590;
}
</style>
