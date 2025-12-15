<template>
  <div>
    <!-- <video src="../../assets/images/screenVideo.mp4" autoplay loop></video> -->
    <video ref="videoPlayer" preload="metadata" autoplay loop controls>
      <!-- <source src="@/assets/images/screenVideo.mp4" type="video/mp4" /> -->
    </video>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  // mounted() {
  //   this.$nextTick(() => {
  //     this.$refs.videoPlayer.muted = false;
  //     this.$refs.videoPlayer.play();
  //   });
  // },
};
</script>

<style>
</style>