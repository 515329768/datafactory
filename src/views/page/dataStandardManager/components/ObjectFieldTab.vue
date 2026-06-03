<template>
  <div class="object-tab object-tab-import">
    <div class="handle-area mb-m" v-if="createdInfoTabAndSearchbarIsShow">
      <div>
        <el-select
          multiple
          collapse-tags
          v-model="needValue"
          size="small"
          style="width: 160px"
          placeholder="请选择查询条件"
        >
          <el-option
            v-for="item in needValueOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <el-input
          placeholder="请输入查询内容"
          size="small"
          style="width: 190px; margin: 0 10px"
          @keyup.enter.native="inputVal"
          v-model="searchVal"
        ></el-input>
        <el-button
          type="primary"
          :icon="ElIconSearch"
          size="small"
          @click="inputVal"
          >搜索</el-button
        >
      </div>
      <div>
        <el-button plain size="small" @click="importField">导入</el-button>
        <el-button
          plain
          size="small"
          @click="addOrUpdateObjectField('add')"
          :disabled="buttonDisabled"
          >新增</el-button
        >
        <el-button
          plain
          size="small"
          @click="addOrUpdateObjectField('edit')"
          :disabled="buttonDisabled"
          >编辑</el-button
        >
        <el-button
          plain
          size="small"
          @click="beforeDelete"
          :disabled="buttonDisabled"
          >删除</el-button
        >
        <el-button plain size="small" @click="addVisible = true"
          >新增公共数据项</el-button
        >
        <el-button
          plain
          size="small"
          @click="allUpdateObjectField"
          :disabled="buttonDisabled"
          >批量操作</el-button
        >
        <el-button
          plain
          size="small"
          @click="createTable"
          :disabled="isChildEdit || buttonDisabled"
          >建表</el-button
        >
      </div>
    </div>
    <baseTable
      ref="baseTable"
      :allSelectionHand="true"
      :frontPagination="true"
      style="width: 100%"
      :maxHeight="445"
      :columns="columns"
      :data="currentFieldData"
      :pager="pager"
      :loading="loading"
      :showSelection="true"
      @handleSizeChange="handleSizeChange"
      @handleCurrentChange="handleCurrentChange"
      @filterChange="filterChange"
      @handleSelectionChange="handleSelectionChange"
      @rowdbClick="rowdbClick"
    ></baseTable>
    <div class="my-dialog">
      <el-dialog
        :title="fieldTitle"
        :visible.sync="fieldDialogVisible"
        :close-on-click-modal="false"
        width="64%"
        @close="closeFieldDialog"
      >
        <div
          class="hand-box"
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
            padding: '20px 15px 0 15px',
          }"
        >
          <el-form
            :model="fieldDialogForm"
            :rules="fieldDialogRules"
            ref="fieldDialogForm"
            size="small"
            label-width="130px"
            class="dialog-form"
          >
            <div class="dialog-title">基本信息</div>
            <div class="form-content">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="字段中文名：" prop="fieldChineseName">
                    <el-input
                      :disabled="fieldChineseNameDisabled"
                      v-model="fieldDialogForm.fieldChineseName"
                      style="width: 220px"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="数据元：" prop="fieldId">
                    <el-select
                      v-model="fieldDialogForm.gadsjFieldId"
                      filterable
                      clearable
                      remote
                      allow-create
                      default-first-option
                      value-key="fieldId"
                      :disabled="fieldIdDisabled"
                      :remote-method="
                        (query) => {
                          remoteMethods(query, 'fieldId')
                        }
                      "
                      @focus.stop="
                        remoteMethods(
                          fieldDialogForm.fieldChineseName,
                          'fieldId'
                        )
                      "
                      :loading="fieldIdLoading"
                      placeholder="请输入数据元信息"
                      style="width: 220px"
                      @change="getAddColumnDataChanged($event, 'fieldId')"
                    >
                      <el-option
                        v-for="(item, index) in fieldIdOptions"
                        :key="index"
                        :label="item.value"
                        :value="item.value"
                      >
                        <span style="float: left">{{ item.name }}</span>
                        <span
                          style="float: right; color: #8492a6; font-size: 14px"
                          >{{ item.value }}</span
                        >
                      </el-option>
                    </el-select>

                    <el-popover placement="right" width="320" trigger="hover">
                      <div>
                        同一个数据集的不同数据项使用的"数据元"+"限定词"组合不允许重复
                      </div>
                      <el-icon><el-icon-question /></el-icon>
                    </el-popover>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="标准列名：" prop="fieldName">
                    <el-select
                      v-model="fieldDialogForm.fieldName"
                      filterable
                      clearable
                      remote
                      allow-create
                      default-first-option
                      value-key="fieldName"
                      :disabled="fieldNameDisabled"
                      :remote-method="
                        (query) => {
                          remoteMethods(query, 'columnName')
                        }
                      "
                      @focus.stop="
                        remoteMethods(fieldDialogForm.fieldName, 'columnName')
                      "
                      :loading="fieldIdLoading"
                      placeholder="请输入标准列名"
                      style="width: 220px"
                      @change="getAddColumnDataChanged($event, 'columnName')"
                    >
                      <el-option
                        v-for="(item, index) in fieldNameOptions"
                        :key="index"
                        :label="item.value"
                        :value="item.value"
                      >
                        <span style="float: left">{{ item.name }}</span>
                        <span
                          style="float: right; color: #8492a6; font-size: 14px"
                          >{{ item.value }}</span
                        >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="建表字段：" prop="columnName">
                    <el-input
                      :disabled="columnNameDisabeld"
                      v-model="fieldDialogForm.columnName"
                      style="width: 220px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="字段类型：" prop="fieldType">
                    <el-select
                      v-model="fieldDialogForm.fieldType"
                      clearable
                      :disabled="fieldTypeDisabled"
                      value-key="fieldType"
                      placeholder="请选择字段类型"
                      style="width: 220px"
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
                <el-col :span="12">
                  <el-form-item label="字段长度：" prop="fieldLen">
                    <el-input
                      :disabled="fieldLenDisabled"
                      v-model="fieldDialogForm.fieldLen"
                      style="width: 220px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="字段描述：" prop="fieldDescribe">
                    <el-input
                      :disabled="fieldDescribeDisabled"
                      v-model="fieldDialogForm.fieldDescribe"
                      style="width: 220px"
                    ></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="字段默认值：" prop="defaultValue">
                    <el-input
                      :disabled="defaultValueDisabled"
                      v-model="fieldDialogForm.defaultValue"
                      style="width: 220px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="字段分类：" prop="fieldClassId">
                    <el-cascader
                      :ref="'fieldClassIdForm'"
                      :key="fieldDialogForm.fieldClassId"
                      :props="{ expandTrigger: 'hover' }"
                      clearable
                      size="small"
                      style="width: 220px"
                      :options="fieldClassChOptions"
                      v-model="fieldDialogForm.fieldClassArr"
                      @change="zdflChange($event, '')"
                    >
                    </el-cascader>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="数据安全级别：" prop="securityLevel">
                    <el-select
                      v-model="fieldDialogForm.securityLevel"
                      clearable
                      value-key="securityLevel"
                      placeholder="请选择数据安全级别"
                      style="width: 220px"
                      ref="securityLevelForm"
                    >
                      <el-option
                        v-for="(item, index) in securityLevelOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                        :disabled="item.disabled"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="属于原始库：" prop="fieldSourceType">
                    <el-select
                      v-model="fieldDialogForm.fieldSourceType"
                      clearable
                      value-key="fieldSourceType"
                      placeholder="请选择"
                      style="width: 220px"
                    >
                      <el-option
                        v-for="(item, index) in fieldSourceTypeOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="12">
                  <el-form-item label="限定词：" prop="fieldDeterminer">
                    <el-select
                      v-model="fieldDialogForm.fieldDeterminer"
                      filterable
                      clearable
                      remote
                      value-key="fieldDeterminer"
                      placeholder="请输入限定词"
                      style="width: 220px"
                      ref="determinerIdForm"
                      :disabled="determinerDisabled"
                      :remote-method="determinerRemoteMethods"
                      :loading="determinerLoading"
                      @change="changeDeterminer($event)"
                    >
                      <el-option
                        v-for="(item, index) in fieldDeterminerOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                    <el-popover placement="right" width="320" trigger="hover">
                      <div v-show="determinerDisabled" class="popover-text">
                        数据集标准的“存储表状态”改为“弃用”后，限定词可编辑
                      </div>
                      <div v-show="!determinerDisabled" class="popover-text">
                        同一个数据集的不同数据项使用的“数据元”+“限定词”组合不允许重复
                      </div>
                      <el-icon><el-icon-question /></el-icon>
                    </el-popover>
                    <el-icon class="my-icon" style="margin-left: 5px"
                      ><el-icon-refresh-right
                    /></el-icon>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="数据项类型：" prop="sjlygcfl">
                    <el-select
                      v-model="fieldDialogForm.sjlygcfl"
                      clearable
                      value-key="sjlygcfl"
                      placeholder="请选择"
                      style="width: 220px"
                      @change="sjlygcflChange"
                    >
                      <el-option
                        v-for="(item, index) in sjlygcflOptions"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      >
                        <span>{{ `${item.label}(${item.value})` }}</span>
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="属性类型：" prop="proType">
                    <el-select
                      v-model="fieldDialogForm.proType"
                      clearable
                      value-key="proType"
                      placeholder="请选择"
                      style="width: 220px"
                    >
                      <el-option
                        v-for="item in proTypeOptions"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="数据项唯一编码：" prop="fieldId">
                    <el-input
                      type="text"
                      :disabled="true"
                      v-model.trim="fieldDialogForm.fieldId"
                      style="width: 220px"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
            <div class="dialog-title">
              其他信息
              <span
                class="dialog-arrow"
                :class="
                  showOtherParamer ? 'el-icon-arrow-up' : 'el-icon-arrow-down'
                "
                @click="
                  showOtherParamer
                    ? (showOtherParamer = false)
                    : (showOtherParamer = true)
                "
              ></span>
            </div>
            <transition name="fade" appear>
              <div class="form-content" v-show="showOtherParamer">
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="创建索引：" prop="tableIndex">
                      <el-select
                        v-model="fieldDialogForm.tableIndex"
                        clearable
                        value-key="tableIndex"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="(item, index) in tableIndexOptions"
                          :key="index"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="存在索引：" prop="isIndex">
                      <el-select
                        v-model="fieldDialogForm.isIndex"
                        clearable
                        value-key="isIndex"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="(item, index) in isIndexOptions"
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
                    <el-form-item label="索引类型：" prop="indexType">
                      <el-select
                        v-model="fieldDialogForm.indexType"
                        clearable
                        value-key="indexType"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in indexTypeOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="是否必填：" prop="needValue">
                      <el-select
                        v-model="fieldDialogForm.needValue"
                        clearable
                        value-key="needValue"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in needValueAddModelOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="是否布控：" prop="isContorl">
                      <el-select
                        v-model="fieldDialogForm.isContorl"
                        clearable
                        value-key="isContorl"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in isContorlOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="是否查询：" prop="isQuery">
                      <el-select
                        v-model="fieldDialogForm.isQuery"
                        clearable
                        value-key="isQuery"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in isQueryOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="备注：" prop="memo">
                      <el-input
                        v-model="fieldDialogForm.memo"
                        style="width: 220px"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item
                      label="表字段是否可用："
                      prop="columnNameState"
                    >
                      <el-select
                        v-model="fieldDialogForm.columnNameState"
                        clearable
                        value-key="columnNameState"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in columnNameStateOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="参加MD5值计算：" prop="md5IndexStatus">
                      <el-select
                        v-model="fieldDialogForm.md5IndexStatus"
                        clearable
                        value-key="md5IndexStatus"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in md5IndexStatusOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="协议类型：" prop="isPrivate">
                      <el-select
                        v-model="fieldDialogForm.isPrivate"
                        clearable
                        value-key="isPrivate"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in isPrivateOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row>
                  <el-col :span="12">
                    <el-form-item label="主键：" prop="pkRecnoStatus">
                      <el-select
                        v-model="fieldDialogForm.pkRecnoStatus"
                        clearable
                        value-key="pkRecnoStatus"
                        placeholder="请选择"
                        style="width: 220px"
                        @change="changePK"
                      >
                        <el-option
                          v-for="item in pkRecnoStatusOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="分区列标示：" prop="partitionRecno">
                      <el-select
                        v-model="fieldDialogForm.partitionRecno"
                        clearable
                        value-key="partitionRecno"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in partitionRecnoOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                          :disabled="item.disabled"
                        ></el-option>
                      </el-select>
                      <el-popover placement="right" trigger="hover">
                        <div>
                          建表字段为DT时，只能选择二级分区列；
                          <br />一级分区列必须是主键
                        </div>
                        <el-icon style="margin-left: 5px"
                          ><el-icon-question
                        /></el-icon>
                      </el-popover>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item label="聚集列：" prop="clustRecnoStatus">
                      <el-select
                        v-model="fieldDialogForm.clustRecnoStatus"
                        clearable
                        value-key="clustRecnoStatus"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in clustRecnoStatusOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="近线显示：" prop="oraShow">
                      <el-select
                        v-model="fieldDialogForm.oraShow"
                        clearable
                        value-key="oraShow"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in oraShowOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <!--                  <el-col :span="12">-->
                  <!--                    <el-form-item :label="odpsPattitionLable" prop="odpsPattition">-->
                  <!--                      <el-select-->
                  <!--                        v-model="fieldDialogForm.odpsPattition"-->
                  <!--                        clearable-->
                  <!--                        value-key="odpsPattition"-->
                  <!--                        placeholder="请选择"-->
                  <!--                        style="width: 220px"-->
                  <!--                        disabled-->
                  <!--                      >-->
                  <!--                        <el-option-->
                  <!--                          v-for="item in odpsPattitionOptions"-->
                  <!--                          :key="item.value"-->
                  <!--                          :label="item.label"-->
                  <!--                          :value="item.value"-->
                  <!--                        ></el-option>-->
                  <!--                      </el-select>-->
                  <!--                      <el-popover placement="right" trigger="hover">-->
                  <!--                        <div>只有建表字段为DT时，才会是分区列</div>-->
                  <!--                        <i slot="reference" style="margin-left: 5px" class="el-icon-question"></i>-->
                  <!--                      </el-popover>-->
                  <!--                    </el-form-item>-->
                  <!--                  </el-col>-->
                  <el-col :span="12">
                    <el-form-item label="对账标识：" prop="reconciliationType">
                      <el-select
                        v-model="fieldDialogForm.reconciliationType"
                        clearable
                        value-key="reconciliationType"
                        placeholder="请选择"
                        style="width: 220px"
                      >
                        <el-option
                          v-for="item in reconciliationTypeOptions"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </div>
            </transition>
          </el-form>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeFieldDialog">取 消</el-button>
          <el-button type="primary" @click="submitFieldForm('fieldDialogForm')"
            >保 存</el-button
          >
        </span>
      </el-dialog>
    </div>
    <el-dialog
      title="建表(默认全字段建表)"
      :visible.sync="createTableDialogVisible"
      :close-on-click-modal="false"
      :width="highFlag ? '60%' : '40%'"
      @close="closeCreateTable"
    >
      <div v-show="!highFlag">
        <div
          class="hand-box"
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
            padding: '20px 15px 0 15px',
          }"
        >
          <el-form
            :model="createTableDialogForm"
            :rules="createTableDialogRules"
            ref="createTableDialogForm"
            size="small"
            label-width="140px"
            class="dialog-form"
          >
            <div class="form-content">
              <el-form-item label="数据中心名：" prop="dataCentName">
                <el-select
                  v-model="createTableDialogForm.dataCentName"
                  value-key="dataCentName"
                  placeholder="请选择数据中心名"
                  style="width: 280px"
                  ref="dataCentName"
                  @change="loadDataResourceName()"
                >
                  <el-option
                    v-for="(item, index) in dataCentNameOptions"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="数据源类型：" prop="dataResourceType">
                <el-select
                  v-model="createTableDialogForm.dataResourceType"
                  value-key="dataResourceType"
                  placeholder="请选择数据源类型"
                  style="width: 280px"
                  @change="loadDataResourceName()"
                >
                  <el-option
                    v-for="(item, index) in dataResourceTypeOptions"
                    :key="index"
                    :label="item"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="数据源名称：" prop="dataResourceName">
                <el-select
                  v-model="createTableDialogForm.dataResourceName"
                  value-key="dataResourceName"
                  @change="
                    loadProjectName(createTableDialogForm.dataResourceName)
                  "
                  placeholder="请选择数据源名称"
                  style="width: 280px"
                >
                  <el-option
                    v-for="(item, index) in dataResourceNameOptions"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="项目名：" prop="projectName">
                <el-select
                  v-model="createTableDialogForm.projectName"
                  value-key="projectName"
                  placeholder="请选择项目名"
                  style="width: 280px"
                >
                  <el-option
                    v-for="(item, index) in projectNameOptions"
                    :key="index"
                    :label="item"
                    :value="item"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                label="表名："
                prop="tableName"
                v-if="createTableDialogForm.dataResourceType != 'DATAHUB'"
              >
                <el-input
                  v-model="createTableDialogForm.tableName"
                  style="width: 280px"
                  disabled
                ></el-input>
              </el-form-item>

              <div
                v-if="createTableDialogForm.dataResourceType === 'CLICKHOUSE'"
                :key="5"
              >
                <el-form-item label="表引擎：" prop="engine">
                  <el-select
                    v-model="createTableDialogForm.engine"
                    value-key="engine"
                    placeholder="请选择表引擎类型"
                    style="width: 280px"
                  >
                    <el-option
                      key="1"
                      label="MergeTree"
                      value="MergeTree"
                    ></el-option>
                  </el-select>
                </el-form-item>

                <div
                  v-if="
                    createTableDialogForm.dataResourceType === 'CLICKHOUSE' &&
                    createTableDialogForm.engine === 'MergeTree'
                  "
                  class="clickHouseColumn"
                >
                  <!--                     主键和排序键默认情况下是相同的 可以选择多个-->
                  <el-form-item label="排序字段：" prop="ckOrderByColumn">
                    <div
                      v-for="(
                        item, index
                      ) in createTableDialogForm.ckOrderByColumn"
                      :key="index"
                    >
                      <el-select
                        v-model="item.partitionType"
                        value-key="partitionType"
                        placeholder="排序字段类型"
                        style="width: 80px"
                      >
                        <el-option
                          key="1"
                          label="字段"
                          value="column"
                        ></el-option>
                        <el-option
                          key="2"
                          label="函数"
                          value="dateFunction"
                        ></el-option>
                      </el-select>
                      <el-select
                        v-model="item.partitionFunction"
                        value-key="partitionFunction"
                        placeholder="函数名称"
                        style="width: 100px; margin-left: 5px"
                        v-if="item.partitionType === 'dateFunction'"
                      >
                        <el-option
                          v-for="(item, index) in functionNameList"
                          :key="index"
                          :label="item.text"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                      <el-select
                        v-model="item.columnName"
                        value-key="orderBy"
                        placeholder="字段名"
                        filterable
                        style="width: 140px; margin-left: 5px"
                        @change="
                          addColumnChange(
                            createTableDialogForm.ckOrderByColumn,
                            item.columnName,
                            index
                          )
                        "
                      >
                        <el-option
                          v-for="(item, index) in columnNameOptions"
                          :key="index"
                          :label="item"
                          :value="item"
                        ></el-option>
                      </el-select>
                      <el-button
                        v-if="
                          index + 1 ===
                          createTableDialogForm.ckOrderByColumn.length
                        "
                        type="primary"
                        @click="
                          addColumn(createTableDialogForm.ckOrderByColumn)
                        "
                        >增 加</el-button
                      >
                      <el-button
                        v-if="index !== 0"
                        @click="
                          delColumn(
                            createTableDialogForm.ckOrderByColumn,
                            item,
                            index
                          )
                        "
                        >删 除</el-button
                      >
                    </div>
                  </el-form-item>

                  <el-form-item label="分区字段：" prop="ckPartitionColumn">
                    <div
                      v-for="(
                        item, index
                      ) in createTableDialogForm.ckPartitionColumn"
                      :key="index"
                    >
                      <el-select
                        v-model="item.partitionType"
                        value-key="partitionType"
                        placeholder="分区字段类型"
                        style="width: 80px"
                      >
                        <el-option
                          key="1"
                          label="字段"
                          value="column"
                        ></el-option>
                        <el-option
                          key="2"
                          label="函数"
                          value="dateFunction"
                        ></el-option>
                      </el-select>
                      <el-select
                        v-model="item.partitionFunction"
                        value-key="partitionFunction"
                        placeholder="函数名称"
                        style="width: 100px; margin-left: 5px"
                        v-if="item.partitionType === 'dateFunction'"
                      >
                        <el-option
                          v-for="(item, index) in functionNameList"
                          :key="index"
                          :label="item.text"
                          :value="item.value"
                        ></el-option>
                      </el-select>

                      <el-select
                        v-model="item.columnName"
                        value-key="orderBy"
                        placeholder="字段名"
                        filterable
                        style="width: 140px; margin-left: 5px"
                        @change="
                          addColumnChange(
                            createTableDialogForm.ckPartitionColumn
                          )
                        "
                      >
                        <el-option
                          v-for="(item, index) in columnNameOptions"
                          :key="index"
                          :label="item"
                          :value="item"
                        ></el-option>
                      </el-select>
                      <el-button
                        v-if="
                          index + 1 ===
                          createTableDialogForm.ckPartitionColumn.length
                        "
                        type="primary"
                        @click="
                          addColumn(createTableDialogForm.ckPartitionColumn)
                        "
                        >增 加</el-button
                      >
                      <el-button
                        v-if="
                          createTableDialogForm.ckPartitionColumn.length !== 0
                        "
                        @click="
                          delColumn(
                            createTableDialogForm.ckPartitionColumn,
                            item,
                            index
                          )
                        "
                        >删 除</el-button
                      >
                    </div>
                    <el-button
                      v-if="
                        createTableDialogForm.ckPartitionColumn.length === 0
                      "
                      type="primary"
                      @click="
                        addColumn(createTableDialogForm.ckPartitionColumn)
                      "
                      >增 加</el-button
                    >
                  </el-form-item>

                  <el-form-item prop="ckLifeCycle">
                    <template slot="label">生命周期 :</template>
                    <el-input
                      onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                      v-model.number="createTableDialogForm.ckLifeCycle"
                      style="width: 280px"
                      placeholder="无论分区与否都可设置生命周期值"
                    ></el-input>
                  </el-form-item>
                </div>
              </div>
              <div
                v-if="createTableDialogForm.dataResourceType == 'HBASE'"
                :key="1"
              >
                <el-form-item prop="regionType">
                  <template slot="label">
                    HBASE分区类型:
                    <el-icon><el-icon-question /></el-icon>
                  </template>

                  <el-select
                    v-model="createTableDialogForm.regionType"
                    value-key="regionType"
                    placeholder="请选择HBASE分区类型"
                    style="width: 280px"
                    @change="regionTypeChange"
                  >
                    <el-option
                      v-for="(item, index) in regionTypeOptions"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item prop="regionCount">
                  <template
                    slot="label"
                    v-if="createTableDialogForm.regionType == -1"
                  >
                    无效分区:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <template
                    slot="label"
                    v-else-if="createTableDialogForm.regionType == 0"
                  >
                    每天一个分区:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <template
                    slot="label"
                    v-else-if="createTableDialogForm.regionType == 2"
                  >
                    HBASE分区个数:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <template
                    slot="label"
                    v-else-if="createTableDialogForm.regionType == 1"
                  >
                    HBASE总分区个数:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <template slot="label" v-else>
                    HBASE分区天数:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <el-input
                    v-model.number="createTableDialogForm.regionCount"
                    style="width: 280px"
                    :disabled="regionCountDisabled"
                  ></el-input>
                </el-form-item>
                <el-form-item prop="esSplitType">
                  <template slot="label">
                    ES索引类型:
                    <el-icon><el-icon-question /></el-icon>
                  </template>

                  <el-select
                    v-model="createTableDialogForm.esSplitType"
                    value-key="esSplitType"
                    placeholder="请选择ES索引类型"
                    style="width: 280px"
                    @change="esSplitTypeChange"
                  >
                    <el-option
                      v-for="(item, index) in esSplitTypeOptions"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item prop="esSplitCount">
                  <template slot="label">
                    ES单索引天数:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <el-input
                    v-model.number="createTableDialogForm.esSplitCount"
                    style="width: 280px"
                    :disabled="esSplitCountDisabled"
                  ></el-input>
                </el-form-item>
                <el-form-item prop="esShards">
                  <template slot="label">
                    ES单索引分片数:
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <el-input
                    v-model.number="createTableDialogForm.esShards"
                    style="width: 280px"
                  ></el-input>
                </el-form-item>

                <el-form-item prop="geoRedundant">
                  <template slot="label">
                    Geohash是否冗余:
                    <el-icon><el-icon-question /></el-icon>
                  </template>

                  <el-select
                    v-model="createTableDialogForm.geoRedundant"
                    value-key="geoRedundant"
                    placeholder="请选择Geohash是否冗余"
                    style="width: 280px"
                    disabled
                  >
                    <el-option
                      v-for="(item, index) in geoRedundantOptions"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item prop="lifecycle">
                  <template slot="label">
                    生命周期(天) :
                    <el-icon><el-icon-question /></el-icon>
                  </template>
                  <el-input
                    v-model.number="createTableDialogForm.lifecycle"
                    style="width: 280px"
                    :disabled="lifecycleDisabled"
                  ></el-input>
                </el-form-item>
                <el-form-item prop="prestoMemo">
                  <template slot="label">备注 :</template>
                  <el-input
                    v-model="createTableDialogForm.prestoMemo"
                    style="width: 280px"
                  ></el-input>
                </el-form-item>
              </div>
              <div
                v-else-if="createTableDialogForm.dataResourceType == 'ODPS'"
                :key="2"
              >
                <el-form-item prop="odpsPartition">
                  <template slot="label">
                    分区字段:
                    <el-popover
                      placement="top-start"
                      width="200"
                      trigger="hover"
                      content="ODPS默认分区字段为DT。"
                    >
                      <el-icon><el-icon-question /></el-icon>
                    </el-popover>
                  </template>
                  <el-input
                    v-model="createTableDialogForm.odpsPartition"
                    style="width: 280px"
                    disabled
                  ></el-input>
                </el-form-item>
                <el-form-item label="生命周期" prop="lifeDays">
                  <el-radio-group v-model="createTableDialogForm.life">
                    <el-radio label="永久"></el-radio>
                    <el-radio label="非永久"></el-radio>
                  </el-radio-group>
                  <el-input
                    onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                    v-model="createTableDialogForm.lifeDays"
                    @change="$forceUpdate()"
                    style="width: 66px; margin-left: 10px"
                    :disabled="
                      createTableDialogForm.life == '永久' ? true : false
                    "
                  ></el-input
                  >天
                </el-form-item>
              </div>
              <div
                v-else-if="createTableDialogForm.dataResourceType == 'ADS'"
                :key="3"
              >
                <el-form-item prop="partitionFirst">
                  <template slot="label">
                    一级分区字段：
                    <el-popover
                      placement="top-start"
                      width="200"
                      trigger="hover"
                      content="若无一级分区字段，需去字段编辑页面设置分区列标示，且一级分区数必填。"
                    >
                      <el-icon><el-icon-question /></el-icon>
                    </el-popover>
                  </template>

                  <el-select
                    v-model="createTableDialogForm.partitionFirst"
                    value-key="partitionFirst"
                    placeholder="请选择一级分区字段"
                    style="width: 280px"
                    @change="loadPartitionSecond"
                  >
                    <el-option
                      v-for="(item, index) in partitionFirstOptions"
                      :key="index"
                      :label="item"
                      :value="item"
                    ></el-option>
                  </el-select>
                  <el-input
                    onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                    v-model="createTableDialogForm.partitionFirstNum"
                    style="width: 75px"
                    placeholder="分区数"
                    :disabled="partitionFirstNumDisabled"
                  ></el-input>
                </el-form-item>
                <el-form-item prop="partitionSecond">
                  <template slot="label">
                    二级分区字段：
                    <el-popover
                      placement="top-start"
                      width="200"
                      trigger="hover"
                      content="ads二级分区字段只能选择DT字段且为主键，若选择二级分区，二级分区数必填。"
                    >
                      <el-icon><el-icon-question /></el-icon>
                    </el-popover>
                  </template>

                  <el-select
                    v-model="createTableDialogForm.partitionSecond"
                    value-key="partitionSecond"
                    placeholder="请选择二级分区字段"
                    style="width: 280px"
                    :disabled="partitionSecondDisabled"
                  >
                    <el-option
                      v-for="(item, index) in partitionSecondOptions"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                  <el-input
                    onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                    v-model="createTableDialogForm.partitionSecondNum"
                    style="width: 75px"
                    placeholder="分区数"
                    :disabled="
                      createTableDialogForm.partitionSecond ? false : true
                    "
                  ></el-input>
                </el-form-item>
              </div>
              <div
                v-else-if="createTableDialogForm.dataResourceType == 'DATAHUB'"
                :key="4"
              >
                <el-form-item prop="topicName">
                  <template slot="label">topicName :</template>
                  <el-input
                    v-model.number="createTableDialogForm.topicName"
                    style="width: 280px"
                    disabled
                  ></el-input>
                </el-form-item>
                <el-form-item prop="shardCount">
                  <template slot="label">通道数 :</template>
                  <el-input
                    onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                    v-model.number="createTableDialogForm.shardCount"
                    style="width: 280px"
                  ></el-input>
                </el-form-item>
                <el-form-item prop="dataHublifeCycle">
                  <template slot="label">生命周期 :</template>
                  <el-input
                    onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"
                    v-model.number="createTableDialogForm.dataHublifeCycle"
                    style="width: 280px"
                  ></el-input>
                </el-form-item>
                <el-form-item prop="comment">
                  <template slot="label">备注 :</template>
                  <el-input
                    v-model.number="createTableDialogForm.comment"
                    style="width: 280px"
                    disabled
                  ></el-input>
                </el-form-item>
              </div>
              <el-form-item label="建表描述：" prop="createTableMemo">
                <el-input
                  type="textarea"
                  v-model="createTableDialogForm.createTableMemo"
                  style="width: 280px"
                ></el-input>
              </el-form-item>
            </div>
          </el-form>
        </div>
      </div>
      <div v-show="highFlag">
        <div
          class="hand-box"
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
            padding: '20px 15px 0 15px',
          }"
        >
          <div class="btn-group mb-m" style="display: inline-block">
            <simple-button
              buttonValue="字段类型匹配"
              buttonType="defaultBut"
              style="width: 100px"
              @handleClick="columnCorrespondClick"
            />
            <simple-button
              buttonValue="生成SQL"
              buttonType="defaultBut"
              @handleClick="showCreateTableSql"
            />
          </div>

          <baseTable
            :frontPagination="true"
            :headerStyle="{ height: '20px', padding: '6px 0' }"
            style="width: 100%"
            :columns="createdTableColumnsEmpty"
            :data="createdTableData"
            :pager="createdTablePager"
            @cellClick="selectAttribute"
          >
            <el-table-column
              prop="fieldChineseName"
              show-overflow-tooltip
              slot="special_oper"
              align="left"
              label="字段中文名"
              min-width="140px"
            ></el-table-column>
            <el-table-column
              prop="columnName"
              show-overflow-tooltip
              slot="special_oper"
              align="left"
              label="建表字段"
              min-width="120px"
            >
              <template slot-scope="scope">
                <el-input
                  type="text"
                  v-model="scope.row.columnName"
                  size="mini"
                ></el-input>
              </template>
            </el-table-column>
            <el-table-column
              prop="fieldtypes"
              show-overflow-tooltip
              slot="special_oper"
              align="left"
              label="源字段类型"
              min-width="140px"
            ></el-table-column>
            <el-table-column
              prop="fieldType"
              :formatter="standardFieldType"
              show-overflow-tooltip
              slot="special_oper"
              align="left"
              label="标准字段类型"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              slot="special_oper"
              align="center"
              label="建表字段类型"
            >
              <template slot-scope="scope">
                <el-popover
                  placement="bottom"
                  width="280"
                  trigger="click"
                  :ref="'columnType' + scope.$index"
                  @show="
                    openColumnTypePopover(
                      scope.row.createColumnType,
                      'columnType' + scope.$index
                    )
                  "
                >
                  <div
                    class="popover-wrap"
                    style="text-align: right; margin: 0"
                  >
                    <el-select
                      size="mini"
                      style="width: 180px; float: left"
                      v-model="columnType"
                      placeholder="请选择建表字段类型"
                    >
                      <el-option
                        v-for="(item, index) in columnDataList"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                    <el-button
                      type="primary"
                      :icon="ElIconCheck"
                      size="mini"
                      @click="
                        updateColumnType(scope.row, 'columnType' + scope.$index)
                      "
                    ></el-button>
                    <el-button
                      size="mini"
                      :icon="ElIconClose"
                      @click="closePopover('columnType' + scope.$index)"
                    ></el-button>
                  </div>
                  <div slot="reference" class="row-handle-btn">
                    {{
                      scope.row.createColumnType == ''
                        ? 'Empty'
                        : scope.row.createColumnType
                    }}
                  </div>
                </el-popover>
              </template>
            </el-table-column>
            <el-table-column
              slot="special_oper"
              align="center"
              label="建表字段长度"
            >
              <template slot-scope="scope">
                <el-popover
                  placement="bottom"
                  width="250"
                  trigger="click"
                  :ref="'createColumnLen' + scope.$index"
                  @hide="errorTips = ''"
                  @show="
                    openCreateColumnLenPopover(
                      scope.row.createColumnLen,
                      'createColumnLen' + scope.$index
                    )
                  "
                >
                  <div
                    class="popover-wrap"
                    style="text-align: right; margin: 0"
                  >
                    <el-input
                      placeholder
                      size="mini"
                      style="width: 150px; float: left"
                      v-model="createColumnLen"
                    ></el-input>
                    <el-button
                      type="primary"
                      :icon="ElIconCheck"
                      size="mini"
                      @click="
                        updateCreateColumnLen(
                          scope.row,
                          'createColumnLen' + scope.$index
                        )
                      "
                    ></el-button>
                    <el-button
                      size="mini"
                      :icon="ElIconClose"
                      @click="closePopover('createColumnLen' + scope.$index)"
                    ></el-button>
                    <div
                      style="font-size: 12px; color: #f56c6c; text-align: left"
                    >
                      {{ errorTips }}
                    </div>
                  </div>
                  <div slot="reference" class="row-handle-btn">
                    {{ scope.row.createColumnLen }}
                  </div>
                </el-popover>
              </template>
            </el-table-column>
            <el-table-column
              slot="special_oper"
              prop="isRowkey"
              align="center"
              label="rowKey"
              v-if="createTableDialogForm.dataResourceType == 'HBASE'"
            >
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.isRowkey"
                  :true-label="trueLabel"
                  :false-label="falseLabel"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column
              slot="special_oper"
              prop="indexs"
              align="center"
              label="建立索引"
              v-if="createTableDialogForm.dataResourceType == 'HBASE'"
            >
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.indexs"
                  :true-label="trueLabel"
                  :false-label="falseLabel"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column
              slot="special_oper"
              prop="isSource"
              align="center"
              label="存source"
              v-if="createTableDialogForm.dataResourceType == 'HBASE'"
            >
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.isSource"
                  :true-label="trueLabel"
                  :false-label="falseLabel"
                ></el-checkbox>
              </template>
            </el-table-column>
            <el-table-column
              slot="special_oper"
              prop="isStore"
              align="center"
              label="存store"
              v-if="createTableDialogForm.dataResourceType == 'HBASE'"
            >
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.isStore"
                  :true-label="trueLabel"
                  :false-label="falseLabel"
                ></el-checkbox>
              </template>
            </el-table-column>

            <el-table-column
              slot="special_oper"
              prop="isDocval"
              align="center"
              label="存docvalue"
              v-if="createTableDialogForm.dataResourceType == 'HBASE'"
            >
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.isDocval"
                  :true-label="trueLabel"
                  :false-label="falseLabel"
                ></el-checkbox>
              </template>
            </el-table-column>

            <el-table-column
              slot="special_oper"
              prop="isFilter"
              align="center"
              label="过滤列"
              v-if="createTableDialogForm.dataResourceType == 'HBASE'"
            >
              <template slot-scope="scope">
                <el-checkbox
                  v-model="scope.row.isFilter"
                  :true-label="trueLabel"
                  :false-label="falseLabel"
                ></el-checkbox>
              </template>
            </el-table-column>
          </baseTable>
          <div>
            <div class="mb-m">SQL生成结果展示页面：</div>
            <el-input
              type="textarea"
              v-model="createSqlTextarea"
              disabled
            ></el-input>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer" v-if="!highFlag">
        <el-button @click="closeCreateTable">取 消</el-button>
        <el-button type="primary" @click="saveTable('createTableDialogForm')"
          >建 表</el-button
        >
        <el-button
          type="primary"
          @click="createTableNextStep('createTableDialogForm')"
          >高 级</el-button
        >
      </span>
      <span slot="footer" class="dialog-footer" v-else>
        <el-button @click="closeCreateTable">取 消</el-button>
        <el-button type="primary" @click="createTablePreviousStep()"
          >保 存</el-button
        >
      </span>
    </el-dialog>

    <!-- 添加公共数据项 -->
    <el-dialog
      title="公共数据项选择"
      :visible.sync="addVisible"
      width="800px"
      @closed="closeAddPublicData"
      :close-on-click-modal="false"
    >
      <div style="padding: 20px">
        <span>公共数据项分组：</span>
        <el-select
          v-model="groupName"
          value-key="value"
          @change="groupChange"
          size="small"
          style="width: 300px; margin-bottom: 15px"
        >
          <el-option
            v-for="item in groupList"
            :key="item.label"
            :label="item.label"
            :value="item"
          ></el-option>
        </el-select>
        <div class="header-title">数据项信息预览</div>
        <el-table
          class="my-table"
          ref="addMultipleTable"
          border
          :data="publicDataFieldList"
          height="calc(100vh - 380px)"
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
            prop="fieldChineseName"
            show-overflow-tooltip
            label="数据项中文名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldId"
            show-overflow-tooltip
            label="数据项唯一编码"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldName"
            show-overflow-tooltip
            label="数据项英文名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="gadsjFieldId"
            show-overflow-tooltip
            label="数据元"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="determinerName"
            show-overflow-tooltip
            label="限定词"
            min-width="120px"
          ></el-table-column>
        </el-table>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addVisible = false">取 消</el-button>
        <el-button type="primary" @click="addPublicData">确 定</el-button>
      </span>
    </el-dialog>

    <!--       <div class="my-dialog">-->
    <!--       <el-dialog-->
    <!--        title="登记表"-->
    <!--        :visible.sync="registerTableDialogVisible"-->
    <!--        :close-on-click-modal="false"-->
    <!--        width="40%"-->
    <!--      >-->
    <!--      <div style="text-align:center;padding-top:20px">-->
    <!--      已建表名：-->
    <!--        <el-select-->
    <!--              v-model="registerTableValue"-->
    <!--              placeholder="请选择"-->
    <!--              style="width: 220px"-->
    <!--              size="small"-->
    <!--            >-->
    <!--              <el-option-->
    <!--                v-for="(item, index) in registerTableOptions"-->
    <!--                :key="index"-->
    <!--                :label="item.tableProject + '.' + item.tableName"-->
    <!--                :value="item.tableBase+'|'+item.tableProject+'.'+item.tableName"-->
    <!--              >-->
    <!--              </el-option>-->
    <!--          </el-select>-->
    <!--        </div>-->
    <!--          <span slot="footer" class="dialog-footer">-->
    <!--              <el-button @click="cancelTableRegister">取 消</el-button>-->
    <!--              <el-button type="primary" @click="getTableRegister"-->
    <!--                >表登记</el-button>-->

    <!--        </span>-->
    <!--      </el-dialog>-->
    <!--    </div>-->

    <div class="my-dialog">
      <el-dialog
        title="选择来源关系"
        :visible.sync="jumpRelationVisable"
        :close-on-click-modal="false"
        width="40%"
      >
        <div style="text-align: center; padding-top: 20px">
          来源数据名：
          <el-select
            v-model="relationSelectValue"
            placeholder="请选择来源数据名"
            style="width: 220px"
            size="small"
          >
            <el-option
              v-for="(item, index) in relationSelectOptions"
              :key="index"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="cancelRelationJump">取 消</el-button>
          <el-button type="primary" @click="addRelationJump">确 定</el-button>
        </span>
      </el-dialog>
    </div>
    <div class="my-dialog">
      <el-dialog
        title="选择来源关系"
        :visible.sync="jumpRelationEtlVisable"
        :close-on-click-modal="false"
        width="40%"
      >
        <div style="text-align: center; padding-top: 20px">
          来源数据名：
          <el-select
            v-model="relationSelectEtlValue"
            placeholder="请选择来源数据名"
            style="width: 220px"
            size="small"
          >
            <el-option
              v-for="(item, index) in relationSelectEtlOptions"
              :key="index"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="cancelRelationJumpEtl">取 消</el-button>
          <el-button type="primary" @click="addRelationJumpEtl"
            >确 定</el-button
          >
        </span>
      </el-dialog>
    </div>
    <div class="my-dialog">
      <el-dialog
        title="数据接入"
        :visible.sync="jumpEtlDialogVisable"
        :close-on-click-modal="false"
        width="500px"
        @close="closeSkipNewTask"
      >
        <div style="padding: 20px 20px 20px 40px">
          <el-row>
            <el-radio-group v-model="isEtlTask">
              <el-col :span="24" style="margin-bottom: 15px">
                <el-radio :label="true">新建数据接入任务</el-radio>
                <el-select
                  v-model="relationSelectEtlValue"
                  placeholder="请选择来源数据名"
                  style="width: 220px; margin-left: 30px"
                  size="small"
                >
                  <el-option
                    v-for="(item, index) in relationSelectEtlOptions"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-col>
              <el-col :span="24">
                <el-radio :label="false">已建数据接入任务</el-radio>
              </el-col>
            </el-radio-group>
          </el-row>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeSkipNewTask">取 消</el-button>
          <el-button type="primary" @click="skipNewTaskPage">确 定</el-button>
        </span>
      </el-dialog>
    </div>

    <div class="my-dialog">
      <el-dialog
        title="批量设置"
        :visible.sync="allDialogVisible"
        :close-on-click-modal="false"
        @close="closeAllDialog"
        width="64%"
      >
        <div
          class="hand-box"
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
            padding: '20px 15px 0 15px',
          }"
        >
          <el-form
            :model="allDialogForm"
            :rules="allDialogFormRules"
            ref="allDialogForm"
            size="small"
            label-width="140px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="表字段是否可用：" prop="columnNameState">
                  <el-select
                    v-model="allDialogForm.columnNameState"
                    clearable
                    value-key="columnNameState"
                    placeholder="请选择"
                    style="width: 220px"
                  >
                    <el-option
                      v-for="item in columnNameStateOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="字段分类：" prop="fieldClassId">
                  <el-cascader
                    :ref="'allFieldClassIdForm'"
                    :key="allDialogForm.fieldClassId"
                    :props="{ expandTrigger: 'hover' }"
                    clearable
                    size="small"
                    style="width: 220px"
                    :options="fieldClassChOptions"
                    v-model="allDialogForm.fieldClassArr"
                    @change="zdflChange($event, 'batch')"
                  >
                  </el-cascader>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="数据安全级别：" prop="securityLevel">
                  <el-select
                    v-model="allDialogForm.securityLevel"
                    clearable
                    value-key="securityLevel"
                    placeholder="请选择数据安全级别"
                    style="width: 220px"
                    ref="allsecurityLevelForm"
                  >
                    <el-option
                      v-for="(item, index) in securityLevelOptions"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                      :disabled="item.disabled"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否查询：" prop="query">
                  <el-select
                    v-model="allDialogForm.query"
                    clearable
                    value-key="query"
                    placeholder="请选择"
                    style="width: 220px"
                  >
                    <el-option
                      v-for="item in isQueryOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="是否订阅：" prop="subscribe">
                  <el-select
                    v-model="allDialogForm.subscribe"
                    clearable
                    value-key="subscribe"
                    placeholder="请选择是否订阅"
                    style="width: 220px"
                  >
                    <el-option
                      v-for="(item, index) in subscribeOptions"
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
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeAllDialog">取 消</el-button>
          <el-button type="primary" @click="submitAllDialog('allDialogForm')"
            >保 存</el-button
          >
        </span>
      </el-dialog>
    </div>

    <div class="my-dialog-import">
      <el-dialog
        title="提示"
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
              v-model="uploadFileName"
              size="small"
              :readonly="true"
              style="width: 320px; padding: 0px 0px 20px 20px"
            ></el-input>
          </el-col>
          <el-col :span="12">
            <el-upload
              ref="fieldUpload"
              :action="uploadUrl"
              :multiple="false"
              :limit="1"
              accept=".xls,.xlsx"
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
                size="small"
                @click="downloadTemplate()"
                >下载模板</el-button
              >
            </el-upload>
          </el-col>
        </el-row>
        <div slot="footer" class="dialog-footer">
          <el-button
            class="footer-btn-submit"
            type="primary"
            @click="uploadFile"
            >确 定
          </el-button>
          <el-button class="footer-btn" @click="cancelImportDialog"
            >取 消</el-button
          >
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  RefreshRight as ElIconRefreshRight,
  Search as ElIconSearch,
  Check as ElIconCheck,
  Close as ElIconClose,
} from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import SearchInput from '@/components/SearchInp'
import baseTable from '@/components/baseTable/index'
import {
  getDataResourceInfo,
  getDataCenter,
  getCommonColumn,
  getCreateAddColumnModel,
  getDataBaseType,
  getAddColumnByInput,
  resourceManageObjectField,
  getSchemaApproved,
  getAllStandardTableCreatedList,
  getTableRegisterUrl,
  getColumnType,
  columnCorrespondClick,
  showCreateTableSql,
  createHuaWeiTable,
  getIsExitsFiledMessage,
  getJumpOrthePage,
  getOrtherPageUrl,
  requestDataHandle,
  getDataPlatFormTypeVue,
  buildTable,
  getAllFieldClassList,
  checkTaskInfoBySourceId,
  skipNewTask,
  getDeterminerNameList,
  getFieldSecurityLevel,
  objectFieldEdit,
  searchObjectBySourceId,
  downloadTemplate,
  uploadFile,
} from '@/api/dataStandardManager/resourceManage'
import {
  searchDeterminerNameList,
  searchGroupName,
  searchPublicDataByGroupName,
} from '@/api/dataStandardManager/dataSetManagement'
import { getSelectObjectByName } from '@/api/dataElementManage'
import BaseUrl from '@/utils/baseUrl'
import uuidv1 from 'uuid/v1'
export default {
  data() {
    var checkCkLifeCycle = (rule, value, callback) => {
      if (value === '' || value == null) {
        return callback()
      }
      if (!Number.isInteger(value)) {
        return callback(new Error('生命周期必须是数字'))
      }
      if (value < 0 || value > 32767) {
        return callback(new Error('【生命周期】的取值范围为[0,32767]'))
      }
      let listLength = this.objectFieldData.filter(function (e) {
        return e.columnName.toUpperCase() === 'CAPTURE_TIME'
      }).length
      if (listLength === 0) {
        return callback(
          new Error('当设置生命周期值时，建表字段中必须存在【capture_time】')
        )
      }
      callback()
    }
    var checkLifecycle = (rule, value, callback) => {
      if (value != 0) {
        if (value == '' || value == null) {
          return callback(new Error('生命周期不能为空'))
        }
      }
      if (!Number.isInteger(value)) {
        callback(new Error('生命周期必须是数字'))
      } else {
        if (value < 0 || value > 32767) {
          callback(new Error('【生命周期】的取值范围为[0,32767]'))
        } else {
          callback()
        }
      }
    }
    var checkEsShards = (rule, value, callback) => {
      if (value != 0) {
        if (value == '' || value == null) {
          return callback(new Error('ES单索引分片数不能为空'))
        }
      }
      if (!Number.isInteger(value)) {
        callback(new Error('ES单索引分片数必须是数字'))
      } else {
        if (value < 0 || value > 32767) {
          callback(new Error('【ES单索引分片数】的取值范围为[0,32767]'))
        } else {
          callback()
        }
      }
    }
    var checkEsSplitCount = (rule, value, callback) => {
      if (value != 0) {
        if (value == '' || value == null) {
          return callback(new Error('ES单索引天数不能为空'))
        }
      }
      if (!Number.isInteger(value)) {
        callback(new Error('ES单索引天数必须是数字'))
      } else {
        if (value < -1 || value > 32767) {
          callback(new Error('【ES单索引天数】的取值范围为[-1,32767]'))
        } else {
          callback()
        }
      }
    }
    var checkRegionCount = (rule, value, callback) => {
      if (value != 0) {
        if (value == '' || value == null) {
          return callback(new Error('HBASE分区天数不能为空'))
        }
      }
      if (!Number.isInteger(value)) {
        callback(new Error('HBASE分区天数必须是数字'))
      } else {
        if (value < -1 || value > 32767) {
          callback(new Error('【HBASE分区天数】的取值范围为[-1,32767]'))
        } else {
          callback()
        }
      }
    }
    var checkFieldId = (rule, value, callback) => {
      if (value == '' || value == null) {
        callback(new Error('数据元不能为空'))
      } else {
        if (this.checkIsChinese(value)) {
          callback(new Error('元素编码不能存在中文'))
        } else {
          callback()
        }
      }
    }
    var checkFieldName = (rule, value, callback) => {
      if (value == '' || value == null) {
        callback(new Error('标准列名不能为空'))
      } else {
        if (this.checkIsChinese(value)) {
          callback(new Error('标准列名不能存在中文'))
        } else {
          callback()
        }
      }
    }
    var checkLifeDays = (rule, value, callback) => {
      if (this.createTableDialogForm.life == '非永久') {
        if (value == '' || value == null) {
          return callback(new Error('生命周期天数不能为空'))
        } else {
          // this.createTableDialogForm.lifeDays = "";
          callback()
        }
      } else {
        callback()
      }
    }
    var checkPartitionFirst = (rule, value, callback) => {
      if (value == '' || value == null) {
        return callback(new Error('一级分区字段不能为空'))
      } else {
        if (!this.createTableDialogForm.partitionFirstNum) {
          return callback(new Error('选择分区字段后，分区数不能为空'))
        } else {
          callback()
        }
      }
    }
    var checkCkOrderByColumn = (rule, value, callback) => {
      if (value.length < 1) {
        callback(new Error('选择分区字段后，分区数不能为空'))
      } else {
        // 验证数据是否已经选择
        value.forEach((element) => {
          if (element.columnName === '') {
            callback(new Error('排序字段的字段名不能为空'))
          }
          if (
            element.partitionType === 'dateFunction' &&
            element.partitionFunction === ''
          ) {
            callback(new Error('当选择函数时，函数名不能为空'))
          }
        })
        callback()
      }
    }
    var checkCkPartitionColumn = (rule, value, callback) => {
      if (value.length < 1) {
        callback()
      } else {
        // 验证数据是否已经选择
        value.forEach((element) => {
          if (element.columnName === '') {
            callback(new Error('分区字段的字段名不能为空'))
          }
          if (
            element.partitionType === 'dateFunction' &&
            element.partitionFunction === ''
          ) {
            callback(new Error('当选择函数时，函数名不能为空'))
          }
        })
        callback()
      }
    }
    return {
      //数据安全级别下拉框
      securityLevelOptions: [],
      //限定词下拉列表
      fieldDeterminerOptions: [],
      subscribeOptions: [
        {
          label: '是',
          value: 1,
        },
        {
          label: '否',
          value: 0,
        },
      ],
      allDialogForm: {
        securityLevel: '', //数据安全分级
        columnNameState: '', // 表字段是否可用
        fieldClassId: '', //字段分类
        fieldClassArr: '', //字段分类（回显用）
        sensitivityLevel: '', //敏感度
        query: '', // 是否查询
        subscribe: '', // 是否订阅
      },
      allDialogFormRules: {
        columnNameState: [
          {
            required: true,
            message: '请选择表字段是否可用',
            trigger: 'change',
          },
        ],
        query: [
          { required: true, message: '请选择是否查询', trigger: 'change' },
        ],
        subscribe: [
          { required: true, message: '请选择是否订阅', trigger: 'change' },
        ],
      },
      //新增公共数据项弹窗可视化
      addVisible: false,
      groupName: {},
      groupList: [],
      //公共数据项列表
      publicDataFieldList: [],
      isEtlTask: true,
      jumpEtlDialogVisable: false,
      buttonDisabled: false,
      // 来源关系
      resourceShipData: [],
      // jumpOrthePageTwo: true,
      allDialogVisible: false,
      isGoToVisible: false,
      trueLabel: 1,
      falseLabel: 0,
      errorTips: '',
      highFlag: false,
      registerTableValue: '',
      registerTableDialogVisible: false,
      registerTableOptions: [],
      createdTableColumnsEmpty: [],
      createdTableColumns: [
        {
          show: true,
          prop: 'fieldChineseName',
          label: '字段中文名',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'columnName',
          label: '建表字段',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldtypes',
          label: '源字段类型',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldType',
          label: '标准字段类型',
          formatter: function (row) {
            let value = ''
            if (row.fieldType == '0') {
              value = 'integer(' + row.fieldLen + ')'
            } else if (row.fieldType == '1') {
              value = 'float(' + row.fieldLen + ')'
            } else if (row.fieldType == '2') {
              value = 'string(' + row.fieldLen + ')'
            } else if (row.fieldType == '3') {
              value = 'date(' + row.fieldLen + ')'
            } else if (row.fieldType == '4') {
              value = 'datetime(' + row.fieldLen + ')'
            } else if (row.fieldType == '6') {
              value = 'long(' + row.fieldLen + ')'
            } else if (row.fieldType == '7') {
              value = 'double(' + row.fieldLen + ')'
            }
            return value
          },
          minWidth: '140',
        },
      ],
      createdTablePager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      createdTableData: [],
      columnType: '',
      createColumnLen: '',
      columnDataList: [],
      createTableObj: [],
      createSqlTextarea: '',
      createTableDialogVisible: false,
      createTableDialogRules: {
        dataCentName: [
          { required: true, message: '请选择数据中心', trigger: 'change' },
        ],
        dataResourceType: [
          { required: true, message: '请选择数据源类型', trigger: 'change' },
        ],
        dataResourceName: [
          { required: true, message: '请选择数据源名称', trigger: 'change' },
        ],
        projectName: [
          { required: true, message: '请选择项目名称', trigger: 'change' },
        ],
        tableName: [
          { required: true, message: '表名不能为空', trigger: 'blur' },
        ],
        odpsPartition: [
          { required: true, message: '分区字段不能为空', trigger: 'blur' },
        ],
        regionType: [
          { required: true, message: '请选择HBASE分区类型', trigger: 'change' },
        ],
        regionCount: [{ validator: checkRegionCount, trigger: 'blur' }],
        esSplitType: [
          { required: true, message: '请选择ES索引类型', trigger: 'change' },
        ],
        esSplitCount: [{ validator: checkEsSplitCount, trigger: 'blur' }],
        esShards: [{ validator: checkEsShards, trigger: 'blur' }],
        geoRedundant: [
          {
            required: true,
            message: '请选择Geohash是否冗余',
            trigger: 'change',
          },
        ],
        lifecycle: [{ validator: checkLifecycle, trigger: 'blur' }],
        createTableMemo: [
          {
            min: 0,
            max: 3000,
            message: '建表描述的长度不能超过3000',
            trigger: 'blur',
          },
        ],
        life: [
          { required: true, message: '请选择生命周期', trigger: 'change' },
        ],
        lifeDays: [{ validator: checkLifeDays, trigger: 'blur' }],
        partitionFirst: [{ validator: checkPartitionFirst, trigger: 'change' }],
        dataHublifeCycle: [
          { required: true, message: '请填写生命周期数', trigger: 'blur' },
        ],
        shardCount: [
          { required: true, message: '请填写通道数', trigger: 'blur' },
        ],
        topicName: [
          { required: true, message: '请填写topicName', trigger: 'blur' },
        ],
        comment: [{ required: true, message: '请填写备注', trigger: 'blur' }],
        engine: [
          { required: true, message: '请选择表引擎信息', trigger: 'change' },
        ],
        ckOrderByColumn: [
          { validator: checkCkOrderByColumn, trigger: 'change' },
        ],
        ckPartitionColumn: [
          { validator: checkCkPartitionColumn, trigger: 'change' },
        ],
        ckLifeCycle: [{ validator: checkCkLifeCycle, trigger: 'blur' }],
      },
      createTableDialogForm: {
        dataCentName: '', // 数据中心
        dataResourceType: '', // 数据源类型
        dataResourceName: '', // 数据源名称
        projectName: '', // 项目名
        tableName: '', // 表名
        createTableMemo: '', // 建表描述
        regionType: 3, // HBASE分区类型
        regionCount: '', // HBASE分区天数
        esSplitType: 3, // ES索引类型
        esSplitCount: '', // ES单索引天数
        esShards: '', // ES单索引分片数
        geoRedundant: false, // Geohash是否冗余
        lifecycle: '', // 生命周期
        prestoMemo: '', // 备注
        odpsPartition: 'DT', // odps分区字段
        life: '永久', // odps生命周期
        lifeDays: '', // odps生命周期
        partitionFirst: '', // ADS 一级分区
        partitionFirstNum: '', // ADS 一级分区
        partitionSecond: '', //ADS 二级分区
        partitionSecondNum: '', //ADS 二级分区
        dataHublifeCycle: '',
        shardCount: '50',
        topicName: '',
        comment: '',
        engine: 'MergeTree',
        ckOrderByColumn: [
          { partitionType: 'column', partitionFunction: '', columnName: '' },
        ],
        ckPartitionColumn: [],
        ckLifeCycle: '',
      },
      columnNameOptions: [],
      partitionSecondDisabled: false,
      partitionFirstNumDisabled: true,
      partitionSecondOptions: [],
      partitionFirstOptions: [],
      dataCentNameOptions: [],
      dataResourceTypeOptions: [],
      dataResourceNameOptions: [],
      projectNameOptions: [],
      regionTypeOptions: [
        { label: '多天一个分区', value: 3 },
        { label: '每天一个分区', value: 0 },
        { label: '一天多个分区', value: 2 },
        { label: '无效分区', value: -1 },
        { label: '固定分区', value: 1 },
      ],
      esSplitTypeOptions: [
        { label: '多天一个索引', value: 3 },
        { label: '每天一个索引', value: 0 },
        { label: '无效索引', value: -1 },
        { label: '总共一个索引', value: 1 },
      ],
      geoRedundantOptions: [
        { label: '是', value: true },
        { label: '否', value: false },
      ],
      esSplitCountDisabled: false,
      regionCountDisabled: false,
      lifecycleDisabled: false,
      isChildEdit: this.isEdit,
      showOtherParamer: false,
      columns: [
        {
          show: true,
          prop: 'recno',
          label: '序号',
          width: '50',
        },
        {
          show: true,
          prop: 'columnName',
          label: '建表字段',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldChineseName',
          label: '字段中文名',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldId',
          label: '数据项唯一编码',
          width: '160',
          align: 'left',
        },
        {
          show: true,
          prop: 'gadsjFieldId',
          label: '数据元',
          width: '160',
          align: 'left',
        },
        {
          show: true,
          prop: 'determinerId',
          label: '限定词',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldClassCh',
          label: '字段分类',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'sameWordType',
          label: '语义类型',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'elementName',
          label: '数据要素',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'securityLevelCh',
          label: '数据安全级别',
          align: 'left',
          minWidth: '140',
        },
        {
          show: true,
          prop: 'fieldType',
          label: '字段类型',
          formatter: function (row) {
            if (row.fieldType == '0') {
              return '整型'
            } else if (row.fieldType == '1') {
              return '浮点型'
            } else if (row.fieldType == '2') {
              return '字符串类型'
            } else if (row.fieldType == '3') {
              return '日期型，格式为yyyyMMdd'
            } else if (row.fieldType == '4') {
              return '日期型，格式为yyyyMMddHH:mm:ss'
            } else if (row.fieldType == '5') {
              return '二级制类型'
            } else {
              return ' '
            }
          },
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldLen',
          label: '字段长度',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'isIndex',
          label: '索引',
          filters: [
            { text: '是', value: 1 },
            { text: '否', value: 0 },
          ],
          columnKey: 'isIndex',
          formatter: function (row) {
            if (row.isIndex == '0') {
              return '否'
            } else if (row.isIndex == '1') {
              return '是'
            }
          },
          align: 'center',
          minWidth: '80',
        },
        {
          show: true,
          prop: 'needValue',
          label: '必填',
          filters: [
            { text: '是', value: 1 },
            { text: '否', value: 0 },
          ],
          columnKey: 'needValue',
          formatter: function (row) {
            if (row.needValue == '0') {
              return '否'
            } else if (row.needValue == '1') {
              return '是'
            }
          },
          align: 'center',
          minWidth: '80',
        },
        {
          show: true,
          prop: 'codeText',
          label: '代码中文名',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldName',
          label: '标准列名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldSourceType',
          label: '属于原始库',
          filters: [
            { text: '是', value: 1 },
            { text: '否', value: 0 },
          ],
          columnKey: 'fieldSourceType',
          minWidth: '110',
          formatter: function (row) {
            if (row.fieldSourceType == '0') {
              return '否'
            } else if (row.fieldSourceType == '1') {
              return '是'
            }
          },
          minWidth: '120',
        },
        {
          show: true,
          prop: 'sjlygcfl',
          label: '数据项类型',
          filters: [
            { text: '原始数据项', value: 0 },
            { text: '标签数据项', value: 1 },
            { text: '关联数据项', value: 2 },
            { text: '标准化数据项', value: 3 },
            { text: '回溯数据项', value: 4 },
            { text: '公共数据项', value: 5 },
          ],
          columnKey: 'sjlygcfl',
          minWidth: '130',
          formatter: function (row) {
            if (row.sjlygcfl == 0) {
              return '原始数据项'
            } else if (row.sjlygcfl == 1) {
              return '标签数据项'
            } else if (row.sjlygcfl == 2) {
              return '关联数据项'
            } else if (row.sjlygcfl == 3) {
              return '标准化数据项'
            } else if (row.sjlygcfl == 4) {
              return '回溯数据项'
            } else if (row.sjlygcfl == 5) {
              return '公共数据项'
            }
          },
        },
        {
          show: true,
          prop: 'partitionRecno',
          label: '分区列标示',
          filters: [
            { text: '一级分区列', value: 1 },
            { text: '二级分区列', value: 2 },
            { text: '非分区列', value: null },
          ],
          columnKey: 'partitionRecno',
          minWidth: '120',
          formatter: function (row) {
            if (row.partitionRecno == 1) {
              return '一级分区列'
            } else if (row.partitionRecno == 2) {
              return '二级分区列'
            } else {
              return '非分区列'
            }
          },
        },
        {
          show: true,
          prop: 'reconciliationType',
          label: '对账标识',
          columnKey: 'reconciliationType',
          minWidth: '120',
          formatter: function (row) {
            if (row.reconciliationType == 1) {
              return '对账标识字段'
            } else if (row.reconciliationType == 2) {
              return '对账时间字段'
            } else if (row.reconciliationType == 0) {
              return ''
            } else {
              return ''
            }
          },
        },

        {
          show: true,
          prop: 'memo',
          label: '备注',
          align: 'left',
          minWidth: '180',
        },
      ],
      targetObjectFieldData: [],
      objectFieldData: [],
      resultTable: [],
      pager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      loading: false,
      needValue: '',
      searchVal: '',
      needValueOptions: [
        {
          value: 'fieldId',
          label: '元素编码',
        },
        {
          value: 'columnName',
          label: '建表字段名',
        },
        {
          value: 'fieldName',
          label: '标准字段名',
        },
        {
          value: 'fieldChineseName',
          label: '字段中文名',
        },
      ],
      fieldTitle: '新增字段',
      fieldDialogVisible: false,
      isShowLable: false,
      odpsPattitionLable: 'hive分区列：',
      fieldDialogForm: {
        gadsjFieldId: '', //内部标识符
        securityLevelCh: '', //数据安全级别中文
        securityLevel: '', //数据安全级别
        fieldDeterminer: '', //限定词
        columnName: '', // 建表字段
        fieldId: '', // 元素编码
        fieldName: '', // 标准列名
        fieldChineseName: '', // 字段中文名
        fieldType: '', // 字段类型
        fieldLen: '', // 字段长度
        fieldDescribe: '', // 字段描述
        defaultValue: '', // 字段默认值
        fieldClassCh: '', // 字段分类
        fieldClassId: '',
        fieldClassArr: [],
        sensitivityLevel: '', // 敏感分类
        sensitivityLevelCh: '',
        dataElement: '',
        fieldSourceType: 0, // 是否属于原始库
        sjlygcfl: '', // 数据项来源构成分类
        tableIndex: 0, // 创建索引
        isIndex: 0, // 存在索引
        indexType: 0, // 索引类型
        needValue: 0, // 是否必填
        isContorl: 0, //布控条件
        isQuery: 0, //查询条件
        memo: '', // 备注
        columnNameState: 1, // 表字段是否可用
        md5IndexStatus: false, // 是否参加MD5计算
        isPrivate: '1', //协议类型
        pkRecnoStatus: false, // 主键
        partitionRecno: '0', //ADS的分区列标示
        clustRecnoStatus: false, //聚集列
        oraShow: 0, // 是否近线显示
        odpsPattition: ' ', // hive 分区列
        proType: '1', // 属性类型
        reconciliationType: '', // 对账标识
      },
      fieldDialogRules: {
        fieldChineseName: [
          { required: true, message: '字段中文名不能为空', trigger: 'blur' },
        ],
        columnName: [
          { required: true, message: '建表字段不能为空', trigger: 'blur' },
        ],
        gadsjFieldId: [{ validator: checkFieldId, trigger: 'change' }],
        fieldName: [{ validator: checkFieldName, trigger: 'change' }],
      },
      determinerLoading: false,
      fieldIdLoading: false,
      fieldIdOptions: [],
      fieldNameOptions: [],
      fieldTypeOptions: [
        {
          label: 'integer',
          value: '0',
        },
        {
          label: 'float',
          value: '1',
        },
        {
          label: 'string',
          value: '2',
        },
        {
          label: 'date',
          value: '3',
        },
        {
          label: 'datetime',
          value: '4',
        },
        {
          label: 'blob',
          value: '5',
        },
      ],
      F: [],
      fieldClassChOptions: [],
      fieldSourceTypeOptions: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
      sjlygcflOptions: [
        {
          label: '原始数据项',
          value: 0,
        },
        {
          label: '标签数据项',
          value: 1,
        },
        {
          label: '关联数据项',
          value: 2,
        },
        {
          label: '标准化数据项',
          value: 3,
        },
        {
          label: '回溯数据项',
          value: 4,
        },
        {
          label: '公共数据项',
          value: 5,
        },
      ],
      tableIndexOptions: [
        {
          label: '不建立',
          value: 0,
        },
        {
          label: '建立索引可以通过HBASE查询',
          value: 1,
        },
        {
          label: '建立索引不建议查询',
          value: 2,
        },
      ],
      isIndexOptions: [
        {
          label: '不存在',
          value: 0,
        },
        {
          label: '存在',
          value: 1,
        },
      ],
      indexTypeOptions: [
        {
          label: '不建立索引',
          value: 0,
        },
        {
          label: '建立分词索引',
          value: 1,
        },
        {
          label: '建立非分词索引',
          value: 2,
        },
        {
          label: '为位图索引',
          value: 3,
        },
      ],
      needValueAddModelOptions: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
      isContorlOptions: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
      isQueryOptions: [
        {
          label: '否',
          value: 0,
        },
        {
          label: '是',
          value: 1,
        },
      ],
      columnNameStateOptions: [
        {
          label: '不可用',
          value: 0,
        },
        {
          label: '可用',
          value: 1,
        },
        {
          label: '临时可用',
          value: 2,
        },
        {
          label: 'ads可用odps不可用',
          value: 3,
        },
      ],
      md5IndexStatusOptions: [
        {
          label: '否',
          value: false,
        },
        {
          label: '是',
          value: true,
        },
      ],
      isPrivateOptions: [
        {
          label: '公有协议',
          value: '0',
        },
        {
          label: '私有协议',
          value: '1',
        },
        {
          label: '标准协议',
          value: '',
        },
      ],
      pkRecnoStatusOptions: [
        {
          label: '否',
          value: false,
        },
        {
          label: '是',
          value: true,
        },
      ],
      partitionRecnoOptions: [
        {
          label: '非分区列',
          value: '0',
          disabled: false,
        },
        {
          label: '一级分区列',
          value: '1',
          disabled: false,
        },
        {
          label: '二级分区列',
          value: '2',
          disabled: false,
        },
      ],
      clustRecnoStatusOptions: [
        {
          label: '否',
          value: false,
        },
        {
          label: '是',
          value: true,
        },
      ],
      oraShowOptions: [
        {
          label: '不显示',
          value: 0,
        },
        {
          label: '显示',
          value: 1,
        },
      ],
      odpsPattitionOptions: [
        {
          label: '非分区列',
          value: ' ',
        },
        {
          label: '分区列',
          value: '1',
        },
      ],
      reconciliationTypeOptions: [
        {
          label: '对账标识字段',
          value: 1,
        },
        {
          label: '对账时间字段',
          value: 2,
        },
      ],
      proTypeOptions: [
        {
          label: '属性值',
          value: '1',
        },
        {
          label: '统计值',
          value: '2',
        },
        {
          label: '标签值',
          value: '3',
        },
        {
          label: '关联集合',
          value: '4',
        },
      ],
      //限定词可编辑属性
      determinerDisabled: false,
      //建表字段可编辑属性
      columnNameDisabeld: false,
      //标准列名可编辑属性
      fieldNameDisabled: false,
      //数据元可编辑属性
      fieldIdDisabled: false,
      fieldChineseNameDisabled: false,
      // 字段类型
      fieldTypeDisabled: false,
      // 字段长度
      fieldLenDisabled: false,
      // 字段描述
      fieldDescribeDisabled: false,
      // 字段默认值
      defaultValueDisabled: false,
      allFilters: [],
      addUpdateColumn: '',
      multipleSelection: [],
      dataBaseType: '',
      relationSelectEtlOptions:
        [] /** 跳转用的，也不知道跳转为啥要搞这么复杂 */,
      jumpRelationEtlVisable: false,
      relationSelectEtlValue: '',
      relationSelectOptions: [],
      jumpRelationVisable: false,
      relationSelectValue: '',
      g_pageUrl: '',
      g_dataGovernaceWeb: '',
      editColumnname: '',
      // click建表时的函数名称
      functionNameList: [],
      // 字段定义导入相关
      importDialogVisible: false,
      uploadFileName: '',
      fileList: [],
      uploadSetting: [1],
      uploadUrl: BaseUrl.uploadFileObjectFieldUrl,
      // 筛选过滤标志
      filterChangeFlag: false,
      // 过滤时的数据
      filterTableFieldData: [],
      ElIconSearch,
      ElIconCheck,
      ElIconClose,
    }
  },
  components: {
    SimpleButton,
    SearchInput,
    baseTable: baseTable,
    ElIconQuestion,
    ElIconRefreshRight,
  },
  name: 'ObjectFieldTab',
  props: {
    createdInfoTabAndSearchbarIsShow: {
      type: Boolean,
      default: true,
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    isGoTo: {
      type: Boolean,
      default: false,
    },
    editButtonDisabled: {
      type: Boolean,
      default: false,
    },
    objectFieldList: {
      type: Array,
      default: () => {
        return []
      },
    },
    createApprovalId: {
      type: String,
      default: '',
    },
    oldStorageTableStatus: {
      type: String,
      default: '',
    },
    dataInfoForm: {
      type: Object,
      default: () => {
        return {
          dataSourceName: '', // 数据中文名
          ownerFactory: '', //源提供厂商
          codeTextTd: '', // 系统名称id
          codeTextCh: '', // 系统名称
          tableId: '', // 资源标识
          realTablename: '', // 物理表名
          isActiveTable: '', // 物理存储类型
          storageTableStatus: '', // 存储表状态
          creator: '', // 创建人
          createTime: '', // 创建时间
          updater: '', // 修改人
          updateTime: '', // 修改时间
          objectMemo: '', // 数据描述
          sourceClassify: '', // 数据来源分类
          organizationClassify: '', // 数据组织分类
          organizationClassifyId: [], // 数据组织分类ids
          sourceClassifyId: [], // 数据来源分类ids
          sourceId: '', // 表ID的数据信息
          objectId: '', //
          dataLevel: '', // 数据分级
        }
      },
    },
    GLOBAL: {
      type: Object,
      default: {
        dwParams: {
          standardId: '',
          sourceProtocol: '',
          tableName: '',
          sourceFirm: '',
          sourceSystem: '',
          belongSystemCode: '',
          centerId: '',
        },
        tableID: 'JZ_RESOURCE_MEE',
        tableStructJsonStr: '', //列信息
        dwTableInfo: {},
        isFlow: true, //是否是流程
        turnIndex: '', //审批流程被驳回重新编辑后跳转在办列表
      },
    },
  },
  methods: {
    clearData() {
      this.filterTableFieldData = []
      this.objectFieldData = []
      this.needValue = ''
      this.searchVal = ''
    },
    // 数据项类型改变，联动属性类型
    sjlygcflChange(val) {
      console.log(val)
      if (this.checkIsNull(this.fieldDialogForm.proType)) {
        if (val === 0 || val === 3 || val === 4 || val === 5) {
          this.fieldDialogForm.proType = '1'
        } else if (val === 1) {
          this.fieldDialogForm.proType = '3'
        } else if (val === 2) {
          this.fieldDialogForm.proType = '4'
        }
      }
    },
    // 字段分类选择
    zdflChange(val, type) {
      console.log(val)
      if (!this.checkIsNull(val) && val.length >= 2) {
        if (type == 'batch') {
          this.allDialogForm.fieldClassId = val[1]
        } else {
          this.fieldDialogForm.fieldClassId = val[1]
          let strCh = this.$refs.fieldClassIdForm
            .getCheckedNodes()[0]
            .pathLabels.join('/')
          if (typeof strCh == 'string' && strCh.includes('/')) {
            strCh = strCh.split('/')[1]
            console.log(strCh)
            this.fieldDialogForm.fieldClassCh = strCh
          }
        }
      } else {
        if (type == 'batch') {
          this.allDialogForm.fieldClassId = '90'
        } else {
          this.fieldDialogForm.fieldClassId = '90'
        }
      }
    },
    // 获取数据项分组
    getGroupList() {
      return new Promise((resolve, reject) => {
        searchGroupName()
          .then((response) => {
            this.groupList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    groupChange(val) {
      let params = {
        groupName: val.label,
      }
      return new Promise((resolve, reject) => {
        searchPublicDataByGroupName(params)
          .then((response) => {
            this.publicDataFieldList = response.data.publicDataFieldList || []
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**
     * 增加公共数据项
     */
    addPublicData() {
      if (!this.groupName || Object.keys(this.groupName).length == 0) {
        this.$message.warning('请选择公共数据项分组')
        return
      }
      if (this.publicDataFieldList.length == 0) {
        this.$message.warning('选择的公共数据项为空，无法添加')
        return
      }
      this.addVisible = false
      let arr = this.publicDataFieldList

      arr.forEach((item) => {
        // 1、解析fieldId的值来回显数据元gadsjId
        let gadsjId = ''
        if (!!item.fieldId) {
          let indexFlag = item.fieldId.indexOf('_') > -1
          gadsjId = indexFlag
            ? item.fieldId.substring(item.fieldId.indexOf('_') + 1)
            : item.fieldId
        }
        // 2、gadsjFieldId为空时不回显
        if (!item.gadsjFieldId) {
          gadsjId = ''
        }
        this.$set(item, 'gadsjId', gadsjId)
        this.$set(item, 'updateStatus', 1) // 新增
        this.$set(item, 'uuid', uuidv1())
        this.$set(item, 'sjlygcfl', 5)
        this.$set(item, 'gadsjFieldId', item.fieldId)
        if (!this.checkIsNull(item.determinerId)) {
          let fieldId = this.createFieldId(item.determinerId, item.gadsjFieldId)
          this.$set(item, 'fieldId', fieldId)
        }
      })

      const len = this.publicDataFieldList.length

      const brr = this.objectFieldList.map((item, index) => {
        return {
          ...item,
          recno: len + index + 1,
        }
      })

      let listData = [...arr, ...brr]
      this.objectFieldData = listData
      this.pager.total = listData.length
    },
    closeAddPublicData() {
      this.groupName = ''
      this.publicDataFieldList = []
    },
    /**
     * 根据是否有sourceId判断限定词是否可以编辑
     */
    searchCountObjectBySourceId(tableId) {
      if (!tableId) {
        return
      }
      let param = {
        tableId: tableId,
      }
      return new Promise((resolve, reject) => {
        searchObjectBySourceId(param)
          .then((response) => {
            resolve(response)
            if (response.data > 0) {
              this.determinerDisabled = true
            } else {
              this.determinerDisabled = false
            }
          })
          .catch((error) => {
            this.determinerDisabled = false
            reject(error)
          })
      })
    },
    /**
     * 根据数据中心id和数据源类型 获取数据源名称
     */
    getDataResourceInfo() {
      this.createTableDialogForm.dataResourceName = ''
      this.createTableDialogForm.projectName = ''
      this.dataResourceNameOptions = []
      let param = {
        centerId: this.createTableDialogForm.dataCentName,
        type: this.createTableDialogForm.dataResourceType,
      }
      return new Promise((resolve, reject) => {
        getDataResourceInfo(param)
          .then((response) => {
            resolve(response)
            this.dataResourceNameOptions = response.data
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
            if (name === 'CLICKHOUSE_FUNCTION') {
              this.functionNameList = response.data
            } else {
              this.$message.error(
                '获取【' + name + '】码表没有配置对应的处理方法'
              )
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    addColumn(val) {
      if (val.length > 5) {
        this.$message.warning('排序字段或分区字段最多只能同时选择5个!!!')
      } else {
        val.push({
          partitionType: 'column',
          partitionFunction: '',
          columnName: '',
        })
      }
    },
    delColumn(value, item, index) {
      value.splice(index, 1)
    },
    addColumnChange(value, oneOptions, index) {
      // 验证选择的字段是否已经存在 或者重复
      let list = value.filter(function (e) {
        return e.columnName === oneOptions
      })
      if (list.length > 1) {
        this.$message.error('字段[' + oneOptions + ']已经存在，不能重复选择')
        value[index].columnName = ''
      }
    },
    handleCheckAllChange(val) {
      if (val) {
        this.multipleSelection = this.objectFieldData
      } else {
        this.multipleSelection = []
      }
    },
    allUpdateObjectField() {
      let _this = this
      if (this.buttonDisabled == true) {
        return
      }
      this.checkIsEdit(() => {
        if (this.multipleSelection.length <= 0) {
          this.$message.warning('请至少选择一条数据进行编辑!')
          return
        }
        this.allDialogVisible = true
      })
    },
    submitAllDialog(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let columnList = []
          this.multipleSelection.forEach((element) => {
            columnList.push(element.columnName)
          })

          columnList.forEach((element) => {
            this.objectFieldData.forEach((ele) => {
              if (element == ele.columnName) {
                ele.columnNameState = this.allDialogForm.columnNameState
                ele.fieldClassId = this.allDialogForm.fieldClassId
                ele.fieldClassCh = this.$refs.allFieldClassIdForm.selectedLabel
                ele.securityLevel = this.allDialogForm.securityLevel
                ele.sensitivityLevel = this.allDialogForm.sensitivityLevel
                ele.securityLevelCh =
                  this.$refs.allsecurityLevelForm.selectedLabel
                ele.isQuery = this.allDialogForm.query
                ele.isContorl = this.allDialogForm.subscribe
                ele.updateStatus = 2
              }
            })
          })
          this.closeAllDialog()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeAllDialog() {
      this.allDialogVisible = false
      this.$refs['allDialogForm'].resetFields()
    },
    /** 跳转到数据接入 */
    jumpEtlPage() {
      if (this.isChildEdit) {
        this.$message.warning('请先保存该数据')
        return
      }
      let objectId = this.dataInfoForm.objectId
      if (this.checkIsNull(objectId)) {
        this.$message.warning('请选择具体的标准表')
        return
      }
      this.isGoToVisible = false
      this.jumpEtlDialogVisable = true
      this.relationSelectEtlOptions = []
      let obj = {}
      this.resourceShipData.forEach((element) => {
        if (!this.checkIsNull(element.dataId)) {
          obj = {
            label: element.dataSourceName,
            value: element.sourceSystem + '|' + element.sourceProtocol,
          }
          this.relationSelectEtlOptions.push(obj)
        }
        if (this.relationSelectEtlOptions.length > 0) {
          this.relationSelectEtlValue = this.relationSelectEtlOptions[0].value
        }
      })
      this.checkTaskInfoBySourceId()
    },
    checkTaskInfoBySourceId() {
      let params = {
        sourceId: this.dataInfoForm.sourceId || '',
      }
      return new Promise((resolve, reject) => {
        checkTaskInfoBySourceId(params)
          .then((response) => {
            resolve(response)
            if (response.data == true) {
              this.isEtlTask = false
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    closeSkipNewTask() {
      this.jumpEtlDialogVisable = false
      this.isEtlTask = true
    },
    skipNewTaskPage() {
      console.log(this.dataInfoForm)
      let params = {
        sourceId: this.dataInfoForm.sourceId,
        inSourceFirmCode: '',
        centerId: '',
        outSysChiName: this.dataInfoForm.codeTextCh,
        dataName: this.dataInfoForm.dataSourceName,
        choose: this.isEtlTask,
        title: '新建接入任务',
        firstLevel: '',
        outSourceSystem: this.dataInfoForm.codeTextTd,
        secondLevel: '',
        dataId: '',
        outTableName: this.dataInfoForm.tableId,
        tableId: '',
        tableNameEn: this.dataInfoForm.realTablename,
        inSourceProtocol: '',
      }

      if (this.dataInfoForm.organizationClassify) {
        params.firstLevel = this.dataInfoForm.organizationClassify.split('/')[0]
        params.secondLevel =
          this.dataInfoForm.organizationClassify.split('/')[1]
      }
      if (this.isEtlTask) {
        // 新建
        let sourceRelationList = this.resourceShipData
        let relationSelectEtlValue = this.relationSelectEtlValue
        if (sourceRelationList.length > 0) {
          sourceRelationList.forEach(function (value) {
            if (
              value.sourceSystem + '|' + value.sourceProtocol ===
              relationSelectEtlValue
            ) {
              let dataId = value.dataId
              let tableId = value.tableId
              let centerId = value.centerId
              params.inSourceFirmCode = value.sourceFirm
              params.centerId = value.centerId
              params.dataId = value.dataId
              params.tableId = value.tableId
              params.inSourceProtocol = value.sourceProtocol
            }
          })
        }
      } else {
        params.title = '接入任务管理'
      }
      console.log(this.isEtlTask)
      console.log(this.resourceShipData)
      return new Promise((resolve, reject) => {
        skipNewTask(params)
          .then((response) => {
            resolve(response)
            window.open(response.data, '_blank')
            this.jumpEtlDialogVisable = false
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    checkIsChinese(temp) {
      var re = /.*[\u4e00-\u9fa5]+.*/
      if (re.test(temp)) return true
      return false
    },
    getUserId() {
      let userId
      try {
        userId = sessionStorage.getItem('userId')
      } catch (e) {
        userId = ''
      }
      return userId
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
    goPrestoExposition(id) {
      this.$router.push({
        name: 'prestoExposition',
        query: {
          id: id,
        },
      })
    },
    /** 主键改变 */
    changePK() {
      let columnText = this.fieldDialogForm.fieldName
      if (this.fieldDialogForm.pkRecnoStatus) {
        if (columnText.trim().toUpperCase() == 'DT') {
          this.partitionRecnoOptions.forEach((element) => {
            element.disabled = false
            if (element.label == '一级分区列') {
              element.disabled = true
            }
          })
        } else {
          this.partitionRecnoOptions.forEach((element) => {
            element.disabled = false
            if (element.label == '二级分区列') {
              element.disabled = true
            }
          })
        }
      } else {
        this.partitionRecnoOptions.forEach((element) => {
          if (element.label == '二级分区列' || element.label == '一级分区列') {
            element.disabled = true
          }
        })
        this.fieldDialogForm.partitionRecno = '0'
      }
      this.$forceUpdate()
    },
    selectAttribute(row, column, cell, event) {
      if (event.target.tagName === 'INPUT') {
        return
      }
      let element
      this.createdTableData.forEach((e) => {
        if (e == row) {
          element = e
        }
      })
      if (column.property == 'isRowkey') {
        this.createdTableData.forEach((ele) => {
          ele.isRowkey = 0
        })
        element.isRowkey = element.isRowkey ? !element.isRowkey : 1
        console.log(element.isRowkey)
      }
      if (column.property == 'indexs') {
        element.indexs = element.indexs ? !element.indexs : 1
      }
      if (column.property == 'isStore') {
        element.isStore = element.isStore ? !element.isStore : 1
      }
      if (column.property == 'isDocval') {
        element.isDocval = element.isDocval ? !element.isDocval : 1
      }
      if (column.property == 'isFilter') {
        element.isFilter = element.isFilter ? !element.isFilter : 1
      }
      console.log(this.createdTableData)
    },
    /**
     *  判断 datahub 数据库类型的参数是否为空
     */
    checkDatahubMessageIsNull() {
      // Dt字段必须存在，且是最后一个字段
      let tableSize = this.objectFieldData.length
      console.log(this.createTableDialogForm.dataHublifeCycle)
      if (this.checkIsNull(this.createTableDialogForm.dataHublifeCycle)) {
        this.$message.error('生命周期不能为空')
        return true
      }
      if (tableSize === 0) {
        this.$message.error('字段不能为空')
        return true
      }
      let columnNameLast = this.objectFieldData[tableSize - 1]
      if ('DT' !== columnNameLast.columnName.toUpperCase()) {
        this.$message.error('Dt字段必须存在，且是最后一个字段')
        return true
      }
    },

    /** 建表 */
    saveTable(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 字段长度校验（20240829：毛加楠说取消长度验证）
          // for (let i = 0; i<this.createdTableData.length; i++){
          //     let columnName = this.createdTableData[i].columnName;
          //     if (columnName.length > 30){
          //         let msg = '建表字段<' + columnName + '>长度不能超过30,请修改！';
          //         this.loading = false;
          //         this.$message({showClose: true, message: msg, type: 'warning'});
          //         return;
          //     }
          // }
          let dataResourceType = this.createTableDialogForm.dataResourceType
          if (dataResourceType == 'HBASE') {
            let count = 0
            this.createdTableData.forEach(function (value) {
              if (value.isRowkey == 1) {
                count = count + 1
              }
            })
            if (count != 1) {
              this.$message.error(
                '列rowKey有且只能有一个，请在高级配置页面指定rowkey'
              )
              return
            }
          }
          let obj = new Object()
          let userId = this.getUserId()
          let userName = this.getUserName()
          let createTableMemo =
            this.createTableDialogForm.createTableMemo.trim()
          if (createTableMemo.length > 3000) {
            this.$message.error('建表描述的长度不能超过3000')
            return
          }

          if (
            dataResourceType === 'ODPS' ||
            dataResourceType === 'ADS' ||
            dataResourceType === 'DATAHUB'
          ) {
            obj.isActiveTable = this.dataInfoForm.isActiveTable
            obj.dataCenterName = this.createTableDialogForm.dataCentName
            obj.dataResourceName = this.createTableDialogForm.dataResourceName

            obj.primaryOrganizationCh =
              this.dataInfoForm.organizationClassify.split('/')[0]
            obj.secondaryOrganizationCh =
              this.dataInfoForm.organizationClassify.split('/')[1]
            if (
              this.dataInfoForm.organizationClassify.split('/').length === 3
            ) {
              obj.threeOrganizationCh =
                this.dataInfoForm.organizationClassify.split('/')[2]
            } else {
              obj.threeOrganizationCh = ''
            }
            obj.primaryDatasourceCh =
              this.dataInfoForm.sourceClassify.split('/')[0]
            obj.secondaryDatasourceCh =
              this.dataInfoForm.sourceClassify.split('/')[1]
            obj.dataId = this.createTableDialogForm.dataResourceName
            obj.tableNameCH = this.dataInfoForm.dataSourceName
            obj.tableId = this.dataInfoForm.tableId
            obj.dsType = dataResourceType
            obj.schema = this.createTableDialogForm.projectName
            obj.tableName = this.createTableDialogForm.tableName
            obj.objectId = this.dataInfoForm.objectId
            obj.lifeCycle = this.createTableDialogForm.lifeDays
            if (dataResourceType === 'ADS') {
              obj.isPartition = 0
              obj.isActiveTable = this.dataInfoForm.isActiveTable
              obj.partitionFirst =
                this.createTableDialogForm.partitionFirst || null
              obj.partitionFirstNum =
                this.createTableDialogForm.partitionFirstNum
              obj.partitionSecond =
                this.createTableDialogForm.partitionSecond || null
              obj.partitionSecondNum =
                this.createTableDialogForm.partitionSecondNum
              if (this.checkIsNull(obj.partitionFirst)) {
                this.$message.error('一级分区字段不能为空')
                return
              }
              if (
                !obj.partitionFirst ||
                !obj.partitionFirstNum ||
                (obj.partitionSecond && !obj.partitionSecondNum)
              ) {
                this.$message.error('选择分区字段后，分区数不能为空')
                return
              }
            } else if (dataResourceType === 'DATAHUB') {
              let checkFlag = this.checkDatahubMessageIsNull()
              if (checkFlag) {
                this.loading = false
                return
              }
              obj.topicName = this.createTableDialogForm.topicName
              // 通道数
              obj.shardCount = this.createTableDialogForm.shardCount

              // 备注
              obj.comment = this.createTableDialogForm.comment
              obj.lifeCycle = this.createTableDialogForm.dataHublifeCycle
            }

            this.columnCorrespondClick(obj)
            obj.columnData = this.createdTableData
            obj.approvalId = this.createApprovalId
            obj.userId = userId
            obj.userName = userName
            obj.createTableMemo = this.createTableDialogForm.createTableMemo
            obj.isActiveTable = this.dataInfoForm.isActiveTable
          } else if (
            dataResourceType === 'HBASE' ||
            dataResourceType.toUpperCase().includes('HIVE') ||
            dataResourceType === 'CLICKHOUSE' ||
            dataResourceType.toUpperCase() === 'ORACLE'
          ) {
            obj.isActiveTable = this.dataInfoForm.isActiveTable
            obj.dsType = dataResourceType
            obj.tableName = this.createTableDialogForm.tableName
            obj.dataId = this.createTableDialogForm.dataResourceName
            obj.dataCenterName = this.createTableDialogForm.dataCentName
            obj.dataResourceName = this.createTableDialogForm.dataResourceName
            obj.tableId = this.dataInfoForm.tableId
            obj.objectId = this.dataInfoForm.objectId
            obj.primaryOrganizationCh =
              this.dataInfoForm.organizationClassify.split('/')[0]
            obj.secondaryOrganizationCh =
              this.dataInfoForm.organizationClassify.split('/')[1]
            obj.primaryDatasourceCh =
              this.dataInfoForm.sourceClassify.split('/')[0]
            obj.secondaryDatasourceCh =
              this.dataInfoForm.sourceClassify.split('/')[1]
            if (
              this.dataInfoForm.organizationClassify.split('/').length === 3
            ) {
              obj.threeOrganizationCh =
                this.dataInfoForm.organizationClassify.split('/')[2]
            } else {
              obj.threeOrganizationCh = ''
            }
            if (dataResourceType === 'CLICKHOUSE') {
              obj.isPartition = 0

              obj.lifeCycle = this.createTableDialogForm.ckLifeCycle
              obj.engine = this.createTableDialogForm.engine
              obj.ckOrderByColumn = this.createTableDialogForm.ckOrderByColumn
              obj.ckPartitionColumn =
                this.createTableDialogForm.ckPartitionColumn
            }
            if (dataResourceType === 'HBASE') {
              obj.isPartition = 0
              Object.assign(obj, this.getPrestoTableMessage())
              // obj = this.getPrestoTableMessage();
              obj.tableNameCH = this.createTableDialogForm.prestoMemo
            } else {
              obj.tableNameCH = this.dataInfoForm.dataSourceName
              obj.schema = this.createTableDialogForm.projectName
              obj.projectName = this.createTableDialogForm.projectName
              obj.partitionFirst = this.createTableDialogForm.partitionFirst
            }
            this.columnCorrespondClick(obj)

            obj.approvalId = this.createApprovalId
            obj.userId = userId
            obj.userName = userName
            obj.createTableMemo = this.createTableDialogForm.createTableMemo
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    createHuaWeiTableHandle(params) {
      return new Promise((resolve, reject) => {
        createHuaWeiTable(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            if (response.data.approvalInfo === 'true') {
              this.$emit('openIframe', response.data.message)
              this.closeCreateTable()
            } else {
              this.$message.info('建表： ' + response.data.message)
              this.closeCreateTable()
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    buildTable(params) {
      return new Promise((resolve, reject) => {
        buildTable(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            if (response.switchFlag) {
              this.$emit('openIframe', response.data)
              this.closeCreateTable()
            } else {
              setTimeout(() => {
                this.$message.info('建表： ' + response.message)
              }, 4000)
              this.closeCreateTable()
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    closeCreateTable() {
      this.highFlag = false
      this.$refs.createTableDialogForm.resetFields()
      this.createdTableData = []
      this.createSqlTextarea = ''
      this.createTableDialogVisible = false
    },
    createTablePreviousStep() {
      this.highFlag = false
    },
    getPrestoTableMessage() {
      var obj = new Object()
      obj.schemaName = this.createTableDialogForm.projectName
      obj.schema = this.createTableDialogForm.projectName
      obj.regionType = this.createTableDialogForm.regionType
      obj.regionCount = this.createTableDialogForm.regionCount
      obj.esSplitType = this.createTableDialogForm.esSplitType
      obj.esSplitCount = this.createTableDialogForm.esSplitCount
      obj.esShards = this.createTableDialogForm.esShards
      obj.lifeCycle = this.createTableDialogForm.lifecycle
      obj.prestoMemo = this.createTableDialogForm.prestoMemo
      obj.geoRedundant = this.createTableDialogForm.geoRedundant
      return obj
    },
    /** 生成SQL */
    showCreateTableSql() {
      // 字段长度校验（20240829：毛加楠说取消长度验证）
      // for (let i = 0; i < this.createdTableData.length; i++) {
      //   let columnName = this.createdTableData[i].columnName;
      //   if (columnName.length > 30) {
      //     let msg = "建表字段<" + columnName + ">长度不能超过30,请修改！";
      //     this.loading = false;
      //     this.$message({ showClose: true, message: msg, type: "warning" });
      //     return;
      //   }
      // }
      let obj = {}
      let dataBaseType = this.createTableDialogForm.dataResourceType
      if (dataBaseType === 'HBASE') {
        obj = this.getPrestoTableMessage()
        obj.dsType = dataBaseType
        obj.columnData = this.createdTableData
        obj.tableName = this.createTableDialogForm.tableName
      } else if (
        dataBaseType === 'ODPS' ||
        dataBaseType === 'ADS' ||
        dataBaseType === 'HIVE' ||
        dataBaseType === 'CLICKHOUSE' ||
        dataBaseType === 'ORACLE'
      ) {
        obj.dsType = dataBaseType
        obj.tableName = this.createTableDialogForm.tableName
        obj.projectName = this.createTableDialogForm.projectName
        obj.columnData = this.createdTableData
        obj.tableNameCH = this.dataInfoForm.dataSourceName
        if (dataBaseType === 'ODPS') {
          obj.lifeCycle = this.createTableDialogForm.lifeDays
        }
        if (dataBaseType === 'ADS') {
          obj.partitionFirst = this.createTableDialogForm.partitionFirst
          obj.partitionFirstNum = this.createTableDialogForm.partitionFirstNum
          obj.partitionSecond = this.createTableDialogForm.partitionSecond
          obj.partitionSecondNum = this.createTableDialogForm.partitionSecondNum
        }
        if (dataBaseType === 'CLICKHOUSE') {
          obj.lifeCycle = this.createTableDialogForm.ckLifeCycle
          obj.engine = this.createTableDialogForm.engine
          obj.ckOrderByColumn = this.createTableDialogForm.ckOrderByColumn
          obj.ckPartitionColumn = this.createTableDialogForm.ckPartitionColumn
        }
      } else if (dataBaseType === 'DATAHUB') {
        this.$message.info(dataBaseType + '不能使用SQL来创建topic')
        return
      } else {
        this.$message.error(
          '数据库类型' + dataBaseType + '没有编写生成建表sql方法'
        )
        return
      }
      this.showCreateTableSqlHandle(obj)
    },
    showCreateTableSqlHandle(params) {
      return new Promise((resolve, reject) => {
        showCreateTableSql(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            this.$message.success('生成建表SQL结束。')
            this.createSqlTextarea = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 字段类型匹配 */
    columnCorrespondClick(obj) {
      let params = {
        dataBaseType: this.createTableDialogForm.dataResourceType,
        columnData: this.createdTableData,
      }
      return new Promise((resolve, reject) => {
        columnCorrespondClick(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            this.$message.success('字段一键对应结束。')
            this.createdTableData = response.data
            if (obj) {
              if (
                this.createTableDialogForm.dataResourceType !== 'HIVE' &&
                this.createTableDialogForm.dataResourceType !== 'HBASE' &&
                this.createTableDialogForm.dataResourceType !== 'CLICKHOUSE' &&
                this.createTableDialogForm.dataResourceType !== 'ORACLE'
              ) {
                obj.columnData = this.createdTableData
                this.buildTable(obj)
              } else {
                obj.columnData = this.createdTableData
                this.createHuaWeiTableHandle(obj)
              }
            }
            this.getColumnTypeByBase(
              this.createTableDialogForm.dataResourceType
            )
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getColumnTypeByBase(dataBaseType) {
      let params = {
        dataBaseType: dataBaseType,
      }
      return new Promise((resolve, reject) => {
        getColumnType(params)
          .then((response) => {
            resolve(response)
            this.columnDataList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 高级 */
    createTableNextStep(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          ;(this.highFlag = true),
            this.getColumnTypeByBase(
              this.createTableDialogForm.dataResourceType
            )
        } else {
          return false
        }
      })
    },
    updateColumnType(params, index) {
      params.createColumnType = this.columnType
      this.$refs[index].doClose()
    },
    updateCreateColumnLen(params, index) {
      if (!Number.isInteger(Number(this.createColumnLen))) {
        this.errorTips = '请输入数字'
        return
      } else {
        if (Number(this.createColumnLen) < 0) {
          this.errorTips = '请输入大于或等于0的数字'
          return
        }
        params.createColumnLen = Number(this.createColumnLen)
        this.$refs[index].doClose()
      }
    },
    closePopover(index) {
      this.$refs[index].doClose()
      this.$message.info('取消修改')
    },
    openCreateColumnLenPopover(createColumnLen, index) {
      this.createColumnLen = createColumnLen
    },
    standardFieldType(row) {
      let value = ''
      if (row.fieldType == '0') {
        value = 'integer(' + row.fieldLen + ')'
      } else if (row.fieldType == '1') {
        value = 'float(' + row.fieldLen + ')'
      } else if (row.fieldType == '2') {
        value = 'string(' + row.fieldLen + ')'
      } else if (row.fieldType == '3') {
        value = 'date(' + row.fieldLen + ')'
      } else if (row.fieldType == '4') {
        value = 'datetime(' + row.fieldLen + ')'
      } else if (row.fieldType == '6') {
        value = 'long(' + row.fieldLen + ')'
      } else if (row.fieldType == '7') {
        value = 'double(' + row.fieldLen + ')'
      }
      return value
    },
    openColumnTypePopover(columnType, index) {
      console.log(columnType)
      this.columnType = columnType
    },
    checkIsEdit(callBack) {
      if (!this.isChildEdit) {
        this.$confirm('是否进入编辑状态？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning',
        })
          .then(() => {
            this.$emit('editContent')
          })
          .catch(() => {})
      } else {
        callBack()
      }
    },
    cancelRelationJumpEtl() {
      this.relationSelectEtlValue = ''
      this.jumpRelationEtlVisable = false
    },
    cancelRelationJump() {
      this.relationSelectValue = ''
      this.jumpRelationVisable = false
    },
    cancelTableRegister() {
      this.registerTableDialogVisible = false
      this.registerTableValue = ''
    },
    getTableRegister() {
      if (!this.dataInfoForm.tableId || !this.dataInfoForm.objectId) {
        this.$message.error('数据的tableId为空，不能进行表登记')
        return
      }
      let params = {
        tableName: this.registerTableValue,
        tableId: this.dataInfoForm.tableId,
        objectId: this.dataInfoForm.objectId,
      }
      return new Promise((resolve, reject) => {
        getTableRegisterUrl(params)
          .then((response) => {
            resolve(response)
            window.open(response.data)
            this.registerTableDialogVisible = false
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getAllStandardTableCreatedList(tableId) {
      let params = {
        tableId: tableId,
      }
      return new Promise((resolve, reject) => {
        getAllStandardTableCreatedList(params)
          .then((response) => {
            resolve(response)
            if (!response.data || response.data.length == 0) {
              this.$message.error(
                '该数据没有通过标准管理工具创建表，不能进行表登记'
              )
              return
            } else {
              this.registerTableOptions = response.data
              this.registerTableValue =
                this.registerTableOptions[0].tableBase +
                '|' +
                this.registerTableOptions[0].tableProject +
                '.' +
                this.registerTableOptions[0].tableName
            }
            this.registerTableDialogVisible = true
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /* 限定词改变 */
    changeDeterminer(val) {
      if (!this.checkIsNull(this.fieldDialogForm.gadsjFieldId)) {
        let fieldId = this.createFieldId(val, this.fieldDialogForm.gadsjFieldId)
        this.fieldDialogForm.fieldId = fieldId
      }
      this.$forceUpdate()
    },
    /** 元素编码 标准列名改变 */
    getAddColumnDataChanged(val, type) {
      if (!val) {
        return
      }
      let params = {
        type: type,
      }
      if (type == 'columnName') {
        this.fieldNameOptions.forEach((element) => {
          if (element.value == val) {
            params.inputValue = element.fieldId
          }
        })
      } else {
        params.inputValue = this.fieldDialogForm.gadsjFieldId
      }
      return new Promise((resolve, reject) => {
        getAddColumnByInput(params)
          .then((response) => {
            resolve(response)
            if (this.addUpdateColumn == 'add') {
              this.fieldDialogForm.columnName = response.data.columnname
              this.fieldDialogForm.fieldChineseName =
                response.data.fieldchinesename
              this.fieldDialogForm.fieldDescribe = response.data.fielddescribe
              this.fieldDialogForm.fieldLen = response.data.fieldlen
              // this.fieldDialogForm.gadsjFieldId = response.data.gadsjFieldId;
            }
            if (this.addUpdateColumn == 'edit') {
              if (!this.fieldDialogForm.fieldChineseName) {
                this.fieldDialogForm.fieldChineseName =
                  response.data.fieldchinesename
              }
              if (!this.fieldDialogForm.fieldDescribe) {
                this.fieldDialogForm.fieldDescribe = response.data.fielddescribe
              }
              if (!this.fieldDialogForm.fieldLen) {
                this.fieldDialogForm.fieldLen = response.data.fieldlen
              } else {
                if (
                  Number(response.data.fieldlen) >=
                  Number(this.fieldDialogForm.fieldLen)
                ) {
                  this.fieldDialogForm.fieldLen = response.data.fieldlen
                }
              }
            }

            this.fieldDialogForm.gadsjFieldId = response.data.fieldid
            if (!this.checkIsNull(this.fieldDialogForm.fieldDeterminer)) {
              let fieldId = this.createFieldId(
                this.fieldDialogForm.fieldDeterminer,
                this.fieldDialogForm.gadsjFieldId
              )
              this.fieldDialogForm.fieldId = fieldId
            } else {
              this.fieldDialogForm.fieldId = response.data.fieldid
            }
            this.fieldDialogForm.fieldName = response.data.fieldname
            this.fieldDialogForm.fieldType = response.data.fieldtype + ''
            this.fieldDialogForm.fieldClassId = response.data.fieldClass
            this.fieldDialogForm.fieldClassCh = response.data.fieldClassCh
            this.fieldDialogForm.securityLevel = response.data.securityLevel
            this.fieldDialogForm.sensitivityLevel = response.data.secretClass
            let fieldTypeModel =
              response.data.fieldtypeName === null
                ? ''
                : response.data.fieldtypeName
            if (
              this.checkIsNull(fieldTypeModel) ||
              response.data.fieldtype === -1
            ) {
              this.fieldDialogForm.fieldType = '-1'
              this.fieldTypeDisabled = false // 字段类型
              this.fieldLenDisabled = false
            }

            this.fieldDialogForm.pkRecnoStatus = false
            let columnText = this.fieldDialogForm.columnName
            this.fieldDialogForm.partitionRecno = '0'
            if (this.fieldDialogForm.pkRecnoStatus) {
              if (columnText.trim().toUpperCase() == 'DT') {
                this.partitionRecnoOptions.forEach((element) => {
                  element.disabled = false
                  if (element.label == '一级分区列') {
                    element.disabled = true
                  }
                })
              } else {
                this.partitionRecnoOptions.forEach((element) => {
                  element.disabled = false
                  if (element.label == '二级分区列') {
                    element.disabled = true
                  }
                })
              }
            } else {
              this.partitionRecnoOptions.forEach((element) => {
                element.disabled = false
                if (
                  element.label == '二级分区列' ||
                  element.label == '一级分区列'
                ) {
                  element.disabled = true
                }
              })
            }
            if (columnText.trim().toUpperCase() == 'DT') {
              this.fieldDialogForm.odpsPattition = '1'
            } else {
              this.fieldDialogForm.odpsPattition = ' '
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取字段定义列表 */
    resourceManageObjectField(tableId) {
      let params = {
        tableId: tableId,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        resourceManageObjectField(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            if (!response) {
              this.objectFieldData = []
              this.resultTable = []
            } else {
              this.objectFieldData = response.data
              this.resultTable = response.data
              this.objectFieldData.forEach((item) => {
                // 字段分类el-Cascader回显
                let fieldClassArr =
                  this.getParentsById(
                    this.fieldClassChOptions,
                    item.fieldClassId
                  ) || []
                this.$set(item, 'fieldClassArr', fieldClassArr)
              })
            }
            this.allFilters = []
            this.pager.total = this.objectFieldData.length
          })
          .catch((error) => {
            this.loading = false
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
    /** 建表 */
    createTable() {
      if (this.buttonDisabled == true) {
        return
      }
      if (this.isChildEdit) {
        this.$message.warning('只有点击保存之后才能建表')
        return
      }
      if (this.objectFieldData.length == 0) {
        this.$message.error('无字段信息')
        return
      }
      if (!this.dataInfoForm.realTablename || !this.dataInfoForm.tableId) {
        this.$message.error('真实表名或表协议未填')
        return
      }
      if (!this.dataInfoForm.dataSourceName) {
        this.$message.error('数据名未填')
        return
      }
      if (!this.dataInfoForm.isActiveTable) {
        this.$message.error('更新表类型未填')
        return
      }
      if (!this.dataInfoForm.objectId) {
        this.$message.error('请先保存该表信息')
        return
      }
      // this.createdTableData = this.objectFieldData;
      // this.createdTablePager.total = this.createdTableData.length;
      // this.createTableDialogForm.tableName = this.dataInfoForm.realTablename;
      // this.createTableDialogForm.topicName = this.dataInfoForm.realTablename;
      // this.createTableDialogVisible = true;
      // this.getDataCenterInfo();
      // this.getDataPlatFormTypeVueHandle();

      this.$router.push({
        name: 'dataTableBuilding',
        query: {
          tableId: this.dataInfoForm.tableId,
        },
      })
    },
    getDataPlatFormTypeVueHandle() {
      return new Promise((resolve, reject) => {
        getDataPlatFormTypeVue()
          .then((response) => {
            resolve(response)
            this.dataResourceTypeOptions = response.data
            this.createTableDialogForm.dataResourceType =
              response.data && response.data[0]
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataCenterInfo() {
      getDataCenter().then((response) => {
        this.createTableDialogVisible = true
        this.dataCentNameOptions = response.data
      })
    },
    /**
     * 数据源类型ads:加载分区字段
     */
    loadPartitionSecond() {
      this.partitionSecondDisabled = false
      this.createTableDialogForm.partitionSecond = ''
      let dataResourceTypeVal = this.createTableDialogForm.dataResourceType
      let partitionFirstVal = this.createTableDialogForm.partitionFirst
      if (partitionFirstVal) {
        this.partitionFirstNumDisabled = false
      } else {
        this.partitionFirstNumDisabled = true
      }
      if (dataResourceTypeVal === 'ADS') {
        let partitionSecondOptions = []
        for (let i = 0; i < this.objectFieldData.length; i++) {
          if (
            this.objectFieldData[i].partitionRecno == 2 &&
            this.objectFieldData[i].columnName.toUpperCase() == 'DT' &&
            this.objectFieldData[i].pkRecno >= 1
          ) {
            let obj = {
              value: this.objectFieldData[i].columnName,
              label: this.objectFieldData[i].columnName,
            }
            partitionSecondOptions.push(obj)
          }
        }
        console.log(partitionSecondOptions)
        this.partitionSecondOptions = partitionSecondOptions
      }
    },
    /**
     * 加载数据源名称
     */
    async loadDataResourceName() {
      let dataCenterNum = 0
      let dataResourceTypeVal = this.createTableDialogForm.dataResourceType
      let dataCentNameVal = this.createTableDialogForm.dataCentName
      if (dataCentNameVal == '') {
        return
      }
      console.log('dataResourceTypeVal:', dataResourceTypeVal)
      if (
        dataResourceTypeVal === 'ODPS' ||
        dataResourceTypeVal === 'ADS' ||
        dataResourceTypeVal.toUpperCase().includes('HIVE')
      ) {
        if (dataResourceTypeVal === 'ODPS') {
          await this.getDataResourceInfo().then((result) => {
            if (
              this.dataResourceNameOptions &&
              this.dataResourceNameOptions.length > 0
            ) {
              // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
              dataCenterNum++
            } else {
              this.createTableDialogForm.dataResourceName = ''
            }
          })
          // this.dataResourceNameOptions =  this.getList(arr,dataCentNameVal,"ODPS");

          this.loadProjectName(this.createTableDialogForm.dataResourceName)
        } else if (dataResourceTypeVal === 'ADS') {
          await this.getDataResourceInfo().then((result) => {
            // this.dataResourceNameOptions =  this.getList(arr,dataCentNameVal,"ADS");
            if (
              this.dataResourceNameOptions &&
              this.dataResourceNameOptions.length > 0
            ) {
              // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
              dataCenterNum++
            } else {
              this.createTableDialogForm.dataResourceName = ''
            }
          })
          this.loadProjectName(this.createTableDialogForm.dataResourceName)
          let partitionFirstOptions = []
          this.objectFieldData.forEach((element) => {
            if (element.partitionRecno === 1 && element.pkRecno >= 1) {
              partitionFirstOptions.push(element.columnName)
            }
          })
          this.partitionFirstOptions = partitionFirstOptions
        } else if (dataResourceTypeVal.toUpperCase().indexOf('HIVE') !== -1) {
          await this.getDataResourceInfo().then((result) => {
            // this.dataResourceNameOptions =  this.getList(arr,dataCentNameVal,"HIVE");
            if (
              this.dataResourceNameOptions &&
              this.dataResourceNameOptions.length > 0
            ) {
              // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
              dataCenterNum++
            } else {
              this.createTableDialogForm.dataResourceName = ''
            }
          })
          this.loadProjectName(this.createTableDialogForm.dataResourceName)
        }
      } else if (dataResourceTypeVal.toUpperCase().indexOf('HBASE') !== -1) {
        await this.getDataResourceInfo().then((result) => {
          // this.dataResourceNameOptions =  this.getList(arr,dataCentNameVal,"HBASE");
          if (
            this.dataResourceNameOptions &&
            this.dataResourceNameOptions.length > 0
          ) {
            // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
            dataCenterNum++
          } else {
            this.createTableDialogForm.dataResourceName = ''
          }
        })
        this.loadProjectName(this.createTableDialogForm.dataResourceName)
        this.esSplitTypeChange()
        this.createTableDialogForm.prestoMemo = this.dataInfoForm.dataSourceName
      } else if (dataResourceTypeVal === 'DATAHUB') {
        await this.getDataResourceInfo().then((result) => {
          // this.dataResourceNameOptions =  this.getList(arr,dataCentNameVal,"DATAHUB");
          if (
            this.dataResourceNameOptions &&
            this.dataResourceNameOptions.length > 0
          ) {
            // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
            dataCenterNum++
          } else {
            this.createTableDialogForm.dataResourceName = ''
          }
        })
        this.createTableDialogForm.projectName = ''
        this.createTableDialogForm.comment = this.dataInfoForm.dataSourceName
        this.loadProjectName(this.createTableDialogForm.dataResourceName)
      } else if (dataResourceTypeVal === 'CLICKHOUSE') {
        this.columnNameOptions = []
        this.objectFieldData.forEach((element) => {
          this.columnNameOptions.push(element.columnName)
        })
        await this.getDataResourceInfo().then((result) => {
          // this.dataResourceNameOptions =  this.getList(arr,dataCentNameVal,"CLICKHOUSE");
          if (
            this.dataResourceNameOptions &&
            this.dataResourceNameOptions.length > 0
          ) {
            // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
            dataCenterNum++
          } else {
            this.createTableDialogForm.dataResourceName = ''
          }
        })

        this.createTableDialogForm.projectName = ''
        this.createTableDialogForm.ckPartitionColumn = []
        this.createTableDialogForm.ckOrderByColumn = [
          { partitionType: 'column', partitionFunction: '', columnName: '' },
        ]
        this.createTableDialogForm.ckLifeCycle = ''
        this.createTableDialogForm.comment = this.dataInfoForm.dataSourceName
        this.loadProjectName(this.createTableDialogForm.dataResourceName)
      } else if (dataResourceTypeVal === 'ORACLE') {
        await this.getDataResourceInfo().then((result) => {
          if (
            this.dataResourceNameOptions &&
            this.dataResourceNameOptions.length > 0
          ) {
            // this.createTableDialogForm.dataResourceName = this.dataResourceNameOptions[0].value;
            dataCenterNum++
          } else {
            this.createTableDialogForm.dataResourceName = ''
          }
        })
        this.loadProjectName(this.createTableDialogForm.dataResourceName)
      }
      if (dataCenterNum === 0) {
        if (dataResourceTypeVal !== undefined) {
          this.$nextTick(() => {
            let dataCentNameLabel = this.$refs.dataCentName.selectedLabel
            if (dataResourceTypeVal === '') {
              this.$message.error(
                '在数据中心【' + dataCentNameLabel + '】请选择具体的数据源类型'
              )
            } else {
              this.$message.error(
                '数据中心【' +
                  dataCentNameLabel +
                  '】中没有' +
                  dataResourceTypeVal +
                  '类型的数据源'
              )
            }
          })
        }
      }
    },
    regionTypeChange() {
      let regionTypeValue = this.createTableDialogForm.regionType
      // 如果为 -1 表示 是无效分区 则 label要改成 无效分区 值设置为-1 且不可以修改
      if (regionTypeValue == '-1') {
        this.createTableDialogForm.regionCount = -1
        this.regionCountDisabled = true
      } else if (regionTypeValue == '3') {
      } else if (regionTypeValue == '1') {
        // 固定分区
        // 当选择固定分区时，生命周期要设置为0
        this.lifecycleDisabled = true
        this.createTableDialogForm.lifecycle = 0
      } else if (regionTypeValue == '2') {
        // 一天多个分区
      } else if (regionTypeValue == '0') {
        // 每天一个分区
        this.createTableDialogForm.regionCount = 1
        this.regionCountDisabled = true
      } else {
        this.$message.error('没有对应的分区类型的选择事件')
      }
    },
    /**
     * HBASE类型的ES索引改变
     */
    esSplitTypeChange() {
      let esSplitTypeValue = this.createTableDialogForm.esSplitType
      if (esSplitTypeValue == '0' || esSplitTypeValue == '1') {
        this.createTableDialogForm.esSplitCount = 1
        this.esSplitCountDisabled = true
      } else if (esSplitTypeValue == '-1') {
        this.createTableDialogForm.esSplitCount = -1
        this.esSplitCountDisabled = true
      }
      // 对于这个值变化  ES单索引分片数
      if (esSplitTypeValue == '-1') {
        this.createTableDialogForm.esShards = 0
      } else if (esSplitTypeValue == '3') {
        this.createTableDialogForm.esShards = 2
      } else {
        this.createTableDialogForm.esShards = ''
      }
    },
    /**
     * 1.7中 从左侧树数据中 获取数据源名称
     */
    getList(arr, dataCentNameVal, NAME) {
      let dataCentNameOptions = []
      for (var i = 0; i < arr.length; i++) {
        if (
          arr[i].pId === dataCentNameVal &&
          arr[i].name.split('(')[0].toUpperCase() === NAME
        ) {
          for (var j = 0; j < arr.length; j++) {
            if (arr[j].pId === arr[i].id) {
              dataCentNameOptions.push(arr[j])
            }
          }
          break
        }
      }
      return dataCentNameOptions
    },
    /**
     * 根据数据源名称获取项目空间名称
     */
    loadProjectName(dataId) {
      if (!dataId) {
        return
      }
      let params = {
        dataId: this.createTableDialogForm.dataResourceName,
      }
      return new Promise((resolve, reject) => {
        getSchemaApproved(params)
          .then((response) => {
            resolve(response)
            let projectList = response.data
            if (!projectList || projectList.length === 0) {
              this.createTableDialogForm.projectName = ''
              this.projectNameOptions = []
              this.$message.error('通过审批的项目名为空，请去数据仓库页面查看')
            } else {
              this.projectNameOptions = projectList
              this.createTableDialogForm.projectName = ''
              if (
                this.projectNameOptions &&
                this.projectNameOptions.length > 0
              ) {
                this.createTableDialogForm.projectName =
                  this.projectNameOptions[0]
              }
            }
          })
          .catch((error) => {
            this.createTableDialogForm.projectName = ''
            this.projectNameOptions = []
            reject(error)
          })
      })
    },
    // 导入
    importField() {
      this.importDialogVisible = true
    },
    // 导入弹框关闭
    closeImportDialog() {
      this.importDialogVisible = false
      this.uploadSetting = [1]
      this.fileList = []
      this.uploadFileName = ''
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
    // 选择文件
    uploadChange(file, fileList) {
      let fileName = file.name
      if (!fileName.endsWith('xls') && !fileName.endsWith('xlsx')) {
        this.sendMessage('只支持"xls、xlsx"类型文件上传', 'warning')
        fileList = []
        this.fileList = []
        return false
      } else {
        this.uploadFileName = fileName
        this.fileList = fileList.length > 0 ? [file.raw] : []
      }
    },
    // 重选文件
    uploadExceed(files, fileList) {
      this.$set(fileList[0], 'raw', files[0])
      this.$set(fileList[0], 'name', files[0].name)
      this.$refs['fieldUpload'].clearFiles()
      this.$refs['fieldUpload'].handleStart(files[0])
    },
    // 取消
    cancelImportDialog() {
      this.importDialogVisible = false
      this.uploadFileName = ''
      this.fileList = []
      this.uploadSetting = [1]
    },
    uploadFile() {
      if (this.fileList.length == 0) {
        this.sendMessage('请选择要上传的文件', 'warning')
        return
      }
      let formData = new FormData()
      formData.append('multipartFile', this.fileList[0])
      // 默认字段信息
      formData.append('type', 1)
      this.loadingStructure = true
      return new Promise((resolve, reject) => {
        uploadFile(formData)
          .then((response) => {
            resolve(response)
            this.loadingStructure = false
            this.sendMessage('导入成功', 'success')
            this.closeImportDialog()

            const arr = response.data || []
            const len = this.objectFieldData.length
            const brr = arr.map((item, index) => {
              return {
                ...item,
                recno: len + index + 1,
              }
            })
            this.objectFieldData = this.objectFieldData.concat(brr)
            this.objectFieldData.forEach((item) => {
              this.$set(item, 'sjlygcfl', 0)
            })
          })
          .catch((error) => {
            this.loadingStructure = false
            reject(error)
          })
      })
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    /** 新增公共字段 */
    addCommonColumn() {
      let self = this
      if (this.buttonDisabled == true) {
        return
      }
      this.checkIsEdit(() => {
        return new Promise((resolve, reject) => {
          getCommonColumn(JSON.stringify(this.objectFieldData))
            .then((response) => {
              resolve(response)
              let needColumnList = response.data

              if (needColumnList !== null && needColumnList.length > 0) {
                needColumnList.forEach(function (value) {
                  self.objectFieldData.push(value)
                })
                self.pager.total = self.objectFieldData.length
                self.$message.success('获取公共字段信息成功')
              } else {
                self.$message.warning('公共字段已经存在')
              }
            })
            .catch((error) => {
              reject(error)
            })
        })
      })
    },
    beforeDelete() {
      this.checkIsEdit(() => {
        if (this.multipleSelection.length <= 0) {
          this.$message.warning('请至少选择一条数据进行操作')
          return
        }
        this.$confirm('是否删除当前选中的记录?', '删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'error',
        })
          .then(() => {
            this.deleteObjectField()
          })
          .catch((err) => {
            console.log(err)
            this.$message({
              type: 'info',
              message: '已取消删除',
            })
          })
      })
    },
    deleteObjectField() {
      for (let i = 0; i < this.multipleSelection.length; i++) {
        // recno 序号
        let recno = this.multipleSelection[i].recno
        // 改成这个是唯一的
        let columnName = this.multipleSelection[i].columnName.toLowerCase()
        //  删除前端全局变量中的值
        let deleteI = null
        for (let j = 0; j < this.objectFieldData.length; j++) {
          let value = this.objectFieldData[j]
          if (
            value.recno === recno &&
            value.columnName.toLowerCase() === columnName
          ) {
            deleteI = j
            break
          }
        }
        if (deleteI === null) {
          this.$message.error('没有找到要删除的数据，删除失败')
        } else {
          console.log(deleteI)
          this.objectFieldData.splice(deleteI, 1)
        }
      }
      for (let j = 0; j < this.objectFieldData.length; j++) {
        this.objectFieldData[j].recno = j + 1
        if (this.objectFieldData[j].updateStatus === 0) {
          this.objectFieldData[j].updateStatus = 2
        }
      }
      this.pager.pageNo = 1
      this.pager.total = this.objectFieldData.length
      //this.$refs.baseTable.clearAllCondition();
      // 组件内清空用户的选择数据的方法
      this.$refs.baseTable._clearSelection()
    },
    rowdbClick(row) {
      this.multipleSelection = []
      this.multipleSelection.push(row)
      this.addOrUpdateObjectField('edit')
    },

    /** 新增字段 */
    addOrUpdateObjectField(type) {
      let _this = this
      if (this.buttonDisabled == true) {
        return
      }
      this.getFieldSecurityLevelList('')
      this.checkIsEdit(() => {
        this.showOtherParamer = false
        if (type == 'add') {
          this.fieldDialogVisible = true
          _this.$nextTick(() => {
            console.log(this.fieldDialogForm)
            _this.$refs.fieldDialogForm.resetFields()
            this.fieldDialogForm.fieldClassArr = []
            this.securityLevelDefault()
          })

          this.fieldTitle = '新增字段'
          this.columnNameDisabeld = false
          this.fieldNameDisabled = false
          this.fieldIdDisabled = false
          this.determinerDisabled = false
          // this.fieldChineseNameDisabled = true;
          // this.fieldTypeDisabled = true;
          // this.fieldLenDisabled = true;// 字段长度
          this.defaultValueDisabled = true // 字段默认值
          this.fieldDescribeDisabled = true // 字段描述
          this.addUpdateColumn = 'add'
          this.partitionRecnoOptions.forEach((element) => {
            if (
              element.label == '一级分区列' ||
              element.label == '二级分区列'
            ) {
              element.disabled = true
            }
          })
        } else if (type == 'edit') {
          this.fieldTitle = '编辑字段'
          if (
            this.multipleSelection.length <= 0 ||
            this.multipleSelection.length > 1
          ) {
            this.$message.warning('请选择一条数据进行编辑!')
            return
          }
          this.fieldDialogVisible = true
          console.log('状态===>', this.oldStorageTableStatus)
          if (
            '停用' === this.oldStorageTableStatus ||
            '未发布' === this.oldStorageTableStatus
          ) {
            this.determinerDisabled = false
          } else if (this.checkIsNull(this.dataInfoForm.tableId)) {
            this.determinerDisabled = false
          } else if (!this.checkIsNull(this.dataInfoForm.tableId)) {
            this.searchCountObjectBySourceId(this.dataInfoForm.tableId)
          } else {
            this.determinerDisabled = true
          }

          if (!(this.oldStorageTableStatus.indexOf('已发布') != -1)) {
            this.determinerDisabled = false
            this.fieldNameDisabled = false
            this.columnNameDisabeld = false
            this.fieldIdDisabled = false
          } else {
            this.fieldNameDisabled = true
            this.columnNameDisabeld = true
            this.fieldIdDisabled = true
            this.determinerDisabled = true
          }

          this.addUpdateColumn = 'edit'
          this.$nextTick(() => {
            this.fieldDialogForm = { ...this.multipleSelection[0] }
            this.fieldDialogForm.gadsjFieldId =
              this.multipleSelection[0].gadsjFieldId

            const isNullItem = this.checkIsNull(
              this.multipleSelection[0].partitionRecno
            )

            this.fieldDialogForm.partitionRecno = isNullItem
              ? '0'
              : this.multipleSelection[0].partitionRecno + ''

            this.editColumnname = this.$deepcopy(
              this.fieldDialogForm.columnName
            )
            if (!this.checkIsNull(this.multipleSelection[0].determinerId)) {
              this.$set(
                this.fieldDialogForm,
                'fieldDeterminer',
                this.multipleSelection[0].determinerId
              )
            }
            if (
              !this.checkIsNull(this.multipleSelection[0].fieldId) &&
              this.multipleSelection[0].fieldId.indexOf('unknown_') !== -1
            ) {
              this.fieldDialogForm.fieldId = ''
            } else {
              this.fieldDialogForm.fieldId = this.multipleSelection[0].fieldId
            }
            this.fieldDialogForm.fieldClassId =
              this.multipleSelection[0].fieldClassId

            this.fieldDialogForm.md5IndexStatus =
              this.multipleSelection[0].md5Index >= 1 ? true : false
            this.fieldDialogForm.clustRecnoStatus =
              this.multipleSelection[0].clustRecno >= 1 ? true : false
            this.fieldDialogForm.pkRecnoStatus =
              this.multipleSelection[0].pkRecno >= 1 ? true : false
            if (this.fieldDialogForm.pkRecnoStatus) {
              if (this.fieldDialogForm.fieldName.trim().toUpperCase() == 'DT') {
                this.partitionRecnoOptions.forEach((element) => {
                  element.disabled = false
                  if (element.label == '一级分区列') {
                    element.disabled = true
                  }
                })
              } else {
                this.partitionRecnoOptions.forEach((element) => {
                  element.disabled = false
                  if (element.label == '二级分区列') {
                    element.disabled = true
                  }
                })
              }
            } else {
              this.partitionRecnoOptions.forEach((element) => {
                element.disabled = false
                if (
                  element.label == '二级分区列' ||
                  element.label == '一级分区列'
                ) {
                  element.disabled = true
                }
              })
            }
          })
        }
      })
    },
    checkIsNumber(temp) {
      var re = new RegExp('^[0-9]*$')
      if (re.test(temp)) return true
      return false
    },
    inputVal() {
      let searchVal = this.searchVal.trim().toLowerCase()
      if (this.needValue == '' && searchVal !== '') {
        this.$message.error('请选择具体的字段信息')
        return
      }
      if (this.needValue != '' && searchVal == '') {
        this.$message.error('请输入要搜索的内容信息')
        return
      }
      this.$refs.baseTable.clearAllCondition()
      let tableData = this.resultTable
      let serachColumnList = []
      let self = this
      if (searchVal !== '') {
        if (this.needValue.length !== 0) {
          tableData.forEach(function (data) {
            for (let num = 0; num < self.needValue.length; num++) {
              let column = self.needValue[num]
              let rowData =
                data[column] === null ? '' : data[column].trim().toLowerCase()
              if (rowData.indexOf(searchVal) !== -1) {
                serachColumnList.push(data)
                break
              }
            }
          })
          this.filterChangeFlag = true
          this.filterTableFieldData = serachColumnList
          //self.objectFieldData = serachColumnList;
        }
      } else {
        this.filterChangeFlag = false
        this.filterTableFieldData = this.resultTable
        //this.objectFieldData = this.resultTable;
      }
      this.pager.pageNo = 1
      //this.pager.total = this.objectFieldData.length;
      this.pager.total = this.filterChangeFlag
        ? this.filterTableFieldData.length
        : this.objectFieldData.length
    },
    /** 获取大数据类型 */
    getDataBaseType() {
      getDataBaseType()
        .then((response) => {
          let data = response.data

          this.dataBaseType = data
          if ('huaweiyun' === data.toLowerCase()) {
            this.isShowLable = false
            this.odpsPattitionLable = 'hive的分区列：'
            this.columnNameStateOptions = [
              {
                label: '不可用',
                value: 0,
              },
              {
                label: '可用',
                value: 1,
              },
              {
                label: '临时可用',
                value: 2,
              },
            ]
          } else {
            this.isShowLable = true
            this.odpsPattitionLable = 'ODPS的分区列：'
          }
        })
        .catch((error) => {})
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

    /**根据数据分级获取字段定义的数据安全分级 */
    getFieldSecurityLevelList(val) {
      console.log('获取安全分级的参数====', val)
      if (this.checkIsNull(val)) {
        return
      }
      let param = { codeId: val }
      return new Promise((resolve, reject) => {
        getFieldSecurityLevel(param)
          .then((response) => {
            resolve(response)
            this.securityLevelOptions = response.data
            this.securityLevelListDisabled(this.dataInfoForm.dataLevel)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 安全级别禁用选项处理
    securityLevelListDisabled(dataLevel) {
      if (dataLevel === '01') {
        this.securityLevelOptions.forEach((item) => {
          let flag = item.value == '01' ? false : true
          this.$set(item, 'disabled', flag)
        })
      }
      if (dataLevel === '02') {
        this.securityLevelOptions.forEach((item) => {
          let flag =
            item.value == '01' || item.value == '02' || item.value == '03'
              ? false
              : true
          this.$set(item, 'disabled', flag)
        })
      }
      if (dataLevel === '03') {
        this.securityLevelOptions.forEach((item) => {
          let flag = item.value == '07' || item.value == '08' ? true : false
          this.$set(item, 'disabled', flag)
        })
      }
      if (dataLevel === '04') {
        this.securityLevelOptions.forEach((item) => {
          this.$set(item, 'disabled', false)
        })
      }
      this.securityLevelDefault()
    },
    securityLevelDefault() {
      this.objectFieldData.forEach((item) => {
        if (this.checkIsNull(item.securityLevel))
          this.$set(item, 'securityLevel', '01')
      })
      if (this.checkIsNull(this.fieldDialogForm.securityLevel))
        this.fieldDialogForm.securityLevel = '01'
    },

    //输入限定词返回限定词名称列表
    determinerRemoteMethods(query) {
      console.log(query)
      let params = {
        searchName: query,
      }
      this.determinerLoading = true
      return new Promise((resolve, reject) => {
        getDeterminerNameList(params)
          .then((response) => {
            resolve(response)
            this.determinerLoading = false
            this.fieldDeterminerOptions = response.data
          })
          .catch((error) => {
            this.determinerLoading = false
            reject(error)
          })
      })
    },
    remoteMethods(query, type) {
      let params = {
        type: type,
        condition: query,
      }
      this.fieldIdLoading = true
      return new Promise((resolve, reject) => {
        getCreateAddColumnModel(params)
          .then((response) => {
            resolve(response)
            if (type == 'fieldId') {
              this.fieldIdOptions = response.data
            } else {
              this.fieldNameOptions = response.data
            }
            this.fieldIdLoading = false
          })
          .catch((error) => {
            this.fieldIdLoading = false
            reject(error)
          })
      })
    },
    closeFieldDialog() {
      this.fieldDialogVisible = false
      this.$refs.fieldDialogForm.resetFields()
    },
    submitFieldForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let obj = this.$deepcopy(this.fieldDialogForm)
          if (obj.pkRecnoStatus) {
            obj.pkRecno = 1
          } else {
            obj.pkRecno = 0
          }
          // obj.sensitivityLevelCh = this.$refs.sensitivityLevelForm.selectedLabel;
          obj.securityLevelCh = this.$refs.securityLevelForm.selectedLabel
          obj.objectId = this.dataInfoForm.objectId
          if (this.checkIsNull(this.fieldDialogForm.fieldDeterminer)) {
            obj.determinerId = ''
            console.log(obj.determinerId)
          } else {
            obj.determinerId = this.fieldDialogForm.fieldDeterminer
          }
          if (
            obj.odpsPattition === '1' &&
            obj.partitionRecno === '' &&
            dataBaseType === 'huaweiyun'
          ) {
            obj.partitionRecno = '1'
          }
          if (obj.partitionRecno === '1') {
            for (var i = 0; i < this.objectFieldData.length; i++) {
              if (
                (this.objectFieldData[i].partitionRecno === '1' ||
                  this.objectFieldData[i].partitionRecno === 1) &&
                !this.checkIsNull(this.objectFieldData[i].partitionRecno) &&
                this.objectFieldData[i].columnName.toLowerCase() !==
                  obj.columnName.toLowerCase()
              ) {
                this.$message.error('ADS的一级分区列只能存在一个')
                return
              }
            }
          }
          let flag = false
          let data = {
            fieldId: obj.fieldId,
            fieldName: obj.fieldName,
          }
          this.getIsExitsFiledMessageHandle(data).then((result) => {
            if (result.status == 1) {
              flag = false
            } else {
              flag = true
            }
          })
          if (flag) {
            return
          }
          if (this.addUpdateColumn == 'add') {
            for (let i = 0; i < this.objectFieldData.length; i++) {
              if (
                this.objectFieldData[i].columnName.toLowerCase() ===
                obj.columnName.toLowerCase()
              ) {
                this.$message.error('建表字段已经存在，不能保存，请修改')
                return
              } else if (
                !this.checkIsNull(this.objectFieldData[i].fieldId) &&
                this.objectFieldData[i].fieldId.toLowerCase() ===
                  obj.fieldId.toLowerCase() &&
                this.checkIsNull(obj.determinerId)
              ) {
                this.$message.error('元素编码已经存在，不能保存，请添加限定词')
                return
              } else if (
                this.objectFieldData[i].determinerId === obj.determinerId &&
                // && this.objectFieldData[i].columnName.toLowerCase() === obj.columnName.toLowerCase()
                this.objectFieldData[i].gadsjFieldId.toLowerCase() ===
                  obj.gadsjFieldId.toLowerCase()
              ) {
                this.$message.error(
                  '元素编码与该限定词已存在，不能保存，请更换限定词'
                )
                return
              }
              if (
                obj.columnName.toUpperCase() !==
                this.objectFieldData[i].columnName.toUpperCase()
              ) {
                if (
                  !this.checkIsNull(obj.determinerId) &&
                  obj.fieldId.indexOf('_') === -1
                ) {
                  obj.fieldId = obj.determinerId + '_' + obj.fieldId
                  if (obj.fieldId === this.objectFieldData[i].fieldId) {
                    this.$message.error(
                      '该数据元和限定词的组合已存在，不能保存，请更换限定词'
                    )
                    return
                  }
                }
              }
            }
            obj.updateStatus = 1
            let recno = 0
            this.objectFieldData.forEach(function (value) {
              if (value.recno >= recno) {
                recno = value.recno + 1
              }
            })
            obj.recno = recno
            this.objectFieldData.push(obj)
          } else {
            for (let i = 0; i < this.objectFieldData.length; i++) {
              if (
                this.objectFieldData[i].columnName.toUpperCase() ===
                obj.columnName.toUpperCase()
              ) {
                continue
              } else if (
                obj.determinerId +
                  '_' +
                  obj.gadsjFieldId +
                  '_' +
                  obj.columnName.toUpperCase() ===
                  this.objectFieldData[i].determinerId +
                    '_' +
                    this.objectFieldData[i].gadsjFieldId +
                    '_' +
                    this.objectFieldData[i].columnName.toUpperCase() &&
                !this.determinerDisabled
              ) {
                this.$message.error('存在相同的数据元，请添加或更换限定词')
                return
              }

              if (
                obj.columnName.toUpperCase() !==
                this.objectFieldData[i].columnName.toUpperCase()
              ) {
                if (
                  !this.checkIsNull(obj.determinerId) &&
                  obj.fieldId.indexOf('_') !== -1
                ) {
                  if (obj.updateStatus === 1) {
                    let orgfieldId = obj.fieldId.substring(
                      obj.fieldId.indexOf('_') + 1
                    )
                    obj.fieldId = obj.determinerId + '_' + orgfieldId
                  }
                  if (
                    obj.fieldId.toUpperCase() ===
                      this.objectFieldData[i].fieldId.toUpperCase() &&
                    !this.determinerDisabled
                  ) {
                    this.$message.error(
                      '该数据元[' +
                        obj.columnName.toUpperCase() +
                        ']和限定词' +
                        obj.determinerId +
                        '的组合已存在，不能保存，请更换限定词'
                    )
                    return
                  }
                }
              }

              if (
                obj.columnName.toUpperCase() !==
                this.objectFieldData[i].columnName.toUpperCase()
              ) {
                if (
                  !this.checkIsNull(obj.determinerId) &&
                  obj.fieldId.indexOf('_') === -1
                ) {
                  if (obj.updateStatus === 1) {
                    obj.fieldId = obj.determinerId + '_' + obj.fieldId
                  }
                  if (
                    obj.fieldId.toUpperCase() ===
                      this.objectFieldData[i].fieldId.toUpperCase() &&
                    !this.determinerDisabled
                  ) {
                    this.$message.error(
                      '该数据元[' +
                        obj.columnName.toUpperCase() +
                        ']和限定词' +
                        obj.determinerId +
                        '的组合已存在，不能保存，请更换限定词'
                    )
                    return
                  }
                }
              }
            }

            if (obj.updateStatus !== 1) {
              obj.updateStatus = 2
            }
            for (let i = 0; i < this.objectFieldData.length; i++) {
              let value = this.objectFieldData[i]
              if (
                value.columnName.toLowerCase() ===
                this.editColumnname.toLowerCase()
              ) {
                obj.recno = value.recno
                obj.fieldType = this.fieldDialogForm.fieldType
                this.$set(this.objectFieldData, i, obj)
              }
            }
          }
          this.pager.total = this.objectFieldData.length
          this.fieldDialogVisible = false
          this.$refs.baseTable.clearAllCondition()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 拼接fieldId
    createFieldId(determinerId, gadsjFieldId) {
      return determinerId + '_' + gadsjFieldId
    },

    getIsExitsFiledMessageHandle(params) {
      return new Promise((resolve, reject) => {
        getIsExitsFiledMessage(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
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
    handleSizeChange() {},
    handleCurrentChange() {},
    filterChange(filter) {
      //let tableData = this.resultTable;
      let tableData = this.objectFieldData
      let filters = this.allFilters
      for (let key in filter) {
        filters[key] = filter[key]
      }
      if (Array.isArray(filters.isIndex)) {
        if (filters.isIndex.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.isIndex.indexOf(item.isIndex) > -1
          )
        }
      }
      if (Array.isArray(filters.needValue)) {
        if (filters.needValue.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.needValue.indexOf(item.needValue) > -1
          )
        }
      }
      if (Array.isArray(filters.fieldSourceType)) {
        if (filters.fieldSourceType.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.fieldSourceType.indexOf(item.fieldSourceType) > -1
          )
        }
      }
      if (Array.isArray(filters.sjlygcfl)) {
        if (filters.sjlygcfl.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.sjlygcfl.indexOf(item.sjlygcfl) > -1
          )
        }
      }
      if (Array.isArray(filters.partitionRecno)) {
        if (filters.partitionRecno.length !== 0) {
          tableData = tableData.filter((item) => {
            if (filters.partitionRecno.indexOf(null) > -1) {
              return item.partitionRecno == 0 || item.partitionRecno == ''
            } else {
              return filters.partitionRecno.indexOf(item.partitionRecno) > -1
            }
          })
        }
      }

      let flag = false
      for (var key in filters) {
        if (filters[key].length) flag = true
      }
      this.filterChangeFlag = flag

      this.pager.pageNo = 1
      // this.objectFieldData = tableData;
      this.filterTableFieldData = tableData
      this.pager.total = tableData.length
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    getOrtherPageUrlHandle(pageNum) {
      let data = {
        pageNum: pageNum,
      }
      getOrtherPageUrl(data)
        .then((response) => {
          /** 数据接入 */
          let title = response.data.title
          let dataGovernaceWeb = response.data.dataGovernaceUrl
          let judmpUrl = ''
          if (pageNum == 3) {
            let outTableName = this.dataInfoForm.tableId
            let outSysChiName = this.dataInfoForm.codeTextCh
            let outSourceSystem = this.dataInfoForm.codeTextTd
            this.g_dataGovernaceWeb = dataGovernaceWeb
            this.g_pageUrl = response.data.pageUrl
            console.log(this.resourceShipData)
            let flageNum = 0
            if (this.resourceShipData.length > 1) {
              this.relationSelectEtlOptions = []
              let obj = {}
              this.resourceShipData.forEach((element) => {
                if (!this.checkIsNull(element.dataId)) {
                  flageNum = flageNum + 1
                  obj = {
                    label: element.dataSourceName,
                    value: element.sourceSystem + '|' + element.sourceProtocol,
                  }
                  this.relationSelectEtlOptions.push(obj)
                }
              })

              if (flageNum > 0) {
                this.$message.error('存在多个来源关系，请选择具体的来源信息')
                this.jumpRelationEtlVisable = true
              } else {
                this.$message.error(
                  '该表的所有来源关系中没有一种关系来自数据仓库,来源协议为空'
                )
                judmpUrl =
                  response.data.pageUrl +
                  '?tableId=&dataId=&centerId=&inTableName=&inSourceProtocol=&inSourceFirmCode=&outTableName=' +
                  outTableName +
                  '&outSysChiName=' +
                  outSysChiName +
                  '&outSourceSystem=' +
                  outSourceSystem
                window.open(
                  dataGovernaceWeb +
                    '?src=' +
                    encodeURIComponent(judmpUrl) +
                    '&title=' +
                    title,
                  '_blank'
                )
              }
            } else if (this.resourceShipData.length == 1) {
              let dataId = this.resourceShipData[0].dataId
              let tableId = this.resourceShipData[0].tableId
              let centerId = this.resourceShipData[0].centerId
              if (!this.checkIsNull(dataId)) {
                judmpUrl =
                  response.data.pageUrl +
                  '?tableId=' +
                  tableId +
                  '&dataId=' +
                  dataId +
                  '&centerId=' +
                  centerId +
                  '&inTableName=' +
                  this.resourceShipData[0].sourceSystem +
                  '&inSourceProtocol=' +
                  this.resourceShipData[0].sourceProtocol +
                  '&inSourceFirmCode=' +
                  this.resourceShipData[0].sourceFirm +
                  '&outTableName=' +
                  outTableName +
                  '&outSysChiName=' +
                  outSysChiName +
                  '&outSourceSystem=' +
                  outSourceSystem
              } else {
                this.$message.error(
                  '该表的所有来源关系中没有一种关系来自数据仓库,来源协议为空'
                )
                judmpUrl =
                  response.data.pageUrl +
                  '?tableId=&dataId=&centerId=&inTableName=&inSourceProtocol=&inSourceFirmCode=&outTableName=' +
                  outTableName +
                  '&outSysChiName=' +
                  outSysChiName +
                  '&outSourceSystem=' +
                  outSourceSystem
              }
              window.open(
                dataGovernaceWeb +
                  '?src=' +
                  encodeURIComponent(judmpUrl) +
                  '&title=' +
                  title,
                '_blank'
              )
            } else {
              this.$message.error(
                '该表的所有来源关系中没有一种关系来自数据仓库,来源协议为空'
              )
              judmpUrl =
                response.data.pageUrl +
                '?tableId=&dataId=&inTableName=&centerId=&inSourceProtocol=&inSourceFirmCode=&outTableName=' +
                outTableName +
                '&outSysChiName=' +
                outSysChiName +
                '&outSourceSystem=' +
                outSourceSystem
              window.open(
                dataGovernaceWeb +
                  '?src=' +
                  encodeURIComponent(judmpUrl) +
                  '&title=' +
                  title,
                '_blank'
              )
            }
          } else if (pageNum == 2) {
            let tableId = this.dataInfoForm.tableId
            // 来源表协议信息
            let sourceId = ''
            let sourceRelationList = this.resourceShipData
            if (sourceRelationList.length > 1) {
              this.relationSelectOptions = []
              let soObj = {}
              sourceRelationList.forEach(function (value) {
                soObj = {
                  label: value.dataSourceName,
                  value: value.sourceSystem,
                }
                this.relationSelectOptions.push(soObj)
              })
              this.jumpRelationVisable = true
              this.$message.error('存在多个来源关系，请选择具体的数据来源')
            } else if (sourceRelationList.length == 1) {
              sourceId = sourceRelationList[0].sourceSystem
              this.jumpToProcessingPage(tableId, sourceId)
            } else {
              this.jumpToProcessingPage(tableId, '')
            }
          }

          this.isGoToVisible = false
        })
        .catch((error) => {})
    },
    addRelationJumpEtl() {
      let sourceRelationList = this.resourceShipData
      let outTableName = this.dataInfoForm.tableId
      let outSysChiName = this.dataInfoForm.codeTextCh
      let outSourceSystem = this.dataInfoForm.codeTextTd
      var sourceId = this.relationSelectEtlValue
      let flagNum = 0
      sourceRelationList.forEach(function (value) {
        if (value.sourceSystem + '|' + value.sourceProtocol === sourceId) {
          let dataId = value.dataId
          let tableId = value.tableId
          let centerId = value.centerId
          let judmpUrl =
            this.g_pageUrl +
            '?tableId=' +
            tableId +
            '&dataId=' +
            dataId +
            '&centerId=' +
            centerId +
            '&inTableName=' +
            value.sourceSystem +
            '&inSourceProtocol=' +
            value.sourceProtocol +
            '&inSourceFirmCode=' +
            value.sourceFirm +
            '&outTableName=' +
            outTableName +
            '&outSysChiName=' +
            outSysChiName +
            '&outSourceSystem=' +
            outSourceSystem
          window.open(
            this.g_dataGovernaceWeb +
              '?src=' +
              encodeURIComponent(judmpUrl) +
              '&title=新增任务',
            '_blank'
          )
          flagNum = 1
        }
      })
      if (flagNum === 0) {
        this.$message.error('未能获取到来源关系，请刷新页面')
      }
      this.jumpRelationEtlVisable = false
    },
    addRelationJump() {
      let tableId = this.dataInfoForm.tableId
      let sourceId = this.relationSelectValue
      jumpToProcessingPage(tableId, sourceId)
      this.jumpRelationVisable = false
    },
    jumpToProcessingPage(tableId, sourceId) {
      let data = {
        tableId: tableId,
        sourceId: sourceId,
      }
      requestDataHandle(data)
        .then((response) => {
          let data = response.data

          if (data) {
            let dataGovernanceUrl = data[0]
            let url = data[1]
            window.open(
              dataGovernanceUrl +
                '?src=' +
                encodeURIComponent(url) +
                '&title=数据处理规则配置',
              '_blank'
            )
          }
        })
        .catch((error) => {})
    },
    jumpOrthePage(pageNum) {
      if (this.isChildEdit) {
        this.$message.warning('请先保存该数据')
        return
      }
      let objectId = this.dataInfoForm.objectId
      if (this.checkIsNull(objectId)) {
        this.$message.warning('请选择具体的标准表')
        return
      }
    },
    getJumpOrthePage() {
      getJumpOrthePage()
        .then((response) => {
          if (response.data == false) {
            // 无跳转到数据处理
            this.jumpOrthePageTwo = false
          }
        })
        .catch((error) => {
          reject(error)
        })
    },
  },
  mounted() {
    this.getGroupList()
    this.getDataBaseType() /** 获取大数据类型 */
    this.getAllFieldClassListHandle() /** 获取字段分类下拉菜单 */
    this.determinerRemoteMethods('')
    this.$bus.$on('getTableList', (data) => {
      data.forEach((element) => {
        if (element) this.targetObjectFieldData.push(element)
      })
      data.forEach((element) => {
        for (let i = 0; i < this.targetObjectFieldData.length; i++) {
          if (element.columnName === this.targetObjectFieldData[i].columnName) {
            continue
          }
          if (!this.checkIsNull(element.gadsjFieldId)) {
            if (
              element.gadsjFieldId !==
              this.targetObjectFieldData[i].gadsjFieldId
            ) {
              if (
                !this.checkIsNull(element.determinerId) &&
                element.fieldId.indexOf('_') === -1
              ) {
                element.fieldId = element.determinerId + '_' + element.fieldId
              }
            } else {
              this.$message.error(
                element.columnName +
                  '和' +
                  this.targetObjectFieldData[i].columnName +
                  '有相同的数据元和限定词，请添加后，去字段定义中修改'
              )
            }
          }
        }
        this.$set(element, 'gadsjFieldId', element.fieldId)
        this.objectFieldData.push(element)
      })
      this.pager.total = this.objectFieldData.length
    })
    this.$bus.$on('resourceShipData', (data) => {
      this.resourceShipData = data
    })
    // 获取ck建表字段的函数名称
    this.getSelectObjectByName('CLICKHOUSE_FUNCTION')
  },
  watch: {
    isEdit(newVal, oldVal) {
      this.isChildEdit = newVal
    },
    objectFieldList(newVal, oldVal) {
      this.objectFieldData = newVal
      this.pager.total = this.objectFieldData.length
    },
    objectFieldData(newVal, oldVal) {
      this.$bus.$emit('objectFieldList', newVal)
      this.$emit('giveList', newVal)
    },
    editButtonDisabled(newVal, oldVal) {
      if (newVal == true) {
        this.buttonDisabled = true
      }
    },
    dataInfoForm(newVal, oldVal) {
      let level = newVal.dataLevel
      this.getFieldSecurityLevelList(level)
      console.log(newVal)
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 250 + 'px'
    },
    // 字段定义表格数据
    currentFieldData() {
      return this.filterChangeFlag
        ? this.filterTableFieldData
        : this.objectFieldData
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.object-tab {
  padding: 10px 0;
  .handle-area {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .btn-group {
      border-radius: 4px;
      border: 1px solid $mainColor;
    }
  }
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
    .dialog-arrow {
      width: 16px;
      height: 16px;
      cursor: pointer;
      display: inline-block;
      text-align: center;
      line-height: 16px;
    }
  }
  .form-content {
    width: 90%;
    margin: 0 auto;
  }
  .my-dialog-import .handle-btns {
    padding: 0px 0px 15px 0px;
    .handle-btn {
      width: 90px;
    }
  }
  .import-title {
    color: $mainColor;
    display: inline-block;
    padding: 20px 0px 0px 20px;
  }
}

.isDisabled {
  cursor: not-allowed !important;
}
.trun-btn {
  border: 0;
  color: $mainColor;
  border-radius: 0;
  &:hover {
    @include transitionBg;
  }
  &:focus {
    @include transitionBg;
  }
}
.btn-group {
  border-radius: 2px;
  border: 1px solid $mainColor;
}
.row-handle-btn {
  color: $mainColor;
  cursor: pointer;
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
.clickHouseColumn {
  .el-button {
    border-color: $mainColor;
    font-size: 14px;
    margin-left: 5px;
  }
  button.el-button.el-button--default.el-button--small {
    color: $mainColor;
  }
}
</style>

<style lang="scss">
.object-tab {
  .handle-area {
    .search-wrap .el-input--small .el-input__inner {
      background-color: #efeff3;
    }
  }
  .el-table {
    color: #818590;
    font-size: 14px;
    /*.cell{*/
    /*  width: 110%;*/
    /*}*/
    .el-table__row {
      height: 40px;
    }
  }
  .el-dialog__body {
    padding: 0;
  }
  .el-input.is-disabled .el-input__inner {
    color: #606266;
  }
  .el-dialog {
    min-width: 560px;
  }
}
.popover-wrap {
  .el-button--mini {
    padding: 7px 8px;
  }
  .el-button + .el-button {
    margin-left: 5px;
  }
}
.hand-box {
  .el-textarea.is-disabled .el-textarea__inner {
    position: relative;
    overflow-y: auto;
    border-width: 1px;
    height: 150px;
    width: 100%;
    resize: none;
    color: #606266;
  }
}
.el-popover {
  min-width: 90px;
}
.el-icon-question {
  cursor: pointer;
}
.object-tab-import .my-dialog-import .el-dialog__wrapper .el-dialog {
  width: 700px;
  min-width: 700px;
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}
</style>
