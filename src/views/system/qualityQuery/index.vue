<template>
  <div class="app-container">
    <el-form
      :model="queryParams"
      ref="queryForm"
      size="small"
      :inline="true"
      v-show="showSearch"
      label-width="150px"
    >
      <!-- <el-form-item label="预约单号" prop="reservationId">
        <el-input
          v-model="queryParams.reservationId"
          placeholder="请输入预约单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item label="货主编号" prop="cargoOwnerNo">
        <el-input
          v-model="queryParams.cargoOwnerNo"
          placeholder="请输入货主编号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品代码" prop="productCode">
        <el-input
          v-model="queryParams.productCode"
          placeholder="请输入产品代码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="收货时间" prop="recivedOverTime">
        <el-date-picker
          v-model="queryParams.recivedOverTime"
          type="date"
          value-format="yyyy-MM-dd"
          format="yyyy-MM-dd"
          placeholder="选择收货日期"
        >
        </el-date-picker>
      </el-form-item> -->
      <el-form-item label="供应商名称" prop="supplierName">
        <el-input
          v-model="queryParams.supplierName"
          placeholder="请输入供应商名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="供应商代码" prop="supplierNo">
        <el-input
          v-model="queryParams.supplierNo"
          placeholder="请输入供应商代码"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item label="审单员" prop="checkLoader">
        <el-input
          v-model="queryParams.checkLoader"
          placeholder="请输入审单员"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="收货员" prop="operator">
        <el-input
          v-model="queryParams.operator"
          placeholder="请输入收货员"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品名称" prop="productName">
        <el-input
          v-model="queryParams.productName"
          placeholder="请输入产品名称"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="采购单号" prop="refNo">
        <el-input
          v-model="queryParams.refNo"
          placeholder="请输入采购单号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <el-form-item label="批号" prop="productBatchNo">
        <el-input
          v-model="queryParams.productBatchNo"
          placeholder="请输入批号"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item>
      <!-- <el-form-item label="关联状态" prop="">
        <el-input
          v-model="queryParams"
          placeholder="请输入关联状态"
          clearable
          @keyup.enter.native="handleQuery"
        />
      </el-form-item> -->
      <el-form-item label="是否已上传" prop="upStatus">
        <el-select
          v-model="queryParams.upStatus"
          placeholder="是否上传"
          clearable
        >
          <el-option
            v-for="dict in dict.type.upstatus_type"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="收货时间">
        <el-date-picker
          v-model="dateTimeRange"
          style="width: 340px"
          type="datetimerange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd HH:mm:ss"
          format="yyyy-MM-dd HH:mm:ss"
          :default-time="['00:00:00', '23:59:59']"
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          icon="el-icon-search"
          size="mini"
          @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
          >重置</el-button
        >
      </el-form-item>
    </el-form>

    <!-- <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
          type="primary"
          plain
          icon="el-icon-plus"
          size="mini"
          @click="handleAdd"
          v-hasPermi="['system:post:add']"
          >新增</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="el-icon-edit"
          size="mini"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['system:post:edit']"
          >修改</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="el-icon-delete"
          size="mini"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['system:post:remove']"
          >删除</el-button
        >
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="warning"
          plain
          icon="el-icon-download"
          size="mini"
          @click="handleExport"
          v-hasPermi="['system:post:export']"
          >导出</el-button
        >
      </el-col>
      <right-toolbar
        :showSearch.sync="showSearch"
        @queryTable="getList"
      ></right-toolbar>
    </el-row> -->

    <el-table
      ref="table"
      v-loading="loading"
      :data="qualityList"
      @selection-change="handleSelectionChange"
      row-key="receiveId"
      :row-class-name="tableRowClassName"
      :cell-style="tableCellstyle"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column
        label="审单时间"
        align="center"
        prop="checkOverTime"
        width="180"
      />
      <el-table-column label="收货员" align="center" prop="operator" />
      <el-table-column
        label="审单员"
        align="center"
        prop="checkLoader"
        width="180"
      />
      <el-table-column label="采购员" align="center" prop="staff" />
      <!-- <el-table-column label="验收员" align="center" prop="staff" /> -->
      <el-table-column
        label="药品名称"
        align="center"
        prop="productName"
        width="180"
      />
      <el-table-column
        label="规格"
        align="center"
        prop="productSpecifications"
        width="120"
      />
      <el-table-column
        label="批号"
        align="center"
        prop="productBatchNo"
        width="100"
      />
      <el-table-column
        label="产品代码"
        align="center"
        prop="productCode"
        width="150"
      />
      <el-table-column
        label="产品编码"
        align="center"
        prop="productNo"
        width="150"
      />
      <el-table-column
        label="供应商名称"
        align="center"
        prop="supplierName"
        width="200"
      />
      <el-table-column
        label="生产厂家"
        align="center"
        prop="manufacturer"
        width="220"
      />
      <el-table-column
        label="上市许可持有人"
        align="center"
        prop="certOwner"
        width="220"
      />
      <el-table-column
        label="批准文号"
        align="center"
        prop="approvalNo"
        width="150"
      />
      <el-table-column
        label="收货时间"
        align="center"
        prop="recivedOverTime"
        width="180"
      />
      <el-table-column
        label="生产日期"
        align="center"
        prop="produceDate"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.produceDate, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="有效期"
        align="center"
        prop="expireDate"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.expireDate, "{y}-{m}-{d}") }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="采购单号"
        align="center"
        prop="refNo"
        width="180"
      />
      <el-table-column
        label="备注"
        align="center"
        prop="description"
        width="180"
      />
      <!-- <el-table-column label="验收单号" align="center" prop="" /> -->
      <el-table-column
        label="操作"
        fixed="right"
        align="center"
        width="250"
        class-name="small-padding fixed-width"
      >
        <template slot-scope="scope">
          <!-- <el-button
            size="mini"
            type="text"
            icon="el-icon-edit"
            @click="handleUpdate(scope.row)"
            v-hasPermi="['system:post:edit']"
            >修改</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-delete"
            @click="handleDelete(scope.row)"
            v-hasPermi="['system:post:remove']"
            >删除</el-button
          > -->
          <el-button
            size="mini"
            type="text"
            icon="el-icon-upload2"
            @click="handleUpload(scope.row)"
            >质检上传</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-upload2"
            @click="handlelocalUpload(scope.row)"
            >本地上传</el-button
          >
          <el-button
            :disabled="scope.row.upStatus == 'N'"
            size="mini"
            type="text"
            icon="el-icon-picture-outline"
            @click="handleImageList(scope.row)"
            >查看W</el-button
          >
          <el-button
            :disabled="scope.row.upStatus == 'N'"
            size="mini"
            type="text"
            icon="el-icon-picture-outline"
            @click="handleLocalImage(scope.row)"
            >查看本地</el-button
          >
          <el-button
            size="mini"
            type="text"
            icon="el-icon-s-opportunity"
            @click="handleAdddescription(scope.row)"
            >备注</el-button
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
    <el-dialog
      :title="title"
      :visible.sync="open"
      width="900px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div v-if="imageList.length > 0">
        <div
          class="img-wrapper"
          v-for="(item, index) of imageList"
          :key="index"
        >
          <div class="imageItem">
            <div class="imgName" @click="openPreview(item)">
              <!-- <i class="el-icon-document"></i>{{ item.filedescr }} -->
              <i class="el-icon-document"></i>{{ item.filedescr }}
            </div>
            <div class="delImg" @click="handledelImg(item)">
              <i class="el-icon-delete"></i>
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <span>暂无文件</span>
      </div>
    </el-dialog>
    <!-- 查看本地 -->
    <el-dialog
      title="本地质检查看"
      :visible.sync="localOpen"
      width="900px"
      append-to-body
      :close-on-click-modal="false"
    >
      <div v-if="imageLocalList.length > 0">
        <div
          class="img-wrapper"
          v-for="(item, index) of imageLocalList"
          :key="index"
        >
          <div class="imageItem">
            <div class="imgName" @click="openPreview(item)">
              <!-- <i class="el-icon-document"></i>{{ item.filedescr }} -->
              <i class="el-icon-document"></i>{{ item.fileName }}
            </div>
            <div class="delImg" @click="handledelLocalImg(item)">
              <i class="el-icon-delete"></i>
            </div>
          </div>
        </div>
      </div>
      <div v-else>
        <span>暂无文件</span>
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="openpreviewImg"
      title="预览"
      width="1200"
      append-to-body
      :close-on-click-modal="false"
    >
      <div class="seekimg">
        <div class="imgallBtn">
          <el-button @click="rotateLeft"
            ><i class="el-icon-refresh-left"></i
          ></el-button>
          <el-button @click="rotateRight"
            ><i class="el-icon-refresh-right"></i
          ></el-button>
        </div>
        <el-image :src="imgSrc" :style="imageStyle" fit="contain"></el-image>
      </div>
    </el-dialog>
    <!-- <div style="display: none">
      <img :src="imgSrc" preview="myGallery" preview-text="" />
    </div> -->
    <div class="localUpload">
      <el-dialog
        v-dialogDrag
        v-dialogDragWidth
        v-dialogDragHeight
        :visible.sync="openLocalUpload"
        title="本地上传"
        width="50%"
        append-to-body
        :close-on-click-modal="false"
        @close="handleCloseLocal"
      >
        <!-- <image-upload v-model="bannerImg" /> -->
        <van-uploader
          v-model="fileList"
          :before-delete="handleImgDelete"
          :after-read="handlelocalimgUpload"
          :before-read="beforeRead"
          multiple
          :max-count="totalLimit"
          preview-size="100px"
          :preview-options="{ closeable: true }"
        />
        <div slot="footer" class="dialog-footer">
          <el-button type="primary" @click="submitLocalupload">确 定</el-button>
          <el-button @click="cancelLocalupload">取 消</el-button>
        </div>
      </el-dialog>
    </div>
    <!-- 质检上传提示 -->
    <el-dialog title="提示" :visible.sync="visibleDialog" width="30%" center>
      <span>{{ uploadMsg }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelUpload">取 消</el-button>
        <el-button type="primary" @click="submitUpload">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="添加备注"
      :visible.sync="desvisibleDialog"
      width="30%"
      center
    >
      <el-input
        type="textarea"
        :rows="2"
        placeholder="请输入内容"
        v-model="description"
      >
      </el-input>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelDescription">取 消</el-button>
        <el-button type="primary" @click="submitDescription">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import axios from "axios";
import ImageCompressor from "image-compressor.js";
import {
  listQuality,
  listImage,
  delImage,
  uploadQuality,
  addDescription,
  listLocalImage,
  delLocalImage,
} from "@/api/system/quality";
import { getToken } from "@/utils/auth";
export default {
  name: "QualityQuery",
  dicts: ["sys_normal_disable", "upstatus_type"],
  data() {
    return {
      //备注
      desreceiveId: null,
      description: "",
      desvisibleDialog: false,
      //上传时间
      dateTimeRange: [],
      //多选框选中的数据长度
      selectionLength: 0,
      visibleDialog: false,
      uploadMsg: "", //质检上传提示信息
      //新定义传参
      newFormData: new FormData(),
      //传参
      receiveId: null,
      productCode: null,
      productBatchNo: null,
      cargoOwnerNo: null,
      supplierNo: null,
      totalLimit: 50,
      fileList: [],
      uploadedUrls: [], // 新增：存储后端返回的 URL
      //本地上传
      openLocalUpload: false,
      bannerImg: "",
      transform: {
        rotate: 0,
      },
      imgSrc: "",
      openpreviewImg: false,
      imageList: [],
      currentRow: null,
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
      // 质检表格数据
      qualityList: [],
      // 弹出层标题
      title: "W质检查看",
      // 是否显示弹出层
      open: false,
      //本地质检弹窗
      localOpen: false,
      localCurrentRow: null,
      imageLocalList: [],
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        cargoOwnerNo: null,
        productCode: null,
        recivedOverTime: null,
        supplierName: null,
        checkLoader: null,
        operator: null,
        productName: null,
        refNo: null,
        productBatchNo: null,
        upStatus: "N",
        startTime: null, // 明确声明
        endTime: null, // 明确声明
        // supplierNo:null,//供应商代码
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {},
      //点击行标记
      selectRowmark: null,
    };
  },
  mounted() {
    this.getList();
    window.addEventListener("resize", () => {
      this.$nextTick(() => {
        this.$refs.table.doLayout();
      });
    });
  },
  beforeDestroy() {
    this.clearFiles(); // 组件销毁时清理内存
  },
  computed: {
    imageStyle() {
      return {
        transform: `rotate(${this.transform.rotate}deg)`,
      };
    },
  },
  methods: {
    /** 查询列表 */
    getList() {
      this.loading = true;
      console.log(this.queryParams);
      if (Array.isArray(this.dateTimeRange) && this.dateTimeRange.length > 0) {
        this.queryParams.startTime = this.dateTimeRange[0];
        this.queryParams.endTime = this.dateTimeRange[1];
      } else {
        this.queryParams.startTime = null;
        this.queryParams.endTime = null;
      }
      listQuality(this.queryParams).then((response) => {
        this.qualityList = response.rows;
        this.total = response.total;
        this.loading = false;
      });
    },
    //备注
    handleAdddescription(row) {
      this.selectRowmark = null;
      this.$nextTick(() => {
        this.selectRowmark = row.receiveId;
      });
      this.description = row.description;
      this.desvisibleDialog = true;
      this.desreceiveId = row.receiveId;
    },
    //备注确定按钮
    submitDescription() {
      addDescription({
        receiveId: this.desreceiveId,
        description: this.description,
      }).then((res) => {
        this.$modal.msgSuccess("备注成功");
        this.desvisibleDialog = false;
        this.getList();
      });
    },
    //备注取消按钮
    cancelDescription() {
      this.desvisibleDialog = false;
    },
    // 标记上传状态
    // handleUploadStatus(row) {
    //   markUploadstatus({
    //     poNo: row.poNo,
    //     productCode: row.productCode,
    //     productBatchNo: row.productBatchNo,
    //   }).then((res) => {
    //     this.$modal.msgSuccess("标记成功");
    //     this.getList();
    //   });
    // },
    //关闭本地上传弹窗
    handleCloseLocal() {
      this.fileList.forEach((file) => {
        URL.revokeObjectURL(file.content);
      });
      this.uploadedUrls = [];
      this.fileList = [];
    },
    //上传前校验
    beforeRead(file) {
      const MAX_SIZE = 10 * 1024 * 1024; // 5MB
      const ALLOW_TYPES = ["image/jpeg", "image/png"];
      console.log("文件类型", file.type);
      // 统一转换为数组处理
      const files = Array.isArray(file) ? file : [file];
      for (const item of files) {
        if (!ALLOW_TYPES.includes(item.type)) {
          this.$toast(`文件${item.name}格式不支持,请上传JPG/PNG/JPEG`);
          return false;
        }
        if (item.size > MAX_SIZE) {
          this.$toast(`文件${item.name}超过10MB`);
          return false;
        }
      }
      if (files.length > this.totalLimit) {
        this.$toast(`最多上传${this.totalLimit}张图片`);
        return false;
      }
      return true;
    },
    // 图片压缩方法
    compressFile(file) {
      return new Promise((resolve, reject) => {
        new ImageCompressor(file, {
          quality: 0.6,
          success: resolve,
          error: reject,
        });
      });
    },
    async handlelocalimgUpload(files) {
      try {
        const uploadFiles = Array.isArray(files) ? files : [files];

        // 使用 map 返回 Promise 数组
        const compressedFilePromises = uploadFiles.map(async (fileObj) => {
          const compressedFile = await this.compressFile(fileObj.file);
          return compressedFile;
        });

        // 等待所有压缩完成，得到压缩文件数组
        const fileArray = await Promise.all(compressedFilePromises);

        // 现在 fileArray 是所有压缩后的文件组成的数组
        console.log("fileArray", fileArray);

        //更新数据
        this.uploadedUrls.push(...fileArray);
        console.log("uploadedUrls", this.uploadedUrls);
      } catch (error) {
        console.error("上传失败:", error);
        this.$modal.msgError("图片处理失败");
      }
    },
    handleImgDelete(file, { index }) {
      //这个index打印出来{name:'',index:1}
      this.uploadedUrls.splice(index, 1);
      // this.fileList.splice(ids, 1);
      // 释放本地预览内存
      URL.revokeObjectURL(this.fileList[index].content);
      console.log("this.uploadedUrls", this.uploadedUrls);
      // 返回true,组件才会实际执行删除，自动更新绑定的fileList
      return true;
    },
    clearFiles() {
      this.fileList.forEach((file) => {
        URL.revokeObjectURL(file.content);
      });
      this.uploadedUrls = [];
      this.fileList = [];
    },
    //本地图片上传
    handlelocalUpload(row) {
      this.selectRowmark = null;
      this.$nextTick(() => {
        this.selectRowmark = row.receiveId;
      });
      this.openLocalUpload = true;
      this.receiveId = row.receiveId || null;
      this.productCode = row.productCode || null;
      this.productBatchNo = row.productBatchNo || null;
      this.cargoOwnerNo = row.cargoOwnerNo || null;
      this.supplierNo = row.supplierNo || null;
    },
    //本地上传确定
    submitLocalupload() {
      //   console.log(this.bannerImg);
      if (this.uploadedUrls.length > 0) {
        const formData = new FormData();
        this.uploadedUrls.forEach((file) => {
          formData.append("photos", file);
        });
        formData.append("receiveId", this.receiveId);
        formData.append("productCode", this.productCode);
        formData.append("productBatchNo", this.productBatchNo);
        formData.append("cargoOwnerNo", this.cargoOwnerNo);
        formData.append("supplierNo", this.supplierNo);
        //复制formData并赋值给this.newFormData
        this.newFormData = this.cloneFormData(formData);
        uploadQuality(formData).then((res) => {
          //needConfirm为"false",没有弹出框
          if (res.needConfirm == "false") {
            this.$modal.msgSuccess(res.msg);
            this.openLocalUpload = false;
          } else {
            this.visibleDialog = true;
            this.uploadMsg = res.msg;
          }
        });
      } else {
        this.$modal.msgError("请上传图片");
      }
    },
    cancelLocalupload() {
      this.openLocalUpload = false;
    },
    cloneFormData(formDataValue) {
      const newFormData = new FormData();
      for (const [key, value] of formDataValue.entries()) {
        newFormData.append(key, value);
      }
      return newFormData;
    },
    //取消上传
    cancelUpload() {
      this.newFormData.append("confirm", "false");
      uploadQuality(this.newFormData).then((res) => {
        this.$modal.msgError(res.msg);
        this.visibleDialog = false;
      });
    },
    //确定上传
    submitUpload() {
      this.newFormData.append("confirm", "true");
      uploadQuality(this.newFormData).then((res) => {
        this.$modal.msgSuccess(res.msg);
        this.visibleDialog = false;
        this.openLocalUpload = false;
      });
    },
    //向左旋转
    rotateLeft() {
      this.transform.rotate -= 90;
    },
    //向右旋转
    rotateRight() {
      this.transform.rotate += 90;
    },
    //图片预览
    openPreview(item) {
      this.imgSrc = item.thumbnailUrl;
      this.openpreviewImg = true;
      // 调用vue-photo-preview的open方法手动触发预览
      //   this.$preview.open({
      //     gallery: "myGallery", // 必须与img标签的preview属性一致
      //     index: index          // 初始预览的图片索引（从0开始）
      //   });
    },
    //W图片删除
    handledelImg(imgItem) {
      this.$confirm("确定要删除吗?", "确认信息", {
        confirmButtonText: "确认",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          delImage(imgItem).then((res) => {
            this.$modal.msgSuccess("删除成功");
            if (this.currentRow) {
              this.handleImageList(this.currentRow);
            }
          });
        })
        .catch(() => {
          this.$modal.msgError("用户取消删除");
        });
    },
    // W图片查询
    handleImageList(row) {
      this.selectRowmark = null;
      this.$nextTick(() => {
        this.selectRowmark = row.receiveId;
        // this.$forceUpdate();
      });
      this.open = true;
      this.currentRow = row;
      listImage({
        customerId: row.cargoOwnerNo,
        sku: row.productCode,
        lot: row.productBatchNo,
        supplierNo: row.supplierNo,
      }).then((res) => {
        this.imageList = res.data;
      });
    },
    //本地图片查看
    handleLocalImage(row) {
      this.selectRowmark = null;
      this.$nextTick(() => {
        this.selectRowmark = row.receiveId;
        // this.$forceUpdate();
      });
      this.localOpen = true;
      this.localCurrentRow = row;
      listLocalImage({
        customerId: row.cargoOwnerNo,
        sku: row.productCode,
        lot: row.productBatchNo,
        supplierNo: row.supplierNo,
      }).then((res) => {
        this.imageLocalList = res.data;
      });
    },
    //本地图片删除
    handledelLocalImg(imgItem) {
      this.$confirm("确定要删除吗?", "确认信息", {
        confirmButtonText: "确认",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          delLocalImage(imgItem).then((res) => {
            this.$modal.msgSuccess("删除成功");
            if (this.localCurrentRow) {
              this.handleLocalImage(this.localCurrentRow);
            }
          });
        })
        .catch(() => {
          this.$modal.msgError("用户取消删除");
        });
    },
    //质检上传
    handleUpload(row) {
      this.selectRowmark = null;
      this.$nextTick(() => {
        this.selectRowmark = row.receiveId;
      });
      //   this.$router.push({
      //     name: "qualityPhoto",
      //     params: {
      //       receiveId: row.receiveId,
      //       productCode: row.productCode,
      //       productBatchNo: row.productBatchNo,
      //       cargoOwnerNo: row.cargoOwnerNo,
      //     },
      //   });
      axios
        .post(
          "http://127.0.0.1:40083/pictureshot",
          {
            businessType: "2",
            cargoOwnerNo: row.cargoOwnerNo,
            productBatchNo: row.productBatchNo,
            productCode: row.productCode,
            receiveId: row.receiveId,
            productName: row.productName,
            supplierNo: row.supplierNo,
          },
          {
            headers: {
              Authorization: "Bearer " + getToken(),
            },
          }
        )
        .then((res) => {
          console.log(res);
        });
    },
    tableRowClassName({ row }) {
      //   console.log("row", row.receiveId, this.selectRowmark);
      return this.selectRowmark == row.receiveId ? "row-selected" : "";
    },
    tableCellstyle({ row }) {
      if (this.selectRowmark == row.receiveId) {
        return "background:#f7d976";
      }
      return "";
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.form = {
        postId: undefined,
        postCode: undefined,
        postName: undefined,
        postSort: 0,
        status: "0",
        remark: undefined,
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
      this.dateTimeRange = [];
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      //   this.ids = selection.map((item) => item.postId);
      //   this.single = selection.length != 1;
      //   this.multiple = !selection.length;
      this.selectionLength = selection.length;
      if (this.selectionLength > 1) {
        this.$refs.table.clearSelection();
        this.$refs.table.toggleRowSelection(selection.pop());
      }
    },
    /** 新增按钮操作 */
    // handleAdd() {
    //   this.reset();
    //   this.open = true;
    //   this.title = "添加岗位";
    // },
    /** 修改按钮操作 */
    // handleUpdate(row) {
    //   this.reset();
    //   const postId = row.postId || this.ids;
    //   getPost(postId).then((response) => {
    //     this.form = response.data;
    //     this.open = true;
    //     this.title = "修改岗位";
    //   });
    // },
    // /** 提交按钮 */
    // submitForm: function () {
    //   this.$refs["form"].validate((valid) => {
    //     if (valid) {
    //       if (this.form.postId != undefined) {
    //         updatePost(this.form).then((response) => {
    //           this.$modal.msgSuccess("修改成功");
    //           this.open = false;
    //           this.getList();
    //         });
    //       } else {
    //         addPost(this.form).then((response) => {
    //           this.$modal.msgSuccess("新增成功");
    //           this.open = false;
    //           this.getList();
    //         });
    //       }
    //     }
    //   });
    // },
    /** 删除按钮操作 */
    // handleDelete(row) {
    //   const postIds = row.postId || this.ids;
    //   this.$modal
    //     .confirm('是否确认删除岗位编号为"' + postIds + '"的数据项？')
    //     .then(function () {
    //       return delPost(postIds);
    //     })
    //     .then(() => {
    //       this.getList();
    //       this.$modal.msgSuccess("删除成功");
    //     })
    //     .catch(() => {});
    // },
    /** 导出按钮操作 */
    // handleExport() {
    //   this.download(
    //     "system/post/export",
    //     {
    //       ...this.queryParams,
    //     },
    //     `post_${new Date().getTime()}.xlsx`
    //   );
    // },
  },
};
</script>
<style scoped lang="scss">
::v-deep .el-date-editor.el-input {
  width: 215px;
}
// .localUpload {
//   ::v-deep .el-dialog:not(.is-fullscreen) {
//     margin-top: 5vh !important;
//   }
// }

::v-deep .van-image-preview__image--vertical {
  width: auto;
  height: 100%;
  z-index: 999;
}
::v-deep .el-table {
  //   .row-selected {
  //     cursor: pointer;
  //     background-color: #f7d976 !important;
  //   }
  .row-selected > td {
    cursor: pointer;
    background-color: #f7d976 !important;
  }
  .el-table__fixed-right {
    height: calc(100% - 14px) !important;
    background-color: #ffffff !important;
  }
}
::v-deep .el-table__empty-block {
  width: 100%;
  min-width: 100%;
  max-width: 100%;
}
.seekimg {
  text-align: center;
  position: relative;
  .imgallBtn {
    position: absolute;
    z-index: 10;
    left: 40%;
  }
}
.img-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0 30px;
  .imageItem {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    border-bottom: 1px solid #e4e4e4;
    .imgName {
      cursor: pointer;
      color: rgb(100, 164, 248);
    }
    .delImg {
      cursor: pointer;
    }
    ::v-deep .el-icon-delete:before {
      color: rgb(255, 0, 0);
    }
    ::v-deep .el-icon-document:before {
      color: rgb(100, 164, 248);
    }
  }
}
</style>