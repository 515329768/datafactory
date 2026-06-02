<template>
  <div class="sampling">
    <el-row :gutter="20">
      <el-col :span="5" align="right">
        <div class="grid-content">执行抽取ETL节点:</div>
      </el-col>
      <el-col :span="6"
        ><div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select></div
      ></el-col>
      <el-col :span="6"
        ><div class="grid-content item_title">数据所属数据中心:</div></el-col
      >
      <el-col :span="6"
        ><div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select>
        </div>
      </el-col>
    </el-row>

    <!--  -->
    <el-row :gutter="20">
      <el-col :span="5">
        <div class="grid-content item_title">数据存储位置:</div>
      </el-col>
      <el-col :span="6"
        ><div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select></div
      ></el-col>
      <el-col :span="6"
        ><div class="grid-content item_title">数据存储库名称:</div></el-col
      >
      <el-col :span="6"
        ><div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select>
        </div>
      </el-col>
    </el-row>

    <!--  -->
    <el-row :gutter="20">
      <el-col :span="5" align="right">
        <div class="grid-content item_title">数据资源名称选择:</div>
      </el-col>
      <el-col :span="6">
        <div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select>
        </div>
      </el-col>

      <el-col :span="6"
        ><div class="grid-content item_title">对应表英文名称:</div></el-col
      >
      <el-col :span="6">
        <div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select>
        </div>
      </el-col>
    </el-row>

    <!--  -->
    <el-row :gutter="20">
      <el-col :span="5" align="right">
        <div class="grid-content item_title">数据抽样条件:</div>
      </el-col>
      <el-col :span="17">
        <div class="grid-content">
          <el-input type="textarea"></el-input>
        </div>
      </el-col>
    </el-row>

    <!--  -->
    <el-row :gutter="20">
      <el-col :span="5" align="right">
        <div class="grid-content item_title">抽取数据样比例:</div>
      </el-col>
      <el-col :span="6">
        <div class="grid-content">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请输入内容"
            v-model="form.node"
            :loading="loading"
            :remote-method="handleNodes"
          >
            <el-option
              v-for="(item, index) in nodesList"
              :key="index"
              :label="item.nodeInstanceId"
              :value="item.nodeInstanceId"
            ></el-option>
          </el-select>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { getAllNodes, getAllDataReSource, fieldNameList } from '@/api/config'
export default {
  name: 'samplingModel',
  data() {
    var validateTime = (rule, value, callback) => {
      if (value === 2 && !this.date) {
        callback(new Error('请选择时间'))
      } else {
        callback()
      }
    }
    var validateTableName = (rule, value, callback) => {
      if (!this.form.dataSourceName || !this.dataSourceName) {
        callback(new Error('请先选择来源信息'))
      } else {
        callback()
      }
    }
    return {
      loading: false,
      formLabelWidth: '100px',
      date: '',

      dataSourceName: {},
      tableName: {},

      disabled: true,
      form: {
        dataSourceName: '',
        node: '', //任务运行所在节点名称
        sample: '10', //抽样百分比
        tableName: '', //表名
        jobStartTime: 1, //任务开始时间
        type: '', //数据源类型
        version: '', //表版本
        oracleTableID: '', //获取oracle表的源信息需要有这ID
        sourceID: sessionStorage.getItem('sourceID'),
        sqlCondition: '', //SQL
        dataSourceID: '', //数据源ID，来自getAllDataReSource接口中的dataId
      },
      nodesList: [],
      sourceList: [],
      tableNameList: [],
      samplingData: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      rules: {
        node: [
          { required: true, message: '请选择检测节点', trigger: 'change' },
        ],
        dataSourceName: [
          { required: true, message: '请选择来源', trigger: 'change' },
        ],
        tableName: [
          { required: true, validator: validateTableName, trigger: 'change' },
        ],
        sample: [
          { required: true, message: '请选择抽样数据', trigger: 'change' },
        ],
        jobStartTime: [
          { required: true, validator: validateTime, trigger: 'change' },
        ],
      },
    }
  },
  methods: {
    changeSource(val) {
      if (val) {
        this.dataSourceName = val.dataName
        this.form.dataSourceID = val.dataId
        this.form.dataSourceName = val.dataName
        this.form.type = val.dataType
        this.disabled = false
      } else {
        this.disabled = true
        this.form.tableName = ''
        this.tableName = {}
        this.tableNameList = ''
      }
    },
    changeTableName(val) {
      if (val) {
        this.form.tableName = val.tableNameEN
        this.form.version = val.version
        this.form.oracleTableID = val.id
      }
    },
    cancelDialog(formName) {
      this.$refs[formName].resetFields()
      this.$emit('cancelModel')
    },
    handleNodes(query) {
      let _this = this
      if (query !== '') {
        _this.loading = true
        let params = {}
        return new Promise((resolve, reject) => {
          getAllNodes(params)
            .then((response) => {
              _this.loading = false
              _this.nodesList = [...response.data]
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      } else {
        _this.nodesList = []
      }
    },
    handleSource(query) {
      let _this = this
      if (query !== '') {
        _this.loading = true
        let params = {}
        return new Promise((resolve, reject) => {
          getAllDataReSource(params)
            .then((response) => {
              _this.loading = false
              _this.sourceList = [...response.data]
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      } else {
        _this.sourceList = []
      }
    },
    submit(formName) {
      let _this = this
      let jobStartTime = _this.form.jobStartTime === 1 ? 'now' : _this.date
      _this.$emit('submit', jobStartTime, formName)
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.note-size {
  font-size: 12px;
}
.el-row {
  margin-bottom: 20px;
  &:last-child {
    margin-bottom: 0;
  }
}
.el-col {
  border-radius: 4px;
  .item_title {
    text-align: right;
  }
}
.grid-content {
  border-radius: 4px;
  min-height: 36px;
}
</style>
