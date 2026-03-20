<template>
  <div>
    <div v-if="isValid">
      <check-circle-outlined :style="{ color: 'green' }" />
    </div>
    <div v-else>
      <close-circle-outlined :style="{ color: 'red' }" />
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons-vue';
defineProps({
  isValid: {
    type: Boolean,
    default: false,
  },
});

</script>

<style scoped>
  div {
    display: inline-block;
    margin-left: 8px;
  }
</style>
