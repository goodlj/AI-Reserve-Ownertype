<template>
  <div class="app-container">
    <div class="quality-photo">
      <div class="videoArea">
        <!-- 视频流预览窗口 -->
        <div class="video-wrapper">
          <img
            :src="videoUrl"
            alt="摄像头预览"
            v-if="videoUrl"
            class="videoSize"
          />
          <div class="empty-tip" v-else>请点击"启动摄像头"预览画面</div>
        </div>
      </div>
      <div class="btnArea">
        <!-- 拍照结果预览 -->
        <div class="result-preview">
          <!-- <el-image :src="photoResult" fit="contain" /> -->
          <div class="imgArrange">
            <div
              class="img-wrapper"
              v-for="(item, index) of imageList"
              :key="index"
            >
              <el-image
                style="width: 150px; height: 150px"
                fit="contain"
                :src="item.tempUrl"
                :preview-src-list="getPreviewList()"
              >
              </el-image>
              <div class="delete-icon" @click="removeImage(index)">
                <i class="el-icon-delete"></i>
              </div>
            </div>
          </div>
        </div>
        <!-- 控制按钮 -->
        <div class="control-btns">
          <div>
            <!-- <el-button type="primary" @click="startCamera">启动摄像头</el-button> -->
            <!-- <el-button type="primary" @click="rotateVideo">旋转90度</el-button> -->
            <el-button type="success" @click="takePhoto" :disabled="!videoUrl"
              >拍照</el-button
            >
            <!-- <el-button type="warning" @click="stopCamera" :disabled="!videoUrl"
              >关闭摄像头</el-button
            > -->
          </div>
          <div>
            <el-button type="primary" @click="submitImage">上传质检</el-button>
          </div>
        </div>
      </div>
    </div>
    <!-- 质检上传提示 -->
    <el-dialog title="提示" :visible.sync="visibleDialog" width="30%" center>
      <span>{{ uploadMsg }}</span>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelUpload">取 消</el-button>
        <el-button type="primary" @click="submitUpload">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import axios from "axios";
import { getToken } from "@/utils/auth";
// import {
//   getCapture,
//   delreserveImg,
//   pushAiImage,
// } from "@/api/system/reservation";
import { uploadQuality } from "@/api/system/quality";

