<template>
  <div class="content">
    <div class="logo">
      <img src="/assets/images/logo.png" alt="Yoga Logo">
    </div>
    <div class="page-wrapper">
      <review-form />
    </div>
  </div>
</template>
<script setup lang="ts">
import ReviewForm from "~/components/review-form.vue";
</script>
<style>
.content{
  width: 50%;
  margin: 0 auto;
}
.logo {
  flex: 0 0 auto;
  top: 0;
  left: 0;
  margin: 25px;
}
.page-wrapper {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  justify-content: flex-start;
  padding: 20px;
  box-sizing: border-box;
}
</style>