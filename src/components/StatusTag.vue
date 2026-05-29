<template>
  <div class="status-tag">
    <n-tag :type="tagType" :bordered="false" size="small">
      {{ text }}
    </n-tag>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NTag } from 'naive-ui';
import { getStatusColor } from '@/utils/readiness';

interface Props {
  status: string;
}

const props = defineProps<Props>();

const tagType = computed(() => {
  const color = getStatusColor(props.status);
  if (color === '#67C23A') return 'success';
  if (color === '#E6A23C') return 'warning';
  if (color === '#F56C6C') return 'error';
  if (color === '#409EFF') return 'info';
  return 'default';
});

const text = computed(() => props.status);
</script>

<style scoped>
.status-tag {
  display: inline-block;
}
</style>
