<template>
  <div>
    <div style="width: 180px; height: 300px" id="mychart"></div>
  </div>
</template>

<script>
import * as echarts from "echarts";
import "echarts-liquidfill";
import { platformInfo } from "@/api/system/platform";
export default {
  data() {
    return {
      kxData: "",
      kxtimer:null,
    };
  },
  created() {
  },
  mounted() {
    this.initEcharts();
    this.refresh();
  },
  beforeDestroy() {
    this.stopRefresh();
  },
  methods: {
    refresh(){
       this.kxtimer = setInterval(()=>{
        this.initEcharts();
       },120000)
    },
    stopRefresh() {
      clearInterval(this.kxtimer);
    },
    initEcharts() {
      // 多列柱状图
      platformInfo().then((res) => {
        this.kxData =  Math.floor((res.data.kx / res.data.zs) * 100) / 100;
        var value = this.kxData;
        const mulColumnZZTData = {
          title: {
            text: "空闲月台",
            textStyle: {
              color: "#fff",
              fontSize:20,
              fontWeight:'700',
              align: "center",
              baseline: "middle",
              position: "inside",
              verticalAlign: "middle",
            },
            left: "center",
            top: "5%",
          },
          series: [
            {
              type: "liquidFill",
              radius: "78.1%",
              center: ["50%", "40%"],

              color: [
                {
                  type: "linear",
                  x: 0,
                  y: 0,
                  x2: 0,
                  y2: 1,
                  colorStops: [
                    {
                      offset: 0,
                      color: "#16FFF1", // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: "#37D3FF", // 100% 处的颜色
                    },
                  ],
                },
              ],
              data: [value, value], // data个数代表波浪数
              backgroundStyle: {
                borderWidth: 1,
                borderColor: "rgba(55, 211, 255, 0.42)",
                color: 'rgba(0, 113, 241)',
              },
        //     backgroundStyle: {
        //     color: {
        //         type: 'radial',
        //         x: 0.5,
        //         y: 0.5,
        //         r: 0.55,
        //         colorStops: [{
        //             offset: 0.6,
        //             color: 'rgb(73,139,215)' // 0% 处的颜色
        //         }, {
        //             offset: 0.9,
        //             color: 'rgb(24,116,222)' // 100% 处的颜色
        //         }, {
        //             offset: 0.95,
        //             color: 'rgb(0, 120, 255)' // 100% 处的颜色
        //         }],
        //         globalCoord: false // 缺省为 false
        //     }
        // },
              label: {
                normal: {
                  formatter: value,
                  textStyle: {
                    fontSize: 40,
                    color: "#fff",
                  },
                },
              },
              //  label: {
              //             formatter:
              //         },
              outline: {
                show: false,
              },
            },
          ],
        };
        const myChart = echarts.init(document.getElementById("mychart"));
        myChart.setOption(mulColumnZZTData);
        //随着屏幕大小调节图表
        window.addEventListener("resize", () => {
          myChart.resize();
        });
      });
    },
  },
};
</script>

<style>
</style>