<template>
  <div class="report-detail">
    <div class="detail-header">
      <n-button text @click="goBack">
        <template #icon>
          <span>←</span>
        </template>
        返回
      </n-button>
    </div>

    <n-card class="report-info-card">
      <n-descriptions label-placement="left" :column="3">
        <n-descriptions-item label="报表名称">{{ report?.name }}</n-descriptions-item>
        <n-descriptions-item label="报表编码">{{ report?.code }}</n-descriptions-item>
        <n-descriptions-item label="状态">
          <StatusTag :status="report?.status || ''" />
        </n-descriptions-item>
        <n-descriptions-item label="负责人">{{ report?.owner }}</n-descriptions-item>
        <n-descriptions-item label="部门">{{ report?.ownerDept }}</n-descriptions-item>
        <n-descriptions-item label="版本">v{{ report?.version }}</n-descriptions-item>
        <n-descriptions-item label="类别">{{ report?.category }}</n-descriptions-item>
        <n-descriptions-item label="创建时间">{{ report?.createTime }}</n-descriptions-item>
        <n-descriptions-item label="更新时间">{{ report?.updateTime }}</n-descriptions-item>
      </n-descriptions>
      <div class="report-desc">
        <span class="label">描述：</span>
        <span class="value">{{ report?.description }}</span>
      </div>
    </n-card>

    <n-grid :cols="2" :x-gap="20" :y-gap="20" style="margin-top: 20px;">
      <n-gi>
        <ReadinessCard :readiness="readiness" />
      </n-gi>
      <n-gi>
        <n-card title="操作">
          <n-space vertical>
            <n-button
              v-if="report?.status !== '已发布'"
              type="primary"
              block
              :disabled="!readiness.canPublish"
              @click="handlePublish"
            >
              发布报表
            </n-button>
            <n-button
              v-if="report?.status === '待核对'"
              block
              @click="startCheck"
            >
              开始核对
            </n-button>
            <n-button
              v-if="report?.status === '核对中'"
              type="warning"
              block
              @click="completeCheck"
            >
              完成核对
            </n-button>
            <n-button block @click="handleExport">
              导出发布说明
            </n-button>
          </n-space>
        </n-card>
      </n-gi>
    </n-grid>

    <n-card title="口径核对项" style="margin-top: 20px;">
      <template #header-extra>
        <n-button size="small" type="primary" @click="showAddCheckItem = true">添加核对项</n-button>
      </template>
      <div v-if="checkItems.length > 0" class="check-items">
        <CheckItemCard
          v-for="item in checkItems"
          :key="item.id"
          :id="item.id"
          :type="item.type"
          :title="item.title"
          :description="item.description"
          :status="item.status"
          :is-core="item.isCore"
          :checked-by="item.checkedBy"
          :checked-time="item.checkedTime"
          :remark="item.remark"
          @update-status="(status) => updateCheckItemStatus(item.id, status)"
          @edit="editCheckItem(item)"
        />
      </div>
      <n-empty v-else description="暂无核对项" />
    </n-card>

    <n-card title="指标绑定" style="margin-top: 20px;">
      <n-data-table
        :columns="metricColumns"
        :data="metrics"
        :bordered="false"
        :pagination="false"
      />
    </n-card>

    <n-card title="过滤条件" style="margin-top: 20px;">
      <template #header-extra>
        <n-button size="small" type="primary" @click="showAddFilter = true">添加过滤条件</n-button>
      </template>
      <n-data-table
        :columns="filterColumns"
        :data="filters"
        :bordered="false"
        :pagination="false"
      />
    </n-card>

    <n-card title="历史版本" style="margin-top: 20px;">
      <n-timeline>
        <n-timeline-item
          v-for="vn in versionNotes"
          :key="vn.id"
          :type="vn.needAttention ? 'warning' : 'info'"
          :title="`v${vn.version}`"
          :time="vn.releaseTime"
        >
          <div class="version-item">
            <div class="version-summary">{{ vn.changeSummary }}</div>
            <div v-if="vn.needAttention" class="version-attention">
              需关注：{{ vn.attentionReason }}
            </div>
          </div>
        </n-timeline-item>
      </n-timeline>
    </n-card>

    <n-card title="业务确认" style="margin-top: 20px;">
      <template #header-extra>
        <n-button size="small" type="primary" @click="showAddConfirm = true">添加确认</n-button>
      </template>
      <n-data-table
        :columns="confirmColumns"
        :data="confirms"
        :bordered="false"
        :pagination="false"
      />
    </n-card>

    <n-card title="阻断原因" style="margin-top: 20px;">
      <template #header-extra>
        <n-button size="small" type="primary" @click="showAddBlock = true">添加阻断</n-button>
      </template>
      <div v-if="blocks.length > 0" class="blocks">
        <div v-for="block in blocks" :key="block.id" class="block-item">
          <div class="block-header">
            <n-tag :type="getSeverityTagType(block.severity)" size="small">{{ block.severity }}</n-tag>
            <span class="block-title">{{ block.title }}</span>
            <StatusTag :status="block.status" />
          </div>
          <div class="block-content">{{ block.description }}</div>
          <div class="block-actions">
            <n-button size="small" text type="primary" @click="resolveBlock(block.id)">标记已解决</n-button>
          </div>
        </div>
      </div>
      <n-empty v-else description="暂无阻断项" />
    </n-card>

    <CheckItemModal
      v-model:show="showAddCheckItem"
      @submit="addCheckItem"
    />

    <CheckItemModal
      v-model:show="showEditCheckItem"
      :initial-data="editingCheckItem"
      @submit="updateCheckItemData"
    />

    <BlockReasonModal
      v-model:show="showAddBlock"
      @submit="addBlock"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { NButton, NSpace, NCard, NDescriptions, NDescriptionsItem, NDataTable, NTimeline, NTimelineItem, NTag, NEmpty, useMessage } from 'naive-ui';
