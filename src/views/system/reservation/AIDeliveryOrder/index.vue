<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryRef"
      :inline="true"
      v-show="showSearch"
      label-width="100px"
    >
      <el-form-item label="车牌" prop="numberplate">
        <el-input
          v-model="queryParams.numberplate"
          placeholder="请输入车牌"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="ASN单号" prop="asnNo">
        <el-input
          v-model="queryParams.asnNo"
          placeholder="请输入ASN单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="源单号" prop="supplierOutNo">
        <el-input
          v-model="queryParams.supplierOutNo"
          placeholder="请输入源单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="审核状态" prop="status">
        <el-select
          v-model="queryParams.status"
          style="width: 120px"
          placeholder="请选择审核状态"
          clearable
        >
          <el-option
            v-for="dict in dict.type.ai_bill_aduit_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="送货单位" prop="deliveryCompany">
        <el-input
          v-model="queryParams.deliveryCompany"
          placeholder="请输入送货单位"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="货主名称" prop="cargoOwnerName">
        <el-input
          v-model="queryParams.cargoOwnerName"
          placeholder="请输入货主名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="货主编码" prop="cargoOwnerCode">
        <el-input
          v-model="queryParams.cargoOwnerCode"
          placeholder="请输入货主编码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <p>
      <el-tag
        >单据图片识别和审单都会在后台自动处理，具体配置可查看
        <router-link style="text-decoration: underline" to="/monitor/job"
          >定时器配置</router-link
        ></el-tag
      >
    </p>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          @click="handleAddSimple"
          v-hasPermi="['reservation:AIDeliveryOrder:add']"
          >预约</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-picture"
          :disabled="single"
          @click="handleRestPicData"
          :loading="eyeLoading"
          v-hasPermi="['reservation:AIDeliveryOrder:edit']"
          >识别单据</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-position"
          :disabled="single"
          @click="handleAudit"
          :loading="auditLoading"
          v-hasPermi="['reservation:AIDeliveryOrder:audit']"
          >系统审单</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-view"
          :disabled="single"
          @click="openAuditDialog"
          v-hasPermi="['reservation:AIDeliveryOrder:audit']"
          >人工审单</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['reservation:AIDeliveryOrder:edit']"
          >修改 / 特殊操作</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['reservation:AIDeliveryOrder:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          @click="handleExport"
          v-hasPermi="['reservation:AIDeliveryOrder:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row>

    <el-table
      v-loading="loading"
      border
      :data="AIDeliveryOrderList"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column label="ID" align="center" prop="id" width="180" />
      <el-table-column
        label="车牌"
        align="center"
        prop="numberplate"
        width="160"
      />
      <el-table-column
        label="单据图片"
        align="center"
        prop="picPath"
        width="100"
      >
        <template slot-scope="scope">
          <image-preview
            :src="scope.row.picPath"
            :width="32"
            :height="32"
          ></image-preview>
        </template>
      </el-table-column>
      <el-table-column label="ASN单号" align="center" prop="asnNo" />
      <el-table-column
        label="源单号"
        align="center"
        prop="supplierOutNo"
        width="160"
      />
      <el-table-column label="审核状态" align="center" prop="status">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.ai_bill_aduit_status"
            :value="scope.row.status"
          />
        </template>
      </el-table-column>
      <el-table-column label="推送状态" align="center" prop="pushStatus">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.push_status"
            :value="scope.row.pushStatus"
          />
        </template>
      </el-table-column>
      <el-table-column label="失败代码" align="center" prop="errorCode">
        <template slot-scope="scope">
          <dict-tag
            :options="dict.type.ai_bill_audit_errorcode"
            :value="scope.row.errorCode"
          />
        </template>
      </el-table-column>
      <el-table-column
        label="货主名称"
        align="center"
        prop="cargoOwnerName"
        width="180"
      />
      <el-table-column
        label="货主编码"
        align="center"
        prop="cargoOwnerCode"
        width="160"
      />
      <el-table-column
        label="操作"
        align="center"
        width="200"
        fixed="right"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <el-button
            type="text"
            icon="el-icon-view"
            @click="handleDetail(scope.row)"
            >其他详情</el-button
          >
          <el-button
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['reservation:AIDeliveryOrder:remove']"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="queryParams.pageNum"
      :limit.sync="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改送货订单信息对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="800px" append-to-body>
      <el-form
        ref="AIDeliveryOrderRef"
        :model="form"
        :rules="rules"
        label-width="130px"
      >
        <el-form-item label="车牌" prop="numberplate">
          <el-input v-model="form.numberplate" placeholder="请输入车牌" />
        </el-form-item>
        <el-form-item label="采购单图片地址" prop="picPath">
          <image-upload :limit="1" v-model="form.picPath"></image-upload>
        </el-form-item>
        <el-form-item label="图片解析内容">
          <editor v-model="form.picContent" :min-height="192" />
        </el-form-item>
        <el-form-item label="ASN单号" prop="asnNo">
          <el-input v-model="form.asnNo" placeholder="请输入wms 单号" />
        </el-form-item>
        <el-form-item label="源单号" prop="supplierOutNo">
          <el-input
            v-model="form.supplierOutNo"
            placeholder="请输入供应商出库单号"
          />
        </el-form-item>
        <el-form-item label="审核状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio
              v-for="dict in dict.type.ai_bill_aduit_status"
              :key="dict.value"
              :label="parseInt(dict.value)"
              >{{ dict.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <el-form-item label="失败代码" prop="errorCode">
          <el-radio-group v-model="form.errorCode">
            <el-radio
              v-for="dict in dict.type.ai_bill_audit_errorcode"
              :key="dict.value"
              :label="parseInt(dict.value)"
              >{{ dict.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <el-form-item label="审核失败原因" prop="errorMsg">
          <el-input v-model="form.errorMsg" placeholder="请输入审核失败原因" />
        </el-form-item>
        <el-form-item label="生产厂家" prop="manufacturer">
          <el-input v-model="form.manufacturer" placeholder="请输入生产厂家" />
        </el-form-item>
        <el-form-item label="送货单位" prop="deliveryCompany">
          <el-input
            v-model="form.deliveryCompany"
            placeholder="请输入送货单位"
          />
        </el-form-item>
        <el-form-item label="货主名称" prop="cargoOwnerName">
          <el-input
            v-model="form.cargoOwnerName"
            placeholder="请输入货主名称"
          />
        </el-form-item>
        <el-form-item label="货主编码" prop="cargoOwnerCode">
          <el-input
            v-model="form.cargoOwnerCode"
            placeholder="请输入货主编码"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 预约对话框 -->
    <el-dialog
      title="预约"
      :visible.sync="openSimple"
      width="800px"
      append-to-body
    >
      <el-form
        ref="SimpleAIDeliveryOrderRef"
        :model="form"
        :rules="rules"
        label-width="130px"
      >
        <el-form-item label="车牌" prop="numberplate">
          <el-input v-model="form.numberplate" placeholder="请输入车牌" />
        </el-form-item>
        <el-form-item label="采购单图片地址" prop="picPath">
          <image-upload :limit="1" v-model="form.picPath"></image-upload>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFormSimple">确 定</el-button>
        <el-button @click="cancelSimple">取 消</el-button>
      </div>
    </el-dialog>

    <!-- 详情抽屉 -->
    <el-drawer
      title="详情"
      :visible.sync="detailDrawer"
      size="40%"
      :direction="direction"
      :wrapperClosable="false"
    >
      <el-descriptions :column="1" :labelStyle="{ width: '150px' }" border>
        <el-descriptions-item label="ID">{{
          detailRow.id || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="上游单号">{{
          detailRow.supplierOutNo || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="车牌">{{
          detailRow.numberplate || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="货主编码">{{
          detailRow.cargoOwnerCode || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="货主名称">{{
          detailRow.cargoOwnerName || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="错误代码">{{
          detailRow.errorCode || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="错误原因">{{
          detailRow.errorMsg || "-"
        }}</el-descriptions-item>
        <el-descriptions-item label="单据图片">
          <image-preview :src="detailRow.picPath" :width="60" :height="60" />
        </el-descriptions-item>
        <el-descriptions-item label="图片内容">
          <!-- <JsonViewer :jsondata="detailRow.picContent"></JsonViewer> -->
          <JsonViewer :value="detailRow.picContent" copyable></JsonViewer>
        </el-descriptions-item>
      </el-descriptions>
    </el-drawer>
  </div>
</template>

<script>
import {
  listAIDeliveryOrder,
  getAIDeliveryOrder,
  delAIDeliveryOrder,
  addAIDeliveryOrder,
  updateAIDeliveryOrder,
  resetPicData,
  auditBill,
} from "@/api/system/reservation";
// import ImageUpload from "@/components/ImageUpload";
// import ImagePreview from "@/components/ImagePreview";
import JsonViewer from "vue-json-viewer";
// import JsonViewer from "@/components/JsonViewer";
// import AuditBill from "./AuditBill.vue"
// import DictTag from "@/components/DictTag";
// import Editor from "@/components/Editor";
// import RightToolbar from "@/components/RightToolbar";

export default {
  name: "AIDeliveryOrder",
  dicts: ["ai_bill_aduit_status", "ai_bill_audit_errorcode", "push_status"],
  components: {
    // ImageUpload,
    // ImagePreview,
    JsonViewer,
    // DictTag,
    // Editor,
    // RightToolbar,
  },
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
      // 送货订单表格数据
      AIDeliveryOrderList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 是否显示预约弹出层
      openSimple: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        id: null,
        numberplate: null,
        asnNo: null,
        supplierOutNo: null,
        status: null,
        deliveryCompany: null,
        cargoOwnerName: null,
        cargoOwnerCode: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        numberplate: [
          { required: true, message: "车牌不能为空", trigger: "blur" },
        ],
        picPath: [
          { required: true, message: "单据图片不能为空", trigger: "blur" },
        ],
      },
      // 预约表单校验
      // simpleRules: {
      //   numberplate: [{ required: true, message: "车牌不能为空", trigger: "blur" }],
      //   picPath: [{ required: true, message: "单据图片不能为空", trigger: "blur" }]
      // },
      // 字典状态
      // ai_bill_aduit_status: [],
      // ai_bill_audit_errorcode: [],
      // push_status: [],
      // 详情抽屉
      detailDrawer: false,
      detailRow: {},
      direction: "rtl",
      // 识别单据加载状态
      eyeLoading: false,
      // 系统审单加载状态
      auditLoading: false,
      // 当前选中的单据
      selectedBill: null,
    };
  },
  created() {
    // 获取字典数据
    // this.getDicts('ai_bill_aduit_status').then(res => {
    //   this.ai_bill_aduit_status = res.data;
    // });
    // this.getDicts('ai_bill_audit_errorcode').then(res => {
    //   this.ai_bill_audit_errorcode = res.data;
    // });
    // this.getDicts('push_status').then(res => {
    //   this.push_status = res.data;
    // });
    if (this.$route.query.deliveryId) {
      this.getList();
    }
  },
  watch: {
    //监听路由变化
    "$route.query.deliveryId": function (newVal, oldVal) {
      if (newVal) {
        this.getList();
      }
    },
  },
  methods: {
    /** 查询送货订单列表 */
    getList() {
      this.loading = true;
      let deliveryId = this.$route.query.deliveryId;
      listAIDeliveryOrder({ deliveryId: deliveryId }).then((response) => {
        this.AIDeliveryOrderList = response.rows;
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
        numberplate: null,
        picPath: null,
        picContent: null,
        asnNo: null,
        supplierOutNo: null,
        status: null,
        errorCode: null,
        errorMsg: null,
        manufacturer: null,
        deliveryCompany: null,
        cargoOwnerName: null,
        cargoOwnerCode: null,
      };
      this.resetForm("AIDeliveryOrderRef");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryRef");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map((item) => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
      this.selectedBill = selection.length === 1 ? selection[0] : null;
    },
    /** 预约按钮操作 */
    handleAddSimple() {
      this.reset();
      this.openSimple = true;
    },
    cancelSimple() {
      this.openSimple = false;
    },
    /** 识别单据按钮操作 */
    handleRestPicData(row) {
      const _id = row.id || this.ids[0];
      this.eyeLoading = true;
      resetPicData(_id)
        .then((response) => {
          this.$modal.msgSuccess("更新成功");
          this.eyeLoading = false;
          this.getList();
        })
        .catch((error) => {
          this.eyeLoading = false;
        });
    },
    /** 系统审单按钮操作 */
    handleAudit(row) {
      const _id = row.id || this.ids[0];
      if (!this.selectedBill) {
        this.$modal.msgError("请选择一条数据");
        return;
      }
      if (this.selectedBill.status == 2) {
        this.$modal.msgSuccess("该单已审核");
        return;
      }

      this.auditLoading = true;
      auditBill(_id)
        .then((response) => {
          this.$modal.msgSuccess("请求成功");
          this.auditLoading = false;
          this.getList();
        })
        .catch((error) => {
          this.auditLoading = false;
        });
    },
    /** 打开人工审单页面 */
    openAuditDialog(row) {
      const _id = row.id || this.ids[0];
      if (!this.selectedBill) {
        this.$modal.msgError("请选择一条数据");
        return;
      }
      if (this.selectedBill.status == 2) {
        this.$modal.msgSuccess("该单已审核");
        return;
      }

      this.$router.push({
        path: "/reservation/AIDeliveryOrder/audit",
        query: { billId: _id },
      });
    },
    /** 详情按钮操作 */
    handleDetail(row) {
      this.detailDrawer = true;
      this.detailRow = row;
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const _id = row.id || this.ids;
      getAIDeliveryOrder(_id).then((response) => {
        this.form = response.data;
        this.open = true;
        this.title = "修改送货订单信息";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["AIDeliveryOrderRef"].validate((valid) => {
        if (valid) {
          if (this.form.id != null) {
            updateAIDeliveryOrder(this.form).then((response) => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addAIDeliveryOrder(this.form).then((response) => {
              this.$modal.msgSuccess("新增成功");
              this.open = false;
              this.getList();
            });
          }
        }
      });
    },
    /** 预约表单提交 */
    submitFormSimple() {
      this.$refs["SimpleAIDeliveryOrderRef"].validate((valid) => {
        if (valid) {
          addAIDeliveryOrder(this.form).then((response) => {
            this.$modal.msgSuccess("新增成功");
            this.openSimple = false;
            this.getList();
          });
        }
      });
    },
    /** 删除按钮操作 */
    handleDelete(row) {
      const _ids = row.id || this.ids;
      this.$modal
        .confirm('是否确认删除送货订单信息编号为"' + _ids + '"的数据项?')
        .then(function () {
          return delAIDeliveryOrder(_ids);
        })
        .then(() => {
          this.getList();
          this.$modal.msgSuccess("删除成功");
        })
        .catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download(
        "reservation/AIDeliveryOrder/export",
        {
          ...this.queryParams,
        },
        `AIDeliveryOrder_${new Date().getTime()}.xlsx`
      );
    },
  },
};
</script>

<style lang="scss" scoped>
//src='@assets/styles/my-awesome-json-theme.scss'
::v-deep .el-descriptions__label.el-descriptions__cell.is-bordered-label {
  width: 130px;
}
</style>