export default {
  name: "qualityPhoto",
  data() {
    return {
      visibleDialog: false,
      uploadMsg: "", //质检上传提示信息
      videoUrl: "", // 视频流地址
      photoResult: "", // 拍照结果（base64或本地路径）
      isCameraRunning: false,
      //拍照图片集合
      imageList: [],
      //预览图片格式
      // previewList: [],
      //   ipAddress: "",
      //传参
      receiveId: null,
      productCode: null,
      productBatchNo: null,
      cargoOwnerNo: null,
      //新定义传参
      newFormData: new FormData(),
    };
  },
  // deactivated() {
  //   this.imageList.forEach((item) => {
  //     if (item.tempUrl) {
  //       URL.revokeObjectURL(item.tempUrl);
  //       item.tempUrl = null; // 避免重复释放
  //     }
  //   });
  //   this.imageList = [];
  // },
  created() {
    // 从 params 中获取其他参数（如果有）
    const { receiveId, productCode, productBatchNo, cargoOwnerNo } =
      this.$route.params;
    this.receiveId = receiveId || null;
    this.productCode = productCode || null;
    this.productBatchNo = productBatchNo || null;
    this.cargoOwnerNo = cargoOwnerNo || null;
    console.log(
      "qualityPhoto",
      this.receiveId,
      this.productCode,
      this.productBatchNo,
      this.cargoOwnerNo
    );
  },
  mounted() {
    this.startCamera();
  },
  // 组件销毁时确保释放所有临时URL
  beforeDestroy() {
    this.imageList.forEach((item) => {
      URL.revokeObjectURL(item.tempUrl);
    });
  },
  watch: {
    // 监听 params 的变化，动态更新对应字段
    "$route.params"(newParams) {
      this.receiveId = newParams.receiveId || null;
      this.productCode = newParams.productCode || null;
      this.productBatchNo = newParams.productBatchNo || null;
      this.cargoOwnerNo = newParams.cargoOwnerNo || null;
    },
  },
  methods: {
    //提交
    submitImage() {
      const formData = new FormData();
      // 添加所有图片File对象
      this.imageList.forEach((item, index) => {
        formData.append("photos", item.file);
      });
      formData.append("receiveId", this.receiveId);
      formData.append("productCode", this.productCode);
      formData.append("productBatchNo", this.productBatchNo);
      formData.append("cargoOwnerNo", this.cargoOwnerNo);
      //复制formData并赋值给this.newFormData
      this.newFormData = this.cloneFormData(formData);
      uploadQuality(formData).then((res) => {
        if (!res.needConfirm) {
          this.$modal.msgSuccess(res.msg);
          this.$router.push("/system/qualityQuery");
        } else {
          this.visibleDialog = true;
          this.uploadMsg = res.msg;
        }
      });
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
        this.$router.push("/system/qualityQuery");
      });
    },
    // 启动摄像头（获取视频流）
    startCamera() {
      // 主摄像头索引为0，参数stream表示启用视频流
      this.videoUrl = "http://127.0.0.1:40083/video=stream&camidx=0";
      this.isCameraRunning = true;
      // axios
      //   .post("http://127.0.0.1:40083/dvideo=cameradeskew", {
      //     camidx: 0,
      //     open: 1,
      //   })
      //   .then((res) => {
      //     console.log("纠偏", res);
      //   });
    },
    // rotateVideo() {
    //   axios
    //     .post("http://127.0.0.1:40083/video=rotate", { camidx: 0, rotate: 90 })
    //     .then((res) => {
    //       console.log("旋转视频画面", res);
    //     });
    // },
    // 关闭摄像头
    stopCamera() {
      this.videoUrl = "";
      this.isCameraRunning = false;
    },

    // 调用拍照接口
    takePhoto() {
      axios
        .post(
          "http://127.0.0.1:40083/video=grabimage",
          { camidx: 0, single: true },
          {
            headers: {
              "Content-Type": "application/json",
            },
            timeout: 60000,
          }
        )
        .then((response) => {
          if (response.data.code == "0") {
            this.$modal.msgSuccess("拍照成功");
            this.processImageData(response.data);
          }
        });
    },
    // Base64转Blob（核心：用于生成临时URL）
    base64ToBlob(paramsbase64Str) {
      // 提取MIME类型（如image/jpg）
      const mimeType = paramsbase64Str.match(/data:([^;]+);base64,/)[1];
      // 解码Base64
      const base64Data = paramsbase64Str.replace(
        /^data:image\/\w+;base64,/,
        ""
      );
      const byteCharacters = atob(base64Data);
      const byteArrays = [];

      // 分割二进制数据为数组
      for (let i = 0; i < byteCharacters.length; i += 512) {
        const slice = byteCharacters.slice(i, i + 512);
        const byteNumbers = new Array(slice.length);
        for (let j = 0; j < slice.length; j++) {
          byteNumbers[j] = slice.charCodeAt(j);
        }
        byteArrays.push(new Uint8Array(byteNumbers));
      }

      // 创建Blob对象
      return new Blob(byteArrays, { type: mimeType });
    },
    // 处理图片数据：生成临时URL和File对象
    processImageData(data) {
      // 1. 处理Base64（补全前缀）
      const base64Str = data.photoBase64.startsWith("data:image/")
        ? data.photoBase64
        : `data:image/jpg;base64,${data.photoBase64}`;

      // 2. 生成Blob对象（用于创建临时URL和File）
      const blob = this.base64ToBlob(base64Str);

      // 3. 生成前端临时URL（仅在当前页面有效）
      const tempUrl = URL.createObjectURL(blob);

      // 4. 从filepath提取文件名（增强可读性）
      const fileName = this.getFileNameFromPath(data.filepath);
      console.log(fileName);

      // 5. 生成File对象（用于提交）
      const file = new File([blob], fileName, { type: blob.type });

      // 添加到列表
      this.imageList.push({ tempUrl, file, blob });
    },

    // 从filepath提取文件名（用于File对象命名）
    getFileNameFromPath(filepath) {
      // 修复路径分隔符并提取最后一部分作为文件名
      return (
        filepath
          .replace(/ll/g, "\\") // 修复错误分隔符
          .split(/[\\/]/) // 按正反斜杠分割
          .pop() || `image-${Date.now()}.jpg`
      ); // 兜底文件名
    },

    // 获取预览列表（全是前端临时URL）
    getPreviewList() {
      return this.imageList.map((item) => item.tempUrl);
    },
    // 删除图片（必须释放临时URL，避免内存泄漏）
    removeImage(index) {
      const { tempUrl, blob } = this.imageList[index];
      // 释放临时URL资源
      URL.revokeObjectURL(tempUrl);
      // 从列表移除
      this.imageList.splice(index, 1);
      console.log("删除", this.imageList);
    },
  },
};
</script>

<style scoped lang="scss">
.quality-photo {
  display: flex;
  justify-content: flex-start;
}
.video-wrapper {
  // width: 1200px;
  // height: 600px;
  width: 550px;
  // height: 830px;
  height: calc(550px * 1.6);
  border: 1px solid #ddd;
  margin-bottom: 20px;
  position: relative;
}
.videoSize {
  // width: 1200px;
  // height: 600px;
  width: 550px;
  // height: 830px;
  height: calc(550px * 1.6);
}
.empty-tip {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #999;
}
.btnArea {
  width: 40%;
  margin-left: 1%;
}
.control-btns {
  width: 100%;
  height: 12%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-bottom: 20px;
}
.result-preview {
  height: 80%;
  // display: flex;
  // align-items: center;
  // margin-top: 20px;
}
.imgArrange {
  // height: 100%;
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}
.img-wrapper {
  position: relative;
  width: 150px;
  height: 150px;
  margin: 5px;
}
.el-image-viewer__img {
  rotate: 90deg !important;
}
.delete-icon {
  position: absolute;
  top: 20%;
  left: 20%;
  cursor: pointer;
  color: #fff;
  opacity: 0;
  transition: opacity 0.3s;
}
.img-wrapper:hover .delete-icon {
  opacity: 1;
}
</style>