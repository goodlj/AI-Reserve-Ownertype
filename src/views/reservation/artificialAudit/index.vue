<template>
  <div v-if="bill != null">
    <el-row :gutter="20">
      <el-col :span="8">
        <div class="title"><i class="el-icon-grid"></i> 审核</div>
        <div class="card">
          <div class="pic-container">
            <image-preview
              :src="bill.picPath"
              :width="520"
              :height="275"
            ></image-preview>
          </div>
          <el-form
            ref="AIDeliveryOrderRef"
            :model="form"
            :rules="rules"
            label-width="100px"
          >
            <el-form-item label="送货单ID" prop="id">
              <el-input v-model="form.id" disabled />
            </el-form-item>
            <el-form-item label="审核状态" prop="status">
              <el-radio-group v-model="form.status">
                <template v-for="dict in dict.type.ai_bill_aduit_status">
                  <el-radio
                    v-if="dict.value != 0 && dict.value != 1 && dict.value != 4"
                    :key="dict.value"
                    :label="parseInt(dict.value)"
                    >{{ dict.label }}</el-radio
                  >
                </template>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="错误代码" prop="errorCode">
              <el-radio-group v-model="form.errorCode">
                <el-radio
                  v-for="dict in dict.type.ai_bill_audit_errorcode"
                  :key="dict.value"
                  :label="parseInt(dict.value)"
                  >{{ dict.label }}</el-radio
                >
              </el-radio-group>
            </el-form-item>
            <el-form-item label="不通过原因" prop="errorMsg">
              <el-input
                type="textarea"
                v-model="form.errorMsg"
                :rows="6"
                placeholder="请输入审核不通过原因"
              />
            </el-form-item>
          </el-form>
          <el-button type="default" class="btn-reparse" @click="resetForm"
            >重置</el-button
          >
          <el-button type="primary" class="btn-reparse" @click="submit"
            >提交审核结果</el-button
          >
        </div>
      </el-col>
      <el-col :span="8">
        <div class="title"><i class="el-icon-grid"></i> 送货单</div>
        <div class="card">
          <el-button type="default" class="btn-reparse"
            >单据图片重新识别</el-button
          >
          <JsonDataPanel
            :data="picData"
            detailKey="商品"
            :height="720"
          ></JsonDataPanel>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="title"><i class="el-icon-s-grid"></i>ASN单据</div>
        <div class="card">
          <el-button
            type="default"
            icon="el-icon-search"
            class="btn-reparse"
            @click="handleOpenAsn"
            >选择ASN单...</el-button
          >
          <JsonDataPanel
            v-if="currentSelectedAsn != null"
            :data="currentSelectedAsn"
            detailKey="goods"
            :dict="asnKeyDict"
            :height="720"
          ></JsonDataPanel>
        </div>
      </el-col>
    </el-row>

    <el-dialog
      title="选择ASN单"
      :visible.sync="openAsn"
      width="1200px"
      :close-on-click-modal="false"
      append-to-body
    >
      <el-form
        :model="queryParams"
        :inline="true"
        ref="queryRef"
        label-width="80px"
      >
        <el-form-item label="ASN单号" prop="asnNo">
          <el-input
            v-model="queryParams.asnNo"
            placeholder="请输入ASN单号"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="源单号" prop="supplierOutNo">
          <el-input
            v-model="queryParams.supplierOutNo"
            placeholder="请输入源单号"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="货主名称" prop="cargoOwnerName">
          <el-input
            v-model="queryParams.cargoOwnerName"
            placeholder="请输入货主名称"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="总金额" prop="totalPrice">
          <el-input
            v-model="queryParams.totalPrice"
            placeholder="请输入总金额"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            icon="el-icon-search"
            @click="handleAsnQuery"
            >搜索</el-button
          >
        </el-form-item>
      </el-form>

      <el-table
        v-loading="loading"
        border
        :data="asnList"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" align="center" />
        <el-table-column
          label="ASN单号"
          align="center"
          prop="asnNo"
          width="150"
        />
        <el-table-column
          label="货主"
          align="center"
          prop="cargoOwnerName"
          width="150"
        />
        <el-table-column
          label="总价"
          align="center"
          prop="totalPrice"
          width="120"
        />
        <el-table-column label="商品明细" align="center" prop="goods">
          <template slot-scope="scope">
            <div
              class="goods-item"
              v-for="(item, key) in scope.row.goods"
              :key="key"
            >
              {{
                `名称：${item.goodsName} | 数量：${item.quantity} | 件装量：${item.packageQuantity} | 单位：${item.unit} | 单价：${item.price} | 规格：${item.goodsSpec} | 批号：${item.batchNo} | 批准文号：${item.approvalNo} | 生产厂家：${item.manufacturer}`
              }}
            </div>
          </template>
        </el-table-column>
      </el-table>

      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="chooseAsn">选 择</el-button>
        <el-button @click="handleCloseAsn">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import JsonDataPanel from "@/components/JsonDataPanel/index.vue";
