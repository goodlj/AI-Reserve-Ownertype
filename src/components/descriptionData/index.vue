<template>
  <div class="descriptionDetail">
    <div class="title">明细信息</div>
    <div
      v-for="(item, index) in productDetail"
      :key="index"
      class="descriptionDetailItem"
    >
      <el-descriptions title="" size="small" :column="2" border>
        <template slot="extra" v-if="isNeedBtn">
          <div class="abnormalReason">
            <el-select
              v-model="abnormalMark"
              placeholder="请选择"
              clearable
            >
              <el-option
                v-for="dict in dict.type.abnormal_mark"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
            <div class="abnormalBtn">
              <el-button type="warning" plain size="small">提交</el-button>
            </div>
          </div>
        </template>
        <template v-for="(values, idx) in item">
          <el-descriptions-item
            v-if="!excludeKeys.includes(idx)"
            :key="idx"
            :label="getAsnlabels(idx)"
          >
            {{ values }}
          </el-descriptions-item>
        </template>
      </el-descriptions>
    </div>
  </div>
</template>

<script>
export default {
  name: "descriptionData",
  dicts: ["abnormal_mark"],
  props: {
    isNeedBtn:{
      type:Boolean,
      default:false,
    },
    productData: {
      type: Array,
      default: () => [],
    },
    fieldDict: {
      type: Object,
      default: () => ({}),
    },
    excludeKeys: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      //异常标记值
      abnormalMark:"",
      productDetail: [],
    };
  },
  watch: {
    productData: {
      handler() {
        this.listData();
      },
      immediate: true,
    },
  },
  methods: {
    listData() {
      this.productDetail = this.productData;
    },
    getAsnlabels(key) {
      if (this.fieldDict && this.fieldDict[key]) {
        return this.fieldDict[key];
      } else {
        return key;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
// .title {
//   font-size: 14px;
//   margin-bottom: 10px;
// }
// ::v-deep .el-descriptions-item__label.is-bordered-label {
//   width: 22%;
// }
.descriptionDetail {
  height: 350px;
  overflow-y: auto;
  .title {
    font-size: 14px;
    margin-bottom: 10px;
  }
  .descriptionDetailItem {
    margin-top: 10px;
    display: flex;
    flex-direction: column;
    // ::v-deep .el-descriptions__title {
    //   font-size: 14px;
    // }
    .abnormalReason{
      display: flex;
      justify-content: flex-start;
      align-items: center;
      .abnormalBtn{
        margin-left: 10px;
      }
    }
  }
}
</style>