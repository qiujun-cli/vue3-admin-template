<template>
  <div v-loading="loading" class="iframe-box w-full h-full">
    <iframe class="wh-full" v-bind="$attrs" :src="src" @load="onFrameLoad" />
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";

defineOptions({
  name: "IFramePage"
});

defineProps({
  src: {
    type: String,
    required: true
  }
});

const loading = ref(true);

const onFrameLoad = () => {
  loading.value = false;
};
</script>
<style lang="scss" scoped>
.iframe-box {
  transform: translate(0);

  :deep(div[class^="ant-spin"]) {
    @apply wh-full;
  }
}
</style>