import { useReportStore } from '@/stores/reportStore';
import StatusTag from '@/components/StatusTag.vue';
import ReadinessCard from '@/components/ReadinessCard.vue';
import CheckItemCard from '@/components/CheckItemCard.vue';
import CheckItemModal from '@/components/CheckItemModal.vue';
import BlockReasonModal from '@/components/BlockReasonModal.vue';
import { exportToMarkdown } from '@/utils/export';
import type { CheckItem, CheckItemStatus, BlockReason } from '@/types';

const route = useRoute();
const router = useRouter();
const store = useReportStore();
const message = useMessage();

const reportId = computed(() => route.params.id as string);
const report = computed(() => store.getReportById(reportId.value));
const metrics = computed(() => store.getMetricsByReportId(reportId.value));
const checkItems = computed(() => store.getCheckItemsByReportId(reportId.value));
const filters = computed(() => store.getFilterConditionsByReportId(reportId.value));
const versionNotes = computed(() => store.getVersionNotesByReportId(reportId.value));
const confirms = computed(() => store.getBusinessConfirmsByReportId(reportId.value));
const blocks = computed(() => store.getBlockReasonsByReportId(reportId.value));
const readiness = computed(() => store.getPublishReadinessByReportId(reportId.value));

const showAddCheckItem = ref(false);
const showEditCheckItem = ref(false);
const showAddFilter = ref(false);
const showAddConfirm = ref(false);
const showAddBlock = ref(false);
const editingCheckItem = ref<Partial<CheckItem>>({});

const metricColumns = [
  { title: '指标名称', key: 'metricName' },
  { title: '计算公式', key: 'metricFormula' },
  { title: '数据源', key: 'dataSource' },
  { title: '更新频率', key: 'updateFrequency' }
];

