<!-- 通用面板小标题：六边形图标 + 标题背景条 -->

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="panel-title">
    <img class="panel-title-icon" src="./assets/title-icon.png" alt="" />
    <span class="panel-title-text">{{ title }}</span>
  </div>
</template>

<style lang="scss" scoped>
.panel-title {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 62px;
  padding-left: 74px;
  background: url('./assets/title-bg.png') left top / 100% 100% no-repeat;

  &-icon {
    position: absolute;
    top: 14px;
    left: 16px;
    width: 30px;
    height: 30px;
  }

  &-text {
    font-family: 'HONOR Sans CN', sans-serif;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: 1px;
    color: #fffefd;
    text-shadow: 0 7px 9px rgb(0 48 77 / 40%);
  }
}
</style>
