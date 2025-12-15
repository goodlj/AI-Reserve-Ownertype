<template>
  <div class="json-panel-viewer" :style="{height: height + 'px'}">
    <div class="header">
      <el-descriptions size="small" :column="2" border>
        <template v-for="(value, k) in headerData">
          <el-descriptions-item
            v-if="show || !headerHiddenKeys.includes(k)" 
            :key="k"
            :label="getKeyByDict(k)"
          >
            {{ value }}
          </el-descriptions-item>
        </template>
        <template slot="title">
          <span class="title">头信息&nbsp;&nbsp;&nbsp;&nbsp;</span>
          <!-- <a href="javascript:void(0)" class="link" @click="toggleShow">
            [{{ show ? '重点信息' : '所有信息' }}]
          </a> -->
        </template>
      </el-descriptions>
    </div>
    <div class="details">
      <div class="title">明细信息</div>
      <div class="item" v-for="(item, index) in detailsData" :key="index">
        <el-descriptions title="" size="small" :column="2" border>
          <template v-for="(value, key) in item">
            <el-descriptions-item 
              v-if="show || !detailHiddenKeys.includes(key)" 
              :key="key"
              :label="getKeyByDict(key)"
            >
              {{ value }}
            </el-descriptions-item>
          </template>
        </el-descriptions>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'JsonPanelViewer',
  props: {
    data: {
      type: Object,
      default: () => ({})
    },
    detailKey: {
      type: String,
      default: ""
    },
    height: {
      type: Number,
      default: 430
    },
    headerHiddenKeys: {
      type: Array,
      default: () => []
    },
    detailHiddenKeys: {
      type: Array,
      default: () => []
    },
    dict: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      show: false,
      headerData: {},
      detailsData: []
    };
  },
  watch: {
    data: {
      immediate: true,
      handler() {
        this.updateData();
      }
    }
  },
  mounted() {
    this.updateData();
  },
  methods: {
    updateData() {
      const headerInfo = {};
      for (const key in this.data) {
        if (key !== this.detailKey) {
          headerInfo[key] = this.data[key];
        } else {
          this.detailsData = this.data[key];
        }
      }
      this.headerData = headerInfo;
    },
    // getKeyByDict(key) {
    //   return this.dict && this.dict[key] ? this.dict[key] : key;
    // },
    getKeyByDict(key){
        if(this.dict&&this.dict[key]){
            return this.dict[key];
        }else{
            return key;
        }
    },
    toggleShow() {
      this.show = !this.show;
    }
  }
};
</script>

<style lang="scss" scoped>
.json-panel-viewer {
  overflow-x: hidden;
  overflow-y: auto;
  margin-top: 10px;
  
  .link {
    font-size: 12px;
    color: rgb(24, 120, 238);
  }
  .title{
    font-size: 14px;
  }
  .details {
    margin-top: 10px;
    
    .title {
      font-size: 12px;
      font-weight: bold;
    }
    
    .item {
      margin-top: 10px;
    }
  }
}

::v-deep .el-descriptions__label.el-descriptions__cell.is-bordered-label {
  width: 80px;
}
</style>