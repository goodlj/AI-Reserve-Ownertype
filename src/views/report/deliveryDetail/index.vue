<template>
  <div class="app-container">
    <!-- 查询表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true">
      <!-- 原始订单号 -->
      <el-form-item label="原始订单号" prop="originOrderNo">
        <el-input
          v-model="queryParams.originOrderNo"
          placeholder="请输入原始订单号"
          clearable
          style="width: 220px"
        />
      </el-form-item>
      <!-- 货主编码 -->
      <el-form-item label="货主编码" prop="ownerCode">
        <el-input
          v-model="queryParams.ownerCode"
          placeholder="请输入货主编码"
          clearable
          style="width: 220px"
        />
      </el-form-item>
      <!-- 商品编码 -->
      <el-form-item label="商品编码" prop="goodsCode">
        <el-input
          v-model="queryParams.goodsCode"
          placeholder="请输入商品编码（模糊查询）"
          clearable
          style="width: 220px"
        />
      </el-form-item>
      <!-- 发货时间范围 -->
      <el-form-item label="发货时间">
        <el-date-picker
          v-model="deliveryTimeRange"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd HH:mm:ss"
          style="width: 350px"
        />
      </el-form-item>
      <!-- 按钮组 -->
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery"
          >查询</el-button
        >
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
        <el-button type="success" icon="el-icon-download" @click="handleExport"
          >导出</el-button
        >
      </el-form-item>
    </el-form>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="tableData"
      stripe
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="货主编码" prop="ownerCode" align="center" />
      <el-table-column
        label="货主名称"
        prop="ownerName"
        align="center"
        min-width="180"
      />
      <el-table-column
        label="发货方"
        prop="issueParty"
        align="center"
        min-width="180"
      />
      <el-table-column
        label="发货时间"
        prop="deliveryTime"
        align="center"
        min-width="180"
      />
      <el-table-column
        label="发货地址"
        prop="shipperAddress"
        align="center"
        :show-overflow-tooltip="true"
        min-width="180"
      />
      <el-table-column
        label="送达时间"
        prop="serviceTime"
        align="center"
        min-width="180"
      />
      <el-table-column
        label="收货公司"
        prop="consigneeCompany"
        align="center"
        :show-overflow-tooltip="true"
        min-width="180"
      />
      <el-table-column
        label="收货地址"
        prop="consigneeAddress"
        align="center"
        :show-overflow-tooltip="true"
        min-width="180"
      />
      <el-table-column
        label="原始订单号"
        prop="originOrderNo"
        align="center"
        min-width="160"
      />
      <el-table-column
        label="商品编码"
        prop="goodsCode"
        align="center"
        min-width="130"
      />
      <el-table-column
        label="商品名称"
        prop="goodsName"
        align="center"
        :show-overflow-tooltip="true"
        min-width="180"
      />
      <el-table-column
        label="商品规格"
        prop="goodsFormat"
        align="center"
        min-width="100"
      />
      <el-table-column label="数量单位" prop="numberUnit" align="center" />
      <el-table-column label="包装类型" prop="packageType" align="center" />
      <el-table-column
        label="生产厂家"
        prop="manufacturer"
        align="center"
        min-width="200"
      />
      <el-table-column
        label="有效期"
        prop="expDate"
        align="center"
        min-width="180"
      />
      <el-table-column label="商品数量" prop="number" align="center" />
      <el-table-column label="总数量" prop="totalNumber" align="center" />
      <el-table-column
        label="车牌号"
        prop="vehicleNo"
        align="center"
        min-width="130"
      />
      <el-table-column label="司机姓名" prop="driverName" align="center" />
      <el-table-column label="承运商" prop="carrierName" align="center" />
      <el-table-column
        label="运单号"
        prop="waybillNo"
        align="center"
        min-width="200"
      />
      <el-table-column
        label="相关人员"
        prop="personnelName"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="运输区域"
        prop="routeArea"
        align="center"
        min-width="120"
      />
    </el-table>

    <!-- 分页组件 -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />
  </div>
</template>

<script>
import { blobValidate } from "@/utils/ruoyi";
import {
  listDeliveryDetailReport,
  exportDeliveryDetailReport,
} from "@/api/system/report/deliveryDetail";

export default {
  name: "DeliveryDetailReport",
  components: {},
  data() {
    return {
      loading: false,
      tableData: [],
      total: 0,
      deliveryTimeRange: [], // 时间范围绑定
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        originOrderNo: "",
        ownerCode: "",
        goodsCode: "",
        deliveryTimeStart: "",
        deliveryTimeEnd: "",
      },
      ids: [], // 选中的ID集合
      single: true, // 是否单选
      multiple: false, // 是否多选
    };
  },
  watch: {
    // 监听时间范围变化，拆分开始/结束时间
    deliveryTimeRange(val) {
      if (val && val.length === 2) {
        this.queryParams.deliveryTimeStart = val[0];
        this.queryParams.deliveryTimeEnd = val[1];
      } else {
        this.queryParams.deliveryTimeStart = "";
        this.queryParams.deliveryTimeEnd = "";
      }
    },
  },
  created() {
    // this.getList(); // 页面加载时查询数据
  },
  methods: {
    // 查询数据列表
    getList() {
      this.loading = true;
      listDeliveryDetailReport(this.queryParams).then((response) => {
        this.tableData = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 点击查询
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    // 重置查询条件
    resetQuery() {
      this.$refs.queryForm.resetFields();
      this.deliveryTimeRange = [];
      this.queryParams.pageNum = 1;
      this.getList();
    },
    // 导出Excel
    handleExport() {
      this.loading = true;
      exportDeliveryDetailReport(this.queryParams).then((response) => {
        // this.download(response.msg); // 若依下载工具
        // 创建 Blob 对象
        // console.log(response.size);
        const isBlob = blobValidate(response);
        if (isBlob) {
          const blob = new Blob([response], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          // 创建 <a> 标签并触发下载
          const a = document.createElement("a");
          // 创建临时 URL
          const url = URL.createObjectURL(blob);
          console.log(url);

          a.href = url;
          a.download = "配送明细表.xlsx"; // 设置下载文件名
          document.body.appendChild(a); // 将 <a> 添加到 DOM 中（可选）
          a.click(); // 触发点击事件

          // 清理资源
          window.URL.revokeObjectURL(url);
          a.remove(); // 移除 <a> 标签
        }

        this.loading = false;
      });
    },
    // 表格选择事件
    handleSelectionChange(val) {
      this.ids = val.map((item) => item.originOrderNo);
      this.single = val.length !== 1;
      this.multiple = val.length > 1;
    },
  },
};
</script>
<style scoped lang="scss">
::v-deep .el-table__empty-block {
  width: 100%;
  min-width: 100%;
  max-width: 100%;
}
</style>