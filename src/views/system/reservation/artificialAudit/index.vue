<template>
  <div class="app-container">
    <el-row :gutter="20">
      <el-col :span="5">
        <div class="title"><i class="el-icon-s-grid"></i>审核</div>
        <div class="card">
          <el-radio-group
            v-model="selectImgId"
            @change="handleRadio"
            style="width: 100%; height: 100%; overflow: auto"
          >
            <div v-for="(item, index) in imgList" :key="index">
              <div class="pic-container">
                <el-radio :label="item.businessId" size="medium"
                  >单据图{{ index + 1 }}</el-radio
                >
                <div class="picGap">
                  <image-preview
                    :src="item.relativePath"
                    :width="290"
                    :height="200"
                  ></image-preview>
                </div>
              </div>
            </div>
          </el-radio-group>

          <!-- <el-checkbox-group
            v-model="selectImgId"
            @change="handleRadio"
            style="width: 100%; height: 100%; overflow: auto"
          >
            <div v-for="(item, index) in imgList" :key="index">
              <div class="pic-container">
                <el-checkbox
                  :label="item.businessId"
                  :key="item.businessId"
                  size="medium"
                  >单据图{{ index + 1 }}</el-checkbox
                >
                <div class="picGap">
                  <image-preview
                    :src="item.relativePath"
                    :width="290"
                    :height="200"
                  ></image-preview>
                </div>
              </div>
            </div>
          </el-checkbox-group> -->
          <!-- <el-form
            ref="AIDeliveryOrderRef"
            :model="form"
            :rules="rules"
            label-width="68px"
          >
            <el-form-item label="送货单ID" prop="id">
              <el-input v-model="form.id" disabled />
            </el-form-item>
            <el-form-item label="审核状态" prop="status">
              <el-radio-group v-model="form.status">
                <template v-for="dict in dict.type.ai_bill_aduit_status">
                  <el-radio :key="dict.value" :label="dict.value">{{
                    dict.label
                  }}</el-radio>
                </template>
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
          </el-form> -->
          <!-- <el-button type="default" class="btn-reparse" @click="resetForm"
            >重置</el-button
          > -->
          <!-- <el-button type="primary" class="btn-reparse" @click="submit"
            >提交审核结果</el-button
          > -->
          <!-- <printBarcode ref="barcodePrint" :barcodes="barcodes" />
          <el-button type="warning" class="btn-reparse" @click="handlePrint"
            >打印条码小票</el-button
          > -->
        </div>
      </el-col>
      <!-- <el-col :span="8">
        <div class="title"><i class="el-icon-s-grid"></i>送货单</div>
        <div class="card">
          <el-button
            type="default"
            class="btn-reparse"
            @click="handlereidentify"
            >单据图片重新识别</el-button
          >
          <JsonDataPanel
            :data="picData"
            detailKey="商品"
            :height="720"
          ></JsonDataPanel>
        </div>
      </el-col> -->
      <el-col :span="19">
        <div class="title"><i class="el-icon-s-grid"></i>ASN单据</div>
        <div class="card">
          <div class="btn-group">
            <!-- <el-button
              type="primary"
              plain
              class="btn-recognition"
              @click="handlereidentify"
              >单据图片重新识别</el-button
            > -->
            <el-button
              type="success"
              plain
              icon="el-icon-search"
              class="btn-recognition"
              @click="handleOpenAsn"
              >选择ASN单...</el-button
            >
            <el-button
              type="primary"
              plain
              class="btn-hangup"
              @click="handleHangup"
              >挂起</el-button
            >
            <el-button
              type="danger"
              plain
              class="btn-hangup"
              @click="handleCancelcheck"
              >取消审核</el-button
            >
          </div>
          <!-- <JsonDataPanel
            v-if="currentSelectedAsn != null"
            :data="currentSelectedAsn"
            detailKey="goods"
            :dict="asnKeyDict"
            :height="720"
          ></JsonDataPanel> -->
          <div class="asnContent">
            <el-table
              v-loading="asnloading"
              ref="ansDataTable"
              :data="asnData"
              height="300"
              style="width: 100%; margin-bottom: 20px"
              @row-click="handleRowclick"
              :row-class-name="tableRowClassName"
              :row-style="upRowClassName"
              border
            >
              <!-- <el-table-column type="selection" width="55" align="center" /> -->
              <el-table-column
                fixed
                prop="poLineNo"
                label="单据行号"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="refNo"
                label="订单号"
                width="140"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="productName"
                label="产品名称"
                width="150"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="productSpecifications"
                label="规格"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="saleUnit"
                label="单位"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="quantity"
                label="数量"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="residueQuality"
                label="可用数量"
                width="100"
                align="center"
              >
                <template slot-scope="scope">
                  {{ scope.row.quantity - scope.row.receiveQuantity }}
                </template>
              </el-table-column>
              <!-- <el-table-column
                prop="saleUnit"
                label="单位"
                width="100"
                align="center"
              >
              </el-table-column> -->
              <el-table-column
                fixed
                prop="price"
                label="单价"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                fixed
                prop="careAccount"
                label="保管账"
                width="100"
                align="center"
              >
                <template slot-scope="scope">
                  <dict-tag
                    :options="dict.type.careaccount_type"
                    :value="scope.row.careAccount"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="billTime"
                label="订单创建时间"
                width="100"
                align="center"
              >
              </el-table-column>
              <!-- <el-table-column
                prop="refNo"
                label="订单号"
                width="140"
                align="center"
              >
              </el-table-column> -->
              <el-table-column
                prop="cargoOwnerName"
                label="货主名称"
                width="130"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="supplierName"
                label="供应商名称"
                width="140"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="cargoOwnerNo"
                label="货主代码"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="supplierNo"
                label="供应商代码"
                width="120"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="advancePayFlag"
                label="预付款标识"
                align="center"
                width="100"
              >
              </el-table-column>
              <el-table-column prop="creator" label="制单人" align="center">
              </el-table-column>
              <el-table-column prop="staff" label="业务员" align="center">
              </el-table-column>
              <el-table-column
                prop="poNo"
                label="PO单号"
                align="center"
                width="120"
              >
              </el-table-column>
              <el-table-column
                prop="supplierAddress"
                label="供应商地址"
                width="230"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="productNo"
                label="产品编码"
                width="150"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="productCode"
                label="产品代码"
                width="150"
                align="center"
              >
              </el-table-column>
              <!-- <el-table-column
                prop="productName"
                label="产品名称"
                width="150"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="productSpecifications"
                label="规格"
                width="100"
                align="center"
              >
              </el-table-column> -->
              <el-table-column
                prop="manufacturer"
                label="厂家"
                width="200"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="certOwner"
                label="上市许可持有人"
                width="200"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="approvalNo"
                label="批准文号"
                width="200"
                align="center"
              >
              </el-table-column>
              <!-- <el-table-column
                prop="price"
                label="单价"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="saleUnit"
                label="单位"
                width="100"
                align="center"
              >
              </el-table-column> -->
              <el-table-column
                prop="midPackageQuantity"
                label="中包装数量"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="bigPackageQuantity"
                label="大包装数量"
                width="100"
                align="center"
              >
              </el-table-column>
              <!-- <el-table-column
                prop="quantity"
                label="数量"
                width="100"
                align="center"
              >
              </el-table-column> -->
              <el-table-column
                prop="productType"
                label="货类"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="producingArea"
                label="产地"
                width="200"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="qualityStd"
                label="质量标准"
                width="100"
                align="center"
              >
              </el-table-column>
              <el-table-column
                prop="isColdProduct"
                label="是否冷链品种"
                width="100"
                align="center"
              >
              </el-table-column>
              <!-- <el-table-column
                label="操作"
                fixed="right"
                align="center"
                class-name="small-padding fixed-width"
              >
                <template slot-scope="scope">
                  <el-button
                    size="mini"
                    type="text"
                    icon="el-icon-document"
                    @click="handleDetail(scope.row)"
                    >编辑</el-button
                  >
                </template>
              </el-table-column> -->
            </el-table>
            <div class="leftRightLayout">
              <div class="descriptionDetail">
                <div v-show="showAsnquery">
                  <div class="title">编辑</div>
                  <div class="descriptionDetailItem">
                    <el-descriptions title="" :column="2" border>
                      <el-descriptions-item label="订单创建时间">
                        <template>{{ asnDataDetail.billTime }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="订单号">
                        <template>{{ asnDataDetail.refNo }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="货主名称">
                        <template>{{ asnDataDetail.cargoOwnerName }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="供应商名称">
                        <template>{{ asnDataDetail.supplierName }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="预付款标识">
                        <template>{{ asnDataDetail.advancePayFlag }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="制单人">
                        <template>{{ asnDataDetail.creator }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="业务员">
                        <template>{{ asnDataDetail.staff }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="PO单号">
                        <template>{{ asnDataDetail.poNo }}</template>
                      </el-descriptions-item>
                      <!-- <el-descriptions-item label="供应商地址">
                      <template>{{ asnDataDetail.supplierAddress }}</template>
                    </el-descriptions-item> -->
                      <el-descriptions-item label="产品编码">
                        <template>{{ asnDataDetail.productNo }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="产品代码">
                        <template>{{ asnDataDetail.productCode }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="产品名称">
                        <template>{{ asnDataDetail.productName }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="规格">
                        <template>{{
                          asnDataDetail.productSpecifications
                        }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="厂家">
                        <template>{{ asnDataDetail.manufacturer }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="上市许可持有人">
                        <template>{{ asnDataDetail.certOwner }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="批准文号">
                        <template>{{ asnDataDetail.approvalNo }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="单价">
                        <template>{{ asnDataDetail.price }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="单位">
                        <template>{{ asnDataDetail.saleUnit }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="中包装数量">
                        <template>{{
                          asnDataDetail.midPackageQuantity
                        }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="大包装数量">
                        <template>{{
                          asnDataDetail.bigPackageQuantity
                        }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="货类">
                        <template>{{ asnDataDetail.productType }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="产地">
                        <template>{{ asnDataDetail.producingArea }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="质量标准">
                        <template>{{ asnDataDetail.qualityStd }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="是否冷链品种">
                        <template>{{ asnDataDetail.isColdProduct }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="保管账">
                        <template>{{
                          careAccountFilter(asnDataDetail.careAccount)
                        }}</template>
                      </el-descriptions-item>
                      <el-descriptions-item label="可用数量">
                        <template v-if="!isEditing">{{
                          asnDataDetail.quantity
                        }}</template>
                        <template v-else>
                          <el-input
                            ref="quantityInput"
                            v-model="editUser.quantity"
                            size="small"
                            @keydown.enter.native="
                              focusNext('produceDateInput')
                            "
                          ></el-input>
                        </template>
                      </el-descriptions-item>
                      <el-descriptions-item label="生产日期">
                        <template v-if="!isEditing">{{
                          asnDataDetail.produceDate
                        }}</template>
                        <template v-else>
                          <!-- <el-date-picker
                            v-model="editUser.produceDate"
                            type="date"
                            format="yyyy-MM-dd"
                            value-format="yyyy-MM-dd"
                            placeholder="选择日期"
                            style="width: 100%"
                          >
                          </el-date-picker> -->
                          <el-input
                            ref="produceDateInput"
                            placeholder="生产日期"
                            v-model="editUser.produceDate"
                            clearable
                            @input="handleUpdateproduceDate"
                            @keydown.enter.native="focusNext('expireDateInput')"
                          />
                        </template>
                      </el-descriptions-item>
                      <el-descriptions-item label="有效期">
                        <template v-if="!isEditing">{{
                          asnDataDetail.expireDate
                        }}</template>
                        <template v-else>
                          <!-- <el-date-picker
                            v-model="editUser.expireDate"
                            type="date"
                            format="yyyy-MM-dd"
                            value-format="yyyy-MM-dd"
                            placeholder="选择日期"
                            style="width: 100%"
                          >
                          </el-date-picker> -->
                          <el-input
                            ref="expireDateInput"
                            placeholder="有效期"
                            v-model="editUser.expireDate"
                            clearable
                            @input="handleUpdateExpireDate"
                            @keydown.enter.native="
                              focusNext('productBatchNoInput')
                            "
                          />
                        </template>
                      </el-descriptions-item>
                      <el-descriptions-item label="批号" :span="1">
                        <template v-if="!isEditing">{{
                          asnDataDetail.productBatchNo
                        }}</template>
                        <template v-else>
                          <el-input
                            ref="productBatchNoInput"
                            v-model="editUser.productBatchNo"
                            size="small"
                            @keydown.enter.native="focusNext(null)"
                          ></el-input>
                        </template>
                      </el-descriptions-item>
                      <el-descriptions-item label="是否赠品" :span="1">
                        <template v-if="!isEditing">{{
                          asnDataDetail.isFree === "Y" ? "是" : "否"
                        }}</template>
                        <template v-else>
                          <el-select
                            v-model="editUser.isFree"
                            placeholder="请选择"
                          >
                            <el-option
                              v-for="dict in dict.type.is_gift"
                              :key="dict.value"
                              :label="dict.label"
                              :value="dict.value"
                            >
                            </el-option>
                          </el-select>
                        </template>
                      </el-descriptions-item>
                    </el-descriptions>
                  </div>
                  <el-button
                    type="success"
                    @click="saveEdit"
                    class="btn-reparse"
                    >加入预审单</el-button
                  >
                </div>
              </div>
              <div class="pre-examination">
                <div class="presaleheader">
                  <div class="title"><i class="el-icon-s-grid"></i>预审单</div>
                  <div>
                    <el-select
                      v-model="orderType"
                      placeholder="请选择记录类型"
                      @change="handleOrderType"
                    >
                      <el-option
                        v-for="dict in dict.type.reserveorder_type"
                        :key="dict.value"
                        :label="dict.label"
                        :value="dict.value"
                      />
                    </el-select>
                  </div>
                </div>
                <div>
                  <div class="recordBtn">
                    <el-button
                      type="danger"
                      plain
                      icon="el-icon-delete"
                      size="mini"
                      :disabled="multiple"
                      @click="handleDelete"
                      >批量删除</el-button
                    >
                    <el-input
                      v-model="searchProductCode"
                      placeholder="产品代码"
                    ></el-input>
                    <el-input
                      v-model="searchProductBatchNo"
                      placeholder="批号"
                    ></el-input>
                    <el-button
                      type="primary"
                      icon="el-icon-search"
                      size="mini"
                      @click="handleQuery"
                      >搜索</el-button
                    >
                    <el-button
                      type="warning"
                      icon="el-icon-refresh"
                      size="mini"
                      @click="presaleresetQuery"
                      >重置</el-button
                    >
                    <!-- <el-select
                      v-model="orderType"
                      placeholder="请选择记录类型"
                      @change="handleOrderType"
                    >
                      <el-option
                        v-for="dict in dict.type.reserveorder_type"
                        :key="dict.value"
                        :label="dict.label"
                        :value="dict.value"
                      />
                    </el-select> -->
                  </div>
                  <el-table
                    ref="ansDataTable"
                    :data="presaleOrder"
                    height="272"
                    style="width: 100%; margin-bottom: 20px"
                    border
                    @selection-change="handleMatchasn"
                  >
                    <el-table-column
                      type="selection"
                      width="55"
                      align="center"
                    />
                    <el-table-column
                      prop="billTime"
                      label="订单创建时间"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="refNo"
                      label="订单号"
                      width="140"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="cargoOwnerName"
                      label="货主名称"
                      width="130"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="supplierName"
                      label="供应商名称"
                      width="140"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="cargoOwnerNo"
                      label="货主代码"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="supplierNo"
                      label="供应商代码"
                      width="120"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="advancePayFlag"
                      label="预付款标识"
                      align="center"
                      width="100"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="creator"
                      label="制单人"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column prop="staff" label="业务员" align="center">
                    </el-table-column>
                    <el-table-column
                      prop="poNo"
                      label="PO单号"
                      align="center"
                      width="120"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="supplierAddress"
                      label="供应商地址"
                      width="230"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="productNo"
                      label="产品编码"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="productCode"
                      label="产品代码"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="productName"
                      label="产品名称"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="produceDate"
                      label="生产日期"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="expireDate"
                      label="有效期"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="productBatchNo"
                      label="批号"
                      width="150"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="productSpecifications"
                      label="规格"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="manufacturer"
                      label="厂家"
                      width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="certOwner"
                      label="上市许可持有人"
                      width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="approvalNo"
                      label="批准文号"
                      width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="price"
                      label="单价"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="saleUnit"
                      label="单位"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="midPackageQuantity"
                      label="中包装数量"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="bigPackageQuantity"
                      label="大包装数量"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="quantity"
                      label="数量"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="productType"
                      label="货类"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="producingArea"
                      label="产地"
                      width="200"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="qualityStd"
                      label="质量标准"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="isColdProduct"
                      label="是否冷链品种"
                      width="100"
                      align="center"
                    >
                    </el-table-column>
                    <el-table-column
                      label="操作"
                      align="center"
                      class-name="small-padding fixed-width"
                      fixed="right"
                    >
                      <template slot-scope="scope">
                        <el-button
                          size="mini"
                          type="text"
                          icon="el-icon-delete"
                          @click="handleDelete(scope.row)"
                          >删除</el-button
                        >
                        <el-button
                          type="text"
                          icon="el-icon-edit"
                          size="mini"
                          @click="handleUpdate(scope.row)"
                          >修改</el-button
                        >
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button
                    type="primary"
                    class="btn-reparse"
                    @click="submit"
                    :disabled="isSubmitting"
                    >{{
                      isSubmitting ? "提交中..." : "提交审核结果"
                    }}</el-button
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
    <!-- 选择ASN单弹窗 -->
    <el-dialog
      title="选择ASN单"
      :visible.sync="openAsn"
      custom-class="my-dialog"
      width="1400px"
      :close-on-click-modal="false"
      append-to-body
    >
      <el-form
        :model="queryParams"
        :inline="true"
        ref="queryRef"
        label-width="100px"
      >
        <el-form-item label="供应商名称:" prop="supplierName">
          <el-input
            v-model="queryParams.supplierName"
            placeholder="请输入供应商名称"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="货主名称:" prop="cargoOwnerName">
          <el-input
            v-model="queryParams.cargoOwnerName"
            placeholder="请输入货主名称"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="商品名称:" prop="productName">
          <el-input
            v-model="queryParams.productName"
            placeholder="请输入商品名称"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="商品规格:" prop="productSpecifications">
          <el-input
            v-model="queryParams.productSpecifications"
            placeholder="请输入商品规格"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="国药准字:" prop="approvalNo">
          <el-input
            v-model="queryParams.approvalNo"
            placeholder="请输入国药准字"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item label="PO单号:" prop="poNo">
          <el-input
            v-model="queryParams.poNo"
            placeholder="请输入PO单号"
            clearable
            @keyup.enter.native="handleAsnQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            style="
              color: transparent;
              background-color: transparent;
              border-color: transparent;
            "
          >
            占位符
          </el-button>
          <el-button
            type="primary"
            icon="el-icon-search"
            @click="handleAsnQuery"
            >搜索</el-button
          >
          <el-button icon="el-icon-refresh" @click="resetQuery">重置</el-button>
          <el-button
            style="
              color: transparent;
              background-color: transparent;
              border-color: transparent;
            "
          >
            占位符占位符
          </el-button>
          <el-button type="success" size="medium" @click="chooseAsn"
            >选 择</el-button
          >
          <el-button @click="handleCloseAsn">取 消</el-button>
        </el-form-item>
      </el-form>
      <el-table
        v-loading="loading"
        ref="asnsearchTable"
        border
        :data="asnList"
        tooltip-effect="dark"
        :row-key="getRowKey"
        @selection-change="handleSelectionChange"
        @row-click="handlesearchRowclick"
        :row-style="upRowClassName"
        :key="tableKey"
      >
        <el-table-column
          type="selection"
          :reserve-selection="true"
          width="55"
          align="center"
        />
        <el-table-column
          v-for="col in tableColumns"
          :key="col.prop"
          :label="col.label"
          :prop="col.prop"
          :width="col.width"
          align="center"
        ></el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="querypage.pageNum"
        :limit.sync="querypage.pageSize"
        @pagination="handleAsnQuery"
      />
    </el-dialog>
    <!-- 添加或修改岗位对话框 -->

    <el-dialog
      :title="title"
      :visible.sync="open"
      width="800px"
      append-to-body
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="form" :rules="rules" label-width="120px">
        <el-row>
          <el-col :span="12"
            ><el-form-item label="订单创建时间" prop="billTime">
              <el-input
                v-model="form.billTime"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="订单号" prop="refNo">
              <el-input
                v-model="form.refNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="货主名称" prop="cargoOwnerName">
              <el-input
                v-model="form.cargoOwnerName"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="供应商名称" prop="supplierName">
              <el-input
                v-model="form.supplierName"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="货主代码" prop="cargoOwnerNo">
              <el-input
                v-model="form.cargoOwnerNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="供应商代码" prop="supplierNo">
              <el-input
                v-model="form.supplierNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="预付款标识" prop="advancePayFlag">
              <el-input
                v-model="form.advancePayFlag"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="制单人" prop="creator">
              <el-input
                v-model="form.creator"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="业务员" prop="staff">
              <el-input
                v-model="form.staff"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="PO单号" prop="poNo">
              <el-input
                v-model="form.poNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="供应商地址" prop="supplierAddress">
              <el-input
                v-model="form.supplierAddress"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="产品编码" prop="productNo">
              <el-input
                v-model="form.productNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="产品代码" prop="productCode">
              <el-input
                v-model="form.productCode"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="产品名称" prop="productName">
              <el-input
                v-model="form.productName"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="生产日期" prop="produceDate">
              <el-date-picker
                clearable
                v-model="form.produceDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择"
              >
              </el-date-picker> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="有效期" prop="expireDate">
              <el-date-picker
                clearable
                v-model="form.expireDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="请选择"
              >
              </el-date-picker> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="批号" prop="productBatchNo">
              <el-input
                v-model="form.productBatchNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="规格" prop="productSpecifications">
              <el-input
                v-model="form.productSpecifications"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="厂家" prop="manufacturer">
              <el-input
                v-model="form.manufacturer"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="上市许可持有人" prop="certOwner">
              <el-input
                v-model="form.certOwner"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="批准文号" prop="approvalNo">
              <el-input
                v-model="form.approvalNo"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="单价" prop="price">
              <el-input
                v-model="form.price"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="单位" prop="saleUnit">
              <el-input
                v-model="form.saleUnit"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="中包装数量" prop="midPackageQuantity">
              <el-input
                v-model="form.midPackageQuantity"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="大包装数量" prop="bigPackageQuantity">
              <el-input
                v-model="form.bigPackageQuantity"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="数量" prop="quantity">
              <el-input
                v-model="form.quantity"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="货类" prop="productType">
              <el-input
                v-model="form.productType"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="产地" prop="producingArea">
              <el-input
                v-model="form.producingArea"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="12"
            ><el-form-item label="质量标准" prop="qualityStd">
              <el-input
                v-model="form.qualityStd"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
          <el-col :span="12"
            ><el-form-item label="是否冷链品种" prop="isColdProduct">
              <el-input
                v-model="form.isColdProduct"
                placeholder="请输入"
              /> </el-form-item
          ></el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 提示效期 -->
    <el-dialog
      title="提示"
      :visible.sync="centerDialogVisible"
      width="30%"
      center
    >
      <span>{{ expireDateMsg }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelExpireDate">取 消</el-button>
        <el-button type="primary" @click="submitExpireDate">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import JsonDataPanel from "@/components/JsonDataPanel/index.vue";
import DescriptionData from "@/components/descriptionData/index.vue";
import printBarcode from "@/components/printBarcode/index.vue";
import Sortable from "sortablejs";
// import ImagePreview from "@/components/ImagePreview";
import {
  getAIDeliveryOrder,
  listAsn,
  updateAIDeliveryOrder,
  confireResult,
  getresetPicData,
  getBillData,
  getAuditData,
  getPurchaselist,
  delPurchase,
  addPurchase,
  getBillImg,
  getCheckImage,
  getSelectproduce,
  getSubmitproduce,
  pendingReservation,
  cancelCheck,
  getPurchase,
  submitpurchase,
  addPurchase1,
  setOrderType,
} from "@/api/system/reservation";

export default {
  name: "AIDeliveryOrderReview",
  dicts: [
    "ai_bill_aduit_status",
    "ai_bill_audit_errorcode",
    "reserveorder_type",
    "is_gift",
    "careaccount_type",
  ],
  components: {
    JsonDataPanel,
    DescriptionData,
    printBarcode,
    // ImagePreview,
  },
  data() {
    return {
      //提交审核结果校验
      isSubmitting: false,
      //预审单搜索字段
      //产品代码
      searchProductCode: "",
      //产品批号
      searchProductBatchNo: "",
      defaultColumns: [
        { label: "单据行号", prop: "poLineNo", width: "100" },
        { label: "订单创建时间", prop: "billTime", width: "160" },
        { label: "订单号", prop: "refNo", width: "120" },
        { label: "货主名称", prop: "cargoOwnerName", width: "180" },
        { label: "供应商名称", prop: "supplierName", width: "200" },
        { label: "货主代码", prop: "cargoOwnerNo", width: "100" },
        { label: "供应商代码", prop: "supplierNo", width: "130" },
        { label: "预付款标识", prop: "advancePayFlag", width: "100" },
        { label: "制单员", prop: "creator", width: "100" },
        { label: "业务员", prop: "staff", width: "100" },
        { label: "PO单号", prop: "poNo", width: "180" },
        { label: "供应商地址", prop: "supplierAddress", width: "230" },
        { label: "产品编码", prop: "productNo", width: "150" },
        { label: "产品代码", prop: "productCode", width: "150" },
        { label: "产品名称", prop: "productName", width: "150" },
        { label: "规格", prop: "productSpecifications", width: "100" },
        { label: "厂家", prop: "manufacturer", width: "200" },
        { label: "上市许可持有人", prop: "certOwner", width: "200" },
        { label: "批准文号", prop: "approvalNo", width: "200" },
        { label: "单价", prop: "price", width: "100" },
        { label: "单位", prop: "saleUnit", width: "100" },
        { label: "中包装数量", prop: "midPackageQuantity", width: "100" },
        { label: "大包装数量", prop: "bigPackageQuantity", width: "100" },
        { label: "数量", prop: "quantity", width: "100" },
        { label: "货类", prop: "productType", width: "100" },
        { label: "产地", prop: "producingArea", width: "200" },
        { label: "质量标准", prop: "qualityStd", width: "100" },
        { label: "是否冷链品种", prop: "isColdProduct", width: "100" },
      ],
      tableColumns: [],
      tableKey: 0, //用于强制重新渲染表格
      //可用数量
      availableQuantity: null,
      //填写的数量
      fillinQuantity: null,
      title: "",
      open: false,
      form: {},
      // 选中数组
      ids: [],
      // 非单个禁用
      single: true,
      // 非多个禁用
      multiple: true,
      //默认选中单选按钮
      selectImgId: null,
      // selectImgId: [],
      //图片集合
      imgList: [],
      isEditing: false,
      editUser: {},
      //表格行标识
      selectRowId: null,
      //打印条码的数组
      barcodes: [],
      openAsn: false,
      showAsnquery: false,
      loading: false,
      currentSelectedAsn: null,
      picData: null,
      //asn查询列表
      asnloading: false,
      asnData: [],
      asnDataDetail: {},
      //预售单列表
      presaleOrder: [],
      //asn查询明细信息
      asnList: [],
      //获取query中id的参数
      billId: null,
      total: 0,
      querypage: {
        pageNum: 1,
        pageSize: 10,
      },
      queryParams: {
        // pageNum: 1,
        // pageSize: 10,
        productName: "",
        supplierName: "",
        cargoOwnerName: "",
        productSpecifications: "",
        approvalNo: "",
        poNo: "",
      },
      rules: {
        // 表单验证规则
      },
      // 表格行选中数据项
      selections: [],
      //效期提示弹窗
      centerDialogVisible: false,
      expireDateMsg: "",
      //预约记录标记类型
      orderType: "0",
      careAccountDict:[]
    };
  },
  created() {
    // 获取路由参数
    this.billId = this.$route.query.id;
    if (this.billId) {
      this.fetchBillData();
    }
  },
  // filters: {
  //   careAccountFilter(value) {
  //     // const that = this;
  //     this.getDicts("careaccount_type").then((res) => {
  //       return res.data.filter((item) => {
  //         return item.dictValue == value;
  //       })[0].dictLabel;
  //     });
  //   },
  // },
  mounted() {
    //预售单列表
    this.presaleList();
    window.addEventListener("resize", this.handleResize);
    this.getDicts("careaccount_type").then((res)=>{
      this.careAccountDict=res.data;
    })
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
  },
  watch: {
    "$route.query.id"(newVal) {
      this.billId = newVal;
      if (this.billId) {
        this.fetchBillData();
      }
    },
  },
  methods: {
    careAccountFilter(value) {
    const item = this.careAccountDict.find(d => d.dictValue == value);
    return item ? item.dictLabel : value;
  },
    //点击enter键鼠标跳转下一个input框
    focusNext(refName) {
      if (!refName) return;
      this.$nextTick(() => {
        const nextInput = this.$refs[refName];
        if (nextInput) {
          const inputDom = nextInput.$el.querySelector("input");
          if (inputDom) {
            inputDom.focus();
          }
        }
      });
    },
    //预收单类型
    handleOrderType(value) {
      console.log("value", value);
      setOrderType({ id: this.billId, orderType: value }).then((res) => {
        this.$modal.msgSuccess("操作成功");
      });
    },
    //字典表是否医院部
    // getDictLabel(dictName, value) {
    //   // 1. 返回整个 Promise，让外部能通过 .then 接收结果
    //   return this.getDicts(dictName).then((response) => {
    //     console.log("response", response);
    //     // 2. 用 find 查找第一个匹配项，找到后立即终止
    //     const matchItem = response.data.find(
    //       (item) => item.dictValue === value
    //     );
    //     // 3. 有匹配项返回标签，无匹配项返回默认值（避免 undefined）
    //     return matchItem ? matchItem.dictLabel : "";
    //   });
    // },
    loadColumns() {
      const saved = localStorage.getItem("tableColumnsOrder");
      if (saved) {
        try {
          console.log();

          this.tableColumns = JSON.parse(saved);
        } catch (e) {
          this.tableColumns = this.defaultColumns;
        }
      } else {
        this.tableColumns = this.defaultColumns;
      }
    },
    saveColumns() {
      localStorage.setItem(
        "tableColumnsOrder",
        JSON.stringify(this.tableColumns)
      );
    },
    initSortable() {
      const tableRef = this.$refs.asnsearchTable;
      if (!tableRef || !tableRef.$el) {
        console.warn("asnsearchTable ref 未找到或未渲染");
        return;
      }
      const tableHeader = tableRef.$el.querySelector(
        ".el-table__header-wrapper thead tr"
      );
      new Sortable(tableHeader, {
        animation: 150,
        onEnd: (evt) => {
          // 因为表头中第一列是选择列，不属于tableColumns，所以需要减去1
          const oldIndex = evt.oldIndex - 1;
          const newIndex = evt.newIndex - 1;
          console.log("oldIndex,newIndex", oldIndex, newIndex);

          // 如果oldIndex或newIndex小于0，说明拖动了选择列，我们不处理选择列的拖动
          if (oldIndex < 0 || newIndex < 0) {
            return;
          }
          //删除元素
          const movedCol = this.tableColumns.splice(oldIndex, 1)[0];
          //插入元素
          this.tableColumns.splice(newIndex, 0, movedCol);
          // console.log("拖拽后的列的显示", this.tableColumns);
          this.saveColumns();
          this.tableKey += 1;
          console.log(this.tableKey);
          this.$nextTick(() => {
            this.initSortable();
          });
        },
      });
    },
    //重新设置有效期
    handleUpdateExpireDate(value) {
      // 处理手动输入的情况
      if (typeof value === "string") {
        // 移除所有非数字字符
        const numericValue = value.replace(/\D/g, "");

        // 仅处理8位数字的情况（如20250531）
        if (numericValue.length === 8) {
          // 格式化：YYYYMMDD -> YYYY-MM-DD
          const year = numericValue.substring(0, 4);
          const month = numericValue.substring(4, 6);
          const day = numericValue.substring(6, 8);

          // 验证日期有效性
          const isValidDate = this.validateDate(year, month, day);
          if (isValidDate) {
            this.editUser.expireDate = `${year}-${month}-${day}`;
          }
        }
      }
    },
    //重新设置生产日期
    handleUpdateproduceDate(value) {
      console.log(value);
      // 处理手动输入的情况
      if (typeof value === "string") {
        // 移除所有非数字字符
        const numericValue = value.replace(/\D/g, "");

        // 仅处理8位数字的情况（如20250531）
        if (numericValue.length === 8) {
          // 格式化：YYYYMMDD -> YYYY-MM-DD
          const year = numericValue.substring(0, 4);
          const month = numericValue.substring(4, 6);
          const day = numericValue.substring(6, 8);

          // 验证日期有效性
          const isValidDate = this.validateDate(year, month, day);
          if (isValidDate) {
            this.editUser.produceDate = `${year}-${month}-${day}`;
          }
        }
      }
    },
    // 验证日期有效性
    validateDate(year, month, day) {
      const date = new Date(`${year}-${month}-${day}`);
      return (
        date.getFullYear() == year &&
        date.getMonth() + 1 == month &&
        date.getDate() == day
      );
    },
    // 表单重置
    reset() {
      this.form = {
        poLineNo: undefined,
        billTime: undefined,
        refNo: undefined,
        cargoOwnerName: undefined,
        supplierName: undefined,
        cargoOwnerNo: undefined,
        supplierNo: undefined,
        advancePayFlag: undefined,
        creator: undefined,
        staff: undefined,
        poNo: undefined,
        supplierAddress: undefined,
        productNo: undefined,
        productCode: undefined,
        productName: undefined,
        produceDate: "",
        expireDate: "",
        productBatchNo: undefined,
        productSpecifications: undefined,
        manufacturer: undefined,
        certOwner: undefined,
        approvalNo: undefined,
        price: undefined,
        saleUnit: undefined,
        midPackageQuantity: undefined,
        bigPackageQuantity: undefined,
        quantity: undefined,
        productType: undefined,
        producingArea: undefined,
        qualityStd: undefined,
        isColdProduct: undefined,
      };
      this.resetForm("form");
    },
    handleUpdate(row) {
      this.reset();
      const receiveId = row.receiveId;
      getPurchase(receiveId).then((res) => {
        this.form = res.data;
        this.open = true;
        this.title = "修改预审单";
      });
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    submitForm() {
      submitpurchase(this.form).then((res) => {
        this.$modal.msgSuccess("修改成功");
        this.open = false;
        this.presaleList();
      });
    },
    //改变行颜色,0-待收，1-收货中，2-完成，3-取消，4-拦截，5-拒收
    upRowClassName({ row, rowIndex }) {
      // if(row.poDStatus==0){
      //   return 'remarkRowcolor'
      // }
      if (row.poDStatus > 0) {
        return { "background-color": "#f7fc7a" };
      }
    },
    //取消审核
    handleCancelcheck() {
      cancelCheck({ id: this.billId }).then((res) => {
        this.$router.push("/index");
      });
    },
    //挂起
    handleHangup() {
      pendingReservation({ id: this.billId }).then((res) => {
        this.$modal.msgSuccess("挂起成功");
        this.$router.push("/index");
      });
    },
    handleQuery() {
      this.presaleList();
    },
    presaleresetQuery() {
      (this.searchProductCode = ""),
        (this.searchProductBatchNo = ""),
        this.presaleList();
    },
    presaleList() {
      const presaleParams = {
        productCode: this.searchProductCode,
        productBatchNo: this.searchProductBatchNo,
        reservationId: this.billId,
      };
      getPurchaselist(presaleParams).then((res) => {
        this.presaleOrder = res.data;
      });
    },
    //预审单删除
    handleDelete(row) {
      const presaleIds = row.receiveId || this.ids;
      delPurchase(presaleIds).then((res) => {
        this.$modal.msgSuccess("删除成功");
        this.presaleList();
      });
    },
    handleRadio(val) {
      this.asnloading = true;
      console.log(val);
      // if (val.length > 1) {
      //   this.selectImgId = [val[val.length - 1]];
      // }
      // let businessId = this.selectImgId.join(",");
      // console.log(businessId);
      // if (businessId) {
      //   this.asnloading = true;
      //   getCheckImage({ businessId: businessId }).then((res) => {
      //     this.asnData = res.data;
      //     this.asnloading = false;
      //   });
      // }
      getCheckImage({ businessId: val }).then((res) => {
        this.asnData = res.data;
        this.asnloading = false;
      });
    },
    handleResize() {
      this.$nextTick(() => {
        if (this.$refs.ansDataTable && this.$refs.ansDataTable.doLayout()) {
          console.log(this.$refs.ansDataTable.doLayout());
          this.$refs.ansDataTable.doLayout();
        }
      });
    },
    // 图片重新识别
    handlereidentify() {
      getresetPicData({ deliveryId: this.billId, resetTag: 0 }).then((res) => {
        if (res.data) {
          this.picData = JSON.parse(res.data);
          this.$modal.msgSuccess("图片重新识别成功");
          this.fetchBillData();
        }
      });
    },
    //字典表是否赠品
    getDictLabel(dictName, value) {
      // 1. 返回整个 Promise，让外部能通过 .then 接收结果
      return this.getDicts(dictName).then((response) => {
        console.log("response", response);
        // 2. 用 find 查找第一个匹配项，找到后立即终止
        const matchItem = response.data.find(
          (item) => item.dictValue === value
        );
        console.log("匹配后", matchItem);

        // 3. 有匹配项返回标签，无匹配项返回默认值（避免 undefined）
        return matchItem ? matchItem.dictLabel : "";
      });
    },
    //点击行
    handleRowclick(row, column, e) {
      //可用数量
      this.availableQuantity = row.quantity - row.receiveQuantity;
      // console.log("可用数量", this.availableQuantity);
      //添加语音播报
      // 检查浏览器是否支持Web Speech API
      if (!("speechSynthesis" in window)) {
        this.$message.warning(
          "当前浏览器不支持语音播报功能，请更换Chrome或Edge浏览器"
        );
        return;
      }
      const broadcastText =
        "货主名称" +
        row.cargoOwnerName +
        "供应商名称" +
        row.supplierName +
        "产品名称" +
        row.productName +
        "规格" +
        row.productSpecifications +
        "批准文号" +
        row.approvalNo +
        "可用数量" +
        this.availableQuantity +
        "单位" +
        row.saleUnit +
        "单价" +
        row.price +
        "上市许可持有人" +
        row.certOwner +
        "生产厂家" +
        row.manufacturer;
      // console.log("语音播报内容", broadcastText);

      // 创建语音实例
      const utterance = new SpeechSynthesisUtterance(broadcastText);
      // 配置参数
      utterance.lang = "zh-CN"; // 中文语音
      utterance.rate = 1; // 语速（0.1 - 10，默认1）
      utterance.volume = 1; // 音量（0 - 1，默认1）
      utterance.pitch = 1; // 音调（0 - 2，默认1）

      // 监听播报完成事件
      utterance.onend = () => {
        console.log("语音播报完成");
      };

      // 开始播报
      window.speechSynthesis.speak(utterance);

      this.selectRowId = row.poDId;
      this.isEditing = true;
      this.showAsnquery = true;
      this.asnDataDetail = JSON.parse(JSON.stringify(row));
      this.$set(this.asnDataDetail, "isFree", "N");
      // console.log(this.asnDataDetail.isFree);
      this.getDictLabel("is_gift", this.asnDataDetail.isFree);
      // 修改asnDataDetail.quantity 为两个字段相减的结果
      this.asnDataDetail.quantity =
        this.asnDataDetail.quantity - this.asnDataDetail.receiveQuantity;
      //可用数量
      // this.availableQuantity = row.quantity - row.receiveQuantity;
      // console.log("可用数量", this.availableQuantity);
      this.$set(this.asnDataDetail, "oldQuantity", this.availableQuantity);
      console.log("编辑", this.asnDataDetail);
      this.editUser = JSON.parse(JSON.stringify(this.asnDataDetail));
    },
    //点击行变色
    tableRowClassName({ row }) {
      // console.log(row.poDId,this.selectRowId);
      return row.poDId == this.selectRowId ? "row-selected" : "";
    },
    // handleDetail(row) {
    //   this.isEditing = true;
    //   this.showAsnquery = true;
    //   this.asnDataDetail = JSON.parse(JSON.stringify(row));
    //   console.log("编辑", this.asnDataDetail);
    //   this.editUser = JSON.parse(JSON.stringify(this.asnDataDetail));
    // },
    //有效期不能早于今天，填写数量不能大于可用数量
    saveEdit() {
      this.asnDataDetail = JSON.parse(JSON.stringify(this.editUser));
      this.asnDataDetail.quantity = Number(this.asnDataDetail.quantity);
      //填写的数量
      this.fillinQuantity = this.asnDataDetail.quantity;
      console.log("保存", this.asnDataDetail);
      const newasnList = { ...this.asnDataDetail, reservationId: this.billId };
      console.log("加id", newasnList);
      const newexpireDate = new Date(newasnList.expireDate);
      newexpireDate.setHours(23, 59, 59, 999);
      // newexpireDate.setHours(0, 0, 0, 0);
      const expireDateTimestamp = newexpireDate.getTime();
      const nowDate = new Date().getTime();
      // console.log(expireDateTimestamp, nowDate);
      if (
        newasnList.quantity &&
        newasnList.productBatchNo &&
        newasnList.expireDate
      ) {
        if (this.availableQuantity >= this.fillinQuantity) {
          if (expireDateTimestamp > nowDate) {
            addPurchase1(newasnList).then((res) => {
              if (res.data === 1) {
                // console.log(this.fillinQuantity);
                this.$modal.msgSuccess(res.msg);
                this.showAsnquery = false;
                this.asnDataDetail = {};
                this.presaleList();
                this.isEditing = false;
              } else if (res.needConfirm === "true") {
                this.expireDateMsg = res.msg;
                this.centerDialogVisible = true;
              }
            });
          } else {
            this.$modal.msgError("有效期不能早于当前时间");
          }
        } else {
          this.$modal.msgError("数量填写超额");
        }
      } else {
        this.$modal.msgError("请检查填写信息是否完整");
      }
    },
    cancelExpireDate() {
      let noconfirm = {
        ...this.asnDataDetail,
        reservationId: this.billId,
      };
      addPurchase(noconfirm, { confirm: false }).then((res) => {
        this.$modal.msgError("已取消");
        this.centerDialogVisible = false;
      });
    },
    submitExpireDate() {
      let confirm = {
        ...this.asnDataDetail,
        reservationId: this.billId,
      };
      addPurchase(confirm, { confirm: true }).then((res) => {
        this.$modal.msgSuccess(res.msg);
        this.centerDialogVisible = false;
        this.showAsnquery = false;
        this.asnDataDetail = {};
        this.presaleList();
        this.isEditing = false;
      });
    },
    fetchBillData() {
      getBillImg({ reservationId: this.billId }).then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          res.data.forEach((item) => {
            if (item.relativePath) {
              // item.relativePath = `${process.env.VUE_APP_BASE_API}/images/${item.relativePath}`;
              item.relativePath = `/images/${item.relativePath}`;
              this.imgList = res.data;
              // console.log(this.imgList);
            }
          });
        } else {
          this.$modal.msgError("暂无图片信息");
        }
      });
    },
    handleOpenAsn() {
      this.openAsn = true;
      this.$nextTick(() => {
        this.$refs.asnsearchTable.clearSelection();
      });
      this.handleAsnQuery();
      //表格拖拽
      this.loadColumns();
      this.$nextTick(() => {
        this.initSortable();
      });
    },
    handleAsnQuery() {
      this.loading = true;
      this.asnList = [];
      let params = { ...this.querypage, data: [this.queryParams] };
      getSelectproduce(params)
        .then((response) => {
          this.loading = false;
          if (response.code === 200) {
            this.asnList = response.rows;
            this.total = response.total;
          } else {
            this.$modal.msgError(response.msg);
          }
        })
        .catch((error) => {
          this.loading = false;
          console.error(error);
          this.$modal.msgError("查询失败");
        });
      //点击搜索重置勾选
      this.$nextTick(() => {
        this.$refs.asnsearchTable.clearSelection();
      });
    },
    resetQuery() {
      this.resetForm("queryRef");
      this.handleAsnQuery();
    },
    handleCloseAsn() {
      this.openAsn = false;
    },
    getRowKey(row) {
      return row.id;
    },
    //选择ASN单据匹配
    handleSelectionChange(selection) {
      this.selections = selection;
      console.log("selectItem", this.selections);
    },
    handlesearchRowclick(row) {
      const isSelected = this.selections.includes(row);
      this.$refs.asnsearchTable?.toggleRowSelection(row, !isSelected);
    },
    chooseAsn() {
      if (this.selections.length === 0) {
        this.$message({
          message: "请选择一条数据",
          type: "warning",
        });
        return;
      }
      // console.log("selections", this.selections);
      this.asnData = JSON.parse(JSON.stringify(this.selections));
      this.openAsn = false;
    },
    //点击多选ASN匹配
    handleMatchasn(selectionData) {
      this.ids = selectionData.map((item) => item.receiveId);
      this.single = selectionData.length != 1;
      this.multiple = !selectionData.length;
      this.barcodes = selectionData.map((item) =>
        item.poNo ? item.poNo.slice(-8) : ""
      );
      console.log("barcodes", this.barcodes);
    },
    //打印条形码
    handlePrint() {
      if (this.barcodes.length != 0) {
        this.$refs.barcodePrint.printBarcodes();
      } else {
        this.$modal.msgError("请在ASN单据模块中勾选要打印的订单");
      }
    },

    submit() {
      if (this.isSubmitting) {
        this.$message({
          message: "提交中,请稍等...",
          type: "warning",
        });
        return;
      }
      this.$confirm("确定要提交这个订单吗？提交后审单将结束", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        //弹窗关闭前拦截：若正在提交，阻止弹窗关闭
        // beforeClose: (action, instance, done) => {
        //   if (action === "confirm" && this.isSubmitting) {
        //     this.$message({
        //       message: "提交中,请稍等...",
        //       type: "warning",
        //     });
        //     return;
        //   }
        //   done();
        // },
      })
        .then(() => {
          console.log(this.billId);
          this.isSubmitting = true;
          getSubmitproduce({ reservationId: this.billId })
            .then((response) => {
              if (response.code === 200) {
                this.$modal.msgSuccess("提交成功");
                this.$router.push("/index");
              } else {
                this.$modal.msgError(response.msg);
              }
            })
            .catch((error) => {
              this.$modal.msgError(error);
            })
            .finally(() => {
              this.isSubmitting = false;
            });
        })
        .catch(() => {
          // 用户点击取消，不做任何操作
          this.$modal.msgError("取消提交");
        });
      // console.log(this.billId);
      // getSubmitproduce({ reservationId: this.billId })
      //   .then((response) => {
      //     if (response.code === 200) {
      //       this.$modal.msgSuccess("提交成功");
      //       this.$router.push("/index");
      //     } else {
      //       this.$modal.msgError(response.msg);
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
.app-container {
  background: #f8f8f8;
  padding: 10px 20px !important;
  overflow-y: auto;
  // 表格有滚动条使暂无数据居中
  ::v-deep .el-table__empty-block {
    width: 100%;
    min-width: 100%;
    max-width: 100%;
  }

  // ::v-deep .el-table__body .remarkRowcolor{
  //   background-color:#57e0f8 !important;
  // }
  .title {
    font-size: 14px;
    line-height: 32px;
    font-weight: bold;
  }
  .radiolayout {
    display: flex;
    // align-items: center;
    flex-wrap: wrap;
  }
  .radioItem {
    margin: 0 32px 20px 0;
  }
  .pic-container {
    width: 100%;
    height: 250px;
    padding: 2px;
    margin-bottom: 2px;
    text-align: center;
    // ::v-deep .el-radio__label {
    //   display: none;
    // }
    .picGap {
      margin-top: 10px;
    }

    // /* 将radio的圆圈改成正方形 */
    // ::v-deep.el-radio__inner {
    //   border-radius: 0;
    // }

    // /* 将 radio 的圆形选中标记改为白色对号 */
    // ::v-deep.el-radio__input.is-checked .el-radio__inner {
    //   background-color: #409eff;
    //   /* 选中状态背景色 */
    //   border-color: #409eff;
    //   /* 选中状态边框色 */
    // }

    // ::v-deep.el-radio__input.is-checked .el-radio__inner::after {
    //   content: "✓";
    //   /* 对号字符 */
    //   transform: translate(-50%, -50%) scale(1);
    //   /* 调整大小和位置 */
    //   width: 14px;
    //   /* 对号容器宽度 */
    //   height: 14px;
    //   /* 对号容器高度 */
    //   line-height: 14px;
    //   /* 垂直居中 */
    //   text-align: center;
    //   /* 水平居中 */
    //   color: white;
    //   /* 对号颜色 */
    //   font-size: 12px;
    //   /* 对号大小 */
    //   background-color: transparent;
    //   /* 背景透明 */
    //   border-radius: 0;
    //   /* 取消圆角 */
    // }

    // /* 鼠标悬停效果 */
    // ::v-deep.el-radio__input:hover .el-radio__inner {
    //   border-color: #409eff;
    // }
  }
  .btn-group {
    display: flex;
    .btn-recognition {
      margin-right: 10px;
      width: 90%;
    }
    .btn-hangup {
      width: 10%;
    }
  }
  .btn-reparse {
    margin-top: 10px;
    width: 100%;
    margin-left: 0px !important;
  }
  .card {
    background: var(--el-bg-color, #fff);
    padding: 20px 10px;
    border-radius: 10px;
    height: calc(100vh - 150px);
    .asnContent {
      margin-top: 20px;
      ::v-deep .el-table .row-selected {
        cursor: pointer;
        background-color: #e7faf0 !important;
      }
      ::v-deep .el-table .el-table__fixed {
        height: calc(100% - 14px) !important;
        background-color: #ffffff !important;
      }
      .documentMatch {
        width: 100%;
        height: 32px;
        background: #1890ff;
        border-radius: 16px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
        color: #fff;
        cursor: pointer;
      }
      .leftRightLayout {
        display: flex;
        justify-content: space-between;
        width: 100%;
      }
      .descriptionDetail {
        width: 49%;
        .title {
          font-size: 14px;
        }
        .descriptionDetailItem {
          margin-top: 10px;
          height: 320px;
          overflow: auto;
          ::v-deep .el-descriptions.is-bordered {
            table-layout: fixed;
          }
        }
      }
      .pre-examination {
        width: 48%;
        height: 320px;
        ::v-deep .el-input--medium .el-input__inner {
          height: 30px;
          line-height: 30px;
        }
        .presaleheader {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .el-select {
            width: 100px;
          }
        }
        .recordBtn {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 5px;
          .el-input {
            width: 150px;
          }
        }
      }
    }
  }
  .goods-item {
    font-size: 12px;
    border-bottom: 1px dotted rgb(203, 203, 203);
    &:last-child {
      border-bottom: none;
    }
  }
  // ::v-deep .el-dialog__body .el-form {
  //   .el-date-editor.el-input,
  //   .el-date-editor.el-input__inner {
  //     width: 100%;
  //   }
  // }
}
</style>