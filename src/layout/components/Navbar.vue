<template>
  <div class="navbar">
    <hamburger
      id="hamburger-container"
      :is-active="sidebar.opened"
      class="hamburger-container"
      @toggleClick="toggleSideBar"
    />

    <breadcrumb
      id="breadcrumb-container"
      class="breadcrumb-container"
      v-if="!topNav"
    />
    <top-nav id="topmenu-container" class="topmenu-container" v-if="topNav" />

    <div class="right-menu">
      <template v-if="device !== 'mobile'">
        <div class="right-menu-item hover-effect namesty">
          <span>{{ this.usePerson }}</span
          ><span>{{ this.windowName }}</span>
        </div>
        <div class="right-menu-item hover-effect" @click="drawer = true">
          <i class="el-icon-microphone"></i>
        </div>
        <search id="header-search" class="right-menu-item" />
        <!-- <el-tooltip content="源码地址" effect="dark" placement="bottom">
          <ruo-yi-git id="ruoyi-git" class="right-menu-item hover-effect" />
        </el-tooltip> -->
        <!-- <el-tooltip content="文档地址" effect="dark" placement="bottom">
          <ruo-yi-doc id="ruoyi-doc" class="right-menu-item hover-effect" />
        </el-tooltip> -->
        <!-- <el-switch
          v-if="visible == 1"
          v-model="onOff"
          active-value="0"
          inactive-value="1"
          active-color="#13ce66"
          inactive-color="#ff4949"
          @change="handleStatusChange"
          effect="dark"
          class="right-menu-item switchbox"
        ></el-switch> -->
        <InformData id="InformData" class="right-menu-item hover-effect">
        </InformData>
        <screenfull class="right-menu-item hover-effect" />
        <el-tooltip content="布局大小" effect="dark" placement="bottom">
          <size-select id="size-select" class="right-menu-item hover-effect" />
        </el-tooltip>
      </template>

      <el-dropdown
        class="avatar-container right-menu-item hover-effect"
        trigger="click"
      >
        <div class="avatar-wrapper">
          <img :src="avatar" class="user-avatar" />
          <i class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown">
          <router-link to="/user/profile">
            <el-dropdown-item>个人中心</el-dropdown-item>
          </router-link>
          <el-dropdown-item @click.native="setting = true">
            <span>布局设置</span>
          </el-dropdown-item>
          <el-dropdown-item divided @click.native="logout">
            <span>退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <el-drawer
        title="自定义呼叫"
        :visible.sync="drawer"
        :wrapper-closable="false"
      >
        <div class="drawer-content">
          <div class="calltextlist">
            <div
              class="calltextItem"
              v-for="(item, index) in calllist"
              :key="index"
            >
              <div class="callbtn" @click="call(item.callText)">
                {{ item.callText }}
              </div>
              <div class="delBtn" @click="handledel(item.id)">
                  <i class="el-icon-minus"></i>
                </div>
            </div>
          </div>
          <el-input
            type="textarea"
            :rows="9"
            v-model="voiceInput"
            placeholder="请输入内容"
          ></el-input>
          <div class="saveBtn">
            <el-button
              type="primary"
              icon="el-icon-tickets"
              size="mini"
              plain
              @click="saveDocument"
              >保存</el-button
            >
          </div>
          <div class="callBtn">
            <el-button
              type="warning"
              icon="el-icon-microphone"
              @click="calldriver"
              >呼叫</el-button
            >
          </div>
        </div>
      </el-drawer>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import {
  WindowStatuslist,
  speakingTextData,
  listCallAll,
} from "@/api/system/reservation";
import { addCall, listCall, delCall } from "@/api/system/call";
import { updateWindow } from "@/api/system/window";
import Breadcrumb from "@/components/Breadcrumb";
import TopNav from "@/components/TopNav";
import Hamburger from "@/components/Hamburger";
import Screenfull from "@/components/Screenfull";
import SizeSelect from "@/components/SizeSelect";
import Search from "@/components/HeaderSearch";
// import RuoYiGit from "@/components/RuoYi/Git";
// import RuoYiDoc from "@/components/RuoYi/Doc";
import InformData from "@/components/InformData";
export default {
  components: {
    Breadcrumb,
    TopNav,
    Hamburger,
    Screenfull,
    SizeSelect,
    Search,
    // RuoYiGit,
    // RuoYiDoc,
    InformData,
  },
  data() {
    return {
      voiceInput: "",
      drawer: false,
      // direction: 'rtl',
      onOff: "",
      switchId: null,
      visible: null,
      // 窗口人员
      usePerson: "",
      windowName: "",
      calllist: [],
    };
  },
  computed: {
    ...mapGetters(["sidebar", "avatar", "device"]),
    setting: {
      get() {
        return this.$store.state.settings.showSettings;
      },
      set(val) {
        this.$store.dispatch("settings/changeSetting", {
          key: "showSettings",
          value: val,
        });
      },
    },
    topNav: {
      get() {
        return this.$store.state.settings.topNav;
      },
    },
  },
  mounted() {
    this.windowbox();
    this.getcallList();
  },
  methods: {
    // 点击历史记录呼叫
    call(hisItem) {
      this.voiceInput = hisItem;
    },
    getcallList() {
      listCallAll().then((res) => {
        // this.calllist = res.data.map((item) => item.callText);
        this.calllist = res.data;
      });
    },
    // 保存输入
    saveDocument() {
      addCall({ callText: this.voiceInput }).then((res) => {
        listCallAll().then((res) => {
          // this.calllist = res.data.map((item) => item.callText);
          this.calllist = res.data;
        });
      });
    },
    // 删除呼叫记录
    handledel(id) {
      delCall(id).then((res) => {
        listCallAll().then((res) => {
          // this.calllist = res.data.map((item) => item.callText);
          this.calllist = res.data;
        });
      });
    },
    calldriver() {
      speakingTextData({ readText: this.voiceInput }).then((res) => {
        console.log(res);
      });
    },
    windowbox() {
      WindowStatuslist().then((res) => {
        if (res.data) {
          this.visible = 1;
          this.onOff = res.data.onOff;
          this.switchId = res.data.id;
          this.usePerson = res.data.usePerson;
          this.windowName = res.data.windowName;
          console.log(111, this.onOff);
        } else {
          this.visible = 0;
        }
      });
    },
    handleStatusChange() {
      console.log(123, this.onOff);
      updateWindow({ id: this.switchId, onOff: this.onOff }).then((res) => {
        this.$modal.msgSuccess("修改成功");
        this.windowbox();
      });
      // 在这个函数中改变当前按钮的值
      // if (this.onOff === "0") {
      //   this.onOff = "1"; // 如果当前状态为打开（active），则将状态切换为关闭
      // } else {
      //   this.onOff = "0"; // 如果当前状态为关闭（inactive），则将状态切换为打开（acti
      // }
    },
    unredNoticeList() {
      getunredNotice().then((res) => {
        console.log(res);
      });
    },
    toggleSideBar() {
      this.$store.dispatch("app/toggleSideBar");
    },
    async logout() {
      this.$confirm("确定注销并退出系统吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$store.dispatch("LogOut").then(() => {
            location.href = "/index";
          });
        })
        .catch(() => {});
    },
  },
};
</script>

