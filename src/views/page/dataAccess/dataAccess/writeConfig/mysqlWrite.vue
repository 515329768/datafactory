<template>
  <div class="mysql-wrap">
    <div class="header-title" v-if="notSdb">前置策略</div>
    <el-form-item label="清除历史数据：" v-if="notSdb">
      <el-radio-group v-model="params.delete" @change="updateData">
        <el-radio
          :key="index"
          :label="item.value"
          v-for="(item, index) in deleteOptions"
          >{{ item.label }}</el-radio
        >
      </el-radio-group>
    </el-form-item>
    <div class="header-title">输出策略</div>
    <el-row>
      <el-col :span="8">
        <el-form-item label="批量输出规模：" prop="batchSize">
          <el-input-number
            v-model="params.batchSize"
            controls-position="right"
            :min="0"
            :precision="0"
            style="width: calc(100% - 50px)"
            @change="updateData"
          ></el-input-number>
          <span class="textSuffix">条/次</span>

          <el-popover
            class="write-mode-item-popover"
            placement="right"
            trigger="hover"
            width="200"
          >
            <span>
              mysql数据库建议设置2000；<br />
              doris数据库建议设置1000000。</span
            >
            <el-icon><el-icon-question /></el-icon>
          </el-popover>
        </el-form-item>
      </el-col>

      <el-col :span="8" v-if="notSdb">
        <el-form-item label="写入模式：">
          <el-radio-group v-model="params.writerMode" @change="updateData">
            <span
              class="write-mode-item"
              :key="index"
              v-for="(item, index) in writeModeOptions"
            >
              <el-radio class="write-mode-item-radio" :label="item.value">{{
                item.label
              }}</el-radio>
              <el-popover
                class="write-mode-item-popover"
                placement="right"
                trigger="hover"
                width="200"
                v-if="item.tip"
              >
                <span>{{ item.tip }}</span>
                <el-icon><el-icon-question /></el-icon>
              </el-popover>
            </span>
          </el-radio-group>
        </el-form-item>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
export default {
  components: {
    ElIconQuestion,
  },
  name: 'preStrategy',
  props: {
    value: {
      type: Object,
      defalut: () => ({
        delete: false,
        writerMode: 'insert',
      }),
    },
    dataType: {
      type: String,
      default: 'sdb',
    },
  },
  computed: {
    notSdb() {
      return this.dataType && this.dataType.toLowerCase() !== 'sdb'
    },
  },
  data() {
    return {
      params: {
        delete: false,
        writerMode: 'insert',
      },
      deleteValue: false,
      deleteOptions: [
        {
          label: '是',
          value: true,
        },
        {
          label: '否',
          value: false,
        },
      ],
      writeModeOptions: [
        {
          label: '直接写入',
          value: 'insert',
          tip: 'insert into语法，批量写入表',
        },
        {
          label: '替换写入',
          value: 'replace',
          tip: 'replace into语法，当主键冲突时，会执行delete+insert操作',
        },
      ],
    }
  },
  methods: {
    updateData() {
      this.$emit('input', this.params)
    },
  },
  watch: {
    value: {
      handler(newVal) {
        this.params = {
          ...newVal,
          delete: newVal.delete || false,
          writerMode: newVal.writerMode || 'insert',
        }
      },
      deep: true,
      immediate: true,
    },
  },
}
</script>

<style lang="scss" scoped>
.mysql-wrap {
  .write-mode-item {
    .write-mode-item-popover {
      margin: 0 10px 0 -25px;
    }
  }
}
</style>
