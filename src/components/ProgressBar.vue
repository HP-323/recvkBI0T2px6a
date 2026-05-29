<template>
  <div class="progress-bar">
    <div class="progress-info">
      <span class="progress-label">{{ label }}</span>
      <span class="progress-value">{{ value }}%</span>
    </div>
    <n-progress
      type="line"
      :percentage="value"
      :status="status"
      :indicator-placement="'inside'"
      :height="height"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NProgress } from 'naive-ui';

interface Props {
  value: number;
  label?: string;
  height?: number;
  status?: 'success' | 'warning' | 'error' | 'info' | undefined;
}

const props = withDefaults(defineProps<Props>(), {
  label: '完成度',
  height: 8,
  status: 'info'
});

const computedStatus = computed(() => {
  if (props.value >= 100) return 'success';
  if (props.value >= 70) return 'info';
  if (props.value >= 30) return 'warning';
  return 'error';
});
</script>

<style scoped>
.progress-bar {
  width: 100%;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.progress-label {
  font-size: 14px;
  color: #666;
}

.progress-value {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}
</style>
