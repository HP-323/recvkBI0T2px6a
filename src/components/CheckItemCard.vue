<template>
  <div class="checklist-card">
    <div class="checklist-header">
      <div class="checklist-title">
        <span class="title-text">{{ title }}</span>
        <n-tag v-if="isCore" type="warning" size="small">核心</n-tag>
      </div>
      <StatusTag :status="status" />
    </div>
    <div class="checklist-content">
      <div class="content-row">
        <span class="row-label">类型:</span>
        <span class="row-value">{{ type }}</span>
      </div>
      <div class="content-row">
        <span class="row-label">描述:</span>
        <span class="row-value">{{ description }}</span>
      </div>
      <div v-if="checkedBy" class="content-row">
        <span class="row-label">核对人:</span>
        <span class="row-value">{{ checkedBy }}</span>
      </div>
      <div v-if="checkedTime" class="content-row">
        <span class="row-label">核对时间:</span>
        <span class="row-value">{{ checkedTime }}</span>
      </div>
      <div v-if="remark" class="content-row remark">
        <span class="row-label">备注:</span>
        <span class="row-value">{{ remark }}</span>
      </div>
    </div>
    <div class="checklist-actions">
      <n-space>
        <n-button size="small" @click="handleCheck('已通过')">通过</n-button>
        <n-button size="small" @click="handleCheck('待确认')">待确认</n-button>
        <n-button size="small" type="error" @click="handleCheck('有问题')">有问题</n-button>
        <n-button size="small" text type="primary" @click="handleEdit">编辑</n-button>
      </n-space>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NTag, NSpace, NButton } from 'naive-ui';
import StatusTag from './StatusTag.vue';
import type { CheckItem, CheckItemStatus } from '@/types';

interface Props {
  id: string;
  type: string;
  title: string;
  description: string;
  status: CheckItemStatus;
  isCore: boolean;
  checkedBy?: string;
  checkedTime?: string;
  remark?: string;
}

interface Emits {
  (e: 'update-status', status: CheckItemStatus): void;
  (e: 'edit'): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

function handleCheck(status: CheckItemStatus) {
  emit('update-status', status);
}

function handleEdit() {
  emit('edit');
}
</script>

<style scoped>
.checklist-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.checklist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.checklist-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-text {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.checklist-content {
  margin-bottom: 12px;
}

.content-row {
  display: flex;
  margin-bottom: 6px;
  font-size: 13px;
}

.row-label {
  color: #999;
  width: 80px;
  flex-shrink: 0;
}

.row-value {
  color: #666;
  flex: 1;
}

.content-row.remark {
  background: #fdf6ec;
  padding: 8px;
  border-radius: 4px;
  margin-top: 8px;
}

.content-row.remark .row-value {
  color: #E6A23C;
}

.checklist-actions {
  border-top: 1px solid #f0f0f0;
  padding-top: 12px;
}
</style>
