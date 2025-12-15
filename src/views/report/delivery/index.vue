<template>
  <div class="app-container">
    <!-- 查询表单 -->
    <el-form :model="queryParams" ref="queryForm" size="small" :inline="true">
      <!-- 订单编号查询 -->
      <el-form-item label="订单编号" prop="orderNo">
        <el-input
          v-model="queryParams.orderNo"
          placeholder="请输入订单编号"
          clearable
          style="width: 200px"
        />
      </el-form-item>
      <!-- 仓库ID查询 -->
      <el-form-item label="仓库ID" prop="warehouseld">
        <el-input
          v-model="queryParams.warehouseld"
          placeholder="请输入仓库ID"
          clearable
          style="width: 200px"
        />
      </el-form-item>
      <!-- 发货时间范围查询 -->
      <el-form-item label="发货时间">
        <el-date-picker
          v-model="startTimeRange"
          type="datetimerange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd HH:mm:ss"
          style="width: 350px"
        />
      </el-form-item>
      <!-- 查询/重置按钮 -->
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
      <el-table-column label="订单编号" prop="orderNo" align="center" />
      <el-table-column label="仓库ID" prop="warehouseld" align="center" />
      <el-table-column label="发货时间" prop="startTime" align="center" />
      <el-table-column label="送达时间" prop="endTime" align="center" />
      <el-table-column label="出发温度" prop="startTemp" align="center" />
      <el-table-column label="到达温度" prop="endTemp" align="center" />
      <el-table-column label="温控方式" prop="tempController" align="center" />
      <el-table-column
        label="运输订单号"
        prop="transportOrderNo"
        align="center"
      />
      <el-table-column label="车辆类型" prop="vehicleType" align="center" />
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
  listDeliveryReport,
  exportDeliveryReport,
} from "@/api/system/report/delivery";

export default {
  name: "DeliveryReport",
  components: {},
  data() {
    return {
      loading: false, // 加载状态
      tableData: [], // 表格数据
      total: 0, // 总条数
      startTimeRange: [], // 时间范围绑定
      queryParams: {
        // 查询参数（与后端Query类对应）
        pageNum: 1,
        pageSize: 10,
        orderNo: "",
        warehouseld: "",
        startTimeStart: "",
        startTimeEnd: "",
        // startTimeRange: [] // 时间范围绑定
      },
    };
  },
  watch: {
    // 监听时间范围变化，拆分为开始/结束时间
    startTimeRange(val) {
      if (val && val.length === 2) {
        this.queryParams.startTimeStart = val[0];
        this.queryParams.startTimeEnd = val[1];
      } else {
        this.queryParams.startTimeStart = "";
        this.queryParams.startTimeEnd = "";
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
      listDeliveryReport(this.queryParams).then((response) => {
        this.tableData = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    // 点击查询按钮
    handleQuery() {
      this.queryParams.pageNum = 1; // 重置页码为1
      this.getList();
    },
    // 重置查询条件
    resetQuery() {
      this.$refs.queryForm.resetFields();
      this.startTimeRange = []; // 重置时间范围
      this.queryParams.pageNum = 1;
      this.getList();
    },
    // 导出Excel
    handleExport() {
      this.loading = true;
      exportDeliveryReport(this.queryParams).then((response) => {
        //   this.download(response.msg); // 若依下载工具
        const isBlob = blobValidate(response);
        if (isBlob) {
          // 创建 Blob 对象
          const blob = new Blob([response], {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          });
          // 创建 <a> 标签并触发下载
          const a = document.createElement("a");
          // 创建临时 URL
          const url = URL.createObjectURL(blob);
          a.href = url;
          a.download = "配送报表.xlsx"; // 设置下载文件名
          document.body.appendChild(a); // 将 <a> 添加到 DOM 中（可选）
          a.click(); // 触发点击事件

          // 清理资源
          window.URL.revokeObjectURL(url);
          a.remove(); // 移除 <a> 标签
        }

        this.loading = false;
      });
    },
    // 表格选择事件（可选）
    handleSelectionChange(val) {
      this.ids = val.map((item) => item.orderNo);
      this.single = val.length !== 1;
      this.multiple = val.length > 1;
    },
  },
};
</script>