<style lang="scss" scoped>
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .topmenu-container {
    position: absolute;
    left: 50px;
  }

  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }
    .namesty {
      font-size: 25px;
      font-weight: 700;
      color: #24abfa;
      padding-right: 400px;
      span {
        margin-right: 80px;
      }
    }
    .switchbox {
      height: 50px;
      line-height: 50px;
      z-index: 999;
    }
    .el-icon-microphone:before {
      font-weight: 700;
      font-size: 20px;
    }
    .drawer-content {
      // display: flex;
      // justify-content: space-evenly;
      // align-items: center;
      margin-top: 5%;
      margin-left: 10%;
      margin-right: 10%;
      ::v-deep .el-input {
        width: 60%;
      }
      .calltextlist {
        height: 300px;
        border: 1px solid #b3b4b6;
        border-radius: 10px;
        margin-bottom: 20px;
        padding: 10px;
        // display: flex;
        // justify-content: flex-start;
        overflow-y: auto;
        .calltextItem {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          flex-wrap: wrap;
          // padding:  10px;
          .callbtn {
            width: 90%;
            min-height: 40px;
            line-height: 40px;
            text-align: center;
            background: #6092f0;
            color: #fff;
            border-radius: 10px;
            cursor: pointer;
            margin-bottom: 10px;
          }
          .delBtn {
            width: 10%;
            text-align: center;
              // position: absolute;
              // right: -10%;
              // top: 0;
              // z-index: 999;
              font-size: 22px;
              font-weight: 700;
              color: #fa2d2d;
              cursor: pointer;
            }
        }
      }
      .saveBtn {
        margin-top: 10px;
        width: 100%;
        text-align: center;
      }
      .callBtn {
        margin-top: 60px;
        width: 100%;
        text-align: center;
        ::v-deep .el-button {
          width: 220px;
        }
      }
    }
    .avatar-container {
      margin-right: 30px;

      .avatar-wrapper {
        margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }
}
</style>
