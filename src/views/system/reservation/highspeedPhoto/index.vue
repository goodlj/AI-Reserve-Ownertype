<template>
  <div class="app-container">
    <!-- 视频流预览窗口 -->
    <div class="video-wrapper">
      <img :src="videoUrl" alt="摄像头预览" v-if="videoUrl" class="videoSize" />
      <div class="empty-tip" v-else>请点击"启动摄像头"预览画面</div>
    </div>

    <!-- 控制按钮 -->
    <div class="control-btns">
      <el-button type="primary" @click="startCamera">启动摄像头</el-button>
      <el-button type="success" @click="takePhoto" :disabled="!videoUrl"
        >拍照</el-button
      >
      <el-button type="warning" @click="stopCamera" :disabled="!videoUrl"
        >关闭摄像头</el-button
      >
    </div>

    <!-- 拍照结果预览 -->
    <div class="result-preview">
      <!-- <el-image :src="photoResult" fit="contain" /> -->
      <div class="imgArrange">
        <div class="img-wrapper" v-for="(item, index) of srcList" :key="index">
          <el-image
            style="width: 150px; height: 150px"
            fit="contain"
            :src="item.relativePath"
            :preview-src-list="previewList"
          >
          </el-image>
          <div class="delete-icon" @click="deleteImg(item.imageId, index)">
            <i class="el-icon-delete"></i>
          </div>
        </div>
      </div>
      <el-button type="primary" @click="handlepushAiImage"
        >图片推送至AI</el-button
      >
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { getToken } from "@/utils/auth";
import {
  getCapture,
  delreserveImg,
  pushAiImage,
} from "@/api/system/reservation";

export default {
  name: "highspeedPhoto",
  data() {
    return {
      videoUrl: "", // 视频流地址
      photoResult: "", // 拍照结果（base64或本地路径）
      isCameraRunning: false,
      //拍照图片集合
      srcList: [],
      //预览图片格式
      previewList: [],
      //   ipAddress: "",
    };
  },
  created() {
    this.billId = this.$route.query.id;
  },
  mounted() {
    // this.fetchIpaddress();
  },
  watch: {
    "$route.query.id"(newVal) {
      this.billId = newVal;
    },
  },
  methods: {
    //推送
    handlepushAiImage() {
      this.$router.push("/index");
      pushAiImage({ reservationId: this.billId }).then((res) => {
        console.log(res);
      });
    },
    //删除图片
    deleteImg(imgId, indexs) {
      delreserveImg(imgId).then((res) => {
        this.$modal.msgSuccess("删除成功");
        this.srcList.splice(indexs, 1);
        this.previewList.splice(indexs, 1);
        console.log("删除后", this.srcList, this.previewList);
      });
    },
    // 启动摄像头（获取视频流）
    startCamera() {
      // 主摄像头索引为0，参数stream表示启用视频流
      this.videoUrl = "http://127.0.0.1:40083/video=stream&camidx=0";
      this.isCameraRunning = true;
    },

    // 关闭摄像头
    stopCamera() {
      this.videoUrl = "";
      this.isCameraRunning = false;
    },

    // 调用拍照接口
    takePhoto() {
      //   try {
      //     const res = await getCapture({ deliveryId: this.billId });
      //     if (res && res.data) {
      //       this.srcList.push(res.data);
      //       this.previewList = this.srcList.map((item) => item.filePath);
      //       this.$modal.msgSuccess("拍照成功");
      //     } else {
      //       this.$modal.msgWarning("未获取到拍照数据");
      //     }
      //   } catch (error) {
      //     console.error("拍照失败:", error);
      //     this.$modal.msgError("拍照失败，请重试");
      //   }
      //   const params={
      //     filepath:"base64",//仅返回base64,不保存本地
      //     rotate:"0",//不旋转
      //     deskew:"1",//自动纠偏
      //     camidx:"0",//主摄像头
      //     ColorMode:"4",//去背景色
      //     quality:"3",
      //   }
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
          // console.log("通过response看到返回的数据结构", response);
          //   this.$modal.msgSuccess(response.data.photoBase64);
          if (response.data.code == "0") {
            getCapture({ ...response.data, reservationId: this.billId }).then(
              (res) => {
                this.$modal.msgSuccess("拍照成功");
                console.log("后端返回数据", res);
                // this.srcList.push(res.data);
                const fullImagePath = `${process.env.VUE_APP_BASE_API}/images/${res.data.relativePath}`;
                // 只 push 一次，放入带完整路径的对象
                this.srcList.push({
                  ...res.data,
                  relativePath: fullImagePath,
                });
                this.previewList.push(fullImagePath);
                console.log("this.srcList", this.srcList);
                console.log("this.previewList", this.previewList);
              }
            );
          }
        });
      //   if (response.code == "0") {
      //     console.log(response);
      //     this.$modal.msgSuccess("拍照成功");
      //     getCapture({ ...response, deliveryId: this.billId }).then((res) => {
      //       console.log(res);
      //     });
      //   }

      //     // 假设返回格式：{ "code": 0, "data": "base64字符串", "msg": "success" }
      //     if (response.data.code === 0) {
      //       this.photoResult = `data:image/jpeg;base64,${response.data.data}`;
      //     } else {
      //       this.$message.error("拍照失败：" + response.data.msg);
      //     }
      //   } catch (error) {
      //     this.$message.error("调用高拍仪失败，请检查设备是否连接");
      //   }
    },

    // 上传照片到若依后端
    async uploadPhoto() {
      const formData = new FormData();
      // 将base64转为Blob对象（若依上传接口通常接收文件流）
      const blob = this.base64ToBlob(this.photoResult.split(",")[1]);
      formData.append("file", blob, `photo_${new Date().getTime()}.jpg`);

      try {
        const response = await axios.post("/system/photo/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: "Bearer " + getToken(), // 携带登录令牌
          },
        });

        if (response.data.code === 200) {
          this.$message.success("上传成功，文件路径：" + response.data.data);
          // 后续可将文件路径关联到业务数据（如订单、表单）
        }
      } catch (error) {
        this.$message.error("上传失败：" + error.message);
      }
    },

    // base64转Blob（用于文件上传）
    base64ToBlob(base64) {
      const byteCharacters = atob(base64);
      const byteArrays = [];
      for (let offset = 0; offset < byteCharacters.length; offset += 512) {
        const slice = byteCharacters.slice(offset, offset + 512);
        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
          byteNumbers[i] = slice.charCodeAt(i);
        }
        byteArrays.push(new Uint8Array(byteNumbers));
      }
      return new Blob(byteArrays, { type: "image/jpeg" });
    },
  },
};
</script>

<style scoped>
.video-wrapper {
  width: 1200px;
  height: 500px;
  border: 1px solid #ddd;
  margin-bottom: 20px;
  position: relative;
}
.videoSize {
  width: 1200px;
  height: 500px;
}
.empty-tip {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #999;
}
.control-btns {
  margin-bottom: 20px;
}
.result-preview {
  margin-top: 20px;
}
.imgArrange {
  display: flex;
  justify-content: flex-start;
}
.img-wrapper {
  position: relative;
  width: 150px;
  margin: 5px;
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