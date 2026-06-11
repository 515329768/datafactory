<template>
  <div class="warehouse-data warehouse-data-ftp">
    <div class="content-div">
      <div class="content-left">
        <div class="search-div">
          <div class="input-div">
            <el-input
              class="el-input"
              @keyup.enter.native="getFileSystemTree"
              style="margin-left: 10px; width: 170px"
              v-model="searchName"
              placeholder="文件(夹)搜索"
              size="small"
              clearable
            >
              <template #prefix><el-icon><Search /></el-icon></template>
            </el-input>
            <el-icon><el-icon-refresh-left /></el-icon>
          </div>
        </div>
        <el-tree
          class="ftp-tree"
          ref="ftpTree"
          lazy
          :data="treeData"
          :load="getFileSystemTree"
          node-key="value"
          :default-expanded-keys="expandedList"
          @node-expand="nodeExpand"
          @node-collapse="nodeCollapse"
          v-loading="loadingTree"
          :props="defaultProps"
          :highlight-current="true"
          :expand-on-click-node="true"
          @node-click="handleNodeClick"
        >
          <template #default="{ node, data }">
            <span>
            <span v-if="data.type == 1" :title="node.label">
              <i
                v-if="node.label != '...'"
                :class="
                  data.isDetect == 2
                    ? 'tree-icon tree-icon-directory-detected'
                    : 'tree-icon tree-icon-directory'
                "
                style="width: 20px; height: 18px"
              ></i>
              {{ node.label }}
            </span>
            <span
              v-else
              :title="node.label"
              :class="data.isDetect == 2 ? 'mark-detected' : ''"
            >
              <i
                v-if="node.label != '...'"
                :class="
                  data.isDetect == 2
                    ? 'tree-icon tree-icon-file-detected'
                    : 'tree-icon tree-icon-file'
                "
                style="width: 14px; height: 16px"
              ></i>
              {{ node.label }}
            </span>
            </span>
          </template>
        </el-tree>
      </div>
      <div class="content-right">
        <div class="title-div">
          <span v-if="fileInfoVisible">文件信息</span>
          <span v-else>数据信息</span>
        </div>
        <div
          class="search-div"
          style="padding: 0 10px; margin: 12px 0px 8px 0px"
        >
          <div v-if="!fileInfoVisible" class="search-input-button">
            <el-input
              size="small"
              placeholder="模糊检索（数据名称）"
              style="width: 200px"
              @keyup.enter.native="query"
              v-model="dataName"
            >
              <template #prefix><el-icon><Search /></el-icon></template>
            </el-input>
            <el-button
              class="iconBtn"
              type="primary"
              size="small"
              @click="query"
            >
              <el-icon><Search /></el-icon>
            </el-button>
          </div>
          <div class="operate-div">
            <el-button
              v-if="!fileInfoVisible"
              size="small"
              plain
              @click="newData('tabOne')"
              :disabled="disabledAdd"
              ><el-icon><Plus /></el-icon>新增数据</el-button
            >
          </div>
          <div style="width: 100%" v-if="fileInfoVisible">
            <el-tabs v-model="tabShow">
              <el-tab-pane label="文件信息" name="tabOne"></el-tab-pane>
              <el-tab-pane label="数据信息" name="tabTwo"></el-tab-pane>
              <el-tab-pane label="数据结构" name="tabThree"></el-tab-pane>
              <el-tab-pane label="数据样例" name="tabFour"></el-tab-pane>
            </el-tabs>
          </div>
        </div>
        <div class="show-div" v-loading="loadingFileInfo">
          <div class="tab-zero-div" v-if="tabShow === 'tabZero'">
            <el-table
              class="table-lined"
              border
              ref="detectedInfoTable"
              :data="detectedList"
              tooltip-effect="light"
              :height="tableHeight"
              v-loading="loadingTable"
              @filter-change="filterChange"
            >
              <el-table-column
                type="index"
                align="center"
                label="序号"
                width="60"
              >
                <template #default="scope">
                  <span>{{
                    (currentPage - 1) * pageSize + scope.$index + 1
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column
                min-width="140"
                prop="dataNameCN"
                align="left"
                show-overflow-tooltip
                column-key="dataNameCN"
                label="数据名称"
              ></el-table-column>
              <el-table-column
                min-width="140"
                prop="parentName"
                align="left"
                show-overflow-tooltip
                column-key="parentName"
                label="文件目录"
              ></el-table-column>
              <el-table-column
                min-width="180"
                prop="wildcard"
                column-key="wildcard"
                align="left"
                show-overflow-tooltip
                label="文件名通配符"
              ></el-table-column>
              <el-table-column
                min-width="140"
                prop="isRecursion"
                column-key="isRecursion"
                align="left"
                show-overflow-tooltip
                label="递归子目录"
              >
                <template #default="scope">
                  <span v-if="scope.row.isRecursion == 2">是</span>
                  <span v-else>否</span>
                </template>
              </el-table-column>
              <el-table-column
                min-width="140"
                prop="detectedType"
                column-key="detectedType"
                :filters="[
                  { text: '未探查', value: '1' },
                  { text: '已探查', value: '2' },
                ]"
                align="left"
                show-overflow-tooltip
                label="数据探查"
              >
                <template #default="scope">
                  <span v-if="scope.row.detectedType == 2">已探查</span>
                  <span v-else>未探查</span>
                </template>
              </el-table-column>

              <el-table-column label="操作" width="120" align="center">
                <template #default="scope">
                  <el-icon :class="{ 'icon-op': !disabledEdit }"
                    title="编辑"
                    @click="detailEdit(scope.row)"
                  ><Edit /></el-icon>
                  <el-icon class="icon-op"
                    title="查看文件列表"
                    @click="readFile(scope.row)"
                  ><Document /></el-icon>
                  <el-icon v-if="!isDataExchange" class="icon-op"
                    title="数据探查"
                    @click="detect(scope.row)"
                    :disabled="disabledAdd"
                  ><View /></el-icon>
                </template>
              </el-table-column>
              <template #empty>
                <el-empty :image-size="300" :image="getImageUrl('@/assets/image/nodata.png')"></el-empty>
              </template>
            </el-table>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              style="text-align: right;margin:10px 0 0 0;"
              :current-page="currentPage"
              :page-size="pageSize"
              :page-sizes="pageSizes"
              :total="totalCount"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
          <div class="tab-one-div" v-if="tabShow === 'tabOne'">
            <el-row>
              <span class="info-label">文件名称：</span>
              <span class="info-value">{{ fileInfo.fileName }}</span>
            </el-row>
            <el-row>
              <span class="info-label">文件类型：</span>
              <span class="info-value">{{ fileInfo.fileFormat }}</span>
            </el-row>
            <el-row>
              <span class="info-label">文件大小：</span>
              <span class="info-value">
                {{
                  fileInfo.physicalSize
                    ? fileInfo.physicalSize + 'KB' : (fileInfo.physicalSizeByte ? fileInfo.physicalSizeByte
                      + 'Bytes' : '0KB')
                }}
              </span>
            </el-row>
            <el-row>
              <span class="info-label">文件路径：</span>
              <span class="info-value">{{ fileInfo.filePath }}</span>
            </el-row>
            <el-row>
              <span class="info-label">修改时间：</span>
              <span class="info-value">{{ fileInfo.lastDMLTime }}</span>
            </el-row>
          </div>
          <div class="tab-two-div" v-if="tabShow === 'tabTwo'">
            <div class="tab-empty-div" v-if="!isDetected">
              <p>该文件没有关联的数据信息，建议先新增数据！</p>
              <el-button
                size="small"
                @click="newData('tabOne')"
                ><el-icon><Plus /></el-icon>新增数据</el-button
              >
            </div>
            <div v-else>
              <div class="div-title mb-m">
                <span>数据信息</span>
              </div>
              <el-row>
                <span class="info-label">数据名称：</span>
                <span class="info-value">{{ fileInfo.tableNameCN }}</span>
              </el-row>
              <el-row>
                <span class="info-label">数据描述：</span>
                <span class="info-value">{{ fileInfo.comments }}</span>
              </el-row>
              <div class="div-title mb-m">
                <span>文件信息</span>
              </div>
              <el-row>
                <span class="info-label">文件目录：</span>
                <span class="info-value">{{ fileInfo.projectName }}</span>
              </el-row>
              <el-row>
                <span class="info-label">是否递归子目录：</span>
                <span class="info-value">{{ fileInfo.isRecursion == 2 ? '是' : '否' }}</span>
              </el-row>
              <el-row>
                <span class="info-label">文件名通配符：</span>
                <span class="info-value">{{ fileInfo.wildCard }}</span>
                <span class="span-read-file" title="查看文件列表">
                  <i class="icon-read-file" @click="readFileDetail(fileInfo)"></i>
                </span>
              </el-row>
              <div class="div-title mb-m">
                <span>数据格式</span>
              </div>
              <el-row>
                <span class="info-label">数据编码：</span>
                <span class="info-value">{{ fileInfo.encode }}</span>
              </el-row>
              <el-row>
                <span class="info-label">字段分隔符：</span>
                <span class="info-value">{{ fileInfo.separator }}</span>
              </el-row>
            </div>
          </div>
          <div class="tab-three-div" v-if="tabShow === 'tabThree'">
            <div class="tab-empty-div" v-if="!isDetected">
              <p>该文件没有关联的数据信息，建议先新增数据！</p>
              <el-button
                size="small"
                @click="newData('tabOne')"
                ><el-icon><Plus /></el-icon>新增数据</el-button
              >
            </div>
            <div v-else>
              <baseTable
                :frontPagination="true"
                :isIndex="true"
                :columns="dataStructureColumns"
                :data="dataStructure"
                :pager="dataStructurePager"
                :height="tableHeight"
              ></baseTable>
            </div>
          </div>
          <div class="tab-four-div" v-if="tabShow === 'tabFour'">
            <div
              v-if="!isDetected"
              :style="{
                maxHeight: dataSampleTableHeight,
                overflowY: 'auto',
              }"
            >
              <pre
                v-html="dataSample"
                style="font-family: 'consolas' !important; line-height: 20px"
              ></pre>
            </div>
            <div v-else>
              <baseTable
                :frontPagination="true"
                :columns="dataSampleColumns"
                :data="dataSample"
                :pager="dataSamplePager"
                :height="tableHeight"
              ></baseTable>
            </div>
          </div>
        </div>
      </div>
      <div class="clearfix"></div>
      <div class="dialog-common">
        <el-dialog
          :title="dialogTitle"
          @close="closeNewData()"
          v-model="newDataDialogVisible"
          :close-on-click-modal="false"
        >
          <div class="handle-btns">
            <el-tabs v-model="stepShow" @tab-click="stepShowChange(stepShow)">
              <el-tab-pane label="基本信息" name="stepOne"></el-tab-pane>
              <el-tab-pane label="数据结构" name="stepTwo"></el-tab-pane>
              <el-tab-pane label="数据样例" name="stepThree"></el-tab-pane>
            </el-tabs>
          </div>
          <div
            class="step-div"
            style="height: 558px"
            v-loading="loadingDataInfo"
          >
            <div class="step-one-div" v-show="stepShow === 'stepOne'">
              <el-form
                ref="baseInfoForm"
                size="small"
                :model="baseInfo"
                :rules="baseInfoRules"
              >
                <div class="div-title mb-m">
                  <span>数据信息</span>
                </div>
                <el-form-item style="display: none" prop="detectId">
                  <el-input
                    v-model="baseInfo.detectId"
                    style="display: none"
                  ></el-input>
                </el-form-item>
                <el-form-item style="display: none" prop="updateTime">
                  <el-input
                    v-model="baseInfo.updateTime"
                    style="display: none"
                  ></el-input>
                </el-form-item>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="数据名称"
                      :label-width="formLabelWidth"
                      prop="tableNameCN"
                    >
                      <el-input v-model="baseInfo.tableNameCN"></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="24">
                    <el-form-item
                      label="数据描述"
                      :label-width="formLabelWidth"
                      prop="comments"
                    >
                      <el-input
                        type="textarea"
                        rows="3"
                        v-model="baseInfo.comments"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <div class="div-title mb-m">
                  <span>文件信息</span>
                </div>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="文件目录"
                      :label-width="formLabelWidth"
                      prop="projectName"
                    >
                      <el-input
                        v-model="baseInfo.projectName"
                        @blur="getFileEncode($event)"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="递归子目录"
                      :label-width="formLabelWidth"
                      prop="isRecursion"
                    >
                      <el-switch
                        v-model="baseInfo.isRecursion"
                        :active-value="2"
                        :inactive-value="1"
                        @change="getFileEncode($event)"
                      ></el-switch>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="文件名通配符"
                      :label-width="formLabelWidth"
                      prop="wildCard"
                    >
                      <el-input
                        v-model="baseInfo.wildCard"
                        @blur="getFileEncode($event)"
                      ></el-input>

                      <el-popover
                        placement="right"
                        width="100"
                        trigger="hover"
                        content="XXX开头是XXX*；XXX结尾是*XXX；中间XXX是*XXX*"
                      >
                        <el-icon><el-icon-question /></el-icon>
                      </el-popover>
                    </el-form-item>
                  </el-col>
                  <span class="span-read-file" title="查看文件列表">
                    <i
                      class="icon-read-file"
                      @click="readFileDetail(baseInfo)"
                    ></i>
                  </span>
                </el-row>
                <div class="div-title mb-m">
                  <span>数据格式</span>
                </div>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="数据编码"
                      :label-width="formLabelWidth"
                      prop="encode"
                    >
                      <el-select
                        v-model="baseInfo.encode"
                        size="small"
                        placeholder="请选择数据编码"
                        style="width: 100%"
                      >
                        <el-option
                          v-for="(item, index) in encodeOptions"
                          :key="index"
                          :label="item"
                          :value="item"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12">
                    <el-form-item
                      label="字段分隔符"
                      :label-width="formLabelWidth"
                      prop="separator"
                    >
                      <el-select
                        v-model="baseInfo.separator"
                        size="small"
                        placeholder="请选择字段分隔符"
                        style="width: 100%"
                        @change="separatorChange"
                      >
                        <el-option label="Tab制表符" value="\t"></el-option>
                        <el-option label="逗号" value=","></el-option>
                        <el-option label="空格" value="\s"></el-option>
                        <el-option label="其他" value="其他"></el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col
                    v-if="
                      baseInfo.separator &&
                      baseInfo.separator != '\\t' &&
                      baseInfo.separator != ',' &&
                      baseInfo.separator != '\\s'
                    "
                    :span="12"
                  >
                    <el-form-item label label-width="0" prop="separatorOther">
                      <el-input
                        v-model="baseInfo.separatorOther"
                        style="width: 100px; margin-left: 10px"
                        size="small"
                        @input="($event) => separatorOtherChange($event)"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
            <div class="step-two-div" v-show="stepShow === 'stepTwo'">
              <div class="search-div">
                <div class="search-input-button">
                  <el-input
                    size="small"
                    placeholder="模糊搜索(字段名称/描述)"
                    style="width: 200px"
                    clearable
                    @keyup.enter.native="queryStructure"
                    v-model="queryName"
                  >
                    <template #prefix><el-icon><Search /></el-icon></template>
                  </el-input>
                  <el-button
                    class="iconBtn"
                    type="primary"
                    size="small"
                    @click="queryStructure"
                  >
                    <el-icon><Search /></el-icon>
                  </el-button>
                </div>
                <div class="operate-div">
                  <el-button
                    size="small"
                    plain
                    @click="getFieldFromFirstLine"
                    style="width: 125px"
                    >根据首行获取字段</el-button
                  >
                  <el-button
                    size="small"
                    plain
                    @click="importField"
                    style="width: 105px; margin-right: 20px"
                    >数据结构导入</el-button
                  >
                </div>
              </div>
              <div class="structure-div">
                <el-icon><el-icon-row-add /></el-icon>
                <el-icon><el-icon-row-delete /></el-icon>
                <el-form
                  :model="structureForm"
                  ref="structureForm"
                  :rules="structureForm.rules"
                  :show-message="true"
                >
                  <el-table
                    class="table-lined"
                    border
                    ref="structureTable"
                    :data="structureForm.structureList"
                    tooltip-effect="light"
                    size="small"
                    :row-class-name="tableRowClassName"
                    :highlight-current-row="isHightLight"
                    :height="detailTableHeight"
                    v-loading="loadingStructure"
                    @row-click="rowClick"
                  >
                    <el-table-column
                      type="index"
                      align="center"
                      label="序号"
                      width="60"
                    >
                      <template #default="scope">
                        <span>{{ scope.$index + 1 }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="fieldName"
                      align="center"
                      label="字段名称"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template #default="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.fieldName'"
                          :rules="structureForm.rules.fieldName"
                        >
                          <el-input
                            size="mini"
                            placeholder="请输入内容"
                            v-model="scope.row['fieldName']"
                            :validate-event="false"
                          ></el-input>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="comments"
                      align="center"
                      label="字段描述"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template #default="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.comments'"
                        >
                          <el-input
                            size="mini"
                            v-model="scope.row['comments']"
                          ></el-input>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="type"
                      align="center"
                      label="类型"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template #default="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.type'"
                          :rules="structureForm.rules.type"
                        >
                          <el-select
                            size="mini"
                            v-model="scope.row['type']"
                            :validate-event="false"
                            @change="fieldTypeChange(scope.row)"
                          >
                            <el-option
                              v-for="item in fieldTypeList"
                              :key="item.value"
                              :label="item.label"
                              :value="item.value"
                            ></el-option>
                          </el-select>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="fieldFormat"
                      align="center"
                      label="格式"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template #default="scope">
                        <el-form-item
                          :prop="
                            'structureList.' + scope.$index + '.fieldFormat'
                          "
                          :rules="structureForm.rules.fieldFormat"
                        >
                          <el-select
                            clearable
                            size="mini"
                            v-model="scope.row['fieldFormat']"
                            :validate-event="false"
                          >
                            <el-option
                              v-for="item in fieldFormatList[scope.$index]"
                              :key="item.value"
                              :label="item.label"
                              :value="item.value"
                            ></el-option>
                          </el-select>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="length"
                      align="center"
                      label="长度"
                      min-width="120"
                      show-overflow-tooltip
                    >
                      <template #default="scope">
                        <el-form-item
                          :prop="'structureList.' + scope.$index + '.length'"
                          :rules="structureForm.rules.length"
                        >
                          <el-input
                            size="mini"
                            placeholder="请输入内容"
                            v-model="scope.row['length']"
                            onkeypress="return(/^[0-9]*$/.test(String.fromCharCode(event.keyCode)))"
                            :validate-event="false"
                          ></el-input>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="nullAble"
                      align="center"
                      label="可为空"
                      width="65"
                      show-overflow-tooltip
                    >
                      <template #default="scope">
                        <span @click="stopProp">
                          <el-checkbox
                            size="mini"
                            v-model="scope.row['nullAble']"
                            :true-label="2"
                            :false-label="1"
                          ></el-checkbox>
                        </span>
                      </template>
                    </el-table-column>
                    <template #empty>
                      <el-empty
                        :image-size="300"
                        :image="getImageUrl('@/assets/image/nodata.png')"
                      ></el-empty>
                    </template>
                  </el-table>
                </el-form>
              </div>
            </div>
            <div class="step-three-div" v-if="stepShow === 'stepThree'">
              <baseTable
                v-loading="loadingSample"
                :frontPagination="true"
                :columns="sampleColumns"
                :data="sampleList"
                :pager="samplePager"
                :height="detailTableHeight"
              ></baseTable>

              <el-button @click="exportSampleData" v-if="sampleList.length > 0"
                >导出</el-button
              >
            </div>
          </div>
          <template #footer><div class="dialog-footer">
            <el-button size="small" @click="closeNewData()">取 消</el-button>
            <el-button
              size="small"
              type="primary"
              @click="lastStep()"
              v-if="stepShow != 'stepOne'"
              >上一步</el-button
            >
            <el-button
              size="small"
              type="primary"
              @click="nextStep()"
              v-if="stepShow != 'stepThree'"
              >下一步</el-button
            >
            <el-button
              size="small"
              type="primary"
              @click="submitForm()"
              v-if="stepShow === 'stepThree'"
            >
              提 交
            </el-button>
          </div></template>
        </el-dialog>
      </div>
      <div class="dialog-common">
        <el-dialog
          title="提示"
          @click="closeImportDialog"
          v-model="importDialogVisible"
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
                style="width: 320px"
              ></el-input>
            </el-col>
            <el-col :span="12">
              <el-upload
                ref="fieldUpload"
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
                <template #trigger><el-button
 type="primary"
 size="small"
 style="width: 80px"
>打开</el-button
                ></template>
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
          <template #footer><div class="dialog-footer">
            <el-button class="footer-btn" @click="cancelImportDialog"
              >取 消</el-button
            >
            <el-button
              class="footer-btn-submit"
              type="primary"
              @click="uploadFile"
              >确 定</el-button
            >
          </div></template>
        </el-dialog>
      </div>
      <div class="dialog-common">
        <el-dialog
          title="关联文件列表"
          @close="closeFileDialog"
          v-model="fileDialogVisible"
          :close-on-click-modal="false"
        >
          <div class="file-list" v-loading="loadingFileList">
            <p v-for="(item, index) in readFileList" :key="index">{{ item }}</p>
          </div>
          <template #footer><div class="dialog-footer">
            <el-button size="small" @click="closeFileDialog()">关 闭</el-button>
          </div></template>
        </el-dialog>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  RefreshLeft as ElIconRefreshLeft,
  Document as ElIconDocument,
  View as ElIconView,
  QuestionFilled as ElIconQuestion,
  Plus as ElIconRowAdd,
  Delete as ElIconRowDelete,
  Search,
  Plus,
  Edit,
  Document,
  View,
} from '@element-plus/icons'
import { compare, escapeReg, unescapeReg } from '@/utils/index'
import BaseUrl from '@/utils/baseUrl'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import {
  uploadFile,
  downloadTemplate,
} from '@/api/dataWarehouse/dataExploration'
import {
  getTablesByProject,
  refreshProject,
  getFileSystemTree,
  getFileInfo,
  getFileExampleData,
  getDetectedFileSystem,
  getFileListByRule,
  saveDetectedFileSystem,
  getFileEncode,
  downDataFormExcel,
  exportTableExampleData,
} from '@/api/dataWarehouse/dataWarehouse'
export default {
  data() {
    return {
      fileInfoVisible: false,
      searchName: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label',
        isLeaf: (data, node) => {
          if (data.type != 1) {
            return true
          }
        },
      },
      detectedType: '',
      expandedList: [],
      treeIconFile: 'tree-icon-file',
      project: '',
      currentNode: null,
      loadingTree: false,
      loadingTable: false,
      loadingFileInfo: false,
      loadingDataInfo: false,
      loadingSample: false,
      tabShow: 'tabZero',
      dataName: '',
      fileName: '',
      projectName: '',
      detectId: '',
      isDetected: false,
      fileInfo: {
        detectId: '',
        resId: '',
        fileName: '',
        filePath: '',
        fileFormat: '',
        physicalSize: '',
        physicalSizeByte: '',
        lastDMLTime: '',
        tableNameCN: '',
        comments: '',
        projectName: '',
        isRecursion: '',
        wildCard: '',
        encode: '',
        separator: '',
      },
      dataStructure: [],
      dataStructureColumns: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'length',
          label: '长度',
        },
        {
          show: true,
          prop: 'nullAble',
          label: '可为空',
          formatter: function (row) {
            if (row.nullAble == 2) {
              return '是'
            } else {
              return '否'
            }
          },
        },
      ],
      dataStructurePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dataSample: null,
      dataSampleColumns: [],
      dataSamplePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      currentPage: 1,
      pageSize: 10,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      detectedList: [],
      dialogTitle: '新增数据信息',
      newDataDialogVisible: false,
      stepShow: 'stepOne',
      formLabelWidth: '115px',
      baseInfo: {
        detectId: '',
        updateTime: '',
        tableNameCN: '',
        comments: '',
        projectName: '',
        isRecursion: 2,
        wildCard: '.*',
        encode: '',
        separator: '',
        separatorOther: '',
      },
      baseInfoRules: {
        tableNameCN: [
          { required: true, message: '请输入数据名称', trigger: 'blur' },
        ],
        projectName: [
          { required: true, message: '请输入文件目录', trigger: 'blur' },
        ],
        // isRecursion: [{required: true, message: '请选择递归子目录', trigger: 'change'}],
        wildCard: [
          {
            required: true,
            message: '请输入文件名通配符正则表达式',
            trigger: 'blur',
          },
        ],
        encode: [
          { required: true, message: '请选择数据编码', trigger: 'change' },
        ],
        separator: [
          { required: true, message: '请选择字段分隔符', trigger: 'change' },
        ],
        separatorOther: [
          { required: true, message: '请输入字段分隔符', trigger: 'blur' },
        ],
      },
      encodeOptions: ['UTF-8', 'GBK', 'GBK2312'],
      queryName: '',
      structureForm: {
        structureList: [],
        rules: {
          fieldName: [
            { required: true, message: '字段名称不能为空', trigger: 'blur' },
          ],
          type: [
            { required: true, message: '类型不能为空', trigger: 'change' },
          ],
          length: [
            { required: false, message: '长度不能为空', trigger: 'blur' },
          ],
        },
      },
      structureListAll: [],
      loadingStructure: false,
      isHightLight: false,
      fieldTypeList: [
        { value: 'STRING', label: 'STRING' },
        { value: 'DATE', label: 'DATE' },
        { value: 'NUMBER', label: 'NUMBER' },
        { value: 'FLOAT', label: 'FLOAT' },
      ],
      fieldFormatList: {},
      fieldFormatListDate: [
        { value: 'yyyy/MM/dd HH:mm:ss.SSS', label: 'yyyy/MM/dd HH:mm:ss.SSS' },
        {
          value: 'yyyy/MM/dd HH:mm:ss.SSS XXX',
          label: 'yyyy/MM/dd HH:mm:ss.SSS XXX',
        },
        { value: 'yyyy/MM/dd HH:mm:ss', label: 'yyyy/MM/dd HH:mm:ss' },
        { value: 'yyyy/MM/dd HH:mm:ss XXX', label: 'yyyy/MM/dd HH:mm:ss XXX' },
        { value: 'yyyyMMddHHmmss', label: 'yyyyMMddHHmmss' },
        { value: 'yyyy/MM/dd', label: 'yyyy/MM/dd' },
        { value: 'yyyy-MM-dd', label: 'yyyy-MM-dd' },
        { value: 'yyyy-MM-dd HH:mm:ss', label: 'yyyy-MM-dd HH:mm:ss' },
        { value: 'yyyy-MM-dd HH:mm:ss XXX', label: 'yyyy-MM-dd HH:mm:ss XXX' },
        { value: 'yyyyMMdd', label: 'yyyyMMdd' },
        { value: 'MM/dd/yyyy', label: 'MM/dd/yyyy' },
        { value: 'MM/dd/yyyy HH:mm:ss', label: 'MM/dd/yyyy HH:mm:ss' },
        { value: 'MM-dd-yyyy', label: 'MM-dd-yyyy' },
        { value: 'MM-dd-yyyy HH:mm:ss', label: 'MM-dd-yyyy HH:mm:ss' },
        { value: 'MM/dd/yy', label: 'MM/dd/yy' },
        { value: 'MM-dd-yy', label: 'MM-dd-yy' },
        { value: 'dd/MM/yyyy', label: 'dd/MM/yyyy' },
        { value: 'dd-MM-yyyy', label: 'dd-MM-yyyy' },
        {
          value: "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
          label: "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
        },
      ],
      fieldFormatListNumber: [
        { value: '#,##0.###', label: '#,##0.###' },
        { value: '0.00', label: '0.00' },
        { value: '0000000000000', label: '0000000000000' },
        { value: '#.#', label: '#.#' },
        { value: '#', label: '#' },
        { value: '###,###,###.#', label: '###,###,###.#' },
        { value: '#######.###', label: '#######.###' },
        { value: '#####.###%', label: '#####.###%' },
      ],
      notNullList: [
        { value: '1', label: '是' },
        { value: '2', label: '否' },
      ],
      fieldIndex: 0,
      fieldSequence: 0,
      selectedRow: {
        fieldIndex: 0,
        fieldNo: 0,
      },
      importDialogVisible: false,
      uploadUrl: BaseUrl.uploadFileUrl,
      fileList: [],
      uploadFileName: '',
      uploadSetting: [1],
      sampleList: [],
      sampleColumns: [],
      samplePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      fileDialogVisible: false,
      readFileList: [],
      loadingFileList: false,
      toStandardObject: {
        project: '',
        resourceId: '',
        tableNameEn: '',
      },
    }
  },
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    ElIconRefreshLeft,
    ElIconDocument,
    ElIconView,
    ElIconQuestion,
    ElIconRowAdd,
    ElIconRowDelete,
    Edit,
    Document,
    View,
  },
  name: 'warehouseDataFtp',
  props: {
    resourceId: String,
    resourceType: String,
    version: String,
    isDataExchange: Boolean,
  },
  mounted() {
    this.getDetectedFileSystem('')
  },
  methods: {
    getImageUrl,
    // 导出
    exportSampleData() {
      const params = {
        project: this.toStandardObject.project,
        resourceId: this.toStandardObject.resourceId,
        tableNameEn: this.toStandardObject.tableNameEn,
      }

      exportTableExampleData(params)
        .then((response) => {
          if (response.status === 0 || response.status === 1) {
            this.$message.error(response.message || '出错了!')
            return
          }
          const blob = new Blob([response], {
            type: 'application/vnd.ms-excel;charset=utf-8',
          })
          let fileName = `数据样例` + new Date().getTime() + '.xlsx'
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        })
        .catch((error) => {})
    },

    // 字段类型选择
    fieldTypeChange(row) {
      if (row['type'] == 'DATE') {
        this.fieldFormatList[row.index] = this.fieldFormatListDate
      } else if (row['type'] == 'NUMBER' || row['type'] == 'FLOAT') {
        this.fieldFormatList[row.index] = this.fieldFormatListNumber
      } else {
        this.fieldFormatList[row.index] = this.fieldFormatListDate.concat(
          this.fieldFormatListNumber
        )
      }
    },
    // tab切换
    tabShowChange(tabShow) {
      this.tabShow = tabShow
    },
    // 获取树形数据
    getFileSystemTree(node, resolve) {
      if (node && node.label) {
        this.project = node.data.value ? node.data.value : ''
      } else {
        this.project = ''
      }
      let _this = this
      _this.loadingTree = true
      if (resolve) {
        let params = {
          resId: this.resourceId,
          resType: this.resourceType,
          project: this.project ? this.project : '',
          query: this.searchName,
        }
        getFileSystemTree(params)
          .then((response) => {
            _this.loadingTree = false
            let result = response.data
            resolve(result ? result : [])
            if (result && result.length > 0 && _this.currentNode) {
              _this.$nextTick(() => {
                _this.$refs.ftpTree.setCurrentKey(_this.currentNode.value)
                _this.handleNodeClick(_this.currentNode)
              })
            }
          })
          .catch((error) => {
            resolve([])
          })
      } else {
        _this.currentNode = null
        _this.fileName = ''
        _this.fileInfoVisible = false
        _this.tabShow = 'tabZero'
        _this.projectName = ''
        let params = {
          resId: this.resourceId,
          resType: this.resourceType,
          project: '',
          query: this.searchName,
        }
        return new Promise((resolve, reject) => {
          getFileSystemTree(params)
            .then((response) => {
              _this.loadingTree = false
              resolve(response)
              _this.treeData = response.data
              if (
                response.data &&
                response.data.length > 0 &&
                _this.currentNode
              ) {
                _this.$nextTick(() => {
                  _this.$refs.ftpTree.setCurrentKey(_this.currentNode.value)
                  _this.handleNodeClick(_this.currentNode)
                })
              } else {
                this.getDetectedFileSystem('')
              }
            })
            .catch((error) => {
              _this.loadingTree = false
              reject(error)
            })
        })
      }
    },
    // 树节点展开
    nodeExpand(node) {
      let nodeId = node.value
      this.expandedList.push(nodeId)
    },
    // 树节点收缩
    nodeCollapse(node) {
      let nodeId = node.value
      this.expandedList.splice(this.expandedList.indexOf(nodeId), 1)
    },
    // 展开节点记录清除
    beforeDestroy() {
      this.expandedList = []
    },
    // 文件信息获取
    getFileInfo(filePath, detectId) {
      let params = {
          resId: this.resourceId,
          filePath: filePath,
          detectId: detectId,
        },
        _this = this
      _this.loadingFileInfo = true
      return new Promise((resolve, reject) => {
        getFileInfo(params)
          .then((response) => {
            resolve(response)
            _this.loadingFileInfo = false
            _this.fileInfo = response.data
            if (response.data) {
              // 数据结构
              _this.dataStructure = response.data.fieldInfos
              _this.dataStructurePager.total = response.data.fieldInfos
                ? response.data.fieldInfos.length
                : 0
              // 样例数据
              if (!this.isDetected) {
                this.dataSample = ''
                if (response.data.exampleData) {
                  response.data.exampleData.forEach((v) => {
                    let line = ''
                    for (let k in v) {
                      line = line + v[k] + ','
                    }
                    this.dataSample =
                      this.dataSample +
                      line.substring(0, line.length - 1) +
                      '\r\n'
                  })
                }
              } else {
                _this.dataSampleColumns = []
                if (
                  response.data.exampleData &&
                  response.data.exampleData.length > 0
                ) {
                  let fieldNames = []
                  for (let key in response.data.exampleData[0]) {
                    fieldNames.push(key)
                  }
                  for (let i = 0; i < fieldNames.length; i++) {
                    let column = {
                      show: true,
                      prop: fieldNames[i],
                      label: fieldNames[i],
                    }
                    _this.dataSampleColumns.push(column)
                  }
                }
                _this.dataSample = response.data.exampleData
                _this.dataSamplePager.total = response.data.exampleData
                  ? response.data.exampleData.length
                  : 0
              }
            }
          })
          .catch((error) => {
            _this.loadingFileInfo = false
            reject(error)
          })
      })
    },
    // 样例获取
    getFileExampleData() {
      let _this = this
      _this.sampleList = []
      _this.samplePager.total = 0
      _this.$refs['baseInfoForm'].validate((valid) => {
        if (valid) {
          if (_this.structureListAll.length == 0) {
            _this.sendMessage('数据结构信息不能为空', 'warning')
            return
          }
          _this.$refs['structureForm'].validate((valid) => {
            if (valid) {
              _this.stepShow = 'stepThree'
              let params = { ..._this.baseInfo }
              if (params.separator && params.separator == '其他') {
                params.separator = params.separatorOther
              }
              params.resId = _this.resourceId
              params.fieldInfos = _this.structureListAll
              this.loadingSample = true
              return new Promise((resolve, reject) => {
                getFileExampleData(params)
                  .then((response) => {
                    this.loadingSample = false
                    resolve(response)
                    this.handleFieldInfos(response.data)
                    this.sampleList = response.data
                    this.samplePager.total = response.data.length
                  })
                  .catch((error) => {
                    this.loadingSample = false
                    reject(error)
                  })
              })
            } else {
              _this.sendMessage('请填写数据结构必填项', 'warning')
              return
            }
          })
        } else {
          _this.sendMessage('请填写基本信息必填项', 'warning')
          return
        }
      })
    },
    // 查询
    query() {
      this.currentPage = 1
      this.detectedList = []
      this.totalCount = 0
      this.getDetectedFileSystem(this.projectName)
    },
    // 数据信息
    getDetectedFileSystem(parentPath) {
      let params = {
        resId: this.resourceId,
        project: parentPath,
        detectedType: this.detectedType,
        pageNum: this.currentPage,
        pageSize: this.pageSize,
        query: this.dataName,
      }
      this.loadingTable = true
      return new Promise((resolve, reject) => {
        getDetectedFileSystem(params)
          .then((response) => {
            resolve(response)
            this.loadingTable = false
            this.detectedList = response.data.list
            this.totalCount = response.data.total
          })
          .catch((error) => {
            this.loadingTable = false
            reject(error)
          })
      })
    },
    // 树节点选择
    handleNodeClick(node) {
      // 省略
      if (node.type == 0 && node.label == '...') {
        return
      }
      this.currentNode = node
      let filePath = node.value
      if (node.type == 0) {
        // 文件
        this.fileInfoVisible = true
        this.isDetected = node.isDetect == 2 ? true : false
        this.tabShow = 'tabOne'
        this.fileName =
          filePath.indexOf('/') == -1
            ? ''
            : filePath.substring(filePath.lastIndexOf('/') + 1)
        this.projectName =
          filePath.indexOf('/') == -1
            ? ''
            : filePath.substring(0, filePath.lastIndexOf('/'))
        this.getFileInfo(filePath, node.detectId)
      } else {
        // 文件夹
        this.fileName = ''
        this.fileInfoVisible = false
        this.tabShow = 'tabZero'
        this.projectName = filePath
        this.detectedType = ''
        //清空表格的过滤条件
        const table = this.$refs.detectedInfoTable
        if (table && table.columns) {
          table.columns.forEach((column) => {
            if (column.property && column.filters) {
              column.filteredValue = []
              column.filterOpened = false
            }
          })
        }
        this.query()
      }
    },
    // 探查
    detect(row) {
      if (this.disabledAdd) {
        return
      }
      let param = {
        resourceId: row.resId,
        resourceType: 'ftp',
        detectId: row.detectId,
        project: row.parentName,
        tableNameEN: row.subName,
        tableNameCN: row.dataNameCN,
        tableType: row.type,
      }
      let routeData = this.$router.resolve({
        path: '/dataJobs/explorationAnalysis',
        query: param,
      })
      window.open(routeData.href, '_blank')
    },
    // 刷新
    refresh() {
      let _this = this
      let params = {
        resourceId: this.resourceId,
        projects: '/',
      }
      return new Promise((resolve, reject) => {
        refreshProject(params)
          .then((response) => {
            resolve(response)
            _this.getFileSystemTree()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 每页数量调整
    handleSizeChange(val) {
      this.pageSize = val
      this.getDetectedFileSystem(this.projectName)
    },
    // 翻页
    handleCurrentChange(val) {
      this.currentPage = val
      this.getDetectedFileSystem(this.projectName)
    },
    // 编辑数据信息
    detailEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.dialogTitle = '编辑数据信息'
      this.newDataDialogVisible = true

      this.toStandardObject = {
        project: row.parentName,
        resourceId: row.resId,
        tableNameEn: row.subName,
      }

      // 数据回显
      let params = {
        resId: this.resourceId,
        filePath: '',
        detectId: row.detectId,
      }
      this.loadingDataInfo = true
      return new Promise((resolve, reject) => {
        getFileInfo(params)
          .then((response) => {
            resolve(response)
            this.loadingDataInfo = false
            this.baseInfo = response.data
            if (response.data) {
              // 基本信息
              if (
                this.baseInfo.separator &&
                this.baseInfo.separator != '\\t' &&
                this.baseInfo.separator != ',' &&
                this.baseInfo.separator != '\\s'
              ) {
                this.baseInfo.separatorOther = this.baseInfo.separator
                this.baseInfo.separator = '其他'
              }
              let encode = response.data.encode
              if (encode) {
                if (!this.encodeOptions.find((e) => e === encode)) {
                  this.encodeOptions.push(encode)
                }
              }
              // 数据结构
              let fieldInfos = response.data.fieldInfos
              fieldInfos.forEach((v, i) => {
                v.fieldNo = i
                // V1.8字段类型默认STRING
                v.type = v.type ? v.type : 'STRING'
                this.fieldTypeChange({ type: v.type, index: v.no - 1 })
              })
              this.fieldSequence = fieldInfos.length
              this.structureForm.structureList = JSON.parse(
                JSON.stringify(fieldInfos)
              )
              this.structureListAll = JSON.parse(JSON.stringify(fieldInfos))
              // 样例数据
              this.sampleList = response.data.exampleData
              this.samplePager.total = response.data.exampleData
                ? response.data.exampleData.length
                : 0
            }
          })
          .catch((error) => {
            this.loadingDataInfo = false
            reject(error)
          })
      })
    },
    // tab切换
    stepShowChange(step) {
      if (step) {
        this.stepShow = step
      }
      this.isHightLight = false
      this.selectedRow.fieldIndex = 0
      if (this.stepShow == 'stepThree') {
        this.getFileExampleData()
      }
    },
    // 新增数据
    newData() {
      this.dialogTitle = '新增数据信息'
      this.baseInfo.projectName = this.projectName
      this.newDataDialogVisible = true

      this.toStandardObject = {
        project: this.projectName,
        resourceId: this.resourceId,
        tableNameEn: this.fileName,
      }
    },
    filterChange(filters) {
      let filterValue = null
      for (const filterName in filters) {
        filterValue = filters[filterName]
        if ('detectedType' === filterName) {
          this.detectedType = filterValue[0]
          //全选则不设置该过滤条件
          if (filterValue.length == 2) {
            this.detectedType = ''
          }
        }
      }
      this.query()
    },
    // 数据信息弹框关闭
    closeNewData() {
      this.newDataDialogVisible = false

      this.toStandardObject = {
        project: '',
        resourceId: '',
        tableNameEn: '',
      }

      this.stepShowChange('stepOne')
      this.$refs.baseInfoForm.resetFields()
      this.baseInfo.separator = ''
      this.structureForm.structureList = []
      this.structureListAll = []
      this.selectedRow.fieldIndex = 0
      this.selectedRow.fieldNo = 0
      this.fieldSequence = 0
      this.sampleList = []
      this.sampleColumns = []
      this.samplePager.total = 0
    },
    // 根据首行获取字段
    getFieldFromFirstLine() {
      let _this = this
      _this.$refs['baseInfoForm'].validate((valid) => {
        if (valid) {
          let params = { ..._this.baseInfo }
          if (params.separator && params.separator == '其他') {
            params.separator = params.separatorOther
          }
          params.resId = _this.resourceId
          params.fieldInfos = []
          _this.loadingStructure = true
          return new Promise((resolve, reject) => {
            getFileExampleData(params)
              .then((response) => {
                resolve(response)
                _this.loadingStructure = false
                if (response.data && response.data.length > 0) {
                  let structList = []
                  for (let key in response.data[0]) {
                    let obj = {
                      sort: key.startsWith('unknown_')
                        ? parseInt(key.substr(8))
                        : key,
                      fieldName: response.data[0][key],
                      fieldNo: this.fieldSequence++,
                      nullAble: 2,
                      type: 'STRING',
                    }
                    structList.push(obj)
                    this.fieldFormatList[obj.fieldNo] =
                      this.fieldFormatListDate.concat(
                        this.fieldFormatListNumber
                      )
                  }
                  if (structList.length > 0) {
                    this.structureListAll = []
                    structList = structList.sort(compare('sort'))
                    structList.forEach((v) => {
                      this.structureListAll.push(v)
                    })
                  }
                  this.isHightLight = false
                  this.selectedRow.fieldIndex = 0
                }
              })
              .catch((error) => {
                _this.loadingStructure = false
                reject(error)
              })
          })
        } else {
          _this.sendMessage('请填写基本信息必填项', 'warning')
        }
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
    // 上传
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
            this.sampleColumns = []
            this.structureForm.structureList = []
            this.queryName = ''
            this.structureListAll = []
            let fieldInfos = this.structureListAll.concat(response.data)
            fieldInfos.forEach((v, i) => {
              v.fieldNo = i
              // V1.8字段类型默认STRING
              v.type = v.type ? v.type : 'STRING'
              this.fieldTypeChange({ type: v.type, index: v.no - 1 })
            })
            this.fieldSequence = fieldInfos.length
            this.structureForm.structureList = JSON.parse(
              JSON.stringify(fieldInfos)
            )
            this.structureListAll = JSON.parse(JSON.stringify(fieldInfos))
            // 样例数据列表表头
            let fieldNames = fieldInfos.map((item) => {
              return item.fieldName
            })
            for (let i = 0; i < fieldNames.length; i++) {
              let column = {
                show: true,
                prop: fieldNames[i],
                label: fieldNames[i],
              }
              this.sampleColumns.push(column)
            }
          })
          .catch((error) => {
            this.loadingStructure = false
            reject(error)
          })
      })
    },
    // 处理表结构数据
    handleFieldInfos(data) {
      this.sampleColumns = []
      if (data.length > 0) {
        let fieldNames = this.structureListAll.map((item) => {
          return item.fieldName
        })
        if (Object.keys(data[0]).length > fieldNames.length) {
          for (let key in data[0]) {
            if (fieldNames.indexOf(key) == -1) {
              fieldNames.push(key)
            }
          }
        }
        for (let i = 0; i < fieldNames.length; i++) {
          let column = {
            show: true,
            prop: fieldNames[i],
            label: fieldNames[i],
          }
          this.sampleColumns.push(column)
        }
      }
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
      fileList[0].raw = files[0]
      fileList[0].name = files[0].name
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
    // 搜索
    queryStructure() {
      if (this.queryName) {
        let temp = this.structureListAll.filter(
          (i) =>
            (i.fieldName &&
              i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
                -1) ||
            (i.comments && i.comments.indexOf(this.queryName) != -1)
        )
        this.structureForm.structureList = temp
      } else {
        this.structureForm.structureList = JSON.parse(
          JSON.stringify(this.structureListAll)
        )
      }
      this.isHightLight = false
      this.selectedRow.fieldIndex = 0
    },
    // 设置index
    tableRowClassName({ row, rowIndex }) {
      row.index = rowIndex
      return 'rows'
    },
    // 行点击
    rowClick(row) {
      this.selectedRow.fieldIndex = row.index
      this.selectedRow.fieldNo = row.fieldNo
      this.isHightLight = true
    },
    // 插入字段
    insertField() {
      let obj = {
        fieldNo: this.fieldSequence++,
        nullAble: 2,
        type: 'STRING',
        fieldFormat: '',
      }
      // if (this.isHightLight) {
      //   let position = this.structureListAll.findIndex(
      //     (i) => i.fieldNo == this.selectedRow.fieldNo
      //   );
      //   this.structureListAll.splice(position, 0, obj);
      // } else {
      //   this.structureListAll.push(obj);
      // }
      this.structureListAll.push(obj)
      this.isHightLight = false
      this.selectedRow.fieldIndex = 0
      this.fieldFormatList[obj.fieldNo] = this.fieldFormatListDate.concat(
        this.fieldFormatListNumber
      )
    },
    // 删除字段
    deleteField() {
      let lenAll = this.structureListAll.length
      if (this.isHightLight) {
        let position = this.structureListAll.findIndex(
          (i) => i.fieldNo == this.selectedRow.fieldNo
        )
        this.structureListAll.splice(
          position > lenAll - 1 ? lenAll - 1 : position,
          1
        )
      } else {
        this.structureListAll.splice(lenAll - 1, 1)
      }
      this.isHightLight = false
    },
    // 下一步
    nextStep() {
      let _this = this
      if (_this.stepShow == 'stepOne') {
        _this.$refs['baseInfoForm'].validate((valid) => {
          if (valid) {
            _this.stepShow = 'stepTwo'
          } else {
            _this.sendMessage('请填写基本信息必填项', 'warning')
          }
        })
      } else if (_this.stepShow == 'stepTwo') {
        this.getFileExampleData()
      }
    },
    // 上一步
    lastStep() {
      if (this.stepShow == 'stepThree') {
        this.stepShow = 'stepTwo'
      } else if (this.stepShow == 'stepTwo') {
        this.stepShow = 'stepOne'
      }
    },
    // 提交
    submitForm() {
      // 保存数据信息
      let _this = this
      _this.$refs['baseInfoForm'].validate((valid) => {
        if (valid) {
          if (_this.structureListAll.length == 0) {
            _this.sendMessage('数据结构信息不能为空', 'warning')
            return
          }
          _this.$refs['structureForm'].validate((valid) => {
            if (valid) {
              let params = { ..._this.baseInfo }
              if (params.separator && params.separator == '其他') {
                params.separator = params.separatorOther
              }
              params.resId = _this.resourceId
              params.tableNameEN = _this.fileName
              params.fieldInfos = _this.structureListAll
              params.exampleData = _this.sampleList
              return new Promise((resolve, reject) => {
                saveDetectedFileSystem(params)
                  .then((response) => {
                    resolve(response)
                    _this.sendMessage('操作成功', 'success')
                    _this.closeNewData()
                    // 刷新数据信息
                    _this.getFileSystemTree()
                  })
                  .catch((error) => {
                    reject(error)
                  })
              })
            } else {
              _this.sendMessage('请填写数据结构必填项', 'warning')
            }
          })
        } else {
          _this.sendMessage('请填写基本信息必填项', 'warning')
        }
      })
    },
    // 字段分隔符选择
    separatorChange(val) {
      this.baseInfo.separatorOther = ''
    },
    separatorOtherChange(e) {
      delete this.baseInfo.separatorOther
      this.baseInfo.separatorOther = e
    },
    // 阻止冒泡
    stopProp(e) {
      e.stopPropagation()
    },
    // 数据编码获取
    getFileEncode(event) {
      if (
        this.baseInfo.detectId ||
        !this.baseInfo.projectName ||
        !this.baseInfo.wildCard
      ) {
        return
      }
      let params = {
        resId: this.resourceId,
        projectName: this.baseInfo.projectName,
        wildCard: this.baseInfo.wildCard,
        isRecursion: this.baseInfo.isRecursion,
      }
      this.sendMessage('开始获取数据编码', 'info')
      this.loadingDataInfo = true
      return new Promise((resolve, reject) => {
        getFileEncode(params)
          .then((response) => {
            resolve(response)
            this.loadingDataInfo = false
            let encode = response.data
            if (encode) {
              if (!this.encodeOptions.find((e) => e === encode)) {
                this.encodeOptions.push(encode)
              }
              this.baseInfo.encode = encode
            }
          })
          .catch((error) => {
            this.loadingDataInfo = false
            reject(error)
          })
      })
    },
    // 弹框上文件列表查看
    readFileDetail(detail) {
      if (!detail.projectName) {
        this.sendMessage('请输入文件目录', 'warning')
        return
      }
      if (!detail.wildCard) {
        this.sendMessage('请输入文件名通配符正则表达式', 'warning')
        return
      }
      let obj = {
        parentName: detail.projectName,
        wildcard: detail.wildCard,
        isRecursion: detail.isRecursion,
      }
      this.readFile(obj)
    },
    // 文件列表查看
    readFile(row) {
      this.fileDialogVisible = true
      let params = {
        resId: this.resourceId,
        projectName: row.parentName,
        rule: row.wildcard,
        isRecursion: row.isRecursion,
      }
      this.loadingFileList = true
      return new Promise((resolve, reject) => {
        getFileListByRule(params)
          .then((response) => {
            resolve(response)
            this.loadingFileList = false
            this.readFileList = response.data
          })
          .catch((error) => {
            this.loadingFileList = false
            reject(error)
          })
      })
    },
    // 关闭弹框
    closeFileDialog() {
      this.fileDialogVisible = false
      this.readFileList = []
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 330 + 'px'
    },
    detailTableHeight: function () {
      return '480px'
    },
    dataSampleTableHeight: function () {
      return window.innerHeight - 380 + 'px'
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || []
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
    structureListAll(newVal, oldVal) {
      if (this.queryName) {
        let temp = newVal.filter(
          (i) =>
            (i.fieldName &&
              i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
                -1) ||
            (i.comments && i.comments.indexOf(this.queryName) != -1)
        )
        this.structureForm.structureList = temp
      } else {
        this.structureForm.structureList = newVal
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.warehouse-data {
  width: 100%;
  height: 100%;
  padding: 0px 18px;

  .search-div {
    height: 50px;
    background-color: #fff;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    i.el-icon-refresh-left {
      font-size: 18px;
      cursor: pointer;
      vertical-align: middle;

      &:hover {
        color: $mainColor;
      }
    }

    .search-input-button {
      .el-input {
        vertical-align: top;
      }

      :deep(.el-input input){
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }

      .iconBtn {
        width: 46px;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        padding: 5px 12px;

        :deep(.el-icon-search:before){
          font-size: 20px;
        }
      }
    }

    .input-div .el-input {
      width: 200px;
      margin: 0px 10px;

      input {
        position: relative;
        vertical-align: middle;
      }
    }

    .input-div .handle-btn,
    .operate-div .handle-btn {
      height: 30px;
      line-height: 30px;
      border: 1px solid $mainColor;
      margin-right: 10px;
      border-radius: 4px;
    }

    .input-div .handle-btn:active,
    .operate-div .handle-btn:active {
      height: 30px;
      line-height: 30px;
      border: 1px solid $mainColor;
      border-radius: 4px;
    }
  }

  .content-div {
    position: relative;
    margin-top: 10px;
    height: calc(100%);

    & > div {
      float: left;
      background-color: #fff;
    }

    .content-left {
      width: 220px;
      height: 100%;
      margin-right: 10px;

      .ftp-tree {
        width: 100%;
        height: calc(100% - 50px);
        margin: 0 auto;
        overflow: auto;

        .tree-icon {
          display: inline-block;
          vertical-align: middle;
          width: 14px;
          height: 14px;
          margin-right: 2px;
        }

        .tree-icon-directory {
          background: url(@/assets/image/icon-directory.png) center center
            no-repeat;
          background-size: 100% 100%;
        }

        .tree-icon-directory-detected {
          background: url(@/assets/image/icon-directory-detected.png) center
            center no-repeat;
          background-size: 100% 100%;
        }

        .tree-icon-file {
          background: url(@/assets/image/icon-file.png) center center no-repeat;
          background-size: 100% 100%;
        }

        .tree-icon-file-detected {
          background: url(@/assets/image/icon-file-selected.png) center center
            no-repeat;
          background-size: 100% 100%;
        }

        .mark-detected {
          color: $mainColor;
        }

        .is-current > div:first-child {
          i.tree-icon-file {
            //background: url(@/assets/image/icon-file-selected.png) center center no-repeat;
            //background-size: 100% 100%;
          }
        }
      }
    }

    .content-right {
      .title-div {
        width: 100%;
        height: 48px;
        padding-left: 20px;
        border-bottom: 1px solid #eee;

        span {
          font-size: 14px;
          color: #333;
          border-left: 4px solid #00c2de;
          padding-left: 5px;
          margin: 18px 0px;
          display: inline-block;
        }
      }

      .show-div {
        width: 100%;
        height: calc(100% - 120px);
        padding: 0px 5px 0px 10px;

        .tab-one-div {
          height: 260px;
          padding: 20px 0px 0px 35px;
          border: 1px solid #ccc;
          background-color: #eff0f3;
        }

        .tab-empty-div {
          margin-top: 40px;
          text-align: center;

          p {
            margin-bottom: 15px;
          }
        }

        .el-row {
          margin: 12px 0px;

          span {
            display: table-cell;
          }
        }

        .info-label {
          width: 70px;
          display: inline-block;
          text-align-last: justify;
          margin-right: 20px;
        }

        .info-value {
          word-break: break-all;
        }
      }
    }
  }

  .dialog-common .handle-btns {
    padding: 0px 0px 15px 0px;

    .handle-btn {
      width: 90px;
    }
  }

  .step-one-div,
  .tab-two-div {
    padding-right: 12px;

    .div-title {
      width: 100%;
      height: 25px;
      background-color: #e0f1f5;
      span {
        margin-left: 10px;
        line-height: 25px;
      }
    }

    .span-read-file {
      cursor: pointer;
      padding-left: 8px;
      display: inline-block;
      line-height: 40px;

      i.icon-read-file {
        display: inline-block;
        width: 14px;
        height: 16px;
        background: url(@/assets/image/icon-file-selected.png) center no-repeat;
        background-size: 100% 100%;
      }
    }
  }

  .step-two-div {
    .structure-div {
      margin-right: 20px;
    }

    .el-form-item {
      margin-bottom: 0px;
    }

    .search-btn {
      height: 30px;
      border-radius: 2px;
      border: 1px solid $mainColor;
      color: $mainColor;
      padding: 6px 21px;

      &:hover {
        @include transitionBg;
      }
    }

    .el-icon-row-add {
      width: 24px;
      height: 24px;
      background: url(@/assets/image/icon-row-add.png) center center no-repeat;
      cursor: pointer;
      position: absolute;
      right: 10px;
      top: 200px;
    }

    .el-icon-row-delete {
      width: 24px;
      height: 24px;
      background: url(@/assets/image/icon-row-delete.png) center center
        no-repeat;
      cursor: pointer;
      position: absolute;
      right: 10px;
      top: 240px;
    }
  }

  .import-title {
    color: $mainColor;
    display: inline-block;
  }

  .file-list {
    height: 500px;
    overflow-y: auto;

    p {
      margin: 8px 0px;
    }
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';

.warehouse-data
  .el-tree--highlight-current
  .el-tree-node.is-current
  > .el-tree-node__content {
  color: #818590;
  background-color: #f1f1fb;
}

.warehouse-data .el-tree-node__content {
  height: 36px;
}

.warehouse-data .el-table__body tr.current-row td {
  background: rgba(64, 158, 255, 0.3) !important;
}

.el-icon-detect {
  width: 16px;
  height: 16px;
  vertical-align: middle;
  background: url(@/assets/image/icon-detect.png) no-repeat;
}

.warehouse-data-ftp .el-input .el-input__inner {
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}

.warehouse-data-ftp .el-table th.gutter {
  display: table-cell !important;
}

.warehouse-data-ftp .content-div .content-right .show-div .tab-one-div .el-row,
.warehouse-data-ftp .content-div .content-right .show-div .tab-two-div .el-row {
  margin: 20px 0px;
}

.warehouse-data-ftp
  .content-div
  .content-right
  .show-div
  .tab-two-div
  .info-label {
  width: 115px;
  text-align: right;
  text-align-last: initial;
  margin-right: 0px;
}

.warehouse-data-ftp .dialog-common .el-dialog__wrapper .el-dialog {
  width: 700px;
  min-width: 700px;
  display: flex;
  flex-direction: column;
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}
</style>