// import ImagePreview from "@/components/ImagePreview";
// import {
//   getAIDeliveryOrder,
//   listAsn,
//   updateAIDeliveryOrder,
// } from "@/api/reservation/AIDeliveryOrder";

export default {
  name: "AIDeliveryOrderReview",
  dicts: ["ai_bill_aduit_status", "ai_bill_audit_errorcode"],
  components: {
    JsonDataPanel,
    // ImagePreview,
  },
  data() {
    return {
      bill: null,
      openAsn: false,
      loading: false,
      currentSelectedAsn: null,
      picData: null,
      selections: [],
      asnList: [],
      asnKeyDict: {
        cargoOwnerName: "货主名称",
        asnNo: "asn单号",
        totalPrice: "总金额",
        goodsName: "商品名称",
        quantity: "数量",
        price: "单价",
        manufacturer: "生产厂家",
        batchNo: "批号",
        approvalNo: "批准文号",
        unit: "单位",
        goodsSpec: "规格",
        packageQuantity: "件装量",
      },
      //获取query中id的参数
      billId: null,
      //   ai_bill_aduit_status: [],
      //   ai_bill_audit_errorcode: [],
      form: {},
      queryParams: {
        // asnNo: '',
        // supplierOutNo: '',
        // cargoOwnerName: '',
        // totalPrice: ''
      },
      rules: {
        // 表单验证规则
      },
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

    // 获取路由参数
    this.billId = this.$route.query.billId;
  },
  mounted() {
    this.fetchBillData();
  },
  methods: {
    fetchBillData() {
    //   getAIDeliveryOrder(this.billId).then((response) => {
    //     this.bill = response.data;
    //     if (this.bill.picContent) {
    //       this.picData = JSON.parse(this.bill.picContent);
    //     }
    //     this.resetForm();
    //   });
    },
    resetForm() {
      this.form.id = this.bill.id;
      this.form.status = this.bill.status;
      this.form.errorCode = this.bill.errorCode;
      this.form.errorMsg = this.bill.errorMsg;
    },
    handleOpenAsn() {
      this.queryParams.asnNo = this.bill.asnNo;
      this.queryParams.cargoOwnerName = this.bill.cargoOwnerName;
      this.queryParams.supplierOutNo = this.bill.supplierOutNo;
      if (this.picData) {
        this.queryParams.totalPrice = this.picData["总金额"];
      }
      this.openAsn = true;
      this.handleAsnQuery();
    },
    handleCloseAsn() {
      this.openAsn = false;
    },
    chooseAsn() {
      if (this.selections.length === 0) {
        this.$message({
          message: "请选择一条数据",
          type: "warning",
        });
        return;
      }
      this.currentSelectedAsn = this.selections[0];
      this.openAsn = false;
    },
    handleAsnQuery() {
      this.loading = true;
      this.asnList = [];
      listAsn(this.queryParams)
        .then((response) => {
          this.loading = false;
          if (response.code === 200) {
            this.asnList = response.data;
          } else {
            this.$modal.msgError(response.msg);
          }
        })
        .catch((error) => {
          this.loading = false;
          console.error(error);
          this.$modal.msgError("查询失败");
        });
    },
    handleSelectionChange(selection) {
      this.selections = selection;
    },
    submit() {
      let params = this.bill;
      params.asnNo = this.currentSelectedAsn.asnNo;
      params.status = this.form.status;
      params.errorCode = this.form.errorCode;
      params.errorMsg = this.form.errorMsg;
      console.log(params);
      // updateAIDeliveryOrder(params)
      //   .then((response) => {
      //     if (response.code === 200) {
      //       this.$modal.msgSuccess("提交成功");
      //     } else {
      //       this.$modal.msgError(response.msg );
      //     }
      //   })
      //   .catch((error) => {
      //     this.$modal.msgError(error);
      //   });
    },
  },
};
</script>

<style lang="scss" scoped>
.title{
    font-size: 14px;
    line-height: 32px;
    font-weight: bold;
}
.pic-container {
    width: 100%;
    height: 300px;
    padding: 2px;
    overflow: auto;
    // border: 1px solid #dbdbdb;
    margin-bottom: 2px;
    text-align: center;
}
.json-container{
    height: 380px;
    overflow-y: auto;
    overflow-x: none;
    border:#e3e2e2 solid 1px;
}
.btn-reparse{
    margin-top: 10px;
    width: 100%;
    margin-left: 0px !important;
}
.card{
    background: var(--el-bg-color,#fff);
    padding:20px 10px;
    border-radius: 10px;
    height: calc(100vh - 150px);
}
.goods-item{
    font-size: 12px;
    border-bottom: 1px dotted rgb(203, 203, 203);
    &:last-child{
        border-bottom: none;
    }
}
</style>