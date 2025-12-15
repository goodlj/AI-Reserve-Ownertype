<template>
  <div
    class="releasePlat"
    id="releasePlat"
    :style="{ backgroundColor: bgColor }"
  >
    <div class="infodriver" v-if="platStatus == '占用'">
      <div class="infodriverBox">
        <div class="infodriverTitle">车牌:</div>
        <div class="infodriverTitle1">{{ carNumber }}</div>
      </div>
      <div class="infodriverBox">
        <div class="infodriverTitle">司机:</div>
        <div class="infodriverTitle1">{{ driverName }}</div>
      </div>
      <div class="infodriverBox">
        <div class="infodriverTitle">手机:</div>
        <div class="infodriverTitle1">{{ phone }}</div>
      </div>
      <div class="infodriverBox">
        <div class="infodriverTitle">排队:</div>
        <div class="infodriverTitle1">{{ softNum }}</div>
      </div>
      <div class="infodriverBox addBtn">
        <div class="infodriverTitle">件数:</div>
        <div class="infodriverTitle1">
          <el-input placeholder="请输入内容" v-model="sendCount" clearable>
          </el-input>
        </div>
        <div>
          <el-button
            type="primary"
            icon="el-icon-edit"
            @click="handlesentCount"
            round
            >修改</el-button
          >
        </div>
      </div>
      <div class="infodriverBox windowMargin">
        <div class="infodriverTitle">审单人:</div>
        <div class="infodriverTitle1">{{ checkPerson }}</div>
      </div>
      <div class="infodriverBox">
        <div class="infodriverTitle">审单窗口:</div>
        <div class="infodriverTitle1">{{ windowName }}</div>
      </div>
    </div>
    <div class="releaseBtn" @click="release()">
      <div class="status">{{ platStatus }}</div>
    </div>
    <el-switch
      style="display: block,width:60px"
      v-model="enablestatus"
      active-color="#12e26e"
      inactive-color="#ff4949"
      active-value="0"
      inactive-value="1"
      @change="handlestatus"
    >
    </el-switch>
    <div class="btn">
      <el-button
        v-if="platStatus == '占用'"
        type="primary"
        round
        class="callout"
        icon="el-icon-microphone"
        size="mini"
        @click="handleCallout"
        >呼叫</el-button
      >
      <!-- <div class="callout" @click="handleCallout">呼叫</div> -->
      <!-- <div class="refresh" @click="handlerefresh">刷新</div> -->
      <el-button
        type="primary"
        round
        size="mini"
        class="callout"
        @click="handlerefresh"
        >刷新</el-button
      >
      <el-button
        type="primary"
        round
        size="mini"
        class="callout"
        @click="handlepushStation"
        >绑定月台</el-button
      >
      <el-button
        type="primary"
        round
        size="mini"
        class="callout"
        @click="handleTransferPlat"
        >转移月台</el-button
      >
    </div>
    <el-dialog :visible.sync="showStation" width="60%" :show-close="false">
      <el-input
        placeholder="请输入一维码信息"
        v-model="reserveId"
        clearable
      ></el-input>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
    <!-- 转移月台 -->
    <el-dialog :visible.sync="showplatNum" width="60%" :show-close="false">
      <el-input
        placeholder="请输入月台编号"
        v-model="platNum"
        clearable
      ></el-input>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="transfersubmitForm">确 定</el-button>
        <el-button @click="transferCancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  InfoById,
  editSendCount,
  getpushStation,
} from "@/api/system/reservation";
import { Dialog } from "vant";
import {
  clearYtPlatform,
  hjDriverInfo,
  setTransferPlatform,
} from "@/api/system/platform";
export default {
  data() {
    return {
      // 转移月台
      showplatNum: false,
      platNum: "",
      showStation: false,
      platStatus: "",
      enablestatus: "",
      driverName: "",
      carNumber: "",
      phone: "",
      sendCount: "",
      infoId: "",
      softNum: "",
      platId: null,
      bgColor: "",
      //审单窗口
      windowName: "",
      //审单人
      checkPerson: "",
      // 月台号
      platformCode: "",
      //绑定月台参数
      reserveId: "",
      //获取到的预约ID
      reservationId: null,
    };
  },
  created() {
    // 获取URL中的参数值
    function getParameterByName(name, url) {
      if (!url) url = window.location.href;
      name = name.replace(/[[\]]/g, "\\$&");
      var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
      if (!results) return null;
      if (!results[2]) return "";
      return decodeURIComponent(results[2].replace(/\+/g, " "));
    }
    let url = window.location.href;
    this.platId = getParameterByName("id", url);
    console.log(111, this.platId);
    this.getInfoById();
  },

  methods: {
    getInfoById() {
      InfoById({ id: this.platId }).then((res) => {
        this.platStatus = res.data.workStatus == "0" ? "空闲" : "占用";
        this.enablestatus = res.data.enableStatus;
        this.driverName = res.data.driverName;
        this.carNumber = res.data.carNumber;
        this.phone = res.data.phone;
        this.softNum = res.data.softNum;
        this.sendCount = res.data.sendCount;
        this.infoId = res.data.id;
        this.platformCode = res.data.platformCode;
        //预约ID
        this.reservationId = res.data.id;
        this.windowName = res.data.windowName;
        this.checkPerson = res.data.checkPerson;
        if (this.enablestatus == "0") {
          this.bgColor = "#39fa46";
        } else {
          this.bgColor = "#ff6666";
        }
      });
    },
    //转移月台
    handleTransferPlat() {
      this.showplatNum = true;
    },
    transfersubmitForm() {
      if (this.platNum) {
        setTransferPlatform({
          id: this.reservationId,
          platformCode: this.platNum,
        }).then((res) => {
          this.showplatNum = false;
        });
      } else {
        this.$modal.msgError("请输入月台编号");
      }
    },
    transferCancel() {
      this.showplatNum = false;
    },
    //绑定月台
    handlepushStation() {
      this.showStation = true;
    },
    submitForm() {
      if (this.reserveId) {
        getpushStation({
          reservationId: this.reserveId,
          platformId: this.platId,
        }).then((res) => {
          this.showStation = false;
        });
      } else {
        this.$modal.msgError("请输入一维码信息");
      }
    },
    cancel() {
      this.showStation = false;
    },
    handlerefresh() {
      window.location.reload();
    },
    // 呼叫
    handleCallout() {
      hjDriverInfo({ id: this.infoId }).then((res) => {
        console.log(res);
      });
    },
    // 修改件数
    handlesentCount() {
      editSendCount({ id: this.infoId, sendCount: this.sendCount }).then(
        (res) => {
          this.getInfoById();
        }
      );
    },
    release() {
      // clearYtPlatform({ id: this.platId, workStatus: "0" }).then((res) => {
      //   // this.platStatus = res.msg;
      //   location.reload();
      // });
      Dialog.confirm({
        title: "释放月台确认",
        message: `即将给您安排下一辆车前，请确认${this.carNumber}是否收货完成？`,
      })
        .then(() => {
          clearYtPlatform({
            reservationId: this.reservationId,
            id: this.platId,
            workStatus: "0",
            platformCode: this.platformCode,
          }).then((res) => {
            location.reload();
          });
        })
        .catch(() => {
          Dialog.close();
        });
    },
    handlestatus() {
      console.log(123, this.enablestatus);
      clearYtPlatform({
        id: this.platId,
        enableStatus: this.enablestatus,
      }).then((res) => {
        // location.reload();
      });
      if (this.enablestatus == "0") {
        this.bgColor = "#39fa46";
      } else {
        this.bgColor = "#ff6666";
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.releasePlat {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .refresh {
    width: 80px;
    height: 40px;
    background: #1890ff;
    border-radius: 20px;
    text-align: center;
    line-height: 40px;
    margin-top: 30px;
    color: #fff;
  }
  .callout {
    width: 80px;
    height: 35px;
  }
  .infodriver {
    width: 80%;
    height: 180px;
    display: flex;
    flex-direction: column;
    color: #fff;
    font-weight: 700;
    font-size: 18px;
    margin-top: -8px;
  }
  .addBtn {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .infodriverBox {
    height: 30px;
    display: flex;
    justify-content: flex-start;
    .infodriverTitle {
      width: 26%;
    }
    .infodriverTitle1 {
      width: 60%;
    }
  }
  .windowMargin {
    margin-top: 10px;
  }
  .releaseBtn {
    background-image: url(../assets/images/releaseBtn.png);
    background-size: 100% 100%;
    width: 260px;
    height: 260px;
    display: flex;
    color: rgb(250, 118, 118);
    font-size: 18px;
    font-weight: 700;
    justify-content: center;
    align-items: center;
    margin-top: 8px;
    .status {
      margin-top: -14px;
    }
  }
  .btn {
    // width: 200px;
    width: 85%;
    margin-top: 30px;
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
  ::v-deep .el-switch__core {
    width: 80px !important;
    height: 30px !important;
    border-radius: 15px;
  }
  ::v-deep .el-switch {
    margin-top: 20px;
  }
  ::v-deep .el-switch__core:after {
    top: 6px;
  }
  ::v-deep .el-input__inner {
    background: #ffffffc2;
  }
  ::v-deep .el-icon-microphone:before {
    content: "";
    font-size: 12px;
  }
  ::v-deep .el-dialog__header {
    display: none;
  }
  ::v-deep .el-dialog__footer {
    text-align: center !important;
  }
}
</style>