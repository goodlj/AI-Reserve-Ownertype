<template>
  <div class="largeScreen">
    <div class="header">
      <div class="weatherContent">
        <div>{{ weatcherData.city }}</div>
        <div>{{ weatcherData.weather }}</div>
        <div class="temperatureData">
          {{ weatcherData.temperature }}<span>°</span>
        </div>
      </div>
      <div class="title">车辆预约管理系统</div>
      <div class="reportTime">{{ currentTime }}</div>
    </div>
    <div class="line"></div>
    <div class="content">
      <div class="content-top">
        <div class="content-top-left">
          <dv-border-box-8>
            <div class="content-top-left-title arcTitle">未签到车辆</div>
            <div class="scroll_table">
              <div style="display: inline-block; width: 100%">
                <el-table
                  :data="notSignintableList"
                  class="table"
                  :cell-style="{ color: '#fff' }"
                  :header-cell-style="{
                    color: '#fff',
                    textAlign: 'center',
                    fontSize: '20px',
                  }"
                >
                  <el-table-column label="排序" width="60">
                    <template slot-scope="scope">
                      <span>{{ scope.$index + 1 }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-for="(item, index) in columns"
                    :key="index + 'i'"
                    :label="item.label"
                    :prop="item.prop"
                    :width="item.minWidth"
                  />
                </el-table>
                <vue-seamless-scroll
                  :data="notSignintableList"
                  class="scrollseamless-warp"
                  style="width: 100%"
                  :class-option="classOption"
                >
                  <el-table :data="notSignintableList" class="table_scroll">
                    <el-table-column label="排序" width="60">
                      <template slot-scope="scope">
                        <span>{{ scope.$index + 1 }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      v-for="(item, index) in columns"
                      :key="index + 'i'"
                      :label="item.label"
                      :prop="item.prop"
                      :width="item.minWidth"
                    />
                  </el-table>
                </vue-seamless-scroll>
              </div>
            </div>
          </dv-border-box-8>
        </div>
      </div>
      <div class="content-center">
        <div class="content-bottom-center">
          <dv-border-box-10>
            <div class="content-bottom-left-title arcTitle">月台分配情况</div>
            <div class="platforminfo">
              <liquidItem1 />
              <liquidItem2 />
              <liquidItem3 />
            </div>
          </dv-border-box-10>
        </div>
        <div class="content-bottom-left">
          <dv-border-box-10>
            <div class="content-bottom-left-title arcTitle">已分配车辆</div>
            <div class="scroll_table">
              <div style="display: inline-block; width: 100%">
                <el-table
                  :data="allocatedtableList"
                  class="table"
                  :cell-style="{ color: '#fff' }"
                  :header-cell-style="{
                    color: '#fff',
                    textAlign: 'center',
                    fontSize: '20px',
                  }"
                >
                  <el-table-column label="排序" width="60">
                    <template slot-scope="scope">
                      <span>{{ scope.$index + 1 }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-for="(item, index) in allocatedcolumns"
                    :key="index + 'i'"
                    :label="item.label"
                    :prop="item.prop"
                    :width="item.minWidth"
                  />
                </el-table>
                <vue-seamless-scroll
                  :data="allocatedtableList"
                  class="seamless-warp"
                  style="width: 100%"
                  :class-option="classOption"
                >
                  <el-table :data="allocatedtableList" class="table_scroll">
                    <el-table-column label="排序" width="60">
                      <template slot-scope="scope">
                        <span>{{ scope.$index + 1 }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      v-for="(item, index) in allocatedcolumns"
                      :key="index + 'i'"
                      :label="item.label"
                      :prop="item.prop"
                      :width="item.minWidth"
                    />
                  </el-table>
                </vue-seamless-scroll>
              </div>
            </div>
          </dv-border-box-10>
        </div>

        <div class="content-bottom-right">
          <dv-border-box-10>
            <div class="content-bottom-left-title arcTitle">预分配车辆</div>
            <div class="scroll_table">
              <div style="display: inline-block; width: 100%">
                <el-table
                  :data="predistableList"
                  class="table"
                  :cell-style="{ color: '#fff' }"
                  :header-cell-style="{
                    color: '#fff',
                    textAlign: 'center',
                    fontSize: '20px',
                  }"
                >
                  <el-table-column label="排序" width="60">
                    <template slot-scope="scope">
                      <span>{{ scope.$index + 1 }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-for="(item, index) in columns"
                    :key="index + 'i'"
                    :label="item.label"
                    :prop="item.prop"
                    :width="item.minWidth"
                  />
                </el-table>
                <vue-seamless-scroll
                  :data="predistableList"
                  class="seamless-warp"
                  style="width: 100%"
                  :class-option="classOption"
                >
                  <el-table :data="predistableList" class="table_scroll">
                    <el-table-column label="排序" width="60">
                      <template slot-scope="scope">
                        <span>{{ scope.$index + 1 }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      v-for="(item, index) in columns"
                      :key="index + 'i'"
                      :label="item.label"
                      :prop="item.prop"
                      :width="item.minWidth"
                    />
                  </el-table>
                </vue-seamless-scroll>
              </div>
            </div>
          </dv-border-box-10>
        </div>
      </div>
      <div class="content-bottom">
        <div class="content-top-right">
          <dv-border-box-8 :reverse="true">
            <div class="content-top-left-title arcTitle">待审单车辆</div>
            <div class="scroll_table">
              <div style="display: inline-block; width: 100%">
                <el-table
                  :data="pendingtableList"
                  class="table"
                  :cell-style="{ color: '#fff' }"
                  :header-cell-style="{
                    color: '#fff',
                    textAlign: 'center',
                    fontSize: '20px',
                  }"
                >
                  <el-table-column label="排序" width="60">
                    <template slot-scope="scope">
                      <span>{{ scope.$index + 1 }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-for="(item, index) in columns"
                    :key="index + 'i'"
                    :label="item.label"
                    :prop="item.prop"
                    :width="item.minWidth"
                  />
                </el-table>
                <vue-seamless-scroll
                  :data="pendingtableList"
                  class="scrollseamless-warp"
                  style="width: 100%"
                  :class-option="classOption"
                >
                  <el-table :data="pendingtableList" class="table_scroll">
                    <el-table-column label="排序" width="60">
                      <template slot-scope="scope">
                        <span>{{ scope.$index + 1 }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column
                      v-for="(item, index) in columns"
                      :key="index + 'i'"
                      :label="item.label"
                      :prop="item.prop"
                      :width="item.minWidth"
                    />
                  </el-table>
                </vue-seamless-scroll>
              </div>
            </div>
          </dv-border-box-8>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getSelectReservationList } from "@/api/login";
import { weatherInfo } from "@/api/system/weather";
import liquidItem1 from "@/components/largeEcharts/liquidItem1";
import liquidItem2 from "@/components/largeEcharts/liquidItem2";
import liquidItem3 from "@/components/largeEcharts/liquidItem3";
export default {
  components: {
    liquidItem1,
    liquidItem2,
    liquidItem3,
  },
  data() {
    return {
      allocatedcolumns: [
        { prop: "carNumber", label: "车牌号", minWidth: "140", sort: true },
        { prop: "driverName", label: "司机", minWidth: "110", sort: true },
        { prop: "phone", label: "手机号", minWidth: "150", sort: true },
        {
          prop: "reservationNum",
          label: "月台编号",
          minWidth: "120",
          sort: true,
        },
      ],
      columns: [
        { prop: "carNumber", label: "车牌号", minWidth: "130", sort: true },
        { prop: "driverName", label: "司机", minWidth: "100", sort: true },
        { prop: "phone", label: "手机号", minWidth: "150", sort: true },
        { prop: "sendOrder", label: "单数", minWidth: "65", sort: true },
        { prop: "sendCount", label: "件数", minWidth: "75", sort: true },
      ],
      notSignintableList: [],
      pendingtableList: [],
      // 预分配
      predistableList: [],
      // 已分配
      allocatedtableList: [],
      timer: null,
      weatcherData: {
        adcode: "",
        city: "",
        humidity: "",
        info: "",
        province: "",
        reportTime: "",
        temperature: 0,
        weather: "",
        windDirection: "",
        windPower: "",
      },
      currentTime: this.getCurrentTime(),
    };
  },
  computed: {
    classOption() {
      return {
        step: 3, // 数值越大速度滚动越快
        limitMoveNum: this.notSignintableList.length, // 开始无缝滚动的数据量 this.tableList
        limitMoveNum: this.pendingtableList.length, // 开始无缝滚动的数据量 this.tableList
        limitMoveNum: this.predistableList.length, // 开始无缝滚动的数据量 this.tableList
        limitMoveNum: this.allocatedtableList.length, // 开始无缝滚动的数据量 this.tableList
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000, // 单步运动停止的时间(默认值1000ms)
      };
    },
  },
  created() {
    setInterval(() => {
      this.currentTime = this.getCurrentTime();
    }, 1000);
  },
  mounted() {
    this.getresetList();
    this.startRefresh();
    this.getCity();
  },
  beforeDestroy() {
    this.stopRefresh();
  },
  methods: {
    getCurrentTime() {
      const currentDate = new Date();
      const year = currentDate.getFullYear(); // 获取当前年份
      const month = currentDate.getMonth() + 1; // 获取当前月份（注意月份是从0开始计数的，需要加1）
      const day = currentDate.getDate(); // 获取当前日期
      // const datePart = currentDate.toLocaleDateString();
      const timePart = currentDate.toLocaleTimeString();
      // const dateTimeString = `${datePart} ${timePart}`;
      const dateTimeString = `${year}/${month}/${day} ${timePart}`;
      return dateTimeString;
    },
    // 获取天气信息
    // getWeatherInfo() {
    //   weatherInfo().then((res) => {
    //     console.log(res, "天气信息");
    //     this.weatcherData = res.data;
    //   });
    // },
    // 天气信息
    getCity() {
      let that = this;
      let city = null;
      AMap.plugin("AMap.CitySearch", function () {
        var citySearch = new AMap.CitySearch();
        citySearch.getLocalCity(function (status, result) {
          if (status === "complete" && result.info === "OK") {
            console.log(result, "城市信息");
            that.getWeather(result.city);
          }
        });
      });
    },
    // 获取天气
    getWeather(city) {
      let that = this;
      //加载天气查询插件
      AMap.plugin("AMap.Weather", function () {
        //创建天气查询实例
        let weather = new AMap.Weather();
        //执行实时天气信息查询
        weather.getLive(city, function (err, data) {
          console.log(err, data);
          if (data.info == "OK") {
            that.weatcherData = data;
            console.log(that.weatcherData, "天气");
          }
        });
      });
    },
    getresetList() {
      getSelectReservationList({ reservationStatus: "0" }).then((response) => {
        this.notSignintableList = response.data;
      });
      getSelectReservationList({ reservationStatus: "1" }).then((response) => {
        this.pendingtableList = response.data;
      });
      getSelectReservationList({ reservationStatus: "3" }).then((response) => {
        this.predistableList = response.data;
      });
      getSelectReservationList({ reservationStatus: "4" }).then((response) => {
        this.allocatedtableList = response.data;
      });
    },
    startRefresh() {
      this.timer = setInterval(() => {
        this.getresetList();
      }, 120000);
    },
    stopRefresh() {
      clearInterval(this.timer);
    },
  },
};
</script>

<style lang="scss" scoped>
.scroll_table {
  margin: 0 15px;
  display: flex;
  ::v-deep .table .el-table__body-wrapper {
    display: none;
  }
  // 重点注意这段样式
  .seamless-warp {
    height: 300px;
    overflow: hidden;
    ::v-deep .table_scroll .el-table__header-wrapper {
      display: none;
    }
  }
  //   待审但车辆滚动样式
  .scrollseamless-warp {
    height: 850px;
    overflow: hidden;
    ::v-deep .table_scroll .el-table__header-wrapper {
      display: none;
    }
  }
  //   预分配
  // .preseamless-warp{
  //     height: 100px;
  //     overflow: hidden;
  //     ::v-deep .table_scroll .el-table__header-wrapper {
  //       display: none;
  //     }
  // }
  /*最外层透明*/
  ::v-deep .el-table,
  ::v-deep .el-table__expanded-cell {
    background-color: transparent !important;
  }
  /* 表格内背景颜色 */
  ::v-deep .el-table th,
  ::v-deep .el-table tr,
  ::v-deep .el-table td {
    background-color: transparent !important;
  }
  ::v-deep .el-table td.el-table__cell {
    // color: #08eee2;
    color: #00fff2;
    text-align: center;
    font-weight: 700;
    font-size: 20px;
  }
}
.largeScreen {
  width: 100%;
  height: 1100px;
  //   background: #161538;
  background: #241fa3;

  overflow: hidden;
  .header {
    height: 100px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: -16px;
    color: #ffffff;
    padding: 0 10px 0 40px;
    background: url("../assets/images/largeScreen/header.png") center center
      no-repeat;
    background-size: 100%;
    .weatherContent {
      color: #fff;
      font-size: 28px;
      width: 260px;
      display: flex;
      justify-content: space-evenly;
      align-items: center;
    }
    .title {
      z-index: 1;
      font-size: 32px;
    }
    .reportTime {
      text-align: center;
      width: 300px;
      font-size: 28px;
      color: #fff;
    }
  }
  .line {
    height: 30px;
    width: 100%;
    background: url("../assets/images/largeScreen/line.png") center center
      no-repeat;
  }
  .content {
    width: 100%;
    height: 1000px;
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    .arcTitle {
      display: flex;
      justify-content: center;
      align-items: center;
      color: #00a8ff;
      // color: #1eb8ff;
      //   text-shadow: #004aac 5px 4px 8px;
      font-size: 24px;
      height: 40px;
      font-weight: 700;
      line-height: 40px;
    }
    .content-top {
      width: 33%;
      height: 100%;
      .content-top-left {
        height: 100%;
        // border: 1px solid transparent; /* 设置透明边框 */
        // border-image: linear-gradient(
        //   to right,
        //   #20c5ff,
        //   #bbebff
        // ); /* 使用线性渐变作为边框图像 */
        // border-image-slice: 1; /* 设置边框图像的平铺区域大小 */
        .content-top-left-title {
          width: 100%;
          height: 40px;
          background: url("../assets/images/largeScreen/signIn.png") center
            center no-repeat;
          background-size: 100%;
        }
      }
    }
    .content-center {
      width: 33%;
      height: 100%;
      .content-bottom-left {
        margin-top: 2%;
        height: 40%;
      }
      .content-bottom-center {
        height: 25%;
        .platforminfo {
          padding: 0 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
      }
      .content-bottom-right {
        margin-top: 2%;
        height: 31%;
      }
    }
    .content-bottom {
      width: 33%;
      height: 100%;
      .content-top-right {
        height: 100%;
        .content-top-left-title {
          width: 100%;
          height: 40px;
          background: url("../assets/images/largeScreen/signIn.png") center
            center no-repeat;
          background-size: 100%;
        }
      }
    }
  }
}
</style>