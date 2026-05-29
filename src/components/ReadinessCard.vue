<template>
  <div class="readiness-card">
    <div class="readiness-header">
      <div class="readiness-score" :class="statusClass">
        <span class="score-value">{{ score }}</span>
        <span class="score-label">分</span>
      </div>
      <div class="readiness-status">
        <n-tag :type="tagType" size="medium">
          {{ statusText }}
        </n-tag>
      </div>
    </div>
    <div class="readiness-details">
      <div class="detail-item">
        <span class="detail-label">核对完成率</span>
        <span class="detail-value">{{ checkCompletionRate }}%</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">确认完成率</span>
        <span class="detail-value">{{ confirmCompletionRate }}%</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">阻断项</span>
        <span class="detail-value" :class="{ 'has-blocks': blockCount > 0 }">{{ blockCount }}个</span>
      </div>
    </div>
    <div v-if="reasons.length > 0" class="reasons">
      <div class="reasons-title">待处理问题</div>
      <ul class="reasons-list">
        <li v-for="(reason, index) in reasons" :key="index">{{ reason }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NTag } from 'naive-ui';
import type { PublishReadiness } from '@/types';

interface Props {
  readiness: PublishReadiness;
}

const props = defineProps<Props>();

const score = computed(() => props.readiness.score);
const statusText = computed(() => props.readiness.status);
const checkCompletionRate = computed(() => props.readiness.checkCompletionRate);
const confirmCompletionRate = computed(() => props.readiness.confirmCompletionRate);
const blockCount = computed(() => props.readiness.blockCount);
const reasons = computed(() => props.readiness.reasons);

const statusClass = computed(() => {
  if (props.readiness.canPublish) return 'status-ready';
  if (props.readiness.status === '需确认') return 'status-warning';
  return 'status-blocked';
});

const tagType = computed(() => {
  if (props.readiness.canPublish) return 'success';
  if (props.readiness.status === '需确认') return 'warning';
  return 'error';
});
</script>

<style scoped>
.readiness-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.readiness-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.readiness-score {
  display: flex;
  align-items: baseline;
}

.score-value {
  font-size: 48px;
  font-weight: 700;
}

.score-label {
  font-size: 18px;
  color: #666;
  margin-left: 4px;
}

.status-ready .score-value {
  color: #67C23A;
}

.status-warning .score-value {
  color: #E6A23C;
}

.status-blocked .score-value {
  color: #F56C6C;
}

.readiness-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.detail-item {
  text-align: center;
  padding: 12px;
  background: #f5f7fa;
  border-radius: 6px;
}

.detail-label {
  display: block;
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.detail-value {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.detail-value.has-blocks {
  color: #F56C6C;
}

.reasons {
  border-top: 1px solid #eee;
  padding-top: 16px;
}

.reasons-title {
  font-size: 14px;
  font-weight: 600;
  color: #F56C6C;
  margin-bottom: 8px;
}

.reasons-list {
  margin: 0;
  padding-left: 20px;
}

.reasons-list li {
  font-size: 13px;
  color: #666;
  line-height: 1.8;
}
</style>
