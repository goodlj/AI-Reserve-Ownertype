<template>
  <div class="app-container">
    <!-- <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="90px">
      <el-form-item label="PO单号" prop="poNo">
        <el-input
          v-model="queryParams.poNo"
          placeholder="请输入PO单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="预收单ID" prop="reservationId">
        <el-input
          v-model="queryParams.reservationId"
          placeholder="请输入预收单"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form> -->

    <!-- <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:order:add']"
        >新增</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['system:order:edit']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:order:remove']"
        >删除</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:order:export']"
        >导出</el-button>
      </el-col>
      <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
    </el-row> -->

    <el-table v-loading="loading" :data="orderList" border @selection-change="handleSelectionChange">
      <!-- <el-table-column type="selection" width="55" align="center" /> -->
      <!-- <el-table-column label="自增主键ID" align="center" prop="id" /> -->
      <el-table-column label="预收单ID" align="center" prop="reservationId" />
      <!-- <el-table-column label="单据ID" align="center" prop="poId" /> -->
      <el-table-column label="PO单号" align="center" prop="poNo" width="180"/>
      <el-table-column label="单据行号" align="center" prop="poLineNo" />
      <el-table-column label="货主代码" align="center" prop="cargoOwnerNo" />
      <el-table-column label="货主名称" align="center" prop="cargoOwnerName" width="180"/>
      <!-- <el-table-column label="货主endId" align="center" prop="cargoOwnerEntId" width="160"/>
      <el-table-column label="货主refendId" align="center" prop="cargoOwnerRefEntId" width="180"/> -->
      <el-table-column label="供应商代码" align="center" prop="supplierNo" width="160"/>
      <el-table-column label="供应商名称" align="center" prop="supplierName" width="200"/>
      <!-- <el-table-column label="供应商名称id-码上放心" align="center" prop="supplierEntId" width="160"/>
      <el-table-column label="供应商名称查询id-码上放心" align="center" prop="supplierRefEntId" width="200"/> -->
      <el-table-column label="供应商地址" align="center" prop="supplierAddress" width="280"/>
      <el-table-column label="制单人" align="center" prop="creator" />
      <el-table-column label="业务员" align="center" prop="staff" />
      <el-table-column label="预付款标识" align="center" prop="advancePayFlag" width="100"/>
      <el-table-column label="参考编号" align="center" prop="refNo" width="160"/>
      <el-table-column label="制单时间" align="center" prop="billTime" width="120">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.billTime, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="产品代码" align="center" prop="productCode" width="150"/>
      <el-table-column label="产品编码" align="center" prop="productNo" width="150"/>
      <el-table-column label="商品名称" align="center" prop="productName" width="150"/>
      <el-table-column label="单价" align="center" prop="price" />
      <el-table-column label="药品id" align="center" prop="drugId" width="140"/>
      <el-table-column label="国药准字" align="center" prop="approvalNo" width="150"/>
      <el-table-column label="中包装数量" align="center" prop="midPackageQuantity" />
      <el-table-column label="大包装数量" align="center" prop="bigPackageQuantity" />
      <el-table-column label="单位" align="center" prop="saleUnit" />
      <el-table-column label="规格" align="center" prop="productSpecifications" width="100"/>
      <el-table-column label="厂家" align="center" prop="manufacturer" width="180"/>
      <el-table-column label="是否医保用药" align="center" prop="medicalInsurance" />
      <el-table-column label="上市许可持有人" align="center" prop="certOwner" width="180"/>
      <el-table-column label="商品条码" align="center" prop="barcode" />
      <el-table-column label="产地" align="center" prop="producingArea" width="180"/>
      <el-table-column label="数量" align="center" prop="quantity" />
      <el-table-column label="产品编号" align="center" prop="productNo" />
      <el-table-column label="是否冷链产品" align="center" prop="isColdProduct" />
      <el-table-column label="产品类型" align="center" prop="productType" />
      <el-table-column label="质量标准" align="center" prop="qualityStd" />
      <el-table-column label="生产日期" align="center" prop="produceDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.produceDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="有效期" align="center" prop="expireDate" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.expireDate, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="批号" align="center" prop="productBatchNo" />
      <!-- <el-table-column label="操作" fixed="right" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:order:edit']"
          >修改</el-button>
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:order:remove']"
          >删除</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改预审单对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="单据ID" prop="poId">
          <el-input v-model="form.poId" placeholder="请输入单据ID" />
        </el-form-item>
        <el-form-item label="单据号" prop="poNo">
          <el-input v-model="form.poNo" placeholder="请输入单据号" />
        </el-form-item>
        <el-form-item label="单据行号" prop="poLineNo">
          <el-input v-model="form.poLineNo" placeholder="请输入单据行号" />
        </el-form-item>
        <el-form-item label="产品代码" prop="cargoOwnerNo">
          <el-input v-model="form.cargoOwnerNo" placeholder="请输入产品代码" />
        </el-form-item>
        <el-form-item label="货主名称" prop="cargoOwnerName">
          <el-input v-model="form.cargoOwnerName" placeholder="请输入货主名称" />
        </el-form-item>
        <el-form-item label="货主endId" prop="cargoOwnerEntId">
          <el-input v-model="form.cargoOwnerEntId" placeholder="请输入货主endId" />
        </el-form-item>
        <el-form-item label="货主refendId" prop="cargoOwnerRefEntId">
          <el-input v-model="form.cargoOwnerRefEntId" placeholder="请输入货主refendId" />
        </el-form-item>
        <el-form-item label="供应商代码" prop="supplierNo">
          <el-input v-model="form.supplierNo" placeholder="请输入供应商代码" />
        </el-form-item>
        <el-form-item label="供应商名称" prop="supplierName">
          <el-input v-model="form.supplierName" placeholder="请输入供应商名称" />
        </el-form-item>
        <el-form-item label="供应商名称id-码上放心" prop="supplierEntId">
          <el-input v-model="form.supplierEntId" placeholder="请输入供应商名称id-码上放心" />
        </el-form-item>
        <el-form-item label="供应商名称查询id-码上放心" prop="supplierRefEntId">
          <el-input v-model="form.supplierRefEntId" placeholder="请输入供应商名称查询id-码上放心" />
        </el-form-item>
        <el-form-item label="供应商地址" prop="supplierAddress">
          <el-input v-model="form.supplierAddress" type="textarea" placeholder="请输入内容" />
        </el-form-item>
        <el-form-item label="制单人" prop="creator">
          <el-input v-model="form.creator" placeholder="请输入制单人" />
        </el-form-item>
        <el-form-item label="业务员" prop="staff">
          <el-input v-model="form.staff" placeholder="请输入业务员" />
        </el-form-item>
        <el-form-item label="预付款标识" prop="advancePayFlag">
          <el-input v-model="form.advancePayFlag" placeholder="请输入预付款标识" />
        </el-form-item>
        <el-form-item label="参考编号" prop="refNo">
          <el-input v-model="form.refNo" placeholder="请输入参考编号" />
        </el-form-item>
        <el-form-item label="制单时间" prop="billTime">
          <el-date-picker clearable
            v-model="form.billTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择制单时间">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="商品编码" prop="productCode">
          <el-input v-model="form.productCode" placeholder="请输入商品编码" />
        </el-form-item>
        <el-form-item label="商品名称" prop="productName">
          <el-input v-model="form.productName" placeholder="请输入商品名称" />
        </el-form-item>
        <el-form-item label="单价" prop="price">
          <el-input v-model="form.price" placeholder="请输入单价" />
        </el-form-item>
        <el-form-item label="药品id" prop="drugId">
          <el-input v-model="form.drugId" placeholder="请输入药品id" />
        </el-form-item>
        <el-form-item label="国药准字" prop="approvalNo">
          <el-input v-model="form.approvalNo" placeholder="请输入国药准字" />
        </el-form-item>
        <el-form-item label="中包装数量" prop="midPackageQuantity">
          <el-input v-model="form.midPackageQuantity" placeholder="请输入中包装数量" />
        </el-form-item>
        <el-form-item label="大包装数量" prop="bigPackageQuantity">
          <el-input v-model="form.bigPackageQuantity" placeholder="请输入大包装数量" />
        </el-form-item>
        <el-form-item label="单位" prop="saleUnit">
          <el-input v-model="form.saleUnit" placeholder="请输入单位" />
        </el-form-item>
        <el-form-item label="规格" prop="productSpecifications">
          <el-input v-model="form.productSpecifications" placeholder="请输入规格" />
        </el-form-item>
        <el-form-item label="厂家" prop="manufacturer">
          <el-input v-model="form.manufacturer" placeholder="请输入厂家" />
        </el-form-item>
        <el-form-item label="是否医保用药" prop="medicalInsurance">
          <el-input v-model="form.medicalInsurance" placeholder="请输入是否医保用药" />
        </el-form-item>
        <el-form-item label="上市许可持有人" prop="certOwner">
          <el-input v-model="form.certOwner" placeholder="请输入上市许可持有人" />
        </el-form-item>
        <el-form-item label="商品条码" prop="barcode">
          <el-input v-model="form.barcode" placeholder="请输入商品条码" />
        </el-form-item>
        <el-form-item label="产地" prop="producingArea">
          <el-input v-model="form.producingArea" placeholder="请输入产地" />
        </el-form-item>
        <el-form-item label="数量" prop="quantity">
          <el-input v-model="form.quantity" placeholder="请输入数量" />
        </el-form-item>
        <el-form-item label="产品编号" prop="productNo">
          <el-input v-model="form.productNo" placeholder="请输入产品编号" />
        </el-form-item>
        <el-form-item label="是否冷链产品" prop="isColdProduct">
          <el-input v-model="form.isColdProduct" placeholder="请输入是否冷链产品" />
        </el-form-item>
        <el-form-item label="质量标准" prop="qualityStd">
          <el-input v-model="form.qualityStd" placeholder="请输入质量标准" />
        </el-form-item>
        <el-form-item label="生产日期" prop="lotAtt01">
          <el-date-picker clearable
            v-model="form.lotAtt01"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择生产日期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="有效期" prop="lotAtt02">
          <el-date-picker clearable
            v-model="form.lotAtt02"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="请选择有效期">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="批号" prop="lotAtt04">
          <el-input v-model="form.lotAtt04" placeholder="请输入批号" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listExpireDate, getOrder, delOrder, addOrder, updateOrder } from "@/api/system/order";