const filterColumns = [
  { title: '字段名称', key: 'fieldName' },
  { title: '字段类型', key: 'fieldType' },
  { title: '必填', key: 'isRequired', render: (row: any) => row.isRequired ? '是' : '否' },
  { title: '已变更', key: 'hasChange', render: (row: any) => row.hasChange ? '是' : '否' },
  { title: '变更说明', key: 'changeReason' }
];

const confirmColumns = [
  { title: '确认类型', key: 'confirmType' },
  { title: '业务方', key: 'businessParty' },
  { title: '联系人', key: 'contactName' },
  { title: '状态', key: 'confirmStatus', render: (row: any) => h(StatusTag, { status: row.confirmStatus }) },
  { title: '确认时间', key: 'confirmTime' }
];

import { h } from 'vue';

onMounted(() => {
  store.loadFromStorage();
});

function goBack() {
  router.push('/');
}

function startCheck() {
  store.updateReportStatus(reportId.value, '核对中');
}

function completeCheck() {
  store.updateReportStatus(reportId.value, '待核对');
}

function handlePublish() {
  const publisher = report.value?.owner || '系统';
  store.publishReport(reportId.value, publisher);
  message.success('发布成功');
}

function handleExport() {
  const markdown = exportToMarkdown({
    reportName: report.value?.name || '',
    version: report.value?.version || 1,
    owner: report.value?.owner || '',
    checkItems: checkItems.value,
    filterConditions: filters.value,
    versionNotes: versionNotes.value,
    businessConfirms: confirms.value,
    blockReasons: blocks.value,
    readiness: readiness.value
  });

  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${report.value?.name || 'report'}_发布说明.md`;
  a.click();
  URL.revokeObjectURL(url);
  message.success('导出成功');
}

function updateCheckItemStatus(checkItemId: string, status: CheckItemStatus) {
  store.updateCheckItem(checkItemId, { status, checkedBy: report.value?.owner });
}

function editCheckItem(item: CheckItem) {
  editingCheckItem.value = item;
  showEditCheckItem.value = true;
}

function addCheckItem(data: Partial<CheckItem>) {
  store.addCheckItem({
    reportId: reportId.value,
    type: data.type || '口径定义',
    title: data.title || '',
    description: data.description || '',
    status: '未开始',
    isCore: data.isCore || false,
    checkedBy: data.checkedBy
  });
  message.success('添加成功');
}

function updateCheckItemData(data: Partial<CheckItem>) {
  if (editingCheckItem.value.id) {
    store.updateCheckItem(editingCheckItem.value.id, data);
    message.success('更新成功');
  }
}

function addBlock(data: Partial<BlockReason>) {
  store.addBlockReason({
    reportId: reportId.value,
    type: data.type || '其他',
    title: data.title || '',
    description: data.description || '',
    severity: data.severity || '阻断',
    status: '待处理',
    createdTime: new Date().toLocaleString('zh-CN')
  });
  message.success('添加成功');
}

function resolveBlock(blockId: string) {
  store.updateBlockReason(blockId, {
    status: '已解决',
    resolver: report.value?.owner,
    resolution: '已处理'
  });
  message.success('已标记为已解决');
}

function getSeverityTagType(severity: string) {
  if (severity === '阻断') return 'error';
  if (severity === '严重') return 'warning';
  if (severity === '一般') return 'info';
  return 'default';
}
</script>

<style scoped>
.report-detail {
  padding: 24px;
}

.detail-header {
  margin-bottom: 16px;
}

.report-info-card {
  margin-bottom: 0;
}

.report-desc {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.report-desc .label {
  color: #999;
}

.report-desc .value {
  color: #666;
}

.check-items {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.block-item {
  background: #fdfafa;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
}

.block-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.block-title {
  font-weight: 600;
  flex: 1;
}

.block-content {
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
}

.version-item {
  padding: 8px 0;
}

.version-summary {
  color: #333;
}

.version-attention {
  color: #E6A23C;
  font-size: 13px;
  margin-top: 4px;
}
</style>
