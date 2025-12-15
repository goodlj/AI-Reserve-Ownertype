<template>
  <div class="transitionContainer">
    <!-- <digitalBiTwo /> -->
    <transition :name="transitionName">
      <component :is="currentPageComponent" :key="currentPage" class="page" />
    </transition>
  </div>
</template>

<script>
import screenVideo from "@/components/reserveScreen/screenVideo.vue";
import largeScreenone from "@/components/reserveScreen/largeScreenone.vue";
export default {
  components: {
    largeScreenone,
    screenVideo,
  },
  data() {
    return {
      currentPage: 0,
      transitionName: "slide-left",
      intervalId: null,
      pageComponents: [
        largeScreenone,
        screenVideo,
      ], // 可以扩展为更多页面组件
    };
  },
  computed: {
    currentPageComponent() {
      return this.pageComponents[this.currentPage];
    },
  },
  created() {
    this.startPageSwitching();
  },
  beforeDestroy() {
    this.stopPageSwitching();
  },
  methods: {
    startPageSwitching() {
      this.intervalId = setInterval(this.switchPage, 120000); // 每2分钟切换一次
    },
    stopPageSwitching() {
      clearInterval(this.intervalId);
    },
    switchPage() {
      this.currentPage = (this.currentPage + 1) % this.pageComponents.length;
    },
  },
};
</script>

<style lang="scss" scoped>
.transitionContainer {
  position: relative;
}
.page {
  width: 100%;
  position: absolute;
}
/* 动画效果 */
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.5s ease-out;
}
.slide-left-enter-from {
  transform: translateX(0);
}
.slide-left-enter {
  transform: translateX(100%);
}
</style>