export default {
  name: "Order",
  data() {
    return {
      // 遮罩层
      loading: true,
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      // 显示搜索条件
      showSearch: true,
      // 总条数
      total: 0,
      // 预审单表格数据
      orderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        // poNo:"",
        // reservationId:null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询预审单列表 */
    getList() {
      this.loading = true;
      listExpireDate().then(response => {
        this.orderList = response.data;
        // this.total = response.total;
        this.loading = false;
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        id: null,
        poId: null,
        poNo: null,
        poLineNo: null,
        cargoOwnerNo: null,
        cargoOwnerName: null,
        cargoOwnerEntId: null,
        cargoOwnerRefEntId: null,
        supplierNo: null,
        supplierName: null,
        supplierEntId: null,
        supplierRefEntId: null,
        supplierAddress: null,
        creator: null,
        staff: null,
        advancePayFlag: null,
        refNo: null,
        billTime: null,
        productCode: null,
        productName: null,
        price: null,
        drugId: null,
        approvalNo: null,
        midPackageQuantity: null,
        bigPackageQuantity: null,
        saleUnit: null,
        productSpecifications: null,
        manufacturer: null,
        medicalInsurance: null,
        certOwner: null,
        barcode: null,
        producingArea: null,
        quantity: null,
        productNo: null,
        isColdProduct: null,
        productType: null,
        qualityStd: null,
        lotAtt01: null,
        lotAtt02: null,
        lotAtt04: null,
        createTime: null,
        updateTime: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加预审单";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getOrder(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改预审单";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateOrder(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addOrder(this.form).then(response => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除预审单编号为"' + ids + '"的数据项？').then(function() {
        return delOrder(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('system/order/export', {
        ...this.queryParams
      }, `order_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
